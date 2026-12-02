<script setup lang="ts">
// Planos em cartões: nome, para quem, preço com o período, o que inclui (✓) e o que não
// inclui (–), selo opcional e o botão. O plano em destaque ganha a borda na cor da marca.
// "Primeiro os módulos" (00065): abre com um cartão por módulo (o campo Módulo dos planos);
// o clique mostra só os planos dele. Os planos sem módulo ficam ao lado dos módulos. Todos
// os planos seguem no HTML (o Google lê); no editor tudo fica aberto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const route = useRoute()

interface Item { group?: string, price?: string, [k: string]: any }
const items = computed<Item[]>(() => p.value.items ?? [])
const byModule = computed(() => p.value.byModule === 'sim' && !editing.value)
const slug = (s: string) => s.normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const amount = (price?: string) => {
  const m = String(price ?? '').replace(/\./g, '').match(/(\d+(?:,\d+)?)/)
  return m ? Number(m[1]!.replace(',', '.')) : Number.NaN
}

const modules = computed(() => {
  const texts = new Map<string, string>((p.value.modules ?? []).map((m: { name: string, text: string }) => [m.name, m.text]))
  const out: { name: string, slug: string, text: string, count: number, from: string }[] = []
  for (const it of items.value) {
    if (!it.group) continue
    let m = out.find(x => x.name === it.group)
    if (!m) out.push(m = { name: it.group, slug: slug(it.group), text: texts.get(it.group) ?? '', count: 0, from: '' })
    m.count++
    const cur = amount(m.from)
    if (!Number.isNaN(amount(it.price)) && (Number.isNaN(cur) || amount(it.price) < cur)) m.from = it.price!
  }
  return out
})
const chosen = ref('')
onMounted(() => {
  const q = String(route.query.modulo ?? '')
  if (q && modules.value.some(m => m.slug === q)) chosen.value = q
})
const current = computed(() => modules.value.find(m => m.slug === chosen.value))

/** Mostra o plano agora? Na lista de módulos, só os sem módulo; dentro de um módulo, só os dele. */
function visible(it: Item) {
  if (!byModule.value) return true
  return current.value ? it.group === current.value.name : !it.group
}
function open(m: { slug: string, name: string }) {
  chosen.value = m.slug
  rhTrack('select_content', { content_type: 'modulo', item_id: m.slug, content_name: m.name })
}
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec" :class="{ 'i-bg-soft': p.tone === 'claro' }">
    <div class="i-wrap">
      <SecHead :p="p" />
      <div v-if="byModule && current" class="i-modback">
        <button type="button" class="i-link" @click="chosen = ''">← Todos os módulos</button>
        <h3>{{ company.text(current.name) }}</h3>
        <p v-if="current.text" class="i-muted">{{ company.text(current.text) }}</p>
      </div>
      <div class="i-plans">
        <template v-if="byModule && !current">
          <button v-for="m in modules" :key="m.slug" type="button" class="i-plan i-modcard" :data-module="m.name" @click="open(m)">
            <small class="i-plan__group">Módulo</small>
            <h3>{{ company.text(m.name) }}</h3>
            <p v-if="m.text" class="i-muted">{{ company.text(m.text) }}</p>
            <p class="i-modcard__meta">{{ m.count }} {{ m.count === 1 ? 'plano' : 'planos' }}<template v-if="m.from"> · a partir de <b>{{ m.from }}</b></template></p>
            <span class="i-btn i-btn--line i-btn--full">Ver os planos</span>
          </button>
        </template>
        <div v-for="(it, i) in items" v-show="visible(it)" :key="i" class="i-plan" :class="{ best: it.best === 'sim' }">
          <span v-if="it.flag" class="flag">{{ company.text(it.flag) }}</span>
          <RhText v-if="(it.group && !byModule) || editing" tag="small" class="i-plan__group" :path="`items.${i}.group`" :value="it.group" ph="Módulo (opcional)" />
          <RhText tag="h3" :path="`items.${i}.name`" :value="it.name" ph="Nome do plano" />
          <RhText tag="p" class="i-muted" :path="`items.${i}.text`" :value="it.text" ph="Para quem é" ml />
          <div class="price"><RhText :path="`items.${i}.price`" :value="it.price" ph="R$ 99" /> <small><RhText :path="`items.${i}.period`" :value="it.period" ph="/mês" /></small></div>
          <RhText v-if="it.note || editing" tag="p" class="i-plan__note" :path="`items.${i}.note`" :value="it.note" ph="Observação (opcional)" />
          <ul v-if="!editing">
            <li v-for="x in templateList(it.includes)" :key="x">{{ company.text(x) }}</li>
            <li v-for="x in templateList(it.excludes)" :key="`n${x}`" class="no">{{ company.text(x) }}</li>
          </ul>
          <template v-else>
            <RhText tag="p" class="i-pre" :path="`items.${i}.includes`" :value="it.includes" ph="O que inclui: um por linha" ml />
            <RhText tag="p" class="i-pre" :path="`items.${i}.excludes`" :value="it.excludes" ph="O que não inclui (opcional)" ml />
          </template>
          <TButton v-if="it.button" :link="it.link" class="i-btn i-btn--full" :class="it.best === 'sim' ? 'i-btn--primary' : 'i-btn--line'" source="planos">{{ company.text(it.button) }}</TButton>
        </div>
      </div>
      <RhText v-if="p.note || editing" tag="p" class="i-muted i-plans__note i-pre" path="note" :value="p.note" ph="Observação abaixo dos planos (opcional)" ml />
    </div>
  </section>
</template>
