'use strict';
let sb = supabase.createClient('https://maxkiroeqoeinklczxvl.supabase.co', 'sb_publishable_MJ1dTAYl-VMF4nfj0jZ5WA_LXntmsmR');
const $ = i => document.getElementById(i);
const brl = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s[0].toUpperCase() + s.slice(1);
const RID = /^.{3,16}#[A-Za-z0-9]{2,5}$/;
const LANES = ['Top', 'Jungle', 'Mid', 'ADC', 'Suporte'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = { user: null, profile: null, admin: false, tours: [], stats: {}, teams: new Map(), myTeam: null, myRegs: [], settings: {}, posts: [], priv: null, sel: null, demo: false, mod: false, memberOf: null, demoMs: [] };

function toast(m) { const t = $('toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => t.style.display = 'none', 4200); }
const msg = e => (e && e.message || 'Algo deu errado').replace('Invalid login credentials', 'E-mail ou senha incorretos').replace('User already registered', 'Este e-mail já tem conta. Use "Entrar".').replace('Email not confirmed', 'Confirme seu e-mail pelo link que enviamos.').replace(/.*birth_date.*/, 'A liga é para maiores de 18 anos.').replace(/.*penta_private.*check.*/, 'Confira os dados do cadastro.').replace(/duplicate key.*penta_teams_name_uq.*/, 'Já existe um time com esse nome');

/* ---------- neve ---------- */
if (!reduce) {
  const cv = $('snow'), cx = cv.getContext('2d'); let W = 0, H = 0, fl = [];
  const size = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; fl = Array.from({ length: Math.round(W / 22) + 14 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.2, s: .4 + Math.random(), d: Math.random() * 6 })); };
  const snowRO = new ResizeObserver(size); snowRO.observe(cv); size();
  const fall = t => { cx.clearRect(0, 0, W, H); cx.fillStyle = '#ffffffc8'; for (const f of fl) { f.y += f.s; f.x += Math.sin(t / 1500 + f.d) * .4; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill(); } requestAnimationFrame(fall); };
  requestAnimationFrame(fall);
}

/* ---------- escudo do time ---------- */
const SHAPES = {
  escudo: 'M100 12 176 38v62c0 44-34 72-76 88-42-16-76-44-76-88V38z',
  lâmina: 'M100 8 180 30 168 120 100 192 32 120 20 30z',
  pentágono: 'M100 10 186 72 153 174H47L14 72z',
  hexágono: 'M100 10 178 55v90l-78 45-78-45V55z',
  círculo: 'M100 12a88 88 0 1 1 0 176a88 88 0 1 1 0-176z',
  losango: 'M100 6 188 100 100 194 12 100z'
};
const star = (cx, cy, R, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; return (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); }).join('L') + 'z';
const SYMS = {
  letra: null,
  raio: 'M114 40 68 102h26l-10 46 50-68h-28z',
  coroa: 'M58 118 52 66l25 21 23-36 23 36 25-21-6 52zM60 126h80v11H60z',
  estrela: star(100, 92, 50, 21),
  espadas: 'M61 44l10-2 62 62 8-8 7 7-10 10 12 12-8 8-12-12-10 10-7-7 8-8zM139 44l-10-2-62 62-8-8-7 7 10 10-12 12 8 8 12-12 10 10 7-7-8-8z',
  chama: 'M100 38c27 31 42 48 42 72a42 42 0 0 1-84 0c0-17 9-28 19-38 0 17 8 25 17 25-6-25 0-41 6-59z',
  gema: 'M70 56h60l22 28-52 62-52-62zM56 86h88l-44 52zM74 62l-14 18h80l-14-18z',
  picos: 'M34 140 80 58l18 32 16-24 52 74zM80 58l-12 22 12 8 10-10z',
  alvo: 'M100 44a48 48 0 1 0 0 96a48 48 0 1 0 0-96zm0 13a35 35 0 1 1 0 70a35 35 0 1 1 0-70zm0 13a22 22 0 1 0 0 44a22 22 0 1 0 0-44zm0 12a10 10 0 1 1 0 20a10 10 0 1 1 0-20z'
};
const PATS = {
  liso: '', faixa: 'M0 140 140 0h56L0 196z', metade: 'M100 0h100v200H100z', chevron: 'M0 70 100 140 200 70v42L100 182 0 112z',
  listras: 'M44 0h22v200H44zM89 0h22v200H89zM134 0h22v200H134z', topo: 'M0 0h200v78H0z'
};
const C1 = ['#c8102e', '#1f6bff', '#0e9f6e', '#7b3fe4', '#e2780d', '#0f1730', '#d6336c', '#0fa3b1'];
const C2 = ['#ffffff', '#0b1020', '#f5b942', '#c8102e', '#1f6bff', '#0e9f6e', '#7b3fe4', '#9aa4bf'];
const RIMS = { ouro: ['#fff1b8', '#e9a521', '#8a5a0c'], prata: ['#ffffff', '#b9c2d6', '#5d6780'], grafite: ['#6a7390', '#262b3a', '#0c0f18'] };
const FX = [['nenhum', 1], ['brilho', 1], ['pulso', 2], ['anel', 3]];
const DEF = { shape: 'escudo', sym: 'letra', pat: 'faixa', c1: C1[1], c2: C2[2], rim: 'ouro', fx: 'nenhum' };
let EID = 0;
const IMG_OK = /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/;
function emblem(t, sz) {
  const L = (t.emblem || t).img;
  if (L && IMG_OK.test(L)) { const k = 'e' + (++EID); return `<svg viewBox="0 0 200 200" ${sz ? `width="${sz}" height="${sz}"` : 'width="100%" height="100%"'} role="img" aria-label="Logo ${esc(t.name || '')}"><defs><clipPath id="${k}"><rect x="8" y="8" width="184" height="184" rx="38"/></clipPath></defs><rect x="6" y="6" width="188" height="188" rx="40" fill="#0b1020" stroke="#e9a521" stroke-width="5"/><image href="${L}" x="14" y="14" width="172" height="172" preserveAspectRatio="xMidYMid meet" clip-path="url(#${k})"/></svg>`; }
  const e = { ...DEF, ...(t.emblem || t) }, id = 'e' + (++EID), sh = SHAPES[e.shape] || SHAPES.escudo, rim = RIMS[e.rim] || RIMS.ouro;
  const c1 = C1.includes(e.c1) ? e.c1 : C1[1], c2 = C2.includes(e.c2) ? e.c2 : C2[2];
  const tag = esc((t.tag || '').slice(0, 4)), inner = 'translate(100 100) scale(.87) translate(-100 -100)';
  const symFill = c2 === '#0b1020' || PATS[e.pat] ? '#ffffff' : '#ffffff';
  const sym = e.sym === 'letra' || !SYMS[e.sym]
    ? `<text x="100" y="124" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="800" font-size="104" fill="#000" opacity=".35" transform="translate(3 4)">${tag[0] || 'P'}</text><text x="100" y="124" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="800" font-size="104" fill="${symFill}">${tag[0] || 'P'}</text>`
    : `<path d="${SYMS[e.sym]}" fill="#000" opacity=".35" fill-rule="evenodd" transform="translate(3 4)"/><path d="${SYMS[e.sym]}" fill="${symFill}" fill-rule="evenodd"/>`;
  return `<svg viewBox="0 0 200 200" ${sz ? `width="${sz}" height="${sz}"` : 'width="100%" height="100%"'} class="fx-${e.fx}" style="--c:${c1};overflow:visible" role="img" aria-label="Escudo ${esc(t.name || '')}">
<defs><linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${rim[0]}"/><stop offset=".45" stop-color="${rim[1]}"/><stop offset="1" stop-color="${rim[2]}"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
<clipPath id="${id}c"><path d="${sh}" transform="${inner}"/></clipPath></defs>
${e.fx === 'anel' ? `<circle class="ring" cx="100" cy="100" r="98" fill="none" stroke="${rim[1]}" stroke-width="3" stroke-dasharray="16 10"/>` : ''}
<path d="${sh}" fill="#000" opacity=".35" transform="translate(0 5)"/>
<path d="${sh}" fill="url(#${id}r)"/>
<g clip-path="url(#${id}c)"><rect width="200" height="200" fill="${c1}"/>${PATS[e.pat] ? `<path d="${PATS[e.pat]}" fill="${c2}"/>` : ''}<rect width="200" height="200" fill="url(#${id}s)"/><ellipse cx="100" cy="30" rx="120" ry="58" fill="#fff" opacity=".1"/></g>
<path d="${sh}" transform="${inner}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>
<g transform="translate(100 96) scale(.82) translate(-100 -100)">${sym}</g>
<path d="M26 142h148l-13 17 13 17H26l13-17z" fill="#0b1020" stroke="url(#${id}r)" stroke-width="4" stroke-linejoin="round"/>
<text x="100" y="167" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="800" font-size="24" letter-spacing="2" fill="#fff">${tag}</text></svg>`;
}

/* ---------- mascote do jogador ---------- */
const MSK = ['#1f6bff', '#f5b942', '#e2780d', '#c8102e', '#7b3fe4', '#0e9f6e', '#9aa4bf', '#f4e3c9', '#ff5fa2', '#19c3d6', '#8b5a2b', '#2b3350'], MDT = ['#f5b942', '#0b1020', '#ffffff', '#c8102e', '#1f6bff', '#0e9f6e'], MBG = ['#12266b', '#0b1020', '#5b1220', '#0d3b2e', '#3a1b6b', '#f5b942', '#0a4a5a', '#4a0a3a', '#c8102e', '#e9edf7'];
const MOPT = { head: ['angular', 'redonda', 'quadrada', 'hexagonal', 'gota'], ears: ['pontudas', 'redondas', 'chifres', 'antena', 'longas', 'aletas', 'nenhuma'], eyes: ['bravo', 'calmo', 'visor', 'feliz', 'ciclope', 'sonolento', 'laser'], mouth: ['presas', 'sorriso', 'sério', 'língua', 'dentes', 'bigode'], acc: ['nenhum', 'coroa', 'headset', 'bandana', 'óculos', 'capacete', 'cicatriz', 'chapéu'] };
const MDEF = { head: 'angular', ears: 'pontudas', eyes: 'bravo', mouth: 'presas', acc: 'nenhum', skin: MSK[0], det: MDT[0], bg: MBG[0] };
function mascot(m, sz) {
  const o = { ...MDEF, ...(m || {}) }, ok = (l, v, d) => l.includes(v) ? v : d;
  const sk = ok(MSK, o.skin, MSK[0]), dt = ok(MDT, o.det, MDT[0]), bg = ok(MBG, o.bg, MBG[0]), id = 'm' + (++EID);
  if (o.img && IMG_OK.test(o.img)) return `<svg viewBox="0 0 200 200" ${sz ? `width="${sz}" height="${sz}"` : 'width="100%" height="100%"'} role="img" aria-label="Mascote"><defs><clipPath id="${id}"><circle cx="100" cy="100" r="96"/></clipPath></defs><circle cx="100" cy="100" r="98" fill="${bg}"/><image href="${o.img}" x="4" y="4" width="192" height="192" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><circle cx="100" cy="100" r="95" fill="none" stroke="#ffffff30" stroke-width="5"/></svg>`;
  const mir = s => s + `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
  const ears = { pontudas: mir(`<path d="M50 86 38 20 96 58z" fill="${sk}"/><path d="M55 70 50 38 78 58z" fill="#000" opacity=".28"/>`), redondas: mir(`<circle cx="54" cy="54" r="25" fill="${sk}"/><circle cx="54" cy="54" r="12" fill="#000" opacity=".28"/>`), chifres: mir(`<path d="M62 74C38 56 40 26 60 12c-4 22 6 36 26 46z" fill="${dt}"/>`), antena: `<path d="M100 52V26" stroke="${dt}" stroke-width="7"/><circle cx="100" cy="20" r="10" fill="${dt}"/>`, longas: mir(`<path d="M56 82 34 6l42 46z" fill="${sk}"/><path d="M56 66 45 28l22 28z" fill="#000" opacity=".28"/>`), aletas: mir(`<path d="M46 124 10 98l34-24z" fill="${dt}"/>`), nenhuma: '' }[o.ears] ?? '';
  const head = { redonda: 'M100 44c40 0 62 26 62 62s-24 62-62 62-62-26-62-62 22-62 62-62z', angular: 'M38 72 100 44l62 28 4 48-34 42-32 12-32-12-34-42z', quadrada: 'M62 50h76a20 20 0 0 1 20 20v74a20 20 0 0 1-20 20H62a20 20 0 0 1-20-20V70a20 20 0 0 1 20-20z', hexagonal: 'M100 42 158 74v62l-58 34-58-34V74z', gota: 'M100 40c30 18 60 46 60 78a60 60 0 0 1-120 0c0-32 30-60 60-78z' }[o.head] || 'M38 72 100 44l62 28 4 48-34 42-32 12-32-12-34-42z';
  const eyes = { bravo: mir(`<path d="M56 90l36 12-4 15-30-6z" fill="#fff"/><circle cx="80" cy="107" r="5.500" fill="#0b1020"/>`), calmo: mir(`<circle cx="74" cy="101" r="12" fill="#fff"/><circle cx="77" cy="102" r="5.500" fill="#0b1020"/>`), visor: `<rect x="52" y="88" width="96" height="26" rx="13" fill="${dt}"/><rect x="62" y="94" width="42" height="5" rx="2.500" fill="#fff" opacity=".65"/>`, feliz: mir(`<path d="M58 108q14-18 28 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`), ciclope: '<circle cx="100" cy="100" r="19" fill="#fff"/><circle cx="102" cy="101" r="8" fill="#0b1020"/>', sonolento: mir('<circle cx="74" cy="104" r="11" fill="#fff"/><circle cx="76" cy="107" r="5" fill="#0b1020"/><path d="M60 98q14-9 28 0" fill="none" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/>'), laser: mir(`<path d="M58 95h30v11H58z" fill="${dt}"/>`) + `<path d="M50 100.500h100" stroke="${dt}" stroke-width="3" opacity=".6"/>` }[o.eyes] ?? '';
  const mouth = { sorriso: '<path d="M80 140q20 16 40 0" fill="none" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/>', presas: '<path d="M78 140h44" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/><path d="M84 141l6 13 6-13zM104 141l6 13 6-13z" fill="#fff"/>', sério: '<path d="M84 142h32" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/>', língua: '<path d="M80 138q20 14 40 0" fill="none" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/><path d="M95 146h14v7a7 7 0 0 1-14 0z" fill="#ff5f7a"/>', dentes: '<rect x="78" y="134" width="44" height="16" rx="5" fill="#fff" stroke="#0b1020" stroke-width="4"/><path d="M89 134v16M100 134v16M111 134v16" stroke="#0b1020" stroke-width="3"/>', bigode: '<path d="M100 136q-14-11-31 4 19 7 31-2 12 9 31 2-17-15-31-4z" fill="#0b1020"/>' }[o.mouth] ?? '';
  const acc = { coroa: '<path d="M68 52 62 18l20 15 18-25 18 25 20-15-6 34z" fill="#f5b942" stroke="#8a5a0c" stroke-width="3" stroke-linejoin="round"/>', headset: '<path d="M40 112a60 60 0 0 1 120 0" fill="none" stroke="#0b1020" stroke-width="9"/>' + mir('<rect x="27" y="100" width="21" height="40" rx="9" fill="#0b1020"/>') + `<path d="M38 140q4 22 40 18" fill="none" stroke="#0b1020" stroke-width="5"/><circle cx="80" cy="158" r="6" fill="${dt}"/>`, bandana: `<path d="M39 82q61-26 122 0v17q-61-24-122 0z" fill="${dt}"/>`, óculos: mir('<circle cx="74" cy="101" r="17" fill="none" stroke="#0b1020" stroke-width="5"/>') + '<path d="M91 101h18" stroke="#0b1020" stroke-width="5"/>', capacete: `<path d="M38 98C38 56 70 36 100 36s62 20 62 62q-62-20-124 0z" fill="${dt}"/><path d="M96 36h8v48h-8z" fill="#000" opacity=".25"/>`, cicatriz: '<path d="M128 84l14 36M124 96l16-6M128 108l16-6" stroke="#0b1020" stroke-width="4" stroke-linecap="round"/>', chapéu: `<path d="M30 72q70-18 140 0l-6 10q-64-14-128 0z" fill="#0b1020"/><path d="M62 68V36q38-14 76 0v32q-38-8-76 0z" fill="${dt}"/>`, nenhum: '' }[o.acc] ?? '';
  return `<svg viewBox="0 0 200 200" ${sz ? `width="${sz}" height="${sz}"` : 'width="100%" height="100%"'} role="img" aria-label="Mascote"><defs><clipPath id="${id}"><circle cx="100" cy="100" r="98"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
<circle cx="100" cy="100" r="98" fill="${bg}"/><g clip-path="url(#${id})">${ears}<path d="${head}" fill="#000" opacity=".3" transform="translate(0 6)"/><path d="${head}" fill="${sk}"/><path d="${head}" fill="url(#${id}g)"/><ellipse cx="100" cy="136" rx="38" ry="27" fill="#fff" opacity=".22"/>${eyes}${o.head === 'quadrada' ? '' : '<path d="M92 121h16l-8 9z" fill="#0b1020"/>'}${mouth}${acc}</g><circle cx="100" cy="100" r="95" fill="none" stroke="#ffffff30" stroke-width="5"/></svg>`;
}

