<script setup lang="ts">
// Pedido de demonstração: tema, dia e horário de preferência e contato. O pedido fica
// registrado no painel e abre o WhatsApp; a equipe confirma. Não reserva a agenda, e o texto diz isso.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const { state, whatsapp, submit: record } = useLead()
const topics = computed(() => templateList(p.value.topics))
const hours = computed(() => templateList(p.value.hours))
const W = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const M = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
// A página é gerada no build: o calendário só existe no navegador, com a data de hoje.
const today = ref<Date | null>(null)
const shift = ref(0)
const day = ref<Date | null>(null)
const hour = ref('')
const topic = ref('')
const notice = ref('')
const sent = ref(false)
const form = reactive({ name: '', company: '', email: '', phone: '', website: '', ok: false })
const open = (d: Date) => !!today.value && d > today.value && d.getDay() !== 0 && d.getDay() !== 6
const month = computed(() => today.value ? new Date(today.value.getFullYear(), today.value.getMonth() + shift.value, 1) : null)
const days = computed(() => {
  const m = month.value
  return m ? Array.from({ length: new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate() }, (_, i) => new Date(m.getFullYear(), m.getMonth(), i + 1)) : []
})
onMounted(() => {
  const n = new Date()
  today.value = new Date(n.getFullYear(), n.getMonth(), n.getDate())
  topic.value = topics.value[0] ?? ''
  if (!days.value.some(open)) shift.value = 1
})
const label = (d: Date) => `${W[d.getDay()]}, ${d.getDate()} de ${M[d.getMonth()]}`
const when = computed(() => day.value ? label(day.value) + (hour.value ? `, às ${hour.value}` : '') : 'Escolha o dia')
function submit() {
  if (editing.value) return
  if (!day.value || !hour.value) { notice.value = 'Escolha o dia e o horário.'; return }
  notice.value = ''
  void record({ name: form.name, email: form.email, phone: form.phone, subject: `Demonstração: ${topic.value}`, website: form.website, message: [`Preferência: ${when.value} (horário de Brasília)`, form.company && `Negócio: ${form.company}`].filter(Boolean).join('\n') }, [company.text(p.value.intro) || 'Olá! Quero agendar uma demonstração.', `Tema: ${topic.value}`, `Preferência: ${when.value} (horário de Brasília)`, `Nome: ${form.name}`, form.company && `Negócio: ${form.company}`, `E-mail: ${form.email}`, `WhatsApp: ${form.phone}`], 'demonstracao', 'demonstracao')
  sent.value = true
}
</script>

<template>
  <section :id="p.anchor || undefined" class="o-booking">
    <div class="o-wrap">
      <form v-if="!sent" class="o-booking__card" @submit.prevent="submit">
        <div class="o-booking__main">
          <fieldset v-if="topics.length"><legend>O que você quer ver?</legend><div class="o-chips"><button v-for="t in topics" :key="t" type="button" :aria-pressed="topic === t" @click="topic = t">{{ t }}</button></div></fieldset>
          <fieldset><legend>Qual o melhor dia e horário?</legend>
            <div class="o-when">
              <div class="o-cal">
                <div class="o-cal__top"><b>{{ month ? `${M[month.getMonth()]} de ${month.getFullYear()}` : ' ' }}</b><span><button type="button" aria-label="Mês anterior" :disabled="shift === 0" @click="shift--">‹</button><button type="button" aria-label="Próximo mês" :disabled="shift >= 2" @click="shift++">›</button></span></div>
                <div class="o-cal__grid o-cal__week" aria-hidden="true"><span v-for="w in W" :key="w">{{ w.slice(0, 3) }}</span></div>
                <div class="o-cal__grid"><span v-if="month?.getDay()" :style="{ gridColumn: `span ${month.getDay()}` }" /><button v-for="d in days" :key="d.getTime()" type="button" :disabled="!open(d)" :aria-pressed="day?.getTime() === d.getTime()" :aria-label="label(d)" @click="day = d">{{ d.getDate() }}</button></div>
              </div>
              <div class="o-hours"><b>Horário de Brasília</b><div><button v-for="h in hours" :key="h" type="button" :aria-pressed="hour === h" @click="hour = h">{{ h }}</button></div></div>
            </div>
          </fieldset>
          <fieldset><legend>Com quem vamos falar?</legend><div class="o-form__two">
            <label>Seu nome<input v-model="form.name" required autocomplete="name"></label><label>Nome do negócio<input v-model="form.company" autocomplete="organization"></label>
            <label>E-mail<input v-model="form.email" type="email" required autocomplete="email"></label><label>WhatsApp<input v-model="form.phone" type="tel" required autocomplete="tel"></label>
          </div><label class="i-check"><input v-model="form.ok" type="checkbox" required><RhText path="consent" :value="p.consent" ph="Concordo com o uso dos meus dados para o contato." /></label><input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"></fieldset>
        </div>
        <aside class="o-bg-mostarda">
          <h2 class="o-h3">Sua demonstração</h2>
          <dl aria-live="polite"><div v-if="topics.length"><dt>Tema</dt><dd>{{ topic || topics[0] }}</dd></div><div><dt>Preferência</dt><dd>{{ when }}</dd></div><div><dt>Onde</dt><dd><RhText path="where" :value="p.where" ph="Por vídeo" /></dd></div></dl>
          <button class="o-submit" type="submit"><RhText path="button" :value="p.button" ph="Pedir este horário" /></button>
          <small role="status">{{ notice || 'A equipe confirma o horário com você.' }}</small>
          <svg viewBox="0 -6 300 136" aria-hidden="true"><path d="M30 118a120 120 0 0 1 240 0z" class="o-fill-verde" /><path d="M92 118a58 58 0 0 1 116 0z" class="o-fill-barro" /><path d="M110 118l40-76 40 76z" class="o-fill-claro" /><rect y="116" width="300" height="12" rx="6" class="o-fill-terra" /></svg>
        </aside>
      </form>
      <div v-else role="status" class="o-booking__card o-booking__done o-stack"><h2 class="o-h2">{{ state === 'failed' ? 'Falta só enviar o pedido' : state === 'sending' ? 'Enviando o pedido...' : 'Recebemos o seu pedido' }}</h2><p>{{ when }}. Tema: {{ topic }}.</p><p class="o-muted">{{ state === 'failed' ? `Abrimos o ${whatsapp ? 'WhatsApp' : 'seu e-mail'} com o pedido. Envie por lá e a equipe confirma o horário e manda o link da chamada.` : 'A equipe confirma o horário e manda o link da chamada.' }}</p><button type="button" class="o-again" @click="sent = false">Trocar o horário</button></div>
    </div>
  </section>
</template>
