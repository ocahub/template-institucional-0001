<script setup lang="ts">
// Serviços numa faixa escura: ícone, título, texto e os itens com ✓.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec i-bg-dark">
    <div class="i-wrap">
      <SecHead :p="p" align="split" dark />
      <div class="i-grid3">
        <div v-for="(it, i) in p.items" :key="i" class="i-service">
          <span class="i-ic i-ic--lg"><TIcon :name="it.icon" /></span>
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <ul v-if="!editing"><li v-for="b in templateList(it.bullets)" :key="b">{{ company.text(b) }}</li></ul>
          <RhText v-else tag="p" class="i-pre" :path="`items.${i}.bullets`" :value="it.bullets" ph="Um item por linha" ml />
        </div>
      </div>
    </div>
  </section>
</template>
