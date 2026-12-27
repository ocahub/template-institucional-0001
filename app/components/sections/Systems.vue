<script setup lang="ts">
// Cada sistema num quadro largo: foto com uma ilustração por cima, para quem é, o que faz,
// o preço e o botão (para o site do sistema ou o contato). Alterna os lados.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const out = (l?: string) => /^https?:/i.test(l ?? '')
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-sec--mid">
    <div class="o-wrap o-systems">
      <article v-for="(it, i) in p.items" :id="it.anchor || undefined" :key="i" :class="{ rev: Number(i) % 2 }">
        <div class="o-sys__art" :class="`o-bg-${it.color || 'mostarda'}`">
          <img v-if="it.image" :src="it.image" :alt="it.imageAlt || ''" :style="{ objectPosition: it.focus || undefined }" loading="lazy">
          <OcaArt :kind="it.art" />
        </div>
        <div class="o-stack">
          <RhText tag="span" class="o-sys__tag" :path="`items.${i}.tag`" :value="it.tag" ph="Para quem" />
          <RhText tag="h2" class="o-h2" :path="`items.${i}.title`" :value="it.title" ph="Nome do sistema" />
          <RhText tag="p" class="o-muted i-pre" :path="`items.${i}.text`" :value="it.text" ph="O que faz" ml />
          <ul v-if="!editing"><li v-for="t in templateList(it.list)" :key="t">{{ company.text(t) }}</li></ul>
          <RhText v-else tag="p" class="i-pre" :path="`items.${i}.list`" :value="it.list" ph="Um recurso por linha" ml />
          <RhText tag="strong" class="o-sys__price" :path="`items.${i}.price`" :value="it.price" ph="a partir de R$ 0,00 por mês" />
          <OcaButton v-if="it.button" :link="it.link" :out="out(it.link)" source="sistemas">{{ company.text(it.button) }}</OcaButton>
        </div>
      </article>
    </div>
  </section>
</template>
