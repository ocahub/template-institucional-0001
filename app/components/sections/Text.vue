<script setup lang="ts">
// Texto corrido (política de privacidade, termos, uma página simples): título e parágrafos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap i-narrow">
      <SecHead :p="{ eyebrow: p.eyebrow, title: p.title }" />
      <RhText tag="div" class="i-pre i-paras" path="text" :value="p.text" ph="Texto" ml />
    </div>
  </section>
</template>