/* ---------- modal ---------- */
const dlg = $('dlg');
let cleanup = [];
const runCleanup = () => { cleanup.forEach(f => f()); cleanup = []; };
function modal(t, s, h) { runCleanup(); $('dT').textContent = t; $('dS').textContent = s || ''; $('dB').innerHTML = h; $('dB').onclick = null; if (!dlg.open) dlg.showModal(); }
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); const b = e.target.closest('[data-mp]'); if (b) payMP(b); });
dlg.addEventListener('close', runCleanup);
async function payMP(b) { b.disabled = true; const { data, error } = await sb.functions.invoke('penta-pay', { body: { registration_id: b.dataset.mp, site: location.origin + location.pathname } });
  if (data && data.demo) { toast('Demonstração: pagamento simulado e aprovado.'); dlg.open && dlg.close(); await loadUser(); await loadPublic(); if (location.hash === '#minhas') drawMine(); return; }
  if (!error && data && data.url) { location.href = data.url; return; } b.disabled = false;
  toast(data && data.error === 'sem_token' ? 'O pagamento automático ainda não foi ligado. Use a chave Pix por enquanto.' : data && data.error === 'ja_paga' ? 'Essa inscrição já está paga.' : 'Não deu para abrir o pagamento agora. Tente de novo.'); }

