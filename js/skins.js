export const BIRD_FRAMES = [
  [
    '......kkkkkk.....',
    '....kkllllwwkk...',
    '...klllyywwwwyk..',
    '..klyyyyywwwkwwk.',
    '.kwwwwwyywwwkwwk.',
    '.kwwwwwyyywwwwkk.',
    '.kwwwwwyyyykrrrrk',
    '..kkkkkyyykrrrrrk',
    '...kyyyyyykrrrrk.',
    '....kssssykkkkk..',
    '.....kssssyk.....',
    '......kkkkk......'
  ],
  [
    '......kkkkkk.....',
    '....kkllllwwkk...',
    '...klllyywwwwyk..',
    '..klyyyyywwwkwwk.',
    '..kyyyyyywwwkwwk.',
    '.kwwwwwyyywwwwkk.',
    '.kwwwwwyyyykrrrrk',
    '.kwwwwwyyykrrrrrk',
    '..kkkkkyyykrrrrk.',
    '....kssssykkkkk..',
    '.....kssssyk.....',
    '......kkkkk......'
  ],
  [
    '......kkkkkk.....',
    '....kkllllwwkk...',
    '...klllyywwwwyk..',
    '..klyyyyywwwkwwk.',
    '..kyyyyyywwwkwwk.',
    '..kyyyyyyywwwwkk.',
    '.kwwwwwyyyykrrrrk',
    '.kwwwwwyyykrrrrrk',
    '.kwwwwwyyykrrrrk.',
    '..kkkkkssykkkkk..',
    '.....kssssyk.....',
    '......kkkkk......'
  ]
];

