/* LP Tiene Brandelero Camargo: motion, interações, dados institucionais e formulário */
(function () {
  var C = window.LP_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var reduce = document.documentElement.classList.contains('rm');
  var IO = 'IntersectionObserver' in window;
  // Prévia hospedada fora do domínio da LP (ex.: claude.ai): o navegador bloqueia o envio ao banco
  var PREVIEW = /claude|anthropic/i.test(location.hostname);

  if (window.LP && !PREVIEW) window.LP.trackVisit();

  /* ---------- Dados institucionais opcionais ---------- */
  if (C.OAB) document.querySelectorAll('[data-oab]').forEach(function (el) { el.textContent = C.OAB; el.hidden = false; });
  if (C.ADVOGADA_FOTO) {
    var slot = $('adv-foto');
    if (slot) {
      var img = new Image();
      img.src = C.ADVOGADA_FOTO; img.alt = 'Dra. Tiene Brandelero Camargo'; img.loading = 'lazy'; img.decoding = 'async';
      img.width = 640; img.height = 800;
      slot.textContent = ''; slot.appendChild(img); slot.classList.add('has-photo');
      slot.removeAttribute('role'); slot.removeAttribute('aria-label');
    }
  }

  /* ---------- CTAs: levam ao formulário e pré-selecionam o assunto ---------- */
  var sel = $('f-servico');
  document.querySelectorAll('a[href="#contato"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = a.getAttribute('data-servico');
      if (s && sel) sel.value = s;
      setTimeout(function () { var n = $('f-nome'); if (n && !n.value) n.focus({ preventScroll: true }); }, 700);
    });
  });

  /* ---------- Revelação ao rolar + gatilhos de ilustrações ---------- */
  if (!reduce && IO) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    document.querySelectorAll('.rv,.rv-x,.rv-img,#tl,#eq').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('#tl,#eq').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Rolagem: barra de progresso, cabeçalho, parallax, etapas ---------- */
  var prog = $('prog'), head = $('cab'), etapas = $('etapas');
  var pars = reduce ? [] : [].slice.call(document.querySelectorAll('.par'));
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    if (prog) prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (head) {
      head.classList.toggle('solid', y > 40);
      head.classList.toggle('hide', !reduce && y > 600 && y > lastY + 4);
      if (y < lastY - 4) head.classList.remove('hide');
    }
    pars.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var c = (r.top + r.height / 2 - vh / 2);
      el.style.transform = 'scale(1.12) translate3d(0,' + (c * parseFloat(el.getAttribute('data-speed') || -0.06)).toFixed(1) + 'px,0)';
    });
    if (etapas) {
      var er = etapas.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (vh * 0.85 - er.top) / (er.height + vh * 0.25)));
      etapas.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Botão flutuante: aparece depois do topo e some perto do formulário ---------- */
  var fab = $('fab'), hero = $('topo'), contato = $('contato');
  if (fab && IO) {
    var heroVisible = true, formVisible = false;
    var upd = function () { fab.classList.toggle('on', !heroVisible && !formVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe(hero);
    new IntersectionObserver(function (e) { formVisible = e[0].isIntersecting; upd(); }, { threshold: 0.05 }).observe(contato);
  }

  /* ---------- Checklist "Você se reconhece?" ---------- */
  var chk = $('chk'), res = $('chk-res'), tit = $('chk-tit'), hint = $('chk-hint');
  if (chk) {
    chk.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      var n = chk.querySelectorAll('[aria-pressed="true"]').length;
      var was = !res.hidden;
      res.hidden = n === 0; hint.hidden = n > 0;
      if (n) {
        tit.textContent = n === 1 ? 'Você marcou 1 situação. Vale entender o seu caso.' : 'Você marcou ' + n + ' situações. Vale entender o seu caso.';
        if (!was) { res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop'); }
      }
    });
  }

  /* ---------- FAQ em abas (com indicador deslizante) ---------- */
  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  var pill = document.querySelector('.tabs .pill');
  function movePill(t) { if (pill && t) { pill.style.width = t.offsetWidth + 'px'; pill.style.transform = 'translateX(' + (t.offsetLeft - 5) + 'px)'; } }
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      $(x.getAttribute('aria-controls')).hidden = !on;
    });
    movePill(t);
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });
  movePill(tabs[0]);
  window.addEventListener('resize', function () { movePill(document.querySelector('[role="tab"][aria-selected="true"]')); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { movePill(document.querySelector('[role="tab"][aria-selected="true"]')); });
  document.querySelectorAll('[data-faq-tab]').forEach(function (a) {
    a.addEventListener('click', function () { var t = $(a.getAttribute('data-faq-tab')); if (t) selectTab(t); });
  });

  /* ---------- Formulário (nome + WhatsApp + assunto opcional) ---------- */
  var form = $('lead-form');
  if (!form) return;
  var nome = $('f-nome'), tel = $('f-tel'), hp = $('f-site');
  var btn = $('f-btn'), btnTxt = $('f-btn-txt'), msg = $('f-msg');
  var fNome = $('fld-nome'), fTel = $('fld-tel');
  var label = btnTxt.textContent;
  var tried = false, busy = false, fails = 0;

  function mask(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
    d = d.slice(0, 11);
    if (!d.length) return '';
    if (d.length < 3) return '(' + d;
    if (d.length < 7) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length < 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  function digits() { return tel.value.replace(/\D/g, ''); }
  function cleanName() { return nome.value.trim().replace(/\s+/g, ' '); }
  function nameOk() { var n = cleanName(); return n.length >= 3 && /[A-Za-zÀ-ÿ]{2,}/.test(n); }
  function telOk() {
    var d = digits();
    if (d.length !== 11) return false;
    if (d[0] === '0' || d[2] !== '9') return false;
    return !/^(\d)\1+$/.test(d);
  }
  function validate() {
    var a = nameOk(), b = telOk();
    fNome.classList.toggle('bad', tried && !a);
    fTel.classList.toggle('bad', tried && !b);
    nome.setAttribute('aria-invalid', tried && !a ? 'true' : 'false');
    tel.setAttribute('aria-invalid', tried && !b ? 'true' : 'false');
    return a && b;
  }

  tel.addEventListener('input', function () {
    var end = tel.selectionStart === tel.value.length;
    tel.value = mask(tel.value);
    if (end) tel.setSelectionRange(tel.value.length, tel.value.length);
    if (tried) validate();
  });
  nome.addEventListener('input', function () { if (tried) validate(); });

  function newLeadId() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'tb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function setBusy(on) {
    busy = on;
    btn.disabled = on;
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
    btnTxt.textContent = on ? 'Enviando…' : label;
  }
  function showError() {
    fails += 1;
    msg.textContent = 'Não foi possível enviar agora. Verifique sua conexão e tente novamente.';
    var num = String(C.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (fails >= 2 && num.length >= 12) {
      msg.appendChild(document.createTextNode(' Se o problema continuar, '));
      var a = document.createElement('a');
      a.href = 'https://wa.me/' + num; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'fale com o escritório pelo WhatsApp';
      msg.appendChild(a);
      msg.appendChild(document.createTextNode('.'));
    }
    msg.hidden = false;
  }
  function goRedirect(n, s) {
    window.LP.store('lp_lead_nome', n.split(' ')[0]);
    window.LP.store('lp_lead_servico', s || '');
    window.LP.store('lp_lead_id', newLeadId());
    location.href = PREVIEW ? 'redirect.html?previa=1' : '/redirect';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    tried = true;
    msg.hidden = true;
    if (!validate()) { (nameOk() ? tel : nome).focus(); return; }
    if (hp && hp.value) return; // robô

    var n = cleanName();
    var w = '55' + digits();
    var s = sel ? sel.value : '';

    // Na prévia não há gravação: segue para a página de redirect, que se identifica como prévia
    if (PREVIEW) { goRedirect(n, s); return; }

    setBusy(true);
    // Só segue para a /redirect depois que o Supabase confirmar a gravação
    var timedOut = false;
    var timer = setTimeout(function () { timedOut = true; setBusy(false); showError(); }, 12000);
    window.LP.saveLead(n, w, s).then(function () {
      if (timedOut) return;
      clearTimeout(timer);
      goRedirect(n, s);
    }).catch(function () {
      if (timedOut) return;
      clearTimeout(timer);
      setBusy(false);
      showError();
    });
  });
})();
