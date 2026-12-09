import { sfx, unlockAudio, isMuted, setMuted } from '../../ep2/js/audio.js';
import { A, KEY, PEOPLE, SUSPECTS, MARKS, EVIDENCE, EV_ORDER, PROLOGUE, OBJECTIVES, ROOMS, NPC_TALK, FINAL, ENDING, EPILOGUE_LOCK, EPILOGUE_END, RESULT_NOTE } from './data.js';

const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------------- 저장 (이 기기에만) ---------------- */
function fresh() {
  return { avatar: null, stage: 0, evidence: [], marks: {}, memos: {}, seen: {}, hints: 0, hintLv: {}, intro: {}, elapsed: 0, pos: null, done: false, prologue: false };
}
let S = fresh();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') return Object.assign(fresh(), s); } catch (e) {} return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------------- 화면 전환 ---------------- */
let current = 'scr-title';
let busy = false;
async function go(id, setup) {
  sfx.whoosh();
  const fade = $('fade');
  fade.classList.add('on');
  await wait(460);
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  current = id;
  if (setup) await setup();
  if (id !== 'scr-room') hideNpc3d();
  if (id === 'scr-world') { ensureWorld().then(w => { if (w) { w.start(); w.resize(); } }); } else if (world) world.stop();
  await wait(80);
  fade.classList.remove('on');
  await wait(420);
}

function hideNpc3d() { import('./roomnpc.js?v=2').then(m => m.hideRoomNpc()).catch(() => {}); }

/* ---------------- 대화 ---------------- */
let dlgResolve = null, typing = null;
function portraitOf(who) { return who === 'player' ? PEOPLE[S.avatar || 'girl'] : PEOPLE[who] || PEOPLE.narr; }
function typeLine(line) {
  return new Promise(resolve => {
    const p = portraitOf(line.who);
    document.querySelector('#dialog .portrait').classList.toggle('empty', !p.img);
    if (p.img) $('dlg-img').src = p.img;
  else $('dlg-img').removeAttribute('src');
  $('dlg-img').style.display = p.img ? '' : 'none';
    $('dlg-name').textContent = p.name; $('dlg-name').style.display = p.name ? '' : 'none';
    const el = $('dlg-text'); el.textContent = '';
    $('dialog').classList.remove('hidden');
    const text = line.text; let i = 0;
    const iv = setInterval(() => {
      i++; el.textContent = text.slice(0, i);
      if (i % 2 === 0 && text[i - 1] !== ' ') sfx.blip(p.pitch || 1);
      if (i >= text.length) { clearInterval(iv); if (typing && typing.iv === iv) typing = null; }
    }, 30);
    typing = { iv, finish() { clearInterval(iv); el.textContent = text; typing = null; } };
    dlgResolve = resolve;
  });
}
function dialogTap() {
  if (typing) { typing.finish(); return; }
  if (dlgResolve) { const r = dlgResolve; dlgResolve = null; sfx.tap(); r(); }
}
async function say(lines) {
  for (const line of lines) {
    if (line.sfx && sfx[line.sfx]) sfx[line.sfx]();
    if (line.letter) { $('dialog').classList.add('hidden'); await showLetter(line.letter); continue; }
    await typeLine(line);
  }
  $('dialog').classList.add('hidden');
}

