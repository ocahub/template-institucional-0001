<script setup lang="ts">
// Cartões de pergunta e resposta curta, cada um com um link para saber mais.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone !== 'branco' }">
    <div class="i-wrap">
      <SecHead :p="p" align="center" />
      <div class="i-questions">
        <div v-for="(it, i) in p.items" :key="i" class="i-qcard">
          <RhText tag="q" :path="`items.${i}.q`" :value="it.q" ph="Pergunta" />
          <RhText tag="p" class="i-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
          <TButton v-if="it.linkLabel" :link="it.link" class="i-link" source="perguntas">{{ company.text(it.linkLabel) }} →</TButton>
        </div>
      </div>
    </div>
  </section>
</template>