/* ---------- telas ---------- */
const HOME = ['inicio', 'live', 'novidades', 'video', 'copas'];
const VIEWS = { inicio: HOME, copas: HOME, como: ['como'], regras: ['regras'], privacidade: ['privacidade'], minhas: ['minhas'], chave: ['chave'], jogadores: ['jogadores'], ranking: ['ranking'], time: ['time'], perfil: ['perfil'], admin: ['admin'] };
function route() { const h = location.hash.slice(1), v = VIEWS[h] ? h : h.startsWith('convite-') ? 'time' : 'inicio', show = VIEWS[v];
  document.querySelectorAll('#main section').forEach(s => s.classList.toggle('off', !show.includes(s.id)));
  document.querySelectorAll('#snav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (v === 'copas' ? 'inicio' : v)));
  $('side').classList.remove('open'); if (v === 'copas') $('copas').scrollIntoView(); else scrollTo(0, 0); if (v === 'minhas') drawMine(); }
const go = v => { if (location.hash === '#' + v) route(); else location.hash = v; };
addEventListener('hashchange', route);
$('menuBtn').addEventListener('click', e => { e.stopPropagation(); $('side').classList.toggle('open'); });
$('main').addEventListener('click', () => $('side').classList.remove('open'));
const F = { div: '', fmt: '', sit: '' };
function drawFilters() { const opt = (k, all) => `<option value="">${all}</option>` + [...new Set(S.tours.map(t => t[k]))].map(v => `<option ${F[k === 'division' ? 'div' : 'fmt'] === v ? 'selected' : ''}>${esc(v)}</option>`).join('');
  $('fDiv').innerHTML = opt('division', 'Qualquer divisão'); $('fFmt').innerHTML = opt('format', 'Qualquer formato'); }
[['fDiv', 'div'], ['fFmt', 'fmt'], ['fSit', 'sit']].forEach(x => $(x[0]).addEventListener('change', e => { F[x[1]] = e.target.value; drawCups(); }));
function drawMine() { const el = $('mine');
  if (!S.user) { el.innerHTML = '<div class="pan"><b>Entre para ver suas copas.</b><p class="mut" style="margin:6px 0 12px">Suas inscrições, pagamentos e chaves ficam aqui.</p><button id="mineIn">Entrar</button></div>'; $('mineIn').onclick = () => openLogin(drawMine); return; }
  const tOf = r => S.tours.find(t => t.id === r.tournament_id);
  const row = r => { const t = tOf(r); return t ? `<div class="jr"><div class="jimg" style="background-image:url(${esc(t.cover)})"></div><div><b class="cond" style="font-size:22px">${esc(t.name)}</b><div class="mut">${esc(t.date_label)} · ${cap(r.mode)} · ${money(r.amount)}</div><span class="st ${r.status}">${r.status === 'pago' ? 'pago' : 'aguardando pagamento'}</span></div><div class="jact">${r.status === 'pendente' ? `<button class="sm" data-mp="${r.id}">Pagar agora</button>` : ''}<button class="ghost sm" data-go="${esc(t.id)}">Ver chave</button></div></div>` : ''; };
  const up = S.myRegs.filter(r => tOf(r)?.phase !== 'encerrado'), past = S.myRegs.filter(r => tOf(r)?.phase === 'encerrado');
  el.innerHTML = `<h3>Próximas</h3>${up.map(row).join('') || '<div class="pan"><span class="mut">Você não tem copas marcadas.</span> <a class="btn sm" href="#copas" style="margin-left:8px">Encontrar copas</a></div>'}<h3 style="margin-top:26px">Anteriores (${past.length})</h3>${past.map(row).join('') || '<p class="mut">Nenhuma copa finalizada ainda.</p>'}`; }
$('mine').addEventListener('click', e => { const g = e.target.closest('[data-go]'), p = e.target.closest('[data-mp]'); if (g) { S.sel = g.dataset.go; drawSel(); drawBracket(); go('chave'); } if (p) payMP(p); });

/* ---------- dados públicos ---------- */
const isX1 = t => t.kind === 'x1', keep = t => 1 - (t.house_pct ?? 30) / 100, x1Prize = (t, n) => Math.round(n * t.price_solo * keep(t));
const prize = t => isX1(t) ? x1Prize(t, Math.max(t.min_teams || 0, S.stats[t.id]?.slots_paid || 0)) : Math.max(t.guaranteed, (S.stats[t.id]?.collected || 0) * keep(t));
const prizeTxt = t => t.prize_text || (prize(t) > 0 ? brl(prize(t)) : 'até ' + brl(Math.round(t.max_teams * t.price_team * keep(t)))), money = v => v ? brl(v) : 'Grátis', isFree = t => !t.price_team && !t.price_solo;
function DEMO() {
  const T = (id, name, division, date_label, starts_at, format, cover, pt, pd, ps, max, gar, phase, featured, sort) => ({ id, name, division, date_label, starts_at, format, cover, price_team: pt, price_duo: pd, price_solo: ps, max_teams: max, guaranteed: gar, phase, featured, sort });
  const tm = [['Lobos do Sul', 'LDS', 'escudo', 'letra', 'faixa', 1, 2, 'ouro', 205], ['Kraken Norte', 'KRN', 'hexágono', 'raio', 'metade', 2, 1, 'prata', 175], ['Fênix POA', 'FNX', 'lâmina', 'chama', 'chevron', 0, 2, 'ouro', 120], ['Arcanos', 'ARC', 'pentágono', 'coroa', 'topo', 3, 0, 'grafite', 90], ['Vento Sul', 'VNT', 'círculo', 'estrela', 'listras', 7, 0, 'prata', 45], ['Guarda Serrana', 'GDS', 'losango', 'picos', 'liso', 5, 2, 'ouro', 20]]
    .map((r, i) => ({ id: 'd' + i, name: r[0], tag: r[1], emblem: { shape: r[2], sym: r[3], pat: r[4], c1: C1[r[5]], c2: C2[r[6]], rim: r[7] }, division: 'Ouro a Platina', points: r[8], titles: i ? 0 : 1, captain: 'x' + i, free_entries: 0, trophies: [], created_at: '2026-12-0' + (i + 1) }));
  const M = (id, round, slot, a, b, sa, sb2, status, winner) => ({ id, tournament_id: 'ouro-platina', round, slot, team_a: a, team_b: b, score_a: sa, score_b: sb2, best_of: 3, status, winner });
  S.demoMs = [M('m1', 1, 0, 'd0', 'd3', 2, 0, 'finalizada', 'd0'), M('m2', 1, 1, 'd1', 'd2', null, null, 'ao_vivo', null), M('m3', 2, 0, 'd0', null, null, null, 'aguardando', null)];
  return { tours: [Object.assign(T('lancamento', 'Torneio de Lançamento', 'Todos os elos', '10/01 · 15h', '2027-01-10T15:00:00-03:00', 'Playoffs', 'img/capa-xmas.jpg', 0, 0, 0, 32, 0, 'inscricoes', true, 0), { headline: 'A liga começa dia 10.', prize_text: 'R$ 50 por jogador, troféu de lançamento e vaga na próxima copa paga', prize_entries: 1, trophy: 'Troféu de Lançamento 2027' }), Object.assign(T('x1-demo', 'X1 de Sábado', 'Todos os elos', 'Sáb 26/12 · 23h', '2026-12-26T23:00:00-03:00', 'X1 mata-mata', 'img/capa-c4.jpg', 15, 0, 15, 32, 0, 'inscricoes', false, 1), { kind: 'x1', min_teams: 24, house_pct: 30 }), Object.assign(T('madrugadao', 'Copa Madrugadão', 'Todos os elos', 'Sáb 09/01 · 23h', '2027-01-09T23:00:00-03:00', 'Mata-mata rápido', 'img/capa-c2.jpg', 100, 20, 20, 18, 0, 'inscricoes', false, 1), { quick: true }), Object.assign(T('aram', 'Copa ARAM', 'Todos os elos', 'Dom 10/01 · 20h', '2027-01-10T20:00:00-03:00', 'ARAM mata-mata', 'img/capa-c3.jpg', 50, 10, 10, 18, 0, 'inscricoes', false, 1), { kind: 'aram', quick: true }), T('ferro-prata', 'Copa Semanal Ferro–Prata', 'Ferro a Prata', 'Sábados · 18h', '2027-01-02T18:00:00-03:00', 'Playoffs', 'img/capa-c1.jpg', 60, 28, 15, 32, 400, 'inscricoes', false, 2), T('ouro-platina', 'Copa Semanal Ouro–Platina', 'Ouro a Platina', 'Domingos · 15h', '2027-01-03T15:00:00-03:00', 'Playoffs', 'img/capa-c2.jpg', 100, 45, 25, 32, 800, 'chave', false, 3), T('esmeralda-diamante', 'Copa Esmeralda–Diamante', 'Esmeralda a Diamante', 'Domingos · 19h', '2027-01-03T19:00:00-03:00', 'Grupos + playoffs', 'img/capa-c3.jpg', 150, 70, 35, 16, 1000, 'inscricoes', false, 4), T('mestre', 'Liga Mensal Mestre+', 'Mestre ou acima', 'Sábados de janeiro', '2027-01-09T20:00:00-03:00', 'Pontos corridos', 'img/capa-c4.jpg', 300, 140, 70, 8, 1500, 'inscricoes', false, 5)],
    stats: { lancamento: { slots_all: 6, collected: 0 }, 'ouro-platina': { slots_all: 4, collected: 400 } }, teams: new Map(tm.map(t => [t.id, t])), settings: { pix_key: '00000000-0000-4000-8000-000000000000', pix_name: 'LIGA PENTA DEMO', pix_city: 'SAO PAULO' } };
}
/* Demonstração: um banco de mentira na memória, com as mesmas regras do banco real, para dar para testar tudo sem servidor. */
function mockSB() {
  const uid = 'eu', now = () => new Date().toISOString(); let session = null, seq = 0, mid = 2; const uuid = () => 'n' + (++seq), D = DEMO();
  const NM = ['Kami', 'Tchê', 'Pampa', 'Brisa', 'Lince', 'Gelo', 'Nox', 'Sol', 'Raio', 'Bento', 'Duda', 'Mago', 'Faísca', 'Vulto', 'Cuia', 'Rafa', 'Kiko', 'Lua', 'Bala', 'Zeca', 'Tito', 'Nina', 'Pipa', 'Juca', 'Leo', 'Maré', 'Dino', 'Fred', 'Gabi', 'Caco'];
  const DB = { penta_tournaments: D.tours, penta_teams: [...D.teams.values()], penta_matches: S.demoMs, penta_profiles: [], penta_settings: [{ key: 'video_url', value: 'https://www.youtube.com/watch?v=aR-KAldshAE' }, { key: 'pix_key', value: '00000000-0000-4000-8000-000000000000' }, { key: 'pix_name', value: 'LIGA PENTA DEMO' }, { key: 'pix_city', value: 'SAO PAULO' }], penta_team_invites: [...D.teams.values()].map((t, i) => ({ team_id: t.id, code: 'demo000' + i })), penta_mod_emails: [],
    penta_posts: [['Torneio de Lançamento dia 10/01', 'Lançamento', 'img/capa-xmas.jpg', 'A Liga Penta estreia no dia 10 de janeiro com um torneio gratuito.\n\nO time campeão leva R$ 50 por jogador, o Troféu de Lançamento no perfil do time e uma vaga grátis na próxima copa valendo dinheiro.\n\nSão 32 vagas, em mata-mata, para todos os elos. Monte seu time e garanta a inscrição.'], ['Monte seu time em 3 passos', 'Guia', 'img/capa-c4.jpg', '1. Crie sua conta e preencha o Riot ID.\n2. Em Meu time, escolha nome, TAG e monte o escudo.\n3. Copie o link de convite e mande para os amigos. Cada um entra com a própria conta e escolhe a rota.\n\nCom os 5 jogadores, o capitão já pode inscrever o time.'], ['Dia de jogo: sala, código e 5 minutos', 'Dia de jogo', 'img/capa-c2.jpg', 'Na hora da partida, o moderador abre a sala e o código do torneio aparece para os dois times.\n\nVocês têm 5 minutos para entrar no LoL com o código e confirmar presença. Com todo mundo dentro, o moderador libera o começo.\n\nQualquer problema, fale com a moderação pelo chat da sala.'], ['Ranking anual e Grande Final', 'Ranking', 'img/capa-c3.jpg', 'Toda copa soma pontos para o time no ranking anual: campeão 100, vice 70 e 5 por vitória.\n\nEm dezembro, os 8 melhores times do ano jogam a Grande Final.']].map((p, i) => ({ id: 'p' + i, title: p[0], tag: p[1], cover: p[2], body: p[3], created_at: new Date(Date.now() - i * 6e4).toISOString() })),
    penta_team_members: [...D.teams.values()].flatMap((t, i) => LANES.map((l, k) => ({ team_id: t.id, lane: l, riot_id: NM[i * 5 + k] + '#BR1', user_id: null }))).filter(m => !(m.team_id === 'd5' && m.lane === 'Suporte')),
    penta_registrations: [...D.teams.values()].map((t, i) => ({ id: 'r' + i, tournament_id: 'lancamento', user_id: t.captain, team_id: t.id, mode: 'time', amount: 0, status: 'pago', created_at: now() })),
    penta_messages: [{ id: 1, room: 'geral', nick: 'Kami', mascot: { head: 'redonda', ears: 'redondas', eyes: 'feliz', mouth: 'sorriso', skin: MSK[1], bg: MBG[2] }, is_mod: false, body: 'Alguém precisando de suporte para o lançamento?' }, { id: 2, room: 'geral', nick: 'Moderação', mascot: { head: 'quadrada', ears: 'antena', eyes: 'visor', mouth: 'sério', skin: MSK[6], acc: 'headset' }, is_mod: true, body: 'Check-in do lançamento abre 30 minutos antes. Fiquem de olho aqui.' }] };
  const rooms = { m2: { code: 'BR1-DEMO-7X2K', opened_at: now(), started_at: null, present: [] } };
  const DEF = { penta_teams: { points: 0, titles: 0, free_entries: 0, trophies: [] }, penta_profiles: { xp: 0, mascot: {} } };
  const run = q => { let T = DB[q.t] || (DB[q.t] = []), rows;
    if (q.op === 'insert') { rows = [].concat(q.v).map(v => ({ id: uuid(), created_at: now(), ...DEF[q.t], ...v })); T.push(...rows); if (q.t === 'penta_teams') rows.forEach(r => DB.penta_team_invites.push({ team_id: r.id, code: Math.random().toString(36).slice(2, 10).padEnd(8, '0') })); }
    else if (q.op === 'upsert') { const i = T.findIndex(r => r.key === q.v.key); i < 0 ? T.push(q.v) : T[i] = q.v; rows = [q.v]; }
    else { rows = T.filter(r => q.f.every(f => f(r))); if (q.op === 'update') rows.forEach(r => Object.assign(r, q.v)); if (q.op === 'delete') DB[q.t] = T.filter(r => !rows.includes(r)); }
    if (q.ord) rows = [...rows].sort((a, b) => (a[q.ord[0]] > b[q.ord[0]] ? 1 : a[q.ord[0]] < b[q.ord[0]] ? -1 : 0) * (q.ord[1] ? 1 : -1)); if (q.lim) rows = rows.slice(0, q.lim);
    return { data: q.one ? rows[0] || null : rows, error: null }; };
  const from = t => { const q = { t, f: [], op: 'select' }, api = { select: () => api, order: (k, o = {}) => (q.ord = [k, o.ascending !== false], api), limit: n => (q.lim = n, api),
    eq: (k, v) => (q.f.push(r => r[k] === v), api), gt: (k, v) => (q.f.push(r => r[k] > v), api), in: (k, l) => (q.f.push(r => l.includes(r[k])), api), maybeSingle: () => (q.one = 1, api), single: () => (q.one = 1, api),
    insert: v => (q.op = 'insert', q.v = v, api), update: v => (q.op = 'update', q.v = v, api), upsert: v => (q.op = 'upsert', q.v = v, api), delete: () => (q.op = 'delete', api), then: (a, b) => Promise.resolve(run(q)).then(a, b) }; return api; };
  const err = m => ({ data: null, error: { message: m } }), ok = d => ({ data: d ?? null, error: null }), tour = id => DB.penta_tournaments.find(t => t.id === id), team = id => DB.penta_teams.find(t => t.id === id), me = () => DB.penta_profiles.find(p => p.id === uid);
  const advance = m => { const ms = DB.penta_matches.filter(x => x.tournament_id === m.tournament_id), last = Math.max(...ms.map(x => x.round)); if (m.round < last) ms.find(x => x.round === m.round + 1 && x.slot === Math.floor(m.slot / 2))[m.slot % 2 ? 'team_b' : 'team_a'] = m.winner; };
  const R = {
    penta_stats: () => ok(DB.penta_tournaments.map(t => { const rs = DB.penta_registrations.filter(r => r.tournament_id === t.id), pl = f => rs.filter(f).reduce((a, r) => a + (r.mode === 'duo' ? 2 : r.mode === 'solo' ? 1 : 0), 0);
      return { tournament_id: t.id, slots_all: rs.filter(r => r.mode === 'time').length + Math.floor(pl(() => true) / 5), slots_paid: rs.filter(r => r.mode === 'time' && r.status === 'pago').length + Math.floor(pl(r => r.status === 'pago') / 5), collected: rs.filter(r => r.status === 'pago').reduce((a, r) => a + r.amount, 0) }; })),
    penta_teams_in: a => ok(DB.penta_registrations.filter(r => r.tournament_id === a.p_tid && r.mode === 'time' && r.team_id).map(r => ({ team_id: r.team_id, status: r.status }))),
    penta_is_admin: () => ok(!!session), penta_is_mod: () => ok(!!session),
    penta_register: a => { const t = tour(a.p_tid), tm = DB.penta_teams.find(x => x.captain === uid && !x.solo); if (t.phase !== 'inscricoes') return err('As inscrições desta copa estão encerradas'); if (DB.penta_registrations.some(r => r.tournament_id === t.id && r.user_id === uid)) return err('Você já está inscrito nesta copa');
      if (t.kind === 'x1') { const p = DB.penta_profiles.find(x => x.id === uid) || {}; let st = DB.penta_teams.find(x => x.captain === uid && x.solo); if (!st) { st = { id: 'solo-' + uid, name: p.nick || 'Jogador', tag: 'X1', emblem: { shape: 'losango', sym: 'espadas', rim: 'prata' }, captain: uid, solo: true, points: 0, titles: 0, free_entries: 0, trophies: [], created_at: now() }; DB.penta_teams.push(st); }
        const r = { id: 'r' + Math.random().toString(36).slice(2), tournament_id: t.id, user_id: uid, team_id: st.id, mode: 'time', amount: t.price_solo, status: 'pendente', created_at: now() }; DB.penta_registrations.push(r); return ok(r); }
      let amt = a.p_mode === 'time' ? t.price_team : a.p_mode === 'duo' ? t.price_duo * 2 : t.price_solo;
      if (a.p_mode === 'time') { if (!tm) return err('Crie e salve seu time antes de inscrever'); if (DB.penta_team_members.filter(m => m.team_id === tm.id).length < 5) return err('Seu time precisa dos 5 jogadores preenchidos'); if (amt > 0 && tm.free_entries > 0) { tm.free_entries--; amt = 0; } }
      if (a.p_mode === 'duo' && !RID.test(a.p_duo || '')) return err('Informe o Riot ID do seu duo (Nome#TAG)');
      const r = { id: uuid(), tournament_id: t.id, user_id: uid, team_id: a.p_mode === 'time' ? tm.id : null, mode: a.p_mode, amount: amt, status: amt ? 'pendente' : 'pago', created_at: now() }; DB.penta_registrations.push(r); return ok(r); },
    penta_cancel_registration: a => { DB.penta_registrations = DB.penta_registrations.filter(r => r.id !== a.p_id); return ok(); },
    penta_confirm_payment: a => { DB.penta_registrations.find(r => r.id === a.p_id).status = 'pago'; return ok(); },
    penta_admin_regs: () => ok(DB.penta_registrations.map(r => ({ ...r, tournament: tour(r.tournament_id).name, nick: r.user_id === uid ? me()?.nick : team(r.team_id)?.name, riot_id: r.user_id === uid ? me()?.riot_id : '', email: r.user_id === uid ? session?.user.email : '', team: team(r.team_id)?.name })).sort((a, b) => (b.status === 'pendente') - (a.status === 'pendente'))),
    penta_draw: a => { const ids = DB.penta_registrations.filter(r => r.tournament_id === a.p_tid && r.mode === 'time' && r.status === 'pago' && r.team_id).map(r => r.team_id).sort(() => Math.random() - .5), n = ids.length; if (n < 2) return err('Precisa de pelo menos 2 times com pagamento confirmado');
      let size = 2, rounds = 1; while (size < n) { size *= 2; rounds++; } DB.penta_matches = DB.penta_matches.filter(m => m.tournament_id !== a.p_tid);
      for (let r = 1; r <= rounds; r++) for (let s = 0; s < size / 2 ** r; s++) DB.penta_matches.push({ id: uuid(), tournament_id: a.p_tid, round: r, slot: s, team_a: null, team_b: null, score_a: null, score_b: null, best_of: r >= rounds - 1 ? 3 : 1, status: 'aguardando', winner: null });
      const half = size / 2; for (let s = 0; s < half; s++) { const m = DB.penta_matches.find(x => x.tournament_id === a.p_tid && x.round === 1 && x.slot === s); m.team_a = ids[s]; m.team_b = ids[half + s] || null; if (!m.team_b) { m.status = 'finalizada'; m.winner = m.team_a; advance(m); } }
      tour(a.p_tid).phase = 'chave'; return ok(n); },
    penta_set_result: a => { const m = DB.penta_matches.find(x => x.id === a.p_mid); if (a.p_a === a.p_b) return err('Placar inválido (não existe empate)'); const w = a.p_a > a.p_b ? m.team_a : m.team_b, l = w === m.team_a ? m.team_b : m.team_a;
      Object.assign(m, { score_a: a.p_a, score_b: a.p_b, status: 'finalizada', winner: w }); team(w).points += 5; const last = Math.max(...DB.penta_matches.filter(x => x.tournament_id === m.tournament_id).map(x => x.round));
      if (m.round === last) { const t = tour(m.tournament_id), W = team(w); W.points += 100; W.titles++; W.free_entries += t.prize_entries || 0; if (t.trophy) W.trophies = [...W.trophies, t.trophy]; team(l).points += 70; t.phase = 'encerrado'; } else advance(m); return ok(); },
    penta_open_room: a => { if ((a.p_code || '').length < 4) return err('Informe o código do torneio'); rooms[a.p_mid] = { code: a.p_code, opened_at: now(), started_at: null, present: [] }; DB.penta_matches.find(x => x.id === a.p_mid).status = 'ao_vivo'; return ok(); },
    penta_room_checkin: a => { const r = rooms[a.p_mid]; r.present.includes(uid) || r.present.push(uid); return ok(); },
    penta_room_start: a => { rooms[a.p_mid].started_at = now(); return ok(); },
    penta_room_state: a => { const r = rooms[a.p_mid] || { present: [] }; return ok({ access: true, mod: true, code: r.code, opened_at: r.opened_at, started_at: r.started_at, present: r.present.length + 7, mine: r.present.includes(uid), names: [...NM.slice(0, 7), ...(r.present.length ? [me()?.nick || 'Você'] : [])] }); },
    penta_send: a => { DB.penta_messages.push({ id: ++mid, room: a.p_room, nick: me()?.nick || 'Você', mascot: me()?.mascot, is_mod: true, body: a.p_body }); return ok(); },
    penta_invite_info: a => { const iv = DB.penta_team_invites.find(x => x.code === a.p_code), t = iv && team(iv.team_id); return ok(t ? [{ team_id: t.id, name: t.name, tag: t.tag, emblem: t.emblem, taken: DB.penta_team_members.filter(m => m.team_id === t.id).map(m => m.lane) }] : []); },
    penta_join_team: a => { const iv = DB.penta_team_invites.find(x => x.code === a.p_code); if (!iv) return err('Convite inválido'); if (DB.penta_teams.some(t => t.captain === uid)) return err('Você já é capitão de um time'); if (DB.penta_team_members.some(m => m.user_id === uid)) return err('Você já está em um time. Saia dele antes.');
      if (DB.penta_team_members.some(m => m.team_id === iv.team_id && m.lane === a.p_lane)) return err('Essa rota já está ocupada no time'); DB.penta_team_members.push({ team_id: iv.team_id, lane: a.p_lane, riot_id: me().riot_id, user_id: uid }); return ok(); },
    penta_admin_clear_logo: a => { delete team(a.p_team).emblem.img; return ok(); },
    penta_leave_team: () => { DB.penta_team_members = DB.penta_team_members.filter(m => m.user_id !== uid); return ok(); } };
  R.penta_wo = a => { const m = DB.penta_matches.find(x => x.id === a.p_mid), w = Math.ceil(m.best_of / 2); return R.penta_set_result({ p_mid: a.p_mid, p_a: a.p_loser === m.team_a ? 0 : w, p_b: a.p_loser === m.team_b ? 0 : w }); };
  R.penta_tournament_delete = a => { if (DB.penta_registrations.some(r => r.tournament_id === a.p_tid && r.status !== 'cancelado')) return err('Esta copa tem inscritos. Cancele ou devolva as inscrições antes de apagar.'); const i = DB.penta_tournaments.findIndex(t => t.id === a.p_tid); if (i >= 0) DB.penta_tournaments.splice(i, 1); return ok(null); };
  return { from, rpc: async (n, a) => R[n] ? R[n](a || {}) : err('Função indisponível na demonstração'), channel: () => { const c = { on: () => c, subscribe: () => c }; return c; }, removeChannel() {},
    auth: { getSession: async () => ({ data: { session } }), onAuthStateChange() {}, signUp: async c => ({ data: { session: session = { user: { id: uid, email: c.email } } }, error: null }), signInWithPassword: async c => ({ data: { session: session = { user: { id: uid, email: c.email } } }, error: null }), signOut: async () => { session = null; setTimeout(loadUser, 0); }, resetPasswordForEmail: async () => ({ error: null }), updateUser: async () => ({ error: null }) },
    functions: { invoke: async (n, o) => { if (n === 'penta-pay') { const r = DB.penta_registrations.find(x => x.id === o.body.registration_id); if (r) r.status = 'pago'; return { data: { demo: true } }; }
      const ch = ['Ahri', 'Lee Sin', 'Jinx', 'Thresh', 'Garen', 'Lux', 'Vi', 'Leona']; return { data: { riot_id: o.body.riot_id, ranked: { tier: 'GOLD', rank: 'II', lp: 54, wins: 88, losses: 79 }, games: ch.map((c, i) => ({ win: i % 3 !== 1, champion: c, k: 3 + i * 2 % 9, d: 1 + i % 6, a: 4 + i * 3 % 11, queue: i % 4 ? 'Ranqueada Solo' : 'Normal', ts: Date.now() - (i + 1) * 2e7, dur: 1800 })) } }; } } };
}
async function loadPublic() {
  const [a, b, c, d, e] = await Promise.all([sb.from('penta_posts').select('*').order('created_at', { ascending: false }).limit(12)].concat([
    sb.from('penta_tournaments').select('*').order('sort'), sb.rpc('penta_stats'),
    sb.from('penta_teams').select('*').order('points', { ascending: false }).limit(500), sb.from('penta_settings').select('*')])).then(r => [...r.slice(1), r[0]]);
  // A demonstração só liga fora do site publicado (prévia no Claude ou arquivo aberto no computador).
  if (a.error && !S.demo && !/(netlify\.app|github\.io|pages\.dev)$|ligapenta/.test(location.hostname)) { S.demo = true; $('demo').hidden = false; sb = mockSB(); return loadPublic(); }
  if (a.error) { $('grid').innerHTML = '<p class="mut">Não foi possível carregar as copas. Recarregue a página.</p>'; return; }
  { S.posts = e.data || []; S.tours = a.data; S.stats = Object.fromEntries((b.data || []).map(x => [x.tournament_id, x]));
    S.teams = new Map((c.data || []).map(t => [t.id, t])); S.settings = Object.fromEntries((d.data || []).map(x => [x.key, x.value])); }
  if (!S.sel || !S.tours.some(t => t.id === S.sel)) S.sel = (S.tours.find(t => t.featured) || S.tours[0])?.id;
  if (S.settings.contact) $('ctc').textContent = 'Fale com a organização: ' + S.settings.contact + '.';
  drawHero(); drawNext(); drawPosts(); drawVideo(); drawFilters(); drawCups(); drawRank(); drawSel(); await drawBracket();
}
function drawHero() {
  const f = S.tours.find(t => t.featured) || S.tours[0]; if (!f) return;
  $('hKick').textContent = 'Próxima copa · ' + (f.date_label || ''); $('hTitle').textContent = f.name + (isFree(f) ? ' · grátis' : '');
  $('hPrize').textContent = prizeTxt(f);
  const tick = () => { let s = Math.max(0, (new Date(f.starts_at) - new Date()) / 1000); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60);
    $('cd').innerHTML = [[d, 'dias'], [h, 'horas'], [m, 'min']].map(x => `<div><b>${String(x[0]).padStart(2, '0')}</b><span>${x[1]}</span></div>`).join(''); };
  tick(); clearInterval(drawHero.i); drawHero.i = setInterval(tick, 30000);
  const ch = f.twitch_channel; $('live').hidden = !(ch && /^[A-Za-z0-9_]{3,25}$/.test(ch));
  if (!$('live').hidden) $('liveBox').innerHTML = `<iframe src="https://player.twitch.tv/?channel=${ch}&parent=${location.hostname}" allowfullscreen title="Transmissão na Twitch"></iframe>`;
}
const thumb = p => `<div class="thumb" style="background-image:linear-gradient(0deg,#060a18f5 8%,#060a1800 72%),url(${esc(p.cover)})"><span class="ptag">${esc(p.tag)}</span><b>${esc(p.title)}</b></div>`;
function drawPosts() { $('novidades').hidden = !S.posts.length; $('posts').innerHTML = S.posts.map((p, i) => `<button class="post ${i ? '' : 'big'}" data-post="${p.id}">${thumb(p)}<span class="pex">${esc(p.body.slice(0, 120))}${p.body.length > 120 ? '…' : ''}</span></button>`).join(''); }
$('posts').addEventListener('click', e => { const b = e.target.closest('[data-post]'), p = b && S.posts.find(x => String(x.id) === b.dataset.post); if (!p) return;
  modal(p.title, `${p.tag} · ${new Date(p.created_at).toLocaleDateString('pt-BR')}`, `${thumb(p)}<div style="white-space:pre-line">${esc(p.body)}</div><div class="da"><button class="ghost" data-x>Fechar</button><a class="btn" href="#copas" data-x>Ver copas</a></div>`); });
