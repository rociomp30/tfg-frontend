<template>
  <q-page class="dashboard-page">
    <section class="hero-banner">
      <div>
        <div class="text-overline text-accent">Panel principal</div>
        <h2 class="page-title">Seguimiento del analisis genetico</h2>
        <p class="page-subtitle">
          Consulta tu actividad, accede a tus informes y lanza nuevas revisiones desde un unico espacio.
        </p>
      </div>

      <q-btn
        v-if="authStore.isProfessional"
        color="primary"
        icon="upload_file"
        label="Subir nuevo informe"
        no-caps
        unelevated
        @click="router.push({ name: 'upload-analysis' })"
      />
    </section>

    <section class="stats-grid">
      <q-card flat bordered class="stat-card">
        <q-card-section>
          <div class="stat-label">Informes totales</div>
          <div class="stat-value">{{ authStore.analysisCount }}</div>
          <div class="stat-caption">Historial sincronizado con backend</div>
        </q-card-section>
      </q-card>

      <q-card flat bordered class="stat-card">
        <q-card-section>
          <div class="stat-label">
            {{ authStore.isProfessional ? 'Pacientes vinculados' : 'Coincidencias detectadas' }}
          </div>
          <div class="stat-value">
            {{ authStore.isProfessional ? authStore.patients.length : authStore.positiveAnalysisCount }}
          </div>
          <div class="stat-caption">
            {{
              authStore.isProfessional
                ? 'Pacientes cargados en cartera'
                : 'Informes con observaciones relevantes'
            }}
          </div>
        </q-card-section>
      </q-card>

      <q-card flat bordered class="stat-card">
        <q-card-section>
          <div class="stat-label">Ultimo estado</div>
          <div class="stat-value status-text">
            {{ authStore.lastAnalysis?.reportStatus || authStore.lastAnalysis?.analysisStatus || 'Sin registros' }}
          </div>
          <div class="stat-caption">{{ lastAnalysisDate }}</div>
        </q-card-section>
      </q-card>
    </section>

    <section class="dashboard-grid">
      <q-card flat bordered class="panel-card">
        <q-card-section class="row items-center justify-between">
          <div>
            <div class="text-h6 text-weight-bold">Ultimo informe</div>
            <div class="text-caption text-grey-7">Resumen del ultimo informe generado</div>
          </div>
          <q-btn
            flat
            color="primary"
            label="Ver informes"
            no-caps
            @click="router.push({ name: 'reports' })"
          />
        </q-card-section>
        <q-separator />
        <q-card-section v-if="authStore.lastAnalysis">
          <div class="text-subtitle1 text-weight-medium q-mb-sm">
            {{ authStore.lastAnalysis.resultSummary }}
          </div>
          <div class="text-body2 text-grey-8 q-mb-md">
            {{ authStore.lastAnalysis.observations }}
          </div>
          <q-chip
            :color="authStore.lastAnalysis.hasDetectedMutations ? 'negative' : 'positive'"
            text-color="white"
          >
            {{
              authStore.lastAnalysis.hasDetectedMutations
                ? 'Revision recomendada'
                : 'Informe generado'
            }}
          </q-chip>
        </q-card-section>
        <q-card-section v-else>
          <div class="empty-state">
            <q-icon name="description" size="36px" color="primary" />
            <p>Aun no hay informes sincronizados para esta cuenta.</p>
          </div>
        </q-card-section>
      </q-card>
    </section>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth-store'

const router = useRouter()
const authStore = useAuthStore()

authStore.init()

const lastAnalysisDate = computed(() => {
  if (!authStore.lastAnalysis) {
    return 'Todavia no hay fecha disponible'
  }

  return new Date(authStore.lastAnalysis.createdAt).toLocaleString('es-ES')
})
</script>
