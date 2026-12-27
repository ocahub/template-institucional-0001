<script setup lang="ts">
// Botão do visual Oca: a pílula com o texto e as setas na ponta mostarda.
withDefaults(defineProps<{ link?: string | null, source?: string, tone?: 'escuro' | 'claro', out?: boolean }>(), { link: '', source: 'site', tone: 'escuro', out: false })
</script>

<template>
  <TButton :link="link" :source="source" class="o-btn" :class="`o-btn--${tone}`">
    <span><slot /></span>
    <svg v-if="out" viewBox="0 0 44 20" aria-hidden="true"><path d="M17 15L27 5M18 5h9v9" /></svg>
    <svg v-else viewBox="0 0 40 18" aria-hidden="true"><path d="M13 4l5 5-5 5M20 4l5 5-5 5" /></svg>
  </TButton>
</template>
