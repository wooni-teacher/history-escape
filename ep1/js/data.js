// 역사 탐정 사무소 ① 사라진 비파형 동검 — 스토리와 퍼즐 데이터
// 스토리 문서(1편 선사·고조선)의 대사와 정답을 옮겼어요.

export const A = 'assets/';
const C = A + 'cards/', I = A + 'icons/';

// 대화창 그림 (상반신) · 3D 그림 (4방향)
export const PEOPLE = {
  hiro:     { name: '히로', img: A + 'chars/hiro.webp', pitch: 1.35 },
  gwanjang: { name: '느림보 관장', img: A + 'chars/gwanjang.webp', pitch: 0.75 },
  goreuni:  { name: '고르니 탐정 (무전)', img: A + 'chars/goreuni.webp', pitch: 0.7 },
  thief:    { name: '괴도 울퉁불퉁', img: A + 'chars/thief.webp', pitch: 0.6 },
  gomi:     { name: '곰이', img: A + 'chars/gomi.webp', pitch: 0.9 },
  beomsu:   { name: '범수', img: A + 'chars/beomsu.webp', pitch: 0.8 },
  biberi:   { name: '비버리', img: A + 'chars/biberi.webp', pitch: 1.15 },
  kkaak:    { name: '까악', img: A + 'chars/kkaak.webp', pitch: 1.3 },
  duji:     { name: '두지', img: A + 'chars/duji.webp', pitch: 1.0 },
  girl:     { name: '견습 탐정', img: A + 'chars/girl.webp', pitch: 1.1 },
  boy:      { name: '견습 탐정', img: A + 'chars/boy.webp', pitch: 0.95 },
  narr:     { name: '', img: null, pitch: 1 },
};

export const SUSPECTS = [
  { id: 'gomi',   name: '곰이',   job: '곰 · 해설사',             claim: '"해설 연습실에서 내일 해설할 단군 이야기를 연습했어요."', look: '겨자색 조끼와 이름표, 커다란 발' },
  { id: 'beomsu', name: '범수',   job: '호랑이 · 야간 경비원',      claim: '"밤새 순찰했어요. 9시 50분엔 신석기관에 있었어요."', look: '경비 모자, 줄무늬 꼬리, 손전등' },
  { id: 'biberi', name: '비버리', job: '비버 · 유물 복원 기술자',   claim: '"청동기관에서 고인돌 모형 받침대를 고쳤어요."', look: '톱밥 묻은 앞치마, 납작한 꼬리' },
  { id: 'kkaak',  name: '까악',   job: '까마귀 · 기념품점 주인',    claim: '"반짝이는 건 좋아하지만 기념품점에서 한 번도 안 나왔어요."', look: '검은 깃털, 붉은 앞치마, 별 배지' },
  { id: 'duji',   name: '두지',   job: '두더지 · 발굴 연구원',      claim: '"연구실에서 밤새 유물 목록을 정리했어요."', look: '두꺼운 안경, 붉은 흙 묻은 장갑' },
];

// 수첩 표시 (학생이 직접 고르는 것) — 자동으로 지우지 않아요
export const MARKS = {
  '':    { label: '표시 안 함', tag: '' },
  sus:   { label: '의심', tag: '의심!' },
  alibi: { label: '알리바이 있음', tag: '알리바이' },
  unk:   { label: '모르겠음', tag: '?' },
};

