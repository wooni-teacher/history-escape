// 3편 「빠진 경판 한 장」의 전시실, 퍼즐, 증거
export const A = 'assets/';
export const SHARED = '../ep1/assets/';
export const KEY = 'history-detective-ep3-v1';
const art = name => A + 'art/' + name + '.webp';
const line = (who, text) => ({ who, text });
const hiro = text => line('hiro', text);
const portrait = (name, id, pitch, shared = true) => ({ name, img: (shared ? SHARED : A) + 'chars/' + id + '.webp', pitch });
const card = (id, label, illustrated = true) => ({ id, label, ...(illustrated ? { img: A + 'cards/' + id + '.webp' } : {}) });
const ev = (id, name, text) => ({ name, text, icon: A + 'icons/' + id + '.webp' });
const display = (id, x, y, label, text) => ({ id, x, y, label, say: [hiro(text)] });
const clue = (id, x, y, label) => ({ id, x, y, label, before: '자물쇠를 열고 나면 이 증거를 자세히 볼 수 있어요.', after: { ev: id } });
const puzzle = (x, y, label) => ({ id: 'puzzle', x, y, label, action: 'lock' });

export const PEOPLE = {
  hiro: portrait('히로', 'hiro', 1.35),
  gwanjang: portrait('느림보 관장', 'gwanjang', .75),
  goreuni: portrait('고르니 탐정 (무전)', 'goreuni', .7),
  thief: portrait('괴도 울퉁불퉁', 'thief', .6),
  beomsu: portrait('범수', 'beomsu', .8),
  kkaak: portrait('까악', 'kkaak', 1.3),
  bueong: portrait('부엉', 'bueong', .85, false),
  dami: portrait('다미', 'dami', 1.25, false),
  tori: portrait('토리', 'tori', 1.12, false),
  soli: portrait('솔이', 'soli', 1.04, false),
  guri: portrait('구리', 'guri', .87, false),
  girl: portrait('견습 탐정', 'girl', 1.1),
  boy: portrait('견습 탐정', 'boy', .95),
  narr: { name: '', img: null, pitch: 1 },
};

export const SUSPECTS = [
  { id: 'bueong', name: '부엉', job: '부엉이 · 야간 사서', claim: '건국관 옆 서고에서 반납된 책을 정리했어요.', look: '큰 눈과 귀깃, 카디건에 단 사서 명찰' },
  { id: 'dami', name: '다미', job: '다람쥐 · 목판 인쇄 강사', claim: '사회관에서 내일 홍패 찍기 체험을 준비했어요.', look: '큰 꼬리, 먹물 묻은 앞치마와 장갑' },
  { id: 'tori', name: '토리', job: '토끼 · 통역 안내원', claim: '거란 전쟁관에서 외국 박물관과 화상 회의를 했어요.', look: '긴 귀, 헤드셋, 서희 역 연극 의상' },
  { id: 'soli', name: '솔이', job: '수달 · 청자 복원가', claim: '벽란도관에서 무역선 모형에 실을 청자 복원품을 정리했어요.', look: '매끈한 털, 고무장갑' },
  { id: 'guri', name: '구리', job: '너구리 · 시설 관리인', claim: '기계실에서 온습도 장치를 점검했어요. 모두 정상이었어요.', look: '검은 눈 테두리, 줄무늬 꼬리, 공구 벨트와 열쇠 꾸러미' },
];

export { MARKS } from '../../ep2/js/data.js';
export const EVIDENCE = {
  returns: ev('returns', '반납 기계 기록', '부엉 씨 사서증으로 10:00, 10:10, 10:20, 10:30에 책을 반납 처리했어요.'),
  prints: ev('prints', '다미의 체험 인쇄물', '홍패 체험 인쇄물에 10:00, 10:10, 10:20, 10:30 시각 도장이 찍혔어요.'),
  gloves: ev('gloves', '먹물 묻은 장갑', '먹물이 바싹 말라 갈라져 있어요. 오늘 낮 체험 때 묻은 먹물이에요.'),
  call: ev('call', '토리의 화상 회의 녹화', '토리 씨가 10:00~10:40에 외국 박물관과 통역하는 모습이 계속 찍혀 있어요.'),
  humidity: ev('humidity', '습도 기록지', '9:50에 제습기가 꺼졌고, 그 뒤로 습도가 계속 올랐어요.'),
  cctv: ev('cctv', '솔이의 CCTV', 'CAM 04 · 10:00~10:30에 솔이 씨가 벽란도관에서 청자를 닦고 있었어요.'),
  keys: ev('keys', '열쇠 사용 기록', '10:05, 장경판전 모형 판가를 관리실 열쇠 꾸러미로 열었다는 기록이에요.'),
  footprints: ev('footprints', '숯가루 손 발자국', '기계실에서 문화관 판가로 이어지는 까만 발자국이 사람 손처럼 생겼어요.'),
  handle: ev('handle', '부러진 제습기 손잡이', '구리 씨의 공구 벨트에서 부러진 제습기 손잡이가 나왔어요.'),
};
export const EV_ORDER = Object.keys(EVIDENCE);