/* ---------------- 편지·패널·카드 ---------------- */
function showLetter(text) {
  return new Promise(res => {
    sfx.page();
    $('letter-text').textContent = text;
    const ov = $('letter'); ov.classList.remove('hidden');
    const close = () => { ov.removeEventListener('click', close); ov.classList.add('hidden'); sfx.page(); res(); };
    setTimeout(() => ov.addEventListener('click', close), 300);
  });
}
let panelClose = null;
function showPanel(html, mount) {
  return new Promise(res => {
    sfx.page();
    $('panel-body').innerHTML = html;
    $('panel').classList.remove('hidden');
    if (mount) mount($('panel-body'));
    panelClose = () => { $('panel').classList.add('hidden'); panelClose = null; sfx.page(); res(); };
  });
}
function showCard(id, head = '증거 획득!') {
  return new Promise(res => {
    const e = EVIDENCE[id]; sfx.event();
    document.querySelector('#cardpop .cp-head').textContent = head;
    $('cp-img').src = e.icon; $('cp-name').textContent = e.name; $('cp-text').textContent = e.text;
    const ov = $('cardpop'); ov.classList.remove('hidden');
    const close = () => { ov.removeEventListener('click', close); ov.classList.add('hidden'); sfx.tap(); res(); };
    setTimeout(() => ov.addEventListener('click', close), 400);
  });
}
let toastT = 0;
function toast(msg, ms = 2400) {
  const t = $('toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms);
}

/* ---------------- 자물쇠 ----------------
   type: cards(카드 고르기) · match(짝 맞추기) · order(순서 맞추기) · keypad(숫자) · combo(순서 → 숫자) */
function openLock(spec, { onHint } = {}) {
  return new Promise(res => {
    sfx.page();
    const box = $('lockbox');
    const steps = spec.type === 'combo' ? spec.steps : [spec];
    let si = 0;
    let finished = false, passing = false;
    const done = ok => { finished = true; $('lock').classList.add('hidden'); res(ok); };
    $('lk-x').onclick = () => { sfx.tap(); done(false); };
    const hintBtn = () => onHint ? `<button class="btn lk-hint" data-hint>💡 히로에게 힌트 듣기</button>` : '';
    async function hint() { sfx.tap(); $('lock').classList.add('hidden'); await onHint(); $('lock').classList.remove('hidden'); }
    function wrong(msg) {
      sfx.wrong(); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      toast(msg || (onHint ? '자물쇠가 꿈쩍도 안 해요. 💡 힌트를 들어 볼까요?' : '다시 생각해 봐요!'));
    }
    async function pass() {
      if (passing || finished) return;
      passing = true;
      sfx.unlock(); box.classList.remove('unlocked'); void box.offsetWidth; box.classList.add('unlocked');
      await wait(700); box.classList.remove('unlocked');
      passing = false;
      if (finished) return;
      if (si < steps.length - 1) { si++; toast('1단계 성공! 이제 숫자를 넣어요'); show(); } else done(true);
    }
    function head(st) {
      $('lk-title').textContent = spec.type === 'combo' ? spec.title : st.title;
      $('lk-q').textContent = st.q;
      const stepsEl = $('lk-steps');
      if (spec.type === 'combo') {
        stepsEl.classList.remove('hidden');
        stepsEl.innerHTML = steps.map((s, i) => `<span class="${i < si ? 'done' : i === si ? 'now' : ''}">${s.title}${i < si ? ' ✔' : ''}</span>`).join('<span>→</span>');
      } else stepsEl.classList.add('hidden');
    }
    function bindHint() { const b = $('lk-foot').querySelector('[data-hint]'); if (b) b.onclick = hint; }
    function show() {
      const st = steps[si]; head(st);
      ({ cards: lockCards, match: lockMatch, order: lockOrder, keypad: lockKeypad })[st.type](st);
    }
    // 카드 고르기
    function lockCards(st) {
      let sel = [];
      const draw = () => {
        $('lk-body').innerHTML = `<div class="cgrid">${st.items.map(it => `<button class="card ${it.img ? '' : 'text'} ${sel.includes(it.id) ? 'on' : ''}" data-id="${it.id}">${it.img ? `<img src="${it.img}" alt="">` : ''}<span>${it.label}</span></button>`).join('')}</div>`;
        $('lk-foot').innerHTML = `<div class="lk-count">${sel.length} / ${st.pick}</div><button class="btn gold big" data-ok ${sel.length === st.pick ? '' : 'disabled'}>확인</button>${hintBtn()}`;
        $('lk-body').querySelectorAll('.card').forEach(b => b.onclick = () => {
          const id = b.dataset.id;
          if (sel.includes(id)) sel = sel.filter(x => x !== id);
          else if (sel.length < st.pick) sel.push(id); else { toast(`${st.pick}장까지 고를 수 있어요`); return; }
          sfx.key(); draw();
        });
        $('lk-foot').querySelector('[data-ok]').onclick = () => {
          const ok = st.answer.every(a => sel.includes(a));
          if (ok) pass(); else wrong();
        };
        bindHint();
      };
      draw();
    }
    // 짝 맞추기: 왼쪽 → 오른쪽 차례로 눌러 줄로 이어요
    function lockMatch(st) {
      const links = {}; let pickL = null;
      const draw = () => {
        $('lk-body').innerHTML = `<div class="match"><svg id="mt-svg"></svg>
          <div class="mcol l">${st.left.map(it => `<button class="mcard ${pickL === it.id ? 'sel' : ''} ${links[it.id] ? 'linked' : ''}" data-l="${it.id}">${it.img ? `<img src="${it.img}" alt="">` : ''}<span>${it.label}</span><i class="dot"></i></button>`).join('')}</div>
          <div class="mcol r">${st.right.map(it => `<button class="mcard ${Object.values(links).includes(it.id) ? 'linked' : ''}" data-r="${it.id}"><i class="dot"></i>${it.img ? `<img src="${it.img}" alt="">` : ''}<span>${it.label}</span></button>`).join('')}</div></div>`;
        const n = Object.keys(links).length;
        $('lk-foot').innerHTML = `<div class="lk-count">${n} / ${st.left.length}</div><button class="btn ghost" data-reset>다시 잇기</button><button class="btn gold big" data-ok ${n === st.left.length ? '' : 'disabled'}>확인</button>${hintBtn()}`;
        $('lk-body').querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
          const id = b.dataset.l; sfx.tap();
          if (links[id]) { delete links[id]; pickL = id; } else pickL = pickL === id ? null : id;
          draw();
        });
        $('lk-body').querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
          const id = b.dataset.r;
          if (!pickL) { toast('왼쪽 카드를 먼저 눌러요'); return; }
          for (const k of Object.keys(links)) if (links[k] === id) delete links[k];
          links[pickL] = id; pickL = null; sfx.key(); draw();
        });
        $('lk-foot').querySelector('[data-reset]').onclick = () => { for (const k of Object.keys(links)) delete links[k]; pickL = null; sfx.tap(); draw(); };
        $('lk-foot').querySelector('[data-ok]').onclick = () => {
          const ok = Object.entries(st.answer).every(([l, r]) => links[l] === r);
          if (ok) pass(); else wrong();
        };
        bindHint();
        requestAnimationFrame(lines);
      };
      function lines() {
        const svg = $('mt-svg'); if (!svg) return;
        const base = svg.getBoundingClientRect();
        svg.innerHTML = Object.entries(links).map(([l, r]) => {
          const a = $('lk-body').querySelector(`[data-l="${l}"] .dot`).getBoundingClientRect();
          const b = $('lk-body').querySelector(`[data-r="${r}"] .dot`).getBoundingClientRect();
          const x1 = a.left + a.width / 2 - base.left, y1 = a.top + a.height / 2 - base.top, x2 = b.left + b.width / 2 - base.left, y2 = b.top + b.height / 2 - base.top;
          const mx = (x1 + x2) / 2;
          return `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" stroke="#3fd0bd" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        }).join('');
      }
      draw();
    }
    // 순서 맞추기: 누른 순서대로 아래 칸 1~4에 들어가요
    function lockOrder(st) {
      let seq = [];
      const isCard = st.items.some(it => it.img && it.img.includes('/cards/') && !it.img.includes('order'));
      const draw = () => {
        $('lk-body').innerHTML = `<div class="ogrid">${st.items.map(it => `<button class="ocard ${isCard ? 'cardimg' : ''} ${seq.includes(it.id) ? 'used' : ''}" data-id="${it.id}"><img src="${it.img}" alt=""><span>${it.label}</span></button>`).join('')}</div>
          <div class="oslots">${st.items.map((_, i) => { const it = st.items.find(x => x.id === seq[i]);
            return `<div class="oslot ${isCard ? 'cardimg' : ''}"><div class="n">${i + 1}</div><div class="c">${it ? `<img src="${it.img}" alt="">${it.label}` : ''}</div></div>`; }).join('')}</div>`;
        $('lk-foot').innerHTML = `<button class="btn ghost" data-undo ${seq.length ? '' : 'disabled'}>↩ 되돌리기</button><button class="btn gold big" data-ok ${seq.length === st.items.length ? '' : 'disabled'}>확인</button>${hintBtn()}`;
        $('lk-body').querySelectorAll('.ocard').forEach(b => b.onclick = () => { seq.push(b.dataset.id); sfx.key(); draw(); });
        $('lk-foot').querySelector('[data-undo]').onclick = () => { seq.pop(); sfx.tap(); draw(); };
        $('lk-foot').querySelector('[data-ok]').onclick = () => {
          const ok = st.answer.every((a, i) => seq[i] === a);
          if (ok) pass(); else { wrong(); seq = []; draw(); }
        };
        bindHint();
      };
      draw();
    }
    // 숫자 키패드
    function lockKeypad(st) {
      const len = st.slots[0].len; let val = '';
      const s0 = st.slots[0];
      const draw = () => {
        $('lk-body').innerHTML = `<div class="kp-slots"><div class="slot">${s0.label ? `<div class="lab">${s0.label}</div>` : ''}
          <div class="kp-digits">${Array.from({ length: len }, (_, i) => `<div class="val ${i === val.length ? 'cur' : ''}">${val[i] || ''}</div>`).join('')}</div>
          ${s0.suffix ? `<div class="suf">${s0.suffix}</div>` : ''}</div></div>
          <div class="kp-keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map(k => `<button class="${k === 'del' ? 'del' : k === 'ok' ? 'ok' : ''}" data-k="${k}">${k === 'del' ? '지움' : k === 'ok' ? '확인' : k}</button>`).join('')}</div>`;
        $('lk-foot').innerHTML = hintBtn();
        $('lk-body').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
          const k = b.dataset.k;
          if (k === 'del') { sfx.key(); val = val.slice(0, -1); draw(); return; }
          if (k === 'ok') {
            if (val.length < len) { sfx.wrong(); toast('칸을 모두 채워 주세요'); return; }
            if (Number(val) === st.answer[0]) pass(); else { wrong(); val = ''; draw(); }
            return;
          }
          if (val.length >= len) val = '';
          val += k; sfx.key(); draw();
        });
        bindHint();
      };
      draw();
    }
    show();
    $('lock').classList.remove('hidden');
  });
}

