<script setup lang="ts">
// Título à esquerda e, à direita, o texto ou o botão da seção (visual Oca).
const props = defineProps<{ p: Record<string, any> }>()
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <div class="o-head">
    <TTitle tag="h2" class="o-h2" path="title" :value="props.p.title" />
    <RhText v-if="props.p.text || (editing && !props.p.button)" tag="p" class="i-pre" path="text" :value="props.p.text" ph="Texto (opcional)" ml />
    <OcaButton v-else-if="props.p.button" :link="props.p.link" tone="claro" source="titulo">{{ company.text(props.p.button) }}</OcaButton>
  </div>
</template>