export const PROLOGUE = [
  { bg: art('cover'), lines: [
    line('narr', '금관 사건이 있고 한 달 뒤, 첫눈이 내린 밤. 역사 탐정 사무소에 세 번째 전화가 걸려 왔어요.'),
    line('gwanjang', '탐정님… 산골 기록 도서관이에요. 내일 열 고려 기록 특별전의 경판 한 장이 감쪽같이 없어졌어요!'),
    line('goreuni', '“나무판에 새긴 글자들이 잠든 곳”이라더니, 역시 그 녀석이군. 견습 탐정, 이번에도 부탁하네.'),
    hiro('추운 건 질색이지만, 경판을 찾는 일이라면 꼬리를 걷어붙여야죠!'),
  ]},
  { bg: art('room5'), lines: [
    line('narr', '문화관 한가운데 경판 진열대가 텅 비었어요. 받침대에는 괴도의 편지가 놓여 있어요.'),
    { letter: '나무판 한 장쯤 없어져도 8만 장이 넘는데 뭐 어때?\n\n경판을 찾고 싶으면 고려 사람들이 지나온 다섯 개의 방을 차례로 열어 봐라. 나라를 세운 날부터 글자를 새긴 날까지.\n\n— 괴도 울퉁불퉁' },
    { ...line('narr', '철컥! 특별전 문이 잠기고, 1번 건국관 앞 연등만 켜졌어요.'), sfx: 'door' },
    line('beomsu', '밤 9시 55분 순찰 때는 경판이 있었어요. 10시 30분에 다시 와 보니 없더라고요.'),
    hiro('그 사이에 경판이 사라졌군요. 그 시간에 누가 어디에 있었는지 확인해 봐요.'),
    line('gwanjang', '오늘 밤 특별전 층에 남아 있던 사람은 다섯이에요. 증거 수첩에 적어 두었어요.'),
  ]},
];

export const OBJECTIVES = [
  '1번 방 고려 건국관을 조사해요',
  '2번 방 고려 사회관을 조사해요',
  '3번 방 거란 전쟁관을 조사해요',
  '4번 방 벽란도와 강화도관을 조사해요',
  '5번 방 문화관을 조사해요',
  '최종 추리로 범인을 밝혀요',
  '사건 해결!',
];

