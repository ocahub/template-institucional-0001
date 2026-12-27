// Template institucional 0001 "Barro" (00064): site corporativo de empresa de tecnologia
// ou serviços, sem loja na vitrine: abertura com a tela do produto, módulos, linhas com
// telas ilustrativas, para quem, soluções, serviços, números, perguntas, planos, contato
// (o formulário abre o WhatsApp com a mensagem) e páginas internas com os detalhes. Cores
// de um prato de barro nordestino e Plus Jakarta Sans. O conteúdo (páginas, seções, textos
// e imagens) a tenant edita no painel em Loja › Site › Editar páginas; o build lê a versão
// publicada no cloud-management. O kit traz o blog, a página de links e a conta.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    // A inicial é do template; a prateleira do kit (se a loja tiver produtos) fica em /loja.
    pages: { shelf: '/loja' },
    siteContent: true
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css', '~/assets/css/oca.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap' }
      ]
    }
  }
})
