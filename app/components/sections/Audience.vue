<script setup lang="ts">
// Para quem: cartões altos com foto (ou cor sólida), título, texto e o link em destaque.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap">
      <SecHead :p="p" align="split" />
      <div class="i-aud">
        <TButton v-for="(it, i) in p.items" :key="i" :link="editing ? '/' : it.link" class="i-aud__card" :class="`i-aud__card--${it.style || 'foto'}`" source="para-quem">
          <img v-if="it.image && (it.style || 'foto') === 'foto'" :src="it.image" :alt="it.imageAlt || ''">
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <span v-if="it.linkLabel" class="go">{{ company.text(it.linkLabel) }} →</span>
        </TButton>
      </div>
    </div>
  </section>
</template>