const CUSTOM_BASE = {
  chicken: {
    pal: { k: '#2c2c2c', w: '#ffffff', c: '#f2f2f2', s: '#d0d7de', r: '#e63946', d: '#b5171e', o: '#f4a261', y: '#f7c924' },
    c0: 0, r0: -3,
    base: [
      '.......rr.r......',
      '......krkkrk.....',
      '......krrrrk.....',
      '......kkkkkk.....',
      '....kkwwwwwwkk...',
      '...kwwwwwwwwwwk..',
      '..kwwwwwcwwwkwwk.',
      '..kwwwwwcwwwkwwk.',
      '..kwwwwwccwwwwkk.',
      '..kccccccwckooook',
      '..kccccccckoooook',
      '...kssssskkrrork.',
      '....kssssckdrk...',
      '.....kssssck.....',
      '......kkkkk......'
    ],
    wings: [
      { r: 4, c: 1, rows: ['kwwwwk', 'kwwwwk', 'kccwwk', '.kkkk.'] },
      { r: 5, c: 1, rows: ['kwwwwk', 'kwwwwk', 'kccwwk', '.kkkk.'] },
      { r: 6, c: 1, rows: ['kwwwwk', 'kcccck', 'kssssk', '.kkkk.'] }
    ]
  },
  penguin: {
    pal: { k: '#141b29', b: '#1f2d47', l: '#3c527a', w: '#f8fafc', s: '#cbd5e1', o: '#ff8c00', y: '#ffd166', c: '#72efdd' },
    c0: -1, r0: -1,
    base: [
      '.......kkkkkk.....',
      '.....kkbllllbkk...',
      '....kbbbbbbwwbbk..',
      '...kbbbbbbwwwwbbk.',
      '..kbbbbbbwwwkwwbk.',
      '..kbbbbbbwwwkwwbk.',
      '..kbbbbbbwwwwbbkk.',
      '..kbbwwwwwwwkoook.',
      '..kbbwwwwwwkooyok.',
      '...kbwwwwwwkoook..',
      '....ksswwwwkkkk...',
      '.....ksssswk......',
      '......kkkkk.......'
    ],
    wings: [
      { r: 4, c: 1, rows: ['kllllk', 'kbbbbk', '.kkkk.'] },
      { r: 5, c: 1, rows: ['kllllk', 'kbbbbk', '.kkkk.'] },
      { r: 6, c: 1, rows: ['kbbbbk', 'kbbllk', '.kkkk.'] }
    ]
  },
  duck: {
    pal: { k: '#2c2c2c', y: '#ffe033', l: '#fff59d', s: '#e6b800', w: '#ffffff', o: '#ff7b00', d: '#cc5803' },
    c0: -2, r0: -2,
    base: [
      '.........kk.......',
      '........kyyk......',
      '........kkkkkk....',
      '......kkllllwwkk..',
      '.....klllyywwwwyk.',
      '.kk.klyyyyywwwkwwk',
      'kyykklyyyyywwwkwwk',
      '.kkkyyyyyyywwwwkk.',
      '...kyyyyyyykoooook',
      '....kyyyyykdoooook',
      '.....kssssykoook..',
      '......ksssskkkkk..',
      '.......kssssyk....',
      '........kkkkk.....'
    ],
    wings: [
      { r: 4, c: 1, rows: ['.klllk', 'klyyyk', 'kyyyyk', '.kkkk.'] },
      { r: 5, c: 1, rows: ['.klllk', 'klyyyk', 'kyyyyk', '.kkkk.'] },
      { r: 6, c: 1, rows: ['kyyyyk', 'kssssk', '.kkkk.'] }
    ]
  },
  owl: {
    pal: { k: '#261810', b: '#8d5b3e', l: '#c48e69', d: '#5c3824', c: '#f2dfc4', w: '#ffffff', a: '#ffb703', o: '#fb8500' },
    c0: 0, r0: -2,
    base: [
      '....kk...kk......',
      '...kbbkkkbbk.....',
      '...kblbbbbbk.....',
      '..kbbbccccbbbk...',
      '.kbbbccaaacbwk...',
      '.kbbbccakaacbk...',
      '.kbbbccaaacobk...',
      '..kbbbcccckoook..',
      '..kbbcccccckodk..',
      '...kbbdcccdkkk...',
      '....kdcdcdck.....',
      '.....kddddk......',
      '......kkkk.......'
    ],
    wings: [
      { r: 4, c: 0, rows: ['.kllk', 'kbbbk', 'kdddk', '.kkk.'] },
      { r: 5, c: 0, rows: ['.kllk', 'kbbbk', 'kdddk', '.kkk.'] },
      { r: 6, c: 0, rows: ['kbbbk', 'kdddk', '.kkk.'] }
    ]
  },
  ninja_bird: {
    pal: { k: '#0d0d12', g: '#22242f', l: '#44485c', r: '#e63946', m: '#9d0208', w: '#ffffff', b: '#ff2a2a' },
    c0: -5, r0: -1,
    base: [
      '...........kkkkkk.....',
      '.........kkggggggkk...',
      '..rrrr..krrrrrrrrrrk..',
      '.rrmmrkkrrrrrrrrrrrrk.',
      'rr...rrkgllggkkwbbkwk.',
      '......kkgggggkwwbbkwk.',
      '......kgggggggkkkkggk.',
      '......kggggggggklllk..',
      '.......kggggggkllllk..',
      '........kgggggklllk...',
      '.........kggggkkkk....',
      '..........kkkkk.......'
    ],
    wings: [
      { r: 4, c: 1, rows: ['kllllk', 'kggggk', '.kkkk.'] },
      { r: 5, c: 1, rows: ['kllllk', 'kggggk', '.kkkk.'] },
      { r: 6, c: 1, rows: ['kggggk', '.kkkk.'] }
    ]
  },
  robot: {
    pal: { k: '#1a202c', s: '#a0aec0', l: '#e2e8f0', d: '#4a5568', c: '#00f5d4', b: '#00bbf9', r: '#ff3b30', o: '#ffbe0b', w: '#ffffff' },
    c0: -4, r0: -3,
    base: [
      '............rr.......',
      '............kk.......',
      '............dd.......',
      '........kkkkkkkkkk...',
      '.......kllllllllllk..',
      '.......klscccccccdk..',
      '..oo..klsccwcccccdk..',
      '.orooklscccccccccddk.',
      '..oo..klsdddddddddk..',
      '.......klslllssldk...',
      '.......klsdddssldk...',
      '........kddddddddk...',
      '.........kkkkkkkk....'
    ],
    wings: [
      { r: 4, c: 1, rows: ['klllk', 'kssck', 'kdddk', '.kkk.'] },
      { r: 5, c: 1, rows: ['klllk', 'kssck', 'kdddk', '.kkk.'] },
      { r: 6, c: 1, rows: ['kssck', 'kdddk', '.kkk.'] }
    ]
  },
  mecha_angel: {
    pal: { k: '#3d3015', w: '#ffffff', c: '#fff8db', l: '#e2e8f0', g: '#ffd700', y: '#fff59d', o: '#f4a261', b: '#74c0fc' },
    c0: -4, r0: -4,
    base: [
      '..........ggggggg.....',
      '.........gyyyyyyyg....',
      '..........ggggggg.....',
      '......................',
      '..........kkkkkk......',
      '........kkwwwwwwkk....',
      '.......kwwwwwcwwwwk...',
      '......kwwwwwwcwwkbwk..',
      '......kwwwwwwcwwkbbk..',
      '......kwwwwwwccwwggk..',
      '......kwwwwwcwwkgoook.',
      '.......kllllcwwkooook.',
      '........klllwwkgoook..',
      '.........klllwkkkkk...',
      '..........kkkkk.......'
    ],
    wings: [
      { r: 2, c: -3, rows: ['kwwwwk.', 'kwwwwyk', '.klllwk', '..kllk.'] },
      { r: 4, c: -3, rows: ['kwwwwyk', 'kwwwwlk', '.kllllk', '..kkkk.'] },
      { r: 6, c: -3, rows: ['kwwwwlk', 'kllllgk', '.kkkkk.'] }
    ]
  },
  kitsune: {
    pal: { k: '#2c1317', w: '#ffffff', c: '#fff1f2', s: '#fecdd3', r: '#e63946', m: '#ff5d8f', g: '#ffd166', o: '#ff7b00' },
    c0: -6, r0: -3,
    base: [
      '..........krr...krk...',
      '..........krwk.krrk...',
      '..........kwwkkkwwk...',
      '........kkwwwwwwwwkk..',
      '..rr...kwwwwwwwwwwwwk.',
      '.rwwrk.kwwwwwrwwkwwrk.',
      'rwwwrkkwwwwwrrwwkwwrk.',
      '.rwwrrkwwwwwwcwwwwwwk.',
      '..rwwrkwwwwwcwwwkoook.',
      '...rr.kssswwcwwkoook..',
      '.......kssswcwkkkokk..',
      '........ksssskkkkk....',
      '.........kssswk.......',
      '..........kkkk........'
    ],
    wings: [
      { r: 4, c: 0, rows: ['kwwrwk', 'kwwwwk', '.kkkk.'] },
      { r: 5, c: 0, rows: ['kwwrwk', 'kwwwwk', '.kkkk.'] },
      { r: 6, c: 0, rows: ['kwwswk', '.kkkk.'] }
    ]
  },
  dragon: {
    pal: { k: '#120305', d: '#2b0b0e', r: '#a4161a', f: '#e5383b', g: '#ffd166', o: '#ff7b00', y: '#fff3b0', s: '#660708' },
    c0: -5, r0: -4,
    base: [
      '..........gg....gg....',
      '.........kgk...kgk....',
      '........kggk.kkgk.....',
      '........kkgkkrrrkk....',
      '.......kgdrrrrrrrfk...',
      '..ff..kdrrddrrrygyrk..',
      '.foofkdrrdddrrryoyrk..',
      '..ff.kdrrrddrrrrgggk..',
      '.....kssrrrrrrkoooook.',
      '......kssrrrrkdoooook.',
      '.......ksssrrkdooodk..',
      '........ksssskkkkkk...',
      '.........kssssk.......',
      '..........kkkk........'
    ],
    wings: [
      { r: 3, c: -2, rows: ['kggk..', 'kfrrk.', 'kssrrk', '.kkkk.'] },
      { r: 5, c: -2, rows: ['kfrrk.', 'kssrrk', 'kddrk.', '.kkk..'] },
      { r: 6, c: -2, rows: ['kssrrk', 'kddrk.', '.kkk..'] }
    ]
  },
  phoenix: {
    pal: { k: '#3d0c02', r: '#d62828', o: '#f77f00', g: '#fcbf49', y: '#fff3b0', w: '#ffffff', m: '#9d0208' },
    c0: -7, r0: -4,
    base: [
      '............gg..yy..gg...',
      '...........krgkkgkkyyk...',
      '............krrggrrrk....',
      '............kkggyyggkk...',
      '..........kkggggggggggkk.',
      '...yy....kgggoorryykwwyk.',
      '.ggoogy.kgggoooryyykwwyk.',
      'yyoooogkkggoooooyyyyggyk.',
      '.rrooggkmmggoooooykggook.',
      '..rrmm.kmmggoooooykgoook.',
      '...rr...kmmrrooooykggok..',
      '.........kmmmrryyykkkk...',
      '..........kmmmrryk.......',
      '...........kkkkkk........'
    ],
    wings: [
      { r: 2, c: -1, rows: ['yyggkk.', 'kgoork.', 'kmmrrk.', '.kkkk..'] },
      { r: 4, c: -1, rows: ['yygggk.', 'kgoork.', 'kmmrrk.', '.kkkk..'] },
      { r: 6, c: -1, rows: ['kgoork.', 'kmmrrk.', '.kkkk..'] }
    ]
  },
  galaxy_phoenix: {
    pal: { k: '#0d0221', r: '#7209b7', o: '#f72585', g: '#4cc9f0', y: '#e0fbfc', w: '#ffffff', m: '#3a0ca3' },
    c0: -7, r0: -4,
    base: [
      '............gg..yy..gg...',
      '...........krgkkgkkyyk...',
      '............krrggrrrk....',
      '............kkggyyggkk...',
      '..........kkggggggggggkk.',
      '...yy....kgggoorryykwwyk.',
      '.ggoogy.kgggoooryyykwwyk.',
      'yyoooogkkggoooooyyyyggyk.',
      '.rrooggkmmggoooooykggook.',
      '..rrmm.kmmggoooooykgoook.',
      '...rr...kmmrrooooykggok..',
      '.........kmmmrryyykkkk...',
      '..........kmmmrryk.......',
      '...........kkkkkk........'
    ],
    wings: [
      { r: 2, c: -1, rows: ['yyggkk.', 'kgoork.', 'kmmrrk.', '.kkkk..'] },
      { r: 4, c: -1, rows: ['yygggk.', 'kgoork.', 'kmmrrk.', '.kkkk..'] },
      { r: 6, c: -1, rows: ['kgoork.', 'kmmrrk.', '.kkkk..'] }
    ]
  },
  celestial_peacock: {
    pal: { k: '#092327', t: '#00a896', c: '#72efdd', e: '#02c39a', g: '#ffd166', y: '#fff3b0', b: '#3a0ca3', w: '#ffffff', d: '#05668d' },
    c0: -7, r0: -4,
    base: [
      '.............g..g..g.....',
      '.............k..k..k.....',
      '............kekkekkk.....',
      '.....gg...kkttttttttkk...',
      '..ggkbgk.kttceeeeettctk..',
      '.kbgkbgkktceeeeetttkwyk..',
      'kbgbkebkktceeeeetttkwyk..',
      '.kbgkbgkkdteeeeetttggyk..',
      '..ggktd.kddtttttttkggggk.',
      '...gkd..kdddtttttkgygyk..',
      '.........kdddtttttggk....',
      '..........kdddddddgk.....',
      '...........kkkkkkkk......'
    ],
    wings: [
      { r: 2, c: 0, rows: ['kccggk.', 'kttcek.', 'kddttk.', '.kkkk..'] },
      { r: 4, c: 0, rows: ['kccggk.', 'kttcek.', 'kddttk.', '.kkkk..'] },
      { r: 6, c: 0, rows: ['kttcek.', 'kddttk.', '.kkkk..'] }
    ]
  },
  frost_dragon: {
    pal: { k: '#0d1b2a', i: '#caf0f8', b: '#00b4d8', s: '#48cae4', d: '#023e8a', w: '#ffffff', c: '#90e0ef', y: '#e0fbfc' },
    c0: -6, r0: -4,
    base: [
      '...........ww....ww.....',
      '..........kiw...kiw.....',
      '.........kiik.kkiw......',
      '.........kkikksiskk.....',
      '........kdsssbbbbssk....',
      '..ic...kdssddbbccwibk...',
      '.iwwickdssdddbbccwibk...',
      '..ic..kdsssddbbccciik...',
      '......kddssbbbbkiiiiik..',
      '.......kddssbbkciiiiik..',
      '........kdddsbkciiddk...',
      '.........kddddkkkkkk....',
      '..........kddddk........',
      '...........kkkk.........'
    ],
    wings: [
      { r: 3, c: -2, rows: ['kiik..', 'kscbk.', 'kddbbk', '.kkkk.'] },
      { r: 5, c: -2, rows: ['kscbk.', 'kddbbk', 'kdddk.', '.kkk..'] },
      { r: 6, c: -2, rows: ['kddbbk', 'kdddk.', '.kkk..'] }
    ]
  },
  celestial_unicorn: {
    pal: { k: '#3c2a4d', w: '#ffffff', l: '#f8f0fc', s: '#d0bfff', g: '#ffd43b', y: '#fff3bf', p: '#ff8fab', c: '#66d9e8', v: '#b197fc' },
    c0: -6, r0: -5,
    base: [
      '................gy......',
      '...............kggk.....',
      '..............kggk......',
      '.........pp.kkwwwwwk....',
      '........pvvkwwlwwwwwwk..',
      '..pp...pvcckwwlwwwkwlk..',
      '.pvvp.pvvcckwwlwwwkwlk..',
      'ccvvppvvccckwwwwwwwwkk..',
      '.cggppvvvkksswwwwkggggk.',
      '..cg.kss..kssswwkgyyygk.',
      '..........ksssswkkkkkk..',
      '...........ksssswk......',
      '............kkkkk.......'
    ],
    wings: [
      { r: 2, c: -1, rows: ['kwwwwk.', 'klssgk.', '.kssvk.', '..kkk..'] },
      { r: 4, c: -1, rows: ['kwwwwk.', 'klssgk.', '.kssvk.', '..kkk..'] },
      { r: 6, c: -1, rows: ['klssgk.', 'kssvk..', '.kkk...'] }
    ]
  },
  void_reaper: {
    pal: { k: '#05010a', d: '#1a0933', v: '#5a189a', p: '#f72585', c: '#00f5d4', w: '#ffffff', m: '#3c096c' },
    c0: -6, r0: -4,
    base: [
      '...........kkkkkk.......',
      '.........kkddddddkk.....',
      '........kddvvvvvvddk....',
      '.......kdvvmmmmmmvddk...',
      '..pp..kdvvmmkkkkmmvdk...',
      '.pvcpkdvvmmkccwkmmvdk...',
      '..pp.kdvvmmkccwkmmvdk...',
      '.....kdvvmmmkkkkmmddk...',
      '......kdmvvvmmmmkddppk..',
      '.......kdmvvvmmkdpppdk..',
      '........kddmvmkkddddk...',
      '.........kdddkk..kk.....',
      '..........kkk...........'
    ],
    wings: [
      { r: 3, c: -2, rows: ['kppck.', 'kvvdk.', 'kdddk.', '.kkk..'] },
      { r: 5, c: -2, rows: ['kppck.', 'kvvdk.', 'kdddk.', '.kkk..'] },
      { r: 6, c: -2, rows: ['kvvdk.', 'kdddk.', '.kkk..'] }
    ]
  },
  solar_emperor: {
    pal: { k: '#3d1d00', w: '#ffffff', y: '#fff3b0', g: '#ffd60a', o: '#ff7b00', r: '#e63946', l: '#ffea00', s: '#cc5803' },
    c0: -7, r0: -5,
    base: [
      '...........g..y..g.......',
      '..........koykyyok.......',
      '..........krggggork......',
      '.........kkwyggywkk......',
      '........kwwyyyyyywwk.....',
      '..yy...kwwyyggyykwwyk....',
      '.googykwwyyggyyykwwyk....',
      'yyoolgkkwwyyyyyyygwlk....',
      '.rroogksswwyyyyykgoook...',
      '..rrs.ksswyyyyyykgooook..',
      '...r...ksswggyykggook....',
      '........ksssggggkkkk.....',
      '.........ksssggk.........',
      '..........kkkkk..........'
    ],
    wings: [
      { r: 1, c: -2, rows: ['yywwkk..', 'kggwwyk.', 'koorrgk.', '.kkkkk..'] },
      { r: 3, c: -2, rows: ['yywwgk..', 'kggwyyk.', 'koorrgk.', '.kkkkk..'] },
      { r: 5, c: -2, rows: ['kggwyyk.', 'koorrgk.', '.kkkkk..'] }
    ]
  }
};

