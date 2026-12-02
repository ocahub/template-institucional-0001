<script setup lang="ts">
// Chamada final num quadro escuro: título, texto e dois botões; com o formulário de
// contato ao lado (abre o WhatsApp com a mensagem) ou só os botões.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { global } = useRhSite()
const company = useRhCompany()
const mark = computed(() => p.value.mark || global('header')?.props?.logoImage || '')
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec">
    <div class="i-wrap">
      <div class="i-final" :class="{ 'i-final--form': p.form !== 'nao' }">
        <img v-if="mark" class="i-final__mark" :src="mark" alt="">
        <div>
          <SecHead :p="p" dark />
          <div class="i-actions">
            <TButton v-if="p.button" :link="p.link" class="i-btn i-btn--accent" source="chamada-final">{{ company.text(p.button) }}</TButton>
            <TButton v-if="p.button2" :link="p.link2" class="i-btn i-btn--ghost" source="chamada-final">{{ company.text(p.button2) }}</TButton>
          </div>
        </div>
        <LeadForm v-if="p.form !== 'nao'" :p="p" source="chamada-final" />
      </div>
    </div>
  </section>
</template>
