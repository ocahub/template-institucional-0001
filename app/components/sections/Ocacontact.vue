<script setup lang="ts">
// Contato do visual Oca: título e canais (WhatsApp e e-mail da loja, e a demonstração) ao lado do
// formulário, que registra o lead no painel; o WhatsApp é opcional depois do envio.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const v = computed(() => company.values.value)
const { state, status, continueUrl, reset, submit: record } = useLead()
const topics = computed(() => templateList(p.value.formTopics))
const form = reactive({ name: '', email: '', phone: '', topic: '', message: '', website: '', ok: false })
const sent = ref(false)
function submit() {
  if (editing.value) return
  void record({ name: form.name, email: form.email, phone: form.phone, subject: form.topic, message: form.message, website: form.website }, [company.text(p.value.formIntro) || 'Olá! Vim pelo site.', `Nome: ${form.name}`, `E-mail: ${form.email}`, form.phone && `WhatsApp: ${form.phone}`, form.topic && `Assunto: ${form.topic}`, form.message && `Mensagem: ${form.message}`], 'contato')
  sent.value = true
}
</script>

<template>
  <section :id="p.anchor || undefined" class="o-contact">
    <div class="o-wrap o-cols">
      <div class="o-stack o-contact__left">
        <TTitle tag="h1" class="o-h1" path="title" :value="p.title" /><RhText tag="p" class="o-side i-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhWhatsappButton v-if="v.whatsapp" source="contato" class="o-channel o-bg-mostarda"><span><small>WhatsApp</small><b>{{ v.whatsapp }}</b></span><TIcon name="seta" /></RhWhatsappButton>
        <a v-if="v.email" :href="`mailto:${v.email}`" class="o-channel o-bg-branco"><span><small>E-mail</small><b>{{ v.email }}</b></span><TIcon name="seta" /></a>
        <TButton v-if="p.button" :link="p.link" source="contato" class="o-channel o-bg-barro"><span><small>{{ company.text(p.buttonLabel) }}</small><b>{{ company.text(p.button) }}</b></span><TIcon name="seta" /></TButton>
      </div>
      <form class="o-form" @submit.prevent="submit">
        <template v-if="!sent">
          <RhText tag="h2" class="o-h3" path="formTitle" :value="p.formTitle" ph="Título do formulário" />
          <label>Seu nome<input v-model="form.name" required autocomplete="name"></label>
          <div class="o-form__two"><label>E-mail<input v-model="form.email" type="email" required autocomplete="email"></label><label>WhatsApp<input v-model="form.phone" type="tel" autocomplete="tel"></label></div>
          <label v-if="topics.length">Sobre o que vamos falar?<select v-model="form.topic"><option value="" disabled>Escolha</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
          <label>Mensagem<textarea v-model="form.message" rows="5" /></label>
          <label class="i-check"><input v-model="form.ok" type="checkbox" required><RhText path="formConsent" :value="p.formConsent" ph="Concordo com o uso dos meus dados para o contato." /></label>
          <input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
          <button class="o-submit" type="submit"><RhText path="formButton" :value="p.formButton" ph="Enviar" /></button>
        </template>
        <div v-else role="status" class="o-stack"><h2 class="o-h3">{{ state === 'failed' ? 'Falta só enviar' : state === 'sending' ? 'Enviando...' : 'Mensagem enviada' }}</h2><p class="o-muted">{{ status }}</p><a v-if="continueUrl" :href="continueUrl" target="_blank" rel="noopener" data-rh-lead="off" class="o-submit">Continuar no WhatsApp</a><button type="button" class="o-again" @click="sent = false; reset()">Voltar ao formulário</button></div>
      </form>
    </div>
  </section>
</template>
