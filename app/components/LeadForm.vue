<script setup lang="ts">
/**
 * Formulário de contato (demonstração, orçamento): registra o lead no painel da empresa. O
 * WhatsApp dela, com a mensagem já escrita, é um botão opcional depois do envio. Conta como lead no Analytics/Meta (generate_lead).
 */
const props = withDefaults(defineProps<{ p: Record<string, any>, source?: string, light?: boolean }>(), { source: 'formulario', light: false })
const { editing } = useRhSite()
const company = useRhCompany()
const form = reactive({ name: '', company: '', email: '', phone: '', segment: '', topic: '', message: '', website: '', ok: false })
const topics = computed(() => templateList(props.p.formTopics))
const segments = computed(() => templateList(props.p.formSegments))
const { submit: record, state, status, continueUrl } = useLead()

function submit() {
  if (editing.value) return
  void record(
    {
      name: form.name, email: form.email, phone: form.phone, subject: form.topic, website: form.website,
      message: [form.company && `Empresa: ${form.company}`, form.segment && `Segmento: ${form.segment}`, form.message].filter(Boolean).join('\n')
    },
    [
      company.text(props.p.formIntro) || 'Olá! Vim pelo site.',
      `Nome: ${form.name}`,
      form.company && `Empresa: ${form.company}`,
      `E-mail: ${form.email}`,
      form.phone && `WhatsApp: ${form.phone}`,
      form.segment && `Segmento: ${form.segment}`,
      form.topic && `Assunto: ${form.topic}`,
      form.message && `Mensagem: ${form.message}`
    ],
    props.source
  )
}
</script>

<template>
  <form class="i-form" :class="{ 'i-form--light': light }" @submit.prevent="submit">
    <RhText tag="h3" path="formTitle" :value="p.formTitle" ph="Título do formulário" />
    <div class="i-two">
      <label class="i-f">Nome<input v-model="form.name" required placeholder="Seu nome" autocomplete="name"></label>
      <label class="i-f">Empresa<input v-model="form.company" placeholder="Nome da empresa" autocomplete="organization"></label>
    </div>
    <div class="i-two">
      <label class="i-f">E-mail<input v-model="form.email" type="email" required placeholder="voce@empresa.com.br" autocomplete="email"></label>
      <label class="i-f">WhatsApp<input v-model="form.phone" placeholder="(00) 00000-0000" autocomplete="tel"></label>
    </div>
    <div :class="{ 'i-two': segments.length && topics.length }">
      <label v-if="segments.length" class="i-f">Segmento<select v-model="form.segment"><option value="" disabled>Escolha</option><option v-for="s in segments" :key="s">{{ s }}</option></select></label>
      <label v-if="topics.length" class="i-f"><RhText path="formTopicsLabel" :value="p.formTopicsLabel" ph="Assunto" /><select v-model="form.topic"><option value="" disabled>Escolha</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
    </div>
    <p v-if="editing" class="i-hint">Assuntos e segmentos: um por linha, no painel ao lado.</p>
    <label v-if="p.formMessage !== 'nao'" class="i-f">Mensagem<textarea v-model="form.message" rows="3" placeholder="Conte um pouco do seu negócio" /></label>
    <label class="i-check"><input v-model="form.ok" type="checkbox" required> <RhText path="formConsent" :value="p.formConsent" ph="Concordo com o uso dos meus dados para o contato." /></label>
    <button class="i-btn i-btn--primary i-btn--full" type="submit" :disabled="state === 'sending'"><RhText path="formButton" :value="p.formButton" ph="Enviar" /></button>
    <input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
    <p v-if="state" class="i-ok" role="status">{{ status }}</p>
    <a v-if="continueUrl" :href="continueUrl" target="_blank" rel="noopener" data-rh-lead="off" class="i-btn i-btn--full">Continuar no WhatsApp</a>
  </form>
</template>
