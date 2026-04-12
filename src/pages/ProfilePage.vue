<template>
  <q-page v-if="authStore.isPatient" class="content-page patient-page">
    <div class="patient-shell">
      <section class="patient-hero">
        <div>
          <div class="text-overline text-accent">Portal del paciente</div>
          <h2 class="page-title">Bienvenido de nuevo, {{ authStore.user?.name || 'paciente' }}.</h2>
          <p class="page-subtitle">
            Tu perfil y tus informes se cargan directamente desde el backend clínico.
          </p>
        </div>
      </section>

      <section class="patient-grid">
        <q-card flat class="panel-card patient-profile-card">
          <q-card-section class="patient-profile-card__section">
            <div class="patient-profile-card__header">
              <div>
                <div class="text-overline text-accent">Información personal</div>
                <div class="text-h4 text-weight-bold">Mi perfil</div>
              </div>
            </div>

            <div class="patient-profile-card__details">
              <div class="patient-detail">
                <div class="patient-detail__icon"><q-icon name="badge" /></div>
                <div>
                  <div class="patient-detail__label">Nombre completo</div>
                  <div class="patient-detail__value">{{ fullName }}</div>
                </div>
              </div>

              <div class="patient-detail">
                <div class="patient-detail__icon"><q-icon name="calendar_today" /></div>
                <div>
                  <div class="patient-detail__label">Fecha de nacimiento</div>
                  <div class="patient-detail__value">{{ formattedBirthDate }}</div>
                </div>
              </div>

              <div class="patient-detail">
                <div class="patient-detail__icon"><q-icon name="fingerprint" /></div>
                <div>
                  <div class="patient-detail__label">Identificador clínico</div>
                  <div class="patient-detail__value">{{ patientReference }}</div>
                </div>
              </div>

              <div class="patient-detail">
                <div class="patient-detail__icon"><q-icon name="mail" /></div>
                <div>
                  <div class="patient-detail__label">Contacto</div>
                  <div class="patient-detail__value">{{ authStore.user?.email || 'No disponible' }}</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <div class="patient-side-stack">
          <q-card flat class="patient-status-card">
            <q-card-section>
              <div class="patient-status-card__eyebrow">Estatus global</div>
              <div class="patient-status-card__row">
                <span>Informes totales</span>
                <strong>{{ authStore.analysisCount }}</strong>
              </div>
              <div class="patient-status-card__row">
                <span>Último análisis</span>
                <strong>{{ lastAnalysisDate }}</strong>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </section>
    </div>
  </q-page>

  <q-page v-else class="content-page">
    <div class="profile-grid">
      <q-card flat bordered class="panel-card">
        <q-card-section class="row items-center q-gutter-md">
          <q-avatar size="72px" color="primary" text-color="white" icon="person" />
          <div>
            <div class="text-h5 text-weight-bold">{{ fullName }}</div>
            <div class="text-body2 text-grey-7">{{ authStore.user?.email }}</div>
            <q-chip color="accent" text-color="white" class="q-mt-sm">
              {{ authStore.normalizedRole || 'PROFESSIONAL' }}
            </q-chip>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section class="profile-details">
          <div class="detail-item">
            <span>Fecha de nacimiento</span>
            <strong>{{ formattedBirthDate }}</strong>
          </div>
          <div class="detail-item">
            <span>Alta en la plataforma</span>
            <strong>{{ formattedCreatedAt }}</strong>
          </div>
          <div class="detail-item">
            <span>Informes generados</span>
            <strong>{{ authStore.analysisCount }}</strong>
          </div>
          <div class="detail-item">
            <span>Pacientes vinculados</span>
            <strong>{{ authStore.patients.length }}</strong>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from 'src/stores/auth-store'

const authStore = useAuthStore()
authStore.init()

const fullName = computed(
  () => [authStore.user?.name, authStore.user?.surname].filter(Boolean).join(' ') || 'Usuario',
)

const formattedBirthDate = computed(() =>
  authStore.user?.birthDate
    ? new Date(authStore.user.birthDate).toLocaleDateString('es-ES')
    : 'No disponible',
)

const formattedCreatedAt = computed(() =>
  authStore.user?.createdAt
    ? new Date(authStore.user.createdAt).toLocaleDateString('es-ES')
    : 'No disponible',
)

const patientReference = computed(
  () => authStore.patientProfile?.clinicalIdentifier || authStore.user?.id?.slice(0, 8).toUpperCase() || 'ID-NO-DISP',
)

const lastAnalysisDate = computed(() =>
  authStore.lastAnalysis
    ? new Date(authStore.lastAnalysis.createdAt).toLocaleDateString('es-ES')
    : 'Sin registros',
)
</script>