/* ---------------- 증거 수첩 (용의자는 자동으로 지우지 않아요) ---------------- */
function markOf(id) { return S.marks[id] || ''; }
function openNotebook() {
  sfx.page();
  renderNotebook();
  $('notebook').classList.remove('hidden');
  const f = $('nb-flip'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
}
function renderNotebook() {
  $('nb-ev').innerHTML = EV_ORDER.map(id => {
    const has = S.evidence.includes(id), e = EVIDENCE[id];
    return `<button class="ev ${has ? '' : 'empty'}" data-ev="${has ? id : ''}"><img src="${e.icon}" alt="">${has ? e.name : '???'}</button>`;
  }).join('');
  $('nb-sus').innerHTML = SUSPECTS.map(s => {
    const m = markOf(s.id), memo = (S.memos[s.id] || []).length;
    return `<button class="sus ${m ? 'm-' + m : ''}" data-sus="${s.id}">${m ? `<span class="tag">${MARKS[m].tag}</span>` : ''}${memo ? '<span class="memo">📌</span>' : ''}<img src="${PEOPLE[s.id].img}" alt="">${s.name}</button>`;
  }).join('');
  $('nb-ev').querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { if (b.dataset.ev) showCard(b.dataset.ev, '증거 카드'); });
  $('nb-sus').querySelectorAll('[data-sus]').forEach(b => b.onclick = () => openSuspect(b.dataset.sus));
}
function openSuspect(id) {
  const s = SUSPECTS.find(x => x.id === id);
  const memos = S.memos[id] || [];
  showPanel(`<h3>${s.name} <span style="font-size:18px;color:#6a809a">${s.job}</span></h3>
    <div style="display:flex;gap:18px;align-items:flex-end;flex-wrap:wrap"><img src="${PEOPLE[s.id].img}" style="height:200px">
    <div style="flex:1;min-width:240px;font-size:19px;line-height:1.7">
      <div><b>사건 날 밤의 주장</b><br>${s.claim}</div>
      <div><b>겉모습</b> ${s.look}</div>
      ${memos.length ? `<ul class="memo-list">${memos.map(m => `<li>📌 ${m}</li>`).join('')}</ul>` : ''}
    </div></div>
    <div style="margin-top:14px;font-family:Jua;font-size:20px;color:#1f2f5a">탐정의 판단 (내가 직접 표시해요)</div>
    <div class="mark-row">${Object.entries(MARKS).filter(([k]) => k).concat([['', MARKS['']]]).map(([k, v]) => `<button data-m="${k}" class="${markOf(id) === k ? 'on' : ''}">${k === 'sus' ? '🔴 ' : k === 'alibi' ? '🟢 ' : k === 'unk' ? '❔ ' : ''}${v.label}</button>`).join('')}</div>`,
  body => body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
    S.marks[id] = b.dataset.m; save(); sfx.key();
    body.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b));
    renderNotebook();
  }));
}

