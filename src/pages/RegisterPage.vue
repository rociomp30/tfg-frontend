<template>
  <q-page class="login-page">
    <div class="login-grid">
      <section class="login-hero">
        <div class="hero-brand">
          <img :src="appLogo" alt="TFG Genetic" class="hero-logo" />
          <div class="hero-chip">Registro de usuarios</div>
        </div>
        <h1 class="hero-title">Crea tu cuenta para acceder al analisis y seguimiento genetico</h1>
        <p class="hero-text">
          Completa tus datos personales para generar tu acceso a la plataforma y empezar a
          guardar informes, analisis y resultados asociados a tu perfil.
        </p>

        <div class="hero-points">
          <div class="hero-point">
            <q-icon name="person_add" size="20px" />
            <span>Alta rapida con tus datos basicos de identificacion</span>
          </div>
          <div class="hero-point">
            <q-icon name="shield" size="20px" />
            <span>Acceso protegido con contrasena y confirmacion de credenciales</span>
          </div>
          <div class="hero-point">
            <q-icon name="monitor_heart" size="20px" />
            <span>Tu historial quedara vinculado a la cuenta que acabas de crear</span>
          </div>
        </div>
      </section>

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

            <div class="login-segmented" role="tablist" aria-label="Tipo de cuenta">
              <button
                type="button"
                class="login-segmented__option"
                :class="{ 'login-segmented__option--active': form.role === 'PROFESSIONAL' }"
                @click="form.role = 'PROFESSIONAL'"
              >
                Profesional sanitario
              </button>
              <button
                type="button"
                class="login-segmented__option"
                :class="{ 'login-segmented__option--active': form.role === 'PATIENT' }"
                @click="form.role = 'PATIENT'"
              >
                Paciente
              </button>
            </div>

            <div class="login-form">
              <div class="login-field-group">
                <label class="login-field-label" for="register-name">Nombre</label>
                <q-input
                  id="register-name"
                  v-model="form.name"
                  borderless
                  autocomplete="given-name"
                  placeholder="Paula"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
                />
              </div>

              <div class="login-field-group">
                <label class="login-field-label" for="register-surname">Apellidos</label>
                <q-input
                  id="register-surname"
                  v-model="form.surname"
                  borderless
                  autocomplete="family-name"
                  placeholder="Lopez Garcia"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
                />
              </div>

              <div class="login-field-group">
                <label class="login-field-label" for="register-birthdate">Fecha de nacimiento</label>
                <q-input
                  id="register-birthdate"
                  v-model="form.birthDate"
                  borderless
                  type="date"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
                />
              </div>

              <div class="login-field-group">
                <label class="login-field-label" for="register-email">Correo electronico</label>
                <q-input
                  id="register-email"
                  v-model="form.email"
                  borderless
                  type="email"
                  autocomplete="email"
                  placeholder="paula@gmail.com"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
                />
              </div>

              <div class="login-field-group">
                <label class="login-field-label" for="register-password">Contrasena</label>
                <q-input
                  id="register-password"
                  v-model="form.password"
                  borderless
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="........"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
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

              <div class="login-field-group">
                <label class="login-field-label" for="register-confirm-password">
                  Confirmar contrasena
                </label>
                <q-input
                  id="register-confirm-password"
                  v-model="form.confirmPassword"
                  borderless
                  :type="showConfirmPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="........"
                  input-class="login-field-input"
                  class="login-field"
                  @keyup.enter="submitRegister"
                >
                  <template #append>
                    <q-icon
                      :name="showConfirmPassword ? 'visibility_off' : 'visibility'"
                      class="cursor-pointer login-password-icon"
                      @click="showConfirmPassword = !showConfirmPassword"
                    />
                  </template>
                </q-input>
              </div>

              <q-btn
                type="button"
                color="primary"
                :loading="loading"
                label="Crear cuenta"
                unelevated
                no-caps
                class="login-button login-button--primary"
                @click="submitRegister"
              />
            </div>

            <div class="login-divider">
              <span>or</span>
            </div>

            <q-btn
              type="button"
              flat
              no-caps
              label="Ya tengo cuenta"
              class="login-secondary-link"
              @click="router.push({ name: 'login' })"
            />
          </q-card-section>
        </q-card>
      </section>
    </div>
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
const showConfirmPassword = ref(false)
const form = reactive({
  role: 'PROFESSIONAL',
  name: '',
  surname: '',
  birthDate: '',
  email: '',
  password: '',
  confirmPassword: '',
})

async function submitRegister() {
  const name = form.name.trim()
  const surname = form.surname.trim()
  const birthDate = form.birthDate
  const email = form.email.trim()
  const password = form.password
  const confirmPassword = form.confirmPassword

  if (!name) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tu nombre',
    })
    return
  }

  if (!surname) {
    $q.notify({
      type: 'warning',
      message: 'Introduce tus apellidos',
    })
    return
  }

  if (!birthDate) {
    $q.notify({
      type: 'warning',
      message: 'Selecciona tu fecha de nacimiento',
    })
    return
  }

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
      message: 'Introduce una contrasena',
    })
    return
  }

  if (password.length < 6) {
    $q.notify({
      type: 'warning',
      message: 'La contrasena debe tener al menos 6 caracteres',
    })
    return
  }

  if (!confirmPassword) {
    $q.notify({
      type: 'warning',
      message: 'Confirma tu contrasena',
    })
    return
  }

  if (confirmPassword !== password) {
    $q.notify({
      type: 'warning',
      message: 'Las contrasenas no coinciden',
    })
    return
  }

  loading.value = true

  try {
    await authStore.register({
      role: form.role,
      name,
      surname,
      birthDate,
      email,
      password,
    })

    $q.notify({
      type: 'positive',
      message: 'Cuenta creada correctamente',
    })

    router.push({ name: 'dashboard' })
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'No se pudo completar el registro. Intentalo de nuevo.'

    $q.notify({
      type: 'negative',
      message,
    })
  } finally {
    loading.value = false
  }
}
</script>
