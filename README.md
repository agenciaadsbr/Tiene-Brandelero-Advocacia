# LP Previdenciária — Tiene Brandelero Camargo Advocacia

Site estático (HTML/CSS/JS puro, sem build), no mesmo padrão das demais LPs ADS BR na Vercel.

| Rota | Arquivo | O que faz |
|---|---|---|
| `/` | `index.html` | LP: Auxílio-Acidente (principal) e Salário-Maternidade (secundário). Grava 1 visita por carregamento e o lead (nome + WhatsApp + assunto opcional) |
| `/redirect` | `redirect.html` | Página de obrigado. Dispara a conversão (Pixel `Lead`, GA4 `generate_lead`, dataLayer `lead_confirmado`) uma vez por lead e abre o WhatsApp após 3 s com mensagem conforme o assunto |
| `/privacidade` | `privacidade.html` | Política de privacidade (LGPD) |
| `/dashboard` | `dashboard.html` | Painel de leads com login (Supabase Auth + RLS), com coluna Assunto |

## Configuração — edite só `assets/js/config.js`

- `WHATSAPP_NUMBER`: `5547989276586` (atendimento previdenciário, confirmado no briefing).
- `META_PIXEL_ID` e `GA4_ID`: vazios. Preenchidos, os scripts carregam sozinhos (nenhum ID fictício no código).
- `OAB` e `ADVOGADA_FOTO`: vazios. Preenchidos, aparecem no rodapé/seção "Sobre" (a foto substitui o painel com monograma).
- `SITE` = `tiene-brandelero` no Supabase **ADS BR CLIENTES** (`qxhnjzyhtllmtdrcyygi`). Anon key pública: RLS só permite **inserir** em `lp_visits`/`lp_leads`; ler exige login.

## Dados (Supabase)

- `lp_leads`: `site`, `nome`, `whatsapp` (55 + DDD + número), `origem`, `servico` (Auxílio-Acidente / Salário-Maternidade / Outra dúvida previdenciária / vazio).
- `origem`: `utm_source / utm_medium / utm_campaign` → `meta` (fbclid) → `google` (gclid) → domínio de referência → `direto`.
- O formulário só segue para `/redirect` depois que o Supabase confirma a gravação. Em erro, mostra a mensagem e não redireciona. Nenhum dado pessoal vai na URL.
- Painel `/dashboard`: usuário `Admin` → `admin@tiene-brandelero.adsbr.internal` (Supabase Auth) + linha em `lp_acessos` para o site `tiene-brandelero`. Criado em 06/12/2026; a senha não fica no repositório.

## Pendências da cliente

Foto profissional da Dra. Tiene, número da OAB, formação/especializações (opcional), domínio. Ao definir o domínio, trocar `og:image` para URL absoluta.

## Identidade visual

Logo oficial aplicada (`logo-h.webp` horizontal para fundos escuros; `logo-marca.webp` símbolo), extraída dos arquivos enviados com fundo transparente. Paleta derivada da logo: grafite `#151515`, dourado `#B48A45` / `#8A6224` (texto em fundo claro) / `#E2C68C` (texto em fundo escuro), marfim `#F7F4EE`. Botões de conversão em verde WhatsApp `#168A48`.

## Imagens

Fotos de banco de imagens (Freepik/Magnific, licença do plano ADS BR); nenhuma representa a advogada ou clientes. Versões `-m.webp` servidas no celular via `srcset`.

## Conteúdo jurídico (verificado em dez/2026)

Auxílio-acidente: art. 86 da Lei 8.213/1991 (sequela consolidada que reduz a capacidade para o trabalho habitual; natureza indenizatória; salário não prejudica; não acumula com aposentadoria); beneficiários: empregado, doméstico, avulso e segurado especial. Salário-maternidade: carência inexigível para CI/facultativa (STF, ADI 2.110, 2024); período de graça (art. 15); pedido em regra em até 5 anos. Sem promessas, valores ou prazos de aprovação (Provimento 205/2021).