export const EVIDENCE = {
  soil:     { name: '붉은 흙', icon: I + 'soil.webp', text: '구석기관 바닥에 떨어진 축축한 붉은 흙. 박물관 뒤 발굴장 흙과 같아요.' },
  cctv:     { name: '움집 CCTV', icon: I + 'cctv.webp', text: '9시 50분, 신석기관 움집 앞을 손전등을 들고 순찰하는 범수가 찍혔어요.' },
  ridge:    { name: '땅속 굴 자국', icon: I + 'ridge.webp', text: '신석기관 모래밭이 줄처럼 볼록 솟아 있어요. 누군가 땅속으로 지나갔어요.' },
  photos:   { name: '비버리의 작업 사진', icon: I + 'photos.webp', text: '9시·10시·11시에 찍힌, 고인돌 모형 받침대를 고치는 사진 3장.' },
  feather:  { name: '검은 깃털', icon: I + 'feather.webp', text: '청동기관 작업대 위 나무 부스러기 사이에 떨어진 검은 깃털.' },
  hole:     { name: '진열장 밑 땅굴', icon: I + 'hole.webp', text: '고조선관 진열장 바로 밑 둥근 구멍. 붉은 흙이 묻어 있고 연구실 쪽으로 이어져요.' },
  recorder: { name: '곰이의 녹음', icon: I + 'recorder.webp', text: '9시부터 11시까지 단군 이야기 연습 소리가 끊김 없이 녹음됐어요.' },
  log:      { name: '빈칸 작업 일지', icon: I + 'log.webp', text: '두지의 유물 목록 정리: 9시 12개, 10시 0개, 11시 15개. 10시~11시에는 한 개도 정리하지 않았어요.' },
  mat:      { name: '매트 밑 굴', icon: I + 'mat.webp', text: '연구실 매트 밑 구멍. 고조선관 진열장 밑까지 이어진 굴이에요.' },
};
export const EV_ORDER = ['soil', 'cctv', 'ridge', 'photos', 'feather', 'hole', 'recorder', 'log', 'mat'];

export const PROLOGUE = [
  { bg: '../finale/original/01-cover.webp', lines: [
    { who: 'narr', text: '체험 학습 전날 밤, 역사 탐정 사무소에 다급한 전화가 걸려 왔어요.' },
    { who: 'gwanjang', text: '큰일 났어요…! 내일 아이들이 보러 올 비파형 동검이… 진열장에서 사라졌어요!' },
    { who: 'goreuni', text: '콜록… 나는 다른 사건 때문에 멀리 와 있네. 견습 탐정, 자네가 가 주게. 히로가 함께 갈 걸세.' },
    { who: 'hiro', text: '걱정 마세요. 박물관 유물이라면 저도 벽에 붙어서 다 보고 있었달까?' },
  ]},
  { bg: A + 'art/lobby.webp', lines: [
    { who: 'narr', text: '선사관 로비. 내일 이 특별 전시대로 옮길 비파형 동검이 고조선관 진열장에서 사라졌어요. 벽의 연표 카드도 모두 뒤죽박죽이에요.' },
    { letter: '역사는 뒤죽박죽 섞어야 재밌지. 그래서 연표도 섞고, 비파형 동검도 내가 가져간다!\n\n동검을 찾고 싶으면 선사관의 문 다섯 개를 시대 순서대로 열어 봐라. 가장 오래된 방부터, 가장 최근의 방까지.\n순서를 틀리면… 크크크.\n\n— 괴도 울퉁불퉁' },
    { who: 'narr', text: '편지를 집어 드는 순간, 철컥! 별관 문이 모두 잠겨요. 바닥의 화살표가 동굴 모양 입구를 가리켜요.', sfx: 'door' },
    { who: 'hiro', text: '가장 오래된 시대는… 구석기 시대예요! 문을 하나씩 열 때마다 범인에게 가까워질 거랄까?' },
    { who: 'gwanjang', text: '오늘 밤 별관에 남아 있던 사람은 다섯 명이에요. 모두 수상해 보이네요…' },
    { who: 'hiro', text: '용의자 다섯 명을 증거 수첩에 적어 둘게요. 누가 의심스러운지는 탐정님이 직접 표시해 주세요!' },
  ]},
];

// 단계: 0 시작 → 1 구석기관 → 2 신석기관 → 3 청동기관 → 4 고조선관 → 5 연구실(최종 추리)
export const OBJECTIVES = [
  '1번 방 구석기관을 조사해요',
  '2번 방 신석기관을 조사해요',
  '3번 방 청동기관을 조사해요',
  '4번 방 고조선관을 조사해요',
  '5번 방 연구실을 조사해요',
  '최종 추리로 범인을 밝혀요',
  '사건 해결!',
];
export const ERAS = ['구석기', '신석기', '청동기', '고조선'];

