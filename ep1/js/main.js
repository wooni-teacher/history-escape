import { sfx, unlockAudio, isMuted, setMuted } from './audio.js';
import { A, PEOPLE, SUSPECTS, MARKS, EVIDENCE, EV_ORDER, PROLOGUE, OBJECTIVES, ROOMS, NPC_TALK, FINAL, ENDING, EPILOGUE_LOCK, EPILOGUE_END } from './data.js';

const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const ROOM_IDS = ['paleo', 'neo', 'bronze', 'gojoseon', 'lab'];

/* ---------------- 저장 (이 기기에만) ---------------- */
const KEY = 'history-detective-ep1-v1';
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
  if (id === 'scr-world') { ensureWorld().then(w => { w.start(); w.resize(); }); } else if (world) world.stop();
  await wait(80);
  fade.classList.remove('on');
  await wait(420);
}

function hideNpc3d() { import('./roomnpc.js').then(m => m.hideRoomNpc()).catch(() => {}); }

/* ---------------- 곰이의 녹음 (기기의 한국어 음성으로 읽어 줘요) ---------------- */
const GOMI_TAPE = [
  '아, 아. 녹음 시작합니다. 밤 아홉 시, 해설 연습이에요.',
  '하늘의 신 환인의 아들 환웅이, 바람과 비와 구름을 다스리는 신하들을 거느리고 땅으로 내려왔어요.',
  '곰과 호랑이가 사람이 되게 해 달라고 빌었어요. 호랑이는 중간에 포기했지만, 곰은 끝까지 참아 웅녀가 되었지요.',
  '환웅과 웅녀가 낳은 단군왕검이 아사달에 도읍하고, 나라 이름을 조선이라 했답니다.',
  '음… 한 번 더 처음부터 해 볼까요? 하늘의 신 환인의 아들 환웅이…',
];
let voiceOn = false;
function speaking() { return voiceOn; }
function koVoice() {
  const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  return vs.find(v => /ko[-_]KR/i.test(v.lang) && /female|여|yuna|sun|heami|google/i.test(v.name)) || vs.find(v => /^ko/i.test(v.lang)) || null;
}
function stopVoice() {
  if (!voiceOn) return; voiceOn = false;
  try { speechSynthesis.cancel(); } catch (e) {}
  sfx.tapeStop && sfx.tapeStop();
  const b = document.getElementById('rec-play'), w = document.getElementById('rec-wave');
  if (b) b.textContent = '▶ 녹음 듣기'; if (w) w.classList.add('paused');
}
function playRecording(btn, wave) {
  if (!('speechSynthesis' in window)) { toast('이 기기에서는 소리를 들을 수 없어요'); return; }
  if (isMuted()) { toast('🔇 소리가 꺼져 있어요. 오른쪽 위 소리 버튼을 켜 주세요'); return; }
  speechSynthesis.cancel();
  voiceOn = true; btn.textContent = '■ 멈추기'; wave.classList.remove('paused');
  sfx.tapeStart && sfx.tapeStart();
  const v = koVoice(); let i = 0;
  const line = document.getElementById('rec-line');
  const next = () => {
    if (!voiceOn) return;
    if (i >= GOMI_TAPE.length) { stopVoice(); if (line) line.textContent = '9시부터 11시까지, 이런 연습 소리가 끊김 없이 이어져요.'; return; }
    const u = new SpeechSynthesisUtterance(GOMI_TAPE[i++]);
    u.lang = 'ko-KR'; if (v) u.voice = v;
    u.pitch = 0.75; u.rate = 0.92; u.volume = 1;   // 곰이답게 낮고 느긋한 목소리
    u.onend = () => setTimeout(next, 350); u.onerror = () => stopVoice();
    if (line) line.textContent = '"' + GOMI_TAPE[i - 1] + '"';
    speechSynthesis.speak(u);
  };
  next();
}
if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }

