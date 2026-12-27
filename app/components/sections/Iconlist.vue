<script setup lang="ts">
import TButton from '~/components/TButton.vue'
// Lista em três colunas, com ícone, título, texto e link em cada linha.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec">
    <div class="o-wrap">
      <OcaHead :p="p" />
      <div class="o-iconlist">
        <component :is="editing || !it.link ? 'div' : TButton" v-for="(it, i) in p.items" :key="i" :link="editing ? undefined : it.link" source="modulos">
          <i><TIcon :name="it.icon" /></i><span><RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Título" /><RhText tag="small" :path="`items.${i}.text`" :value="it.text" ph="Texto" /></span>
        </component>
      </div>
    </div>
  </section>
</template>
