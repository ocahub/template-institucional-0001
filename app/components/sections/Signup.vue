<script setup lang="ts">
/**
 * Contratação (00065): escolhe o módulo e o plano, cadastra a empresa, lê e aceita os
 * documentos (termos da plataforma e contrato do plano, na versão vigente) e paga a adesão
 * na página do meio de pagamento. Pago, o acesso chega por e-mail e o plano já vale.
 * Plano sem adesão: aceitou, já vale. Os planos, os documentos e o cadastro vêm da API
 * pública da plataforma (o endereço fica na seção). A página entra no Google (00077: era noindex
 * por engano); só a volta do pagamento (?pago) fica fora. Homologação segue noindex pelo kit.
 */
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const route = useRoute()

useSeoMeta({ robots: () => (route.query.pago ? 'noindex, nofollow' : undefined) })

interface Plan { id: string, name: string, description: string, monthlyFee: number, setupFee: number, firstFeeAtSignup?: boolean, adhesionAmount?: number, features: { name: string }[] }
interface Module { slug: string, name: string, description: string, plans: Plan[] }
interface Doc { templateId: string, kind: string, title: string, versionNumber: number, bodyHtml: string | null }

const api = computed(() => String(p.value.apiBase || '').replace(/\/+$/, ''))
const only = computed(() => templateList(p.value.modules))
const modules = ref<Module[]>([])
const loadError = ref('')
const step = ref<1 | 2 | 3 | 4>(1)
const tab = ref('')
const plan = ref<Plan | null>(null)
const docs = ref<Doc[]>([])
const read = reactive<Record<string, boolean>>({})
const busy = ref(false)
const error = ref('')
const done = ref<'paid-return' | 'active' | null>(null)
const form = reactive({ holderType: 'COMPANY', displayName: '', legalName: '', cnpj: '', ownerDocument: '', ownerFullName: '', ownerEmail: '', website: '' })

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const shown = computed(() => modules.value.filter(m => !only.value.length || only.value.includes(m.slug)).filter(m => m.plans.length))
// Primeiro o módulo, depois os planos dele; com um módulo só, vai direto aos planos.
const current = computed(() => shown.value.length === 1 ? shown.value[0] : shown.value.find(m => m.slug === tab.value))
const fromPrice = (m: Module) => Math.min(...m.plans.map(pl => pl.monthlyFee))
const adhesion = computed(() => plan.value?.adhesionAmount ?? 0)

