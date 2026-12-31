{
const $ = id => document.getElementById(id), D = BlurText.DEFAULTS, KEY = 'text-blur-v1', clone = o => structuredClone(o);
const get = (o, k) => k.split('.').reduce((a, b) => a[b], o), put = (o, k, v) => { const p = k.split('.'), l = p.pop(); get(o, p.join('.'))[l] = v; };
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const k in a) k in e && k !== 'list' ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...c); return e; };
let cfg = clone(D), loop = true;
// 블러 스윕 스튜디오의 설정 파일도 읽습니다: 글자, 배경, 블러와 줄 시간만 가져옵니다
const upgrade = o => {
  if (o.canvas) return clone(BlurText.merge(D, o));
  const m = o.motion || {}, n = clone(BlurText.merge(D, { bg: o.bg, text: o.text, blur: o.blur && 'area' in o.blur ? o.blur : {} }));
  for (const k of ['line', 'gap', 'speed', 'ease']) if (k in m) n.motion[k] = m[k]; return n;
};
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { cfg = upgrade(s.cfg); loop = s.loop !== false; } } catch {}

/* ---------- 패널 구성 ---------- */
const R = (k, label, min, max, step, unit) => ({ t: 'range', k, label, min, max, step, unit }), C = (k, label, show) => ({ t: 'color', k, label, show }), S = (k, label, o, show) => ({ t: 'seg', k, label, o, show }), K = (k, label) => ({ t: 'check', k, label });
const live = c => c.text.font !== 'lettering';
const SHAPE = ['amount', 'area', 'feather', 'trail', 'glow', 'color'], PRESET = { '기본': {}, '또렷하게': { amount: 4, area: 15, trail: 60 }, '짙은 안개': { amount: 18, area: 34, trail: 180 } };
// [글자, 시작, 중심, 번짐, 배경]
const COLORS = { '그린': ['#000000', '#1c3a12', '#55993f', '#7cf0e2', '#ffffff'], '민트': ['#0b1f1a', '#06592c', '#089c4e', '#3fe6a6', '#ffffff'], '블루': ['#0a0f1f', '#10286b', '#2f6bff', '#8fe3ff', '#ffffff'], '코랄': ['#1d0d0a', '#7a1f14', '#ff5a3c', '#ffc48a', '#ffffff'], '다크 그린': ['#ffffff', '#a8f0c0', '#2bd673', '#0c8a6a', '#07110c'], '다크 블루': ['#ffffff', '#a9c8ff', '#4b8bff', '#1fb6d6', '#060a16'] };
const SIZES = { '1920x1080': '가로 16:9', '1080x1080': '정사각형 1:1', '1080x1350': '세로 4:5', '1080x1920': '세로 9:16', '1920x640': '배너 3:1' };
const sizeKey = c => { const k = c.canvas.w + 'x' + c.canvas.h; return SIZES[k] && !c.canvas.custom ? k : 'custom'; };
const SECTIONS = [
  ['텍스트', true, [
    { t: 'area', k: 'text.content', label: '내용' },
    { t: 'select', k: 'text.font', label: '서체', o: [['lettering', '원본 레터링 (Acumin)'], ['custom', '내 컴퓨터의 글꼴'], ['google', 'Google Fonts'], ['file', '글꼴 파일'], ['Pretendard Variable', 'Pretendard'], ['Noto Sans KR', 'Noto Sans KR'], ['Roboto', 'Roboto'], ['Inter', 'Inter'], ['Archivo', 'Archivo'], ['Manrope', 'Manrope']] },
    { t: 'text', k: 'text.custom', label: '글꼴 이름', show: c => c.text.font === 'custom' }, { t: 'text', k: 'text.google', label: '글꼴 이름', show: c => c.text.font === 'google' }, { t: 'fontnote', show: c => c.text.font === 'custom' },
    { t: 'file', label: '글꼴 파일', accept: '.otf,.ttf,.woff,.woff2', id: 'fontfile', name: c => c.text.file && c.text.file.name, pick: pickFont, show: c => c.text.font === 'file' },
    { ...R('text.weight', '굵기', 400, 900, 10, ''), show: live },
    S('text.align', '정렬', [['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']]),
    R('text.size', '크기', 20, 480, 1, 'px'), { t: 'btns', label: '', o: [['캔버스에 맞추기', () => { fit(.84); commit(true); }]] }, R('text.track', '자간', -12, 40, .5, 'px'), R('text.lead', '행간', .8, 2, .01, '배'), R('text.y', '세로 위치', -600, 600, 1, 'px'), C('text.color', '글자 색')]],
  ['색 조합', true, [{ t: 'colors' }]],
  ['블러 효과', true, [
    { t: 'btns', label: '프리셋', o: Object.keys(PRESET).map(n => [n, () => { for (const k of SHAPE) cfg.blur[k] = PRESET[n][k] ?? D.blur[k]; commit(true); }]) },
    R('blur.amount', '블러 강도', 0, 50, .5, 'px'), R('blur.area', '영역 너비', 3, 50, .5, '%'), R('blur.feather', '경계 Feather', 0, 100, 1, '%'), R('blur.trail', '잔상 시간', 0, 600, 10, 'ms'), R('blur.glow', '빛 번짐', 0, 100, 1, '%'), R('blur.color', '색 농도', 0, 100, 1, '%'),
    { t: 'grad' }, C('blur.c1', '시작 색'), C('blur.c2', '중심 색'), C('blur.c3', '번지는 색')]],
  ['모션', true, [
    S('motion.order', '재생 순서', [['line', '한 줄씩'], ['together', '모두 함께']]), S('motion.dir', '방향', [['right', '→'], ['left', '←'], ['zigzag', '번갈아']]),
    { ...R('motion.line', '지나가는 시간', .3, 8, .05, '초') }, R('motion.gap', '줄 사이 쉼', 0, 3, .05, '초'), R('motion.lead', '시작 전 대기', 0, 5, .05, '초'), R('motion.rest', '반복 전 대기', 0, 5, .05, '초'),
    R('motion.fade', '글자 페이드', 0, 2, .05, '초'), R('motion.ease', '가감속', 0, 100, 1, '%'), R('motion.speed', '전체 속도', .25, 3, .05, '배')]],
  ['캔버스', false, [
    { t: 'canvas' }, { ...R('canvas.w', '너비', 320, 3840, 2, 'px'), show: c => sizeKey(c) === 'custom' }, { ...R('canvas.h', '높이', 240, 3840, 2, 'px'), show: c => sizeKey(c) === 'custom' }]],
  ['배경', false, [
    K('bg.transparent', '배경 투명'), S('bg.type', '종류', [['solid', '단색'], ['linear', '선형'], ['radial', '원형']]),
    C('bg.c1', '색 1'), C('bg.c2', '색 2', c => c.bg.type !== 'solid'), C('bg.c3', '색 3', c => c.bg.type !== 'solid'), { ...R('bg.angle', '각도', 0, 360, 1, '°'), show: c => c.bg.type === 'linear' },
    { t: 'file', label: '이미지·영상', accept: 'image/*,video/mp4,video/webm', id: 'bgfile', name: c => c.bg.media && c.bg.media.name, pick: pickBg, clear: () => { cfg.bg.media = null; commit(true); } },
    S('bg.fit', '맞춤', [['cover', '채우기'], ['contain', '전체 보기']], c => c.bg.media), { ...R('bg.opacity', '불투명도', 0, 100, 1, '%'), show: c => c.bg.media }]],
  ['레이어', false, [K('layers.bg', '배경'), K('layers.text', '글자 (끄면 블러만)'), K('layers.blur', '블러 효과')]],
  ['내보내기', true, [
    { t: 'local', id: 'res', label: '해상도', o: [['1', ''], ['2', '']] },
    { t: 'btns', label: '영상 (60fps)', o: [['MP4', () => video('mp4')], ['투명 WebM', () => video('webm')]] },
    { t: 'btns', label: '이미지', o: [['현재 장면 PNG', png]] },
    { t: 'btns', label: '웹사이트', o: [['웹용 HTML', html]] },
    { t: 'btns', label: '설정', o: [['저장', () => save('text-blur-settings.json', JSON.stringify(cfg))], ['불러오기', () => $('cfgfile').click()]] },
    { t: 'status' }]],
];
const rows = [];
let uid = 0;
function row(f) {
  const id = 'f' + uid++, lab = (t = f.label) => el('label', { htmlFor: id, textContent: t }); let e, sync = () => {};
  if (f.t === 'range') {
    const a = el('input', { type: 'range', id, min: f.min, max: f.max, step: f.step }), b = el('input', { type: 'number', min: f.min, max: f.max, step: f.step, 'aria-label': f.label + ' 값' });
    a.oninput = () => { put(cfg, f.k, +a.value); commit(); }; a.onchange = () => commit(true);
    b.onchange = () => { const v = Math.min(f.max, Math.max(f.min, +b.value)); if (Number.isFinite(v) && b.value !== '') put(cfg, f.k, v); commit(true); b.value = get(cfg, f.k); };
    sync = () => { a.value = get(cfg, f.k); if (document.activeElement !== b) b.value = +get(cfg, f.k).toFixed(2); };
    e = el('div', { className: 'r' }, lab(), a, el('div', { className: 'n' }, b, el('span', { textContent: f.unit })));
  } else if (f.t === 'color') {
    const a = el('input', { type: 'color', id }), b = el('input', { type: 'text', 'aria-label': f.label + ' 코드', maxLength: 7, spellcheck: false });
    a.oninput = () => { put(cfg, f.k, a.value); commit(); }; a.onchange = () => commit(true);
    b.onchange = () => { let v = b.value.trim(); if (v[0] !== '#') v = '#' + v; if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + [...v.slice(1)].map(x => x + x).join(''); if (/^#[0-9a-f]{6}$/i.test(v)) put(cfg, f.k, v.toLowerCase()); commit(true); b.value = get(cfg, f.k).toUpperCase(); };
    sync = () => { a.value = get(cfg, f.k); if (document.activeElement !== b) b.value = get(cfg, f.k).toUpperCase(); };
    e = el('div', { className: 'r w' }, lab(), el('div', { className: 'c' }, a, b));
  } else if (f.t === 'seg') {
    const bs = f.o.map(([v, t]) => { const b = el('button', { type: 'button', textContent: t }); b.onclick = () => { put(cfg, f.k, v); commit(true); }; return b; });
    sync = () => bs.forEach((b, i) => b.setAttribute('aria-pressed', get(cfg, f.k) === f.o[i][0]));
    e = el('div', { className: 'r w' }, el('span', { className: 'lb', textContent: f.label }), el('div', { className: 's', role: 'group', 'aria-label': f.label }, ...bs));
  } else if (f.t === 'check') {
    const a = el('input', { type: 'checkbox', id }); a.onchange = () => { put(cfg, f.k, a.checked); commit(true); }; sync = () => a.checked = get(cfg, f.k);
    e = el('label', { className: 'k' }, a, f.label);
  } else if (f.t === 'select' || f.t === 'local') {
    const a = el('select', { id: f.id || id }, ...f.o.map(([v, t]) => el('option', { value: v, textContent: t })));
    if (f.k) { a.onchange = () => { put(cfg, f.k, a.value); if (a.value === 'lettering') cfg.text.content = BlurText.LETTER_TEXT; if (f.k === 'text.font') return pickFace(); commit(true); }; sync = () => a.value = get(cfg, f.k); }
    const l = lab(); l.htmlFor = f.id || id; e = el('div', { className: 'r w' }, l, a);
  } else if (f.t === 'text') {
    const a = el('input', { type: 'text', id, spellcheck: false }); a.onchange = () => { put(cfg, f.k, a.value.trim() || get(D, f.k)); pickFace(); }; sync = () => { if (document.activeElement !== a) a.value = get(cfg, f.k); };
    e = el('div', { className: 'r w' }, lab(), a);
  } else if (f.t === 'area') {
    const a = el('textarea', { id, spellcheck: false }), n = el('p', { className: 'h' });
    a.oninput = () => { cfg.text.content = a.value; if (cfg.text.font === 'lettering' && a.value !== BlurText.LETTER_TEXT) { cfg.text.font = installed(cfg.text.custom) ? 'custom' : 'Roboto'; } commit(); }; a.onchange = () => { fit(.94, true); commit(true); };
    sync = () => { if (document.activeElement !== a) a.value = cfg.text.content; n.textContent = cfg.text.font === 'lettering' ? '원본 레터링은 이 문구 전용입니다. 문구를 바꾸면 Acumin Pro(설치된 경우) 또는 Roboto로 바뀝니다.' : ''; n.hidden = !n.textContent; };
    e = el('div', { style: 'display:grid;gap:6px' }, lab(), a, n);
  } else if (f.t === 'fontnote') {
    const n = el('p', { className: 'h' }); sync = () => { const ok = installed(cfg.text.custom); n.className = ok ? 'h' : 'h bad'; n.textContent = ok ? '글꼴을 찾아 적용했습니다.' : '이 컴퓨터에서 글꼴을 찾지 못해 Roboto로 표시 중입니다. 글꼴을 설치하거나 글꼴 파일을 올려 주세요.'; }; e = n;
  } else if (f.t === 'colors') {
    e = el('div', { className: 'pal' }, ...Object.entries(COLORS).map(([n, [ink, a, b, , bg]]) => { const x = el('button', { type: 'button' }, el('i', { 'aria-hidden': 'true', style: `background:${bg}` }, el('b', { textContent: 'Base', style: `background-image:linear-gradient(90deg,${ink} 10%,${a} 40%,${b} 80%)` })), el('span', { textContent: n })); x.onclick = () => { const q = COLORS[n]; cfg.text.color = q[0]; [cfg.blur.c1, cfg.blur.c2, cfg.blur.c3] = q.slice(1, 4); cfg.bg.type = 'solid'; cfg.bg.c1 = q[4]; commit(true); }; return x; }));
  } else if (f.t === 'canvas') {
    const a = el('select', { id }, ...Object.entries(SIZES).map(([v, t]) => el('option', { value: v, textContent: t })), el('option', { value: 'custom', textContent: '직접 입력' })), l = el('label', { htmlFor: id, textContent: '비율' });
    a.onchange = () => { if (a.value === 'custom') cfg.canvas.custom = true; else { const [w, q] = a.value.split('x').map(Number); cfg.canvas = { w, h: q }; } fit(.88, true); commit(true); };
    sync = () => a.value = sizeKey(cfg); e = el('div', { className: 'r w' }, l, a);
  } else if (f.t === 'grad') { e = el('div', { className: 'grad' }); sync = () => e.style.background = `linear-gradient(90deg,${cfg.text.color},${cfg.blur.c1} 25%,${cfg.blur.c2} 50%,${cfg.blur.c1} 75%,${cfg.text.color})`; }
  else if (f.t === 'file') {
    const a = el('input', { type: 'file', accept: f.accept, id: f.id, hidden: true }), b = el('button', { className: 'b', type: 'button' }), x = el('button', { className: 'b', type: 'button', textContent: '제거' });
    b.style.cssText = 'overflow:hidden;text-overflow:ellipsis'; b.onclick = () => a.click(); a.onchange = () => { const q = a.files[0]; a.value = ''; if (q) f.pick(q); }; x.onclick = f.clear;
    sync = () => { const n = f.name(cfg); b.textContent = n || '파일 선택'; x.hidden = !n || !f.clear; };
    e = el('div', { className: 'r w' }, el('span', { className: 'lb', textContent: f.label }), el('div', { className: 'c' }, a, b, x));
  } else if (f.t === 'btns') e = el('div', { className: 'r w' }, el('span', { className: 'lb', textContent: f.label }), el('div', { className: 'g' }, ...f.o.map(([t, fn]) => { const b = el('button', { className: 'b', type: 'button', textContent: t }); b.onclick = fn; if (f.label.startsWith('영상')) b.dataset.job = 1; return b; })));
  else if (f.t === 'status') { const x = el('button', { className: 'b', id: 'cancel', type: 'button', textContent: '취소', hidden: true }); x.onclick = () => stop = true; e = el('div', { style: 'display:grid;gap:8px' }, el('div', { id: 'prog', hidden: true }, el('i')), el('p', { className: 'h', id: 'msg', role: 'status' }), x); }
  rows.push(() => { if (f.show) e.hidden = !f.show(cfg), e.style.display = e.hidden ? 'none' : ''; sync(); });
  return e;
}
$('panel').append(...SECTIONS.map(([t, open, fs]) => el('details', { open }, el('summary', { textContent: t }), el('div', { className: 'f' }, ...fs.map(row)))));
const cf = el('input', { type: 'file', id: 'cfgfile', accept: '.json', hidden: true }); $('panel').append(cf);
cf.onchange = async () => { const q = cf.files[0]; cf.value = ''; try { const o = JSON.parse(await q.text()); if (!o.blur || !o.motion) throw 0; cfg = upgrade(o); commit(true); say('설정을 불러왔습니다.'); } catch { say('이 도구에서 저장한 설정 파일이 아닙니다.', true); } };

/* ---------- 상태 ---------- */
const probe = document.createElement('canvas').getContext('2d');
function installed(n) { const s = 'mmmmmilWQ@#가', w = f => { probe.font = `700 80px ${f}`; return probe.measureText(s).width; }; n = JSON.stringify(n); return ['monospace', 'serif'].some(b => w(`${n},${b}`) !== w(b)); }
const E = new BlurText($('stage'), cfg, { loop });
// 글자 덩어리가 캔버스의 share만큼 차도록 크기를 맞춥니다. onlyShrink면 넘칠 때만 줄입니다
function fit(share, onlyShrink) {
  E.set(cfg); const f = cfg.text, ink = E.lines ? ((E.lines - 1) * f.lead + 1) * f.size : f.size, z = Math.min(cfg.canvas.w * share / Math.max(1, E.blockW), cfg.canvas.h * Math.min(share, .9) / ink);
  if (!onlyShrink || z < 1) { f.size = Math.max(20, Math.min(480, Math.floor(f.size * z))); f.track = Math.round(f.track * z * 2) / 2; }
}
const asked = {};
function google(n) {   // 없는 굵기가 있어도 불러오도록 넉넉하게 요청
  const u = 'https://fonts.googleapis.com/css?family=' + encodeURIComponent(n).replace(/%20/g, '+') + ':400,500,600,700,800,900&display=swap';
  return asked[u] || (asked[u] = new Promise(ok => { const l = el('link', { rel: 'stylesheet', href: u }); l.onload = () => ok(true); l.onerror = () => { l.remove(); delete asked[u]; ok(false); }; document.head.append(l); }));
}
async function pickFace() {
  commit(true);
  if (cfg.text.font === 'google' && !(await google(cfg.text.google))) say(`Google Fonts에서 “${cfg.text.google}” 글꼴을 찾지 못했습니다. 이름의 철자를 확인해 주세요.`, true);
  commit(true); await E.loadFont(); fit(.94, true); commit(true);
}
let hist = [JSON.stringify(cfg)], at = 0;
function apply() {
  const f = E.time / E.duration; E.set(cfg); phases(); if (!E.playing) E.seek(f * E.duration); else E.time = f * E.duration;
  $('stage').style.setProperty('--r', cfg.canvas.w / cfg.canvas.h); [...$('res').options].forEach(o => o.textContent = `${cfg.canvas.w * o.value} × ${cfg.canvas.h * o.value}`);
  $('stage').classList.toggle('clear', cfg.bg.transparent || !cfg.layers.bg); rows.forEach(f => f()); $('undo').disabled = at < 1; $('redo').disabled = at >= hist.length - 1; phases();
}
function commit(done) {
  if (done) { const s = JSON.stringify(cfg); if (s !== hist[at]) { hist = hist.slice(Math.max(0, at - 60), at + 1); hist.push(s); at = hist.length - 1; } persist(); }
  apply();
}
function persist() { const o = clone(cfg); if (o.bg.media && (o.bg.media.kind === 'video' || o.bg.media.url.length > 2e6)) o.bg.media = null; if (o.text.file && o.text.file.data.length > 2e6) { o.text.file = null; if (o.text.font === 'file') o.text.font = 'custom'; } try { localStorage.setItem(KEY, JSON.stringify({ cfg: o, loop: E.loop })); } catch {} }
const go = d => { if (hist[at + d] === undefined) return; at += d; cfg = JSON.parse(hist[at]); persist(); apply(); };
$('undo').onclick = () => go(-1); $('redo').onclick = () => go(1); $('reset').onclick = () => { cfg = clone(D); commit(true); };

/* ---------- 재생 ---------- */
let PH = [], PB = [], shown = 0, onNow = -1, wasPlaying = null;
const begin = i => PH[i][1], finish = i => i < PH.length - 1 ? begin(i + 1) : E.duration;
function phases() {
  const z = cfg.motion.dir === 'zigzag', list = [['시작', 0], ...E.sweeps.map((w, i) => [w.line < 0 ? (z ? (i ? '모두 ←' : '모두 →') : '모두 함께') : `${w.line + 1}줄`, w.from])]; if (E.duration > E.sweeps.at(-1)?.to) list.push(['대기', E.sweeps.at(-1).to]);
  if (list.join() !== PH.join()) {
    PH = list; onNow = -1; $('phases').replaceChildren(...PH.map(([t], i) => { const b = el('button', { type: 'button', textContent: t, title: t + '부터 보기' }); b.onclick = () => E.seek(begin(i)); return b; })); PB = [...$('phases').children];
  }
  PB.forEach((b, i) => { const d = finish(i) - begin(i); b.style.flex = `${d} 1 0`; b.hidden = d < .02; }); $('seek').max = E.duration; frame(E, true);
}
E.onbuild = () => { rows.forEach(f => f()); phases(); };
// 재생 중 패널 갱신은 초당 10번이면 충분합니다. 그 이상은 화면 배치 계산만 늘립니다
function frame(e, force = !e.playing) {
  const now = performance.now(); if (!force && now - shown < 100 && e.playing === wasPlaying) return; shown = now;
  $('seek').value = e.time; const s = cfg.motion.speed; $('time').textContent = `${(e.time / s).toFixed(2)} / ${(e.duration / s).toFixed(2)}초` + (e.playing && e.dt ? ` · ${Math.round(1000 / e.dt)}fps` : '');
  let on = PB.length - 1; while (on > 0 && e.time < begin(on)) on--; if (on !== onNow) { PB.forEach((b, i) => b.classList.toggle('on', i === on)); onNow = on; }
  if (e.playing !== wasPlaying) { $('play').textContent = e.playing ? '일시정지' : '재생'; wasPlaying = e.playing; }
}
E.onframe = e => frame(e); E.onfont = () => say('글꼴을 불러오지 못했습니다. 다른 파일로 시도해 주세요.', true);
const toggle = () => { E.playing ? E.pause() : E.play(); frame(E); }, stepf = d => { E.pause(); E.seek(E.time + d * cfg.motion.speed / 60); };
$('play').onclick = toggle; $('seek').oninput = () => { E.pause(); E.seek(+$('seek').value); }; $('prevf').onclick = () => stepf(-1); $('nextf').onclick = () => stepf(1);
$('loop').onclick = () => { E.loop = !E.loop; $('loop').setAttribute('aria-pressed', E.loop); persist(); }; $('loop').setAttribute('aria-pressed', loop);
addEventListener('keydown', e => {
  const typing = /^(TEXTAREA|SELECT)$/.test(e.target.tagName) || (e.target.tagName === 'INPUT' && e.target.type !== 'range' && e.target.type !== 'checkbox');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); go(e.shiftKey ? 1 : -1); return; }
  if (typing || e.metaKey || e.ctrlKey) return;
  if (e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SUMMARY' && e.target.type !== 'checkbox') { e.preventDefault(); toggle(); }
  if (e.target.type !== 'range' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); stepf(e.key === 'ArrowLeft' ? -1 : 1); }
});

