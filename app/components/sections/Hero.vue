<script setup lang="ts">
// Abertura: chamada, título grande, texto, dois botões e as garantias com ✓; ao lado, a
// tela do painel (números, gráfico e últimas movimentações, todos editáveis) com dois
// avisos flutuantes, ou uma foto. Os morros no pé da faixa.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const proof = computed(() => templateList(p.value.proof))
const menu = computed(() => templateList(p.value.screenMenu))
const kpis = computed(() => templateParts(p.value.kpis).slice(0, 3))
const rows = computed(() => templateParts(p.value.rows).slice(0, 4))
const bars = computed(() => (p.value.bars || '38 46 41 55 52 63 70 66 82 94').split(/[\s,;]+/).map(Number).filter((n: number) => n > 0).slice(0, 14))
const tone = (t?: string) => ({ verde: 'g', laranja: 'o', amarelo: 'm' } as Record<string, string>)[(t ?? '').toLowerCase()] ?? 'g'
</script>

<template>
  <section class="i-hero">
    <div class="i-wrap i-hero__grid" :class="{ 'i-hero__grid--solo': p.visual === 'nenhum' }">
      <div class="i-hero__copy">
        <RhText v-if="p.eyebrow || editing" tag="span" class="i-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" path="title" :value="p.title" />
        <RhText tag="p" class="i-lead i-pre" path="text" :value="p.text" ph="Texto" ml />
        <div class="i-actions">
          <TButton v-if="p.button" :link="p.link" class="i-btn i-btn--accent" source="abertura">{{ company.text(p.button) }}</TButton>
          <TButton v-if="p.button2" :link="p.link2" class="i-btn i-btn--line" source="abertura">{{ company.text(p.button2) }}</TButton>
        </div>
        <div v-if="proof.length" class="i-hero__proof"><span v-for="x in proof" :key="x"><TIcon name="check" />{{ company.text(x) }}</span></div>
      </div>
      <div v-if="p.visual === 'imagem' && p.image" class="i-hero__photo"><img :src="p.image" :alt="p.imageAlt || ''"></div>
      <div v-else-if="p.visual !== 'nenhum'" class="i-hero__visual">
        <div class="i-screen">
          <div class="i-screen__bar"><i /><i /><i /><span>{{ company.text(p.screenUrl) }}</span></div>
          <div class="i-dash">
            <aside><b><img v-if="p.screenLogo" :src="p.screenLogo" alt="">{{ company.text(p.screenTitle) }}</b><span v-for="(m, i) in menu" :key="i" :class="{ on: i === 0 }">{{ m }}</span></aside>
            <div class="i-dash__main">
              <div class="i-kpis"><div v-for="(k, i) in kpis" :key="i" class="i-kpi"><small>{{ k[0] }}</small><b>{{ k[1] }}</b> <em v-if="k[2]">{{ k[2] }}</em></div></div>
              <div class="i-chart"><small>{{ company.text(p.chartLabel) }}</small>
                <div class="i-bars"><i v-for="(b, i) in (bars as number[])" :key="i" :style="{ height: `${Math.min(b, 100)}%` }" :class="{ hi: i >= bars.length - 5 && i < bars.length - 2, or: i >= bars.length - 2 }" /></div>
              </div>
              <div v-if="rows.length" class="i-rows"><div v-for="(r, i) in rows" :key="i"><span>{{ r[0] }}</span><span v-if="r[1]" class="i-tag" :class="`i-tag--${tone(r[3])}`">{{ r[1] }}</span><b>{{ r[2] }}</b></div></div>
            </div>
          </div>
        </div>
        <div v-if="p.float1Title" class="i-float i-float--a"><span class="i-ic i-ic--marca"><TIcon :name="p.float1Icon" /></span><div><b>{{ company.text(p.float1Title) }}</b>{{ company.text(p.float1Text) }}</div></div>
        <div v-if="p.float2Title" class="i-float i-float--b"><span class="i-ic i-ic--acao"><TIcon :name="p.float2Icon" /></span><div><b>{{ company.text(p.float2Title) }}</b>{{ company.text(p.float2Text) }}</div></div>
      </div>
    </div>
    <p v-if="editing && p.visual !== 'nenhum'" class="i-wrap i-hint">A tela (menu, números, gráfico e linhas) e os avisos: no painel ao lado.</p>
    <Morros v-if="p.morros !== 'nao'" />
  </section>
</template>
