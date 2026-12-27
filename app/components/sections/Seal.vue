<script setup lang="ts">
// Faixa de barro com a história da marca, as cores e o selo.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { global } = useRhSite()
const seal = computed(() => p.value.image || global('header')?.props?.logoImage || '')
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-bg-terra">
    <div class="o-wrap o-cols">
      <div class="o-stack">
        <TTitle tag="h2" class="o-h2" path="title" :value="p.title" /><RhText tag="p" class="i-pre" path="text" :value="p.text" ph="Texto" ml />
        <div v-if="p.items?.length" class="o-colors"><span v-for="(it, i) in p.items" :key="i"><i :class="`o-bg-${it.color || 'barro'}`" /><RhText :path="`items.${i}.title`" :value="it.title" ph="Cor" /></span></div>
      </div>
      <img v-if="seal" :src="seal" :alt="p.imageAlt || ''" class="o-seal" loading="lazy">
    </div>
  </section>
</template>
