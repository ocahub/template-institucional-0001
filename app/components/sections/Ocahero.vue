<script setup lang="ts">
// Abertura do visual Oca: título em caixa alta com destaque, botão e WhatsApp; ao lado, a
// foto redonda dentro do prato de barro, com até três avisos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const phone = computed(() => company.values.value.whatsapp)
const clip = useId()
</script>

<template>
  <section class="o-hero">
    <div class="o-wrap o-hero__grid">
      <div class="o-hero__copy">
        <RhText v-if="p.eyebrow || editing" tag="span" class="o-chip" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" class="o-h1" path="title" :value="p.title" />
        <RhText tag="p" class="o-hero__text i-pre" path="text" :value="p.text" ph="Texto" ml />
        <div class="o-hero__actions">
          <OcaButton v-if="p.button" :link="p.link" source="abertura">{{ company.text(p.button) }}</OcaButton>
          <RhWhatsappButton v-if="phone && p.phoneLabel" source="abertura" class="o-phone">
            <span class="o-phone__ic"><TIcon name="telefone" /></span><span><small>{{ company.text(p.phoneLabel) }}</small><b>{{ phone }}</b></span>
          </RhWhatsappButton>
        </div>
      </div>
      <div class="o-plate">
        <div class="o-plate__in">
          <svg viewBox="0 0 600 590" aria-hidden="true"><circle cx="300" cy="310" r="300" class="o-fill-terra" /><circle cx="300" cy="310" r="279" class="o-plate__dots" /><circle cx="300" cy="310" r="260" class="o-fill-claro" /></svg>
          <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" width="684" height="684" fetchpriority="high">
          <svg viewBox="0 0 600 590" aria-hidden="true" class="o-plate__front"><defs><clipPath :id="clip"><circle cx="300" cy="310" r="258" /></clipPath></defs><g :clip-path="`url(#${clip})`"><ellipse cx="455" cy="590" rx="240" ry="112" class="o-fill-mostarda" /><ellipse cx="135" cy="596" rx="240" ry="112" class="o-fill-barro" /><path d="M222 552a78 78 0 0 1 156 0z" class="o-fill-verde" /><path d="M263 552a37 37 0 0 1 74 0z" class="o-fill-mostarda" /><path d="M273 552l27-54 27 54z" class="o-fill-claro" /><rect y="550" width="600" height="50" class="o-fill-terra" /></g></svg>
        </div>
        <template v-for="n in 3" :key="n">
          <div v-if="p[`float${n}Title`]" class="o-note" :class="`o-note--${n}`"><b>{{ company.text(p[`float${n}Title`]) }}</b><span>{{ company.text(p[`float${n}Text`]) }}</span></div>
        </template>
      </div>
    </div>
    <p v-if="editing" class="o-wrap i-hint">A foto e os avisos: no painel ao lado. O telefone vem dos contatos da loja.</p>
  </section>
</template>
