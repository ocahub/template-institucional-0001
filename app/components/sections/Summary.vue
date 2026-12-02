<script setup lang="ts">
// "Em resumo": um quadro com o título à esquerda e a lista de pontos com ✓ (início em negrito).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const items = computed(() => templateParts(p.value.items))
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <div class="i-summary">
        <SecHead :p="p" />
        <ul v-if="!editing"><li v-for="(x, i) in items" :key="i"><span><b>{{ company.text(x[0]) }}</b>{{ x[1] ? ` ${company.text(x[1])}` : '' }}</span></li></ul>
        <RhText v-else tag="p" class="i-pre" path="items" :value="p.items" ph="Um ponto por linha: Começo em negrito | resto do texto" ml />
      </div>
    </div>
  </section>
</template>
