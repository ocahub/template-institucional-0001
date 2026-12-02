<script setup lang="ts">
// Prateleira de produtos/soluções: o "logo" (ícone colorido + nome), texto, pontos, o tipo e o link.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" />
      <div class="i-shelf">
        <div v-for="(it, i) in p.items" :key="i" class="i-soft">
          <div class="i-soft__logo"><i :class="`i-solid--${it.color || 'marca'}`"><TIcon :name="it.icon" /></i><RhText :path="`items.${i}.name`" :value="it.name" ph="Nome" /></div>
          <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <ul v-if="!editing"><li v-for="b in templateList(it.bullets)" :key="b">{{ company.text(b) }}</li></ul>
          <RhText v-else tag="p" class="i-pre" :path="`items.${i}.bullets`" :value="it.bullets" ph="Um ponto por linha" ml />
          <div class="i-soft__foot"><span class="kind">{{ company.text(it.kind) }}</span><TButton v-if="it.linkLabel" :link="it.link" class="i-link" :source="`solucoes`">{{ company.text(it.linkLabel) }} →</TButton></div>
        </div>
      </div>
    </div>
  </section>
</template>
