<script setup lang="ts">
// Foto grande de um lado, título e texto do outro.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-bg-branco">
    <div class="o-wrap o-cols">
      <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" class="o-photo" loading="lazy">
      <div class="o-stack"><TTitle tag="h2" class="o-h2" path="title" :value="p.title" /><RhText tag="p" class="o-muted i-pre" path="text" :value="p.text" ph="Texto" ml /></div>
    </div>
  </section>
</template>
