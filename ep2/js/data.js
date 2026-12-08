// 역사 탐정 사무소 ② 잠든 금관의 비밀 — 스토리와 퍼즐 데이터
// 스토리 문서(2편 고대)의 대사와 정답을 옮겼어요.

export const A = 'assets/';
export const SHARED = '../ep1/assets/';   // 1편과 같이 쓰는 캐릭터(탐정·히로·관장·범수·까악)
const C = A + 'cards/', I = A + 'icons/';

export const KEY = 'history-detective-ep2-v1';
export const TITLE = '역사 탐정 사무소 ② 잠든 금관의 비밀';

export const PEOPLE = {
  hiro:     { name: '히로', img: SHARED + 'chars/hiro.webp', pitch: 1.35 },
  gwanjang: { name: '느림보 관장', img: SHARED + 'chars/gwanjang.webp', pitch: 0.75 },
  goreuni:  { name: '고르니 탐정 (무전)', img: SHARED + 'chars/goreuni.webp', pitch: 0.7 },
  thief:    { name: '괴도 울퉁불퉁', img: SHARED + 'chars/thief.webp', pitch: 0.6 },
  beomsu:   { name: '범수', img: SHARED + 'chars/beomsu.webp', pitch: 0.8 },
  kkaak:    { name: '까악', img: SHARED + 'chars/kkaak.webp', pitch: 1.3 },
  galgi:    { name: '갈기', img: A + 'chars/galgi.webp', pitch: 0.9 },
  duru:     { name: '두루', img: A + 'chars/duru.webp', pitch: 1.25 },
  nogi:     { name: '녹이', img: A + 'chars/nogi.webp', pitch: 1.15 },
  kkeobi:   { name: '꺼비', img: A + 'chars/kkeobi.webp', pitch: 0.7 },
  yeoul:    { name: '여울', img: A + 'chars/yeoul.webp', pitch: 1.1 },
  girl:     { name: '견습 탐정', img: SHARED + 'chars/girl.webp', pitch: 1.1 },
  boy:      { name: '견습 탐정', img: SHARED + 'chars/boy.webp', pitch: 0.95 },
  narr:     { name: '', img: null, pitch: 1 },
};

export const SUSPECTS = [
  { id: 'galgi',  name: '갈기', job: '말 · 말 타고 활쏘기 체험 진행자', claim: '"고구려관에서 내일 체험 리허설을 했어요."', look: '바람에 날리는 갈기, 고구려 무사 체험복, 풍성한 꼬리' },
  { id: 'duru',   name: '두루', job: '두루미 · 학예사 (특별전 기획)', claim: '"백제관에서 칠지도 설명판을 새로 달았어요."', look: '긴 목과 다리, 학예사 명찰, 서류철' },
  { id: 'nogi',   name: '녹이', job: '사슴 · 특별전 사진사', claim: '"신라관에서 금관을 찍었어요. 배터리 바꾸러 잠깐 나간 것뿐이에요."', look: '작은 뿔, 목에 건 카메라, 짧은 꼬리' },
  { id: 'kkeobi', name: '꺼비', job: '두꺼비 · 유물 운송 기사', claim: '"주차장 트럭에서 다음 전시 상자를 정리했어요."', look: '운송 모자, 목장갑, 꼬리 없음' },
  { id: 'yeoul',  name: '여울', job: '여우 · 금속 복원가', claim: '"가야 공방에서 덩이쇠를 닦았어요. 용광로는 꺼져 있었어요."', look: '이마에 올린 보안경, 가죽 앞치마, 풍성한 꼬리' },
];

export const MARKS = {
  '':    { label: '표시 안 함', tag: '' },
  sus:   { label: '의심', tag: '의심!' },
  alibi: { label: '알리바이 있음', tag: '알리바이' },
  unk:   { label: '모르겠음', tag: '?' },
};