/* ---------------- 시간 ---------------- */
function fmt(sec) { sec = Math.max(0, Math.floor(sec)); return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
setInterval(() => {
  if (current === 'scr-title' || current === 'scr-select' || S.done) return;
  if (document.hidden) return;
  S.elapsed++;
  const left = fmt(40 * 60 - S.elapsed);
  $('hud-timer').textContent = left; $('room-timer').textContent = left;
  if (S.elapsed % 5 === 0) { if (world && current === 'scr-world') S.pos = world.getPos(); save(); }
}, 1000);

/* ---------------- 3D 복도 ---------------- */
let world = null, worldPromise = null, near = null;
function ensureWorld() {
  if (worldPromise) return worldPromise;
  worldPromise = import('./world.js').then(({ createWorld }) => {
    world = createWorld($('world'), { avatar: S.avatar || 'girl', onNear: n => { near = n; renderAct(); renderArrive(); }, onStep: () => sfx.step() });
    world.setStage(S.stage);
    if (S.pos) world.setPos(S.pos.x, S.pos.z);
    return world;
  }).catch(() => {
    $('world').classList.add('hidden');
    $('joy').classList.add('hidden');
    $('world-flat').classList.remove('hidden');
    return null;
  });
  return worldPromise;
}
function renderArrive() {
  const box = $('arrive');
  if (!near || near.npc || current !== 'scr-world') { box.classList.remove('on'); return; }
  let img, no, name, sub, state, locked;
  if (near.id === 'lobby') { img = A + 'art/lobby.webp'; no = '출발한 곳'; name = '로비'; sub = '고려 기록 특별전 입구 · 기념품점'; state = '★ 출발'; locked = false; }
  else {
    const room = ROOMS[near.id];
    img = room.bg; no = `${room.no}번 방`; name = room.name; sub = room.sub;
    locked = !near.open; state = locked ? '🔒 잠김' : (S.stage > room.stage ? '✅ 해결' : '🔓 열림');
  }
  $('arr-img').src = img; $('arr-no').textContent = no; $('arr-name').textContent = name; $('arr-sub').textContent = sub;
  const st = $('arr-state'); st.textContent = state; st.classList.toggle('locked', locked);
  box.classList.remove('on'); void box.offsetWidth; box.classList.add('on');
  sfx.arrive();
}
function renderHud() {
  $('hud-obj').textContent = '🎯 ' + OBJECTIVES[Math.min(S.stage, OBJECTIVES.length - 1)];
  renderAct();
}
function renderAct() {
  const b = $('act');
  if (S.stage >= 5 && !S.done && !(near && near.npc)) { b.textContent = '🕵️ 최종 추리하기'; b.className = 'act'; b.onclick = () => { sfx.tap(); goFinal(); }; return; }
  if (!near) { b.className = 'act hidden'; $('hud-loc-text').textContent = '특별전 복도'; return; }
  if (near.npc) {
    $('hud-loc-text').textContent = near.label + ' 옆';
    b.textContent = '💬 말 걸기: ' + near.label; b.className = 'act';
    b.onclick = () => { sfx.tap(); say(NPC_TALK[near.npc](S.stage)); };
    return;
  }
  $('hud-loc-text').textContent = near.label + ' 앞';
  if (near.id === 'lobby') {
    b.textContent = '🔍 특별전 현수막 보기'; b.className = 'act';
    b.onclick = () => { sfx.tap(); say([{ who: 'hiro', text: '고려 기록 특별전이에요. 1번 고려 건국관부터 연등이 켜진 순서대로 찾아가요!' }]); };
    return;
  }
  const room = ROOMS[near.id];
  if (near.open) {
    const solved = S.stage > room.stage;
    b.textContent = '🚪 들어가기: ' + room.no + ' ' + room.name + (solved ? ' ✅' : '');
    b.className = 'act'; b.onclick = () => { sfx.tap(); enterRoom(near.id); };
  } else {
    b.textContent = `🔒 ${room.no} ${room.name}`; b.className = 'act locked';
    b.onclick = () => { sfx.wrong(); say([{ who: 'hiro', text: `아직 잠겨 있어요. 괴도가 차례로 열라고 했죠? 먼저 ${OBJECTIVES[S.stage].replace('해요', '하면')} 열릴 거랄까?` }]); };
  }
}
async function toWorld(placeId) {
  await go('scr-world', async () => {
    const w = await ensureWorld();
    if (w) {
      w.setStage(S.stage);
      if (placeId) w.placeAt(placeId);
    } else {
      renderMap($('world-flat'), false);
    }
    renderHud();
  });
  if (world) S.pos = world.getPos();
  save();
}

// 조이스틱 · 바닥 누르기 · 키보드
(function joystick() {
  const joy = $('joy'), knob = joy.querySelector('.joy-knob'); let id = null;
  function move(e) {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width * 0.36;
    let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; world && world.setInput(dx / R, dy / R);
  }
  joy.addEventListener('pointerdown', e => { unlockAudio(); id = e.pointerId; joy.setPointerCapture(id); move(e); });
  joy.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
  const end = e => { if (e.pointerId !== id) return; id = null; knob.style.transform = ''; world && world.setInput(0, 0); };
  joy.addEventListener('pointerup', end); joy.addEventListener('pointercancel', end);
  const cv = $('world'); let down = null;
  cv.addEventListener('pointerdown', e => { unlockAudio(); down = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12 && world) world.tap(e.clientX, e.clientY); down = null; });
  const keys = new Set();
  const upd = () => { if (!world) return; let x = 0, z = 0; if (keys.has('ArrowLeft') || keys.has('a')) x--; if (keys.has('ArrowRight') || keys.has('d')) x++; if (keys.has('ArrowUp') || keys.has('w')) z--; if (keys.has('ArrowDown') || keys.has('s')) z++; world.setInput(x, z); };
  addEventListener('keydown', e => { if (current !== 'scr-world') return; keys.add(e.key); upd(); if (e.key === ' ' || e.key === 'Enter') { const b = $('act'); if (!b.classList.contains('hidden')) b.click(); } });
  addEventListener('keyup', e => { keys.delete(e.key); upd(); });
})();

