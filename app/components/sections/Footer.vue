<script setup lang="ts">
// Rodapé escuro: a marca, o texto sobre a empresa e a linha da razão social; até 4 colunas
// de links; a linha final com os links legais e as preferências de cookies; o botão
// flutuante do WhatsApp.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { editing } = useRhSite()
const v = computed(() => company.values.value)
const legal = computed(() => templateLines(p.value.legalLinks))
const insta = company.instagramUrl
</script>

<template>
  <footer class="i-foot">
    <div class="i-wrap i-foot__cols">
      <div>
        <NuxtLink to="/" class="i-foot__brand" aria-label="Início"><BrandMark /></NuxtLink>
        <RhText tag="p" class="i-foot__about i-pre" path="about" :value="p.about" ph="Sobre a empresa" ml />
        <RhText v-if="p.note || editing" tag="p" class="i-foot__note" path="note" :value="p.note" ph="Razão social e CNPJ (opcional)" />
        <div class="i-foot__contact">
          <RhWhatsappButton v-if="v.whatsapp" source="rodape">WhatsApp {{ v.whatsapp }}</RhWhatsappButton>
          <a v-if="v.email" :href="`mailto:${v.email}`">{{ v.email }}</a>
          <a v-if="insta" :href="insta" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
      <nav v-for="(c, i) in p.columns" :key="i" :aria-label="c.title || 'Links'">
        <RhText tag="h5" :path="`columns.${i}.title`" :value="c.title" ph="Título da coluna" />
        <ul v-if="!editing"><li v-for="l in templateLines(c.links)" :key="l.label + l.link"><TButton :link="l.link" source="rodape">{{ company.text(l.label) }}</TButton></li></ul>
        <RhText v-else tag="p" class="i-pre" :path="`columns.${i}.links`" :value="c.links" ph="Um link por linha: Texto | /endereco" ml />
      </nav>
    </div>
    <div class="i-wrap i-legal">
      <span>© {{ new Date().getFullYear() }} {{ company.text(p.copyright) || store?.name }}</span>
      <span class="i-legal__links">
        <TButton v-for="(l, i) in legal" :key="i" :link="l.link" source="rodape">{{ company.text(l.label) }}</TButton>
        <RhCookiePreferences />
      </span>
    </div>
    <RhWhatsappButton v-if="p.floating !== 'nao' && v.whatsapp && !editing" class="i-wa" source="flutuante" :message="company.text(p.floatingMessage)" :aria-label="p.floatingLabel || 'Fale no WhatsApp'">
      <WhatsIcon />
    </RhWhatsappButton>
  </footer>
</template>
