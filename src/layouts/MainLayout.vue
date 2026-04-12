<template>
  <q-layout view="lHh Lpr lFf" class="app-shell">
    <q-header class="app-header">
      <q-toolbar class="q-px-md q-py-sm">
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="toolbar-title">
          <div class="toolbar-brand">
            <img :src="appLogo" alt="TFG Genetic" class="brand-logo" />
            <div>
              <div class="text-subtitle1 text-weight-bold">Genetic Cancer Analysis</div>
              <div class="text-caption brand-caption">Plataforma TFG</div>
            </div>
          </div>
        </q-toolbar-title>

        <div class="theme-switcher q-mr-sm">
          <q-icon :name="isDarkTheme ? 'dark_mode' : 'light_mode'" size="10px" />
          <q-toggle
            v-model="isDarkTheme"
            color="primary"
            keep-color
            size="md"
            dense
            aria-label="Cambiar tema"
          />
        </div>

        <div class="header-user row items-center no-wrap">
          <q-avatar color="white" text-color="primary" class="header-user__avatar">
            {{ userInitials }}
          </q-avatar>
          <q-btn flat round dense icon="logout" aria-label="Cerrar sesión" @click="handleLogout" />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :width="280"
      class="app-drawer"
    >
      <div class="drawer-brand">
        <div class="text-overline">TFG</div>
        <div class="text-h6 text-weight-bold">Panel genético</div>
        <div class="text-caption">
          Gestión de secuencias, informes y resultados orientativos.
        </div>
      </div>

      <q-list padding class="drawer-links">
        <q-item
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          clickable
          v-ripple
          exact
          class="drawer-link"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ item.label }}</q-item-label>
            <q-item-label caption>{{ item.caption }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>

      <div class="drawer-footer">
        <q-card flat bordered class="drawer-summary-card">
          <q-card-section>
            <div class="text-subtitle2 text-weight-semibold">Actividad reciente</div>
            <div class="text-caption q-mt-xs">
              {{ authStore.analysisCount }} análisis registrados
            </div>
            <div class="text-caption">
              {{ authStore.positiveAnalysisCount }} con coincidencias detectadas
            </div>
          </q-card-section>
        </q-card>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth-store'
import { useTheme } from 'src/composables/use-theme'
import appLogo from 'src/assets/icono-tfg.svg'

const router = useRouter()
const authStore = useAuthStore()
const leftDrawerOpen = ref(false)
const { isDarkTheme } = useTheme()

const userInitials = computed(() =>
  [authStore.user?.name, authStore.user?.surname]
    .filter(Boolean)
    .join(' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
)

const navigationItems = computed(() =>
  authStore.isPatient
    ? [
        {
          label: 'Resumen',
          caption: 'Vista general de tu actividad',
          icon: 'dashboard',
          to: '/app/dashboard',
        },
        {
          label: 'Informes',
          caption: 'Historial de resultados personales',
          icon: 'description',
          to: '/app/reports',
        },
        {
          label: 'Perfil',
          caption: 'Datos del paciente',
          icon: 'person',
          to: '/app/profile',
        },
      ]
    : [
        {
          label: 'Resumen',
          caption: 'Vista general de la actividad',
          icon: 'dashboard',
          to: '/app/dashboard',
        },
        {
          label: 'Nuevo análisis',
          caption: 'Subir informe o secuencia',
          icon: 'upload_file',
          to: '/app/upload',
        },
        {
          label: 'Informes',
          caption: 'Historial y resultados',
          icon: 'description',
          to: '/app/reports',
        },
        {
          label: 'Perfil',
          caption: 'Datos del usuario',
          icon: 'badge',
          to: '/app/profile',
        },
      ],
)

authStore.init()

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>