function drawVideo() { const u = S.settings.video_url || '', m = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/), sec = $('video'); sec.hidden = !m && !S.demo; if (sec.hidden) return;
  const play = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#f5b942"/><path d="M40 30v40l32-20z" fill="#1a1200"/></svg>';
  $('videoBox').innerHTML = m && !S.demo ? `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" allowfullscreen title="Vídeo da liga"></iframe>` : m ? `<a class="poster" href="https://www.youtube.com/watch?v=${m[1]}" target="_blank" rel="noopener">${play}<b>Assistir no YouTube</b><span class="note" style="color:#c9d3f2">No site publicado o vídeo toca aqui mesmo.</span></a>` : `<div class="poster">${play}<b>Aqui entra o vídeo que você escolher</b><span class="note" style="color:#c9d3f2">Cole o link do YouTube em Organizar copas.</span></div>`; }
const TRIO = '<div class="trio"><a href="#como"><i>1</i><b>Crie sua conta</b><span>Grátis. Leva um minuto.</span></a><a href="#time"><i>2</i><b>Monte o time</b><span>Escudo, elenco e código de convite.</span></a><a href="#copas"><i>3</i><b>Entre na copa</b><span>Inscrição, chave e sala no dia do jogo.</span></a></div>';
function drawNext() { const el = $('nextBox'); if (!S.user) { el.innerHTML = TRIO; return; }
  const f = S.tours.find(t => t.featured) || S.tours[0], reg = S.myRegs.find(r => r.status === 'pendente'), n = (S.myTeam?.members || []).length, tn = id => S.tours.find(t => t.id === id)?.name || 'copa'; let s;
  if (!S.profile || !S.priv) s = ['Complete seu cadastro', 'Faltam seus dados de jogador para poder se inscrever.', 'Completar cadastro', () => openProfile()];
  else if (reg) s = ['Falta pagar sua inscrição', `${tn(reg.tournament_id)} · ${brl(reg.amount)} · cartão ou Pix`, 'Pagar agora', () => { const b = $('nextB'); b.dataset.mp = reg.id; payMP(b); }];
  else if (!S.myTeam && !S.memberOf) s = ['Monte ou entre em um time', 'Crie o seu ou use o código de convite do capitão.', 'Ir para Meu time', () => go('time')];
  else if (S.myTeam && n < 5) s = [`Seu time tem ${n} de 5 jogadores`, 'Mande o código de convite para completar.', 'Ver código de convite', () => go('time')];
  else if (S.myTeam && f && f.phase === 'inscricoes' && !S.myRegs.some(r => r.tournament_id === f.id)) s = ['Inscreva seu time: ' + f.name, f.date_label || '', 'Inscrever agora', () => openJoin(f)];
  else s = ['Tudo certo por aqui', 'No dia do jogo, a sala da partida aparece na chave.', 'Ver chave', () => go('chave')];
  el.innerHTML = `<div class="nextc"><div><span class="note">Seu próximo passo</span><b>${esc(s[0])}</b><span class="mut">${esc(s[1])}</span></div><button id="nextB">${s[2]}</button></div>`; $('nextB').onclick = s[3]; }
$('hsf').addEventListener('submit', e => { e.preventDefault(); lookup($('hq').value); });
function drawCups() {
  const list = S.tours.filter(t => (!F.div || t.division === F.div) && (!F.fmt || t.format === F.fmt) && (!F.sit || (F.sit === 'a' ? t.phase === 'inscricoes' : F.sit === 'f' ? t.phase === 'encerrado' : !['inscricoes', 'encerrado'].includes(t.phase))));
  $('grid').innerHTML = list.map(t => { const st = S.stats[t.id] || {}, all = st.slots_all || 0, open = t.phase === 'inscricoes', last = open && t.max_teams - all <= 4;
    const mine = S.myRegs.find(r => r.tournament_id === t.id);
    return `<article class="prod"><div class="pimg" style="background-image:linear-gradient(90deg,#060a18f2 15%,#060a1826 80%),url(${esc(t.cover)})"><div><small>Liga Penta</small><b>${esc(t.name)}</b></div>
<span class="pill ${open ? (last ? 'g' : '') : 'x'}">${open ? (last ? 'Últimas vagas' : 'Inscrições abertas') : t.phase === 'encerrado' ? 'Finalizado' : 'Em andamento'}</span></div>
<div class="pb"><div class="meta"><span>Prêmio <b>${esc(prizeTxt(t))}</b></span><span>${esc(t.date_label)}</span></div>
<div class="tags"><span>${all}/${t.max_teams} ${isX1(t) ? 'jogadores' : 'times'}</span><span>${esc(t.format)}</span><span>${isX1(t) ? '1x1' : t.kind === 'aram' ? 'ARAM 5x5' : '5x5'}</span><span>${esc(t.division)}</span></div>
<div class="ins">${isX1(t) ? `Entrada <b>${brl(t.price_solo)}</b> por jogador · prêmio de <b>${brl(x1Prize(t, t.min_teams))}</b> com ${t.min_teams} inscritos e <b>${brl(x1Prize(t, t.max_teams))}</b> com ${t.max_teams}. Só acontece com ${t.min_teams} inscritos; se não fechar, o valor é devolvido.` : isFree(t) ? '<b>Inscrição gratuita</b> · time, duo ou solo' : t.price_team === 5 * t.price_solo ? `Entrada <b>${brl(t.price_solo)}</b> por jogador · time fechado <b>${brl(t.price_team)}</b> · de ${t.min_teams || 4} a ${t.max_teams} times` : `Time <b>${brl(t.price_team)}</b> · duo <b>${brl(t.price_duo)}</b> por pessoa · solo <b>${brl(t.price_solo)}</b>`}</div>
${mine ? `<button class="ghost" data-acc>Inscrito · ${mine.status === 'pago' ? 'pagamento confirmado' : 'aguardando pagamento'}</button>` : `<button data-j="${esc(t.id)}" ${open ? '' : 'disabled'}>${open ? 'Inscrever' : 'Inscrições encerradas'}</button>`}</div></article>`; }).join('') || '<p class="mut">Nenhuma copa com esses filtros.</p>';
}
$('grid').addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) openJoin(S.tours.find(t => t.id === b.dataset.j)); if (e.target.closest('[data-acc]')) openAccount(); });
function drawRank() {
  const all = [...S.teams.values()].filter(t => !t.solo).sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  $('rk').innerHTML = all.length ? `<table class="rk"><thead><tr><th>#</th><th>Time</th><th>Títulos</th><th>Pontos</th></tr></thead><tbody>${all.slice(0, 50).map((t, i) => `<tr class="${i === 7 ? 'cut' : ''}"><td>${i + 1}º</td><td><span class="tm">${emblem(t, 38)}${esc(t.name)}</span></td><td>${t.titles}</td><td class="pts">${t.points}</td></tr>`).join('')}</tbody></table>`
    : '<div class="pan"><b>O ranking começa com o primeiro time.</b><p class="mut" style="margin:6px 0 0">Crie o seu em "Meu time" e apareça aqui.</p></div>';
}

/* ---------- chave ---------- */
const PH = ['inscricoes', 'checkin', 'sorteio', 'chave', 'encerrado'], PHN = ['Inscrições', 'Check-in', 'Sorteio', 'Chave', 'Campeão'];
function drawSel() { $('selT').innerHTML = S.tours.map(t => `<option value="${esc(t.id)}" ${t.id === S.sel ? 'selected' : ''}>${esc(t.name)}</option>`).join(''); }
$('selT').addEventListener('change', e => { S.sel = e.target.value; drawBracket(); });
const teamBtn = (t, extra) => t ? `<button class="tc" data-team="${t.id}">${emblem(t, 42)}<div><b>${esc(t.name)}</b><span>${extra || esc(t.division || '')}</span></div></button>` : '';
async function drawBracket() {
  const t = S.tours.find(x => x.id === S.sel); if (!t) return; const pi = PH.indexOf(t.phase);
  $('steps').innerHTML = PHN.map((n, i) => `<span class="${i < pi ? 'done' : i === pi ? 'now' : ''}">${i < pi ? '✓ ' : ''}${n}</span>`).join('');
  const P = $('pan');
  if (pi < 3) {
    const { data } = await sb.rpc('penta_teams_in', { p_tid: t.id }); const rows = (data || []).filter(r => S.teams.has(r.team_id));
    const txt = ['Inscrições abertas. A chave só aparece depois do sorteio.', 'Check-in: os times confirmam presença antes do sorteio.', 'Inscrições fechadas. O sorteio da chave sai a qualquer momento.'][pi];
    if (isX1(t)) { const reg = rows.length, n = Math.min(t.max_teams, Math.max(reg, t.min_teams)); let size = 2, last = 1; while (size < n) { size *= 2; last++; }
      const half = size / 2, slotOf = i => half === 1 ? 0 : i < half / 2 ? 2 * i : 2 * (i - half / 2) + 1, pl = k => k < reg ? S.teams.get(rows[k].team_id) : null, A = [], B = [];
      for (let i = 0; i < half; i++) { A[slotOf(i)] = { k: i }; B[slotOf(i)] = half + i < n ? { k: half + i } : null; }
      const cell = (o, bye) => !o ? '<div class="tr tbd"><span>Passa direto</span></div>' : pl(o.k) ? `<div class="tr">${emblem(pl(o.k), 26)}<span>${esc(pl(o.k).name)}</span></div>` : `<div class="tr tbd"><span>Vaga ${o.k + 1}${o.k >= t.min_teams ? ' (extra)' : ''}</span></div>`;
      const nm = r => r === last ? 'Final · MD3' : r === last - 1 ? 'Semifinal' : r === last - 2 ? 'Quartas' : r === last - 3 ? 'Oitavas' : 'Primeira fase', tbd = '<div class="tr tbd"><span>Vencedor</span></div>';
      const r2 = s => { const x = B[2 * s] ? tbd : cell(A[2 * s]), y = B[2 * s + 1] ? tbd : cell(A[2 * s + 1]); return x + y; };
      P.innerHTML = `<h3>${reg} de ${t.max_teams} jogadores inscritos</h3><div class="x1bar"><i style="width:${reg / t.max_teams * 100}%"></i><u style="left:${t.min_teams / t.max_teams * 100}%"></u></div>
<p class="mut" style="margin:6px 0 14px">${reg < t.min_teams ? `Faltam <b>${t.min_teams - reg}</b> para o torneio acontecer. Com ${t.min_teams} jogadores, ${size - t.min_teams} passam direto para as oitavas.` : reg < t.max_teams ? `Torneio garantido. Ainda cabem ${t.max_teams - reg}.` : 'Vagas esgotadas.'} Prêmio do campeão: <b>${brl(x1Prize(t, n))}</b>. A chave vai se montando conforme os jogadores entram; as posições são sorteadas quando as inscrições fecham.</p>
<div class="scroll"><div class="br"><div class="rd"><h4>${nm(1)}</h4>${A.map((a, s) => `<div class="mt">${cell(a)}${cell(B[s])}</div>`).join('')}</div>
${last > 1 ? `<div class="rd"><h4>${nm(2)}</h4>${Array.from({ length: half / 2 }, (_, s) => `<div class="mt">${r2(s)}</div>`).join('')}</div>` : ''}
${Array.from({ length: Math.max(0, last - 2) }, (_, i) => `<div class="rd"><h4>${nm(i + 3)}</h4>${Array.from({ length: half / 2 ** (i + 2) }, () => `<div class="mt">${tbd}${tbd}</div>`).join('')}</div>`).join('')}
<div class="rd"><h4>Campeão</h4><div class="champ"><b class="cond" style="font-size:24px">${brl(x1Prize(t, n))}</b><span class="mut">para o campeão</span></div></div></div></div>`;
      return; }
    P.innerHTML = `<h3>${rows.length} ${rows.length === 1 ? 'time inscrito' : 'times inscritos'}</h3><p class="mut" style="margin:0 0 14px">${txt}</p>` +
      (rows.length ? `<div class="teams">${rows.map(r => teamBtn(S.teams.get(r.team_id), r.status === 'pago' ? 'Confirmado' : 'Aguardando pagamento')).join('')}</div>` : `<p class="mut">${isX1(t) ? 'Nenhum jogador ainda. Seja o primeiro a entrar.' : 'Nenhum time ainda. Seja o primeiro a inscrever.'}</p>`);
    return;
  }
  const { data: ms } = await sb.from('penta_matches').select('*').eq('tournament_id', t.id).order('round').order('slot');
  if (!ms || !ms.length) { P.innerHTML = '<p class="mut">A chave ainda não foi sorteada.</p>'; return; }
  const last = Math.max(...ms.map(m => m.round)), nm = r => r === last ? 'Final' : r === last - 1 ? 'Semifinal' : r === last - 2 ? 'Quartas' : r === last - 3 ? 'Oitavas' : 'Rodada ' + r;
  const row = (m, side) => { const id = side ? m.team_b : m.team_a, tm = S.teams.get(id), done = m.status === 'finalizada';
    if (!tm) return `<div class="tr tbd"><span>${done && m.round === 1 ? 'Passa direto' : 'A definir'}</span></div>`;
    return `<button class="tr ${done ? (m.winner === id ? 'win' : 'lose') : ''}" data-team="${tm.id}">${emblem(tm, 26)}<span>${esc(tm.name)}</span><b>${done && m.score_a != null ? (side ? m.score_b : m.score_a) : ''}</b></button>`; };
  const ctl = m => { if (m.status === 'finalizada' || !m.team_a || !m.team_b) return ''; let x = m.status === 'ao_vivo' ? `<button class="res" data-room="${m.id}">Sala aberta · entrar</button>` : '';
    if (S.mod) x += `<button class="res" data-open="${m.id}">${m.status === 'ao_vivo' ? 'Trocar código da sala' : 'Abrir sala da partida'}</button><button class="res" data-res="${m.id}">Lançar resultado</button>`; return x; };
  const fin = ms.find(m => m.round === last), ch = fin && fin.status === 'finalizada' ? S.teams.get(fin.winner) : null;
  P.innerHTML = `<div class="scroll"><div class="br">${Array.from({ length: last }, (_, i) => i + 1).map(r => `<div class="rd"><h4>${nm(r)} · MD${ms.find(m => m.round === r).best_of}</h4>${ms.filter(m => m.round === r).map(m => `<div class="mt">${row(m, 0)}${row(m, 1)}${ctl(m)}</div>`).join('')}</div>`).join('')}
<div class="rd"><h4>Campeão</h4><div class="champ">${ch ? emblem(ch, 96) + `<b class="cond" style="font-size:24px">${esc(ch.name)}</b><span class="mut">${t.prize_text ? 'Ganhou: ' + esc(t.prize_text) : 'Prêmio de ' + brl(prize(t) * (isX1(t) ? 1 : .5))}</span>` : '<span class="mut">Sai na final</span>'}</div></div></div></div>`;
  P.onclick = e => { const f = k => { const b = e.target.closest(`[data-${k}]`); return b && ms.find(m => m.id === b.dataset[k]); }; let m; if (m = f('res')) openResult(m); else if (m = f('open')) openOpenRoom(m); else if (m = f('room')) openRoom(m); };
}
$('pan').addEventListener('click', e => { const b = e.target.closest('[data-team]'); if (b) openTeam(S.teams.get(b.dataset.team)); });
const trophies = t => (t.trophies || []).length ? `<div class="box" style="border-color:var(--gold)"><b>Troféus</b>${t.trophies.map(x => `<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><svg viewBox="0 0 24 24" width="22" height="22" fill="#f5b942" aria-hidden="true"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4 5 5 0 0 1-3 2v3h3v3H8v-3h3v-3a5 5 0 0 1-3-2 4 4 0 0 1-4-4V5h3zm-1 4v1a2 2 0 0 0 1 1.700V7zm12 0h-1v2.700A2 2 0 0 0 18 8z"/></svg>${esc(x)}</div>`).join('')}</div>` : '';
async function openTeam(t) {
  if (!t) return; const { data } = await sb.from('penta_team_members').select('*').eq('team_id', t.id);
  modal(t.name, `${t.tag} · ${t.points} pontos · ${t.titles} título(s)`, `<div style="display:flex;justify-content:center">${emblem(t, 150)}</div>${trophies(t)}
<div style="display:grid;gap:8px">${LANES.map(l => { const m = (data || []).find(x => x.lane === l); return m ? `<button class="tc" data-pl="${esc(m.riot_id)}"><div><b>${esc(m.riot_id)}</b><span>${l} · toque para ver o histórico</span></div></button>` : ''; }).join('')}</div><div class="da">${S.admin && t.emblem && t.emblem.img ? '<button class="ghost sm" id="clrLogo">Remover logo enviada</button>' : ''}<button class="ghost" data-x>Fechar</button></div>`);
  $('dB').onclick = e => { const p = e.target.closest('[data-pl]'); if (p) { dlg.close(); lookup(p.dataset.pl); } };
  if ($('clrLogo')) $('clrLogo').onclick = async () => { const { error } = await sb.rpc('penta_admin_clear_logo', { p_team: t.id }); if (error) return toast(msg(error)); dlg.close(); toast('Logo removida.'); await loadPublic(); };
}
function openResult(m) {
  const a = S.teams.get(m.team_a), b = S.teams.get(m.team_b);
  modal('Lançar resultado', `Melhor de ${m.best_of}`, `<div class="half"><label>${esc(a.name)}<input id="ra" type="number" min="0" max="3" value="0" inputmode="numeric"></label><label>${esc(b.name)}<input id="rb" type="number" min="0" max="3" value="0" inputmode="numeric"></label></div><p class="err" id="rErr"></p><div class="da"><button class="ghost" data-x>Cancelar</button><button id="rOk">Confirmar resultado</button></div>`);
  $('rOk').onclick = async () => { const { error } = await sb.rpc('penta_set_result', { p_mid: m.id, p_a: +$('ra').value, p_b: +$('rb').value }); if (error) return $('rErr').textContent = msg(error); dlg.close(); toast('Resultado lançado. A chave avançou.'); await loadPublic(); };
}

