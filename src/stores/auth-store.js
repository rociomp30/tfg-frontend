import { defineStore } from 'pinia'
import { clearSession, loadSession, saveSession } from 'src/utils/session'
import { loginRequest, registerRequest } from 'src/services/auth-service'
import { getPatients } from 'src/services/patient-service'
import {
  createAnalysisReport,
  getAnalysisReports,
} from 'src/services/analysis-report-service'
import { createVariantImport } from 'src/services/variant-import-service'
import { createUploadedVariant } from 'src/services/uploaded-variant-service'
import { createAnalysisReportItem } from 'src/services/analysis-report-item-service'

async function syncSessionData(store) {
  try {
    await store.refreshRemoteData()
  } catch (error) {
    console.warn('No se pudieron cargar los datos remotos de la sesión.', error)
  }
}

function normalizeReport(report) {
  const reportStatus = String(report.reportStatus || 'DRAFT').toUpperCase()
  const clinicalHint = `${report.summary || ''} ${report.conclusion || ''}`.toUpperCase()
  const hasDetectedMutations =
    clinicalHint.includes('PATHOGENIC') ||
    clinicalHint.includes('PATOG') ||
    clinicalHint.includes('RELEVANTE')

  return {
    id: report.id,
    reportCode: report.reportCode,
    analysisStatus: reportStatus,
    reportStatus,
    title: report.title,
    resultSummary: report.summary || report.title || 'Informe genético generado',
    observations: report.conclusion || 'Sin observaciones adicionales.',
    hasDetectedMutations,
    createdAt: report.createdAt || report.generatedAt || new Date().toISOString(),
    generatedAt: report.generatedAt || null,
    publishedAt: report.publishedAt || null,
    pdfPath: report.pdfPath || null,
    patientId: report.patientId,
    professionalId: report.professionalId,
    variantImportId: report.variantImportId,
    detectedMutations: [],
  }
}

function slugifyReportCode() {
  return `REP-${Date.now()}`
}

