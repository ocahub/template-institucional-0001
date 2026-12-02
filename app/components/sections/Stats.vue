<script setup lang="ts">
// Números grandes numa faixa e, abaixo, a linha do tempo (até 4 marcos com uma cor cada).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" />
      <div v-if="p.stats?.length" class="i-stats">
        <div v-for="(s, i) in p.stats" :key="i" class="i-stat"><RhText tag="b" :path="`stats.${i}.value`" :value="s.value" ph="9" /><RhText :path="`stats.${i}.label`" :value="s.label" ph="o que o número diz" /></div>
      </div>
      <div v-if="p.steps?.length" class="i-timeline">
        <div v-for="(s, i) in p.steps" :key="i" class="i-tl"><RhText tag="small" :path="`steps.${i}.kicker`" :value="s.kicker" ph="Etapa" /><RhText tag="h3" :path="`steps.${i}.title`" :value="s.title" ph="Título" /><RhText tag="p" class="i-pre" :path="`steps.${i}.text`" :value="s.text" ph="Texto" ml /></div>
      </div>
    </div>
  </section>
</template>
