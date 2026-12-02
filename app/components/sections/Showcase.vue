<script setup lang="ts">
// Linhas alternadas: o problema que resolve (etiqueta), título, texto, pontos e link; do outro
// lado, uma tela ilustrativa (etapas de um processo, agenda da semana, contrato) ou uma foto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const DONE = ['feito', 'ok', 'pronto']
function flow(text?: string) {
  let n = 0
  return templateParts(text).map((x) => {
    if (x[0]?.startsWith('~')) return { ev: [x[0].slice(1).trim(), ...x.slice(1)].filter(Boolean) }
    const st = (x[3] ?? '').toLowerCase()
    return { n: ++n, title: x[0], detail: x[1], tag: x[2], state: DONE.includes(st) ? 'ok' : st === 'agora' ? 'now' : 'wait' }
  })
}
function agenda(text?: string) {
  return templateParts(text).map(x => ({ h: x[0], slots: x.slice(1).map(s => ({ s, kind: /livre/i.test(s) ? 'free' : /google/i.test(s) ? 'gcal' : /reserv|aguard/i.test(s) ? 'hold' : 'paid' })) }))
}
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead v-if="p.title || editing" :p="p" align="center" />
      <div v-for="(it, i) in p.items" :key="i" class="i-rowx" :class="{ 'i-rowx--flip': Number(i) % 2 === 1 }">
        <div class="i-rowx__txt">
          <RhText v-if="it.pain || editing" tag="span" class="i-pain" :path="`items.${i}.pain`" :value="it.pain" ph="O que resolve (opcional)" />
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="i-muted i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <ul v-if="!editing"><li v-for="b in templateList(it.bullets)" :key="b">{{ company.text(b) }}</li></ul>
          <RhText v-else tag="p" class="i-pre" :path="`items.${i}.bullets`" :value="it.bullets" ph="Um ponto por linha" ml />
          <TButton v-if="it.linkLabel" :link="it.link" class="i-link" source="destaques">{{ company.text(it.linkLabel) }} →</TButton>
        </div>
        <div v-if="it.screen === 'imagem'" class="i-rowx__photo"><img v-if="it.image" :src="it.image" :alt="it.imageAlt || ''"></div>
        <div v-else class="i-screen">
          <div class="i-screen__bar"><i /><i /><i /><span>{{ company.text(it.screenTitle) }}</span></div>
          <div v-if="it.screen === 'agenda'" class="i-cal">
            <div class="i-cal__days" :style="{ '--cols': (agenda(it.screenLines)[0]?.slots.length || 5) }">
              <div /><div v-for="d in templateParts(it.screenDays)[0] ?? []" :key="d">{{ d }}</div>
              <template v-for="(r, k) in agenda(it.screenLines)" :key="k"><div class="h">{{ r.h }}</div><div v-for="(s, j) in r.slots" :key="j" class="slot" :class="s.kind">{{ s.s }}</div></template>
            </div>
            <div class="i-legend"><span><i class="paid" />Pago e confirmado</span><span><i class="hold" />Reservado, aguardando pagamento</span><span><i class="gcal" />Ocupado no Google Agenda</span></div>
          </div>
          <div v-else-if="it.screen === 'contrato'" class="i-doc">
            <div class="i-paper"><b>{{ company.text(it.screenTitle) }}</b><i /><i class="s" /><i class="hl" /><i /><i class="s" /><i /><i class="hl s" /><i /><i class="s" /></div>
            <div class="i-sign"><div v-for="(b, k) in templateParts(it.screenLines)" :key="k" class="box" :class="{ ok: k === templateParts(it.screenLines).length - 1 }"><b>{{ b[0] }}</b>{{ b[1] }}<template v-if="b[2]"><br>{{ b[2] }}</template></div></div>
          </div>
          <div v-else class="i-flow">
            <template v-for="(s, k) in flow(it.screenLines)" :key="k">
              <div v-if="'ev' in s" class="ev"><span v-for="e in s.ev" :key="e">{{ e }}</span></div>
              <div v-else class="step"><span class="dot" :class="s.state">{{ s.state === 'ok' ? '✓' : s.n }}</span><div><b>{{ s.title }}</b><small>{{ s.detail }}</small></div><span v-if="s.tag" class="i-tag" :class="s.state === 'ok' ? 'i-tag--g' : s.state === 'now' ? 'i-tag--o' : 'i-tag--m'">{{ s.tag }}</span></div>
            </template>
          </div>
        </div>
      </div>
      <p v-if="editing" class="i-hint">As telas (etapas, agenda, contrato) e os pontos: no painel ao lado.</p>
    </div>
  </section>
</template>
