<script setup lang="ts"></script>

<template>
  <section class="min-h-[100vh] flex flex-col justify-center">
    <div class="absolute inset-0 opacity-[0.02] bg-noise pointer-events-none"></div>
    <!-- Terminal hint -->
    <p class="font-mono text-xs text-accent/70 mb-4">> system.identity</p>

    <!-- Name -->
    <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
      Ernesto Zazueta<span class="text-accent">.</span>
    </h1>

    <!-- Role -->
    <p class="mt-3 text-text-secondary">{{ $t('hero.role') }}</p>

    <!-- Stack -->
    <p class="mt-1 text-sm font-mono text-text-secondary">
      <span class="text-accent">Go</span> · <span class="text-accent">Spring Boot</span> ·
      <span class="text-accent">Django</span>
    </p>

    <!-- Description -->
    <p class="mt-5 text-lg text-text-secondary/90 max-w-2xl leading-relaxed">
      {{ $t('hero.description') }}
    </p>

    <!-- Actions -->
    <div class="mt-8 flex flex-wrap gap-4">
      <button
        class="px-6 py-3 rounded-lg bg-accent text-black font-medium hover:bg-accent-soft transition"
      >
        {{ $t('hero.projects') }}
      </button>

      <button
        class="px-6 py-3 rounded-lg border border-white/10 hover:border-accent/50 hover:text-accent transition"
      >
        {{ $t('hero.contact') }}
      </button>
    </div>
  </section>
</template>
<style>
.bg-noise {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='3'/%3E%3CfeFuncG type='linear' slope='3'/%3E%3CfeFuncB type='linear' slope='3'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  background-size: 500px 500px;
}
</style>
