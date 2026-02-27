<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { useTheme } from '@/composables/useTheme'
import { onMounted } from 'vue'

const { toggleTheme, initTheme } = useTheme()

onMounted(() => {
  initTheme()
})
</script>

<template>
  <AppLayout>
    <RouterView />
  </AppLayout>
</template>