export const ROOMS = {
  founding: {
    no: 1, stage: 0, name: '고려 건국관', sub: '나라를 세운 사람들의 방', bg: art('room1'),
    npc: { who: 'bueong', x: 69, y: 98, h: 43 },
    letter: '셋으로 갈라진 땅을 누가 하나로 묶었지? 건국 이야기 카드를 순서대로 놓아 봐라.',
    intro: [line('bueong', '부엉… 저는 이 옆 서고에서 반납된 책을 정리했어요. 반납 기계에 다 기록돼요.'), hiro('후삼국 지도 앞에 건국 이야기 카드 네 장이 섞여 있어요.')],
    talk: [line('bueong', '제 사서증을 찍을 때마다 기계에 시각이 남아요.')],
    hotspots: [
      puzzle(45,65,'건국 이야기 카드'),
      display('portrait',14,49,'왕건 초상 모형','왕건은 고구려를 이어받는다는 뜻으로 나라 이름을 고려라고 했대요.'),
      display('precepts',85,75,'훈요 10조','왕건이 후대 왕들에게 남긴 가르침이에요. 불교를 장려하고 서경을 중요하게 여기며, 백성의 부담을 가볍게 하라고 했대요.'),
      clue('returns',93,49,'서고 반납 기계'),
    ],
    lock: {
      type: 'order', title: '건국 이야기 순서 맞추기', q: '고려가 후삼국을 통일하기까지의 일을 순서대로 눌러요.',
      items: [card('refugees','거란에 멸망한 발해의 유민을 받아들임'),card('later-three','견훤이 후백제를, 궁예가 후고구려를 세움'),card('unification','신라가 항복하고 후백제를 물리쳐 후삼국을 통일함'),card('founding','왕건이 궁예를 몰아내고 고려를 세움')],
      answer: ['later-three','founding','refugees','unification'],
    },
    hints: ['땅이 셋으로 갈라져야 하나로 합칠 수 있겠지요?', '왕건이 왕이 된 다음에 발해 사람들을 받아들였어요.', '후삼국 시작 → 고려 건국 → 발해 유민 수용 → 후삼국 통일 순서예요.'],
    reward: ['returns'],
    solved: [hiro('셋으로 갈라진 땅을 왕건이 하나로 묶었어요! 발해 유민도 받아들였고요.'),hiro('부엉 씨의 사서증으로 10시부터 10시 30분까지 10분마다 책을 반납 처리했네요. 그 사이 문화관까지 다녀올 수 있었을까요?')],
  },
  society: {
    no: 2, stage: 1, name: '고려 사회관', sub: '능력으로 뽑는 나라의 방', bg: art('room2'),
    npc: { who: 'dami', x: 55, y: 98, h: 43 },
    letter: '고려는 어떤 나라였을까? 설명 카드에서 맞는 말만 골라라!',
    intro: [line('dami', '내일 홍패 찍기 체험을 준비했어요. 목판에 먹을 바르고 꾹 누르면 합격증 완성!'),hiro('목판 인쇄라… 경판도 나무판에 글자를 새긴 거잖아요. 체험대 위의 설명 카드를 볼까요?')],
    talk: [line('dami', '장갑에 묻은 먹물요? 낮부터 인쇄 체험을 했거든요.')],
    hotspots: [
      puzzle(43,69,'설명 카드'),
      display('hongpae',14,38,'홍패 진열장','홍패는 과거 합격증이에요. 고려는 과거제로 능력 있는 관리를 뽑았어요.'),
      display('mural',80,30,'고려 여성 생활 그림','고려에서는 유산을 아들딸이 똑같이 나눠 받기도 했대요.'),
      clue('prints',74,77,'체험 인쇄물'),clue('gloves',92,84,'먹물 묻은 장갑'),
    ],
    lock: {
      type: 'cards', title: '고려 사회 설명 카드', q: '고려 사회에 대해 맞는 설명 네 장을 골라요.', pick: 4,
      items: [
        card('slaves','광종이 노비안검법으로 억울하게 노비가 된 백성을 풀어 주었다',false),
        card('hwarang','화랑도로 인재를 길렀다',false),
        card('inheritance','아들딸이 유산을 똑같이 나눠 받기도 했다',false),
        card('schools','1398년 한양에 성균관을 세웠다',false),
        card('equality','노비가 하나도 없는 평등한 사회였다',false),
        card('local','성종이 12목에 지방관을 보냈다',false),
        card('hangul','훈민정음을 만들어 백성에게 알렸다',false),
        card('exam','과거제를 실시해 능력 있는 관리를 뽑았다',false),
      ],
      answer: ['slaves','exam','local','inheritance'],
    },
    hints: ['화랑도는 어느 나라 이야기였지요? 2편을 떠올려 봐요.', '광종은 억울하게 노비가 된 사람을 풀어 주었어요.', '노비안검법, 과거제, 12목 지방관, 아들딸의 유산 분배 카드를 골라요.'],
    reward: ['prints','gloves'],
    memo: { dami: '먹물 묻은 장갑 · 먹물이 바싹 말라 갈라져 있음' },
    solved: [hiro('다미 씨 인쇄물에는 10시부터 10시 30분까지 10분마다 시각 도장이 찍혔어요.'),hiro('장갑의 먹물은 바싹 말라 갈라졌어요. 방금 묻은 걸까요, 낮에 묻은 걸까요?')],
  },
  khitan: {
    no: 3, stage: 2, name: '거란 전쟁관', sub: '말과 칼로 지킨 나라의 방', bg: art('room3'),
    npc: { who: 'tori', x: 31, y: 98, h: 46 },
    letter: '거란은 세 번이나 쳐들어왔지. 고려가 어떻게 대응했는지 짝을 지어 봐라.',
    intro: [line('tori','내일 서희의 외교 담판 연극에서 서희 역을 맡았어요. 방금까지는 외국 박물관과 화상 회의를 했답니다.'),hiro('침입 카드와 대응 카드가 뒤섞여 있어요. 짝을 지어 연결해요.')],
    talk: [line('tori','통역하는 모습이 회의 녹화에 남아 있을 거예요.')],
    hotspots: [
      puzzle(49,82,'침입·대응 카드'),
      display('diorama',47,54,'서희 담판 모형','서희는 말로 거란 장수를 설득했어요. 그 덕분에 고려는 강동 6주를 얻었어요.'),
      display('painting',52,23,'귀주 대첩 그림','강감찬 장군이 귀주에서 거란군을 크게 물리쳤어요.'),
      display('wall',73,53,'천리장성 모형','침입이 끝난 뒤 고려는 천리장성을 쌓아 다음 침입에 대비했어요.'),
      clue('call',94,42,'화상 회의 화면'),clue('humidity',92,66,'습도 기록지'),
    ],
    lock: {
      type: 'match', title: '거란의 침입과 고려의 대응', q: '왼쪽의 침입 카드를 누른 뒤 알맞은 대응 카드를 눌러 이어요.',
      left: ['1차 침입','2차 침입','3차 침입','침입이 끝난 뒤'].map((v,i) => card('invasion' + i,v,false)),
      right: [card('victory','강감찬이 귀주에서 거란군을 크게 물리침'),card('wall','천리장성을 쌓아 외적에 대비함'),card('talk','서희의 외교 담판으로 강동 6주를 얻음'),card('resistance','개경을 빼앗기기도 했지만 끈질기게 저항함')],
      answer: { invasion0: 'talk', invasion1: 'resistance', invasion2: 'victory', invasion3: 'wall' },
    },
    hints: ['1차 침입은 말로 풀었어요. 누가 담판을 지었지요?', '3차 침입 때 크게 이긴 곳은 어디였을까요?', '1차 서희, 2차 끈질긴 저항, 3차 귀주 대첩, 침입 뒤 천리장성이에요.'],
    reward: ['call','humidity'],
    solved: [hiro('토리 씨는 10시부터 10시 40분까지 계속 화면 속에서 통역을 했어요.'),hiro('습도 기록지에는 9시 50분에 제습기가 꺼지고 그 뒤로 습도가 올라갔다고 나와요. 장치가 모두 정상이라고 말한 사람은 누구였지요?')],
  },
  trade: {
    no: 4, stage: 3, name: '벽란도와 강화도관', sub: '바다 건너 오간 나라의 방', bg: art('room4'),
    npc: { who: 'soli', x: 56, y: 98, h: 42 },
    letter: '고려와 몽골은 오래 싸우고 교류하며 서로 닮아 갔지. 고려에서 유행한 몽골 풍습만 골라라.',
    intro: [line('soli','쉿, 조심조심… 무역선 모형에 실을 청자 복원품을 정리했어요.'),hiro('진열대에 몽골풍과 고려양 카드 여덟 장이 섞여 있어요.')],
    talk: [line('soli','청자를 하나하나 닦았어요. 관람객에게 반짝이는 모습을 보여 주고 싶어서요.')],
    hotspots: [
      puzzle(81,75,'풍습 카드'),
      display('ship',23,55,'벽란도 무역선','벽란도는 개경 가까이 있던 항구예요. 고려에는 바다 건너 여러 나라의 상인이 찾아왔어요.'),
      display('exports',42,75,'수출품 진열대','고려는 화문석, 청자, 인삼, 삼베 등을 다른 나라에 팔았어요.'),
      display('fort',75,48,'강화도 성벽','몽골이 쳐들어오자 고려는 수도를 강화도로 옮겨 오랫동안 맞섰어요.'),
      clue('cctv',94,20,'벽란도관 CCTV'),clue('keys',91,39,'열쇠 보관함'),
    ],
    lock: {
      type: 'cards', title: '몽골풍 카드 고르기', q: '몽골에서 전해져 고려에서 유행한 풍습 네 가지를 골라요.', pick: 4,
      items: [card('lettuce','상추쌈'),card('horn','태평소'),card('jokduri','족두리'),card('sweets','유밀과'),card('clothing','고려풍 옷'),card('hair','변발'),card('ricecake','시루떡'),card('dumplings','만두')],
      answer: ['hair','jokduri','horn','dumplings'],
    },
    hints: ['몽골풍은 고려에서 유행한 몽골 풍습, 고려양은 몽골에서 유행한 고려 풍습이에요.', '상추에 밥을 싸 먹는 건 고려의 풍습이었어요.', '변발, 족두리, 태평소, 만두가 이 문제의 몽골풍 카드예요.'],
    reward: ['cctv','keys'],
    solved: [hiro('솔이 씨는 10시부터 10시 30분까지 CCTV에서 청자를 하나하나 닦고 있어요.'),hiro('10시 5분, 문화관 장경판전 모형 판가를 관리실 열쇠 꾸러미로 열었대요. 그 열쇠는 누가 가지고 있었죠?')],
  },
  culture: {
    no: 5, stage: 4, name: '문화관', sub: '글자를 새기고 구운 방', bg: art('room5'),
    npc: { who: 'guri', x: 30, y: 98, h: 43 },
    letter: '푸른 그릇이 만들어지는 순서와 쇠 글자로 책을 찍은 해를 맞혀라. 그럼 빠진 한 장이 보일지도?',
    intro: [line('guri','어, 어서 오세요. 기계실에서 온습도 장치를 점검했어요. 모두 정상이었어요. 정말이에요.'),hiro('빈 경판 진열대 옆에 상감청자 카드 네 장과 숫자 자물쇠가 있어요.')],
    talk: [line('guri','이 열쇠 꾸러미요? 장치를 점검할 때 쓰는 관리실 열쇠예요.')],
    hotspots: [
      puzzle(43,80,'상감청자 카드와 숫자 자물쇠'),
      display('empty',56,64,'빈 경판 진열대','경판 받침대가 비었어요. 바닥에는 검은 가루가 조금 묻어 있네요.'),
      display('repository',48,39,'장경판전 모형','해인사 장경판전은 위아래 창 크기가 달라 바람이 잘 통하고 습도를 조절할 수 있어요.'),
      display('celadon',17,45,'고려청자','상감 기법은 무늬를 파내고 다른 색 흙을 채워 넣는 방법이에요.'),
      display('jikji',85,49,'금속 활자와 직지','『직지』는 1377년 금속 활자로 찍었어요. 지금 남아 있는 금속 활자 인쇄본 가운데 가장 오래됐대요.'),
      clue('footprints',73,84,'판가 앞 바닥'),clue('handle',31,69,'구리의 공구 벨트'),
    ],
    lock: {
      type: 'combo', title: '문화관의 두 단계 자물쇠',
      steps: [
        {
          type: 'order', title: '상감청자', q: '상감청자를 만드는 순서대로 카드를 눌러요.',
          items: [card('fill','파낸 무늬에 다른 색 흙을 메운다'),card('shape','흙으로 그릇 모양을 빚는다'),card('fire','유약을 발라 가마에서 굽는다'),card('carve','그릇에 무늬를 새겨 파낸다')],
          answer: ['shape','carve','fill','fire'],
        },
        { type: 'keypad', title: '직지 키패드', q: '『직지』를 금속 활자로 인쇄한 해는 몇 년일까요?', slots: [{ len: 4, suffix: '년' }], answer: [1377] },
      ],
    },
    hints: ['무늬를 메우려면 먼저 파내야 하겠지요?', '유약을 바르고 굽는 건 맨 마지막이에요. 숫자가 궁금하면 직지 설명판을 봐요.', '빚기 → 파내기 → 메우기 → 유약 바르고 굽기. 숫자는 1377이에요.'],
    reward: ['footprints','handle'],
    solved: [hiro('상감청자 순서를 맞혔어요. 그리고 1377년, 『직지』를 금속 활자로 찍었어요.'),hiro('판가 앞에는 숯가루가 묻은 손 모양 발자국이 있어요.'),hiro('구리 씨 공구 벨트에서 부러진 제습기 손잡이가 보여요. 장치가 모두 정상이었다는데… 이제 증거로 추리해 봐요!')],
  },
};

