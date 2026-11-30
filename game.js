// @ts-nocheck
// ألعاب برتقالو وموزو - vanilla JS, no dependencies. mount(rootElement)

const CSS = `
.fg{--o:#ff8a00;--y:#ffd23f;--g:#43c463;--b:#3aa0ff;--p:#ff6fa5;--ink:#3b2a1a;direction:rtl;font-family:"Segoe UI",Tahoma,"Noto Naskh Arabic","Noto Sans Arabic",system-ui,sans-serif;color:var(--ink);position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(#bfe8ff 0%,#e8f7ff 55%,#d6f5c9 55.1%,#a8e48b 100%);min-height:560px;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.fg *{box-sizing:border-box}
.fg button{font:inherit;cursor:pointer;border:0;color:inherit}
.fg-cloud{position:absolute;background:#fff;border-radius:50px;opacity:.9;animation:fg-drift 30s linear infinite}
.fg-cloud:before,.fg-cloud:after{content:"";position:absolute;background:#fff;border-radius:50%}
.fg-c1{width:90px;height:28px;top:40px;left:-100px}.fg-c1:before{width:40px;height:40px;top:-18px;left:12px}.fg-c1:after{width:30px;height:30px;top:-12px;left:46px}
.fg-c2{width:70px;height:22px;top:110px;left:-80px;animation-duration:42s;animation-delay:-14s}.fg-c2:before{width:30px;height:30px;top:-14px;left:10px}.fg-c2:after{width:24px;height:24px;top:-10px;left:36px}
@keyframes fg-drift{from{transform:translateX(0)}to{transform:translateX(calc(100vw + 400px))}}
.fg-top{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px}
.fg-title{font-weight:800;font-size:20px;color:#fff;background:linear-gradient(#ff9d2e,#f26b00);padding:6px 16px;border-radius:999px;box-shadow:0 4px 0 #b84b00,0 6px 10px rgba(0,0,0,.2);text-shadow:0 2px 0 rgba(0,0,0,.25)}
.fg-pill{display:flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:6px 12px;font-weight:800;box-shadow:0 3px 0 rgba(0,0,0,.12)}
.fg-ibtn{width:44px;height:44px;border-radius:50%;background:#fff;font-size:22px;box-shadow:0 3px 0 rgba(0,0,0,.15);display:grid;place-items:center}
.fg-body{position:relative;z-index:2;padding:4px 14px 20px}
.fg-hero{display:flex;align-items:flex-end;justify-content:center;gap:4px;margin:2px 0 6px}
.fg-hero svg{width:30%;max-width:140px;animation:fg-bob 2.4s ease-in-out infinite}
.fg-hero svg:nth-child(2){animation-delay:-.8s}.fg-hero svg:nth-child(3){animation-delay:-1.6s}
@keyframes fg-bob{50%{transform:translateY(-10px) rotate(3deg)}}
.fg-bubble{margin:0 auto 10px;max-width:320px;background:#fff;border-radius:18px;padding:10px 14px;text-align:center;font-weight:700;font-size:17px;box-shadow:0 4px 0 rgba(0,0,0,.1);position:relative}
.fg-menu{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:460px;margin:0 auto}
.fg-card{border-radius:22px;padding:14px 8px 10px;text-align:center;color:#fff;font-weight:800;font-size:18px;text-shadow:0 2px 0 rgba(0,0,0,.25);box-shadow:0 6px 0 rgba(0,0,0,.22),0 10px 16px rgba(0,0,0,.12);transition:transform .1s;display:flex;flex-direction:column;align-items:center;gap:4px}
.fg-card:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.22)}
.fg-card svg{width:70px;height:70px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}
.fg-card small{font-size:18px;text-shadow:none;color:#ffe066;letter-spacing:2px}.fg-card small i{color:rgba(255,255,255,.55)}
.fg-k1{background:linear-gradient(#ff9d2e,#f26b00)}.fg-k2{background:linear-gradient(#4ccf6e,#1f9d45)}.fg-k3{background:linear-gradient(#58b4ff,#2379d6)}.fg-k4{background:linear-gradient(#ff86b6,#e03d84)}
.fg-sub{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px}
.fg-back{background:#fff;border-radius:999px;padding:8px 16px;font-weight:800;box-shadow:0 3px 0 rgba(0,0,0,.15)}
.fg-h{font-weight:800;font-size:20px;background:#fff;border-radius:999px;padding:6px 16px;box-shadow:0 3px 0 rgba(0,0,0,.12)}
.fg-levels{display:grid;gap:12px;max-width:380px;margin:20px auto}
.fg-lv{background:#fff;border-radius:20px;padding:14px 18px;font-weight:800;font-size:19px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 5px 0 rgba(0,0,0,.14)}
.fg-lv span{letter-spacing:2px;color:#ffb300;font-size:20px}.fg-lv span i{color:#d8d8d8;font-style:normal}
.fg-grid{display:grid;gap:10px;margin:8px auto;max-width:420px;direction:ltr}
.fg-mc{aspect-ratio:1;perspective:600px;background:none;padding:0}
.fg-mc div{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .35s}
.fg-mc.on div{transform:rotateY(180deg)}
.fg-mc i{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;display:grid;place-items:center;font-style:normal}
.fg-mc .f{background:linear-gradient(135deg,#ffa63d,#f2640a);box-shadow:0 4px 0 #b44a00;font-size:34px;color:#fff;font-weight:800}
.fg-mc .b{background:#fff;transform:rotateY(180deg);box-shadow:0 4px 0 rgba(0,0,0,.15)}
.fg-mc.done .b{background:#e8ffe0;box-shadow:0 0 0 4px #43c463}
.fg-mc .b svg{width:78%;height:78%}
.fg-stat{display:flex;justify-content:center;gap:10px;margin:6px 0}
.fg-field{position:relative;height:380px;margin-top:8px;border-radius:20px;overflow:hidden;background:rgba(255,255,255,.35);border:3px dashed rgba(255,255,255,.8)}
.fg-fall{position:absolute;width:64px;height:64px;padding:0;background:none;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))}
.fg-fall svg{width:100%;height:100%}
.fg-target{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:800;font-size:20px;background:#fff;border-radius:18px;padding:6px 12px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.fg-target svg{width:44px;height:44px}
.fg-q{display:flex;justify-content:center;gap:10px;margin:12px 0;flex-wrap:wrap;background:#fff;border-radius:22px;padding:14px;min-height:150px;align-content:center;box-shadow:0 4px 0 rgba(0,0,0,.1)}
.fg-q svg{width:58px;height:58px}
.fg-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:380px;margin:0 auto}
.fg-opt{border-radius:20px;padding:8px 0;font-size:52px;line-height:1.2;font-weight:800;color:#fff;background:linear-gradient(#58b4ff,#2379d6);box-shadow:0 6px 0 #17559e;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.fg-opt:active{transform:translateY(4px)}
.fg-opt.ok{background:linear-gradient(#4ccf6e,#1f9d45);box-shadow:0 6px 0 #146b2d}
.fg-opt.no{background:linear-gradient(#ff7a7a,#d63b3b);box-shadow:0 6px 0 #922424;animation:fg-shake .3s}
@keyframes fg-shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.fg-pz{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:min(92%,330px);aspect-ratio:1;margin:8px auto;direction:ltr;background:#fff;padding:6px;border-radius:18px;box-shadow:0 5px 0 rgba(0,0,0,.15)}
.fg-pt{padding:0;border-radius:10px;overflow:hidden;background:#eee;transition:transform .12s}
.fg-pt svg{display:block;width:100%;height:100%}
.fg-pt.e{background:#e9eef2;box-shadow:inset 0 2px 6px rgba(0,0,0,.18)}
.fg-btn{border-radius:999px;padding:10px 22px;font-weight:800;font-size:18px;color:#fff;background:linear-gradient(#4ccf6e,#1f9d45);box-shadow:0 5px 0 #146b2d;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.fg-btn.s{background:linear-gradient(#ffb347,#f2800a);box-shadow:0 5px 0 #a85600}
.fg-row{display:flex;gap:10px;justify-content:center;margin:10px 0;flex-wrap:wrap}
.fg-ov{position:absolute;inset:0;z-index:10;background:rgba(40,30,20,.55);display:grid;place-items:center;padding:16px;animation:fg-in .25s}
@keyframes fg-in{from{opacity:0}}
.fg-win{background:#fff;border-radius:26px;padding:18px 20px;text-align:center;max-width:320px;width:100%;animation:fg-pop .4s cubic-bezier(.2,1.6,.4,1)}
@keyframes fg-pop{from{transform:scale(.4)}}
.fg-win h2{margin:4px 0;font-size:28px;color:#f26b00}
.fg-win svg.ch{width:110px;height:110px}
.fg-stars{font-size:44px;letter-spacing:4px;color:#ffb300}.fg-stars i{color:#ddd;font-style:normal}
.fg-note{text-align:center;font-weight:700;font-size:15px;margin-top:6px}
.fg-pop{position:absolute;z-index:5;font-weight:800;font-size:26px;color:#fff;text-shadow:0 2px 3px rgba(0,0,0,.5);pointer-events:none;animation:fg-up .7s forwards}
@keyframes fg-up{to{transform:translateY(-50px);opacity:0}}
`;