export const ROOMS = {
  paleo: {
    no: 1, stage: 0, name: '구석기관', sub: '깨뜨린 돌의 방', bg: A + 'art/room1.webp',
    letter: '나는 반질반질하게 갈아 만든 건 질색이야. 구석기 사람처럼 살 줄 아는 자만 이 문을 연다.',
    intro: [{ who: 'hiro', text: '동굴 안 진열장에 생활 카드 여덟 장이 섞여 있어요. 구석기 사람의 생활만 골라야 문이 열린대요.' }],
    hotspots: [
      { id: 'case', x: 49, y: 33, label: '생활 카드 진열장', action: 'lock' },
      { id: 'fire', x: 13, y: 52, label: '모닥불 모형', say: [{ who: 'hiro', text: '구석기 사람들은 불로 추위와 짐승을 막고, 음식을 익혀 먹었대요.' }] },
      { id: 'makjip', x: 86, y: 40, label: '막집 모형', say: [{ who: 'hiro', text: '먹을 것을 찾아 옮겨 다녀서, 하천 근처 언덕에 막집을 짓거나 동굴·바위 그늘에서 살았대요.' }] },
      { id: 'paint', x: 23, y: 25, label: '동굴 벽화', say: [{ who: 'hiro', text: '사슴을 그린 벽화예요. 구석기 사람들은 사냥하고 열매를 따며 살았대요.' }] },
      { id: 'soil', x: 70, y: 84, label: '바닥의 흙', say: [{ who: 'hiro', text: '축축한 붉은 흙이에요. 동굴 바닥은 마른 갈색 흙인데… 밖에서 묻어 온 걸까요?' }] },
    ],
    lock: {
      type: 'cards', title: '카드 고르기', q: '구석기 사람의 생활 카드 4장을 골라요.', pick: 4,
      items: [
        { id: 'tteen', label: '뗀석기', img: C + 'tteen.webp' },
        { id: 'gan', label: '간석기', img: C + 'gan.webp' },
        { id: 'jumeok', label: '주먹도끼', img: C + 'jumeok.webp' },
        { id: 'bitsal', label: '빗살무늬 토기', img: C + 'bitsal.webp' },
        { id: 'makjip', label: '막집', img: C + 'makjip.webp' },
        { id: 'umjip', label: '움집', img: C + 'umjip.webp' },
        { id: 'hunt', label: '사냥과 채집', img: C + 'hunt.webp' },
        { id: 'farm', label: '농사', img: C + 'farm.webp' },
      ],
      answer: ['tteen', 'jumeok', 'makjip', 'hunt'],
    },
    hints: [
      '구석기 사람들은 돌을 깨뜨려 썼을까, 갈아서 썼을까?',
      '구석기 사람은 먹을 것을 찾아 옮겨 다니며 사냥하고 열매를 땄대. 한곳에 머물러 살아야 할 수 있는 것은 빼 봐.',
      '간석기, 빗살무늬 토기, 움집, 농사는 신석기 시대 것이야. 나머지 4장을 골라 봐.',
    ],
    reward: ['soil'],
    solved: [
      { who: 'hiro', text: '뗀석기, 주먹도끼, 막집, 사냥과 채집! 이게 구석기 사람의 생활이에요.' },
      { who: 'hiro', text: '그런데 이 붉은 흙은 박물관 뒤 발굴장에만 있는 흙이래요. 발굴장에 드나드는 사람은 두지 연구원과 비버리 기술자예요.' },
    ],
    memo: { duji: '발굴장 출입 (붉은 흙)', biberi: '발굴장 출입 (붉은 흙)' },
    memoToast: '📒 두지와 비버리 카드에 \'발굴장 출입\' 메모가 붙었어요. 누구를 의심할지는 탐정님이 정해요!',
  },
  neo: {
    no: 2, stage: 1, name: '신석기관', sub: '움집 마을의 방', bg: A + 'art/room2.webp',
    letter: '도구마다 할 일이 있지. 짝을 못 맞추면 실도 못 뽑고 물고기도 못 잡을걸?',
    intro: [{ who: 'hiro', text: '강가 움집 마을 모형이에요. 도구 진열대의 이름표가 모두 떨어져 있어요!' }],
    hotspots: [
      { id: 'tools', x: 80, y: 75, label: '도구 진열대', action: 'lock' },
      { id: 'pot', x: 67, y: 58, label: '빗살무늬 토기', say: [{ who: 'hiro', text: '바닥이 뾰족하죠? 강가나 바닷가 모래밭에 꽂아 두기 편하게 만들었다고 추정한대요.' }] },
      { id: 'umjip', x: 22, y: 38, label: '움집 모형', say: [{ who: 'hiro', text: '땅을 파고 그 위에 지붕을 덮은 집이에요. 이제 옮겨 다니지 않고 마을을 이뤄 살았대요.' }] },
      { id: 'monitor', x: 91, y: 22, label: 'CCTV 화면', action: 'cctv' },
      { id: 'ridge', x: 40, y: 50, label: '모래밭', action: 'ridge' },
    ],
    lock: {
      type: 'match', title: '짝 맞추기', q: '도구와 쓰임을 차례로 눌러 이어요.',
      left: [
        { id: 'garak', label: '가락바퀴', img: C + 'garak.webp' },
        { id: 'bone', label: '뼈바늘', img: C + 'bone.webp' },
        { id: 'galpan', label: '갈판과 갈돌', img: C + 'galpan.webp' },
        { id: 'net', label: '그물추', img: C + 'net.webp' },
      ],
      right: [
        { id: 'cloth', label: '옷 짓기' },
        { id: 'fish', label: '고기잡이' },
        { id: 'thread', label: '실 뽑기' },
        { id: 'grain', label: '곡식 갈기' },
      ],
      answer: { garak: 'thread', bone: 'cloth', galpan: 'grain', net: 'fish' },
    },
    hints: [
      '이름에 힌트가 있어. \'바늘\'은 무엇을 할 때 쓰지?',
      '가락바퀴는 빙글빙글 돌려서 실을 뽑는 도구래.',
      '갈판 위에 곡식을 놓고 갈돌로 갈았어. 남은 그물추는 그물에 매다는 돌이야.',
    ],
    reward: ['cctv', 'ridge'],
    solved: [
      { who: 'hiro', text: '짝이 다 맞았어요! CCTV 화면이 켜졌어요.' },
      { who: 'hiro', text: '9시 50분, 손전등을 든 범수 아저씨가 지나가요. 아까 범수 아저씨가 한 말과 비교해 볼까요?' },
      { who: 'hiro', text: '어? 모래밭이 줄처럼 볼록 솟아 있어요. 누가 땅속으로 지나간 걸까요… 땅 파기 선수랄까?' },
    ],
    memoToast: '📒 CCTV를 보고 범수의 말이 사실인지 수첩에 직접 표시해 봐요.',
  },
  bronze: {
    no: 3, stage: 2, name: '청동기관', sub: '고인돌 언덕의 방', bg: A + 'art/room3.webp',
    letter: '반짝이는 청동은 아무나 못 가졌지. 누가 어떻게 높은 사람이 되었는지 순서대로 말해 봐라.',
    npc: { who: 'biberi', x: 67, y: 97, h: 50 },
    intro: [
      { who: 'biberi', text: '어, 탐정님! 저는 여기서 고인돌 모형 받침대를 고치고 있었어요. 보세요, 아직 나무 부스러기가 가득하죠?' },
      { who: 'hiro', text: '벽화가 네 조각으로 찢겨 섞여 있어요. 순서대로 맞추면 문이 열린대요.' },
    ],
    talk: [{ who: 'biberi', text: '저는 9시부터 11시까지 계속 여기서 받침대를 고쳤어요. 작업 일지에 사진도 붙여 뒀답니다.' }],
    hotspots: [
      { id: 'mural', x: 55, y: 26, label: '찢긴 벽화', action: 'lock' },
      { id: 'bronze', x: 12, y: 30, label: '청동 거울·방울·검', say: [{ who: 'hiro', text: '청동은 구리에 주석이나 납을 섞어 만들어요. 만들기 어려워서 지배자나 제사장만 제사 도구로 썼대요. 이 검은 날이 곧게 뻗었죠? 사라진 비파형 동검은 악기 비파처럼 아래가 둥글게 불룩하대요.' }] },
      { id: 'bandal', x: 12, y: 52, label: '반달 돌칼', say: [{ who: 'hiro', text: '곡식을 수확할 때 쓴 간석기예요. 농사에는 여전히 돌과 나무 도구를 썼대요.' }] },
      { id: 'dolmen', x: 40, y: 56, label: '고인돌 모형', say: [{ who: 'hiro', text: '탁자식, 바둑판식, 개석식 고인돌이에요. 지배자의 무덤이래요.' }] },
      { id: 'feather', x: 22, y: 74, label: '작업대', say: [{ who: 'hiro', text: '작업대 위 나무 부스러기 사이에 검은 깃털이 떨어져 있어요. 누구 깃털일까요?' }] },
      { id: 'journal', x: 87, y: 72, label: '작업 일지', action: 'photos' },
    ],
    lock: {
      type: 'order', title: '순서 맞추기', q: '벽화 조각을 일어난 순서대로 눌러요.',
      items: [
        { id: 'o3', label: '재산이 많은 사람과 적은 사람으로 나뉨', img: C + 'order3.webp' },
        { id: 'o1', label: '곡식 수확량이 많아짐', img: C + 'order1.webp' },
        { id: 'o4', label: '지배자가 등장함', img: C + 'order4.webp' },
        { id: 'o2', label: '창고에 곡식과 물건을 모아 둠', img: C + 'order2.webp' },
      ],
      answer: ['o1', 'o2', 'o3', 'o4'],
    },
    hints: [
      '농사가 잘되면 가장 먼저 무엇이 늘어날까?',
      '남는 곡식을 모아 두면 누구는 많이, 누구는 적게 갖게 되겠지?',
      '수확량 → 창고 → 재산 차이 → 지배자 순서야.',
    ],
    reward: ['photos', 'feather'],
    solved: [
      { who: 'hiro', text: '수확량이 늘고, 창고에 모으고, 재산 차이가 생기고, 지배자가 나타났어요! 그래서 많은 사람을 모아 고인돌을 만들 수 있었던 거래요.' },
      { who: 'hiro', text: '비버리 기술자님 작업 일지에 9시부터 11시까지 시간이 찍힌 수리 사진이 3장 있어요. 이 시간에 다른 곳에 갈 수 있었을까요?' },
      { who: 'hiro', text: '그런데 이 검은 깃털은… 까악 씨 거 아닐까요?' },
    ],
    memo: { kkaak: '검은 깃털 (청동기관 작업대)' },
    memoToast: '📒 까악 카드에 \'깃털\' 메모가 붙었어요. 비버리의 사진도 보고 직접 판단해 봐요!',
  },
  gojoseon: {
    no: 4, stage: 3, name: '고조선관', sub: '여덟 가지 법의 방', bg: A + 'art/room4.webp',
    letter: '고조선 사람들은 법으로 질서를 지켰다지. 나 같은 도둑은 어떤 벌을 받았을까? 크크크.',
    npc: { who: 'gomi', x: 58, y: 98, h: 52 },
    intro: [
      { who: 'gomi', text: '아, 탐정님! 저는 옆 해설 연습실에서 내일 해설할 단군 이야기를 연습하다가 소란을 듣고 왔어요.' },
      { who: 'gomi', text: '하늘의 신 환인의 아들 환웅이 땅으로 내려왔어요. 곰과 호랑이가 사람이 되게 해 달라고 빌었고, 호랑이는 중간에 포기했지만 곰은 웅녀가 되었지요.' },
      { who: 'gomi', text: '환웅과 웅녀가 낳은 단군왕검이 아사달에 도읍하고 나라 이름을 조선이라 했답니다. 호랑이 이야기는… 범수 씨 앞에서는 조금 미안하네요.' },
    ],
    talk: [{ who: 'gomi', text: '연습할 때는 늘 녹음기를 켜 둬요. 제 목소리를 다시 들어 보면 고칠 점이 보이거든요.' }],
    hotspots: [
      { id: 'slab', x: 15, y: 48, label: '판결 석판', action: 'lock' },
      { id: 'case', x: 82, y: 58, label: '빈 동검 진열장', action: 'hole' },
      { id: 'map', x: 34, y: 36, label: '문화 범위 지도', say: [{ who: 'hiro', text: '비파형 동검과 탁자식 고인돌이 나온 곳을 보면 고조선이 세력을 미친 범위를 알 수 있대요.' }] },
      { id: 'mural', x: 56, y: 22, label: '단군 이야기 벽화', say: [{ who: 'hiro', text: '고려 시대 승려 일연이 쓴 『삼국유사』에 전해지는 이야기래요.' }] },
      { id: 'recorder', x: 38, y: 50, label: '곰이의 녹음기', action: 'recorder' },
    ],
    lock: {
      type: 'match', title: '8조법 판결', q: '사건과 판결을 차례로 눌러 이어요. 판결 하나는 함정이에요!',
      left: [
        { id: 'kill', label: '사람을 죽인 사람' },
        { id: 'hurt', label: '남을 다치게 한 사람' },
        { id: 'steal', label: '남의 물건을 훔친 사람' },
      ],
      right: [
        { id: 'grain', label: '곡식으로 갚는다' },
        { id: 'none', label: '아무 벌도 받지 않는다' },
        { id: 'slave', label: '노비로 삼는다 (죄를 면하려면 50만 전)' },
        { id: 'death', label: '사형에 처한다' },
      ],
      answer: { kill: 'death', hurt: 'grain', steal: 'slave' },
    },
    hints: [
      '고조선 사회는 사람의 생명을 가장 중요하게 여겼어.',
      '고조선 사람들은 농사를 지었으니, 다치게 한 값도 농사지은 것으로 갚았겠지?',
      '훔친 사람은 노비가 되었대. 노비가 있었으니 신분제 사회였던 거야.',
    ],
    reward: ['hole', 'recorder'],
    solved: [
      { who: 'hiro', text: '판결이 모두 맞았어요! 고조선은 생명을 귀하게 여기고, 농사를 짓고, 개인의 재산을 인정하고, 노비가 있는 신분제 사회였대요.' },
      { who: 'hiro', text: '곰이 해설사님 녹음기에 9시부터 11시까지 연습 소리가 끊김 없이 담겨 있어요. 연습실을 비운 틈이 있었을까요?' },
      { who: 'hiro', text: '그리고 진열장 바로 밑 이 구멍… 붉은 흙이 묻은 굴이 연구실 쪽으로 이어져 있어요. 깃털 달린 새가 이 굴로 들어갈 수 있을까요?' },
    ],
    memoToast: '📒 곰이의 녹음을 듣고 수첩에 직접 표시해 봐요.',
  },
  lab: {
    no: 5, stage: 4, name: '연구실', sub: '연표의 방', bg: A + 'art/room5.webp',
    letter: '마지막 문이다. 내가 섞어 놓은 연표를 바로잡으면 거짓말쟁이가 보일 거다. …할 수 있다면.',
    npc: { who: 'duji', x: 32, y: 97, h: 48 },
    intro: [
      { who: 'duji', text: '(두꺼운 안경을 고쳐 쓰며) 어, 어서 오세요. 저는 여기서 밤새 유물 목록을 정리했어요. 한 번도 안 나갔어요.' },
      { who: 'hiro', text: '벽의 연표 카드가 엉망으로 섞여 있어요. 이걸 바로잡아야 마지막 문이 열린대요.' },
    ],
    talk: [{ who: 'duji', text: '(안경을 두 번 고쳐 쓰며) 저, 정말이에요. 한 번도… 한 번도 안 나갔어요.' }],
    hotspots: [
      { id: 'wall', x: 50, y: 30, label: '연표 벽', action: 'lock' },
      { id: 'clocks', x: 50, y: 12, label: '멈춘 시계', say: [{ who: 'hiro', text: '시계 네 개가 모두 멈춰 있어요. 2시, 3시, 3시, 3시… 괴도가 일부러 맞춰 둔 걸까요? 숫자를 잘 기억해 둬요!' }] },
      { id: 'tools', x: 12, y: 80, label: '발굴 도구', say: [{ who: 'hiro', text: '모종삽과 솔에 붉은 흙이 잔뜩 묻어 있어요.' }] },
      { id: 'box', x: 65, y: 55, label: '유물 상자', say: [{ who: 'hiro', text: '붉은 흙이 묻은 상자예요. 자물쇠가 걸려 있어 열 수 없어요.' }] },
      { id: 'book', x: 87, y: 50, label: '두지의 작업 일지', action: 'log' },
      { id: 'mat', x: 56, y: 80, label: '바닥 매트', action: 'mat' },
    ],
    lock: {
      type: 'combo', title: '2단계 자물쇠',
      steps: [
        { type: 'order', title: '연표 복구', q: '시대 카드를 오래된 순서대로 눌러요.',
          items: [
            { id: 'bronze', label: '청동기 (반달 돌칼)', img: C + 'bandal.webp' },
            { id: 'paleo', label: '구석기 (주먹도끼)', img: C + 'jumeok.webp' },
            { id: 'gojo', label: '고조선 (비파형 동검)', img: C + 'bipa.webp' },
            { id: 'neo', label: '신석기 (빗살무늬 토기)', img: C + 'bitsal.webp' },
          ],
          answer: ['paleo', 'neo', 'bronze', 'gojo'] },
        { type: 'keypad', title: '연도 입력', q: '단군왕검이 고조선을 세운 해는 기원전 몇 년?', slots: [{ label: '기원전', len: 4, suffix: '년' }], answer: [2333] },
      ],
    },
    hints: [
      '돌을 깨뜨려 쓰던 때가 먼저, 갈아 쓰던 때가 그다음이야. 숫자는… 벽의 시계를 봤어?',
      '청동기 문화를 바탕으로 세워진 나라가 고조선이래. 그럼 고조선은 맨 끝이겠지? 시계 네 개의 시각을 차례로 읽어 봐.',
      '순서는 구석기 → 신석기 → 청동기 → 고조선. 숫자는 2333이야.',
    ],
    reward: ['log', 'mat'],
    solved: [
      { who: 'hiro', text: '연표가 제자리로 돌아왔어요! 구석기, 신석기, 청동기, 그리고 기원전 2333년 고조선!' },
      { who: 'hiro', text: '두지 연구원님 일지를 봐요. 9시 12개, 10시 0개, 11시 15개. 10시부터 11시까지는 정리한 유물이 하나도 없어요. 밤새 목록을 정리했다는 말과 달라요.' },
      { who: 'hiro', text: '그리고 이 매트 밑에… 고조선관 진열장 밑 구멍과 이어진 굴이 있어요! 이제 최종 추리를 할 시간이에요.' },
    ],
  },
};

