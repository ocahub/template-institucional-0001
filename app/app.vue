<script setup lang="ts">
// Título e ícone do site (do build, pelo kit); a cor do navegador segue a paleta.
const store = useRhStore()
const { content, global } = useRhSite()
const icon = computed(() => global('header')?.props?.favicon || global('header')?.props?.logoImage || store.value?.logoUrl || '/favicon.svg')
useHead({
  titleTemplate: title => (title && title !== store.value?.name ? `${title} | ${store.value?.name ?? ''}` : store.value?.name ?? 'Site'),
  link: [{ rel: 'icon', href: icon }],
  meta: [{ name: 'theme-color', content: computed(() => templatePalette(content.value?.theme).dark) }]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
