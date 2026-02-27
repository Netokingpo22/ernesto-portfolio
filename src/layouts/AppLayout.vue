<script setup lang="ts">
</script>

<template>
    <div
        class="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300">

        <!-- Navbar -->
        <header class="h-16 flex items-center border-b border-gray-200 dark:border-gray-800">
            <div class="max-w-6xl mx-auto px-6 w-full">
                Navbar
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1">
            <div class="max-w-6xl mx-auto px-6 py-12">
                <slot />
            </div>
        </main>

        <!-- Footer -->
        <footer
            class="h-16 flex items-center justify-center text-sm opacity-60 border-t border-gray-200 dark:border-gray-800">
            © 2026 Ernesto Zazueta
        </footer>

    </div>
</template>