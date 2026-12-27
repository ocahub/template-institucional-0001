<script setup lang="ts">
// Etapas lado a lado, cada uma sob uma linha colorida.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec">
    <div class="o-wrap">
      <TTitle tag="h2" class="o-h2 o-gap" path="title" :value="p.title" />
      <div class="o-time"><div v-for="(it, i) in p.items" :key="i" :class="`o-line-${it.color || 'barro'}`"><RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Etapa" /><RhText tag="p" class="o-muted i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml /></div></div>
    </div>
  </section>
</template>
