/*
 * Configuração da LP Tiene Brandelero Camargo Advocacia (Direito Previdenciário)
 * Edite SOMENTE este arquivo para trocar WhatsApp, Pixel, Analytics, OAB e foto.
 *
 * A chave abaixo é a chave pública (anon) do Supabase "ADS BR CLIENTES".
 * Ela pode ficar no front-end: as políticas RLS só permitem que o público
 * INSIRA visitas e leads; a leitura exige login no painel /dashboard.
 */
window.LP_CONFIG = {
  SITE: 'tiene-brandelero',
  EXTRA_SITES: [],

  SUPABASE_URL: 'https://qxhnjzyhtllmtdrcyygi.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4aG5qenlodGxsbXRkcmN5eWdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzczNjgsImV4cCI6MjA5NzgxMzM2OH0.DWf4I_x9F--H7ZZHUt_n4V3B__Nlsf1jNZdUV0vNBLU',

  // WhatsApp do atendimento previdenciário: só dígitos, com 55 + DDD
  WHATSAPP_NUMBER: '5547989276586',

  // Mensagem inicial no WhatsApp, conforme o assunto escolhido no formulário
  WHATSAPP_MESSAGES: {
    'Auxílio-Acidente': 'Olá! Acessei a página da Tiene Brandelero Camargo Advocacia e gostaria de conversar sobre auxílio-acidente.',
    'Salário-Maternidade': 'Olá! Acessei a página da Tiene Brandelero Camargo Advocacia e gostaria de conversar sobre salário-maternidade.',
    'default': 'Olá! Acessei a página da Tiene Brandelero Camargo Advocacia e gostaria de conversar sobre uma questão previdenciária.'
  },

  // Segundos até abrir o WhatsApp automaticamente na /redirect
  REDIRECT_SECONDS: 3,

  // Mensuração (deixe vazio para desativar). Ex.: '123456789012345' e 'G-XXXXXXXXXX'
  META_PIXEL_ID: '',
  GA4_ID: '',

  // Dados institucionais — PENDENTES. Vazio = o item não aparece na página.
  OAB: '',              // Ex.: 'OAB/SC 00.000'
  ADVOGADA_FOTO: '',    // Ex.: '/assets/img/dra-tiene.webp' (foto profissional real)

  // Painel /dashboard
  DASHBOARD_TITLE: 'TIENE BRANDELERO CAMARGO ADVOCACIA',
  DASHBOARD_LOGIN_EMAIL: 'admin@tiene-brandelero.adsbr.internal',
  DASHBOARD_USER: 'Admin',
  WHATSAPP_LEAD_MESSAGE: 'Olá, {nome}. Recebemos seu contato pela página da Tiene Brandelero Camargo Advocacia e gostaríamos de entender melhor a sua situação.'
};
