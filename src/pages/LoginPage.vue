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
            <div class="login-brand__subtitle">Precision intelligence</div>
          </div>

          <div class="login-form">
            <div class="login-field-group">
              <label class="login-field-label" for="login-email">Correo electronico</label>
              <q-input
                id="login-email"
                v-model="form.email"
                borderless
                type="email"
                autocomplete="email"
                placeholder="paula@gmail.com"
                input-class="login-field-input"
                class="login-field"
                @keyup.enter="submitLogin"
              />
            </div>

            <div class="login-field-group">
              <div class="login-field-header">
                <label class="login-field-label" for="login-password">Contrasena</label>
                <button type="button" class="login-forgot">Olvidaste tu contrasena?</button>
              </div>
              <q-input
                id="login-password"
                v-model="form.password"
                borderless
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="........"
                input-class="login-field-input"
                class="login-field"
                @keyup.enter="submitLogin"
              >
                <template #append>
                  <q-icon
                    :name="showPassword ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer login-password-icon"
                    @click="showPassword = !showPassword"
                  />
                </template>
              </q-input>
            </div>

            <q-btn
              type="button"
              :loading="loading"
              label="Sign In"
              unelevated
              no-caps
              class="login-button login-button--primary"
              @click="submitLogin"
            />
          </div>

          <div class="login-divider">
            <span>or</span>
          </div>

          <q-btn
            type="button"
            flat
            no-caps
            label="Create New Account"
            class="login-secondary-link"
            @click="router.push({ name: 'register' })"
          />
        </q-card-section>

        <div class="login-security-bar">
          <q-icon name="verified_user" size="16px" />
          <span>Cifrado y sesion segura para datos clinicos</span>
        </div>
      </q-card>

      <div class="login-footer">
        <span>Privacy</span>
        <span>Terms</span>
        <span>&copy; 2026 Genetic Cancer Analysis</span>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from 'src/stores/auth-store'
import appLogo from 'src/assets/icono-tfg.svg'

const $q = useQuasar()
const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const showPassword = ref(false)
const form = reactive({
  email: '',
  password: '',
})

async function submitLogin() {
  const email = form.email.trim()
  const password = form.password

  if (!email) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tu correo electronico',
    })
    return
  }

  if (!/.+@.+\..+/.test(email)) {
    $q.notify({
      type: 'warning',
      message: 'Introduce un correo valido',
    })
    return
  }

  if (!password) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tu contrasena',
    })
    return
  }

  loading.value = true

  try {
    await authStore.login({
      email,
      password,
    })

    $q.notify({
      type: 'positive',
      message: 'Sesion iniciada correctamente',
    })

    router.push({ name: 'dashboard' })
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'No se pudo iniciar sesion. Revisa tus credenciales o la conexion con el backend.'

    $q.notify({
      type: 'negative',
      message,
    })
  } finally {
    loading.value = false
  }
}
</script>