export const EVIDENCE = {
  rehearsal:   { name: '갈기의 리허설 영상', icon: I + 'rehearsal.webp', text: '10:00~10:30 고구려관에서 활 시범을 하는 갈기가 계속 찍혀 있어요.' },
  shadow:      { name: '창밖의 그림자', icon: I + 'shadow.webp', text: '10:12, 둥근 것을 안고 가야 공방 쪽으로 가는 꼬리 풍성한 그림자.' },
  photos:      { name: '두루의 작업 사진', icon: I + 'photos.webp', text: '10:00, 10:15, 10:30 백제관에서 설명판을 다는 두루.' },
  parking:     { name: '주차장 CCTV', icon: I + 'parking.webp', text: '10:00~10:40 주차장 트럭에서 짐을 정리하는 꺼비.' },
  crownphotos: { name: '녹이의 금관 사진', icon: I + 'crownphotos.webp', text: '10:05 은은하게 빛나는 진짜, 10:25 번쩍이는 가짜. 그 사이에 바뀌었어요.' },
  gold:        { name: '금박 가루 길', icon: I + 'gold.webp', text: '신라관 진열장 아래부터 가야 철 공방까지 이어진 금박 가루.' },
  furnace:     { name: '용광로 사용 기록', icon: I + 'furnace.webp', text: '가야 철 공방 용광로: 9:20 켜짐, 10:00 꺼짐.' },
  mold:        { name: '거푸집 조각', icon: I + 'mold.webp', text: '쇠 찌꺼기 통에 버려진 금관 모양 틀(거푸집).' },
  receipt:     { name: '충전 영수증', icon: I + 'receipt.webp', text: '10:10~10:20 기념품점에서 카메라 배터리 충전. 까악 서명.' },
};
export const EV_ORDER = ['rehearsal', 'shadow', 'photos', 'parking', 'crownphotos', 'gold', 'furnace', 'mold', 'receipt'];

export const PROLOGUE = [
  { bg: A + 'art/cover.webp', lines: [
    { who: 'narr', text: '비파형 동검 사건이 있고 한 달 뒤. 역사 탐정 사무소에 또 전화가 걸려 왔어요.' },
    { who: 'gwanjang', text: '탐정님… 이번엔 사라진 게 아니라 바뀌었어요! 내일 개막하는 특별전의 신라 금관이… 가짜라니까요!' },
    { who: 'goreuni', text: '"왕들이 잠든 무덤에서 만나자"던 괴도의 쪽지를 기억하나? 고분에서 나온 금관이라면… 똑같은 녀석이겠군. 견습 탐정, 이번에도 부탁하네.' },
    { who: 'hiro', text: '진짜와 가짜를 가려내는 건 제 큰 눈이 제격이랄까?' },
  ]},
  { bg: A + 'art/room3.webp', lines: [
    { who: 'narr', text: '신라관. 진열장 안 금관은 어쩐지 너무 번쩍여요. 유리 옆에 보라색 가면 도장이 찍힌 편지 한 장이 붙어 있어요.' },
    { letter: '진짜가 뭐가 중요하지? 더 반짝이는 게 이기는 거야.\n\n진짜 금관을 찾고 싶으면 네 왕국과 두 나라의 방을 차례로 열어 봐라.\n마지막 방에 닿을 때까지도 진짜를 못 가려내면… 크크크.\n\n— 괴도 울퉁불퉁' },
    { who: 'narr', text: '철컥! 특별전 문이 모두 잠겨요. 고구려관 입구의 불빛만 켜져 있어요.', sfx: 'door' },
    { who: 'hiro', text: '네 왕국은 고구려, 백제, 신라, 가야! 두 나라는… 통일 신라와 발해일까요?' },
    { who: 'gwanjang', text: '(등딱지 속에서 쓱 나오며) 오늘 밤 특별전에 남아 있던 사람은 다섯이에요. 경비원 범수 씨는 내내 복도에 있었고요.' },
    { who: 'hiro', text: '용의자 다섯 명을 증거 수첩에 적어 둘게요. 누가 의심스러운지는 탐정님이 직접 표시해 주세요!' },
  ]},
];

export const OBJECTIVES = [
  '1번 방 고구려관을 조사해요',
  '2번 방 백제관을 조사해요',
  '3번 방 신라관을 조사해요',
  '4번 방 가야 철 공방을 조사해요',
  '5번 방 남북국관을 조사해요',
  '최종 추리로 범인을 밝혀요',
  '사건 해결!',
];

