<script setup lang="ts">
// Narrativa com duas fotos sobrepostas e um selo; ao lado, o texto, as etiquetas
// (riscadas = o que fica para trás; normais = o que a empresa entrega) e uma citação.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const no = computed(() => templateList(p.value.chipsNo))
const yes = computed(() => templateList(p.value.chipsYes))
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap i-story" :class="{ 'i-story--flip': p.side === 'direita' }">
      <div class="i-story__photos">
        <img v-if="p.image" class="p1" :src="p.image" :alt="p.imageAlt || ''">
        <img v-if="p.image2" class="p2" :src="p.image2" :alt="p.image2Alt || ''">
        <div v-if="p.badgeTitle || editing" class="i-story__badge"><RhText tag="b" path="badgeTitle" :value="p.badgeTitle" ph="Selo: destaque" /><RhText path="badgeText" :value="p.badgeText" ph="Selo: texto" /></div>
      </div>
      <div>
        <SecHead :p="p" />
        <div v-if="no.length || yes.length" class="i-chips">
          <span v-for="x in no" :key="`n${x}`" class="x">{{ company.text(x) }}</span>
          <span v-for="x in yes" :key="`y${x}`">{{ company.text(x) }}</span>
        </div>
        <p v-if="editing" class="i-hint">Etiquetas riscadas e normais: uma por linha, no painel ao lado.</p>
        <RhText v-if="p.text2 || editing" tag="p" class="i-muted i-pre" path="text2" :value="p.text2" ph="Segundo parágrafo (opcional)" ml />
        <RhText v-if="p.quote || editing" tag="blockquote" class="i-quote" path="quote" :value="p.quote" ph="Citação (opcional)" ml />
      </div>
    </div>
  </section>
</template>
