<script setup lang="ts">
// A marca em destaque: o símbolo grande num quadro claro (com legenda) e, ao lado, o texto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { global, editing } = useRhSite()
const image = computed(() => p.value.image || global('header')?.props?.logoImage || '/favicon.svg')
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec">
    <div class="i-wrap i-brandsec">
      <div class="i-brandsec__art">
        <img v-if="image" :src="image" :alt="p.imageAlt || ''">
        <RhText v-if="p.caption || editing" tag="p" path="caption" :value="p.caption" ph="Legenda (opcional)" />
      </div>
      <div class="i-brandsec__text">
        <SecHead :p="{ eyebrow: p.eyebrow, title: p.title }" />
        <RhText tag="div" class="i-pre i-paras" path="text" :value="p.text" ph="Texto (parágrafos separados por linha em branco)" ml />
      </div>
    </div>
  </section>
</template>