/* ---------------- 방 ---------------- */
let roomId = null;
async function enterRoom(id) {
  const room = ROOMS[id];
  if (busy || !room || S.stage < room.stage) return;
  busy = true; roomId = id;
  if (world) { S.pos = world.getPos(); save(); }
  await go('scr-room', () => new Promise(res => {
    const img = $('room-bg'); img.onload = res; img.onerror = res; img.src = room.bg;
    $('room-loc').innerHTML = `<span class="pin">📍</span>${room.no} ${room.name} · ${room.sub}`;
    const npc = $('room-npc'), cv = $('room-npc3d');
    npc.classList.add('hidden'); cv.classList.add('hidden');
    if (room.npc) {
      const { who, x, y, h, yaw } = room.npc;
      // Keep the source illustration visible until the model has loaded.
      npc.alt = PEOPLE[who].name;
      npc.src = `${A}sprites/${who}-front.webp`;
      npc.style.left = x + '%'; npc.style.top = y + '%'; npc.style.height = h + '%';
      npc.classList.remove('hidden');
      cv.style.left = x + '%'; cv.style.top = y + '%'; cv.style.height = (h * 1.25) + '%';
      cv.style.visibility = 'hidden';
      cv.classList.remove('hidden');
      cv.setAttribute('aria-label', PEOPLE[who].name + '에게 말 걸기');
      import('./roomnpc.js?v=2').then(module => {
        if (current !== 'scr-room' || roomId !== id) return;
        return module.showRoomNpc(cv, `${A}models/${who}.glb`, { yaw: yaw ?? .31 });
      }).then(ready => {
        if (!ready || current !== 'scr-room' || roomId !== id) return;
        npc.classList.add('hidden');
        cv.style.visibility = '';
      }).catch(() => {
        if (current !== 'scr-room' || roomId !== id) return;
        cv.classList.add('hidden');
        cv.style.visibility = '';
      });
    }
    renderHotspots();
    renderLockBtn();
  }));
  busy = false;
  if (!S.intro[id]) {
    S.intro[id] = true; save();
    await showLetter(room.letter);
    await say(room.intro);
  }
}
function renderLockBtn() {
  const room = ROOMS[roomId], solved = S.stage > room.stage;
  $('room-lock').textContent = solved ? '✅ 자물쇠 열림' : '🔒 자물쇠 열기';
  $('room-lock').disabled = solved;
}
function renderHotspots() {
  const room = ROOMS[roomId]; const seen = S.seen[roomId] || {};
  $('room-hotspots').innerHTML = room.hotspots.map(h =>
    `<button class="hot ${seen[h.id] ? 'seen' : ''} ${h.y > 78 ? 'up' : ''}" style="left:${h.x}%;top:${h.y}%" data-h="${h.id}">${h.action === 'lock' ? '🔒' : '🔍'}<span class="lab">${h.label}</span></button>`).join('');
  $('room-hotspots').querySelectorAll('.hot').forEach(b => b.onclick = () => { unlockAudio(); hotspot(b.dataset.h); });
}
async function hotspot(hid) {
  const room = ROOMS[roomId]; const h = room.hotspots.find(x => x.id === hid);
  const solved = S.stage > room.stage;
  S.seen[roomId] = S.seen[roomId] || {}; S.seen[roomId][hid] = true; save();
  sfx.tap(); renderHotspots();
  if (h.say) return say(h.say);
  if (h.action === 'lock') return tryLock();
  if (!solved && h.before) return say([{ who: 'hiro', text: h.before }]);
  if (solved && h.after) {
    const evs = [h.after.ev, h.after.also].filter(Boolean);
    return showPanel(`<h3>🔍 ${h.label}</h3>${evs.map(id => `<div class="evshow"><img src="${EVIDENCE[id].icon}" alt=""><b>${EVIDENCE[id].name}</b><p>${EVIDENCE[id].text}</p></div>`).join('')}`);
  }
}
async function roomHint(room) {
  const lv = S.hintLv[roomId] || 0;
  if (S.stage > room.stage) return say([{ who: 'hiro', text: '이 방의 자물쇠는 이미 열었어요! 복도로 나가서 다음 방으로 가 볼까요?' }]);
  const text = room.hints[Math.min(lv, room.hints.length - 1)];
  if (lv < room.hints.length) { S.hintLv[roomId] = lv + 1; S.hints++; save(); }
  return say([{ who: 'hiro', text: `힌트 ${Math.min(lv + 1, 3)}단계: ${text}` }]);
}
async function tryLock() {
  const room = ROOMS[roomId];
  if (S.stage > room.stage) { toast('이미 열린 자물쇠예요'); return; }
  const ok = await openLock(room.lock, { onHint: () => roomHint(room) });
  if (!ok) return;
  await solveRoom(room);
}
async function solveRoom(room) {
  S.stage = room.stage + 1;
  const earned = room.reward.filter(ev => !S.evidence.includes(ev));
  S.evidence.push(...earned);
  for (const [id, text] of Object.entries(room.memo || {})) { S.memos[id] = S.memos[id] || []; if (!S.memos[id].includes(text)) S.memos[id].push(text); }
  save(); renderLockBtn(); renderHotspots();
  await say(room.solved);
  for (const ev of earned) await showCard(ev);
  if (room.memoToast) { toast(room.memoToast, 3600); openNotebook(); await waitClose('notebook'); }
  if (room.no === 5) { await goFinal(); return; }
  toast('🚪 다음 방의 문이 열렸어요! 복도 연등도 켜졌어요');
  await toWorld(roomId);
}
function waitClose(id) { return new Promise(res => { const el = $(id); const iv = setInterval(() => { if (el.classList.contains('hidden')) { clearInterval(iv); res(); } }, 150); }); }