// 복도에서 만나는 사람들
export const NPC_TALK = {
  beomsu: () => [{ who: 'beomsu', text: '순찰 중이에요. 밤새 이 복도를 걸었지요. 9시 50분엔 신석기관 움집 앞을 지났고요.' }],
  kkaak: stage => stage >= 3
    ? [{ who: 'kkaak', text: '그 깃털이요? 우리 가게에서 파는 깃털 펜 깃털 같은데… 어제 누가 하나 사 갔는데 누구더라? 까악!' }]
    : [{ who: 'kkaak', text: '반짝이는 건 좋아하지만, 기념품점에서 한 발짝도 안 나갔어요. 까악! 아, 이 작은 동검 모형은 기념품이에요. 진짜가 아니라고요!' }],
  gwanjang: () => [{ who: 'gwanjang', text: '탐정님… 천천히, 하지만 꼼꼼하게 부탁해요. 비파형 동검은 내일 아이들이 꼭 봐야 하거든요.' }],
};

export const FINAL = {
  culprit: 'duji',
  evidence: ['hole', 'mat', 'log'],
  wrong: {
    kkaak: '깃털만 보고 잡으면 안 돼요! 까마귀는 땅굴을 팔 수 없고, 깃털 달린 몸으로는 그 좁은 굴에 들어갈 수도 없어요.',
    gomi: '곰이 해설사님은 9시부터 11시까지 녹음기에 연습 소리가 끊김 없이 남아 있어요.',
    beomsu: '범수 아저씨는 9시 50분 움집 CCTV에 순찰하는 모습이 찍혔어요.',
    biberi: '비버리 기술자님은 9시~11시 수리 사진이 3장이나 있어요.',
  },
  weak: '범인은 맞는 것 같은데 증거가 약해요. 굴이 어디서 어디로 이어졌는지, 범행 시간에 무엇을 했는지 보여 주는 카드가 필요하지 않을까?',
};

