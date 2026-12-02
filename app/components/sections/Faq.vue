<script setup lang="ts">
// Perguntas frequentes que abrem e fecham.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap i-narrow">
      <SecHead :p="p" />
      <details v-for="(it, i) in p.items" :key="i" class="i-faq" :open="editing || i === 0">
        <summary><RhText :path="`items.${i}.q`" :value="it.q" ph="Pergunta" /></summary>
        <RhText tag="p" class="i-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
      </details>
    </div>
  </section>
</template>
