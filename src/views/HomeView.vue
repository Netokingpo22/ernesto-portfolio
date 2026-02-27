<script setup lang="ts">
</script>

<template>
  <section id="hero" class="min-h-[80vh] flex flex-col justify-center">
    <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
      Ernesto Zazueta<span class="text-accent">.</span>
    </h1>
    <p class="mt-6 text-xl text-text-secondary max-w-2xl leading-relaxed">
      {{ $t('hero.title') }}
    </p>
    <div class="mt-10 flex flex-wrap gap-4">
      <!-- Primary Button -->
      <button class="px-6 py-3 rounded-lg bg-accent text-text-primary dark:text-base duration-200 font-medium">
        View Projects
      </button>

      <!-- Secondary Button -->
      <button
        class="px-6 py-3 rounded-lg border border-white/50 text-text-primary dark:text-base hover:border-accent dark:border-black/50 hover:text-accent transition-colors duration-200">
        Contact
      </button>
    </div>
  </section>

  <section id="about"></section>
  <section id="skills"></section>
  <section id="projects"></section>
  <section id="philosophy"></section>
  <section id="contact"></section>
</template>