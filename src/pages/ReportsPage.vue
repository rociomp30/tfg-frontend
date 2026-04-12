<template>
  <q-page class="content-page portfolio-page">
    <div class="portfolio-shell">
      <section class="portfolio-hero">
        <div class="portfolio-hero__copy">
          <div class="text-overline text-accent">
            {{ authStore.isPatient ? 'Historial del paciente' : 'Actividad de muestras' }}
          </div>
          <h2 class="page-title">
            {{ authStore.isPatient ? 'Mis informes genéticos' : 'Cartera clínica de análisis' }}
          </h2>
          <p class="page-subtitle">
            {{
              authStore.isPatient
                ? 'Consulta los informes asociados a tu perfil y revisa el estado de cada estudio.'
                : 'Supervisa los informes generados para tus pacientes y revisa su estado.'
            }}
          </p>
        </div>

        <q-btn
          v-if="authStore.isProfessional"
          color="primary"
          icon="biotech"
          label="Registrar nueva muestra"
          no-caps
          unelevated
          class="portfolio-hero__action"
          :to="{ name: 'upload-analysis' }"
        />
      </section>

      <section class="portfolio-stats">
        <q-card flat class="portfolio-stat-card portfolio-stat-card--wide">
          <q-card-section>
            <div class="portfolio-stat-card__eyebrow">Resumen</div>
            <div class="portfolio-stat-card__metrics">
              <div class="portfolio-metric">
                <strong>{{ portfolioRows.length }}</strong>
                <span>Total informes</span>
              </div>
              <div class="portfolio-metric">
                <strong>{{ rowsByStatus.GENERATED }}</strong>
                <span>Generados</span>
              </div>
              <div class="portfolio-metric">
                <strong class="text-accent">{{ rowsByStatus.PUBLISHED }}</strong>
                <span>Publicados</span>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <q-card flat class="portfolio-stat-card portfolio-stat-card--recent">
          <q-card-section>
            <div class="portfolio-stat-card__eyebrow">Última actividad</div>
            <div class="text-h6 text-weight-bold">{{ latestPortfolioItem.sampleLabel }}</div>
            <div class="portfolio-recent-pill">
              <div class="portfolio-status-dot" :class="`portfolio-status-dot--${latestPortfolioItem.status}`"></div>
              <div>
                <div class="text-caption">{{ statusMeta(latestPortfolioItem.status).label }}</div>
                <div class="text-body2">{{ latestPortfolioItem.patientName }}</div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </section>

      <section class="portfolio-toolbar">
        <div class="portfolio-search">
          <q-icon name="search" size="18px" />
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Buscar por informe, paciente o código..."
          />
        </div>

        <div class="portfolio-toolbar__filters">
          <q-select
            v-model="selectedStatus"
            dense
            borderless
            emit-value
            map-options
            :options="statusFilterOptions"
            class="portfolio-filter"
          />
          <div class="portfolio-toolbar__count">
            Mostrando {{ filteredRows.length }} de {{ portfolioRows.length }}
          </div>
        </div>
      </section>

      <section class="portfolio-table">
        <div class="portfolio-table__head">
          <div>Identidad</div>
          <div>Referencia</div>
          <div>Fecha</div>
          <div>Estado</div>
          <div class="text-right">Acción</div>
        </div>

        <div v-if="filteredRows.length" class="portfolio-table__body">
          <article
            v-for="row in filteredRows"
            :key="row.id"
            class="portfolio-row"
            @click="selectedSample = row"
          >
            <div class="portfolio-row__identity">
              <div class="portfolio-avatar" :class="`portfolio-avatar--${row.accent}`">
                {{ row.initials }}
              </div>
              <div>
                <div class="portfolio-row__name">{{ row.patientName }}</div>
                <div class="portfolio-row__email">{{ row.patientEmail }}</div>
              </div>
            </div>

            <div class="portfolio-row__mono">{{ row.sampleLabel }}</div>
            <div>{{ row.lastAnalysisLabel }}</div>

            <div>
              <span class="portfolio-status-chip" :class="`portfolio-status-chip--${row.status}`">
                <span class="portfolio-status-chip__dot"></span>
                {{ statusMeta(row.status).label }}
              </span>
            </div>

            <div class="text-right">
              <q-btn
                type="button"
                flat
                round
                dense
                icon="more_horiz"
                aria-label="Ver detalle"
                @click.stop="selectedSample = row"
              />
            </div>
          </article>
        </div>

        <div v-else class="empty-state">
          <q-icon name="manage_search" size="34px" color="primary" />
          <p>No hay informes que coincidan con los filtros actuales.</p>
        </div>
      </section>
    </div>

    <q-dialog v-model="isDialogOpen">
      <q-card class="report-dialog portfolio-dialog">
        <q-card-section class="row items-start justify-between">
          <div>
            <div class="text-h6 text-weight-bold">{{ selectedSample?.patientName }}</div>
            <div class="text-caption">{{ selectedSample?.sampleLabel }}</div>
          </div>
          <q-btn v-close-popup flat round dense icon="close" />
        </q-card-section>

        <q-card-section v-if="selectedSample" class="portfolio-dialog__body">
          <div class="portfolio-dialog__status">
            <span
              class="portfolio-status-chip"
              :class="`portfolio-status-chip--${selectedSample.status}`"
            >
              <span class="portfolio-status-chip__dot"></span>
              {{ statusMeta(selectedSample.status).label }}
            </span>
            <span class="text-caption">{{ selectedSample.lastAnalysisLabel }}</span>
          </div>

          <div class="portfolio-summary-grid">
            <div class="portfolio-summary-card">
              <div class="text-caption">Código</div>
              <strong>{{ selectedSample.sampleLabel }}</strong>
            </div>
            <div class="portfolio-summary-card">
              <div class="text-caption">Estado</div>
              <strong>{{ statusMeta(selectedSample.status).label }}</strong>
            </div>
            <div class="portfolio-summary-card">
              <div class="text-caption">Resultado</div>
              <strong>{{ selectedSample.resultLabel }}</strong>
            </div>
          </div>

          <div class="q-mt-lg">
            <div class="text-subtitle1 text-weight-bold">Resumen</div>
            <div class="text-body2 q-mt-sm">
              {{ selectedSample.resultSummary }}
            </div>
          </div>

          <div class="q-mt-lg">
            <div class="text-subtitle1 text-weight-bold">Observaciones</div>
            <div class="text-body2 q-mt-sm">
              {{ selectedSample.observations }}
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAuthStore } from 'src/stores/auth-store'