export const SKINS = [
  // TIER 1: Classic + Recolors (flat 50 gold)
  { id: 'classic', name: 'Vàng Cổ Điển', price: 0, tier: 'common', palette: { k: '#2c2c2c', y: '#f7d51d', l: '#fff380', s: '#e59400', w: '#ffffff', r: '#f05025' } },
  { id: 'blue', name: 'Xanh Băng', price: 50, tier: 'common', palette: { k: '#1c2833', y: '#3498db', l: '#85c1e9', s: '#1f618d', w: '#ffffff', r: '#f39c12' } },
  { id: 'mint', name: 'Bạc Hà', price: 50, tier: 'common', palette: { k: '#133330', y: '#2ec4b6', l: '#a8f0e8', s: '#1b8a7e', w: '#ffffff', r: '#ff6b6b' } },
  { id: 'red', name: 'Đỏ Lửa', price: 50, tier: 'common', palette: { k: '#2c1515', y: '#e74c3c', l: '#ff8a80', s: '#a93226', w: '#ffffff', r: '#f5b041' } },
  { id: 'peach', name: 'Hồng Đào', price: 50, tier: 'common', palette: { k: '#3d1c2a', y: '#ff758f', l: '#ffc2d1', s: '#c94c70', w: '#ffffff', r: '#ffb703' } },
  { id: 'emerald', name: 'Ngọc Lục Bảo', price: 50, tier: 'common', palette: { k: '#14291c', y: '#2ecc71', l: '#a9dfbf', s: '#1e8449', w: '#ffffff', r: '#e67e22' } },
  { id: 'orange', name: 'Cam Rực', price: 50, tier: 'common', palette: { k: '#331a00', y: '#fb8500', l: '#ffd166', s: '#cc5803', w: '#ffffff', r: '#d62828' } },
  { id: 'purple', name: 'Tím Hoàng Gia', price: 50, tier: 'common', palette: { k: '#21132e', y: '#9b59b6', l: '#d7bde2', s: '#6c3483', w: '#ffffff', r: '#f1c40f' } },
  { id: 'white', name: 'Bồ Câu Trắng', price: 50, tier: 'common', palette: { k: '#2b3440', y: '#eef2f7', l: '#ffffff', s: '#bcc7d6', w: '#ffffff', r: '#f77f00' } },

  // TIER 2-4: Custom Remodeled Birds (price scales by design)
  { id: 'chicken', name: 'Gà Mào Đỏ', price: 150, tier: 'rare', model: 'chicken' },
  { id: 'penguin', name: 'Chim Cánh Cụt', price: 220, tier: 'rare', model: 'penguin' },
  { id: 'duck', name: 'Vịt Hoàng Tộc', price: 280, tier: 'rare', model: 'duck' },
  { id: 'owl', name: 'Cú Mèo Cổ', price: 360, tier: 'epic', model: 'owl' },
  { id: 'ninja_bird', name: 'Quạ Ninja', price: 450, tier: 'epic', model: 'ninja_bird', trail: 'shadow' },
  { id: 'robot', name: 'Cyborg Thép', price: 550, tier: 'epic', model: 'robot', trail: 'spark' },
  { id: 'mecha_angel', name: 'Thiên Sứ', price: 680, tier: 'legend', model: 'mecha_angel', trail: 'gold' },
  { id: 'kitsune', name: 'Hồ Ly Cửu Vĩ', price: 820, tier: 'legend', model: 'kitsune', trail: 'sakura' },
  { id: 'dragon', name: 'Hắc Long Vương', price: 980, tier: 'mythic', model: 'dragon', trail: 'fire' },
  { id: 'phoenix', name: 'Phượng Hoàng Lửa', price: 1200, tier: 'mythic', model: 'phoenix', trail: 'phoenix' },
  { id: 'galaxy_phoenix', name: 'Phượng Ngân Hà', price: 1500, tier: 'mythic', model: 'galaxy_phoenix', trail: 'galaxy' },
  { id: 'celestial_peacock', name: 'Khổng Tước Thần', price: 1650, tier: 'mythic', model: 'celestial_peacock', trail: 'peacock' },
  { id: 'frost_dragon', name: 'Băng Long Chí Tôn', price: 1850, tier: 'mythic', model: 'frost_dragon', trail: 'ice' },
  { id: 'celestial_unicorn', name: 'Kỳ Lân Ánh Sáng', price: 2100, tier: 'mythic', model: 'celestial_unicorn', trail: 'rainbow' },
  { id: 'void_reaper', name: 'Tử Thần Hư Không', price: 2400, tier: 'mythic', model: 'void_reaper', trail: 'void' },
  { id: 'solar_emperor', name: 'Thái Dương Thần', price: 2800, tier: 'mythic', model: 'solar_emperor', trail: 'solar' }
];

