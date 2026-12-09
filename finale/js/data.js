import { episodes } from './episodes.js';
import { layouts } from './concept-layout.js';
import { episodeArtwork, originalPath } from './original-art.js?v=2';

export const EP = Number(document.body.dataset.episode);
export const config = episodes[EP];
export const A = '../finale/';
export const SHARED = '../ep1/assets/';
export const KEY = 'history-detective-ep' + EP + '-v1';
export const FINAL_LABEL = config.archival ? '전시 완성하기' : '최종 추리하기';
const layout = layouts[EP];
const artwork = await episodeArtwork(EP);
export const TURNS = artwork.characters;
const art = part => 'original-' + EP + '-' + part;
const guides = [
  ['allim', '알림', '대한 제국의 기록을 살펴보세요. 어디에서 외교권과 국권이 달라졌는지 읽어 봐요.'],
  ['noeul', '노을', '3·1 운동에 담긴 선언과 만세를 장소별로 정리해요.'],
  ['dochi', '도치', '임시 정부가 처음 세워진 때와 여러 조직이 통합된 때를 구별해요.'],
  ['bandal', '반달', '국외에서 독립을 위해 활동한 사람들과 남은 기록을 이어 봐요.'],
  ['goreuni', '고르니', '우리말을 지킨 사람들의 기록을 전시에 보태요.'],
];
const line = (who, text) => ({ who, text });
const hiro = text => line('hiro', text);
const lines = entries => entries.map(([who, text]) => line(who, text));

function emblem(symbol) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fbefcc';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#c69642';
  ctx.lineWidth = 4;
  ctx.strokeRect(5, 5, 118, 118);
  ctx.font = '65px "Segoe UI Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 64, 68);
  return canvas.toDataURL();
}

const portrait = (name, id, pitch) => ({ name, img: SHARED + 'chars/' + id + '.webp', pitch });
export const PEOPLE = {
  hiro: portrait('히로', 'hiro', 1.35),
  gwanjang: portrait('느림보 관장', 'gwanjang', .75),
  goreuni: portrait('고르니 탐정 (무전)', 'goreuni', .7),
  thief: portrait('괴도 울퉁불퉁', 'thief', .6),
  beomsu: portrait('범수', 'beomsu', .8),
  kkaak: portrait('까악', 'kkaak', 1.3),
  girl: portrait('견습 탐정', 'girl', 1.1),
  boy: portrait('견습 탐정', 'boy', .95),
  narr: { name: '', img: null, pitch: 1 },
};
export const SUSPECTS = config.suspects.map(([id, name, job, claim, animal]) => {
  PEOPLE[id] ??= { name, img: TURNS[id]?.[0] ?? emblem(animal), pitch: 1 };
  return { id, name, job, claim, look: animal };
});
if (EP === 5) PEOPLE.kkaakCloak = { ...PEOPLE.kkaak, img: originalPath(5, 'kkaak-cloak') };
if (EP === 6) {
  const symbols = ['🐦', '🦌', '🦔', '🐻', '🦉'];
  guides.forEach(([id, name], i) => {
    PEOPLE[id] = { name, img: TURNS[id]?.[0] ?? emblem(symbols[i]), pitch: 1 };
  });
}
export { MARKS } from '../../ep2/js/data.js';

const card = (label, index, prefix = 'c', graphic) => ({ id: prefix + index, label, img: artwork.cards[graphic] });
function shuffled(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  if (shuffled.length > 1 && shuffled.every((item, i) => item === items[i])) {
    shuffled.push(shuffled.shift());
  }
  return shuffled;
}
function lock(spec, pictures = []) {
  pictures ??= [];
  const [type, q, values, extra] = spec;
  if (type === 'match') {
    const left = values.map(([label], i) => card(label, i, 'l', pictures[i]));
    const right = values.map(([, label], i) => card(label, i, 'r'));
    return { type, title: '짝 맞추기', q, left, right: shuffled(right),
      answer: Object.fromEntries(left.map(({ id }, i) => [id, right[i].id])) };
  }
  if (type === 'cards') {
    const choices = values.map((label, i) => card(label, i, 'c', pictures[i]));
    return { type, title: '카드 고르기', q, pick: values.length, answer: choices.map(({ id }) => id),
      items: shuffled(choices.concat(extra.map((label, i) => card(label, i, 'x', pictures[values.length + i])))) };
  }
  if (type === 'order') {
    const items = values.map((label, i) => card(label, i, 'c', pictures[i]));
    return { type, title: '순서 맞추기', q, items: shuffled(items), answer: items.map(({ id }) => id) };
  }
  if (type === 'keypad') {
    return { type, title: '숫자 키패드', q, slots: [{ len: String(values).length }], answer: [values] };
  }
  return { type, title: '두 단계 자물쇠', steps: [lock(q, pictures), lock(values)] };
}

