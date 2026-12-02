<script setup lang="ts">
// Pilares numerados (01, 02, 03…): ícone, título e texto em cartões.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" align="center" />
      <div class="i-grid3">
        <div v-for="(it, i) in p.items" :key="i" class="i-pillar">
          <span class="n">{{ String(Number(i) + 1).padStart(2, '0') }}</span>
          <span class="i-ic i-ic--lg" :class="`i-ic--${it.color || 'marca'}`"><TIcon :name="it.icon" /></span>
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </div>
      </div>
    </div>
  </section>
</template>