/* ---------- 파일 ---------- */
function say(t, bad) { $('msg').textContent = t; $('msg').className = bad ? 'h bad' : 'h'; if (bad) $('msg').closest('details').open = true; }
const dataUrl = b => new Promise((r, j) => { const f = new FileReader(); f.onload = () => r(f.result); f.onerror = j; f.readAsDataURL(b); });
async function pickFont(q) { cfg.text.file = { name: q.name, data: await dataUrl(q) }; cfg.text.font = 'file'; commit(true); }
async function pickBg(q) { const video = q.type.startsWith('video'); cfg.bg.media = { kind: video ? 'video' : 'image', name: q.name, url: video ? URL.createObjectURL(q) : await dataUrl(q) }; cfg.bg.transparent = false; commit(true); }
async function save(name, data) {
  const url = URL.createObjectURL(new Blob([data])), a = el('a', { href: url, download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  say(name + ' 파일을 저장했습니다.'); return true;
}
async function offline(width, c) {
  const e = new BlurText(null, c, { width }); if (c.text.font !== 'lettering') await e.loadFont(); e.dirty = true;
  if ((e.pw | e.ph) & 1) throw Error('너비와 높이는 짝수여야 합니다'); const cv = el('canvas', { width: e.pw, height: e.ph }); return { e, cv, x: cv.getContext('2d') };
}
let stop = false, made = null;
async function png() { const { e, cv, x } = await offline(+$('res').value * cfg.canvas.w, cfg); e.draw(E.time); e.composite(x, E.media); cv.toBlob(async b => { e.destroy(); await save('text-blur.png', b); }, 'image/png'); }
async function video(kind) {
  const jobs = document.querySelectorAll('[data-job]'), c = clone(cfg); if (kind === 'webm') c.bg.transparent = true;
  if (!window.VideoEncoder) return say('이 브라우저는 영상 만들기를 지원하지 않습니다. 최신 Chrome에서 열어 주세요.', true);
  jobs.forEach(b => b.disabled = true); stop = false; $('prog').hidden = $('cancel').hidden = false; const was = E.playing; E.pause(); let job;
  try {
    say('준비 중…'); const M = await import('./vendor/mediabunny.min.mjs');
    const w = +$('res').value * c.canvas.w; job = await offline(w, c); const { e, cv, x } = job;
    const codecs = kind === 'webm' ? ['vp9', 'vp8'] : ['avc', 'hevc', 'av1', 'vp9'], bitrate = Math.max(6e6, Math.min(60e6, e.pw * e.ph * 7.7)), codec = await M.getFirstEncodableVideoCodec(codecs, { width: e.pw, height: e.ph, bitrate });
    if (!codec) throw Error('이 해상도를 인코딩할 수 없습니다');
    const out = new M.Output({ format: kind === 'webm' ? new M.WebMOutputFormat() : new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
    const src = new M.CanvasSource(cv, { codec, bitrate, alpha: kind === 'webm' ? 'keep' : 'discard', keyFrameInterval: 1 }); out.addVideoTrack(src, { frameRate: 60 }); await out.start();
    const n = Math.round(e.duration / c.motion.speed * 60), med = kind === 'webm' ? null : E.media, isV = med && med.tagName === 'VIDEO'; if (isV) med.pause();
    for (let i = 0; i < n; i++) {
      if (stop) { await out.cancel(); say('영상 만들기를 취소했습니다.'); return; }
      if (isV && med.duration) await new Promise(r => { med.onseeked = r; med.currentTime = (i / 60) % med.duration; setTimeout(r, 400); });
      e.draw(i / 60 * c.motion.speed); e.composite(x, med); await src.add(i / 60, 1 / 60);
      if (i % 6 === 0) { $('prog').firstChild.style.width = i / n * 100 + '%'; say(`영상 만드는 중 ${Math.round(i / n * 100)}%`); await new Promise(r => setTimeout(r)); }
    }
    say('마무리 중…'); await out.finalize(); if (isV) { med.onseeked = null; med.play(); }
    made = out.target.buffer; await save(kind === 'webm' ? 'text-blur-alpha.webm' : 'text-blur.mp4', new Blob([made], { type: 'video/' + kind }));
  } catch (err) { say('영상을 만들지 못했습니다. ' + (err.message || ''), true); }
  finally { job && job.e.destroy(); jobs.forEach(b => b.disabled = false); $('prog').hidden = $('cancel').hidden = true; if (was) E.play(); }
}
async function html() {
  const engine = await fetch('./engine.js').then(q => q.ok ? q.text() : Promise.reject()).catch(() => ''); if (!engine) return say('엔진 파일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', true);
  const c = clone(cfg), m = c.bg.media; let note = '';
  if (m && m.kind === 'video') { m.url = './' + m.name; note = `<!-- 배경 영상 ${m.name.replace(/--/g, '')} 파일을 이 HTML과 같은 폴더에 두세요 -->\n`; }
  const gf = c.text.font === 'google' ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=${encodeURIComponent(c.text.google).replace(/%20/g, '+')}:400,500,600,700,800,900&display=swap">\n` : ['Roboto', 'Inter', 'Archivo', 'Manrope', 'Noto Sans KR'].includes(c.text.font) ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${c.text.font.replace(/ /g, '+')}:wght@400..900&display=swap">\n`.replace('Manrope:wght@400..900', 'Manrope:wght@400..800') : c.text.font.startsWith('Pretendard') ? '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">\n' : '';
  const label = c.text.content.replace(/\n/g, ' ').replace(/[&<>"]/g, q => '&#' + q.charCodeAt(0) + ';'), end = '</' + 'script>';
  save('text-blur.html', `<!DOCTYPE html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${label}</title>\n${gf}<style>body{margin:0}#text-blur{width:100%;aspect-ratio:${c.canvas.w}/${c.canvas.h}}</style></head><body>\n${note}<div id="text-blur" role="img" aria-label="${label}"></div>\n<script>\n${engine}\n${end}\n<script>\nconst blur = new BlurText(document.getElementById('text-blur'), ${JSON.stringify(c).replace(/</g, '\\u003c')}, { loop: ${E.loop} });\nif (matchMedia('(prefers-reduced-motion: reduce)').matches) blur.seek(blur.restTime);\nelse {\n  blur.play();\n  new IntersectionObserver(([e]) => e.isIntersecting ? blur.play() : blur.pause()).observe(blur.host); // 화면 밖에서는 멈춤\n}\n${end}\n</body></html>`);
}
apply(); if (cfg.text.font === 'google') pickFace(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) E.seek(E.restTime); else E.play(); frame(E);
document.fonts && document.fonts.ready.then(() => { E.dirty = true; });
window.studio = { E, video, html, get made() { return made; }, get cfg() { return cfg; } };
}
