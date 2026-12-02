<script setup lang="ts">
// A marca do cabeçalho: o símbolo (imagem) e o nome em duas cores ("Sua" + "Marca").
// Sem nome e sem símbolo, vale o logotipo e o nome da loja.
const { global } = useRhSite()
const store = useRhStore()
const company = useRhCompany()
const p = computed(() => (global('header')?.props ?? {}) as Record<string, any>)
const logo = computed(() => p.value.logoImage || store.value?.logoUrl || '')
const name = computed(() => company.text(p.value.logo) || (p.value.logoAccent ? '' : store.value?.name || ''))
const accent = computed(() => company.text(p.value.logoAccent))
const full = computed(() => `${name.value}${accent.value}` || store.value?.name || '')
</script>

<template>
  <span class="i-brand">
    <img v-if="logo" :src="logo" alt="">
    <span v-if="p.logoMode !== 'imagem'" class="i-brand__wm">{{ name }}<span v-if="accent">{{ accent }}</span></span>
    <span v-else class="i-sr">{{ full }}</span>
  </span>
</template>
