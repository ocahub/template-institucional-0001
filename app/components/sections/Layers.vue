<script setup lang="ts">
// Camadas empilhadas (arquitetura, como funciona): o nome de cada camada e as etiquetas dela.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap">
      <SecHead :p="p" align="center" />
      <div class="i-arch">
        <div v-for="(it, i) in p.items" :key="i" class="i-layer" :class="`i-layer--${Number(i) % 4}`">
          <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Camada" />
          <div v-if="!editing" class="tags"><span v-for="t in templateList(it.tags)" :key="t">{{ company.text(t) }}</span></div>
          <RhText v-else tag="p" class="i-pre" :path="`items.${i}.tags`" :value="it.tags" ph="Uma etiqueta por linha" ml />
        </div>
      </div>
    </div>
  </section>
</template>
