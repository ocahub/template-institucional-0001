<script setup lang="ts">
// Contato: os canais em cartões (ícone, título, texto e link) e o formulário ao lado,
// que abre o WhatsApp (ou o e-mail) com a mensagem pronta.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec">
    <div class="i-wrap i-contact">
      <div class="i-channels">
        <div v-for="(it, i) in p.items" :key="i" class="i-channel">
          <span class="i-ic i-ic--xl" :class="`i-ic--${it.color || 'marca'}`"><TIcon :name="it.icon" /></span>
          <div>
            <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Canal" />
            <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
            <TButton v-if="it.linkLabel" :link="it.link" class="i-link" source="contato">{{ company.text(it.linkLabel) }} →</TButton>
          </div>
        </div>
      </div>
      <LeadForm :p="p" source="contato" light />
    </div>
  </section>
</template>
