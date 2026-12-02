# template-institucional-0001 · Barro

Site corporativo de empresa de tecnologia ou serviços (00064), para os planos só de site
(`"modules": ["cloud"]`: aparece para toda tenant com site). Nuxt 4 + `@ocahub/kit`.

- **Seções (25)**: cabeçalho com painéis grandes no menu, abertura com a tela do painel,
  faixa de confiança, em resumo, narrativa com fotos, pilares, cartões de soluções, linhas
  com telas ilustrativas (etapas, agenda, contrato), para quem, prateleira de produtos,
  serviços (faixa escura), números e linha do tempo, perguntas, chamada final com
  formulário, topo de página, detalhes das soluções, camadas, temas com pergunta, a marca,
  valores, contato, perguntas frequentes, planos, texto corrido e rodapé.
- **Paletas**: Barro (verde, laranja, mostarda e terra, de um prato de barro nordestino),
  Mar, Grafite e Vinho. **Fontes**: Plus Jakarta Sans, Manrope ou Fraunces, com Inter.
- **Formulários**: não guardam nada; abrem o WhatsApp (ou o e-mail) da empresa com a
  mensagem pronta e contam como lead (`generate_lead`) no Analytics/Meta.
- **Links rastreáveis**: com a "origem" preenchida no cabeçalho, todo link para outro site
  leva `utm_source`, `utm_medium=site` e `utm_content` (a seção).

O conteúdo padrão (template.json) é neutro. Gerado por `gen_manifest.py` (fora do repo).

```bash
npm install
RHFACTOR_STORE_ID=... RHFACTOR_API_BASE=http://localhost:8085 npm run dev   # :3028
```