/* ---------- sala da partida e chat ---------- */
function mountChat(room, el) {
  el.innerHTML = '<div class="msgs" id="msgs" aria-live="polite"></div><form class="send" id="sendF"><input id="sendI" maxlength="300" placeholder="Escreva uma mensagem" autocomplete="off" aria-label="Mensagem"><button class="sm">Enviar</button></form>';
  const box = $('msgs'); let lastId = 0;
  const add = r => { if (r.id <= lastId) return; lastId = r.id; const d = document.createElement('div'); d.className = 'msg'; d.innerHTML = mascot(r.mascot, 32) + `<div><b>${esc(r.nick)}${r.is_mod ? ' <span class="st pago">moderador</span>' : ''}</b><div>${esc(r.body)}</div></div>`; box.appendChild(d); box.scrollTop = box.scrollHeight; };
  const pull = async () => { const { data } = await sb.from('penta_messages').select('*').eq('room', room).gt('id', lastId).order('id', { ascending: false }).limit(50); (data || []).reverse().forEach(add); };
  pull(); const ch = sb.channel('chat-' + room).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'penta_messages', filter: 'room=eq.' + room }, p => add(p.new)).subscribe();
  const iv = setInterval(pull, 8000); cleanup.push(() => { sb.removeChannel(ch); clearInterval(iv); });
  $('sendF').onsubmit = async e => { e.preventDefault(); const v = $('sendI').value.trim(); if (!v) return; if (!S.user) return toast('Entre na sua conta para conversar.');
    const { error } = await sb.rpc('penta_send', { p_room: room, p_body: v }); if (error) return toast(msg(error)); $('sendI').value = ''; pull(); };
}
$('chatFab').addEventListener('click', () => { modal('Chat da Liga', 'Jogadores e moderadores', '<div id="chatEl" style="display:grid;gap:8px"></div><div class="da"><button class="ghost" data-x>Fechar</button></div>'); mountChat('geral', $('chatEl')); });
function openOpenRoom(m) {
  const a = S.teams.get(m.team_a), b = S.teams.get(m.team_b);
  modal('Abrir sala da partida', `${a.name} × ${b.name}`, `<p style="margin:0">Crie a partida no LoL em modo torneio e cole aqui o código. Os jogadores recebem o código na hora e têm 5 minutos para entrar.</p><label>Código do torneio<input id="oc" autocomplete="off" placeholder="BR1234-..."></label><p class="err" id="oErr"></p><div class="da"><button class="ghost" data-x>Cancelar</button><button id="oOk">Abrir sala e avisar os times</button></div>`);
  $('oOk').onclick = async () => { const { error } = await sb.rpc('penta_open_room', { p_mid: m.id, p_code: $('oc').value.trim() }); if (error) return $('oErr').textContent = msg(error); await loadPublic(); openRoom({ ...m, status: 'ao_vivo' }); };
}
async function openRoom(m) {
  if (!S.user) return openLogin(() => openRoom(m));
  const a = S.teams.get(m.team_a), b = S.teams.get(m.team_b), get = async () => (await sb.rpc('penta_room_state', { p_mid: m.id })).data || {};
  let st = await get();
  if (!st.access) return modal('Sala da partida', `${a.name} × ${b.name}`, '<p style="margin:0">Só os jogadores destes dois times e os moderadores entram na sala. Se você joga nesta partida, peça o convite do time ao seu capitão.</p><div class="da"><button data-x>Entendi</button></div>');
  modal('Sala da partida', `${a.name} × ${b.name} · melhor de ${m.best_of}`, `<div class="timer" id="rT"></div><div class="code" id="rC"></div>
<div class="da" style="justify-content:center"><button class="ghost sm" id="rCopy">Copiar código</button><span id="rBtn"></span></div>
<span class="note" id="rP" style="text-align:center"></span><div class="da" id="rWo" style="justify-content:center"></div><span class="note" style="text-align:center">No LoL: Jogar › ícone de troféu › Código de torneio › cole o código.</span><div id="chatEl" style="display:grid;gap:8px"></div><div class="da"><button class="ghost" data-x>Sair da sala</button></div>`);
  const paint = () => { $('rC').textContent = st.code || '—'; $('rP').textContent = `${st.present}${st.expected ? ' de ' + st.expected : ''} na sala${st.names && st.names.length ? ': ' + st.names.join(', ') : ''}`;
    $('rBtn').innerHTML = st.started_at ? '' : st.mod ? '<button class="sm" id="rGo">Todos dentro · começar</button>' : st.mine ? '<span class="st pago">você confirmou</span>' : '<button class="sm" id="rIn">Já entrei na sala</button>';
    if ($('rGo')) $('rGo').onclick = async () => { const { error } = await sb.rpc('penta_room_start', { p_mid: m.id }); if (error) return toast(msg(error)); st = await get(); paint(); };
    if ($('rIn')) $('rIn').onclick = async () => { const { error } = await sb.rpc('penta_room_checkin', { p_mid: m.id }); if (error) return toast(msg(error)); st = await get(); paint(); }; };
  const mmss = l => `${Math.floor(l / 60)}:${String(Math.floor(l % 60)).padStart(2, '0')}`; let woArm = null;
  const wo = () => { if (!$('rWo')) return; $('rWo').innerHTML = st.mod ? [a, b].map(x => `<button class="ghost sm" data-wo="${x.id}">${woArm === x.id ? 'Confirmar W.O. de ' + esc(x.name) : 'W.O. por atraso: ' + esc(x.name)}</button>`).join('') : ''; };
  $('rWo').onclick = async e => { const x = e.target.closest('[data-wo]'); if (!x) return; if (woArm !== x.dataset.wo) { woArm = x.dataset.wo; return wo(); }
    const { error } = await sb.rpc('penta_wo', { p_mid: m.id, p_loser: woArm }); if (error) return toast(msg(error)); toast('W.O. aplicado: derrota na partida e menos 10 pontos no ranking.'); dlg.close(); await loadPublic(); route(); };
  wo();
  const tick = () => { if (st.started_at) return $('rT').textContent = 'Partida começou'; if (st.ready_at) { const l = 300 - (Date.now() - new Date(st.ready_at)) / 1000; return $('rT').textContent = l > 0 ? `Todos na sala · ${mmss(l)} para começar` : 'Prazo para começar esgotado'; } const left = 300 - (Date.now() - new Date(st.opened_at)) / 1000;
    $('rT').textContent = left > 0 ? `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')} para entrar` : 'Tempo esgotado'; };
  paint(); tick(); $('rCopy').onclick = async () => { try { await navigator.clipboard.writeText(st.code || ''); toast('Código copiado.'); } catch (e) { toast('Selecione o código e copie.'); } };
  const i1 = setInterval(tick, 1000), i2 = setInterval(async () => { st = await get(); if ($('rC')) paint(); }, 5000);
  mountChat(m.id, $('chatEl')); cleanup.push(() => { clearInterval(i1); clearInterval(i2); });
}

/* ---------- jogadores ---------- */
const TIER = { IRON: 'Ferro', BRONZE: 'Bronze', SILVER: 'Prata', GOLD: 'Ouro', PLATINUM: 'Platina', EMERALD: 'Esmeralda', DIAMOND: 'Diamante', MASTER: 'Mestre', GRANDMASTER: 'Grão-Mestre', CHALLENGER: 'Desafiante' };
const opgg = id => { const [n, t] = id.split('#'); return `https://www.op.gg/lol/summoners/br/${encodeURIComponent(n)}-${encodeURIComponent(t)}`; };
const ago = ts => { const h = (Date.now() - ts) / 36e5; return h < 1 ? 'agora há pouco' : h < 24 ? `há ${Math.floor(h)} h` : `há ${Math.floor(h / 24)} dia(s)`; };
async function lookup(id) {
  id = id.trim(); $('q').value = id; if (location.hash !== '#jogadores') go('jogadores');
  if (!RID.test(id)) { $('jg').innerHTML = '<p class="err">Digite o Riot ID completo, com a tag. Exemplo: Nome#BR1</p>'; return; }
  $('jg').innerHTML = '<p class="mut">Buscando na Riot…</p>';
  const { data, error } = await sb.functions.invoke('penta-riot', { body: { riot_id: id } }); const d = error ? { error: 'falha' } : data;
  const [pn, pt] = id.split('#'), link = `<a class="btn opgg" href="${opgg(id)}" target="_blank" rel="noopener">Abrir no OP.GG</a><a class="btn ghost" href="https://porofessor.gg/pt/live/br/${encodeURIComponent(pn)}-${encodeURIComponent(pt)}" target="_blank" rel="noopener">Partida ao vivo no Porofessor</a>`;
  if (d.error) { const why = { nao_encontrado: 'Não achamos esse Riot ID no servidor BR.', limite: 'Muitas buscas agora. Tente de novo em um minuto.', sem_chave: S.admin ? 'Falta cadastrar a chave da API da Riot (RIOT_API_KEY) nos segredos das funções do Supabase.' : 'O histórico pela Riot ainda não está ligado.', chave_invalida: S.admin ? 'A chave da API da Riot expirou ou é inválida. Gere outra e atualize o segredo RIOT_API_KEY.' : 'O histórico pela Riot está fora do ar no momento.' }[d.error] || 'Não deu para buscar agora.';
    $('jg').innerHTML = `<div class="pc"><b>${esc(id)}</b><span class="mut">${why}</span>${d.error === 'nao_encontrado' ? '' : link}</div>`; return; }
  const r = d.ranked, g = d.games || [], w = g.filter(x => x.win).length;
  $('jg').innerHTML = `<div class="jg"><div class="pc"><h3 style="margin:0">${esc(d.riot_id)}</h3>
<div class="kp"><div><b>${r ? esc(TIER[r.tier] || r.tier) + ' ' + esc(r.rank) : 'Sem elo'}</b><span>${r ? r.lp + ' PdL' : 'ranqueada solo'}</span></div><div><b>${r ? Math.round(r.wins / Math.max(1, r.wins + r.losses) * 100) + '%' : '—'}</b><span>${r ? `${r.wins}V ${r.losses}D` : 'vitórias'}</span></div><div><b>${w}/${g.length}</b><span>últimas partidas</span></div></div>${link}</div>
<div class="hist">${g.length ? g.map(x => `<div class="hm ${x.win ? 'v' : ''}"><i></i><div><b>${esc(x.champion)}</b><span class="note">${esc(x.queue)} · ${ago(x.ts)}</span></div><span>${x.k}/${x.d}/${x.a}</span><span class="r">${x.win ? 'Vitória' : 'Derrota'}</span></div>`).join('') : '<p class="mut">Sem partidas recentes.</p>'}</div></div>`;
}
$('sf').addEventListener('submit', e => { e.preventDefault(); lookup($('q').value); });

/* ---------- conta ---------- */
function drawAuthBtn() { $('sideAcc').innerHTML = S.user ? mascot(S.profile?.mascot, 32) + `<span style="text-align:left;line-height:1.2">${esc(S.profile?.nick || 'Minha conta')}<br><small style="font-weight:500;color:#93a0c4">Minha conta</small></span>` : 'Entrar ou criar conta'; $('btnAuth').innerHTML = S.user ? mascot(S.profile?.mascot, 26) + esc(S.profile?.nick || 'Minha conta') : 'Entrar'; }
[$('btnAuth'), $('sideAcc')].forEach(b => b.addEventListener('click', () => S.user ? openAccount() : openLogin()));
const ELOS = ['Sem elo', 'Ferro', 'Bronze', 'Prata', 'Ouro', 'Platina', 'Esmeralda', 'Diamante', 'Mestre', 'Grão-Mestre', 'Desafiante'], UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const sel = (id, list, v, ph) => `<select id="${id}">${ph ? `<option value="">${ph}</option>` : ''}${list.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
function openLogin(after, mode = 'in') {
  const up = mode === 'up', here = location.origin + location.pathname;
  modal(up ? 'Criar conta na Liga Penta' : 'Entrar na Liga Penta', S.demo ? 'Demonstração: qualquer e-mail e senha servem.' : up ? 'Passo 1 de 2: seu acesso.' : 'Use o e-mail e a senha da sua conta.',
    `<div class="tabs"><button type="button" aria-pressed="${!up}" id="tabIn">Entrar</button><button type="button" aria-pressed="${up}" id="tabUp">Criar conta</button></div>
<form class="form" id="lf"><label>E-mail<input id="lE" type="email" autocomplete="email" required></label>
<label>Senha${up ? ' (mínimo 6 caracteres)' : ''}<input id="lP" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" minlength="6" required></label>
${up ? '<label>Repita a senha<input id="lP2" type="password" autocomplete="new-password" minlength="6" required></label>' : ''}
<p class="err" id="lErr"></p><div class="da">${up ? '' : '<button type="button" class="ghost sm" id="lFg">Esqueci a senha</button>'}<button>${up ? 'Continuar' : 'Entrar'}</button></div></form>`);
  $('tabIn').onclick = () => openLogin(after, 'in'); $('tabUp').onclick = () => openLogin(after, 'up');
  if ($('lFg')) $('lFg').onclick = async () => { const email = $('lE').value.trim(); if (!email) return $('lErr').textContent = 'Digite seu e-mail acima e toque de novo em "Esqueci a senha".';
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: here }); $('lErr').textContent = error ? msg(error) : 'Enviamos um link para criar uma senha nova. Confira seu e-mail.'; };
  $('lf').onsubmit = async e => { e.preventDefault(); const email = $('lE').value.trim(), password = $('lP').value; if (up && password !== $('lP2').value) return $('lErr').textContent = 'As duas senhas não são iguais.';
    $('lErr').textContent = ''; const { data, error } = up ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: here } }) : await sb.auth.signInWithPassword({ email, password });
    if (error) return $('lErr').textContent = msg(error);
    if (!data.session) return $('dB').innerHTML = '<p style="margin:0">Enviamos um link de confirmação para o seu e-mail. Abra o link e depois entre com a sua senha para completar o cadastro.</p><div class="da"><button data-x>Entendi</button></div>';
    await loadUser(); if (!S.profile || !S.priv) return openProfile(after); dlg.close(); after && after(); };
}
function openNewPass() {
  modal('Criar senha nova', 'Escolha a senha nova da sua conta.', '<form class="form" id="npf"><label>Senha nova (mínimo 6 caracteres)<input id="np1" type="password" autocomplete="new-password" minlength="6" required></label><label>Repita a senha<input id="np2" type="password" autocomplete="new-password" minlength="6" required></label><p class="err" id="npErr"></p><div class="da"><button>Salvar senha</button></div></form>');
  $('npf').onsubmit = async e => { e.preventDefault(); if ($('np1').value !== $('np2').value) return $('npErr').textContent = 'As duas senhas não são iguais.'; const { error } = await sb.auth.updateUser({ password: $('np1').value }); if (error) return $('npErr').textContent = msg(error); dlg.close(); toast('Senha nova salva.'); };
}
function openProfile(after) {
  const p = S.profile || {}, v = S.priv || {}, done = S.profile && S.priv;
  modal(done ? 'Seu cadastro' : 'Complete seu cadastro', done ? 'Mantenha seus dados em dia.' : 'Passo 2 de 2: seus dados de jogador.', `<form class="form" id="pf" novalidate>