// 방 안 조사 지점
//  say: 바로 하는 말 / before·after: 자물쇠를 풀기 전·후 (after.ev가 있으면 그 증거 그림을 크게 보여 줘요)
export const ROOMS = {
  goguryeo: {
    no: 1, stage: 0, name: '고구려관', sub: '수도를 옮긴 왕국의 방', bg: A + 'art/room1.webp',
    letter: '고구려는 수도를 여러 번 옮겨 가며 커졌지. 왕국이 커진 순서를 맞혀 봐라. 내 그림자라도 밟고 싶다면.',
    npc: { who: 'galgi', x: 70, y: 99, h: 50 },
    intro: [
      { who: 'galgi', text: '히힝! 탐정님, 저는 여기서 내일 \'말 타고 활쏘기\' 체험 리허설을 했어요. 영상도 찍어 뒀다고요!' },
      { who: 'hiro', text: '벽화 앞 진열대에 고구려 역사 카드 네 장이 섞여 있어요.' },
    ],
    talk: [{ who: 'galgi', text: '10시부터 10시 30분까지 쉬지 않고 활 시범을 했어요. 카메라에 다 찍혀 있다니까요! 히힝.' }],
    hotspots: [
      { id: 'cards', x: 18, y: 80, label: '역사 카드', action: 'lock' },
      { id: 'mural', x: 25, y: 28, label: '고분 벽화', say: [{ who: 'hiro', text: '말을 타고 활을 쏘는 고구려 사람이에요. 정복 활동을 활발히 한 나라다워요.' }] },
      { id: 'stele', x: 52, y: 38, label: '광개토대왕릉비 모형', say: [{ who: 'hiro', text: '장수왕이 아버지 광개토대왕의 업적을 기리려고 세운 비석이래요.' }] },
      { id: 'camera', x: 10, y: 66, label: '갈기의 카메라', before: '갈기 씨의 카메라예요. 역사 카드를 먼저 맞추면 영상을 볼 수 있을 것 같아요.', after: { ev: 'rehearsal', also: 'shadow' } },
    ],
    lock: {
      type: 'order', title: '순서 맞추기', q: '고구려가 커진 순서대로 카드를 눌러요.',
      items: [
        { id: 'o3', label: '광개토대왕이 활발한 정복으로 영토를 넓힘', img: C + 'gwanggaeto.webp' },
        { id: 'o1', label: '졸본에서 나라를 세움', img: C + 'jolbon.webp' },
        { id: 'o4', label: '장수왕이 수도를 평양으로 옮기고 한강 유역을 차지함', img: C + 'pyeongyang.webp' },
        { id: 'o2', label: '수도를 국내성으로 옮김', img: C + 'gungnae.webp' },
      ],
      answer: ['o1', 'o2', 'o3', 'o4'],
    },
    hints: [
      '나라를 세운 곳이 먼저겠지? 처음 수도는 졸본이야.',
      '광개토대왕과 장수왕은 아버지와 아들이래. 누가 먼저일까?',
      '졸본 → 국내성 → 광개토대왕 → 장수왕(평양) 순서야.',
    ],
    reward: ['rehearsal', 'shadow'],
    solved: [
      { who: 'hiro', text: '졸본에서 국내성, 그리고 평양까지! 고구려는 수도를 옮기며 점점 커졌어요.' },
      { who: 'hiro', text: '갈기 씨의 리허설 영상이에요. 10시부터 10시 30분까지 계속 활 시범을 하고 있어요. 이 시간에 다른 곳에 갈 수 있었을까요?' },
      { who: 'hiro', text: '어? 영상 뒤쪽 창문 너머로, 10시 12분에 둥근 무언가를 안고 가야 공방 쪽으로 가는 그림자가 지나가요. 꼬리가 풍성하네요!' },
    ],
    memoToast: '📒 꼬리가 풍성한 그림자… 수첩에서 용의자들의 겉모습을 비교해 봐요.',
  },
  baekje: {
    no: 2, stage: 1, name: '백제관', sub: '전성기를 이끈 왕들의 방', bg: A + 'art/room2.webp',
    letter: '왕마다 자랑거리가 있지. 짝을 틀리면 칠지도도 너를 못 도와줄걸?',
    npc: { who: 'duru', x: 27, y: 99, h: 56 },
    intro: [
      { who: 'duru', text: '(긴 목을 빼고 설명판을 맞추며) 어머, 탐정님. 저는 여기서 칠지도 설명판을 새로 달고 있었어요. 높이를 맞추느라 한참 걸렸지요.' },
      { who: 'hiro', text: '전성기를 이끈 왕들의 이름표와 업적 카드가 섞여 있어요!' },
    ],
    talk: [{ who: 'duru', text: '작업할 때마다 사진을 찍어 서류철에 붙여 둬요. 기록은 학예사의 기본이니까요.' }],
    hotspots: [
      { id: 'sign', x: 46, y: 64, label: '새 설명판', action: 'lock' },
      { id: 'chilji', x: 61, y: 38, label: '칠지도', say: [{ who: 'hiro', text: '백제가 왜에 보낸 칼이래요. 가지가 일곱 개라서 칠지도예요.' }] },
      { id: 'plain', x: 16, y: 52, label: '한강 평야 모형', say: [{ who: 'hiro', text: '한강 유역은 평야가 넓어 농사짓기 좋고, 다른 나라와 교류하기도 편했대요.' }] },
      { id: 'photos', x: 9, y: 80, label: '두루의 서류철', before: '두루 학예사님 서류철이에요. 사진이 붙어 있지만 아직 볼 수 없어요.', after: { ev: 'photos' } },
      { id: 'window', x: 88, y: 48, label: '창밖 주차장', before: '창밖에 주차장과 트럭이 보여요. 저기도 CCTV가 있을 것 같은데…', after: { ev: 'parking' } },
    ],
    lock: {
      type: 'match', title: '짝 맞추기', q: '왕과 업적을 차례로 눌러 이어요.',
      left: [
        { id: 'geuncho', label: '근초고왕 (백제)' },
        { id: 'gwang', label: '광개토대왕 (고구려)' },
        { id: 'jangsu', label: '장수왕 (고구려)' },
        { id: 'jinheung', label: '진흥왕 (신라)' },
      ],
      right: [
        { id: 'stele', label: '수도를 평양으로 옮기고 광개토대왕릉비를 세움', img: C + 'stele.webp' },
        { id: 'chilji', label: '왜에 칠지도를 보내고 주변 나라와 활발히 교류함', img: C + 'chilji.webp' },
        { id: 'hwarang', label: '화랑도로 인재를 기르고 한강 유역을 차지함', img: C + 'hwarang.webp' },
        { id: 'conquest', label: '활발한 정복 활동으로 북쪽 영토를 넓힘', img: C + 'conquest.webp' },
      ],
      answer: { geuncho: 'chilji', gwang: 'conquest', jangsu: 'stele', jinheung: 'hwarang' },
    },
    hints: [
      '칠지도가 있는 방이니 백제 왕부터 찾아봐.',
      '광개토대왕과 장수왕은 고구려의 아버지와 아들이야. 비석을 세운 건 아들이래.',
      '근초고왕(백제)은 칠지도, 진흥왕(신라)은 화랑도야.',
    ],
    reward: ['photos', 'parking'],
    solved: [
      { who: 'hiro', text: '네 왕의 짝이 모두 맞았어요! 백제는 근초고왕, 고구려는 광개토대왕과 장수왕, 신라는 진흥왕 때 크게 성장했대요.' },
      { who: 'hiro', text: '두루 학예사님 작업 사진에 10시, 10시 15분, 10시 30분 시각이 찍혀 있고 배경은 모두 백제관이에요.' },
      { who: 'hiro', text: '창밖 주차장 CCTV에는 10시부터 10시 40분까지 트럭에서 짐을 정리하는 꺼비 아저씨가 찍혔어요. 두 사람의 말과 맞는지 비교해 볼까요?' },
    ],
    memoToast: '📒 두 증거를 보고 두루와 꺼비를 수첩에 직접 표시해 봐요.',
  },
  silla: {
    no: 3, stage: 2, name: '신라관', sub: '금관의 방', bg: A + 'art/room3.webp',
    letter: '금관은 아무나 못 썼지. 높은 사람들이 어떻게 살았는지 골라 봐라. 진짜를 알아보는 눈이 있다면 말이야.',
    npc: { who: 'nogi', x: 60, y: 99, h: 50 },
    intro: [
      { who: 'nogi', text: '(카메라를 들고) 저는 여기서 금관 사진을 찍었어요. 10시 10분쯤 배터리가 다 돼서 잠깐 나갔다 왔을 뿐이에요!' },
      { who: 'hiro', text: '기와집 모형과 초가집 모형 앞에 생활 카드 여덟 장이 섞여 있어요.' },
    ],
    talk: [{ who: 'nogi', text: '사진은 10시 5분이랑 10시 25분에 찍었어요. 그 사이엔… 배터리 때문에 잠깐 나갔었고요.' }],
    hotspots: [
      { id: 'cards', x: 74, y: 66, label: '생활 카드', action: 'lock' },
      { id: 'crown', x: 33, y: 33, label: '금관 진열장', say: [{ who: 'hiro', text: '너무 번쩍여요. 아주 오래된 금이 이렇게 새것처럼 빛날까요?' }] },
      { id: 'houses', x: 72, y: 45, label: '기와집·초가집 모형', say: [{ who: 'hiro', text: '왕족과 귀족은 기와집, 평민은 초가집에 살았대요. 신분에 따라 생활이 달랐어요.' }] },
      { id: 'armor', x: 9, y: 48, label: '화랑 갑옷 마네킹', say: [{ who: 'hiro', text: '진흥왕은 화랑도로 유능한 인재를 길렀대요.' }] },
      { id: 'camera', x: 47, y: 72, label: '녹이의 카메라', before: '녹이 씨 카메라예요. 생활 카드부터 맞추면 사진을 보여 줄 것 같아요.', after: { ev: 'crownphotos' } },
      { id: 'floor', x: 37, y: 88, label: '진열장 아래 바닥', before: '바닥에 뭔가 반짝이는 것 같은데… 너무 작아서 잘 안 보여요.', after: { ev: 'gold' } },
    ],
    lock: {
      type: 'cards', title: '카드 고르기', q: '왕족·귀족의 생활 카드 4장을 골라요.', pick: 4,
      items: [
        { id: 'silk', label: '화려한 비단 옷', img: C + 'silk.webp' },
        { id: 'hemp', label: '삼베 옷', img: C + 'hemp.webp' },
        { id: 'choga', label: '초가집', img: C + 'choga.webp' },
        { id: 'jewel', label: '금·은 장신구', img: C + 'jewel.webp' },
        { id: 'grain', label: '보리·조 같은 잡곡', img: C + 'grain.webp' },
        { id: 'giwa', label: '기와집', img: C + 'giwa.webp' },
        { id: 'wall', label: '궁궐과 성 쌓기에 동원됨', img: C + 'wall.webp' },
        { id: 'rice', label: '귀한 쌀밥', img: C + 'rice.webp' },
      ],
      answer: ['silk', 'jewel', 'giwa', 'rice'],
    },
    hints: [
      '금관을 쓴 사람들은 어떤 옷과 장신구를 했을까?',
      '쌀은 귀한 곡식이라 주로 지배층이 먹었대.',
      '비단 옷, 금·은 장신구, 기와집, 쌀밥이 왕족과 귀족의 생활이야.',
    ],
    reward: ['crownphotos', 'gold'],
    solved: [
      { who: 'hiro', text: '신분에 따라 옷도, 집도, 먹는 것도 달랐어요.' },
      { who: 'hiro', text: '녹이 씨 카메라를 봐요. 10시 5분 사진의 금관은 은은하게 빛나는데, 10시 25분 사진의 금관은 번쩍번쩍해요. 그 사이에 바뀐 거예요!' },
      { who: 'hiro', text: '그런데 녹이 씨는 바로 그 사이에 신라관을 비웠다고 했죠? 정말 배터리를 바꾸러 갔던 걸까요?' },
      { who: 'hiro', text: '진열장 아래에서 금박 가루가 반짝여요. 복도를 따라 가야 철 공방까지 이어져 있어요!' },
    ],
    memo: { nogi: '10시 10분쯤 신라관을 비움' },
    memoToast: '📒 녹이 카드에 \'10시 10분쯤 자리 비움\' 메모가 붙었어요. 정말 범인일까요? 직접 판단해 봐요!',
  },
  gaya: {
    no: 4, stage: 3, name: '가야 철 공방', sub: '철의 나라의 방', bg: A + 'art/room4.webp',
    letter: '철을 다룰 줄 아는 나라가 있었지. 맞는 말만 골라라. 틀리면 용광로처럼 뜨거운 맛을 볼걸? 크크크.',
    npc: { who: 'yeoul', x: 88, y: 99, h: 50 },
    intro: [
      { who: 'yeoul', text: '(보안경을 내리며) 어머, 탐정님들. 저는 밤새 여기서 덩이쇠를 닦았어요. 용광로요? 오늘은 한 번도 안 켰어요.' },
      { who: 'hiro', text: '공방 책상에 가야에 대한 설명 카드 여덟 장이 놓여 있어요. 맞는 말만 골라야 해요.' },
    ],
    talk: [{ who: 'yeoul', text: '(꼬리를 살랑 흔들며) 용광로는 정말 안 켰다니까요. 덩이쇠만 반짝반짝 닦았어요.' }],
    hotspots: [
      { id: 'cards', x: 50, y: 45, label: '설명 카드', action: 'lock' },
      { id: 'ingot', x: 40, y: 68, label: '덩이쇠', say: [{ who: 'hiro', text: '가야는 철이 많이 나는 곳에 자리 잡고, 철을 다른 나라에 수출했대요.' }] },
      { id: 'armor', x: 78, y: 38, label: '철 갑옷', say: [{ who: 'hiro', text: '철 다루는 기술이 뛰어나서 무기와 갑옷을 만들었대요.' }] },
      { id: 'pottery', x: 94, y: 30, label: '가야 토기 선반', say: [{ who: 'hiro', text: '여러 가지 모양의 토기를 보면 가야 사람들의 생활을 짐작할 수 있대요.' }] },
      { id: 'board', x: 29, y: 33, label: '용광로 기록판', before: '용광로 옆 기록판이에요. 종이가 뒤집혀 붙어 있어요. 설명 카드부터 풀어 볼까요?', after: { ev: 'furnace' } },
      { id: 'bin', x: 66, y: 57, label: '쇠 찌꺼기 통', before: '쇠 찌꺼기가 가득한 통이에요. 뚜껑이 꽉 닫혀 있어요.', after: { ev: 'mold' } },
      { id: 'furnace', x: 13, y: 47, label: '용광로', say: [{ who: 'hiro', text: '가까이 가니 아직 따뜻한 것 같아요… 기분 탓일까요?' }] },
    ],
    lock: {
      type: 'cards', title: '카드 고르기', q: '가야에 대한 맞는 말 4장을 골라요.', pick: 4,
      items: [
        { id: 'one', label: '왕 한 명이 다스리는 하나의 나라였다' },
        { id: 'iron', label: '철이 많이 나는 곳에 자리 잡았다' },
        { id: 'hwarang', label: '화랑도를 만들어 인재를 길렀다' },
        { id: 'league', label: '낙동강 유역에서 여러 나라가 모여 연맹을 이루었다' },
        { id: 'export', label: '철로 만든 무기와 덩이쇠를 다른 나라에 수출했다' },
        { id: 'han', label: '한강 유역의 넓은 평야를 차지했다' },
        { id: 'lead', label: '처음엔 금관가야, 나중엔 대가야가 이끌었다' },
        { id: 'goguryeo', label: '결국 고구려에 통합되었다' },
      ],
      answer: ['iron', 'league', 'export', 'lead'],
    },
    hints: [
      '\'화랑도\'와 \'한강 유역의 평야\'는 다른 나라 이야기였지?',
      '가야는 여러 나라가 모인 \'연맹\'이었대.',
      '가야는 결국 신라에 통합됐어. 철, 연맹, 수출, 금관가야·대가야 카드가 맞는 말이야.',
    ],
    reward: ['furnace', 'mold'],
    solved: [
      { who: 'hiro', text: '가야는 철의 나라! 철이 많이 나는 곳에서 철기를 만들어 수출했대요.' },
      { who: 'hiro', text: '용광로 기록판을 봐요. 9시 20분에 켜졌다가 10시에 꺼졌어요. 여울 씨는 오늘 한 번도 안 켰다고 했는데… 어떻게 된 걸까요?' },
      { who: 'hiro', text: '쇠 찌꺼기 통 안에 둥근 틀 조각이 있어요. 금관 모양을 본뜬 틀(거푸집)이에요!' },
    ],
    memoToast: '📒 여울의 말과 용광로 기록을 비교해서 수첩에 직접 표시해 봐요.',
  },
  namnuk: {
    no: 5, stage: 4, name: '남북국관', sub: '하나가 된 나라와 새 나라의 방', bg: A + 'art/room5.webp',
    letter: '마지막 방이다. 세 나라가 하나가 되고 북쪽에 새 나라가 선 순서를 맞혀라. 그럼 진짜가 잠든 곳이 보일지도?',
    npc: { who: 'nogi', x: 42, y: 99, h: 48 },
    intro: [
      { who: 'nogi', text: '(뒤따라 들어오며) 저 정말 배터리 바꾸러 간 거예요! 까악 씨 가게 충전 영수증도 있다고요!' },
      { who: 'hiro', text: '불국사와 석굴암 모형, 발해 석등이 있어요. 벽에는 빈 사건 카드 자리 네 개와 숫자 자물쇠가 있어요.' },
    ],
    talk: [{ who: 'nogi', text: '영수증은 자물쇠를 다 풀면 보여 드릴게요. 까악 씨 서명도 있어요!' }],
    hotspots: [
      { id: 'plates', x: 72, y: 31, label: '사건 카드 자리', action: 'lock' },
      { id: 'temple', x: 20, y: 40, label: '불국사 모형', say: [{ who: 'hiro', text: '부처의 나라를 현실에 만들고자 지은 절이래요. 석가탑과 다보탑이 있어요.' }] },
      { id: 'cave', x: 67, y: 55, label: '석굴암 모형', say: [{ who: 'hiro', text: '화강암을 쌓아 동굴처럼 만든 절이에요. 안쪽에서 뭔가 살짝 반짝인 것 같은데요?' }] },
      { id: 'lantern', x: 92, y: 46, label: '발해 석등', say: [{ who: 'hiro', text: '발해 수도 상경성 절터에 남은 거대한 석등이래요. 발해는 고구려를 이은 나라예요.' }] },
      { id: 'doc', x: 47, y: 43, label: '신라 촌락 문서', say: [{ who: 'hiro', text: '마을 인구, 땅의 넓이, 가축 수를 조사해 적은 문서래요. 세금을 걷는 데 썼대요.' }] },
    ],
    lock: {
      type: 'combo', title: '2단계 자물쇠',
      steps: [
        { type: 'order', title: '사건 순서', q: '일어난 순서대로 사건 카드를 눌러요.',
          items: [
            { id: 'unify', label: '신라가 당을 물리치고 삼국 통일', img: C + 'unify.webp' },
            { id: 'balhae', label: '대조영이 발해를 세움', img: C + 'balhae.webp' },
            { id: 'baekje', label: '백제 멸망', img: C + 'baekje_fall.webp' },
            { id: 'goguryeo', label: '고구려 멸망', img: C + 'goguryeo_fall.webp' },
          ],
          answer: ['baekje', 'goguryeo', 'unify', 'balhae'] },
        { type: 'keypad', title: '연도 입력', q: '신라가 삼국을 통일한 해는?', slots: [{ len: 3, suffix: '년' }], answer: [676] },
      ],
    },
    hints: [
      '나당 연합군이 먼저 무너뜨린 나라는 백제였대.',
      '발해는 고구려 출신 대조영이 세웠어. 고구려가 무너진 뒤겠지? 통일한 해는 학습지 연표를 떠올려 봐.',
      '백제 → 고구려 → 삼국 통일 → 발해 순서야. 숫자는 676이야.',
    ],
    reward: ['receipt'],
    solved: [
      { who: 'hiro', text: '백제와 고구려가 무너지고, 신라가 당을 물리쳐 삼국을 통일했어요. 그리고 고구려를 이은 발해가 세워졌지요!' },
      { who: 'nogi', text: '자, 보세요! 기념품점 충전 영수증이에요.' },
      { who: 'hiro', text: '10시 10분부터 20분까지 기념품점에서 배터리를 충전했다고 적혀 있어요. 까악 씨 서명도 있네요.' },
      { who: 'hiro', text: '이제 모은 증거로 최종 추리를 할 시간이에요!' },
    ],
  },
};

