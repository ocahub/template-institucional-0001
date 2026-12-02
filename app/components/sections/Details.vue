<script setup lang="ts">
// Detalhe de cada solução/módulo: à esquerda (fixo ao rolar) ícone, chamada, título e
// resumo; à direita, os recursos em cartões e o "Bom para". Com a barra de atalhos no topo.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const extra = computed(() => templateLines(p.value.navExtra))
</script>

<template>
  <div>
    <nav v-if="p.nav !== 'nao'" class="i-subnav" aria-label="Atalhos">
      <div class="i-wrap">
        <a v-for="(it, i) in p.items" :key="i" :href="`#${it.anchor}`">{{ company.text(it.short || it.title) }}</a>
        <a v-for="l in extra" :key="l.link" :href="l.link">{{ company.text(l.label) }}</a>
      </div>
    </nav>
    <section class="i-sec i-sec--top">
      <div class="i-wrap">
        <div v-for="(it, i) in p.items" :id="it.anchor || undefined" :key="i" class="i-mod">
          <div class="i-mod__side">
            <span class="i-ic i-ic--xl" :class="`i-ic--${it.color || 'marca'}`"><TIcon :name="it.icon" /></span>
            <RhText v-if="it.eyebrow || editing" tag="span" class="i-eyebrow" :path="`items.${i}.eyebrow`" :value="it.eyebrow" ph="Chamada" />
            <RhText tag="h2" :path="`items.${i}.title`" :value="it.title" ph="Título" />
            <RhText tag="p" class="i-muted" :path="`items.${i}.text`" :value="it.text" ph="Resumo" ml />
          </div>
          <div>
            <div v-if="!editing" class="i-feat"><div v-for="(f, k) in templateParts(it.features)" :key="k"><b>{{ company.text(f[0]) }}<span v-if="f[2]" class="i-pill">{{ company.text(f[2]) }}</span></b><p>{{ company.text(f[1]) }}</p></div></div>
            <RhText v-else tag="p" class="i-pre" :path="`items.${i}.features`" :value="it.features" ph="Um recurso por linha: Título | texto | etiqueta (opcional)" ml />
            <p v-if="it.forWho || editing" class="i-mod__for"><b>Bom para:</b> <RhText :path="`items.${i}.forWho`" :value="it.forWho" ph="para quem é (opcional)" /></p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