<h3 style="margin:0">Jogador</h3>
<label>Apelido na liga<input id="pN" maxlength="24" value="${esc(p.nick || '')}"></label>
<label>Riot ID (nome do LoL com a tag)<input id="pR" placeholder="Nome#BR1" autocomplete="off" value="${esc(p.riot_id || '')}"></label>
<div class="half"><label>Rota principal${sel('pL', LANES, p.lane || 'Mid')}</label><label>Rota reserva${sel('pL2', LANES, p.lane2 || 'Suporte')}</label></div>
<label>Elo atual${sel('pEl', ELOS, p.elo, 'Escolha seu elo')}</label>
<h3 style="margin:8px 0 0">Seus dados</h3><span class="note">Só você e a organização veem. Servem para contato no dia do jogo e para pagar prêmios.</span>
<label>Nome completo<input id="pF" maxlength="80" autocomplete="name" value="${esc(v.full_name || '')}"></label>
<div class="half"><label>Data de nascimento<input id="pB" type="date" autocomplete="bday" value="${esc(v.birth_date || '')}"></label><label>WhatsApp com DDD<input id="pW" inputmode="tel" autocomplete="tel" placeholder="51999998888" value="${esc(v.whatsapp || '')}"></label></div>
<div class="two"><label>Cidade<input id="pC" maxlength="60" autocomplete="address-level2" value="${esc(v.city || '')}"></label><label>Estado${sel('pU', UFS, p.uf, 'UF')}</label></div>
<label>Discord (opcional)<input id="pD" maxlength="40" value="${esc(v.discord || '')}"></label>
<label>Chave Pix para receber prêmios (opcional)<input id="pX" maxlength="80" autocomplete="off" value="${esc(v.pix_key || '')}"></label>
<label class="chk"><input type="checkbox" id="pT" ${S.priv ? 'checked' : ''}><span>Li e aceito o <a href="#regras" target="_blank" style="color:var(--gold)">regulamento</a> e a <a href="#privacidade" target="_blank" style="color:var(--gold)">política de privacidade</a>, e tenho 18 anos ou mais</span></label>
<p class="err" id="pErr"></p><div class="da"><button>Salvar cadastro</button></div></form>`);
  $('pf').onsubmit = async e => { e.preventDefault(); const E = m => { $('pErr').textContent = m; }, g = i => $(i).value.trim();
    const pub = { nick: g('pN'), riot_id: g('pR'), lane: g('pL'), lane2: g('pL2'), elo: g('pEl'), uf: g('pU') }, prv = { full_name: g('pF'), birth_date: g('pB'), whatsapp: g('pW').replace(/\D/g, ''), city: g('pC'), discord: g('pD') || null, pix_key: g('pX') || null };
    if (pub.nick.length < 2) return E('Escolha um apelido.'); if (!RID.test(pub.riot_id)) return E('Riot ID no formato Nome#BR1.'); if (pub.lane === pub.lane2) return E('Escolha rotas diferentes para principal e reserva.'); if (!pub.elo) return E('Escolha seu elo atual.');
    if (prv.full_name.length < 5 || !prv.full_name.includes(' ')) return E('Digite seu nome completo.'); if (!prv.birth_date) return E('Informe sua data de nascimento.');
    const bd = new Date(prv.birth_date + 'T00:00'), lim = new Date(); lim.setFullYear(lim.getFullYear() - 18); if (bd > lim) return E('A liga é para maiores de 18 anos.');
    if (!/^\d{10,11}$/.test(prv.whatsapp)) return E('WhatsApp com DDD, só números. Exemplo: 51999998888.'); if (prv.city.length < 2 || !pub.uf) return E('Informe sua cidade e estado.'); if (!$('pT').checked) return E('Marque que aceita o regulamento para continuar.');
    const a = S.profile ? await sb.from('penta_profiles').update(pub).eq('id', S.user.id) : await sb.from('penta_profiles').insert({ id: S.user.id, ...pub }); if (a.error) return E(msg(a.error));
    const b = S.priv ? await sb.from('penta_private').update({ ...prv, updated_at: new Date().toISOString() }).eq('id', S.user.id) : await sb.from('penta_private').insert({ id: S.user.id, ...prv }); if (b.error) return E(msg(b.error));
    await loadUser(); dlg.close(); toast('Cadastro salvo.'); after && after(); };
}
const crc16 = s => { let c = 0xFFFF; for (const ch of s) { c ^= ch.charCodeAt(0) << 8; for (let i = 0; i < 8; i++) c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xFFFF; } return c.toString(16).toUpperCase().padStart(4, '0'); };
const tlv = (id, v) => id + String(v.length).padStart(2, '0') + v;
// Pix "copia e cola" já com o valor da inscrição e um identificador, para a organização achar o pagamento no extrato.
const pixCode = (amount, id) => { const k = (S.settings.pix_key || '').trim(); if (!k) return ''; const p = tlv('00', '01') + tlv('26', tlv('00', 'BR.GOV.BCB.PIX') + tlv('01', k)) + tlv('52', '0000') + tlv('53', '986') + tlv('54', Number(amount).toFixed(2)) + tlv('58', 'BR') + tlv('59', (S.settings.pix_name || 'LIGA PENTA').slice(0, 25)) + tlv('60', (S.settings.pix_city || 'SAO PAULO').slice(0, 15)) + tlv('62', tlv('05', ('PENTA' + String(id).replace(/[^a-zA-Z0-9]/g, '')).slice(0, 25))) + '6304'; return p + crc16(p); };
const pixQr = code => { try { const q = qrcode(0, 'M'); q.addData(code); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ''; } };
const pixBox = (amount, id) => { const code = pixCode(amount, id), qr = code && pixQr(code);
  return `<div class="box pix"><b style="font-size:18px">Pague ${brl(amount)} no Pix</b>${code ? `${qr ? `<div class="qr" role="img" aria-label="QR Code do Pix">${qr}</div><span class="mut">Abra o app do seu banco, escolha Pix e aponte a câmera para o QR Code.</span>` : ''}<button class="sm" data-pixcopy="${esc(code)}">Copiar código Pix (copia e cola)</button><span class="mut">O valor já vai preenchido. A organização confere o Pix e confirma a sua vaga.</span>` : '<span class="mut">A chave Pix da liga ainda não foi cadastrada.</span>'}<button class="ghost sm" data-mp="${id}">Pagar com cartão (Mercado Pago)</button></div>`; };
document.addEventListener('click', async e => { const b = e.target.closest('[data-pixcopy]'); if (!b) return; try { await navigator.clipboard.writeText(b.dataset.pixcopy); toast('Código Pix copiado. Cole no app do seu banco.'); } catch (x) { prompt('Copie o código Pix:', b.dataset.pixcopy); } });
function openAccount() {
  const p = S.profile || {}, lv = Math.floor((p.xp || 0) / 300) + 1;
  modal(p.nick || 'Minha conta', `${p.riot_id || 'Sem Riot ID'}${p.elo ? ' · ' + p.elo : ''} · nível ${lv}`, `<h3 style="margin:0">Minhas inscrições</h3>${S.myRegs.length ? S.myRegs.map(r => { const t = S.tours.find(x => x.id === r.tournament_id); return `<div class="box"><b>${esc(t?.name || r.tournament_id)}</b> · ${cap(r.mode)} · ${money(r.amount)} <span class="st ${r.status}">${r.status}</span>${r.status === 'pendente' ? `<div style="margin-top:8px">${pixBox(r.amount, r.id)}</div><button class="ghost sm" style="margin-top:8px" data-cancel="${r.id}">Cancelar inscrição</button>` : ''}</div>`; }).join('') : '<p class="mut" style="margin:0">Você ainda não se inscreveu em nenhuma copa.</p>'}
<div class="da"><button class="ghost" id="aOut">Sair</button><button class="ghost" id="aEd">Editar cadastro</button><a class="btn ghost" href="#perfil" data-x>Meu mascote</a><button data-x>Fechar</button></div>`);
  $('aOut').onclick = async () => { await sb.auth.signOut(); dlg.close(); }; $('aEd').onclick = () => openProfile();
  $('dB').onclick = async e => { const b = e.target.closest('[data-cancel]'); if (!b) return; const { error } = await sb.rpc('penta_cancel_registration', { p_id: b.dataset.cancel }); if (error) return toast(msg(error)); await loadUser(); await loadPublic(); openAccount(); };
}
async function loadUser() {
  const { data: { session } } = await sb.auth.getSession(); S.user = session?.user || null; S.profile = null; S.priv = null; S.admin = false; S.mod = false; S.myTeam = null; S.myRegs = []; S.memberOf = null;
  if (S.user) {
    const [p, a, r, t] = await Promise.all([sb.from('penta_profiles').select('*').eq('id', S.user.id).maybeSingle(), sb.rpc('penta_is_admin'), sb.from('penta_registrations').select('*').eq('user_id', S.user.id), sb.from('penta_teams').select('*').eq('captain', S.user.id)]); t.data = (t.data || []).find(x => !x.solo) || null;
    S.profile = p.data; S.admin = !!a.data; S.myRegs = r.data || []; S.myTeam = t.data;
    const [mo, me, pv] = await Promise.all([sb.rpc('penta_is_mod'), sb.from('penta_team_members').select('*').eq('user_id', S.user.id).maybeSingle(), sb.from('penta_private').select('*').eq('id', S.user.id).maybeSingle()]); S.mod = !!mo.data; S.memberOf = me.data; S.priv = pv.data;
    if (S.myTeam) { const [ms, iv] = await Promise.all([sb.from('penta_team_members').select('*').eq('team_id', S.myTeam.id), sb.from('penta_team_invites').select('code').eq('team_id', S.myTeam.id).maybeSingle()]); S.myTeam.members = ms.data || []; S.myTeam.code = iv.data?.code; }
  }
  mc = { ...MDEF, ...(S.profile?.mascot || {}) }; drawMascot();
  drawAuthBtn(); fillTeam(); if (S.tours.length) { drawCups(); drawBracket(); } drawAdmin(); drawNext(); if (location.hash === '#minhas') drawMine();
}

/* ---------- inscrição ---------- */
function openJoin(t) {
  if (!S.user) return openLogin(() => openJoin(t)); if (!S.profile || !S.priv) return openProfile(() => openJoin(t));
  let mode = 'time', l1 = S.profile.lane || 'Mid', l2 = 'Suporte';
  if (isX1(t)) { const n = S.stats[t.id]?.slots_all || 0;
    modal(t.name, `${t.date_label} · 1 contra 1`, `<div class="box"><b style="font-size:18px">Entrada: ${brl(t.price_solo)}</b><br>Você joga sozinho, com o Riot ID <b>${esc(S.profile.riot_id)}</b>.<br>Inscritos agora: <b>${n} de ${t.max_teams}</b>.</div>
<div class="box">O campeão leva o prêmio: <b>${brl(x1Prize(t, t.min_teams))}</b> com ${t.min_teams} inscritos, até <b>${brl(x1Prize(t, t.max_teams))}</b> com ${t.max_teams}.<br>O torneio só acontece com ${t.min_teams} inscritos pagos. Se não fechar, devolvemos o seu valor.</div>
<label style="display:flex;gap:10px;align-items:center;font-weight:500"><input type="checkbox" id="j18" style="width:22px;min-height:22px;flex:none">Tenho 18 anos ou mais</label><p class="err" id="jErr"></p><div class="da"><button class="ghost" data-x>Cancelar</button><button id="jOk">Entrar no X1</button></div>`);
    $('jOk').onclick = async () => { if (!$('j18').checked) return $('jErr').textContent = 'A liga é para maiores de 18 anos.'; $('jOk').disabled = true;
      const { data, error } = await sb.rpc('penta_register', { p_tid: t.id, p_mode: 'time' }); if (error) { $('jOk').disabled = false; return $('jErr').textContent = msg(error); }
      $('dB').innerHTML = (data.status === 'pago' ? '<b style="font-size:18px">Inscrição confirmada.</b>' : `<b style="font-size:18px">Inscrição feita. Falta só o pagamento.</b>${pixBox(data.amount, data.id)}`) + '<div class="da"><button data-x>Fechar</button></div>'; await loadUser(); await loadPublic(); };
    return; }
  const body = () => { modal(t.name, `${t.division} · ${t.date_label}`, `<div class="opt">${[['time', 'Time', t.price_team, 'pelos 5'], ['duo', 'Duo', t.price_duo, 'por pessoa'], ['solo', 'Solo', t.price_solo, 'só você']].map(o => `<button aria-pressed="${mode === o[0]}" data-m="${o[0]}"><small>${o[1]}</small><b>${money(o[2])}</b><small>${o[2] ? o[3] : '&nbsp;'}</small></button>`).join('')}</div>
