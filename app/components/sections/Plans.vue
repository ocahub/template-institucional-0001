<script setup lang="ts">
// Planos em cartões: nome, para quem, preço com o período, o que inclui (✓) e o que não
// inclui (–), selo opcional e o botão. O plano em destaque ganha a borda na cor da marca.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" />
      <div class="i-plans">
        <div v-for="(it, i) in p.items" :key="i" class="i-plan" :class="{ best: it.best === 'sim' }">
          <span v-if="it.flag" class="flag">{{ company.text(it.flag) }}</span>
          <RhText v-if="it.group || editing" tag="small" class="i-plan__group" :path="`items.${i}.group`" :value="it.group" ph="Módulo (opcional)" />
          <RhText tag="h3" :path="`items.${i}.name`" :value="it.name" ph="Nome do plano" />
          <RhText tag="p" class="i-muted" :path="`items.${i}.text`" :value="it.text" ph="Para quem é" ml />
          <div class="price"><RhText :path="`items.${i}.price`" :value="it.price" ph="R$ 99" /> <small><RhText :path="`items.${i}.period`" :value="it.period" ph="/mês" /></small></div>
          <RhText v-if="it.note || editing" tag="p" class="i-plan__note" :path="`items.${i}.note`" :value="it.note" ph="Observação (opcional)" />
          <ul v-if="!editing">
            <li v-for="x in templateList(it.includes)" :key="x">{{ company.text(x) }}</li>
            <li v-for="x in templateList(it.excludes)" :key="`n${x}`" class="no">{{ company.text(x) }}</li>
          </ul>
          <template v-else>
            <RhText tag="p" class="i-pre" :path="`items.${i}.includes`" :value="it.includes" ph="O que inclui: um por linha" ml />
            <RhText tag="p" class="i-pre" :path="`items.${i}.excludes`" :value="it.excludes" ph="O que não inclui (opcional)" ml />
          </template>
          <TButton v-if="it.button" :link="it.link" class="i-btn i-btn--full" :class="it.best === 'sim' ? 'i-btn--primary' : 'i-btn--line'" source="planos">{{ company.text(it.button) }}</TButton>
        </div>
      </div>
      <RhText v-if="p.note || editing" tag="p" class="i-muted i-plans__note i-pre" path="note" :value="p.note" ph="Observação abaixo dos planos (opcional)" ml />
    </div>
  </section>
</template>
