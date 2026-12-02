<script setup lang="ts">
import TButton from '~/components/TButton.vue'
// Grade de cartões com ícone, etiqueta, título, texto e o benefício (→), cada um levando a uma página.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap">
      <SecHead :p="p" align="split" />
      <div class="i-grid3">
        <component :is="editing || !it.link ? 'div' : TButton" v-for="(it, i) in p.items" :key="i" :link="it.link" class="i-module" source="modulos">
          <div class="i-module__top"><span class="i-ic i-ic--lg" :class="`i-ic--${it.color || 'marca'}`"><TIcon :name="it.icon" /></span><span v-if="it.pill" class="i-pill">{{ company.text(it.pill) }}</span></div>
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <RhText v-if="it.benefit || editing" tag="span" class="i-module__ben" :path="`items.${i}.benefit`" :value="it.benefit" ph="Benefício (opcional)" />
        </component>
      </div>
    </div>
  </section>
</template>