const extraClues = {
  4: [
    [['patrol', '범수의 순찰 메모', '밤 10시에는 종이 울렸지만, 11시에는 종이 울리지 않았어요.', '📋']],
    [], [],
    [['weather', '오늘 밤의 날씨', '창밖엔 밤새 비가 내렸어요. 햇빛은 비치지 않았어요.', '🌧️']],
    [],
  ],
  6: [
    [['appeal', '헤이그 특사 자료', '대한제국이 외교권을 빼앗긴 뒤에도 국권을 되찾으려는 노력이 이어졌어요.', '📰']],
    [['news', '만세 운동을 전하는 신문 삽화', '만세 운동이 여러 지역으로 퍼졌다는 사실을 전시해요.', '📰']],
    [['charter', '대한민국 임시 헌장 자료', '새 나라의 원칙을 담은 기록을 전시해요.', '📃']],
    [['forces', '독립군과 한국광복군 자료', '국외에서 독립을 위해 활동한 단체들을 살펴봐요.', '🗺️']],
    [['poetry', '윤동주의 시 원고 삽화', '우리말로 남긴 문학 작품도 읽어 봐요.', '📖']],
  ],
};
const cluesOf = (room, i) => room.clues.concat(extraClues[EP]?.[i] ?? []);
function evidenceIcon(id, symbol) {
  const slot = Array.isArray(layout.proof) ? layout.proof.indexOf(id) : layout.proof[id];
  return artwork.evidence[slot] ?? emblem(symbol);
}
export const EVIDENCE = Object.fromEntries(config.rooms.flatMap((room, i) =>
  cluesOf(room, i).map(([id, name, text, symbol]) => [id, { name, text, icon: evidenceIcon(id, symbol) }])));
export const EV_ORDER = Object.keys(EVIDENCE);
export const BADGE = (EP === 6 ? artwork.evidence[10] : artwork.cards[EP === 4 ? 24 : 20]) ?? emblem(config.emoji);
export const PROLOGUE = [{ bg: art('cover'), lines: lines(config.prologue.slice(0, 2)) }, { bg: art('a1'), lines: lines(config.prologue.slice(2)) }];
export const LOBBY_ART = art('a1');
export const MAP_ART = art('a0');
export const FINAL_ART = art(layout.rooms[4]);
export const ENDING_ART = art(EP === 6 ? 'dawn' : layout.ending);
export const UNLIT_ART = art('unlit');