export const ACC_PALETTE = {
  k: '#1a1a1f',
  w: '#ffffff',
  b: '#00e5ff',
  u: '#1e88e5',
  r: '#e63946',
  m: '#9d0208',
  g: '#ffd700',
  y: '#ffea00',
  l: '#fff59d',
  p: '#ff758f',
  q: '#c94c70',
  d: '#2b2d42',
  n: '#4a4e69',
  s: '#cbd5e1',
  a: '#94a3b8',
  v: '#5a189a',
  e: '#7b2cbf',
  i: '#caf0f8',
  o: '#ff7b00',
  c: '#4cc9f0',
  t: '#f4a261'
};

export const ACCESSORIES = [
  // Common (15 - 65)
  { id: 'none', name: 'Không có', price: 0, tier: 'common', rows: [] },
  {
    id: 'blush', name: 'Má Hồng', price: 15, tier: 'common',
    rows: [
      { r: 5, c: 7, row: 'pp' },
      { r: 6, c: 7, row: 'pq' }
    ]
  },
  {
    id: 'glasses', name: 'Kính Râm', price: 25, tier: 'common',
    rows: [
      { r: 2, c: 9, row: 'kkkkkkk' },
      { r: 3, c: 4, row: 'kkkkkkkwkkkk' },
      { r: 4, c: 9, row: 'kkbkkkk' },
      { r: 5, c: 10, row: 'kkkkk' }
    ]
  },
  {
    id: 'ribbon', name: 'Nơ Hồng', price: 35, tier: 'common',
    rows: [
      { r: -3, c: 4, row: 'kk..kk' },
      { r: -2, c: 3, row: 'kppkppk' },
      { r: -1, c: 3, row: 'kpqrqpk' },
      { r: 0, c: 4, row: 'kk.kk' }
    ]
  },
  {
    id: 'cap', name: 'Mũ Lưỡi Trai', price: 50, tier: 'common',
    rows: [
      { r: -3, c: 5, row: 'kkkkkk' },
      { r: -2, c: 4, row: 'kcuwuuk' },
      { r: -1, c: 4, row: 'kuuuuukkkk' },
      { r: 0, c: 4, row: 'kkkkkkkkkkk' }
    ]
  },
  {
    id: 'scarf', name: 'Khăn Quàng', price: 65, tier: 'common',
    backRows: [
      { r: 7, c: -3, row: 'krrrk' },
      { r: 8, c: -4, row: 'krmmmk' },
      { r: 9, c: -4, row: 'kmr.k' },
      { r: 10, c: -3, row: 'kk' }
    ],
    rows: [
      { r: 8, c: 3, row: 'krrrrrrrk' },
      { r: 9, c: 3, row: 'kmrmmrmk' },
      { r: 10, c: 5, row: 'kkkkk' }
    ]
  },

  // Rare (80 - 150)
  {
    id: 'bandana', name: 'Băng Đô Ninja', price: 80, tier: 'rare',
    backRows: [
      { r: 1, c: -4, row: 'krrk' },
      { r: 2, c: -5, row: 'krmmkk' },
      { r: 3, c: -5, row: 'krrk' },
      { r: 4, c: -4, row: 'kk' }
    ],
    rows: [
      { r: 1, c: 3, row: 'krrrrrrrrk' },
      { r: 2, c: 2, row: 'krrksswskk' }
    ]
  },
  {
    id: 'headphones', name: 'Tai Nghe Gaming', price: 100, tier: 'rare',
    rows: [
      { r: -2, c: 5, row: 'kkkkkk' },
      { r: -1, c: 4, row: 'krrgrrk' },
      { r: 0, c: 3, row: 'kk' },
      { r: 1, c: 3, row: 'kk' },
      { r: 2, c: 2, row: 'kkkk' },
      { r: 3, c: 1, row: 'krbrk' },
      { r: 4, c: 1, row: 'krmrk' },
      { r: 5, c: 2, row: 'kkkk' }
    ]
  },
  {
    id: 'tophat', name: 'Mũ Ảo Thuật', price: 125, tier: 'rare',
    rows: [
      { r: -6, c: 5, row: 'kkkkkkk' },
      { r: -5, c: 5, row: 'kdnndnk' },
      { r: -4, c: 5, row: 'kdndddk' },
      { r: -3, c: 5, row: 'kdddddk' },
      { r: -2, c: 5, row: 'krrmgrk' },
      { r: -1, c: 3, row: 'kkkkkkkkkkk' },
      { r: 0, c: 3, row: 'kdddddddddk' }
    ]
  },
  {
    id: 'visor', name: 'Kính Cyber', price: 150, tier: 'rare', fx: 'visor_scan',
    rows: [
      { r: 1, c: 8, row: 'kkkkkkkk' },
      { r: 2, c: 7, row: 'kdccccwck' },
      { r: 3, c: 3, row: 'kkkkkbbbbbbk' },
      { r: 4, c: 7, row: 'kdbbbbbbk' },
      { r: 5, c: 8, row: 'kkkkkkkk' }
    ]
  },

  // Epic (180 - 420)
  {
    id: 'halo', name: 'Vòng Thiên Thần', price: 180, tier: 'epic', fx: 'halo_glow',
    rows: [
      { r: -5, c: 5, row: 'lgggggl' },
      { r: -4, c: 4, row: 'gw...wg' },
      { r: -3, c: 5, row: 'ggggggg' }
    ]
  },
  {
    id: 'crown', name: 'Vương Miện Vàng', price: 220, tier: 'epic', fx: 'crown_glint',
    rows: [
      { r: -4, c: 4, row: 'k...k...k' },
      { r: -3, c: 4, row: 'kg.kgk.gk' },
      { r: -2, c: 4, row: 'kgggggggk' },
      { r: -1, c: 4, row: 'kgrglgrgk' },
      { r: 0, c: 4, row: 'kkkkkkkkk' }
    ]
  },
  {
    id: 'viking_helm', name: 'Mũ Chiến Thần', price: 260, tier: 'epic',
    rows: [
      { r: -5, c: 1, row: 'kk' },
      { r: -4, c: 0, row: 'kwi' },
      { r: -3, c: 0, row: 'kwwk..kkk' },
      { r: -2, c: 1, row: 'ksskkssskk' },
      { r: -1, c: 2, row: 'kkssggssskk' },
      { r: 0, c: 3, row: 'kgggggggggk' }
    ],
    // Right curved horn mirrored on top
    extraRows: [
      { r: -5, c: 13, row: 'kk' },
      { r: -4, c: 13, row: 'iwk' },
      { r: -3, c: 12, row: 'kwwk' },
      { r: -2, c: 11, row: 'kssk' }
    ]
  },
  {
    id: 'royal_cape', name: 'Áo Choàng Vua', price: 340, tier: 'epic',
    backRows: [
      { r: 4, c: -3, row: 'krrrk' },
      { r: 5, c: -5, row: 'krrrrrk' },
      { r: 6, c: -6, row: 'krrmrrrk' },
      { r: 7, c: -7, row: 'krrrmmrrk' },
      { r: 8, c: -7, row: 'krmmmmmrk' },
      { r: 9, c: -6, row: 'kwwmwwwk' },
      { r: 10, c: -5, row: 'kkkkkkk' }
    ],
    rows: [
      { r: 7, c: 3, row: 'kwwwwwwk' },
      { r: 8, c: 3, row: 'krrggrrk' },
      { r: 9, c: 4, row: 'kmmmmk' }
    ]
  },
  {
    id: 'wizard_hat', name: 'Mũ Pháp Sư', price: 420, tier: 'epic', fx: 'sparkle',
    rows: [
      { r: -7, c: 4, row: 'kk' },
      { r: -6, c: 3, row: 'kekk' },
      { r: -5, c: 4, row: 'kevk' },
      { r: -4, c: 4, row: 'kvgvvk' },
      { r: -3, c: 4, row: 'kvvvvvk' },
      { r: -2, c: 3, row: 'keevveek' },
      { r: -1, c: 2, row: 'kkggggggkk' },
      { r: 0, c: 1, row: 'kkvvvvvvvvvkk' }
    ]
  },

  // Legend (550 - 980)
  {
    id: 'diamond_crown', name: 'Miện Kim Cương', price: 550, tier: 'legend', fx: 'diamond',
    rows: [
      { r: -5, c: 8, row: 'k' },
      { r: -4, c: 4, row: 'k..kck..k' },
      { r: -3, c: 4, row: 'kskcbcksk' },
      { r: -2, c: 4, row: 'ksbkwkbsk' },
      { r: -1, c: 4, row: 'kicibicik' },
      { r: 0, c: 4, row: 'kkkkkkkkk' }
    ]
  },
  {
    id: 'samurai_crest', name: 'Mũ Samurai', price: 680, tier: 'legend', fx: 'sakura_acc',
    backRows: [
      { r: 0, c: 1, row: 'kdk' },
      { r: 1, c: 0, row: 'kdrk' },
      { r: 2, c: 0, row: 'kddk' }
    ],
    rows: [
      { r: -5, c: 3, row: 'kk.....kk' },
      { r: -4, c: 3, row: 'kgk.g.kgk' },
      { r: -3, c: 4, row: 'kggkgkggk' },
      { r: -2, c: 4, row: 'kggrgrggk' },
      { r: -1, c: 3, row: 'kkddggddkk' },
      { r: 0, c: 2, row: 'kddrrrrddkk' }
    ]
  },
  {
    id: 'flaming_halo', name: 'Vòng Lửa Thần', price: 820, tier: 'legend', fx: 'fire_ring',
    rows: [
      { r: -7, c: 5, row: 'o..y..o' },
      { r: -6, c: 4, row: 'ogo.y.ogo' },
      { r: -5, c: 3, row: 'rgy...ygr' },
      { r: -4, c: 4, row: 'oggggggo' },
      { r: -3, c: 5, row: 'rorgror' }
    ]
  },
  {
    id: 'spirit_sword', name: 'Thánh Kiếm', price: 980, tier: 'legend', fx: 'sword',
    rows: []
  },

  // Mythic (1200 - 1800)
  {
    id: 'lightning_aura', name: 'Lôi Điện Chí Tôn', price: 1200, tier: 'mythic', fx: 'lightning',
    rows: [
      { r: -4, c: 4, row: 'b..c.c..b' },
      { r: -3, c: 5, row: 'cbwkwbc' },
      { r: -2, c: 4, row: 'kcwcwcwck' },
      { r: -1, c: 4, row: 'kbbbbbbbk' },
      { r: 0, c: 5, row: 'kccccck' }
    ]
  },
  {
    id: 'orbit_orbs', name: 'Tam Bảo Tinh Cầu', price: 1450, tier: 'mythic', fx: 'orbs',
    rows: []
  },
  {
    id: 'god_wings', name: 'Đôi Cánh Thần', price: 1800, tier: 'mythic', fx: 'god_wings',
    rows: [
      { r: -6, c: 8, row: 'w' },
      { r: -5, c: 5, row: 'lggwggl' },
      { r: -4, c: 4, row: 'gw.l.wg' },
      { r: -3, c: 5, row: 'lgggggl' }
    ]
  },
  {
    id: 'dragon_aura', name: 'Hào Quang Long', price: 2200, tier: 'mythic', fx: 'dragon_ring',
    rows: [
      { r: -5, c: 3, row: 'go.....og' },
      { r: -4, c: 4, row: 'kgy.l.ygk' },
      { r: -3, c: 4, row: 'kgrglgrgk' },
      { r: -2, c: 4, row: 'krorgrork' },
      { r: -1, c: 4, row: 'kggyyoggk' },
      { r: 0, c: 4, row: 'kkkkkkkkk' }
    ]
  }
];

