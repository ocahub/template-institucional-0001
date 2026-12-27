<script setup lang="ts">
// Topo das páginas internas do visual Oca: título em caixa alta e texto na faixa escura;
// opcional, os dois blocos com o significado do nome.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section class="o-top" :class="{ 'o-top--blocks': p.items?.length }">
    <div class="o-wrap">
      <div class="o-split"><TTitle tag="h1" class="o-h1" path="title" :value="p.title" /><RhText tag="p" class="o-side i-pre" path="text" :value="p.text" ph="Texto (opcional)" ml /></div>
      <div v-if="p.items?.length" class="o-naming">
        <div v-for="(it, i) in p.items" :key="i" :class="`o-bg-${it.color || 'barro'}`">
          <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Palavra" /><RhText tag="span" :path="`items.${i}.text`" :value="it.text" ph="Significado" />
        </div>
      </div>
    </div>
  </section>
</template>