${mode === 'time' ? `<div class="box">${S.myTeam ? `Time: <b>${esc(S.myTeam.name)}</b> (${(S.myTeam.members || []).length}/5 jogadores)${S.myTeam.free_entries > 0 && t.price_team > 0 ? '<br><b style="color:var(--ok)">Seu time tem vaga grátis: esta inscrição sai de graça.</b>' : ''}` : 'Você ainda não salvou um time. Crie em "Meu time" e volte aqui.'}</div>` : `<div class="half"><label>Rota principal<select id="jl1">${LANES.map(l => `<option ${l === l1 ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label>Rota reserva<select id="jl2">${LANES.map(l => `<option ${l === l2 ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>${mode === 'duo' ? '<label>Riot ID do seu duo<input id="jduo" placeholder="Nome#BR1"></label>' : ''}<span class="note">A organização monta os times de solo e duo pelo elo e avisa antes da copa.</span>`}
<label style="display:flex;gap:10px;align-items:center;font-weight:500"><input type="checkbox" id="j18" style="width:22px;min-height:22px;flex:none">Tenho 18 anos ou mais</label><p class="err" id="jErr"></p><div class="da"><button class="ghost" data-x>Cancelar</button><button id="jOk">Confirmar inscrição</button></div>`);
    $('dB').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; body(); } };
    $('jOk').onclick = async () => { if (!$('j18').checked) return $('jErr').textContent = 'A liga é para maiores de 18 anos.'; const args = { p_tid: t.id, p_mode: mode }; if (mode !== 'time') { args.p_lane1 = $('jl1').value; args.p_lane2 = $('jl2').value; } if (mode === 'duo') args.p_duo = $('jduo').value.trim();
      $('jOk').disabled = true; const { data, error } = await sb.rpc('penta_register', args); if (error) { $('jOk').disabled = false; return $('jErr').textContent = msg(error); }
      $('dB').onclick = null; $('dB').innerHTML = (data.status === 'pago' ? '<b style="font-size:18px">Inscrição confirmada. Sua vaga está garantida.</b><span class="mut">Acompanhe a chave e fique de olho no chat no dia do torneio.</span>' : `<b style="font-size:18px">Inscrição feita. Falta só o pagamento.</b>${pixBox(data.amount, data.id)}`) + '<div class="da"><button data-x>Fechar</button></div>'; await loadUser(); await loadPublic(); }; };
  body();
}

/* ---------- meu time ---------- */
let cur = { ...DEF };
function chips(id, list, key, lab, lock, st = cur, redraw = () => { drawChips(); preview(); }) { $(id).innerHTML = list.map(v => { const col = v[0] === '#', dis = lock && lock(v); return `<button type="button" class="${col ? 'sw' : ''}" ${col ? `style="background:${v};${v === '#0b1020' || v === '#0f1730' ? 'box-shadow:inset 0 0 0 1.5px #3a4a85' : ''}" aria-label="Cor ${v}"` : ''} aria-pressed="${st[key] === v}" ${dis ? 'disabled' : ''} data-v="${v}">${col ? '' : lab ? lab(v) : cap(v)}</button>`; }).join('');
  $(id).onclick = e => { const b = e.target.closest('[data-v]'); if (b && !b.disabled) { st[key] = b.dataset.v; redraw(); } }; }
const lvl = () => Math.floor((S.profile?.xp || 0) / 300) + 1;
function drawChips() { chips('cShape', Object.keys(SHAPES), 'shape'); chips('cSym', Object.keys(SYMS), 'sym'); chips('cPat', Object.keys(PATS), 'pat'); chips('cC1', C1, 'c1'); chips('cC2', C2, 'c2'); chips('cRim', Object.keys(RIMS), 'rim');
  chips('cFx', FX.map(f => f[0]), 'fx', k => cap(k) + (lvl() < FX.find(f => f[0] === k)[1] ? ` · nível ${FX.find(f => f[0] === k)[1]}` : ''), k => lvl() < FX.find(f => f[0] === k)[1]); }
const teamDraft = () => ({ name: $('tName').value.trim() || 'Seu time', tag: ($('tTag').value.trim() || 'TAG').toUpperCase().replace(/[^A-Z0-9]/g, ''), emblem: cur });
function preview() { const t = teamDraft(); $('tLogoX').hidden = !cur.img; $('pvEm').innerHTML = emblem(t); $('pvName').textContent = t.name; $('pvMeta').textContent = t.tag + ' · ' + $('tDiv').value; $('pvSizes').innerHTML = emblem(t, 64) + emblem(t, 40) + emblem(t, 24) + '<span class="note">Como aparece na chave e no ranking</span>';
  $('xpBox').hidden = !S.profile; if (S.profile) { $('xpTxt').textContent = `Nível ${lvl()} · ${S.profile.xp % 300} de 300 XP para o próximo`; $('xpBar').style.width = (S.profile.xp % 300) / 3 + '%'; } }
function fillTeam() { const t = S.myTeam; if (t) { $('tName').value = t.name; $('tTag').value = t.tag; if (t.division) $('tDiv').value = t.division; cur = { ...DEF, ...t.emblem }; LANES.forEach((l, i) => $('p' + i).value = (t.members || []).find(m => m.lane === l)?.riot_id || ''); }
  $('tSave').textContent = S.user ? (t ? 'Salvar alterações' : 'Salvar time') : 'Entrar para salvar o time'; drawChips(); preview();
  const link = t && t.code ? location.origin + location.pathname + '#convite-' + t.code : '';
  $('inv').innerHTML = (t ? trophies(t) : '') + (t && t.free_entries > 0 ? `<div class="box" style="margin-bottom:10px;border-color:var(--ok)"><b>Seu time tem ${t.free_entries} vaga(s) grátis</b><br><span class="mut">Vale para a próxima copa paga em que o time se inscrever.</span></div>` : '') + (link ? `<div class="box"><b>Convide seus amigos</b><br><span class="mut">Mande este link. Cada um entra com a própria conta e escolhe a rota.</span><div style="margin:10px 0 4px" class="note">Código do time</div><div class="code" id="invK">${esc(t.code)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="sm" id="invC">Copiar link do convite</button><button type="button" class="ghost sm" id="invCk">Copiar só o código</button></div><span class="note" style="display:block;margin-top:8px">Quem preferir digita o código em Meu time › "Tem um código de convite?".</span></div>` : '');
  const cp = async (v, ok) => { try { await navigator.clipboard.writeText(v); toast(ok); } catch (e) { toast('Não deu para copiar. O código é ' + t.code); } };
  if (link) { $('invC').onclick = () => cp(link, 'Link copiado. Mande para o time.'); $('invCk').onclick = () => cp(t.code, 'Código copiado.'); }
  const mt = S.memberOf && S.teams.get(S.memberOf.team_id);
  $('memberBox').innerHTML = mt && !t ? `<div class="box" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">${emblem(mt, 54)}<span style="flex:1">Você joga de <b>${esc(S.memberOf.lane)}</b> no time <b>${esc(mt.name)}</b>.</span><button type="button" class="ghost sm" id="leaveT">Sair do time</button></div>` : !t ? `<form class="box" id="codeF" style="margin-bottom:16px"><b>Tem um código de convite?</b><div class="bar" style="margin:8px 0 0"><label>Código do time<input id="codeI" maxlength="8" placeholder="8 letras e números" autocomplete="off"></label><button>Entrar no time</button></div>${S.demo ? '<span class="note">Na demonstração, teste com o código demo0005.</span>' : ''}</form>` : '';
  if ($('codeF')) $('codeF').onsubmit = e => { e.preventDefault(); const c = $('codeI').value.trim().toLowerCase(); if (!/^[a-z0-9]{8}$/.test(c)) return toast('O código tem 8 letras e números.'); checkInvite(c); };
  if ($('leaveT')) $('leaveT').onclick = async () => { const { error } = await sb.rpc('penta_leave_team'); if (error) return toast(msg(error)); toast('Você saiu do time.'); await loadUser(); }; }
$('tLogo').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return toast('Use uma imagem PNG, JPG ou WebP.');
  const im = new Image(), u = URL.createObjectURL(f);
  im.onload = () => { const c = document.createElement('canvas'), s = 192, k = Math.min(s / im.width, s / im.height); c.width = c.height = s; c.getContext('2d').drawImage(im, (s - im.width * k) / 2, (s - im.height * k) / 2, im.width * k, im.height * k); URL.revokeObjectURL(u);
    let d = c.toDataURL('image/webp', .85); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/png'); if (d.length > 70000) d = c.toDataURL('image/jpeg', .8);
    if (d.length > 70000 || !IMG_OK.test(d)) return toast('Imagem pesada demais. Tente outra.'); cur.img = d; preview(); toast('Logo carregada. Salve o time para valer.'); };
  im.onerror = () => { URL.revokeObjectURL(u); toast('Não deu para ler essa imagem.'); }; im.src = u; });
$('tLogoX').onclick = () => { delete cur.img; preview(); };
const rnd = l => l[Math.floor(Math.random() * l.length)];
$('tRnd').onclick = () => { cur = { shape: rnd(Object.keys(SHAPES)), sym: rnd(Object.keys(SYMS)), pat: rnd(Object.keys(PATS)), c1: rnd(C1), c2: rnd(C2), rim: rnd(Object.keys(RIMS)), fx: cur.fx }; drawChips(); preview(); };
let mc = { ...MDEF };
function drawMascot() { const rd = () => drawMascot(); [['mHead', 'head'], ['mEars', 'ears'], ['mEyes', 'eyes'], ['mMouth', 'mouth'], ['mAcc', 'acc']].forEach(x => chips(x[0], MOPT[x[1]], x[1], null, null, mc, rd));
  chips('mSkin', MSK, 'skin', null, null, mc, rd); chips('mDet', MDT, 'det', null, null, mc, rd); chips('mBg', MBG, 'bg', null, null, mc, rd); $('mImgX').hidden = !mc.img; $('mPv').innerHTML = mascot(mc); $('mName').textContent = S.profile?.nick || 'Seu mascote'; }
$('mImg').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return toast('Use uma imagem PNG, JPG ou WebP.');
  const im = new Image(), u = URL.createObjectURL(f);
  im.onload = () => { const c = document.createElement('canvas'), s = 192, k = Math.max(s / im.width, s / im.height); c.width = c.height = s; c.getContext('2d').drawImage(im, (s - im.width * k) / 2, (s - im.height * k) / 2, im.width * k, im.height * k); URL.revokeObjectURL(u);
    let d = c.toDataURL('image/webp', .85); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', .85); if (d.length > 70000) d = c.toDataURL('image/jpeg', .7);
    if (d.length > 70000 || !IMG_OK.test(d)) return toast('Imagem pesada demais. Tente outra.'); mc.img = d; drawMascot(); toast('Mascote carregado. Toque em Salvar mascote.'); };
  im.onerror = () => { URL.revokeObjectURL(u); toast('Não deu para ler essa imagem.'); }; im.src = u; });
