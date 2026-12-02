<script setup lang="ts">
// Topo das páginas internas: o caminho (Início › página-mãe › página), chamada, título, texto, botões e os morros.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const route = useRoute()
const { page } = useRhSite()
const company = useRhCompany()
const here = computed(() => page(route.path)?.title || '')
/** As páginas acima desta que existem (ex.: /planos em /planos/holistico), para o caminho. */
const parents = computed(() => {
  const parts = route.path.replace(/\/+$/, '').split('/').filter(Boolean)
  return parts.slice(0, -1).map((_, i) => '/' + parts.slice(0, i + 1).join('/'))
    .map(to => ({ to, title: page(to)?.title })).filter((x): x is { to: string, title: string } => !!x.title)
})
</script>

<template>
  <section :id="p.anchor || undefined" class="i-pagehead" :class="{ 'i-pagehead--flat': p.morros === 'nao' }">
    <div class="i-wrap">
      <p class="i-crumbs"><NuxtLink to="/">Início</NuxtLink> › <template v-for="x in parents" :key="x.to"><NuxtLink :to="x.to">{{ x.title }}</NuxtLink> › </template>{{ here }}</p>
      <SecHead :p="p" h1 />
      <div v-if="p.button || p.button2" class="i-actions">
        <TButton v-if="p.button" :link="p.link" class="i-btn i-btn--accent" source="topo">{{ company.text(p.button) }}</TButton>
        <TButton v-if="p.button2" :link="p.link2" class="i-btn i-btn--line" source="topo">{{ company.text(p.button2) }}</TButton>
      </div>
    </div>
    <Morros v-if="p.morros !== 'nao'" />
  </section>
</template>
