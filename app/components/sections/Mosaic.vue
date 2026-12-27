<script setup lang="ts">
// Duas fotos e um número em mosaico; ao lado, título, texto, botão e até dois quadros.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-bg-branco">
    <div class="o-wrap o-cols">
      <div class="o-mosaic">
        <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy">
        <div class="o-bg-barro"><RhText tag="b" path="number" :value="p.number" ph="9" /><RhText tag="span" path="numberText" :value="p.numberText" ph="o que o número conta" /></div>
        <img v-if="p.image2" :src="p.image2" :alt="p.image2Alt || ''" loading="lazy">
      </div>
      <div class="o-stack">
        <TTitle tag="h2" class="o-h2" path="title" :value="p.title" />
        <RhText tag="p" class="o-muted i-pre" path="text" :value="p.text" ph="Texto" ml />
        <OcaButton v-if="p.button" :link="p.link" tone="claro" source="sobre">{{ company.text(p.button) }}</OcaButton>
        <div v-if="p.items?.length" class="o-boxes"><div v-for="(it, i) in p.items" :key="i"><RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Título" /><RhText tag="span" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml /></div></div>
      </div>
    </div>
  </section>
</template>