// 복도의 깃발 (방을 풀 때마다 올라가요): [이름, 색, 올라가는 단계]
export const FLAGS = [['고구려', '#b8433a', 1], ['백제', '#2f4b86', 2], ['신라', '#4f8a4a', 3], ['가야', '#c99a3a', 4], ['통일 신라', '#2f6f8a', 5], ['발해', '#9a3a5a', 5]];

export const NPC_TALK = {
  beomsu: () => [{ who: 'beomsu', text: '또 만났네요, 탐정님! 오늘은 10시쯤 복도에서 반짝이는 걸 본 것 같은데… 손전등 빛이 반사된 건지도 모르겠어요.' }],
  kkaak: () => [{ who: 'kkaak', text: '이번엔 제가 의심받을 일은 없겠죠? 까악! 아, 참. 아까 사진사 녹이가 카메라 배터리를 충전하러 왔었어요.' }],
  gwanjang: () => [{ who: 'gwanjang', text: '(등딱지에서 고개만 쏙) 진짜 금관은 1,500년 넘게 땅속에서 잠들어 있던 보물이에요. 꼭 찾아 주세요, 탐정님.' }],
};

export const FINAL = {
  culprit: 'yeoul',
  // 이 가운데 3장을 고르면 정답 (창밖의 그림자도 인정)
  accept: ['gold', 'furnace', 'mold', 'shadow'],
  wrong: {
    nogi: '녹이 씨는 10시 10분부터 20분까지 기념품점에서 배터리를 충전했어요. 오히려 녹이 씨 사진 덕분에 금관이 바뀐 시각을 알게 됐지요.',
    galgi: '꼬리가 풍성한 건 맞지만, 갈기 씨는 10시 12분에 리허설 영상 속에서 활을 쏘고 있었어요.',
    duru: '두루 학예사님은 10시부터 10시 30분까지 백제관 작업 사진에 계속 찍혀 있어요.',
    kkeobi: '꺼비 아저씨는 10시부터 10시 40분까지 주차장 CCTV에 찍혀 있어요.',
  },
  weak: '범인은 맞는 것 같은데 증거가 약해요. 가짜 금관을 어디서 만들었는지, 진짜를 어디로 옮겼는지 보여 주는 카드가 필요하지 않을까?',
};

