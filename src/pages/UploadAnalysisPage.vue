<template>
  <q-page class="content-page upload-curator-page">
    <div class="upload-curator">
      <section class="upload-curator__main">
        <div class="upload-curator__header">
          <div class="upload-curator__breadcrumbs">
            <span>Análisis</span>
            <q-icon name="chevron_right" size="16px" />
            <span>Portal profesional</span>
            <q-icon name="chevron_right" size="16px" />
            <span class="text-accent">Nueva variante</span>
          </div>

          <div class="upload-curator__heading">
            <div>
              <div class="text-overline text-accent">Nuevo análisis</div>
              <h2 class="page-title">Nueva entrada de variantes genéticas</h2>
              <p class="page-subtitle">
                Registra variantes manualmente y genera un informe preliminar para un paciente.
              </p>
            </div>

            <q-chip class="upload-curator__chip" square>
              {{ manualVariants.length }} variante{{ manualVariants.length === 1 ? '' : 's' }}
            </q-chip>
          </div>
        </div>

        <q-banner v-if="!authStore.isProfessional" class="q-mb-md" rounded type="warning">
          Esta pantalla está disponible solo para personal sanitario.
        </q-banner>

        <q-form ref="analysisFormRef" class="upload-curator__stack" @submit="submitAnalysis">
          <q-card flat class="panel-card curator-panel">
            <q-card-section class="curator-panel__section">
              <div class="curator-panel__title-row">
                <div>
                  <div class="text-h5 text-weight-bold">Paciente y contexto</div>
                  <div class="text-caption">
                    Selecciona el paciente al que se asociará el análisis.
                  </div>
                </div>
                <q-icon name="groups" size="20px" class="text-accent" />
              </div>

              <div class="curator-form-grid curator-form-grid--secondary">
                <q-select
                  v-model="form.patientId"
                  outlined
                  label="Paciente"
                  :options="patientOptions"
                  emit-value
                  map-options
                  class="curator-field"
                />

                <q-input
                  v-model="form.referenceSequence"
                  outlined
                  type="textarea"
                  autogrow
                  label="Observaciones clínicas"
                  placeholder="Contexto clínico, transcript o notas para el informe"
                  class="curator-field curator-field--wide"
                />
              </div>
            </q-card-section>
          </q-card>

          <q-card flat class="panel-card curator-panel">
            <q-card-section class="curator-panel__section">
              <div class="curator-panel__title-row">
                <div>
                  <div class="text-h5 text-weight-bold">Entrada manual</div>
                  <div class="text-caption">
                    Introduce cada variante en formato estructurado para componer el análisis.
                  </div>
                </div>
                <q-icon name="tune" size="20px" class="text-accent" />
              </div>

              <div class="curator-form-grid">
                <q-input
                  v-model="manualEntry.gene"
                  outlined
                  label="Gen"
                  placeholder="BRCA1, TP53"
                  class="curator-field"
                />

                <q-input
                  v-model="manualEntry.hgvs"
                  outlined
                  label="HGVS"
                  placeholder="c.68_69del / c.743G>A"
                  class="curator-field"
                />

                <q-input
                  v-model="manualEntry.coordinates"
                  outlined
                  label="Coordenadas"
                  placeholder="Chr17:43045705-A-G"
                  class="curator-field curator-field--wide"
                />

                <q-btn
                  type="button"
                  color="primary"
                  icon="add"
                  label="Añadir"
                  no-caps
                  unelevated
                  class="curator-add-button"
                  @click="addManualVariant"
                />
              </div>

              <div v-if="manualVariants.length" class="data-sheet">
                <div
                  v-for="variant in manualVariants"
                  :key="variant.id"
                  class="data-sheet__row"
                >
                  <div class="data-sheet__meta">
                    <div class="data-sheet__gene">{{ variant.gene }}</div>
                    <div class="data-sheet__detail">{{ variant.hgvs || 'Sin HGVS' }}</div>
                    <div class="data-sheet__detail">
                      {{ variant.coordinates || 'Sin coordenadas' }}
                    </div>
                  </div>

                  <q-btn
                    type="button"
                    flat
                    round
                    dense
                    icon="close"
                    aria-label="Eliminar variante"
                    @click="removeManualVariant(variant.id)"
                  />
                </div>
              </div>
            </q-card-section>
          </q-card>

          <div class="upload-curator__actions">
            <q-btn
              type="button"
              flat
              no-caps
              label="Descartar cambios"
              class="upload-curator__ghost"
              @click="resetAnalysisForm"
            />
            <q-btn
              type="submit"
              color="primary"
              no-caps
              unelevated
              :loading="loading"
              label="Guardar análisis"
              class="upload-curator__primary"
            />
          </div>
        </q-form>
      </section>

      <aside class="upload-curator__side">
        <q-card flat class="curator-side-card curator-side-card--glass">
          <q-card-section>
            <div class="curator-side-card__header">
              <div>
                <div class="text-h6 text-weight-bold">Estado del formulario</div>
                <div class="text-caption">Revisión previa antes de guardar</div>
              </div>
              <div class="curator-status-dot"></div>
            </div>

            <div class="curator-steps">
              <div
                v-for="step in validationSteps"
                :key="step.label"
                class="curator-step"
              >
                <div class="curator-step__icon" :class="`curator-step__icon--${step.status}`">
                  <q-icon v-if="step.status === 'done'" name="check" size="14px" />
                </div>
                <div class="curator-step__content">
                  <div class="text-weight-semibold">{{ step.label }}</div>
                  <div class="text-caption">{{ step.caption }}</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <q-card flat class="curator-side-card">
          <q-card-section>
            <div class="text-subtitle1 text-weight-bold">Resumen listo para guardar</div>
            <div class="curator-summary">
              <div class="curator-summary__item">
                <span>Paciente</span>
                <strong>{{ selectedPatientLabel }}</strong>
              </div>
              <div class="curator-summary__item">
                <span>Variantes</span>
                <strong>{{ manualVariants.length }}</strong>
              </div>
            </div>

            <q-banner
              v-if="latestResult"
              rounded
              class="q-mt-md"
              :class="latestResult.hasDetectedMutations ? 'banner-alert' : 'banner-ok'"
            >
              {{ latestResult.resultSummary }}
            </q-banner>

            <div v-if="latestResult" class="curator-result">
              <div class="text-body2 q-mt-md">{{ latestResult.observations }}</div>

              <div v-if="latestResult.detectedMutations.length" class="data-sheet data-sheet--compact">
                <div
                  v-for="mutation in latestResult.detectedMutations"
                  :key="mutation.id"
                  class="data-sheet__row"
                >
                  <div class="data-sheet__meta">
                    <div class="data-sheet__gene">
                      {{ mutation.gene }} - {{ mutation.mutationCode }}
                    </div>
                    <div class="data-sheet__detail">{{ mutation.disease }}</div>
                    <div class="data-sheet__detail">{{ mutation.recommendation }}</div>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </aside>
    </div>
  </q-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useAuthStore } from 'src/stores/auth-store'