/* ---------------- 최종 추리 ---------------- */
let pickSus = null, pickEv = [];
async function goFinal() {
  if (world) world.stop();
  await go('scr-scene', () => { $('scene-bg').src = A + 'art/room5.webp'; });
  await say([{ who: 'hiro', text: '이제 범인을 밝힐 시간이에요! 수첩에 표시해 둔 걸 떠올려 보고, 범인 1명과 결정적 증거 3장을 골라 주세요… 할 수 있을 거랄까?' }]);
  openFinal();
}
function openFinal(keepSus = null) {
  pickSus = keepSus; pickEv = [];
  sfx.page();
  const draw = () => {
    $('fin-sus').innerHTML = SUSPECTS.map(s => { const m = markOf(s.id);
      return `<button class="pick ${pickSus === s.id ? 'on' : ''}" data-s="${s.id}"><img src="${PEOPLE[s.id].img}" alt="">${s.name}${m ? `<div style="font-size:12px;opacity:.8">${MARKS[m].label}</div>` : ''}</button>`; }).join('');
    $('fin-ev').innerHTML = EV_ORDER.filter(id => S.evidence.includes(id)).map(id => `<button class="pick ${pickEv.includes(id) ? 'on' : ''}" data-e="${id}"><img src="${EVIDENCE[id].icon}" alt="">${EVIDENCE[id].name}</button>`).join('');
    $('fin-slots').innerHTML = `<div class="fslot">${pickSus ? `<img src="${PEOPLE[pickSus].img}">` : '👤'}</div>` + [0, 1, 2].map(i => `<div class="fslot">${pickEv[i] ? `<img src="${EVIDENCE[pickEv[i]].icon}">` : '📄'}</div>`).join('');
    $('fin-submit').disabled = !(pickSus && pickEv.length === 3);
    $('fin-sus').querySelectorAll('[data-s]').forEach(b => b.onclick = () => { pickSus = b.dataset.s; sfx.tap(); draw(); });
    $('fin-ev').querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
      const id = b.dataset.e; sfx.tap();
      if (pickEv.includes(id)) pickEv = pickEv.filter(x => x !== id);
      else if (pickEv.length < 3) pickEv.push(id); else toast('증거는 3장까지 고를 수 있어요');
      draw();
    });
  };
  draw();
  $('final').classList.remove('hidden');
}
async function submitFinal() {
  $('final').classList.add('hidden');
  if (pickSus !== FINAL.culprit) {
    sfx.wrong();
    await say([{ who: 'hiro', text: FINAL.wrong[pickSus] }]);
    openFinal(); return;
  }
  if (!pickEv.every(e => FINAL.accept.includes(e))) {
    sfx.wrong();
    await say([{ who: 'hiro', text: FINAL.weak }]);
    openFinal(pickSus); return;
  }
  await playEnding();
}

