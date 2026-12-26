(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const crea = (tag, props) => Object.assign(document.createElement(tag), props);

  // ---------- Textos y fotos desde config.js ----------
  document.querySelectorAll('[data-t]').forEach((e) => {
    e.textContent = e.dataset.t.split('.').reduce((o, k) => o[k], C);
  });
  Object.assign($('foto-makis'), { src: C.makis.foto, alt: C.makis.alt });
  C.cola.fotos.forEach((f) => {
    const fig = crea('figure', {});
    fig.append(
      crea('img', { loading: 'lazy', width: 960, height: 1200, alt: f.alt, src: f.src }),
      crea('figcaption', { textContent: f.pie }),
    );
    $('fotos').append(fig);
  });
  C.beso.forEach((t) => $('beso-textos').append(crea('p', { textContent: t })));
  C.terminos.lista.forEach((t) => $('lista').append(crea('li', { textContent: t })));
  C.terminos.opciones.forEach((t) => {
    const l = crea('label', {});
    l.append(crea('input', { type: 'radio', name: 'comida', value: t }), crea('span', { textContent: t }));
    $('opciones').append(l);
  });

  // ---------- Cuadros del render ----------
  const TOTAL = 119;
  const cuadros = [];
  const pendientes = new Map(); // lienzo -> cuadro que quiere mostrar
  const listo = (i) => cuadros[i] && cuadros[i].complete && cuadros[i].naturalWidth;
  function pinta(lienzo, i) {
    pendientes.set(lienzo, i);
    let j = i; // si ese cuadro aún no carga, usa el más cercano anterior
    while (j > 0 && !listo(j)) j--;
    if (!listo(j)) return;
    const c = lienzo.getContext('2d');
    c.clearRect(0, 0, lienzo.width, lienzo.height);
    c.drawImage(cuadros[j], 0, 0, lienzo.width, lienzo.height);
  }
  function carga(i) {
    return new Promise((r) => {
      const im = (cuadros[i] = new Image());
      im.onload = im.onerror = () => {
        pendientes.forEach((q, l) => q >= i && pinta(l, q));
        r();
      };
      im.src = `img/beso/${String(i).padStart(3, '0')}.webp`;
    });
  }
  pinta($('makis'), 0);
  const todoCargado = carga(0).then(async () => {
    let n = 1;
    await Promise.all(Array.from({ length: 5 }, async () => { while (n < TOTAL) await carga(n++); }));
  });

  let cuadroPortada = 0;
  async function avanzaPortada(hasta) {
    if (quieto) cuadroPortada = hasta;
    while (cuadroPortada < hasta) { pinta($('makis'), ++cuadroPortada); await espera(42); }
    pinta($('makis'), cuadroPortada);
  }

  // ---------- El No que nunca llega ----------
  const no = $('no'), si = $('si'), aviso = $('aviso');
  let intentos = 0, ocupado = false, aceptada = false;
  let pos = { x: 0, y: 0, s: 1 };
  const tr = (p, g = 0) => `translate(${p.x}px,${p.y}px) rotate(${g}deg) scale(${p.s})`;
  async function anima(el, pasos, op) {
    if (quieto) return;
    await el.animate(pasos, { fill: 'none', easing: 'ease-in-out', ...op }).finished.catch(() => {});
  }
  function fija(p) { pos = p; no.style.transform = tr(p); }

  // Busca un sitio visible que no tape el Sí ni los textos
  function sitioLibre(s) {
    const base = no.parentElement.getBoundingClientRect();
    const w = no.offsetWidth, h = no.offsetHeight;
    const evita = [si, aviso, $('pensar'), ...document.querySelectorAll('#preguntar h2, .portada-texto > *')].map((e) => e.getBoundingClientRect());
    const zona = $('portada').getBoundingClientRect();
    const abajo = Math.min(innerHeight, zona.bottom) - 14 - h;
    const arriba = Math.max(14, zona.top + 14);
    for (let k = 0; k < 200; k++) {
      const x = 14 + Math.random() * (document.documentElement.clientWidth - w - 28);
      const y = arriba + Math.random() * (abajo - arriba);
      const lejos = Math.hypot(x - base.left - pos.x, y - base.top - pos.y) > 110;
      const libre = evita.every((r) => x + w + 12 < r.left || x > r.right + 12 || y + h + 12 < r.top || y > r.bottom + 12);
      if (lejos && libre) return { x: x - base.left, y: y - base.top, s };
    }
    return { x: 0, y: 0, s };
  }
  async function salta(destino, giro = 0) {
    const antes = pos;
    const medio = { x: (antes.x + destino.x) / 2, y: Math.min(antes.y, destino.y) - 50, s: (antes.s + destino.s) / 2 };
    fija(destino);
    await anima(no, [{ transform: tr(antes) }, { transform: tr(medio, giro / 2) }, { transform: tr(destino, giro) }], { duration: 420, easing: 'cubic-bezier(.3,.7,.3,1)' });
  }

  async function palitos() {
    const p = $('palitos'), [a, b] = p.children, r = no.getBoundingClientRect();
    const ancho = p.offsetWidth, x = r.left + r.width / 2 - 8, y = r.top + r.height / 2;
    const fuera = `translate(${innerWidth + 40}px,${y - 260}px) rotate(-14deg)`;
    const sobre = `translate(${x}px,${y}px) rotate(-14deg)`;
    p.style.transformOrigin = '0 0';
    p.style.visibility = 'visible';
    a.style.transform = 'translateY(-50%) rotate(11deg)';
    b.style.transform = 'translateY(-50%) rotate(-11deg)';
    // las puntas se abren a cada lado del botón
    const cierre = Math.min(9, (Math.atan2(r.height / 2 + 4, ancho) * 180) / Math.PI);
    await anima(p, [{ transform: fuera }, { transform: sobre }], { duration: 480, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
    [a, b].forEach((e, i) => { e.style.transition = 'transform .16s'; e.style.transform = `translateY(-50%) rotate(${i ? -cierre : cierre}deg)`; });
    await espera(quieto ? 0 : 230);
    const sube = -(y + 260);
    p.animate([{ transform: sobre }, { transform: `translate(${x + 60}px,${y + sube}px) rotate(-14deg)` }], { duration: 620, easing: 'ease-in', fill: 'forwards' });
    await anima(no, [{ transform: tr(pos) }, { transform: tr({ x: pos.x + 60, y: pos.y + sube, s: pos.s }, 14) }], { duration: 620, easing: 'ease-in' });
    no.style.visibility = 'hidden';
    p.getAnimations().forEach((q) => q.cancel());
    p.style.visibility = 'hidden';
  }

  async function coletazo() {
    const c = $('coletazo'), r = no.getBoundingClientRect();
    if (!quieto) {
      const w = c.offsetWidth, y = r.top + r.height / 2 - w * 0.35;
      c.style.visibility = 'visible';
      const en = (x, g) => ({ transform: `translate(${x}px,${y}px) rotate(${g}deg)` });
      c.animate([en(innerWidth, 50), en(r.left - w * 0.2, -12), en(-w * 1.3, -60)], { duration: 1000, easing: 'cubic-bezier(.5,.1,.6,1)' })
        .finished.then(() => { c.style.visibility = 'hidden'; }, () => {});
      await espera(430);
    }
    await anima(no, [{ transform: tr(pos) }, { transform: tr({ x: pos.x - innerWidth, y: pos.y - 160, s: pos.s }, -720) }], { duration: 520, easing: 'ease-out' });
    no.style.visibility = 'hidden';
    await espera(quieto ? 0 : 350);
  }

  async function aparece() {
    no.style.visibility = '';
    await anima(no, [{ transform: tr({ ...pos, s: 0 }) }, { transform: tr({ ...pos, s: pos.s * 1.15 }) }, { transform: tr(pos) }], { duration: 380 });
  }

  const trucos = [
    async () => { avanzaPortada(30); await salta(sitioLibre(1), -8); },
    async () => { avanzaPortada(42); si.style.transform = 'scale(1.22)'; await salta({ x: 18, y: 0, s: 0.55 }); },
    async () => {
      avanzaPortada(60);
      await palitos();
      si.style.transform = '';
      no.classList.add('maki');
      fija({ x: 0, y: 0, s: 1 });
      await aparece();
    },
    async () => {
      avanzaPortada(68);
      await coletazo();
      no.classList.remove('maki');
      no.classList.add('convertido');
      no.textContent = C.portada.siTambien;
      $('pensar').style.visibility = 'hidden';
      fija({ x: 0, y: 0, s: 1 });
      await aparece();
    },
  ];

  // ---------- Déjame pensarlo ----------
  let pensadas = 0, pensando = false;
  $('pensar').addEventListener('click', async () => {
    if (ocupado || aceptada) return;
    const p = C.portada.pensadas[pensadas++], cuenta = $('cuenta');
    ocupado = pensando = $('pensar').disabled = true;
    aviso.textContent = p.dice;
    await espera(700);
    for (let s = p.segundos; s > 0 && !aceptada; s--) {
      cuenta.textContent = s;
      cuenta.classList.remove('late');
      void cuenta.offsetWidth; // reinicia la animación del número
      cuenta.classList.add('late');
      await espera(1000);
    }
    cuenta.textContent = '';
    ocupado = pensando = false;
    if (aceptada) return;
    aviso.textContent = p.fin;
    if (pensadas < C.portada.pensadas.length) $('pensar').disabled = false;
    else $('pensar').style.visibility = 'hidden';
  });

  async function intenta() {
    if (ocupado || aceptada) return;
    if (intentos >= trucos.length) return acepta();
    ocupado = true;
    const n = intentos++;
    aviso.textContent = C.portada.intentos[n];
    try { await trucos[n](); } finally { ocupado = false; }
  }
  no.addEventListener('click', intenta);
  // Con mouse, el primer No ni siquiera se deja tocar
  no.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && intentos === 0) intenta(); });
  addEventListener('resize', () => { if (!ocupado && intentos === 1) fija({ x: 0, y: 0, s: 1 }); });

  // ---------- Sí ----------
  function acepta() {
    if (aceptada || (ocupado && !pensando)) return; // el Sí sí vale mientras lo piensa
    aceptada = true;
    $('cuenta').textContent = '';
    $('preguntar').hidden = true;
    aviso.textContent = intentos ? C.portada.trasInsistir : C.portada.trasAceptar;
    $('sello').hidden = $('seguir').hidden = $('resto').hidden = false;
    $('seguir').focus({ preventScroll: true });
    lanzaArroz();
    vigila.observe($('beso'));
  }
  si.addEventListener('click', acepta);

  // Granos de arroz, ajonjolí y masago, como en las bodas
  function lanzaArroz() {
    if (quieto) return;
    const l = $('arroz'), c = l.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2);
    const W = innerWidth, H = innerHeight;
    l.width = W * d; l.height = H * d; c.scale(d, d);
    const g = Array.from({ length: 170 }, (_, i) => ({
      x: W * (i % 2 ? 0.02 : 0.98), y: H * 0.75,
      vx: (i % 2 ? 1 : -1) * (2 + Math.random() * W / 75), vy: -(H / 75) * (0.7 + Math.random() * 1.1),
      a: Math.random() * 6, va: (Math.random() - 0.5) * 0.35, t: i % 11 === 0 ? 2 : i % 6 === 0 ? 1 : 0,
    }));
    let antes = performance.now();
    (function paso(ahora) {
      const k = Math.min(3, Math.max(0, ahora - antes) / 16.7); antes = ahora;
      c.clearRect(0, 0, W, H);
      let vivos = 0;
      for (const p of g) {
        p.vy += 0.24 * k; p.vx *= 0.988 ** k; p.x += p.vx * k; p.y += p.vy * k; p.a += p.va * k;
        if (p.y > H + 20) continue;
        vivos++;
        c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.beginPath();
        if (p.t === 2) c.arc(0, 0, 4.5, 0, 7); else c.ellipse(0, 0, p.t ? 4.5 : 8.5, p.t ? 2.5 : 3.6, 0, 0, 7);
        c.fillStyle = ['#fffdf9', '#16281d', '#f7792f'][p.t]; c.fill();
        c.restore();
      }
      if (vivos) requestAnimationFrame(paso); else c.clearRect(0, 0, W, H);
    })(antes);
  }

  // ---------- El beso se anima solo cuando ella llega ----------
  const lienzo = $('beso-lienzo'), frases = [...$('beso-textos').children];
  // [hasta qué cuadro avanza con esa frase, cuánto espera después]
  const tramos = [[28, 300], [44, 550], [72, 250], [90, 850], [TOTAL - 1, 250]];
  pinta(lienzo, 0);
  frases[0].classList.add('ve');
  async function besa() {
    await Promise.race([todoCargado, espera(6000)]);
    await espera(650);
    let i = 0;
    for (const [k, [hasta, pausa]] of tramos.entries()) {
      frases.forEach((f, n) => f.classList.toggle('ve', n === k));
      if (quieto) i = hasta - 1;
      else if (k) await espera(220); // que alcance a leer antes de que se mueva
      while (i < hasta) { pinta(lienzo, ++i); await espera(22); }
      await espera(pausa);
    }
    $('continuar').classList.add('ve');
  }
  const vigila = new IntersectionObserver((e) => {
    if (e.some((x) => x.isIntersecting)) { vigila.disconnect(); besa(); }
  }, { threshold: 0.6 });

  // "Siguiente" no se salta nada: si aún queda parte por ver, baja un poco; si no, pasa a lo que sigue
  document.querySelectorAll('.segunda .siguiente, .clausulas .siguiente').forEach((b) => {
    b.addEventListener('click', (e) => {
      if (b.closest('.segunda, .clausulas').getBoundingClientRect().bottom < innerHeight + 110) return;
      e.preventDefault();
      scrollBy({ top: innerHeight * 0.68, behavior: quieto ? 'auto' : 'smooth' });
    });
  });

  // ---------- Respuesta por Instagram ----------
  $('formulario').addEventListener('change', () => {
    $('falta').textContent = '';
    $('entrega').hidden = true;
    $('enviar').hidden = false;
  });
  $('formulario').addEventListener('submit', async (e) => {
    e.preventDefault();
    const comida = document.querySelector('[name=comida]:checked');
    if (!$('acepto').checked) { $('falta').textContent = C.terminos.faltaAcepto; $('acepto').focus(); return; }
    if (!comida) { $('falta').textContent = C.terminos.faltaOpcion; document.querySelector('[name=comida]').focus(); return; }
    $('falta').textContent = '';
    // Instagram no deja mandar el texto ya escrito: se copia y ella solo lo pega
    const texto = C.mensaje(comida.value, intentos, pensadas);
    $('respuesta').textContent = texto;
    $('enviar').hidden = true;
    $('entrega').hidden = false;
    $('entrega-aviso').textContent = (await copia(texto)) ? C.terminos.copiada : C.terminos.noCopiada;
    $('entrega').scrollIntoView({ block: 'center' });
  });
  $('abrir').href = C.instagram ? `https://ig.me/m/${C.instagram}` : 'https://www.instagram.com/direct/inbox/';
  // al volver de Instagram verá el cierre
  $('abrir').addEventListener('click', () => { copia($('respuesta').textContent); setTimeout(() => $('final').scrollIntoView(), 600); });

  async function copia(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch { /* navegador sin permiso: se intenta a la antigua */ }
    const t = crea('textarea', { value: texto, readOnly: true });
    t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t);
    t.select();
    t.setSelectionRange(0, texto.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    t.remove();
    return ok;
  }
})();
