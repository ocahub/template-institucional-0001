<script setup lang="ts">
// O topo de uma seção: chamada pequena, título (com *destaque*), texto e um botão opcional.
const props = withDefaults(defineProps<{ p: Record<string, any>, align?: 'left' | 'center' | 'split', dark?: boolean, h1?: boolean }>(), { align: 'left', dark: false, h1: false })
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <div class="i-head" :class="`i-head--${align}`">
    <div>
      <RhText v-if="p.eyebrow || editing" tag="span" class="i-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle :tag="h1 ? 'h1' : 'h2'" path="title" :value="p.title" />
      <RhText v-if="p.text || editing" tag="p" class="i-lead i-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
    </div>
    <TButton v-if="align === 'split' && p.button" :link="p.link" :class="dark ? 'i-btn i-btn--ghost' : 'i-btn i-btn--line'" source="titulo">{{ company.text(p.button) }}</TButton>
  </div>
</template>