/* ---------------- 엔딩 ---------------- */
async function playScenes(scenes) {
  for (const sc of scenes) {
    await go('scr-scene', () => new Promise(res => { const im = $('scene-bg'); im.onload = res; im.onerror = res; im.src = sc.bg; }));
    await say(sc.lines);
  }
}
async function playEnding() {
  await playScenes(ENDING);
  let tries = 0;
  for (;;) {
    const ok = await openLock(EPILOGUE_LOCK, { onHint: () => { S.hints++; save(); return say([{ who: 'hiro', text: EPILOGUE_LOCK.hints[Math.min(tries++, 2)] }]); } });
    if (ok) break;
  }
  await say(EPILOGUE_END);
  S.done = true; S.stage = 6; save();
  showResult();
}
function showResult() {
  sfx.fanfare();
  $('res-time').textContent = fmt(S.elapsed);
  $('res-hint').textContent = S.hints;
  if (RESULT_NOTE) document.querySelector('.res-note').innerHTML = RESULT_NOTE;
  $('res-msg').textContent = S.hints === 0 ? '힌트 없이 해결한 명탐정! 진짜를 알아보는 눈이 대단해요.' : S.hints <= 5 ? '히로와 함께 멋지게 해결했어요. 훌륭한 역사 탐정이에요!' : '끝까지 포기하지 않고 진실을 밝혔어요. 다음 사건에선 힌트를 줄여 볼까요?';
  $('result').classList.remove('hidden');
}

const mapPositions = {
  founding: [31, 30], society: [30, 73], khitan: [63, 30], trade: [63, 73], culture: [88, 54],
};
function renderMap(container, inPanel) {
  const rooms = Object.entries(ROOMS).map(([id, room]) => {
    const [x, y] = mapPositions[id];
    const locked = S.stage < room.stage;
    const status = locked ? '🔒' : S.stage > room.stage ? '✓' : '●';
    return `<button class="map-room" style="left:${x}%;top:${y}%" data-room="${id}" ${locked ? 'disabled' : ''} aria-label="${room.no}번 ${room.name} ${locked ? '잠김' : '들어가기'}">${room.no} ${status}<span>${room.name}</span></button>`;
  }).join('');
  const npcButtons = Object.keys(NPC_TALK).map(id => `<button class="btn ghost" data-npc="${id}">${PEOPLE[id].name}에게 말 걸기</button>`).join('');
  container.innerHTML = `<h3>고려 기록 특별전 지도</h3><div class="map-picture"><img src="${A}art/map.webp" alt="로비와 다섯 전시실이 있는 일자 복도">${rooms}</div>
    <p class="note">${OBJECTIVES[Math.min(S.stage, 6)]}</p><div class="map-npcs"><button class="btn ghost" data-lobby>로비 둘러보기</button>${npcButtons}${S.stage === 5 ? '<button class="btn gold" data-final>최종 추리하기</button>' : ''}</div>`;
  const run = action => { if (inPanel && panelClose) panelClose(); action(); };
  container.querySelectorAll('[data-room]').forEach(button => {
    button.onclick = () => run(() => enterRoom(button.dataset.room));
  });
  container.querySelectorAll('[data-npc]').forEach(button => {
    button.onclick = () => run(() => say(NPC_TALK[button.dataset.npc]()));
  });
  container.querySelector('[data-lobby]').onclick = () => run(() => showPanel(`<h3>로비</h3><img class="lobby-image" src="${A}art/lobby.webp" alt="기념품 수레와 난로가 있는 특별전 로비">`));
  const final = container.querySelector('[data-final]');
  if (final) final.onclick = () => run(goFinal);
}