// ---------- art ----------
const eyes = (cx, cy, d = 10, r = 4.5) => `<ellipse cx="${cx - d}" cy="${cy}" rx="${r}" ry="${r + 1.5}" fill="#fff"/><ellipse cx="${cx + d}" cy="${cy}" rx="${r}" ry="${r + 1.5}" fill="#fff"/><circle cx="${cx - d + 1}" cy="${cy + 1}" r="${r - 1.8}" fill="#2b1b0e"/><circle cx="${cx + d + 1}" cy="${cy + 1}" r="${r - 1.8}" fill="#2b1b0e"/>`;
const smile = (cx, cy, w = 9) => `<path d="M${cx - w} ${cy} Q${cx} ${cy + w + 2} ${cx + w} ${cy}" stroke="#7a2e0e" stroke-width="3" fill="#ff7b6b" stroke-linecap="round"/>`;
const cheeks = (cx, cy, d = 18) => `<circle cx="${cx - d}" cy="${cy}" r="5" fill="#ff5a5a" opacity=".35"/><circle cx="${cx + d}" cy="${cy}" r="5" fill="#ff5a5a" opacity=".35"/>`;

const ART = {
  orange: (face) => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="28" ry="4" fill="rgba(0,0,0,.15)"/><circle cx="50" cy="55" r="39" fill="url(#fgOr)"/><path d="M50 18 C46 8 38 8 32 12 C38 20 44 20 50 18Z" fill="#3bb04f"/><rect x="48" y="12" width="4" height="9" rx="2" fill="#6b4a1f"/><ellipse cx="34" cy="38" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-35 34 38)"/>${face ? eyes(50, 52) + smile(50, 64) + cheeks(50, 62, 22) : ''}</svg>`,
  banana: (face) => `<svg viewBox="0 0 100 100"><ellipse cx="52" cy="94" rx="30" ry="4" fill="rgba(0,0,0,.15)"/><path d="M24 8 C4 56 34 96 92 78 C98 76 98 64 90 62 C66 68 52 50 56 8 Z" fill="url(#fgBa)" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><rect x="24" y="4" width="32" height="9" rx="3" fill="#7a5a1f"/><path d="M90 62 C98 62 100 74 92 78" fill="#7a5a1f"/><path d="M22 28 C18 56 34 78 58 84" stroke="#fff6b0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>${face ? eyes(44, 56, 8, 4) + smile(44, 67, 7) + cheeks(44, 65, 17) : ''}</svg>`,
  apple: (face) => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="28" ry="4" fill="rgba(0,0,0,.15)"/><path d="M50 26 C30 12 8 30 14 58 C18 80 36 94 50 88 C64 94 82 80 86 58 C92 30 70 12 50 26Z" fill="url(#fgAp)"/><path d="M50 26 C50 18 52 12 58 8" stroke="#6b4a1f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 16 C64 6 76 8 78 14 C70 20 62 20 56 16Z" fill="#3bb04f"/><ellipse cx="30" cy="42" rx="8" ry="6" fill="#fff" opacity=".4" transform="rotate(-35 30 42)"/>${face ? eyes(50, 56) + smile(50, 68) + cheeks(50, 66, 22) : ''}</svg>`,
  strawberry: () => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="26" ry="4" fill="rgba(0,0,0,.15)"/><path d="M50 90 C20 74 12 40 22 30 C34 22 66 22 78 30 C88 40 80 74 50 90Z" fill="url(#fgSt)"/><path d="M28 28 L40 18 L50 26 L60 18 L72 28 L50 34Z" fill="#3bb04f"/><g fill="#ffe27a"><ellipse cx="36" cy="46" rx="2.5" ry="3.5"/><ellipse cx="52" cy="44" rx="2.5" ry="3.5"/><ellipse cx="66" cy="48" rx="2.5" ry="3.5"/><ellipse cx="44" cy="60" rx="2.5" ry="3.5"/><ellipse cx="60" cy="62" rx="2.5" ry="3.5"/><ellipse cx="52" cy="76" rx="2.5" ry="3.5"/></g><ellipse cx="32" cy="42" rx="5" ry="8" fill="#fff" opacity=".3" transform="rotate(20 32 42)"/></svg>`,
  pear: () => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="26" ry="4" fill="rgba(0,0,0,.15)"/><path d="M50 12 C60 12 62 32 68 42 C84 56 80 88 50 90 C20 88 16 56 32 42 C38 32 40 12 50 12Z" fill="url(#fgPe)"/><path d="M50 14 C50 8 54 4 58 3" stroke="#6b4a1f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 10 C62 2 72 6 72 10 C66 16 58 16 54 10Z" fill="#3bb04f"/><ellipse cx="34" cy="58" rx="5" ry="9" fill="#fff" opacity=".35" transform="rotate(15 34 58)"/></svg>`,
  grapes: () => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="24" ry="4" fill="rgba(0,0,0,.15)"/><g fill="#8e4dd6"><circle cx="34" cy="38" r="13"/><circle cx="58" cy="36" r="13"/><circle cx="46" cy="56" r="13"/><circle cx="70" cy="56" r="12"/><circle cx="24" cy="58" r="12"/><circle cx="46" cy="78" r="11"/></g><g fill="#fff" opacity=".4"><circle cx="30" cy="34" r="4"/><circle cx="54" cy="32" r="4"/><circle cx="42" cy="52" r="4"/></g><path d="M46 24 C46 12 52 8 58 6" stroke="#6b4a1f" stroke-width="4" fill="none"/><path d="M52 14 C60 6 72 10 72 14 C66 20 58 20 52 14Z" fill="#3bb04f"/></svg>`,
  cherry: () => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="30" ry="4" fill="rgba(0,0,0,.15)"/><path d="M30 66 C34 40 44 22 60 10 M70 70 C68 44 62 26 60 10" stroke="#4f8a2b" stroke-width="4" fill="none"/><circle cx="30" cy="72" r="18" fill="url(#fgAp)"/><circle cx="70" cy="76" r="18" fill="url(#fgAp)"/><path d="M60 10 C68 2 82 6 82 12 C74 18 64 16 60 10Z" fill="#3bb04f"/><ellipse cx="24" cy="66" rx="4" ry="6" fill="#fff" opacity=".45"/><ellipse cx="64" cy="70" rx="4" ry="6" fill="#fff" opacity=".45"/></svg>`,
  melon: () => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="38" ry="4" fill="rgba(0,0,0,.15)"/><path d="M8 40 A42 42 0 0 0 92 40Z" fill="#2e9e46"/><path d="M13 40 A37 37 0 0 0 87 40Z" fill="#c8f2a0"/><path d="M18 40 A32 32 0 0 0 82 40Z" fill="#ff4d5e"/><g fill="#2b1b0e"><ellipse cx="38" cy="50" rx="2.5" ry="4"/><ellipse cx="50" cy="58" rx="2.5" ry="4"/><ellipse cx="62" cy="50" rx="2.5" ry="4"/></g></svg>`,
};
const FRUITS = ['orange', 'banana', 'apple', 'strawberry', 'pear', 'grapes', 'cherry', 'melon'];
const NAMES = { orange: 'برتقالة', banana: 'موزة', apple: 'تفاحة', strawberry: 'فراولة', pear: 'كمثرى', grapes: 'عنب', cherry: 'كريز', melon: 'بطيخ' };
const fruit = (k, face) => ART[k](face);
const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="fgOr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffc861"/><stop offset=".55" stop-color="#ff8a00"/><stop offset="1" stop-color="#e05a00"/></radialGradient>
<linearGradient id="fgBa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff07a"/><stop offset=".6" stop-color="#ffd21f"/><stop offset="1" stop-color="#f2b705"/></linearGradient>
<radialGradient id="fgAp" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8a8a"/><stop offset=".55" stop-color="#e8283a"/><stop offset="1" stop-color="#b3141f"/></radialGradient>
<radialGradient id="fgSt" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ff7a8a"/><stop offset=".6" stop-color="#e8283a"/><stop offset="1" stop-color="#b3141f"/></radialGradient>
<radialGradient id="fgPe" cx=".35" cy=".4" r=".8"><stop offset="0" stop-color="#e6f58a"/><stop offset=".6" stop-color="#a9d63b"/><stop offset="1" stop-color="#7fb221"/></radialGradient>
</defs></svg>`;

// puzzle scene: both friends on the grass, 300x300
const scene = (viewBox) => `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="#bfe8ff"/><circle cx="250" cy="48" r="26" fill="#ffd23f"/><circle cx="250" cy="48" r="34" fill="#ffd23f" opacity=".3"/><ellipse cx="70" cy="50" rx="34" ry="12" fill="#fff"/><ellipse cx="100" cy="42" rx="24" ry="12" fill="#fff"/><rect y="190" width="300" height="110" fill="#8fdc6e"/><ellipse cx="60" cy="200" rx="110" ry="30" fill="#7ad25a"/><ellipse cx="260" cy="205" rx="90" ry="26" fill="#7ad25a"/><g transform="translate(20 110) scale(1.35)">${ART.orange(true).replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(160 100) scale(1.5)">${ART.banana(true).replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(120 210) scale(.55)">${ART.apple(true).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;

// ---------- sound ----------
let AC = null, soundOn = true, master = null, musicT = 0, musicStep = 0, musicNext = 0;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 1; const comp = AC.createDynamicsCompressor(); master.connect(comp); comp.connect(AC.destination); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume(); return AC;
}
// soft bell: sine fundamental + quiet octave/fifth partials, gentle attack, smooth decay
function bell(f, d = .5, v = .16, when = 0, bus) {
  const c = ac(); if (!c) return; const t = c.currentTime + when;
  [[1, 1], [2, .35], [3, .12]].forEach(([m, a]) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d);
    o.connect(g); g.connect(bus || master); o.start(t); o.stop(t + d + .05);
  });
}
function blip(f1, f2, d = .12, v = .2, when = 0) {
  const c = ac(); if (!c) return; const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain(); o.type = 'sine';
  o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .02);
}
const NOTE = (n) => 261.63 * Math.pow(2, n / 12); // n semitones above C4
const PENT = [0, 2, 4, 7, 9, 12, 14, 16];
function tap(f = 1800, d = .05, v = .25, when = 0) {
  const c = ac(); if (!c) return; const t = c.currentTime + when, n = Math.floor(c.sampleRate * d), buf = c.createBuffer(1, n, c.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const src = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); src.buffer = buf; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 3; g.gain.value = v;
  src.connect(fl); fl.connect(g); g.connect(master); src.start(t);
}
function marimba(f, v = .25, when = 0, d = .35) {
  const c = ac(); if (!c) return; const t = c.currentTime + when;
  [[1, 1], [4, .25]].forEach(([m, a]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(v * a, t); g.gain.exponentialRampToValueAtTime(.0008, t + d / m);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .05); });
}
const S = {
  flip: () => { if (!soundOn) return; tap(2200, .04, .3); },
  pop: (n = 0) => { if (!soundOn) return; tap(1200, .05, .3); marimba(NOTE(PENT[Math.min(n, 7)] + 12), .22); },
  good: () => { if (!soundOn) return; marimba(NOTE(16), .25); marimba(NOTE(24), .25, .1); marimba(NOTE(28), .22, .2, .6); },
  bad: () => { if (!soundOn) return; marimba(NOTE(3), .25, 0, .3); marimba(NOTE(-2), .25, .12, .4); },
  slide: () => { if (!soundOn) return; tap(900, .06, .22); },
  win: () => { if (!soundOn) return; [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => marimba(NOTE(n + 12), .28, i * .1, .5)); [12, 16, 19, 24].forEach((n) => bell(NOTE(n + 12), 1.6, .1, .85)); },
};
// light background music: slow pentatonic lullaby, scheduled a little ahead
const MEL = [4, 7, 9, 7, 4, 2, 4, 0, 4, 7, 9, 12, 9, 7, 4, -1, 2, 4, 7, 4, 2, 0, 2, -1, 0, 4, 7, 4, 0, null, null, null];
const BASS = [0, 0, -5, -5, -3, -3, -5, -5];
function musicTick() {
  const c = AC; if (!c || !soundOn) return; if (musicNext < c.currentTime) musicNext = c.currentTime + .05;
  const beat = .42;
  while (musicNext < c.currentTime + .6) {
    const n = MEL[musicStep % MEL.length], when = musicNext - c.currentTime;
    if (n !== null && n !== undefined) bell(NOTE(n), .9, .05, when);
    if (musicStep % 4 === 0) bell(NOTE(BASS[(musicStep / 4) % BASS.length] - 12), 1.4, .07, when);
    musicStep++; musicNext += beat;
  }
}
function startMusic() { if (!ac() || musicT) return; musicNext = 0; musicT = setInterval(musicTick, 150); musicTick(); }
function stopMusic() { clearInterval(musicT); musicT = 0; }