/* ---------------- 대화 ---------------- */
let dlgResolve = null, typing = null;
function portraitOf(who) { return who === 'player' ? PEOPLE[S.avatar || 'girl'] : PEOPLE[who] || PEOPLE.narr; }
function typeLine(line) {
  return new Promise(resolve => {
    const p = portraitOf(line.who);
    document.querySelector('#dialog .portrait').classList.toggle('empty', !p.img);
    $('dlg-img').src = p.img || ''; $('dlg-img').style.display = p.img ? '' : 'none';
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
    panelClose = () => { stopVoice(); $('panel').classList.add('hidden'); panelClose = null; sfx.page(); res(); };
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
    let steps = spec.type === 'combo' ? spec.steps : [spec];
    let si = 0;
    const done = ok => { $('lock').classList.add('hidden'); res(ok); };
    $('lk-x').onclick = () => { sfx.tap(); done(false); };
    const hintBtn = () => onHint ? `<button class="btn lk-hint" data-hint>💡 히로에게 힌트 듣기</button>` : '';
    async function hint() { sfx.tap(); $('lock').classList.add('hidden'); await onHint(); $('lock').classList.remove('hidden'); }
    function wrong(msg) {
      sfx.wrong(); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      toast(msg || (onHint ? '자물쇠가 꿈쩍도 안 해요. 💡 힌트를 들어 볼까요?' : '다시 생각해 봐요!'));
    }
    async function pass() {
      sfx.unlock(); box.classList.remove('unlocked'); void box.offsetWidth; box.classList.add('unlocked');
      await wait(700); box.classList.remove('unlocked');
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
        $('lk-body').innerHTML = `<div class="cgrid">${st.items.map(it => `<button class="card ${sel.includes(it.id) ? 'on' : ''}" data-id="${it.id}"><img src="${it.img}" alt=""><span>${it.label}</span></button>`).join('')}</div>`;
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
          <div class="mcol r">${st.right.map(it => `<button class="mcard ${Object.values(links).includes(it.id) ? 'linked' : ''}" data-r="${it.id}"><i class="dot"></i><span>${it.label}</span></button>`).join('')}</div></div>`;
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
  }).catch(err => { console.error(err); toast('3D 화면을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.', 5000); throw err; });
  return worldPromise;
}
function renderArrive() {
  const box = $('arrive');
  if (!near || near.npc || current !== 'scr-world') { box.classList.remove('on'); return; }
  let img, no, name, sub, state, locked;
  if (near.id === 'lobby') { img = A + 'art/lobby.webp'; no = '출발한 곳'; name = '로비'; sub = '비파형 동검이 옮겨 올 특별 전시대'; state = '★ 사건 현장'; locked = false; }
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
  if (!near) { b.className = 'act hidden'; $('hud-loc-text').textContent = '선사관 복도'; return; }
  if (near.npc) {
    $('hud-loc-text').textContent = near.label + ' 옆';
    b.textContent = '💬 말 걸기: ' + near.label; b.className = 'act';
    b.onclick = () => { sfx.tap(); say(NPC_TALK[near.npc](S.stage)); };
    return;
  }
  $('hud-loc-text').textContent = near.label + ' 앞';
  if (near.id === 'lobby') {
    b.textContent = '🔍 특별 전시대 보기'; b.className = 'act';
    b.onclick = () => { sfx.tap(); say([{ who: 'hiro', text: '\'내일 특별 전시\' 진열장이 텅 비어 있어요. 벽의 연표 카드도 뒤죽박죽이에요. 동굴 입구 쪽 1번 구석기관부터 시대 순서대로 문을 열어요!' }]); };
    return;
  }
  const room = ROOMS[near.id];
  if (near.open) {
    const solved = S.stage > room.stage;
    b.textContent = '🚪 들어가기: ' + room.no + ' ' + room.name + (solved ? ' ✅' : '');
    b.className = 'act'; b.onclick = () => { sfx.tap(); enterRoom(near.id); };
  } else {
    b.textContent = `🔒 ${room.no} ${room.name}`; b.className = 'act locked';
    b.onclick = () => { sfx.wrong(); say([{ who: 'hiro', text: `아직 잠겨 있어요. 괴도가 시대 순서대로 열라고 했죠? 먼저 ${OBJECTIVES[S.stage].replace('해요', '하면')} 열릴 거랄까?` }]); };
  }
}
async function toWorld(placeId) {
  await go('scr-world', async () => {
    const w = await ensureWorld();
    w.setStage(S.stage);
    if (placeId) w.placeAt(placeId);
    renderHud();
  });
  S.pos = world.getPos(); save();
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
  if (busy) return; busy = true;
  const room = ROOMS[id]; roomId = id;
  if (world) { S.pos = world.getPos(); save(); }
  await go('scr-room', () => new Promise(res => {
    const img = $('room-bg'); img.onload = res; img.onerror = res; img.src = room.bg;
    $('room-loc').innerHTML = `<span class="pin">📍</span>${room.no} ${room.name} · ${room.sub}`;
    const npc = $('room-npc'), cv = $('room-npc3d');
    npc.classList.add('hidden'); cv.classList.add('hidden');
    if (room.npc) {
      // 3D 모델로 세우고, 불러오지 못하면 그림으로 보여 줘요
      cv.style.left = room.npc.x + '%'; cv.style.top = room.npc.y + '%'; cv.style.height = (room.npc.h * 1.25) + '%';
      cv.classList.remove('hidden');
      import('./roomnpc.js').then(m => m.showRoomNpc(cv, `${A}models/${room.npc.who}.glb`, { yaw: room.npc.yaw || 0 }))
        .catch(() => { cv.classList.add('hidden'); npc.src = `${A}sprites/${room.npc.who}-front.webp`;
          npc.style.left = room.npc.x + '%'; npc.style.top = room.npc.y + '%'; npc.style.height = room.npc.h + '%'; npc.classList.remove('hidden'); });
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
  const before = text => say([{ who: 'hiro', text }]);
  switch (h.action) {
    case 'cctv':
      if (!solved) return before('CCTV 화면이 꺼져 있어요. 도구 진열대를 정리하면 켜질지도?');
      return showPanel(`<h3>📹 신석기관 움집 CCTV</h3><div class="cctv"><div><span class="rec">● REC</span> CAM 02 · 신석기관 움집 앞 · 21:50</div>
        <div class="shot"><img src="${A}sprites/beomsu-right.webp" alt=""></div>
        <div>9시 50분, 손전등을 든 범수가 움집 앞을 천천히 지나가요.</div></div><p class="note">범수: "9시 50분엔 신석기관에 있었어요." 말과 같을까요?</p>`);
    case 'ridge':
      if (!solved) return before('움집 마을 모형이에요. 모래밭에 뭔가 볼록한 게 보이는 것 같은데… 진열대부터 정리해 볼까요?');
      return say([{ who: 'hiro', text: '모래밭이 줄처럼 볼록 솟아 있어요. 누가 땅속으로 지나간 자국 같아요. 땅을 파고 다닐 수 있는 건 누굴까요?' }]);
    case 'photos':
      if (!solved) return before('비버리 기술자님 작업 일지예요. 사진이 붙어 있지만 아직 볼 수 없어요.');
      return showPanel(`<h3>📷 비버리의 작업 일지</h3><img class="wide" src="${A}icons/photos.webp" style="max-height:260px;object-fit:contain">
        <table class="dtable"><tr><th>찍은 시각</th><th>9:00</th><th>10:00</th><th>11:00</th></tr><tr><td>사진</td><td>받침대 다리 빼기</td><td>새 다리 깎기</td><td>받침대 붙이기</td></tr></table>
        <p class="note">9시부터 11시까지 한 시간마다 찍은 수리 사진이 있어요.</p>`);
    case 'hole':
      if (!solved) return before('비파형 동검이 있던 진열장이에요. 텅 비어 있어요… 진열장 밑에 둥근 구멍이 있는 것 같은데, 판결 석판부터 풀어 볼까요?');
      return say([{ who: 'hiro', text: '진열장 바로 밑 둥근 구멍에 붉은 흙이 묻어 있어요. 굴이 연구실 쪽으로 이어져요!' }]);
    case 'recorder':
      if (!solved) return before('곰이 해설사님의 녹음기예요. 잠겨 있어서 아직 들을 수 없어요.');
      return showPanel(`<h3>🎙️ 곰이의 녹음</h3><div class="cctv"><div><span class="rec">● REC</span> 21:00 ~ 23:00 · 해설 연습</div>
        <div class="rec-wave" id="rec-wave">${Array.from({ length: 28 }, (_, i) => `<i style="height:${18 + ((i * 37) % 40)}px;animation-delay:${(i % 7) * 0.12}s"></i>`).join('')}</div>
        <div id="rec-line">"하늘의 신 환인의 아들 환웅이…" 2시간 동안 연습 소리가 끊김 없이 이어져요.</div></div>
        <div style="text-align:center;margin-top:14px"><button class="btn gold big" id="rec-play">▶ 녹음 듣기</button></div>`, body => {
        const btn = body.querySelector('#rec-play'), wave = body.querySelector('#rec-wave');
        wave.classList.add('paused');
        btn.onclick = () => { unlockAudio(); if (speaking()) { stopVoice(); return; } playRecording(btn, wave); };
      });
    case 'log':
      if (!solved) return before('두지 연구원님 작업 일지예요. 연표를 바로잡으면 자세히 볼 수 있을 것 같아요.');
      return showPanel(`<h3>📋 두지의 작업 일지</h3><div class="sheet"><table class="dtable"><tr><th>시각</th><th>9시</th><th>10시</th><th>11시</th></tr>
        <tr><td>정리한 유물</td><td>12개</td><td class="torn">0개</td><td>15개</td></tr></table></div>
        <p class="note">두지: "연구실에서 밤새 유물 목록을 정리했어요." 정말일까요?</p>`);
    case 'mat':
      if (!solved) return before('매트 한쪽이 불룩해요. 밑에 뭐가 있을까요? 연표를 먼저 바로잡아야 할 것 같아요.');
      return say([{ who: 'hiro', text: '매트 밑에 구멍이 있어요! 고조선관 진열장 밑 구멍과 이어진 굴이에요.' }]);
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
  for (const [id, text] of Object.entries(room.memo || {})) { S.memos[id] = S.memos[id] || []; if (!S.memos[id].includes(text)) S.memos[id].push(text); }
  save(); renderLockBtn(); renderHotspots();
  await say(room.solved);
  for (const ev of room.reward) { if (!S.evidence.includes(ev)) { S.evidence.push(ev); save(); await showCard(ev); } }
  if (room.memoToast) { toast(room.memoToast, 3600); openNotebook(); await waitClose('notebook'); }
  if (room.no === 5) { await goFinal(); return; }
  toast('🚪 다음 시대의 문이 열렸어요!');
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
  if (!FINAL.evidence.every(e => pickEv.includes(e))) {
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
  $('res-msg').textContent = S.hints === 0 ? '힌트 없이 해결한 명탐정! 시대의 흐름을 정확히 꿰뚫었어요.' : S.hints <= 5 ? '히로와 함께 멋지게 해결했어요. 훌륭한 역사 탐정이에요!' : '끝까지 포기하지 않고 진실을 밝혔어요. 다음 사건에선 힌트를 줄여 볼까요?';
  $('result').classList.remove('hidden');
}

/* ---------------- 시작 ---------------- */
async function newGame() { S = fresh(); save(); await go('scr-select'); }
async function pickAvatar(av) {
  S.avatar = av; save();
  if (world) world.setAvatar(av);
  await playScenes(PROLOGUE);
  S.prologue = true; save();
  await toWorld('lobby');
  await say([{ who: 'hiro', text: '조이스틱이나 바닥을 눌러서 움직여요. 문 앞에 가면 들어가기 버튼이 나와요. 복도에 있는 사람들에게도 말을 걸어 봐요. 먼저 1번 구석기관으로 가 볼까요?' }]);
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
  $('room-npc').onclick = () => { const r = ROOMS[roomId]; if (r && r.talk) { sfx.tap(); say(r.talk); } };
  $('btn-mute').onclick = () => { setMuted(!isMuted()); $('btn-mute').textContent = isMuted() ? '🔇' : '🔊'; };
  $('btn-mute').textContent = isMuted() ? '🔇' : '🔊';
  $('btn-map').onclick = () => showPanel(`<h3>🗺️ 선사관 별관 지도</h3><img src="${A}art/map.webp" style="width:100%;border-radius:14px"><p class="note">★ 로비 → 1 구석기관 → 2 신석기관 → 3 청동기관 → 4 고조선관 → 5 연구실<br>🎯 ${OBJECTIVES[Math.min(S.stage, 6)]}</p>`);
  $('btn-new').onclick = () => { unlockAudio(); sfx.tap(); newGame(); };
  $('btn-continue').onclick = () => { unlockAudio(); sfx.tap(); continueGame(); };
  document.querySelectorAll('.sel-card').forEach(c => c.onclick = () => { unlockAudio(); sfx.event(); pickAvatar(c.dataset.av); });
  $('fin-submit').onclick = () => { sfx.tap(); submitFinal(); };
  $('fin-x').onclick = () => { sfx.page(); $('final').classList.add('hidden'); if (current !== 'scr-world') toWorld('lab'); };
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
window.__detective = { get state() { return S; }, enterRoom, toWorld, openFinal, openLock, ROOMS };
