<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { useLanguage } from '@/composables/useLanguage'

const { toggleTheme } = useTheme()
const { toggleLanguage } = useLanguage()
</script>

<template>
    <div
        class="min-h-screen flex flex-col bg-base text-text-primary dark:bg-white dark:text-black transition-colors duration-300">
        <!-- Navbar -->
        <header class="h-16 flex items-center border-b border-white/5">
            <div class="max-w-6xl mx-auto px-6 w-full flex justify-between items-center">
                <span class="font-semibold tracking-tight">
                    Ernesto<span class="text-accent">.</span>
                </span>
                <div class="flex items-center gap-4">
                    <!-- Language -->
                    <button @click="toggleLanguage"
                        class="text-sm text-text-secondary hover:text-accent transition-colors">
                        ES / EN
                    </button>
                    <!-- Theme -->
                    <button @click="toggleTheme"
                        class="text-sm text-text-secondary hover:text-accent transition-colors">
                        Theme
                    </button>
                </div>
            </div>
        </header>
        <!-- Main Content -->
        <main class="flex-1">
            <div class="max-w-6xl mx-auto px-6 py-16">
                <slot />
            </div>
        </main>
        <!-- Footer -->
        <footer class="h-16 flex items-center justify-center text-sm text-text-secondary border-t border-white/5">
            © 2026 Ernesto Zazueta
        </footer>
    </div>
</template>