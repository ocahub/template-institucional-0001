<script setup lang="ts">
// Faixa de confiança: uma frase curta e os nomes (segmentos, clientes autorizados, selos) em letra de título.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const items = computed(() => templateList(p.value.items))
</script>

<template>
  <div class="i-trust">
    <div class="i-wrap">
      <RhText tag="p" path="text" :value="p.text" ph="Frase curta" ml />
      <ul v-if="!editing"><li v-for="x in items" :key="x">{{ company.text(x) }}</li></ul>
      <RhText v-else tag="p" class="i-pre i-trust__edit" path="items" :value="p.items" ph="Um nome por linha" ml />
    </div>
  </div>
</template>