export const ENDING = [
  { bg: A + 'art/room4.webp', lines: [
    { who: 'player', text: '금관을 바꿔치기한 범인은 바로… 금속 복원가 여울 씨예요!' },
    { who: 'yeoul', text: '(보안경을 들어 올리며) 어머, 무슨 증거로요?' },
    { who: 'player', text: '첫째, 신라관 진열장 아래부터 이 공방까지 금박 가루가 길처럼 이어져 있었어요.' },
    { who: 'player', text: '둘째, 용광로는 한 번도 안 켰다고 했지만, 기록판에는 9시 20분부터 10시까지 켜져 있었다고 나와요.' },
    { who: 'player', text: '셋째, 쇠 찌꺼기 통에서 금관 모양 거푸집 조각이 나왔어요. 여기서 가짜 금관을 만든 거죠!' },
    { who: 'hiro', text: '그리고 10시 12분 창밖의 풍성한 꼬리 그림자도… 여울 씨 꼬리 끝에 묻은 금빛 가루가 말해 주는 것 같달까?' },
    { who: 'yeoul', text: '…맞아요. 제 복제품이 진짜만큼 훌륭하다는 걸 보여 주고 싶었어요. 가면 쓴 괴도가 "바꿔 놓아도 아무도 모를걸?" 하고 속삭였거든요. 녹이 씨가 자리를 비운 10분 동안 바꿨어요. 진짜는… 남북국관 석굴암 모형 안에 숨겨 뒀어요.' },
  ]},
  { bg: A + 'art/ending.webp', lines: [
    { who: 'narr', text: '석굴암 모형 안쪽에서 은은하게 빛나는 진짜 신라 금관이 나왔어요.', sfx: 'fanfare' },
  ]},
  { bg: A + 'art/room3.webp', lines: [
    { who: 'gwanjang', text: '여울 씨 솜씨는 정말 대단해요. 하지만 진짜 금관이 귀한 건 반짝여서가 아니에요. 1,500년 넘는 시간과 그 시대 사람들의 이야기가 담겨 있기 때문이지요.' },
    { who: 'yeoul', text: '…네. 다음엔 \'복제품\'이라고 당당히 이름표를 붙여서 체험관에 둘게요. 아이들이 마음껏 만져 볼 수 있게요.' },
    { who: 'narr', text: '그때 진열장 유리에 또 쪽지 한 장이 붙어 있었어요.' },
    { letter: '반짝이는 가짜에 속지 않다니, 제법인데?\n다음엔 산속 깊은 곳, 나무판에 새긴 글자들이 잠든 곳에서 만나자. 크크크.\n\n— 진짜 괴도 울퉁불퉁' },
    { who: 'hiro', text: '나무판에 새긴 글자들… 팔만대장경일까요? 다음은 고려 시대랄까?' },
  ]},
  { bg: A + 'art/cover.webp', lines: [
    { who: 'duru', text: '다음 날 특별전 개막식! 관람객 여러분, 퀴즈 하나 낼게요. 삼국 시대 사람들의 신분은 크게 몇 가지로 나뉘었을까요?' },
  ]},
];

export const EPILOGUE_LOCK = {
  type: 'keypad', title: '두루의 퀴즈', q: '삼국 시대 신분은 크게 몇 가지?', slots: [{ len: 1, suffix: '가지' }], answer: [3],
  hints: ['금관을 쓴 사람들도 있었고, 농사를 짓는 사람들도 있었어.', '귀족, 평민, 그리고 하나 더!', '귀족·평민·천민, 모두 세 가지야.'],
};

export const EPILOGUE_END = [
  { who: 'hiro', text: '귀족, 평민, 천민! 신분에 따라 옷도, 집도, 먹는 것도 달랐지요.' },
  { who: 'goreuni', text: '진짜를 알아보는 눈은 반짝임이 아니라 이야기를 보는 눈이라네. 자네는 오늘 그 눈으로 금관을 되찾았군. 다음 사건도 부탁하네.' },
];

export const RESULT_NOTE = '이 이야기에 나오는 박물관과 동물 캐릭터, 사건은 꾸며 낸 것이에요.<br>삼국과 가야, 통일 신라와 발해의 역사와 문화유산은 교과서에 나오는 사실이에요.';