export const ENDING = [
  { bg: A + 'art/room5.webp', lines: [
    { who: 'player', text: '비파형 동검을 가져간 범인은 바로… 발굴 연구원 두지 씨예요!' },
    { who: 'duji', text: '히익! 어, 어떻게 알았죠?' },
    { who: 'player', text: '첫째, 고조선관 진열장 바로 밑에 붉은 흙이 묻은 땅굴이 있었어요. 둘째, 그 굴은 이 연구실 매트 밑까지 이어져 있어요.' },
    { who: 'player', text: '셋째, 밤새 유물 목록을 정리했다면서 10시부터 11시까지는 한 개도 정리하지 않았어요. 그 시간에 굴을 파고 있었던 거죠!' },
    { who: 'hiro', text: '그리고 청동기관 작업대의 검은 깃털은… 까악 씨를 범인으로 보이게 하려고 일부러 떨어뜨린 거죠? 맞을까?' },
    { who: 'duji', text: '…맞아요. 깃털은 기념품점에서 산 깃털 펜에서 뽑았어요. 비파형 동검은 제가 발굴장에서 처음 찾은 거예요. 그런데 설명판에 제 이름은 한 줄도 없더라고요. 하룻밤만 혼자 곁에 두고 보고 싶었어요.' },
  ]},
  { bg: A + 'art/ending.webp', lines: [
    { who: 'narr', text: '유물 상자를 열자, 흠집 하나 없는 비파형 동검이 천에 곱게 싸여 있었어요.', sfx: 'fanfare' },
    { who: 'gwanjang', text: '두지 씨, 서운하게 해서 미안해요. 내일 설명판에 \'발굴: 두지 연구원\'이라고 꼭 적을게요.' },
    { who: 'gwanjang', text: '하지만 유물은 찾은 사람 한 명의 것이 아니에요. 우리 모두가 함께 지키고 누리는 국가유산이랍니다.' },
    { who: 'duji', text: '네… 내일은 제가 직접 아이들에게 동검을 찾던 날 이야기를 들려줄게요.' },
    { who: 'narr', text: '그때 상자 옆에 보라색 가면 도장이 찍힌 쪽지 한 장이 살며시 놓여 있었어요.' },
    { letter: '두지에게 가면을 빌려준 건 나였지. 재미있었다, 견습 탐정.\n다음엔 왕들이 잠든 무덤에서 만나자. 크크크.\n\n— 진짜 괴도 울퉁불퉁' },
    { who: 'hiro', text: '진짜 괴도는 아직 잡히지 않았어요! 다음 사건은… 삼국 시대랄까?' },
  ]},
  { bg: A + 'art/room4.webp', lines: [
    { who: 'gomi', text: '다음 날 체험 학습! 여러분, 퀴즈 하나 낼게요. 고조선의 법 8조법 가운데 지금까지 전해지는 조항은 몇 개일까요?' },
  ]},
];

export const EPILOGUE_LOCK = {
  type: 'keypad', title: '곰이의 퀴즈', q: '8조법 가운데 지금까지 전해지는 조항은 몇 개?', slots: [{ len: 1, suffix: '개' }], answer: [3],
  hints: ['중국 역사책 『한서』에 일부만 전해져요.', '사람을 죽인 죄, 다치게 한 죄, 그리고 하나 더!', '훔친 죄까지 세어 봐요.'],
};

export const EPILOGUE_END = [
  { who: 'hiro', text: '세 개! 생명, 재산, 그리고 신분제를 알 수 있는 조항이었죠.' },
  { who: 'goreuni', text: '역사는 순서를 알면 이야기가 되고, 이야기를 알면 진실이 보이지. 자네는 오늘 시대를 따라 걸으며 진실을 찾아냈군. 다음 사건도 부탁하네.' },
];
