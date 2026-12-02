<script setup lang="ts">
// Topo das páginas internas: o caminho (Início › página), chamada, título, texto, botões e os morros.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const route = useRoute()
const { page } = useRhSite()
const company = useRhCompany()
const here = computed(() => page(route.path)?.title || '')
</script>

<template>
  <section :id="p.anchor || undefined" class="i-pagehead" :class="{ 'i-pagehead--flat': p.morros === 'nao' }">
    <div class="i-wrap">
      <p class="i-crumbs"><NuxtLink to="/">Início</NuxtLink> › {{ here }}</p>
      <SecHead :p="p" h1 />
      <div v-if="p.button || p.button2" class="i-actions">
        <TButton v-if="p.button" :link="p.link" class="i-btn i-btn--accent" source="topo">{{ company.text(p.button) }}</TButton>
        <TButton v-if="p.button2" :link="p.link2" class="i-btn i-btn--line" source="topo">{{ company.text(p.button2) }}</TButton>
      </div>
    </div>
    <Morros v-if="p.morros !== 'nao'" />
  </section>
</template>