/** Os conflitos do cadastro num texto para quem está de fora, com o que fazer. */
const conflicts: Record<string, string> = {
  DUPLICATE_TENANT_CNPJ: 'Este CNPJ já tem conta. Entre no painel com o e-mail do cadastro ou fale com a gente.',
  DUPLICATE_TENANT_SLUG: 'Já existe uma empresa com este nome. Volte e use um nome um pouco diferente.',
  TOO_MANY_SIGNUPS: 'Muitas tentativas de cadastro a partir desta rede. Tente de novo em uma hora.'
}
function friendly(e: { errorCode?: string, message?: string, fieldErrors?: Record<string, string> } | null) {
  if (e?.errorCode && conflicts[e.errorCode]) return conflicts[e.errorCode]
  if (e?.fieldErrors?.ownerEmail && /conta|exist|cadastrad/i.test(e.fieldErrors.ownerEmail)) return 'Este e-mail já tem conta. Entre no painel com ele ou volte e use outro e-mail.'
  return e?.message
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${api.value}${path}`, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) } })
    .catch(() => { throw new Error('Não foi possível falar com o sistema agora. Confira sua internet e tente de novo, ou fale com a gente.') })
  const text = await r.text()
  const body = text ? JSON.parse(text) : null
  if (!r.ok) throw new Error(friendly(body) || 'Não foi possível concluir agora. Tente de novo em instantes.')
  return body as T
}

onMounted(async () => {
  if (route.query.pago) { done.value = 'paid-return'; step.value = 4; return }
  if (!api.value || editing.value) return
  try {
    modules.value = await request<Module[]>('/api/v1/public/modules')
    const wanted = String(route.query.plano ?? '')
    const m = shown.value.find(x => x.plans.some(pl => pl.id === wanted))
    if (m) { tab.value = m.slug; choose(m.plans.find(pl => pl.id === wanted)!) }
    else if (route.query.modulo && shown.value.some(x => x.slug === route.query.modulo)) tab.value = String(route.query.modulo)
  } catch (e) {
    loadError.value = (e as Error).message
  }
})

// O módulo escolhido vai para o endereço (?modulo=): o "voltar" do navegador volta aos módulos.
const router = useRouter()
watch(() => route.query.modulo, v => { if (step.value === 1) tab.value = String(v ?? '') })
function allModules() {
  tab.value = ''
  if (route.query.modulo) router.push({ query: { ...route.query, modulo: undefined } })
}
function openModule(m: Module) {
  tab.value = m.slug
  router.push({ query: { ...route.query, modulo: m.slug } })
  rhTrack('select_content', { content_type: 'modulo', item_id: m.slug, content_name: m.name })
}

function choose(pl: Plan) {
  plan.value = pl
  step.value = 2
  rhTrack('select_item', { item_list_name: 'contratacao', items: [{ item_id: pl.id, item_name: pl.name, price: pl.monthlyFee }] })
}

async function toContracts() {
  error.value = ''
  busy.value = true
  try {
    docs.value = await request<Doc[]>(`/api/v1/public/signup/contracts?planId=${plan.value!.id}`)
    step.value = 3
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
  }
}

async function submit() {
  error.value = ''
  busy.value = true
  try {
    const isCompany = form.holderType === 'COMPANY'
    const body = {
      holderType: form.holderType, displayName: form.displayName, legalName: isCompany ? form.legalName : null, cnpj: isCompany ? form.cnpj : null,
      ownerDocument: isCompany ? null : form.ownerDocument, ownerFullName: form.ownerFullName, ownerEmail: form.ownerEmail, planId: plan.value!.id,
      website: form.website, acceptedContracts: docs.value.map(d => ({ templateId: d.templateId, versionNumber: d.versionNumber })),
      returnUrl: `${window.location.origin}${window.location.pathname}?pago=1`
    }
    const r = await request<{ status: string, payUrl?: string | null, amountCents?: number | null }>('/api/v1/public/signup', { method: 'POST', body: JSON.stringify(body) })
    rhTrack('sign_up', { method: 'contratacao', plano: plan.value!.name })
    if (r.status === 'PAYMENT_PENDING' && r.payUrl) {
      rhTrack('begin_checkout', { currency: 'BRL', value: (r.amountCents ?? 0) / 100, items: [{ item_id: plan.value!.id, item_name: plan.value!.name }] })
      window.location.assign(r.payUrl)
      return
    }
    done.value = 'active'
    step.value = 4
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
  }
}

const allRead = computed(() => docs.value.length > 0 && docs.value.every(d => read[d.templateId]))
const steps = ['Módulo e plano', 'Sua empresa', 'Contrato', 'Pronto']
</script>

<template>
  <section :id="p.anchor || undefined" class="i-sec i-signup">
    <div class="i-wrap">
      <SecHead :p="p" />
      <ol class="i-steps" aria-label="Etapas">
        <li v-for="(s, i) in steps" :key="s" :class="{ on: step === i + 1, done: step > i + 1 }"><b>{{ i + 1 }}</b>{{ s }}</li>
      </ol>

      <p v-if="editing" class="i-hint">A contratação carrega os módulos e planos da plataforma no site publicado (endereço da API: {{ api || 'não informado' }}).</p>
      <p v-else-if="loadError" class="i-error-msg" role="alert">{{ loadError }}</p>

      <!-- 1. Plano -->
      <div v-if="step === 1 && !editing">
        <div v-if="!current && shown.length" class="i-plans">
          <button v-for="m in shown" :key="m.slug" type="button" class="i-plan i-modcard" :data-module="m.name" @click="openModule(m)">
            <small class="i-plan__group">Módulo</small>
            <h3>{{ m.name }}</h3>
            <p v-if="m.description" class="i-muted">{{ m.description }}</p>
            <p class="i-modcard__meta">{{ m.plans.length }} {{ m.plans.length === 1 ? 'plano' : 'planos' }} · a partir de <b>{{ brl(fromPrice(m)) }}</b>/mês</p>
            <span class="i-btn i-btn--line i-btn--full">Ver os planos</span>
          </button>
        </div>
        <div v-if="current && shown.length > 1" class="i-modback">
          <button type="button" class="i-link" @click="allModules">← Todos os módulos</button>
          <h3>{{ current.name }}</h3>
          <p v-if="current.description" class="i-muted">{{ current.description }}</p>
        </div>
        <div v-if="current" class="i-plans">
          <div v-for="pl in current.plans" :key="pl.id" class="i-plan" :data-plan="pl.name">
            <small v-if="shown.length === 1" class="i-plan__group">{{ current.name }}</small>
            <h3>{{ pl.name }}</h3>
            <p class="i-muted">{{ pl.description }}</p>
            <div class="price">{{ brl(pl.monthlyFee) }} <small>/mês</small></div>
            <p v-if="pl.adhesionAmount" class="i-plan__note">Adesão de {{ brl(pl.adhesionAmount) }} ({{ pl.firstFeeAtSignup ? 'implantação e 1º mês' : 'implantação' }}), parcelável no cartão.</p>
            <p v-else class="i-plan__note">Sem adesão: o plano vale assim que você aceita.</p>
            <ul><li v-for="f in pl.features" :key="f.name">{{ f.name }}</li></ul>
            <button type="button" class="i-btn i-btn--primary i-btn--full" @click="choose(pl)">Contratar o {{ pl.name }}</button>
          </div>
        </div>
        <p v-if="!shown.length && !loadError && api" class="i-muted">Carregando os planos…</p>
      </div>

      <!-- 2. Empresa -->
      <form v-if="step === 2" class="i-checkout" @submit.prevent="toContracts">
        <div class="i-panel">
          <h3>Dados da empresa</h3>
          <div class="i-radio">
            <label><input v-model="form.holderType" type="radio" value="COMPANY"> Empresa (CNPJ)</label>
            <label><input v-model="form.holderType" type="radio" value="PERSON"> Pessoa física (CPF)</label>
          </div>
          <label class="i-f">Nome da empresa ou marca<input v-model="form.displayName" required autocomplete="organization"></label>
          <div v-if="form.holderType === 'COMPANY'" class="i-two">
            <label class="i-f">CNPJ<input v-model="form.cnpj" required inputmode="numeric" placeholder="00.000.000/0000-00"></label>
            <label class="i-f">Razão social<input v-model="form.legalName" required></label>
          </div>
          <label v-else class="i-f">CPF<input v-model="form.ownerDocument" required inputmode="numeric" placeholder="000.000.000-00"></label>
          <div class="i-two">
            <label class="i-f">Seu nome<input v-model="form.ownerFullName" required autocomplete="name"></label>
            <label class="i-f">E-mail<input v-model="form.ownerEmail" type="email" required autocomplete="email"></label>
          </div>
          <!-- Isca para robô: escondida de quem enxerga a tela. -->
          <label class="i-sr" aria-hidden="true">Site<input v-model="form.website" tabindex="-1" autocomplete="off"></label>
          <p class="i-muted i-small">O acesso ao painel chega neste e-mail{{ adhesion ? ', assim que a adesão for paga' : '' }}.</p>
          <p v-if="error" class="i-error-msg" role="alert">{{ error }}</p>
          <div class="i-actions">
            <button type="button" class="i-btn i-btn--line" @click="step = 1">Voltar</button>
            <button class="i-btn i-btn--primary" :disabled="busy">Continuar</button>
          </div>
        </div>
        <aside class="i-order"><h3>Resumo</h3><div class="line"><span>{{ plan?.name }}</span><b>{{ brl(plan?.monthlyFee ?? 0) }}/mês</b></div><div v-if="adhesion" class="line total"><span>Hoje (adesão)</span><span>{{ brl(adhesion) }}</span></div></aside>
      </form>

      <!-- 3. Contrato -->
      <form v-if="step === 3" class="i-checkout" @submit.prevent="submit">
        <div class="i-panel">
          <h3>Leia e aceite</h3>
          <div v-for="d in docs" :key="d.templateId" class="i-doc-read">
            <p class="i-doc-read__title"><b>{{ d.title }}</b> <span class="i-muted">· versão {{ d.versionNumber }}</span></p>
            <!-- Texto ja sanitizado pelo contract-management no cadastro do modelo. -->
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="i-doc-read__body" v-html="d.bodyHtml || ''" />
            <label class="i-check"><input v-model="read[d.templateId]" type="checkbox" required> Li e aceito {{ d.kind === 'PLATFORM_TERMS' ? 'os termos' : 'o contrato' }}</label>
          </div>
          <p v-if="error" class="i-error-msg" role="alert">{{ error }}</p>
          <div class="i-actions">
            <button type="button" class="i-btn i-btn--line" @click="step = 2">Voltar</button>
            <button class="i-btn i-btn--accent" :disabled="busy || !allRead" data-signup-submit>{{ adhesion ? `Aceitar e pagar ${brl(adhesion)}` : 'Aceitar e contratar' }}</button>
          </div>
          <p v-if="adhesion" class="i-muted i-small">Você vai para a página segura de pagamento (PIX ou cartão, que pode ser parcelado). Pago, o plano é liberado na hora.</p>
        </div>
        <aside class="i-order"><h3>Resumo</h3><div class="line"><span>{{ plan?.name }}</span><b>{{ brl(plan?.monthlyFee ?? 0) }}/mês</b></div><div v-if="adhesion" class="line total"><span>Hoje (adesão)</span><span>{{ brl(adhesion) }}</span></div></aside>
      </form>

      <!-- 4. Pronto -->
      <div v-if="step === 4" class="i-done" data-signup-done>
        <TTitle tag="h2" path="doneTitle" :value="p.doneTitle" ph="Título" />
        <RhText v-if="done === 'active'" tag="p" class="i-lead i-pre" path="doneText" :value="p.doneText" ph="Texto (plano sem adesão)" ml />
        <RhText v-else tag="p" class="i-lead i-pre" path="paidText" :value="p.paidText" ph="Texto (voltou do pagamento)" ml />
        <div class="i-actions"><TButton v-if="p.button" :link="p.link" class="i-btn i-btn--line" source="contratacao">{{ company.text(p.button) }}</TButton></div>
      </div>
    </div>
  </section>
</template>