const roomIds = ['hall1', 'hall2', 'hall3', 'hall4', 'hall5'];
const displayPositions = [[22, 46], [65, 28], [83, 52]];
const cluePositions = [[19, 79], [79, 79], [90, 63]];
export const ROOMS = Object.fromEntries(config.rooms.map((room, i) => [
  roomIds[i], {
    no: i + 1, stage: i, name: room.name, sub: room.sub,
    bg: art(layout.rooms[i]),
    npc: EP === 6 || room.npc ? { who: EP === 6 ? guides[i][0] : room.npc, x: 56, y: 97, h: 42 } : null,
    intro: EP === 6 ? [line(guides[i][0], guides[i][2])] : room.npc ? [line(room.npc, SUSPECTS.find(({ id }) => id === room.npc).claim), hiro(room.sub + ' 자료를 살펴봐요.')] : [hiro(room.sub + '에 관한 기록을 살펴봐요.')],
    talk: EP === 6 ? [line(guides[i][0], guides[i][2])] : room.npc ? [line(room.npc, SUSPECTS.find(({ id }) => id === room.npc).claim)] : [],
    hotspots: [
      { id: 'puzzle', x: 43, y: 68, label: config.archival ? '기록 정리하기' : '자물쇠 문제', action: 'lock' },
      ...room.displays.map(([label, text], n) => {
        const [x, y] = displayPositions[n];
        return { id: 'display-' + n, x, y, label, say: [hiro(text)] };
      }),
      ...cluesOf(room, i).map(([id, label], n) => {
        const [x, y] = cluePositions[n];
        return { id, label, x, y, before: config.archival ? '정리를 마치면 원고를 수첩에 보관해요.' : '자물쇠를 열면 이 증거를 자세히 볼 수 있어요.', after: { ev: id } };
      }),
    ],
    lock: lock(room.lock, layout.puzzle[i]), hints: room.hints, reward: cluesOf(room, i).map(([id]) => id), solved: [hiro(room.solved)],
  },
]));
export const OBJECTIVES = [
  ...config.rooms.map((room, i) => (i + 1) + '번 ' + room.name + ' · ' + (config.archival ? '기록을 정리해요' : '단서를 찾아요')),
  config.archival ? '기록을 시간순으로 놓아 전시를 완성해요' : '최종 추리로 범인을 밝혀요',
  config.archival ? '전시 완성!' : '사건 해결!',
];

export const NPC_TALK = {
  beomsu: () => [line('beomsu', EP === 4 ? '밤 10시 종은 울렸고, 11시 종은 안 울렸어요. 그 사이 구슬이 구르는 소리를 들었어요.' : EP === 5 ? '밤 8시엔 꾸러미가 있었는데 9시엔 없었어요. 하늘에서 푸드덕 소리가 났어요.' : '기록을 정리하는 동안 전시실을 지킬게요.')],
  kkaak: () => [line('kkaak', EP === 4 ? '오늘 밤에는 비가 내렸어요. 햇빛을 한 번도 못 봤다니까요, 까악!' : EP === 5 ? '오늘은 궁궐 마당을 떠난 적 없다니까요, 까악!' : '이번에는 다섯 상자의 기록을 옮겨 놓는 일부터 도울게요.')],
  gwanjang: () => [line('gwanjang', EP === 4 ? '자격루는 물이 흐르고 쇠구슬이 굴러가 인형이 종을 치게 해요.' : EP === 5 ? '상평통보처럼 다루기 쉬운 돈을 쓰니 장시에서 물건을 사고팔기 편해졌어요.' : '전시표에는 언제, 어디서, 누가 무엇을 했는지 적어 주세요.')],
};

export const FINAL = { culprit: config.culprit, accept: config.accept, weak: config.weak, wrong: config.wrong };
export const ASSEMBLY = config.archival ? lock(config.assembly) : null;
const endingLines = lines(config.ending);
export const ENDING = EP === 4
  ? [{ bg: ENDING_ART, lines: endingLines.slice(0, 4) }, { bg: LOBBY_ART, lines: endingLines.slice(4) }]
  : EP === 5
    ? [{ bg: FINAL_ART, lines: endingLines.slice(0, 3).map(item => item.who === 'kkaak' ? { ...item, who: 'kkaakCloak' } : item) },
       { bg: ENDING_ART, lines: endingLines.slice(3) }]
    : [{ bg: art('b3'), lines: endingLines.slice(0, 2) }, { bg: ENDING_ART, lines: endingLines.slice(2) }];
const [question, year, hints] = config.epilogue;
export const EPILOGUE_LOCK = { ...lock(['keypad', question, year]), hints };
export const EPILOGUE_END = [hiro(config.result)];
export const RESULT_NOTE = config.archival
  ? '박물관과 등장인물은 이야기 속 설정이며, 전시실 그림은 수업용 삽화예요. 독립운동 이야기는 실제 기록에 바탕을 두었어요.'
  : '박물관의 등장인물과 사건은 꾸며 낸 이야기예요. 곳곳에 등장하는 역사와 문화유산은 실제 기록에 바탕을 두었어요.';