function hasResolvedRole(role) {
  return ['PATIENT', 'USER', 'PROFESSIONAL', 'ADMIN'].includes(String(role || '').toUpperCase())
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    initialized: false,
    loading: false,
    user: null,
    analyses: [],
    patients: [],
    patientProfile: null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    normalizedRole: (state) => String(state.user?.role || '').toUpperCase(),
    isPatient: (state) => ['PATIENT', 'USER'].includes(String(state.user?.role || '').toUpperCase()),
    isProfessional: (state) =>
      ['PROFESSIONAL', 'ADMIN'].includes(String(state.user?.role || '').toUpperCase()),
    analysisCount: (state) => state.analyses.length,
    positiveAnalysisCount: (state) =>
      state.analyses.filter((analysis) => analysis.hasDetectedMutations).length,
    lastAnalysis: (state) => state.analyses[0] || null,
  },

  actions: {
    async init() {
      if (this.initialized) {
        return
      }

      const session = loadSession()
      this.user = session?.user || null
      this.initialized = true

      if (this.user) {
        await this.refreshRemoteData()
      }
    },

    async login(credentials) {
      const session = await loginRequest(credentials)
      this.user = session.user
      saveSession(session)
      void syncSessionData(this)
      return session.user
    },

    async register(userData) {
      const session = await registerRequest(userData)
      this.user = session.user
      saveSession(session)
      void syncSessionData(this)
      return session.user
    },

    logout() {
      this.user = null
      this.analyses = []
      this.patients = []
      this.patientProfile = null
      clearSession()
    },

    async refreshRemoteData() {
      if (!this.user) {
        this.analyses = []
        this.patients = []
        this.patientProfile = null
        return
      }

      this.loading = true

      try {
        const userPatients = await getPatients({ userId: this.user.id })

        if (!hasResolvedRole(this.user.role)) {
          this.user = {
            ...this.user,
            role: userPatients.length ? 'PATIENT' : 'PROFESSIONAL',
          }

          saveSession({
            user: this.user,
            token: loadSession()?.token || null,
          })
        }

        if (this.isPatient) {
          this.patientProfile = userPatients[0] || null
          this.patients = this.patientProfile ? [this.patientProfile] : []
          this.analyses = this.patientProfile
            ? (await getAnalysisReports({ patientId: this.patientProfile.id })).map(normalizeReport)
            : []
        } else {
          this.patientProfile = null
          this.patients = await getPatients({ professionalId: this.user.id })
          this.analyses = (
            await getAnalysisReports({ professionalId: this.user.id })
          ).map(normalizeReport)
        }

        this.analyses = this.analyses.sort(
          (left, right) => new Date(right.createdAt) - new Date(left.createdAt),
        )
      } finally {
        this.loading = false
      }
    },

    async createAnalysis(payload) {
      if (!this.user || !this.isProfessional) {
        throw new Error('Solo el personal sanitario puede registrar análisis.')
      }

      const patientId = payload.patientId
      if (!patientId) {
        throw new Error('Selecciona un paciente antes de guardar el análisis.')
      }

      const variantImport = await createVariantImport({
        patientId,
        professionalId: this.user.id,
        sourceType: payload.fileName ? 'CSV' : 'MANUAL',
        originalFilename: payload.fileName || null,
        status: 'COMPLETED',
        totalVariants: payload.variants.length,
        validVariants: payload.variants.length,
        invalidVariants: 0,
        analysisNotes: payload.referenceSequence || 'Análisis generado desde frontend',
        processedAt: new Date().toISOString(),
      })

      const createdVariants = []
      for (const variant of payload.variants) {
        const createdVariant = await createUploadedVariant({
          importId: variantImport.id,
          patientId,
          rawInput: [variant.gene, variant.hgvs, variant.coordinates].filter(Boolean).join(' '),
          gene: variant.gene,
          transcript: variant.transcript || null,
          hgvsC: variant.hgvs || null,
          hgvsP: null,
          chromosome: null,
          position: null,
          referenceAllele: null,
          alternateAllele: null,
          zygosity: 'UNKNOWN',
          normalizedKey: `${variant.gene}|${variant.hgvs || 'NO_HGVS'}`,
          validationStatus: 'VALID',
          validationMessage: 'Registrada desde el formulario web',
        })
        createdVariants.push(createdVariant)
      }

      const report = await createAnalysisReport({
        reportCode: slugifyReportCode(),
        patientId,
        professionalId: this.user.id,
        variantImportId: variantImport.id,
        title: `Informe genético ${new Date().toLocaleDateString('es-ES')}`,
        reportStatus: 'GENERATED',
        summary: `Se registraron ${createdVariants.length} variante(s) para revisión clínica.`,
        conclusion:
          payload.referenceSequence || 'Informe preliminar generado automáticamente desde la plataforma.',
        generatedAt: new Date().toISOString(),
        pdfPath: null,
      })

      for (const variant of createdVariants) {
        await createAnalysisReportItem({
          reportId: report.id,
          uploadedVariantId: variant.id,
          matchFound: false,
          gene: variant.gene,
          reportedVariant: variant.hgvsC || variant.rawInput || variant.gene,
          matchedVariant: null,
          clinicalSignificance: null,
          associatedDisease: null,
          interpretation: 'Pendiente de interpretación clínica.',
          recommendation: 'Revisar variante en consulta profesional.',
        })
      }

      await this.refreshRemoteData()

      return {
        ...normalizeReport(report),
        detectedMutations: createdVariants.map((variant) => ({
          id: variant.id,
          gene: variant.gene,
          mutationCode: variant.hgvsC || 'Sin HGVS',
          disease: 'Pendiente de clasificación',
          recommendation: 'Revisar por el profesional sanitario',
        })),
      }
    },
  },
})