// ---------- storage (device only, safe if blocked) ----------
const store = {
  mem: {},
  get(k) { try { const v = localStorage.getItem('fg_' + k); if (v !== null) return JSON.parse(v); } catch (e) {} return this.mem[k]; },
  set(k, v) { this.mem[k] = v; try { localStorage.setItem('fg_' + k, JSON.stringify(v)); } catch (e) {} },
};
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const starsHtml = (n) => '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i>';
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const total = () => ['mem0', 'mem1', 'mem2', 'catch', 'count', 'puz'].reduce((s, k) => s + (store.get(k) || 0), 0);
const best = (k, s) => { if (s > (store.get(k) || 0)) store.set(k, s); };

// ---------- app ----------
export function mount(root) {
  if (!document.getElementById('fg-css')) { const st = document.createElement('style'); st.id = 'fg-css'; st.textContent = CSS; document.head.appendChild(st); }
  root.innerHTML = '';
  const app = document.createElement('div'); app.className = 'fg';
  root.appendChild(app);
  let timers = [], raf = 0;
  const clear = () => { timers.forEach(clearTimeout); timers.forEach(clearInterval); timers = []; cancelAnimationFrame(raf); raf = 0; };
  const after = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

  function frame(inner, opts = {}) {
    clear();
    app.innerHTML = DEFS + '<div class="fg-cloud fg-c1"></div><div class="fg-cloud fg-c2"></div>' +
      `<div class="fg-top"><div class="fg-pill">⭐ <span>${AR(total())}</span></div><div class="fg-title">ألعاب برتقالو وموزو</div><button class="fg-ibtn" id="fgSnd" aria-label="الصوت">${soundOn ? '🔊' : '🔇'}</button></div><div class="fg-body">${inner}</div>`;
    app.querySelector('#fgSnd').onclick = () => { soundOn = !soundOn; app.querySelector('#fgSnd').textContent = soundOn ? '🔊' : '🔇'; if (soundOn) { startMusic(); S.pop(); } else stopMusic(); };
    const b = app.querySelector('#fgBack'); if (b) b.onclick = home;
  }
  const sub = (title) => `<div class="fg-sub"><button class="fg-back" id="fgBack">→ رجوع</button><div class="fg-h">${title}</div></div>`;

  function win(stars, key, again, msg) {
    best(key, stars); S.win();
    const ov = document.createElement('div'); ov.className = 'fg-ov';
    ov.innerHTML = `<div class="fg-win">${ART.orange(true).replace('<svg ', '<svg class="ch" ')}<h2>برافو! 🎉</h2><div class="fg-stars">${starsHtml(stars)}</div><div class="fg-note">${msg || ''}</div><div class="fg-row"><button class="fg-btn" id="fgAgain">العب تاني</button><button class="fg-btn s" id="fgHome">الرئيسية</button></div></div>`;
    app.appendChild(ov);
    ov.querySelector('#fgAgain').onclick = again; ov.querySelector('#fgHome').onclick = home;
    const top = app.querySelector('.fg-pill span'); if (top) top.textContent = AR(total());
  }
  function pop(x, y, txt, host) { const p = document.createElement('div'); p.className = 'fg-pop'; p.textContent = txt; p.style.left = x + 'px'; p.style.top = y + 'px'; host.appendChild(p); setTimeout(() => p.remove(), 700); }

  const says = ['يلا نلعب سوا!', 'أنا برتقالو، وده صاحبي موزو!', 'اختار لعبة وخلّينا نتسلى', 'مين يجمع نجوم أكتر؟', 'لعبة الذاكرة أحلى حاجة!'];
  function home() {
    frame(`<div class="fg-hero">${fruit('orange', true)}${fruit('banana', true)}${fruit('apple', true)}</div>
      <div class="fg-bubble">${says[Math.floor(Math.random() * says.length)]}</div>
      <div class="fg-menu">
        <button class="fg-card fg-k1" data-g="mem">${fruit('grapes')}ذاكرة الفواكه<small>${starsHtml(Math.max(store.get('mem0') || 0, store.get('mem1') || 0, store.get('mem2') || 0))}</small></button>
        <button class="fg-card fg-k2" data-g="catch">${fruit('banana')}اصطياد الفواكه<small>${starsHtml(store.get('catch') || 0)}</small></button>
        <button class="fg-card fg-k3" data-g="count">${fruit('strawberry')}كام فاكهة؟<small>${starsHtml(store.get('count') || 0)}</small></button>
        <button class="fg-card fg-k4" data-g="puz">${fruit('cherry')}لغز الصورة<small>${starsHtml(store.get('puz') || 0)}</small></button>
      </div>`);
    app.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { S.pop(); ({ mem: memMenu, catch: catchGame, count: countGame, puz: puzzle })[b.dataset.g](); }));
  }

  // ---- 1. memory ----
  function memMenu() {
    const L = [['سهل', 6, 'mem0'], ['وسط', 8, 'mem1'], ['صعب', 12, 'mem2']];
    frame(sub('ذاكرة الفواكه') + `<div class="fg-levels">${L.map((l, i) => `<button class="fg-lv" data-i="${i}">${l[0]} <span>${starsHtml(store.get(l[2]) || 0)}</span></button>`).join('')}</div><div class="fg-note">اقلب الكروت ولاقي كل فاكهة وصاحبتها</div>`);
    app.querySelectorAll('.fg-lv').forEach((b) => (b.onclick = () => { S.pop(); memGame(L[b.dataset.i]); }));
  }
  function memGame([name, n, key]) {
    const pairs = n / 2, picks = shuffle(FRUITS).slice(0, pairs), cards = shuffle(picks.concat(picks));
    const cols = n === 12 ? 4 : n === 8 ? 4 : 3;
    frame(sub('ذاكرة ' + name) + `<div class="fg-stat"><div class="fg-pill">حركات: <b id="fgMv">٠</b></div></div><div class="fg-grid" style="grid-template-columns:repeat(${cols},1fr);max-width:${cols === 3 ? 330 : 400}px">${cards.map((c, i) => `<button class="fg-mc" data-i="${i}"><div><i class="f">؟</i><i class="b">${fruit(c, false)}</i></div></button>`).join('')}</div>`);
    const btns = [...app.querySelectorAll('.fg-mc')]; let open = [], moves = 0, found = 0, lock = false;
    btns.forEach((b, i) => (b.onclick = () => {
      if (lock || b.classList.contains('on')) return;
      b.classList.add('on'); S.flip(); open.push(i);
      if (open.length === 2) {
        moves++; app.querySelector('#fgMv').textContent = AR(moves); lock = true;
        const [a, c] = open;
        if (cards[a] === cards[c]) { found++; after(() => { btns[a].classList.add('done'); btns[c].classList.add('done'); S.good(); open = []; lock = false; if (found === pairs) after(() => win(moves <= pairs + 2 ? 3 : moves <= pairs * 2 ? 2 : 1, key, () => memGame([name, n, key]), `خلّصتها في ${AR(moves)} حركة`), 500); }, 350); }
        else after(() => { btns[a].classList.remove('on'); btns[c].classList.remove('on'); open = []; lock = false; }, 800);
      }
    }));
  }

  // ---- 2. catch ----
  function catchGame() {
    const pool = ['orange', 'banana', 'apple', 'strawberry', 'pear'];
    let target = pool[1], score = 0, hearts = 3, left = 40, over = false;
    frame(sub('اصطياد الفواكه') + `<div class="fg-target">اصطاد: <span id="fgT">${fruit(target, false)}</span> <b id="fgTn">${NAMES[target]}</b></div><div class="fg-stat"><div class="fg-pill">⭐ <b id="fgSc">٠</b></div><div class="fg-pill">⏱ <b id="fgTm">${AR(left)}</b></div><div class="fg-pill" id="fgHt">❤️❤️❤️</div></div><div class="fg-field" id="fgF"></div><div class="fg-note">دوس على الفاكهة المطلوبة بس!</div>`);
    const F = app.querySelector('#fgF'); const items = [];
    const setTarget = () => { app.querySelector('#fgT').innerHTML = fruit(target, false); app.querySelector('#fgTn').textContent = NAMES[target]; };
    const finish = () => { over = true; clear(); items.forEach((i) => i.el.remove()); win(score >= 14 ? 3 : score >= 8 ? 2 : 1, 'catch', catchGame, `جمعت ${AR(score)} فاكهة`); };
    let spawnAt = 0, last = performance.now(), tAcc = 0;
    function spawn() {
      const k = Math.random() < .45 ? target : pool[Math.floor(Math.random() * pool.length)];
      const el = document.createElement('button'); el.className = 'fg-fall'; el.innerHTML = fruit(k, false);
      const w = F.clientWidth || 320; const x = Math.random() * (w - 64);
      const it = { el, k, x, y: -70, v: 70 + Math.random() * 50 + score * 2 }; items.push(it); el.style.left = x + 'px'; el.style.top = '-70px'; F.appendChild(el);
      el.onpointerdown = (e) => {
        e.preventDefault(); if (over || it.dead) return; it.dead = true;
        if (k === target) { score++; S.pop(Math.min(score, 8)); pop(it.x + 10, it.y, '+١', F); app.querySelector('#fgSc').textContent = AR(score); if (score % 4 === 0) { target = pool[Math.floor(Math.random() * pool.length)]; setTarget(); S.good(); } }
        else { hearts--; S.bad(); pop(it.x + 10, it.y, '💔', F); app.querySelector('#fgHt').textContent = '❤️'.repeat(hearts) + '🖤'.repeat(3 - hearts); if (hearts <= 0) { finish(); return; } }
        el.remove();
      };
    }
    function loop(now) {
      if (over) return; const dt = Math.min(.05, (now - last) / 1000); last = now; const H = F.clientHeight || 380;
      tAcc += dt; if (tAcc >= 1) { tAcc -= 1; left--; app.querySelector('#fgTm').textContent = AR(left); if (left <= 0) { finish(); return; } }
      spawnAt -= dt; if (spawnAt <= 0) { spawn(); spawnAt = .8 + Math.random() * .5; }
      for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; if (it.dead) { items.splice(i, 1); continue; } it.y += it.v * dt; it.el.style.top = it.y + 'px'; if (it.y > H) { it.el.remove(); items.splice(i, 1); } }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame((t) => { last = t; loop(t); });
  }

  // ---- 3. count ----
  function countGame() {
    let q = 0, wrong = 0; const Q = 8;
    function next() {
      if (q >= Q) return win(wrong === 0 ? 3 : wrong <= 2 ? 2 : 1, 'count', countGame, wrong ? `غلطت ${AR(wrong)} مرة` : 'كله صح!');
      const k = FRUITS[Math.floor(Math.random() * FRUITS.length)], n = 1 + Math.floor(Math.random() * 9);
      let o = new Set([n]); while (o.size < 3) { const d = Math.max(1, Math.min(10, n + Math.floor(Math.random() * 5) - 2)); o.add(d); } o = shuffle([...o]);
      frame(sub(`سؤال ${AR(q + 1)} من ${AR(Q)}`) + `<div class="fg-bubble">كام ${NAMES[k]} هنا؟</div><div class="fg-q">${Array.from({ length: n }, () => fruit(k, false)).join('')}</div><div class="fg-opts">${o.map((v) => `<button class="fg-opt" data-v="${v}">${AR(v)}</button>`).join('')}</div>`);
      let busy = false;
      app.querySelectorAll('.fg-opt').forEach((b) => (b.onclick = () => {
        if (busy) return; const v = +b.dataset.v;
        if (v === n) { busy = true; b.classList.add('ok'); S.good(); q++; after(next, 700); } else { b.classList.add('no'); wrong++; S.bad(); }
      }));
    }
    next();
  }

  // ---- 4. slide puzzle ----
  function puzzle() {
    const N = 3; let tiles = [...Array(9).keys()], blank = 8, moves = 0, showing = false;
    const swapAt = (i) => { [tiles[i], tiles[blank]] = [tiles[blank], tiles[i]]; blank = i; };
    const nb = (i) => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter((x) => x >= 0 && x < 9);
    let prev = -1; for (let s = 0; s < 80; s++) { const c = nb(blank).filter((x) => x !== prev); const m = c[Math.floor(Math.random() * c.length)]; prev = blank; swapAt(m); }
    if (tiles.every((t, i) => t === i)) swapAt(nb(blank)[0]);
    const view = (t) => scene(`${(t % 3) * 100} ${Math.floor(t / 3) * 100} 100 100`);
    function draw() {
      frame(sub('لغز الصورة') + `<div class="fg-stat"><div class="fg-pill">حركات: <b>${AR(moves)}</b></div></div><div class="fg-pz">${tiles.map((t, i) => `<button class="fg-pt ${t === 8 ? 'e' : ''}" data-i="${i}">${t === 8 && !showing ? '' : view(t)}</button>`).join('')}</div><div class="fg-row"><button class="fg-btn s" id="fgPeek">شوف الصورة</button></div><div class="fg-note">رتّب القطع عشان الصورة تكمل. دوس على القطعة جنب الفراغ</div>`);
      app.querySelector('#fgPeek').onclick = () => { S.pop(); showPeek(); };
      app.querySelectorAll('.fg-pt').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i; if (!nb(blank).includes(i)) return; swapAt(i); moves++; S.slide(); draw();
        if (tiles.every((t, j) => t === j)) { showing = true; draw(); after(() => win(moves <= 40 ? 3 : moves <= 90 ? 2 : 1, 'puz', puzzle, `خلّصتها في ${AR(moves)} حركة`), 600); }
      }));
    }
    function showPeek() {
      const ov = document.createElement('div'); ov.className = 'fg-ov'; ov.innerHTML = `<div class="fg-win"><div style="border-radius:16px;overflow:hidden">${scene('0 0 300 300')}</div><div class="fg-row"><button class="fg-btn" id="fgOk">تمام</button></div></div>`;
      app.appendChild(ov); ov.querySelector('#fgOk').onclick = () => ov.remove();
    }
    draw();
  }

  const first = () => { if (soundOn) startMusic(); };
  app.addEventListener('pointerdown', first, { once: true });
  home();
  return () => { clear(); stopMusic(); };
      }
