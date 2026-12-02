<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useHead({ title: notFound.value ? 'Página não encontrada' : 'Site indisponível' })
</script>

<template>
  <NuxtLayout>
    <section class="i-error">
      <p class="i-error__code">{{ error.statusCode }}</p>
      <h1>{{ notFound ? 'Não encontramos esta página' : 'O site está indisponível no momento' }}</h1>
      <p class="i-muted">{{ notFound ? 'O endereço pode ter mudado.' : 'Tente de novo em alguns instantes.' }}</p>
      <button type="button" class="i-btn i-btn--primary" @click="clearError({ redirect: '/' })">Ir para o início</button>
    </section>
  </NuxtLayout>
</template>
