<script setup lang="ts">
// Cabeçalho: faixa de cima (frase e links), a marca, o menu com até 2 painéis grandes
// (itens com ícone em colunas e um quadro ao lado), "Entrar" e dois botões. No celular,
// o menu vira uma gaveta. Aparece em todas as páginas.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const route = useRoute()
const open = ref(false)
const panel = ref<string | null>(null)
watch(() => route.fullPath, () => { open.value = false; panel.value = null })

const topLinks = computed(() => templateLines(p.value.topbarLinks))
type MegaItem = { group?: string, icon?: string, color?: string, title?: string, text?: string, link?: string }
function groups(items: MegaItem[] | undefined) {
  const out: { name: string, items: { it: MegaItem, i: number }[] }[] = []
  ;(items ?? []).forEach((it, i) => {
    const name = it.group || ''
    let g = out.find(x => x.name === name)
    if (!g) out.push(g = { name, items: [] })
    g.items.push({ it, i })
  })
  return out
}
const mega = computed(() => ({
  1: { groups: groups(p.value.mega1Items), side: { title: p.value.mega1SideTitle, text: p.value.mega1SideText, links: templateLines(p.value.mega1SideLinks) } },
  2: { groups: groups(p.value.mega2Items), side: { title: p.value.mega2SideTitle, text: p.value.mega2SideText, links: templateLines(p.value.mega2SideLinks) } }
}) as Record<string, { groups: ReturnType<typeof groups>, side: { title?: string, text?: string, links: { label: string, link: string }[] } }>)
const top = computed(() => p.value.topbarText || topLinks.value.length)
</script>

<template>
  <div class="i-top" :class="{ 'i-top--open': open, 'i-top--bar': top || editing }">
    <div v-if="top || editing" class="i-topbar">
      <div class="i-wrap">
        <TTitle tag="span" class="i-topbar__text" path="topbarText" :value="p.topbarText" ph="Frase da faixa de cima (opcional)" />
        <span v-if="topLinks.length" class="i-topbar__links">
          <template v-for="(l, i) in topLinks" :key="i"><span v-if="i" aria-hidden="true"> · </span><TButton :link="l.link" source="faixa">{{ company.text(l.label) }}</TButton></template>
        </span>
      </div>
    </div>
    <header class="i-nav">
      <div class="i-wrap i-nav__row">
        <NuxtLink to="/" class="i-nav__brand" aria-label="Início"><BrandMark /></NuxtLink>
        <ul class="i-menu">
          <li v-for="(m, i) in p.menu" :key="i" :class="{ 'i-menu--on': panel === String(i) }" @mouseleave="panel = null">
            <template v-if="m.panel === '1' || m.panel === '2'">
              <button type="button" :aria-expanded="panel === String(i)" @click="panel = panel === String(i) ? null : String(i)" @mouseenter="panel = String(i)">{{ company.text(m.label) }}</button>
              <div class="i-mega" :class="{ 'i-mega--two': mega[m.panel]!.groups.length < 3 }">
                <div v-for="g in mega[m.panel]!.groups" :key="g.name">
                  <h5 v-if="g.name">{{ company.text(g.name) }}</h5>
                  <TButton v-for="x in g.items" :key="x.i" :link="x.it.link" class="i-mega__item" source="menu">
                    <span class="i-ic" :class="`i-ic--${x.it.color || 'marca'}`"><TIcon :name="x.it.icon" /></span>
                    <span><b>{{ company.text(x.it.title) }}</b><small>{{ company.text(x.it.text) }}</small></span>
                  </TButton>
                </div>
                <div v-if="mega[m.panel]!.side.title" class="i-mega__side">
                  <h5>{{ company.text(mega[m.panel]!.side.title) }}</h5>
                  <p>{{ company.text(mega[m.panel]!.side.text) }}</p>
                  <TButton v-for="(l, k) in mega[m.panel]!.side.links" :key="k" :link="l.link" class="i-link" source="menu">{{ company.text(l.label) }} →</TButton>
                </div>
              </div>
            </template>
            <TButton v-else :link="m.link" class="i-menu__a" source="menu">{{ company.text(m.label) }}</TButton>
          </li>
        </ul>
        <div class="i-nav__cta">
          <TButton v-if="p.loginLabel" :link="p.loginLink" class="i-nav__login" source="menu">{{ company.text(p.loginLabel) }}</TButton>
          <TButton v-if="p.button" :link="p.link" class="i-btn i-btn--line i-btn--sm i-nav__b1" source="menu">{{ company.text(p.button) }}</TButton>
          <TButton v-if="p.button2" :link="p.link2" class="i-btn i-btn--primary i-btn--sm" source="menu">{{ company.text(p.button2) }}</TButton>
          <button class="i-burger" type="button" :aria-expanded="open" aria-label="Menu" @click="open = !open"><TIcon :name="open ? 'fechar' : 'menu'" /></button>
        </div>
      </div>
      <nav v-if="open" class="i-drawer" aria-label="Menu">
        <template v-for="(m, i) in p.menu" :key="i">
          <template v-if="m.panel === '1' || m.panel === '2'">
            <h5>{{ company.text(m.label) }}</h5>
            <template v-for="g in mega[m.panel]!.groups" :key="g.name">
              <TButton v-for="x in g.items" :key="x.i" :link="x.it.link" source="menu">{{ company.text(x.it.title) }}</TButton>
            </template>
          </template>
          <TButton v-else :link="m.link" source="menu">{{ company.text(m.label) }}</TButton>
        </template>
        <TButton v-if="p.loginLabel" :link="p.loginLink" source="menu">{{ company.text(p.loginLabel) }}</TButton>
      </nav>
    </header>
    <p v-if="editing" class="i-wrap i-hint">Menu, painéis e botões: no painel ao lado.</p>
  </div>
</template>
