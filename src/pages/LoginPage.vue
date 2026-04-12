<template>
  <q-page class="login-page">
    <div class="login-orbit login-orbit--left"></div>
    <div class="login-orbit login-orbit--right"></div>

    <section class="login-panel">
      <q-card flat class="login-card login-card--mockup">
        <q-card-section class="login-card__body">
          <div class="login-brand">
            <div class="login-brand__badge">
              <img :src="appLogo" alt="TFG Genetic" class="login-brand__logo" />
            </div>
            <div class="login-brand__title">Genetic Cancer Analysis</div>
            <div class="login-brand__subtitle">Precisión clínica</div>
          </div>

          <div class="login-form">
            <div class="login-field-group" :class="{ 'login-field-group--error': showEmailError() }">
              <label class="login-field-label" for="login-email">Correo electrónico</label>
              <q-input
                id="login-email"
                v-model="form.email"
                borderless
                type="email"
                autocomplete="email"
                input-class="login-field-input"
                class="login-field"
                @keyup.enter="submitLogin"
              />
              <span v-if="showEmailError()" class="login-field-error">
                Este campo es obligatorio.
              </span>
            </div>

            <div class="login-field-group" :class="{ 'login-field-group--error': showPasswordError() }">
              <div class="login-field-header">
                <label class="login-field-label" for="login-password">Contraseña</label>
                <button type="button" class="login-forgot">¿Olvidaste tu contraseña?</button>
              </div>
              <q-input
                id="login-password"
                v-model="form.password"
                borderless
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                input-class="login-field-input"
                class="login-field"
                @keyup.enter="submitLogin"
              >
                <template #append>
                  <q-icon
                    :name="showPassword ? 'visibility_off' : 'visibility'"
                    size="22px"
                    class="cursor-pointer login-password-icon"
                    @click="showPassword = !showPassword"
                  />
                </template>
              </q-input>
              <span v-if="showPasswordError()" class="login-field-error">
                Este campo es obligatorio.
              </span>
            </div>

            <q-btn
              type="button"
              :loading="loading"
              label="Iniciar sesión"
              unelevated
              no-caps
              class="login-button login-button--primary"
              @click="submitLogin"
            />
          </div>

          <div class="login-divider">
            <span>o</span>
          </div>

          <q-btn
            type="button"
            flat
            no-caps
            label="Crear nueva cuenta"
            class="login-secondary-link"
            @click="goToRegister"
          />
        </q-card-section>

        <div class="login-security-bar">
          <q-icon name="verified_user" size="16px" />
          <span>Cifrado y sesión segura para datos clínicos</span>
        </div>
      </q-card>

      <div class="login-footer">
        <span>Privacidad</span>
        <span>Términos</span>
        <span>&copy; 2026 Genetic Cancer Analysis</span>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useAuthStore } from 'src/stores/auth-store'
import appLogo from 'src/assets/icono-tfg.svg'

const $q = useQuasar()
const authStore = useAuthStore()
const DASHBOARD_URL = 'http://localhost:9000/#/app/dashboard'
const REGISTER_URL = 'http://localhost:9000/#/register'

const loading = ref(false)
const showPassword = ref(false)
const submitted = ref(false)
const form = reactive({
  email: '',
  password: '',
})
const redirecting = ref(false)

function goToDashboard() {
  if (redirecting.value) {
    return
  }

  redirecting.value = true
  window.location.replace(DASHBOARD_URL)
}

function goToRegister() {
  if (redirecting.value) {
    return
  }

  window.location.assign(REGISTER_URL)
}

function showEmailError() {
  return submitted.value && !String(form.email || '').trim()
}

function showPasswordError() {
  return submitted.value && !String(form.password || '').trim()
}

watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) {
      goToDashboard()
    }
  },
  { immediate: true },
)

async function submitLogin() {
  if (loading.value) {
    return
  }

  submitted.value = true

  const email = form.email.trim()
  const password = form.password

  if (!email) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tu correo electrónico',
    })
    return
  }

  if (!/.+@.+\..+/.test(email)) {
    $q.notify({
      type: 'warning',
      message: 'Introduce un correo válido',
    })
    return
  }

  if (!password) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tu contraseña',
    })
    return
  }

  loading.value = true

  try {
    await authStore.login({
      email,
      password,
    })
    goToDashboard()
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'No se pudo iniciar sesión. Revisa tus credenciales o la conexión con el backend.'

    $q.notify({
      type: 'negative',
      message,
    })
  } finally {
    loading.value = false
  }
}

watch(
  () => form.email,
  () => {
    if (submitted.value && form.email.trim() && form.password.trim()) {
      submitted.value = false
    }
  },
)

watch(
  () => form.password,
  () => {
    if (submitted.value && form.email.trim() && form.password.trim()) {
      submitted.value = false
    }
  },
)
</script>
