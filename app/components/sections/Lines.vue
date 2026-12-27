<script setup lang="ts">
// Título (com texto, link e foto opcionais) de um lado; do outro, itens em linhas ou perguntas que abrem.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const faq = computed(() => p.value.mode === 'perguntas')
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec" :class="{ 'o-bg-branco': p.tone === 'branco' }">
    <div class="o-wrap o-aside">
      <div>
        <TTitle tag="h2" class="o-h2" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="o-muted i-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
        <TButton v-if="p.button" :link="p.link" class="o-link" source="linhas">{{ company.text(p.button) }}</TButton>
        <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy" class="o-aside__img">
      </div>
      <div class="o-lines">
        <template v-for="(it, i) in p.items" :key="i">
          <details v-if="faq && !editing" :open="Number(i) === 0"><summary>{{ company.text(it.title) }}</summary><p class="i-pre">{{ company.text(it.text) }}</p></details>
          <div v-else><RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" /><RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml /></div>
        </template>
      </div>
    </div>
  </section>
</template>