export const NPC_TALK = {
  beomsu: () => [line('beomsu','밤 9시 55분엔 경판이 있었고, 10시 30분엔 없었어요. 기계실 쪽에서 윙윙거리던 소리가 끊겼던 것 같아요.')],
  kkaak: () => [line('kkaak','까악! 오늘 밤 구리 씨가 숯 한 포대를 사 갔어요. 숯으로 뭘 하려는 걸까요?')],
  gwanjang: () => [line('gwanjang','경판은 나무라서 습기를 먹으면 뒤틀리거나 썩기 쉬워요. 일정한 습도를 유지해야 해요.')],
};

export const FINAL = {
  culprit: 'guri', accept: ['humidity','keys','footprints','handle'],
  wrong: {
    bueong: '부엉 씨는 10분마다 서고에서 책을 반납 처리했어요. 반납 기계 기록을 다시 살펴봐요.',
    dami: '다미 씨의 먹물은 낮에 묻어 바싹 말랐어요. 체험 인쇄물에 찍힌 시각 도장도 떠올려 봐요.',
    tori: '토리 씨는 10시부터 10시 40분까지 화상 회의 화면에 있었어요.',
    soli: '솔이 씨는 경판이 사라진 무렵 벽란도관에서 청자를 닦고 있었어요. CCTV를 다시 떠올려 봐요.',
  },
  weak: '범인은 맞는 것 같아요. 제습기에 무슨 일이 있었는지, 판가를 누가 열었는지 보여 주는 증거를 골라 봐요.',
};

