<script setup lang="ts">
// Chamada final na faixa escura, com os morros e a oca no pé.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section class="o-closing">
    <svg viewBox="0 0 1280 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><ellipse cx="1010" cy="190" rx="430" ry="150" class="o-fill-mostarda" /><ellipse cx="250" cy="200" rx="480" ry="140" class="o-fill-barro" /><path d="M560 132a80 80 0 0 1 160 0z" class="o-fill-verde" /><path d="M603 132a37 37 0 0 1 74 0z" class="o-fill-mostarda" /><path d="M613 132l27-54 27 54z" class="o-fill-claro" /><rect y="130" width="1280" height="20" class="o-fill-terra" /></svg>
    <div class="o-wrap"><TTitle tag="h2" class="o-h2 o-h2--xl" path="title" :value="p.title" /><OcaButton v-if="p.button" :link="p.link" tone="claro" source="chamada-final">{{ company.text(p.button) }}</OcaButton></div>
  </section>
</template>
