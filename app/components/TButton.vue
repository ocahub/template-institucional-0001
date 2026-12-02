<script setup lang="ts">
/**
 * Botão/link do template: leva a uma página do site, a outro site (com UTM, se o
 * cabeçalho tiver a origem) ou, vazio, ao WhatsApp (com a mensagem, se houver).
 */
const props = withDefaults(defineProps<{ link?: string | null, message?: string, source?: string }>(), { link: '', message: '', source: 'site' })
const { global } = useRhSite()
const target = computed(() => templateLink(props.link))
const href = computed(() => templateUtm(target.value.to, global('header')?.props?.utmSource, props.source))
</script>

<template>
  <RhWhatsappButton v-if="target.kind === 'whatsapp'" :message="message" :source="source"><slot /></RhWhatsappButton>
  <a v-else-if="target.kind === 'external'" :href="href" target="_blank" rel="noopener"><slot /></a>
  <NuxtLink v-else :to="target.to"><slot /></NuxtLink>
</template>
