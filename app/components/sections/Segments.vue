<script setup lang="ts">
import TButton from '~/components/TButton.vue'
// Faixa escura com cartões coloridos: foto, nome e frase de cada sistema ou segmento.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-bg-escuro">
    <div class="o-wrap">
      <OcaHead :p="p" />
      <div class="o-segments">
        <component :is="editing || !it.link ? 'div' : TButton" v-for="(it, i) in p.items" :key="i" :link="editing ? undefined : it.link" source="sistemas" :class="`o-bg-${it.color || 'mostarda'}`">
          <img v-if="it.image" :src="it.image" :alt="it.imageAlt || ''" :style="{ objectPosition: it.focus || undefined }" loading="lazy">
          <div v-else-if="it.art" class="o-segments__art"><OcaArt :kind="it.art" /></div>
          <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Nome" /><RhText tag="span" :path="`items.${i}.text`" :value="it.text" ph="Frase" />
        </component>
      </div>
    </div>
  </section>
</template>
