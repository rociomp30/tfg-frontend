<template>
  <q-layout view="hHh lpR fFf" class="auth-layout">
    <div class="auth-topbar">
      <div class="auth-brand">
        <img :src="appLogo" alt="TFG Genetic" class="brand-logo" />
        <div>
          <div class="text-subtitle2 text-weight-bold">TFG Genetic</div>
          <div class="text-caption">Análisis genético asistido</div>
        </div>
      </div>

      <div class="theme-switcher">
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
    </div>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useTheme } from 'src/composables/use-theme'
import appLogo from 'src/assets/icono-tfg.svg'

const { isDarkTheme } = useTheme()
</script>