const authStore = useAuthStore()
const searchTerm = ref('')
const selectedStatus = ref('ALL')
const selectedSample = ref(null)

authStore.init()

const statusFilterOptions = [
  { label: 'Todos los estados', value: 'ALL' },
  { label: 'Borrador', value: 'DRAFT' },
  { label: 'Generados', value: 'GENERATED' },
  { label: 'Publicados', value: 'PUBLISHED' },
]

const patientIndex = computed(() =>
  (authStore.patients || []).reduce((acc, patient) => {
    acc[patient.id] = patient
    return acc
  }, {}),
)

const portfolioRows = computed(() =>
  (authStore.analyses || []).map((analysis, index) => {
    const patient = patientIndex.value[analysis.patientId]
    const patientName = patient
      ? [patient.name, patient.surname].filter(Boolean).join(' ')
      : authStore.isPatient
        ? [authStore.user?.name, authStore.user?.surname].filter(Boolean).join(' ')
        : 'Paciente'

    const patientEmail = authStore.isPatient
      ? authStore.user?.email || 'No disponible'
      : patient?.clinicalIdentifier || 'Paciente registrado'

    return {
      ...analysis,
      patientName,
      patientEmail,
      initials: buildInitials(patientName),
      accent: accentByIndex(index),
      sampleLabel: analysis.reportCode || `REP-${String(index + 1).padStart(4, '0')}`,
      lastAnalysisLabel: formatDate(analysis.createdAt),
      status: analysis.reportStatus || analysis.analysisStatus || 'DRAFT',
      resultLabel: analysis.hasDetectedMutations ? 'Revisión recomendada' : 'Informe generado',
    }
  }),
)

const filteredRows = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()

  return portfolioRows.value.filter((row) => {
    const matchesStatus = selectedStatus.value === 'ALL' || row.status === selectedStatus.value
    const matchesTerm =
      !term ||
      [row.patientName, row.patientEmail, row.sampleLabel, row.title]
        .join(' ')
        .toLowerCase()
        .includes(term)

    return matchesStatus && matchesTerm
  })
})

const rowsByStatus = computed(() =>
  portfolioRows.value.reduce(
    (acc, row) => {
      acc[row.status] = (acc[row.status] || 0) + 1
      return acc
    },
    { DRAFT: 0, GENERATED: 0, PUBLISHED: 0 },
  ),
)

const latestPortfolioItem = computed(
  () =>
    filteredRows.value[0] || {
      sampleLabel: 'Sin informes',
      status: 'DRAFT',
      patientName: 'Sin datos',
    },
)

const isDialogOpen = computed({
  get: () => Boolean(selectedSample.value),
  set: (value) => {
    if (!value) {
      selectedSample.value = null
    }
  },
})

function buildInitials(fullName) {
  return String(fullName || 'Paciente')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function accentByIndex(index) {
  return ['violet', 'lavender', 'peach', 'slate'][index % 4]
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function statusMeta(status) {
  return {
    DRAFT: { label: 'Borrador' },
    GENERATED: { label: 'Generado' },
    PUBLISHED: { label: 'Publicado' },
  }[status] || { label: status }
}
</script>