/* ---------------- 시작 ---------------- */
async function newGame() { S = fresh(); save(); await go('scr-select'); }
async function pickAvatar(av) {
  S.avatar = av; save();
  if (world) world.setAvatar(av);
  await playScenes(PROLOGUE);
  S.prologue = true; save();
  await toWorld('lobby');
  const movement = world ? '조이스틱이나 바닥을 눌러서 움직여요. 지도에서도 방을 고를 수 있어요.' : '지도에서 가고 싶은 방을 골라요.';
  await say([{ who: 'hiro', text: movement + ' 범수 아저씨와 기념품점 까악 씨에게도 말을 걸어 보고, 1번 고려 건국관으로 가요!' }]);
}
async function continueGame() {
  if (!S.prologue) { await go('scr-select'); return; }
  if (S.stage >= 5) { await goFinal(); return; }
  await toWorld(S.pos ? null : 'lobby');
}

/* ---------------- 이벤트 연결 ---------------- */
function bind() {
  document.addEventListener('pointerdown', unlockAudio, { capture: true });
  $('dialog').addEventListener('click', dialogTap);
  $('panel-x').onclick = () => panelClose && panelClose();
  $('panel').addEventListener('click', e => { if (e.target.id === 'panel') panelClose && panelClose(); });
  $('nb-x').onclick = () => { sfx.page(); $('notebook').classList.add('hidden'); };
  $('notebook').addEventListener('click', e => { if (e.target.id === 'notebook') { sfx.page(); $('notebook').classList.add('hidden'); } });
  $('btn-note').onclick = $('room-note').onclick = () => openNotebook();
  $('btn-hint').onclick = () => { sfx.tap(); const room = Object.values(ROOMS).find(r => r.stage === S.stage);
    say([{ who: 'hiro', text: S.stage >= 5 ? '모든 문을 열었어요! 아래의 최종 추리하기 버튼을 눌러요.' : `지금 할 일: ${OBJECTIVES[S.stage]}. 괴도 말대로 오래된 시대부터예요. ${room ? room.no + '번 표지판을 찾아봐요!' : ''}` }]); };
  $('room-hint').onclick = () => { sfx.tap(); roomHint(ROOMS[roomId]); };
  $('room-lock').onclick = () => { sfx.tap(); tryLock(); };
  $('room-exit').onclick = () => { sfx.tap(); toWorld(null); };
  $('room-npc3d').onclick = () => { const r = ROOMS[roomId]; if (r && r.talk) { sfx.tap(); say(r.talk); } };
  $('room-npc3d').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('room-npc3d').click(); } };
  $('room-npc').onclick = () => { const r = ROOMS[roomId]; if (r && r.talk) { sfx.tap(); say(r.talk); } };
  $('btn-mute').onclick = () => { setMuted(!isMuted()); $('btn-mute').textContent = isMuted() ? '🔇' : '🔊'; };
  $('btn-mute').textContent = isMuted() ? '🔇' : '🔊';
  $('btn-map').onclick = () => showPanel('', el => renderMap(el, true));
  $('btn-new').onclick = () => { unlockAudio(); sfx.tap(); newGame(); };
  $('btn-continue').onclick = () => { unlockAudio(); sfx.tap(); continueGame(); };
  document.querySelectorAll('.sel-card').forEach(c => c.onclick = () => { unlockAudio(); sfx.event(); pickAvatar(c.dataset.av); });
  $('fin-submit').onclick = () => { sfx.tap(); submitFinal(); };
  $('fin-x').onclick = () => { sfx.page(); $('final').classList.add('hidden'); if (current !== 'scr-world') toWorld('culture'); };
  $('res-again').onclick = () => { sfx.tap(); $('result').classList.add('hidden'); newGame(); };
  addEventListener('resize', () => { if (!$('lock').classList.contains('hidden')) { const svg = $('mt-svg'); if (svg) svg.innerHTML = ''; } });
}

bind();
const saved = load();
if (saved && saved.avatar && !saved.done) { S = saved; $('btn-continue').classList.remove('hidden'); }
setTimeout(() => {
  [...Object.values(ROOMS).map(r => r.bg), A + 'art/lobby.webp', A + 'art/map.webp', A + 'art/ending.webp', ...Object.values(EVIDENCE).map(e => e.icon), ...Object.values(PEOPLE).filter(p => p.img).map(p => p.img)]
    .forEach(src => { const i = new Image(); i.src = src; });
}, 800);