export const ENDING = [
  { bg: art('room5'), lines: [
    line('player','경판을 숨긴 사람은 시설 관리인 구리 씨예요!'),
    line('guri','히익…!'),
    line('player','9시 50분에 제습기가 꺼졌어요. 10시 5분에는 관리실 열쇠로 판가를 열었고요. 판가 앞에는 숯가루가 묻은 손 모양 자국이 있었어요.'),
    hiro('구리 씨 공구 벨트에는 부러진 제습기 손잡이가 있었어요. 까악 씨는 구리 씨가 숯을 사 갔다고 했고요.'),
    line('guri','제습기를 고치다가 손잡이를 부러뜨렸어요. 경판이 습기 때문에 상할까 봐 겁이 났어요. 그때 괴도가 도난인 척하라고 부추겼어요. 그래서 장경판전 모형 판가 안에 숯을 깔고 경판을 숨겼어요.'),
  ]},
  { bg: art('ending'), lines: [
    { ...line('narr','장경판전 모형의 판가 속 숯 위에서 진짜 경판을 찾았어요. 다행히 상한 곳은 없었어요.'), sfx: 'fanfare' },
    line('gwanjang','경판을 아끼는 마음은 고마워요. 하지만 숨기면 다른 사람들이 의심받고 일이 더 커져요. 처음부터 말해 줬다면 함께 도울 수 있었을 거예요.'),
    line('guri','죄송해요. 다음부터는 실수를 하면 바로 말할게요.'),
    line('gwanjang','옛사람들은 창 크기를 다르게 내어 바람이 돌게 하고, 바닥에 숯과 소금, 횟가루를 깔아 습기를 다스렸대요. 그렇게 수백 년 동안 경판을 지켰지요.'),
  ]},
  { bg: art('lobby'), lines: [
    line('narr','경판을 돌려놓자 받침대 아래에서 또 쪽지가 나왔어요.'),
    { letter: '실수를 털어놓게 만들다니, 제법인걸?\n다음엔 물이 흘러 시간을 알리는 궁궐에서 만나자. 종이 울리지 않는다면 그건 내 탓일지도? 크크크.\n\n— 진짜 괴도 울퉁불퉁' },
    hiro('물로 시간을 알리는… 자격루일까요? 다음은 조선 시대네요!'),
  ]},
  { bg: art('cover'), lines: [line('tori','다음 날 특별전 개막식이에요! 퀴즈를 낼게요. 팔만대장경은 경판이 약 몇 만 장이라서 이런 이름이 붙었을까요?')] },
];

export const EPILOGUE_LOCK = {
  type: 'keypad', title: '개막식 퀴즈', q: '팔만대장경의 경판은 약 몇 만 장일까요?',
  slots: [{ len: 1, suffix: '만 장' }], answer: [8],
  hints: ['이름에 답이 들어 있어요.', '팔은 숫자 몇일까요?', '팔만은 8만이에요.'],
};
export const EPILOGUE_END = [hiro('8만 장이 넘는 경판을 만들고 오래 지켜 낸 고려 사람들, 정말 대단해요!'),line('goreuni','실수를 털어놓는 데에도 용기가 필요하지. 오늘 자네는 경판뿐 아니라 그 용기도 찾아 주었군.')];
export const RESULT_NOTE = '산골 기록 도서관과 인물, 경판 실종 사건은 꾸며 낸 이야기예요.<br>장경판전, 고려청자, 팔만대장경과 직지는 실제 문화유산이에요.';
