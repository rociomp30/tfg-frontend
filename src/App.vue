<template>
  <router-view />
</template>

<script setup>
import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { getStoredTheme } from 'src/composables/use-theme'

const $q = useQuasar()

$q.dark.set(getStoredTheme() === 'dark')

watch(
  () => $q.dark.isActive,
  (isDark) => {
    if (typeof document !== 'undefined') {
      document.body.setAttribute('data-theme', isDark ? 'dark' : 'light')
    }
  },
  { immediate: true },
)
</script>
