import manifest from '~~/template.json'

/**
 * O template.json (00047): seções, campos, aparências e o conteúdo padrão.
 * O painel lê o mesmo arquivo (pelo cloud-management) para montar o editor.
 */
export const TEMPLATE = manifest

type Props = Record<string, any>
type SectionRef = string | { type: string, props?: Props }

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v))

/** "hero" ou { type, props }: o padrão da seção com o que a página muda. */
export function templateSection(ref: SectionRef, id: string) {
  const type = typeof ref === 'string' ? ref : ref.type
  const base = (manifest.sectionDefaults as Record<string, Props>)[type] ?? {}
  return { id, type, props: { ...clone(base), ...(typeof ref === 'string' ? {} : clone(ref.props ?? {})) } }
}

/** O conteúdo padrão do template, para quando nada foi publicado ainda. */
export function templateDefaultContent() {
  return {
    template: { id: manifest.id, version: manifest.version },
    theme: { ...manifest.defaults.theme },
    globals: {
      header: templateSection('header', 'header'),
      footer: templateSection('footer', 'footer')
    },
    pages: manifest.defaults.pages.map((p, i) => ({
      id: i === 0 ? 'p-home' : `p-${i}`,
      title: p.title, slug: p.slug, menu: p.menu, seoTitle: p.seoTitle, seoDescription: p.seoDescription,
      sections: (p.sections as SectionRef[]).map((s, j) => templateSection(s, `s-${i}-${j}`))
    }))
  }
}

type Palette = (typeof manifest.theme.palettes)[number]

/** A paleta escolhida no painel (a primeira, se nenhuma). */
export function templatePalette(theme: Record<string, string> | undefined): Palette {
  return manifest.theme.palettes.find(p => p.id === theme?.palette) ?? manifest.theme.palettes[0]!
}

/** Cores e fontes escolhidas no painel, como variáveis CSS (canais RGB, para as transparências). */
export function templateThemeVars(theme: Record<string, string> | undefined) {
  const p = templatePalette(theme)
  const fonts = manifest.theme.fonts.find(f => f.id === theme?.fonts) ?? manifest.theme.fonts[0]!
  const rgb = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ')
  return {
    '--i-brand': rgb(p.primary),
    '--i-brand-2': rgb(p.primaryDark),
    '--i-brand-3': rgb(p.primarySoft),
    '--i-accent': rgb(p.accent),
    '--i-accent-2': rgb(p.accentDark),
    '--i-accent-3': rgb(p.accentSoft),
    '--i-hi': rgb(p.highlight),
    '--i-hi-3': rgb(p.highlightSoft),
    '--i-earth': rgb(p.earth),
    '--i-dark': rgb(p.dark),
    '--i-soft': rgb(p.soft),
    '--i-soft-2': rgb(p.soft2),
    '--i-ink': rgb(p.ink),
    '--i-ink-2': rgb(p.ink2),
    '--i-line': rgb(p.line),
    '--i-display': fonts.display,
    '--i-body': fonts.body
  }
}

/** Link de um botão: vazio = WhatsApp; http = outro site; o resto, página do site. */
export function templateLink(link?: string | null): { kind: 'whatsapp' | 'external' | 'page', to: string } {
  const l = (link ?? '').trim()
  if (!l) return { kind: 'whatsapp', to: '' }
  if (/^https?:\/\//i.test(l) || l.startsWith('mailto:') || l.startsWith('tel:')) return { kind: 'external', to: l }
  return { kind: 'page', to: l.startsWith('/') ? l : `/${l}` }
}

/**
 * Link rastreável (UTM) para outro site: com a "origem" do cabeçalho preenchida, os links
 * para fora (http) levam utm_source=origem, utm_medium=site e utm_content=onde o link está.
 * Um link que já traz utm_ fica como está.
 */
export function templateUtm(url: string, source?: string | null, content?: string): string {
  const s = (source ?? '').trim()
  if (!s || !/^https?:\/\//i.test(url) || /[?&]utm_/i.test(url)) return url
  try {
    const u = new URL(url)
    u.searchParams.set('utm_source', s)
    u.searchParams.set('utm_medium', 'site')
    if (content) u.searchParams.set('utm_content', content)
    return u.toString()
  } catch {
    return url
  }
}

/** Uma linha por item, "Texto | link" (o link é opcional). */
export function templateLines(text?: string | null): { label: string, link: string }[] {
  return (text ?? '').split('\n').map(l => l.trim()).filter(Boolean).map((l) => {
    const [label, link] = l.split('|').map(s => s.trim())
    return { label: label ?? '', link: link ?? '' }
  })
}

/** Uma linha por item, as partes separadas por "|" (ex.: "Título | texto | etiqueta"). */
export function templateParts(text?: string | null): string[][] {
  return (text ?? '').split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(s => s.trim()))
}

/** Lista simples: um item por linha. */
export function templateList(text?: string | null): string[] {
  return (text ?? '').split('\n').map(l => l.trim()).filter(Boolean)
}