function drawMatrix(targetCtx, rows, pal, ox, oy, px) {
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch !== '.' && pal[ch]) {
        targetCtx.fillStyle = pal[ch];
        targetCtx.fillRect(ox + c * px, oy + r * px, px, px);
      }
    }
  }
}

function drawRowList(targetCtx, list, pal, ox, oy, px) {
  if (!list || !list.length) return;
  for (const item of list) {
    const cOff = item.c || 0;
    for (let i = 0; i < item.row.length; i++) {
      const ch = item.row[i];
      if (ch !== '.' && pal[ch]) {
        targetCtx.fillStyle = pal[ch];
        targetCtx.fillRect(ox + (cOff + i) * px, oy + item.r * px, px, px);
      }
    }
  }
}

export function drawBirdSprite(targetCtx, skinId, accId, frameIdx, cx, cy, px) {
  const skin = SKINS.find(s => s.id === skinId) || SKINS[0];
  const acc = ACCESSORIES.find(a => a.id === accId);
  const ox = cx - Math.floor((17 * px) / 2);
  const oy = cy - Math.floor((12 * px) / 2);

  if (acc && acc.backRows) {
    drawRowList(targetCtx, acc.backRows, ACC_PALETTE, ox, oy, px);
  }

  if (skin.model && CUSTOM_BASE[skin.model]) {
    const m = CUSTOM_BASE[skin.model];
    drawMatrix(targetCtx, m.base, m.pal, ox + m.c0 * px, oy + m.r0 * px, px);
    const wing = m.wings[frameIdx] || m.wings[1];
    drawMatrix(targetCtx, wing.rows, m.pal, ox + wing.c * px, oy + wing.r * px, px);
  } else {
    drawMatrix(targetCtx, BIRD_FRAMES[frameIdx], skin.palette, ox, oy, px);
  }

  if (acc) {
    drawRowList(targetCtx, acc.rows, ACC_PALETTE, ox, oy, px);
    drawRowList(targetCtx, acc.extraRows, ACC_PALETTE, ox, oy, px);
  }
}
