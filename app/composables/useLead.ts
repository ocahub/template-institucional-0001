/**
 * Envio de um pedido pelo site: nada fica guardado no servidor. Abre o WhatsApp da empresa
 * (ou o e-mail, sem WhatsApp) com a mensagem pronta e conta como lead (generate_lead).
 */
export function useLead() {
  const company = useRhCompany()
  const channel = computed(() => (company.values.value.whatsapp ? 'whatsapp' : company.values.value.email ? 'email' : ''))
  function send(lines: (string | false | undefined)[], subject: string, origem: string, method = 'formulario') {
    const text = lines.filter(Boolean).join('\n')
    rhTrack('generate_lead', { method, origem, assunto: subject || undefined })
    const email = company.values.value.email
    const url = company.whatsappUrl(text) || (email ? `mailto:${email}?subject=${encodeURIComponent(subject || 'Contato pelo site')}&body=${encodeURIComponent(text)}` : '')
    if (url) window.open(url, '_blank', 'noopener')
  }
  return { channel, send }
}