const $q = useQuasar()
const authStore = useAuthStore()
const analysisFormRef = ref(null)
const latestResult = ref(null)
const loading = ref(false)

authStore.init()

const form = reactive({
  patientId: null,
  referenceSequence: '',
})

const manualEntry = reactive({
  gene: '',
  hgvs: '',
  coordinates: '',
})

const manualVariants = ref([])

const patientOptions = computed(() =>
  (authStore.patients || []).map((patient) => ({
    label: `${patient.name} ${patient.surname} - ${patient.clinicalIdentifier}`,
    value: patient.id,
  })),
)

const selectedPatientLabel = computed(
  () => patientOptions.value.find((option) => option.value === form.patientId)?.label || 'Sin seleccionar',
)

const validationSteps = computed(() => [
  {
    label: 'Paciente',
    caption: form.patientId ? 'Paciente seleccionado' : 'Selecciona un paciente',
    status: form.patientId ? 'done' : 'pending',
  },
  {
    label: 'Variantes',
    caption: manualVariants.value.length ? 'Variantes listas para guardar' : 'Añade al menos una variante',
    status: manualVariants.value.length ? 'done' : 'pending',
  },
  {
    label: 'Contexto',
    caption: form.referenceSequence.trim() ? 'Observaciones incluidas' : 'Observaciones opcionales',
    status: form.referenceSequence.trim() ? 'done' : 'active',
  },
])

function addManualVariant() {
  const gene = manualEntry.gene.trim()
  const hgvs = manualEntry.hgvs.trim()
  const coordinates = manualEntry.coordinates.trim()

  if (!gene) {
    $q.notify({
      type: 'warning',
      message: 'Introduce al menos el gen antes de añadir la variante',
    })
    return
  }

  manualVariants.value = [
    ...manualVariants.value,
    {
      id: crypto.randomUUID(),
      gene,
      hgvs,
      coordinates,
    },
  ]

  manualEntry.gene = ''
  manualEntry.hgvs = ''
  manualEntry.coordinates = ''
}

function removeManualVariant(variantId) {
  manualVariants.value = manualVariants.value.filter((variant) => variant.id !== variantId)
}

function resetAnalysisForm() {
  form.patientId = null
  form.referenceSequence = ''
  manualEntry.gene = ''
  manualEntry.hgvs = ''
  manualEntry.coordinates = ''
  manualVariants.value = []
  latestResult.value = null
}

async function submitAnalysis() {
  if (!authStore.isProfessional) {
    $q.notify({
      type: 'negative',
      message: 'Solo el personal sanitario puede registrar análisis.',
    })
    return
  }

  if (!form.patientId) {
    $q.notify({
      type: 'warning',
      message: 'Selecciona un paciente.',
    })
    return
  }

  if (!manualVariants.value.length) {
    $q.notify({
      type: 'warning',
      message: 'Añade al menos una variante manual antes de guardar.',
    })
    return
  }

  const isValid = await analysisFormRef.value?.validate?.()
  if (isValid === false) {
    return
  }

  loading.value = true

  try {
    latestResult.value = await authStore.createAnalysis({
      patientId: form.patientId,
      referenceSequence: form.referenceSequence,
      variants: manualVariants.value,
    })

    $q.notify({
      type: 'positive',
      message: 'Análisis registrado correctamente en el backend.',
    })
  } catch (error) {
    $q.notify({
      type: 'negative',
      message:
        error.response?.data?.message ||
        error.message ||
        'No se pudo guardar el análisis.',
    })
  } finally {
    loading.value = false
  }
}
</script>
