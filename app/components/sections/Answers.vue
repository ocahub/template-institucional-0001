<script setup lang="ts">
// Colunas com um tema, o texto e uma pergunta respondida embaixo ("O que isso evita?").
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" />
      <div class="i-qa3">
        <div v-for="(it, i) in p.items" :key="i">
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Tema" />
          <RhText tag="p" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <RhText tag="p" class="q" :path="`items.${i}.question`" :value="it.question" ph="Pergunta" />
          <RhText tag="p" :path="`items.${i}.answer`" :value="it.answer" ph="Resposta" ml />
        </div>
      </div>
    </div>
  </section>
</template>