$('mImgX').onclick = () => { delete mc.img; drawMascot(); };
$('mRnd').onclick = () => { delete mc.img; for (const k in MOPT) mc[k] = rnd(MOPT[k]); mc.skin = rnd(MSK); mc.det = rnd(MDT); mc.bg = rnd(MBG); drawMascot(); };
$('mSave').onclick = async () => { if (!S.user) return openLogin(); if (!S.profile || !S.priv) return openProfile(); const { error } = await sb.from('penta_profiles').update({ mascot: mc }).eq('id', S.user.id); if (error) return toast(msg(error)); await loadUser(); toast('Mascote salvo.'); };
async function checkInvite(code) { const m = typeof code === 'string' ? [0, code] : location.hash.match(/^#convite-([a-z0-9]{8})$/); if (!m) return; const again = () => checkInvite(m[1]); if (!S.user) return openLogin(again); if (!S.profile || !S.priv) return openProfile(again);
  const { data } = await sb.rpc('penta_invite_info', { p_code: m[1] }); const t = data && data[0]; if (!t) return toast('Código de convite não encontrado. Confira com o capitão.');
  const free = LANES.filter(l => !t.taken.includes(l));
  modal('Convite para ' + t.name, 'Entre no time com a sua conta', `<div style="display:flex;justify-content:center">${emblem(t, 130)}</div>${free.length ? `<label>Sua rota no time<select id="ivL">${free.map(l => `<option>${l}</option>`).join('')}</select></label><p class="err" id="ivErr"></p><div class="da"><button class="ghost" data-x>Agora não</button><button id="ivOk">Entrar no time</button></div>` : '<p style="margin:0">Este time já está com as 5 rotas preenchidas.</p><div class="da"><button data-x>Fechar</button></div>'}`);
  if ($('ivOk')) $('ivOk').onclick = async () => { const { error } = await sb.rpc('penta_join_team', { p_code: m[1], p_lane: $('ivL').value }); if (error) return $('ivErr').textContent = msg(error); history.replaceState(null, '', '#time'); route(); dlg.close(); toast('Você entrou no time ' + t.name + '.'); await loadPublic(); await loadUser(); }; }
['tName', 'tTag', 'tDiv'].forEach(i => $(i).addEventListener('input', preview));
$('tf').addEventListener('submit', async e => { e.preventDefault(); const M = $('tMsg'); M.textContent = '';
  if (!S.user) return openLogin(); if (!S.profile || !S.priv) return openProfile();
  const d = teamDraft(), row = { name: $('tName').value.trim(), tag: d.tag, emblem: cur, division: $('tDiv').value };
  if (row.name.length < 2) return M.textContent = 'Dê um nome ao time.'; if (!/^[A-Z0-9]{2,4}$/.test(row.tag)) return M.textContent = 'A TAG tem de 2 a 4 letras ou números.';
  const pls = LANES.map((l, i) => ({ lane: l, riot_id: $('p' + i).value.trim() })).filter(p => p.riot_id); const bad = pls.find(p => !RID.test(p.riot_id)); if (bad) return M.textContent = `Riot ID do ${bad.lane} precisa ser no formato Nome#BR1.`;
  $('tSave').disabled = true;
  const q = S.myTeam ? await sb.from('penta_teams').update(row).eq('id', S.myTeam.id).select().single() : await sb.from('penta_teams').insert({ ...row, captain: S.user.id }).select().single();
  if (q.error) { $('tSave').disabled = false; return M.textContent = msg(q.error); }
  const old = S.myTeam?.members || [], same = (x, y) => x.lane === y.lane && x.riot_id === y.riot_id;
  const del = old.filter(o => !pls.some(p => same(p, o))).map(o => o.lane), ins = pls.filter(p => !old.some(o => same(p, o)));
  if (del.length) await sb.from('penta_team_members').delete().eq('team_id', q.data.id).in('lane', del);
  if (ins.length) { const m = await sb.from('penta_team_members').insert(ins.map(p => ({ ...p, team_id: q.data.id }))); if (m.error) { $('tSave').disabled = false; return M.textContent = msg(m.error); } }
  $('tSave').disabled = false; await loadUser(); await loadPublic(); toast(pls.length < 5 ? 'Time salvo. Mande o link de convite para completar os 5.' : 'Time salvo. Já pode inscrever nas copas.'); });

/* ---------- admin ---------- */
async function drawAdmin() {
  $('admin').hidden = !S.admin; $('navAdm').hidden = !S.admin; if (!S.admin) return;
  const { data: mods } = await sb.from('penta_mod_emails').select('email');
  const { data: profs } = await sb.from('penta_profiles').select('id,nick,riot_id,lane,elo,uf,created_at').order('created_at', { ascending: false }).limit(300);
  const { data: prvs } = await sb.from('penta_private').select('id,full_name,whatsapp,city'); const PV = Object.fromEntries((prvs || []).map(x => [x.id, x]));
  const { data: regs } = await sb.rpc('penta_admin_regs'); const pend = (regs || []).filter(r => r.status === 'pendente');
  const liveT = S.tours.filter(t => t.phase === 'chave').map(t => t.id); let lm = [];
  if (liveT.length) { const { data } = await sb.from('penta_matches').select('*').in('tournament_id', liveT); lm = (data || []).filter(m => m.team_a && m.team_b && m.status !== 'finalizada' && S.teams.has(m.team_a) && S.teams.has(m.team_b)).sort((x, y) => x.round - y.round || x.slot - y.slot); }
  const COVERS = [['img/capa-c1.jpg', 'Arena azul'], ['img/capa-c2.jpg', 'Arena dourada'], ['img/capa-c3.jpg', 'Arena verde'], ['img/capa-c4.jpg', 'Arena roxa'], ['img/capa-xmas.jpg', 'Natal'], ['img/arena.jpg', 'Palco']];
  $('adm').innerHTML = `<div><h3>Dia de jogo</h3>${lm.length ? lm.map(m => `<div class="row"><b>${esc(S.teams.get(m.team_a).name)} × ${esc(S.teams.get(m.team_b).name)}</b><span>${esc(S.tours.find(t => t.id === m.tournament_id)?.name || '')} · rodada ${m.round} · MD${m.best_of}${m.status === 'ao_vivo' ? ' · sala aberta' : ''}</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="sm" data-gopen="${m.id}">${m.status === 'ao_vivo' ? 'Trocar código' : 'Abrir sala e dar o código'}</button>${m.status === 'ao_vivo' ? `<button class="ghost sm" data-groom="${m.id}">Entrar na sala</button>` : ''}<button class="ghost sm" data-gres="${m.id}">Lançar resultado</button></span></div>`).join('') : '<p class="mut" style="margin:0">Nenhuma partida esperando agora. Elas aparecem aqui depois do sorteio da chave.</p>'}
<p class="note">Crie a partida no LoL em modo torneio, cole o código aqui e os dois lados recebem na hora. Depois de todos confirmarem, eles têm 5 minutos para começar.</p></div>
<div><h3>Criar copa</h3><div class="form"><div class="half"><label>Nome<input id="nName" maxlength="40" placeholder="Copa Madrugadão"></label><label>Tipo<select id="nKind"><option value="5v5">5x5 no Summoner's Rift</option><option value="aram">ARAM 5x5</option><option value="x1">X1 (um contra um)</option></select></label></div>
<div class="half"><label>Dia e hora<input id="nWhen" type="datetime-local"></label><label>Entrada por jogador (R$, 0 = grátis)<input id="nPrice" type="number" min="0" step="1" value="20"></label></div>
<div class="half"><label>Vagas (times ou jogadores)<input id="nMax" type="number" min="2" max="64" value="18"></label><label>Mínimo para acontecer<input id="nMin" type="number" min="4" max="64" value="4"></label></div>
<div class="half"><label>Capa<select id="nCover">${COVERS.map(c => `<option value="${c[0]}">${c[1]}</option>`).join('')}</select></label><label>Quem pode jogar<input id="nDiv" maxlength="30" value="Todos os elos"></label></div>
<label style="display:flex;gap:10px;align-items:center;font-weight:500"><input type="checkbox" id="nQuick" checked style="width:22px;min-height:22px;flex:none">Torneio rápido: todas as partidas em jogo único</label>
<p class="err" id="nErr"></p><button id="nSave">Criar copa e abrir inscrições</button></div></div>
<div><h3>Chave Pix que aparece para quem se inscreve</h3><div class="bar"><label>Chave Pix<input id="aPix" value="${esc(S.settings.pix_key || '')}" placeholder="E-mail, telefone, CNPJ ou chave aleatória"></label><button id="aPixS">Salvar</button></div></div>
<div><h3>Conexões</h3><div class="row"><b>Riot Games (elo e histórico)</b><span id="cxR" class="st">verificando</span></div><div class="row"><b>Mercado Pago (cartão e Pix)</b><span id="cxM" class="st">verificando</span></div><div class="row"><b>OP.GG e Porofessor</b><span class="st pago">ligados por link</span></div><p class="note" id="cxN"></p></div>
<div><h3>Contato da organização</h3><p class="note" style="margin:0 0 8px">Aparece na política de privacidade, para quem quiser corrigir ou excluir dados.</p><div class="bar"><label>E-mail ou WhatsApp de contato<input id="aCt" maxlength="80" value="${esc(S.settings.contact || '')}"></label><button id="aCtS">Salvar</button></div></div>
<div><h3>Vídeo da página inicial</h3><div class="bar"><label>Link do YouTube<input id="aVid" value="${esc(S.settings.video_url || '')}" placeholder="https://www.youtube.com/watch?v=..."></label><button id="aVidS">Salvar</button></div></div>
<div><h3>Novidades (${S.posts.length})</h3>${S.posts.map(p => `<div class="row"><b>${esc(p.title)}</b><span class="note">${esc(p.tag)}</span><button class="ghost sm" data-postx="${p.id}">Apagar</button></div>`).join('')}
<div class="form" style="margin-top:10px"><div class="two"><label>Título<input id="aPT" maxlength="80"></label><label>Etiqueta<input id="aPG" maxlength="20" value="Novidade"></label></div><label>Imagem de capa<select id="aPC">${[['img/capa-xmas.jpg', 'Troféu dourado'], ['img/capa-c3.jpg', 'Troféu roxo'], ['img/capa-c2.jpg', 'Arena'], ['img/capa-c1.jpg', 'Bandeiras roxas'], ['img/capa-c4.jpg', 'Bandeira dourada']].map(c => `<option value="${c[0]}">${c[1]}</option>`).join('')}</select></label><label>Texto<textarea id="aPB" maxlength="3000"></textarea></label><button id="aPS" type="button">Publicar novidade</button></div></div>
<div><h3>Pagamentos aguardando (${pend.length})</h3>${pend.length ? pend.map(r => `<div class="row"><b>${esc(r.nick || r.email)} · ${esc(r.tournament)}</b><span>${cap(r.mode)}${r.team ? ' · ' + esc(r.team) : ''} · ${brl(r.amount)}</span><span class="note">${esc(r.riot_id || '')} · ${esc(r.email || '')}</span><button class="sm" data-pay="${r.id}">Confirmar pagamento</button></div>`).join('') : '<p class="mut">Nenhum pagamento pendente.</p>'}</div>
<div><h3>Jogadores cadastrados (${(profs || []).length}) · times (${S.teams.size})</h3>${(profs || []).map(p => `<div class="row"><b>${esc(p.nick)}${PV[p.id] ? ' · ' + esc(PV[p.id].full_name) : ''}</b><span>${esc(p.riot_id || 'sem Riot ID')} · ${esc(p.elo || 'sem elo')} · ${esc(p.lane || '')}</span><span class="note">${PV[p.id] ? 'WhatsApp ' + esc(PV[p.id].whatsapp) + ' · ' + esc(PV[p.id].city) + '/' + esc(p.uf || '') + ' · ' : 'cadastro incompleto · '}${new Date(p.created_at).toLocaleDateString('pt-BR')}</span></div>`).join('') || '<p class="mut">Ninguém se cadastrou ainda.</p>'}</div>
<div><h3>Moderadores</h3><p class="note" style="margin:0 0 8px">Moderador abre a sala da partida, fala no chat como moderador e lança resultado. Use o e-mail da conta dele na liga.</p>${(mods || []).map(x => `<div class="row"><b>${esc(x.email)}</b><button class="ghost sm" data-modx="${esc(x.email)}">Remover</button></div>`).join('')}<div class="bar" style="margin-top:8px"><label>E-mail do moderador<input id="aMod" type="email" placeholder="email@exemplo.com"></label><button id="aModS">Adicionar</button></div></div>
<div><h3>Fase de cada copa</h3><div class="row"><b>X1 de Sábado</b><span>Cria os próximos sábados que faltarem (sempre 2 abertos).</span><button class="sm" id="x1New">Criar próximos X1</button></div>${S.tours.map(t => `<div class="row"><b>${esc(t.name)}</b><select data-ph="${esc(t.id)}" aria-label="Fase de ${esc(t.name)}">${PH.map((p, i) => `<option value="${p}" ${t.phase === p ? 'selected' : ''}>${PHN[i]}</option>`).join('')}</select><button class="sm" data-draw="${esc(t.id)}">Sortear chave</button><button class="ghost sm" data-del="${esc(t.id)}">Apagar</button></div>`).join('')}<p class="note">O sorteio usa os times com pagamento confirmado e já muda a copa para a fase "Chave". Os resultados você lança na própria chave.</p></div>
<div><h3>Todas as inscrições (${(regs || []).length})</h3>${(regs || []).filter(r => r.status !== 'pendente').map(r => `<div class="row"><b>${esc(r.nick || r.email)} · ${esc(r.tournament)}</b><span>${cap(r.mode)} · ${brl(r.amount)}</span><span class="st ${r.status}">${r.status}</span></div>`).join('') || '<p class="mut">Nenhuma inscrição confirmada ainda.</p>'}</div>`;
  $('aPixS').onclick = async () => { const { error } = await sb.from('penta_settings').upsert({ key: 'pix_key', value: $('aPix').value.trim() }); if (error) return toast(msg(error)); S.settings.pix_key = $('aPix').value.trim(); toast('Chave Pix salva.'); };
  (async () => { const set = (id, ok, t) => { const e = $(id); if (e) { e.textContent = t; e.className = 'st ' + (ok ? 'pago' : 'pendente'); } };
    if (S.demo) { set('cxR', 1, 'simulada na demonstração'); set('cxM', 1, 'simulado na demonstração'); return; }
    const [r, m] = await Promise.all([sb.functions.invoke('penta-riot', { body: { riot_id: 'Teste#BR1' } }), sb.functions.invoke('penta-pay', { body: { registration_id: '00000000-0000-0000-0000-000000000000' } })]);
    const re = r.data?.error, me = m.data?.error; set('cxR', !['sem_chave', 'chave_invalida', 'falha'].includes(re) && !r.error, re === 'sem_chave' ? 'falta a chave' : re === 'chave_invalida' ? 'chave vencida ou inválida' : r.error || re === 'falha' ? 'sem resposta' : 'ligada');
    set('cxM', me === 'inscricao_invalida', me === 'sem_token' ? 'falta o token' : me === 'inscricao_invalida' ? 'ligado' : 'sem resposta');
    if ($('cxN')) $('cxN').textContent = (re === 'sem_chave' || re === 'chave_invalida' ? 'Riot: gere a chave em developer.riotgames.com e salve no Supabase, em Edge Functions > Secrets, com o nome RIOT_API_KEY. ' : '') + (me === 'sem_token' ? 'Mercado Pago: copie o Access Token de produção em mercadopago.com.br/developers e salve no mesmo lugar, com o nome MP_ACCESS_TOKEN.' : ''); })();
  $('aCtS').onclick = async () => { const v = $('aCt').value.trim(); const { error } = await sb.from('penta_settings').upsert({ key: 'contact', value: v }); if (error) return toast(msg(error)); S.settings.contact = v; toast('Contato salvo.'); };
  $('aVidS').onclick = async () => { const v = $('aVid').value.trim(); const { error } = await sb.from('penta_settings').upsert({ key: 'video_url', value: v }); if (error) return toast(msg(error)); S.settings.video_url = v; drawVideo(); toast('Vídeo salvo.'); };
  $('aPS').onclick = async () => { const row = { title: $('aPT').value.trim(), tag: $('aPG').value.trim() || 'Novidade', cover: $('aPC').value, body: $('aPB').value.trim() }; if (row.title.length < 3 || row.body.length < 3) return toast('Preencha o título e o texto.');
    const { error } = await sb.from('penta_posts').insert(row); if (error) return toast(msg(error)); toast('Novidade publicada.'); await loadPublic(); drawAdmin(); };
  $('aModS').onclick = async () => { const em = $('aMod').value.trim().toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(em)) return toast('Digite um e-mail válido.'); const { error } = await sb.from('penta_mod_emails').insert({ email: em }); if (error) return toast(msg(error)); toast('Moderador adicionado.'); drawAdmin(); };
  $('nSave').onclick = async () => { const E = m => $('nErr').textContent = m, name = $('nName').value.trim(), kind = $('nKind').value, d = new Date($('nWhen').value), p = Math.round(+$('nPrice').value), max = Math.round(+$('nMax').value), min = Math.round(+$('nMin').value), quick = $('nQuick').checked;
    if (name.length < 3) return E('Dê um nome para a copa.'); if (isNaN(d)) return E('Escolha o dia e a hora.'); if (d < new Date()) return E('Essa data já passou.'); if (!(p >= 0) || !(max >= 2) || !(min >= 2) || min > max) return E('Confira entrada, vagas e mínimo.'); if (kind === 'x1' ? min < 20 : min < 4) return E('A Riot exige pelo menos 20 participantes por torneio: mínimo de 20 jogadores no X1 ou 4 times no 5x5 e no ARAM.');
    const z = n => String(n).padStart(2, '0'), day = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, slug = name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
    const row = { id: `${slug}-${day}`, name, division: $('nDiv').value.trim() || 'Todos os elos', date_label: `${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][d.getDay()]} ${z(d.getDate())}/${z(d.getMonth() + 1)} · ${d.getHours()}h${d.getMinutes() ? z(d.getMinutes()) : ''}`, starts_at: d.toISOString(), format: kind === 'x1' ? 'X1 mata-mata' : kind === 'aram' ? 'ARAM mata-mata' : quick ? 'Mata-mata rápido' : 'Playoffs', cover: $('nCover').value,
      price_team: kind === 'x1' ? p : p * 5, price_duo: kind === 'x1' ? 0 : p, price_solo: p, max_teams: max, guaranteed: 0, phase: 'inscricoes', featured: false, sort: 1, kind, min_teams: min, house_pct: 30, quick };
    $('nSave').disabled = true; const { error } = await sb.from('penta_tournaments').insert(row); $('nSave').disabled = false; if (error) return E(/duplicate|unique/i.test(error.message || '') ? 'Já existe uma copa com esse nome nesse dia.' : msg(error)); toast('Copa criada. Inscrições abertas.'); await loadPublic(); drawAdmin(); };
  let delArm = null;
  $('adm').addEventListener('click', async e => { const g = k => { const b = e.target.closest(`[data-${k}]`); return b && lm.find(m => m.id === b.dataset[k]); }; let m;
    if (m = g('gopen')) return openOpenRoom(m); if (m = g('groom')) return openRoom(m); if (m = g('gres')) return openResult(m);
    const x = e.target.closest('[data-del]'); if (!x) return; if (delArm !== x.dataset.del) { delArm = x.dataset.del; x.textContent = 'Confirmar: apagar'; return; }
    const { error } = await sb.rpc('penta_tournament_delete', { p_tid: delArm }); delArm = null; if (error) { toast(msg(error)); return drawAdmin(); } toast('Copa apagada.'); await loadPublic(); drawAdmin(); }, { signal: (drawAdmin.ac?.abort(), drawAdmin.ac = new AbortController()).signal });
  $('x1New').onclick = async () => { const { data, error } = await sb.rpc('penta_x1_ensure'); if (error) return toast(msg(error)); toast(data ? `${data} X1 criado(s).` : 'Já existem 2 X1 abertos.'); await loadPublic(); drawAdmin(); };
  $('adm').onclick = async e => { const p = e.target.closest('[data-pay]'), d = e.target.closest('[data-draw]'), x = e.target.closest('[data-modx]'), px = e.target.closest('[data-postx]');
    if (px) { const { error } = await sb.from('penta_posts').delete().eq('id', S.posts.find(q => String(q.id) === px.dataset.postx).id); if (error) return toast(msg(error)); toast('Novidade apagada.'); await loadPublic(); drawAdmin(); }
    if (x) { const { error } = await sb.from('penta_mod_emails').delete().eq('email', x.dataset.modx); if (error) return toast(msg(error)); toast('Moderador removido.'); drawAdmin(); }
    if (p) { const { error } = await sb.rpc('penta_confirm_payment', { p_id: p.dataset.pay }); if (error) return toast(msg(error)); toast('Pagamento confirmado.'); await loadPublic(); drawAdmin(); }
    if (d) { const { data, error } = await sb.rpc('penta_draw', { p_tid: d.dataset.draw }); if (error) return toast(msg(error)); toast(`Chave sorteada com ${data} inscritos.`); S.sel = d.dataset.draw; await loadPublic(); drawAdmin(); go('chave'); } };
  $('adm').onchange = async e => { const s = e.target.closest('[data-ph]'); if (!s) return; const { error } = await sb.from('penta_tournaments').update({ phase: s.value }).eq('id', s.dataset.ph); if (error) return toast(msg(error)); toast('Fase atualizada.'); await loadPublic(); };
}

/* ---------- abertura ---------- */
const STEPS = [['Crie sua conta', 'Cadastro rápido, com o seu Riot ID.'], ['Monte o time', 'Escudo próprio e código de convite para os amigos.'], ['Entre na copa', 'Escolha a copa do seu elo e garanta a vaga.'], ['Dia de jogo', 'Sala aberta, código do torneio e 5 minutos para entrar.'], ['Leve o prêmio', 'Dinheiro, troféu no perfil do time e pontos no ranking.']];
let inI = 0, inT = null, inS = 0;
function inDraw() { $('inStep').innerHTML = `<i>${inI + 1}</i><b>${STEPS[inI][0]}</b><span>${STEPS[inI][1]}</span>`; $('inDots').innerHTML = STEPS.map((_, k) => `<button aria-label="Passo ${k + 1}" aria-current="${k === inI}" data-k="${k}"></button>`).join(''); }
function inTick() { inS += 100; $('inBar').style.width = Math.min(100, inS / 40) + '%'; if (inS >= 4000) { inS = 0; inI = (inI + 1) % STEPS.length; inDraw(); } }
let inMuted = true;
function openIntro() { const u = S.settings.video_url || '', m = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/), bg = $('inBg'), live = m && !S.demo;
  // No site publicado o vídeo roda no fundo, sem som (os navegadores só liberam som depois de um toque); o botão liga o som sem reiniciar.
  bg.className = live ? '' : 'still'; bg.innerHTML = live ? `<iframe id="inFr" src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&mute=1&controls=0&loop=1&playlist=${m[1]}&playsinline=1&rel=0&enablejsapi=1" allow="autoplay; encrypted-media" title="Vídeo de abertura" tabindex="-1"></iframe>` : '';
  inMuted = true; $('inSound').hidden = !live; $('inSound').textContent = 'Ligar o som';
  $('inNote').textContent = S.demo ? 'Nesta demonstração o vídeo não toca. No site publicado ele roda aqui no fundo, com botão de som.' : '';
  inI = 0; inS = 0; inDraw(); $('intro').hidden = false; document.body.style.overflow = 'hidden'; clearInterval(inT); if (!reduce) inT = setInterval(inTick, 100); $('inGo').focus(); }
$('inSound').onclick = () => { const f = $('inFr'); if (!f) return; const cmd = (fn, args = []) => f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args }), '*');
  inMuted = !inMuted; if (inMuted) cmd('mute'); else { cmd('unMute'); cmd('setVolume', [100]); cmd('playVideo'); } $('inSound').textContent = inMuted ? 'Ligar o som' : 'Desligar o som'; };
function closeIntro() { $('intro').hidden = true; $('inBg').innerHTML = ''; $('inBg').className = ''; document.body.style.overflow = ''; clearInterval(inT); try { localStorage.setItem('penta-intro', '1'); } catch (e) {} }
$('inSkip').onclick = $('inGo').onclick = closeIntro; $('inOpen').onclick = openIntro;
$('inDots').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { inI = +b.dataset.k; inS = 0; inDraw(); } };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('intro').hidden) closeIntro(); });
const firstVisit = () => { try { return !localStorage.getItem('penta-intro'); } catch (e) { return false; } };

/* ---------- início ---------- */
drawChips(); preview(); drawMascot(); route();
sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') setTimeout(openNewPass, 0); if (ev === 'SIGNED_OUT' || ev === 'SIGNED_IN' || ev === 'TOKEN_REFRESHED' && !S.user) setTimeout(loadUser, 0); });
(async () => { await loadPublic(); if (firstVisit() && !/^#(convite|regras|privacidade)/.test(location.hash) && !/status=approved/.test(location.search)) openIntro(); await loadUser(); if (/status=approved/.test(location.search)) toast('Pagamento recebido. A confirmação aparece em instantes.'); checkInvite(); })();
addEventListener('hashchange', checkInvite);
