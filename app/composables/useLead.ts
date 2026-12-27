/**
 * Formulários de contato: o lead fica registrado no painel da empresa (que recebe o aviso) e a
 * página confirma; o WhatsApp é um botão opcional. Conta como lead no Analytics e no Meta (kit).
 */
export function useLead() {
  const lead = useRhLead()
  function submit(input: Parameters<typeof lead.send>[0], lines: (string | false | undefined)[], source: string, method?: string) {
    return lead.send(input, { text: lines.filter(Boolean).join('\n'), source, method })
  }
  return { ...lead, submit }
}
