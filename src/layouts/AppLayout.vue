<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'

const { language, toggleLanguage } = useLanguage()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-base text-text-primary transition-colors duration-300">
    <!-- Navbar -->
    <header
      class="sticky top-0 z-50 h-16 flex items-center border-b border-white/10 bg-base/80 backdrop-blur"
    >
      <div class="max-w-6xl mx-auto px-6 w-full flex justify-between items-center">
        <span class="font-semibold tracking-tight">
          Ernesto<span class="text-accent">.</span>
        </span>

        <button
          @click="toggleLanguage"
          class="px-3 py-1 rounded-md bg-base-soft text-xs font-mono text-text-secondary hover:text-accent transition-colors"
        >
          {{ language.toUpperCase() }}
        </button>
      </div>
    </header>

    <!-- Main -->
    <main class="flex-1 flex flex-col">
      <div class="flex-1 max-w-6xl mx-auto px-6 w-full flex flex-col">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <footer
      class="h-16 flex items-center justify-center text-sm text-text-secondary border-t border-white/10"
    >
      © 2026 Ernesto Zazueta
    </footer>
  </div>
</template>
