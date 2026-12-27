<script setup lang="ts">
// Visita aos módulos: a barra de escolha e, para cada um, a abertura com a tela de exemplo, os
// ganhos, os passos e com o que trabalha junto. Tudo vai no HTML (o Google lê todos); o
// endereço com # (ex.: /plataforma#agenda) abre direto no módulo.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const route = useRoute()
const items = computed(() => (p.value.items ?? []) as Record<string, any>[])
const sel = ref(0)
function fromHash() {
  const i = items.value.findIndex(it => it.anchor && `#${it.anchor}` === route.hash)
  if (i >= 0) sel.value = i
}
// A barra fica sempre em uma linha: quando não cabe, rola de lado, com o módulo aberto no
// centro e a ponta esmaecida avisando que há mais.
const bar = ref<HTMLElement>()
const more = reactive({ before: false, after: false })
function edges() {
  const el = bar.value
  if (!el) return
  more.before = el.scrollLeft > 4
  more.after = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}
function center(smooth = true) {
  const el = bar.value
  const b = el?.children[sel.value] as HTMLElement | undefined
  if (!el || !b) return
  const left = b.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - (el.clientWidth - b.offsetWidth) / 2
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollTo({ left, behavior: smooth && !calm ? 'smooth' : 'auto' })
  edges()
}
let sizes: ResizeObserver | undefined
onMounted(async () => {
  fromHash()
  await nextTick()
  center(false)
  if (bar.value) { sizes = new ResizeObserver(() => center(false)); sizes.observe(bar.value) }
})
onBeforeUnmount(() => sizes?.disconnect())
watch(sel, () => nextTick(() => center()))
watch(() => route.hash, fromHash)
function pick(i: number) {
  sel.value = i
  const it = items.value[i]
  if (it?.anchor && !editing.value) history.replaceState(history.state, '', `#${it.anchor}`)
  if (!editing.value) rhTrack('select_content', { content_type: 'modulo', item_id: it?.anchor || String(i), content_name: it?.name })
}
const tone = (t?: string) => ({ verde: 'g', amarelo: 'm' } as Record<string, string>)[(t ?? '').toLowerCase()] ?? 'n'
</script>

<template>
  <div class="o-tour">
    <div class="o-tour__bar"><div ref="bar" class="o-wrap" :class="{ 'is-before': more.before, 'is-after': more.after }" role="group" aria-label="Escolha o módulo" @scroll.passive="edges"><button v-for="(it, i) in items" :key="i" type="button" :aria-pressed="sel === i" @click="pick(i)">{{ company.text(it.name) }}</button></div></div>
    <div v-for="(it, i) in items" v-show="sel === i" :key="i">
      <section class="o-tour__hero">
        <div class="o-wrap o-cols">
          <div class="o-stack">
            <i class="o-tour__ic"><TIcon :name="it.icon" /></i>
            <RhText :tag="sel === i ? 'h1' : 'h2'" class="o-h2 o-h2--xl" :path="`items.${i}.title`" :value="it.title" ph="Título" />
            <RhText tag="p" class="o-side" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
            <OcaButton v-if="p.button" :link="p.link" tone="claro" source="modulo">{{ company.text(p.button) }}</OcaButton>
          </div>
          <div class="o-tour__stage"><div class="o-demo">
            <div class="o-demo__top"><b>{{ company.text(it.screenTitle) }}</b><small>Tela de exemplo</small></div>
            <div v-for="(r, k) in templateParts(it.rows)" :key="k" class="o-demo__row"><span><b>{{ r[0] }}</b><small>{{ r[1] }}</small></span><em v-if="r[2]" :class="`o-tag-${tone(r[3])}`">{{ r[2] }}</em></div>
          </div></div>
        </div>
      </section>
      <section class="o-sec"><div class="o-wrap o-aside">
        <div class="o-tour__side"><h2 class="o-h2">{{ company.text(p.winsTitle) }}</h2><img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy"></div>
        <div class="o-wins"><div v-for="(w, k) in templateParts(it.wins)" :key="k"><h3>{{ company.text(w[0]) }}</h3><p>{{ company.text(w[1]) }}</p></div></div>
      </div></section>
      <section class="o-sec o-bg-branco"><div class="o-wrap">
        <h2 class="o-h2 o-gap">{{ company.text(p.stepsTitle) }}</h2>
        <ol class="o-steps"><li v-for="(t, k) in templateList(it.steps)" :key="k"><i>{{ k + 1 }}</i><span>{{ company.text(t) }}</span></li></ol>
        <div v-if="it.with" class="o-with"><b>{{ company.text(p.withLabel) }}</b><div><span v-for="t in templateList(it.with)" :key="t">{{ company.text(t) }}</span></div></div>
      </div></section>
    </div>
    <p v-if="editing" class="o-wrap i-hint">A tela de exemplo, os ganhos, os passos e a lista: no painel ao lado.</p>
  </div>
</template>
