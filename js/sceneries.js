export const SCENERIES = [
  // TIER 1: Classic + Recolors (flat 100 gold)
  {
    id: 'day', name: 'Ban Ngày', price: 0, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'none',
    skyTop: '#4ec0ca', skyBot: '#4ec0ca', cloud: '#e8fcf5',
    city: '#c8eccf', cityShade: '#b4dfc0', window: '#e5f8e9',
    bush: '#73bf2e', bushBase: '#5ca822',
    pipe: '#73bf2e', pipeLight: '#9ce659', pipeDark: '#558022', pipeStroke: '#2c2c2c',
    ground: '#ded895', groundLine: '#d2c97d', grass: '#73bf2e', grassStripe: '#9ce659', grassDark: '#558022', dirtEdge: '#d7a859'
  },
  {
    id: 'meadow', name: 'Thảo Nguyên', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'none',
    skyTop: '#56ccf2', skyBot: '#b8f2e6', cloud: '#ffffff',
    city: '#a8e6cf', cityShade: '#88d4b8', window: '#dcedc1',
    bush: '#52b788', bushBase: '#40916c',
    pipe: '#40916c', pipeLight: '#74c69d', pipeDark: '#2d6a4f', pipeStroke: '#1b4332',
    ground: '#e9edc9', groundLine: '#ccd5ae', grass: '#52b788', grassStripe: '#95d5b2', grassDark: '#2d6a4f', dirtEdge: '#d4a373'
  },
  {
    id: 'sunset', name: 'Hoàng Hôn', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'sun',
    skyTop: '#ff6b6b', skyBot: '#ffd166', cloud: '#ffe8cc',
    city: '#9b6a8a', cityShade: '#7d4f6d', window: '#ffd194',
    bush: '#5c8d3e', bushBase: '#436b2b',
    pipe: '#d97724', pipeLight: '#f4a261', pipeDark: '#9e4e10', pipeStroke: '#2c2c2c',
    ground: '#e0b879', groundLine: '#cfa05c', grass: '#d97724', grassStripe: '#f4a261', grassDark: '#8c440b', dirtEdge: '#b87635'
  },
  {
    id: 'autumn', name: 'Mùa Thu', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'leaves',
    skyTop: '#d46a4e', skyBot: '#f2cc8f', cloud: '#fff1d6',
    city: '#9c6644', cityShade: '#7f5539', window: '#ffcb77',
    bush: '#e07a5f', bushBase: '#bc4749',
    pipe: '#6b4f3b', pipeLight: '#9c785c', pipeDark: '#4a3425', pipeStroke: '#2b1d14',
    ground: '#ddb892', groundLine: '#c49b72', grass: '#e07a5f', grassStripe: '#f4a261', grassDark: '#9e3b24', dirtEdge: '#b08968'
  },
  {
    id: 'rain', name: 'Mưa Rào', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'rain',
    skyTop: '#3d5a80', skyBot: '#84a5bd', cloud: '#5c7a99',
    city: '#465e78', cityShade: '#35485e', window: '#b8d4e8',
    bush: '#2d6a68', bushBase: '#1d4d4c',
    pipe: '#2b7a78', pipeLight: '#4fa3a0', pipeDark: '#1b4f4e', pipeStroke: '#12263a',
    ground: '#6c7a89', groundLine: '#566370', grass: '#2b7a78', grassStripe: '#4fa3a0', grassDark: '#194a48', dirtEdge: '#4a5562'
  },
  {
    id: 'night', name: 'Ban Đêm', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'night',
    skyTop: '#0b132b', skyBot: '#243b61', cloud: '#283d60',
    city: '#17223b', cityShade: '#10182b', window: '#ffd166',
    bush: '#1f4e43', bushBase: '#153830',
    pipe: '#2a7f76', pipeLight: '#48b5a8', pipeDark: '#1b524c', pipeStroke: '#0d1b2a',
    ground: '#525e75', groundLine: '#424c60', grass: '#2a7f76', grassStripe: '#48b5a8', grassDark: '#164540', dirtEdge: '#3a4459'
  },
  {
    id: 'forest', name: 'Rừng Đom Đóm', price: 100, tier: 'common', pipeStyle: 'classic', horizon: 'city', effect: 'fireflies',
    skyTop: '#132a13', skyBot: '#31572c', cloud: '#244721',
    city: '#1b3b18', cityShade: '#11290f', window: '#ecf39e',
    bush: '#4f772d', bushBase: '#31572c',
    pipe: '#4f772d', pipeLight: '#90a955', pipeDark: '#31572c', pipeStroke: '#132a13',
    ground: '#3f4a2c', groundLine: '#2f3820', grass: '#4f772d', grassStripe: '#90a955', grassDark: '#2a4218', dirtEdge: '#58693d'
  },

  // TIER 2-4: Custom Columns & Landmarks (price scales by design)
  {
    id: 'desert', name: 'Sa Mạc Xương Rồng', price: 220, tier: 'rare', pipeStyle: 'cactus', horizon: 'pyramids', effect: 'sun',
    skyTop: '#ee964b', skyBot: '#f9e79f', cloud: '#fff8e7',
    city: '#d49a6a', cityShade: '#b87d4b', window: '#ffe5b4',
    bush: '#d49a4c', bushBase: '#b57b33',
    pipe: '#3a7d44', pipeLight: '#60a86b', pipeDark: '#25522c', pipeStroke: '#1a361e',
    ground: '#f2cc8f', groundLine: '#e0b36e', grass: '#d48c46', grassStripe: '#f2b872', grassDark: '#995c22', dirtEdge: '#c77d38'
  },
  {
    id: 'bamboo', name: 'Rừng Trúc Cổ', price: 300, tier: 'rare', pipeStyle: 'bamboo', horizon: 'mountains', effect: 'leaves_green',
    skyTop: '#8ecae6', skyBot: '#d8f3dc', cloud: '#f1faee',
    city: '#74a892', cityShade: '#52826e', window: '#d8f3dc',
    bush: '#40916c', bushBase: '#2d6a4f',
    pipe: '#52b788', pipeLight: '#95d5b2', pipeDark: '#2d6a4f', pipeStroke: '#1b4332',
    ground: '#cbb682', groundLine: '#b29d6a', grass: '#52b788', grassStripe: '#b7e4c7', grassDark: '#2d6a4f', dirtEdge: '#9e8452'
  },
  {
    id: 'winter', name: 'Thành Băng Tuyết', price: 380, tier: 'rare', pipeStyle: 'ice', horizon: 'mountains', effect: 'snow',
    skyTop: '#64b5f6', skyBot: '#dff6ff', cloud: '#ffffff',
    city: '#90c2e7', cityShade: '#6fa4cc', window: '#eefaff',
    bush: '#e3f6ff', bushBase: '#c5e8f7',
    pipe: '#4fc3f7', pipeLight: '#d1f4ff', pipeDark: '#0288d1', pipeStroke: '#17486b',
    ground: '#e8f4f8', groundLine: '#cde3ec', grass: '#81d4fa', grassStripe: '#e1f5fe', grassDark: '#29b6f6', dirtEdge: '#90caf9'
  },
  {
    id: 'candy', name: 'Vương Quốc Kẹo', price: 460, tier: 'epic', pipeStyle: 'candy', horizon: 'candy', effect: 'sparkles',
    skyTop: '#ff99c8', skyBot: '#fcf6bd', cloud: '#fff5fa',
    city: '#f4acb7', cityShade: '#e5989b', window: '#fff0f3',
    bush: '#a9def9', bushBase: '#72c2e8',
    pipe: '#ff4d6d', pipeLight: '#ffffff', pipeDark: '#c9184a', pipeStroke: '#590d22',
    ground: '#f8e1c4', groundLine: '#e6c59f', grass: '#ff70a6', grassStripe: '#ffd6e7', grassDark: '#d6336c', dirtEdge: '#e09f7d'
  },
  {
    id: 'sakura', name: 'Đền Hoa Anh Đào', price: 560, tier: 'epic', pipeStyle: 'torii', horizon: 'fuji', effect: 'sakura',
    skyTop: '#ff9ebc', skyBot: '#ffe6ee', cloud: '#fff5f8',
    city: '#c993ab', cityShade: '#a66f89', window: '#fff0f5',
    bush: '#ff8fab', bushBase: '#fb6f92',
    pipe: '#d62828', pipeLight: '#ff5c5c', pipeDark: '#8d1919', pipeStroke: '#2c1315',
    ground: '#e6ddb3', groundLine: '#cfc392', grass: '#ff8fab', grassStripe: '#ffc2d1', grassDark: '#c94c70', dirtEdge: '#c2a878'
  },
  {
    id: 'castle', name: 'Thành Cổ Hiệp Sĩ', price: 680, tier: 'epic', pipeStyle: 'stone', horizon: 'castle', effect: 'embers_soft',
    skyTop: '#2b2d42', skyBot: '#8d5b4c', cloud: '#5e5063',
    city: '#3d3a4b', cityShade: '#2b2838', window: '#ffd166',
    bush: '#435e3e', bushBase: '#2d422a',
    pipe: '#8d99ae', pipeLight: '#edf2f4', pipeDark: '#4a4e69', pipeStroke: '#1c1d2b',
    ground: '#6e6a6a', groundLine: '#545050', grass: '#588157', grassStripe: '#a3b18a', grassDark: '#344e41', dirtEdge: '#806443'
  },
  {
    id: 'ocean', name: 'Thủy Cung San Hô', price: 800, tier: 'legend', pipeStyle: 'coral', horizon: 'reef', effect: 'bubbles',
    skyTop: '#0077b6', skyBot: '#00b4d8', cloud: '#0096c7',
    city: '#023e8a', cityShade: '#012a5e', window: '#90e0ef',
    bush: '#00a896', bushBase: '#028090',
    pipe: '#ff6b6b', pipeLight: '#ffd166', pipeDark: '#b5179e', pipeStroke: '#3a0c2e',
    ground: '#f0d5a8', groundLine: '#dbb982', grass: '#00c49a', grassStripe: '#72efdd', grassDark: '#007f5f', dirtEdge: '#c9a26b'
  },
  {
    id: 'cyber', name: 'Đô Thị Neon Cyber', price: 950, tier: 'legend', pipeStyle: 'laser', horizon: 'city', effect: 'neon',
    skyTop: '#120428', skyBot: '#4a1259', cloud: '#2e0b4f',
    city: '#1e0836', cityShade: '#120324', window: '#00f5d4',
    bush: '#560bad', bushBase: '#3a0ca3',
    pipe: '#7209b7', pipeLight: '#00f5d4', pipeDark: '#3a0ca3', pipeStroke: '#ff2a85',
    ground: '#1a0933', groundLine: '#2d1254', grass: '#f72585', grassStripe: '#4cc9f0', grassDark: '#7209b7', dirtEdge: '#00f5d4'
  },
  {
    id: 'volcano', name: 'Hẻm Núi Dung Nham', price: 1150, tier: 'mythic', pipeStyle: 'obsidian', horizon: 'volcano', effect: 'embers',
    skyTop: '#1a0303', skyBot: '#b71c1c', cloud: '#4a0d0d',
    city: '#2b0909', cityShade: '#1a0404', window: '#ff6d00',
    bush: '#3d0c0c', bushBase: '#240505',
    pipe: '#2d2424', pipeLight: '#ff6d00', pipeDark: '#171111', pipeStroke: '#ff9e00',
    ground: '#2b1b17', groundLine: '#3d241c', grass: '#ff5400', grassStripe: '#ffbd00', grassDark: '#9e0000', dirtEdge: '#ff6d00'
  },
  {
    id: 'space', name: 'Thiên Hà Vô Cực', price: 1400, tier: 'mythic', pipeStyle: 'crystal', horizon: 'crater', effect: 'space',
    skyTop: '#050514', skyBot: '#241452', cloud: '#1d1442',
    city: '#231942', cityShade: '#140f29', window: '#72efdd',
    bush: '#48457a', bushBase: '#2e2b57',
    pipe: '#7209b7', pipeLight: '#b5f8fe', pipeDark: '#3f37c9', pipeStroke: '#80ffdb',
    ground: '#7d8597', groundLine: '#5c677d', grass: '#6c63ff', grassStripe: '#80ffdb', grassDark: '#3a3c8c', dirtEdge: '#4c5468'
  },
  {
    id: 'egypt_gold', name: 'Đền Vàng Pharaoh', price: 1600, tier: 'legend', pipeStyle: 'gold_pillar', horizon: 'sphinx', effect: 'gold_dust',
    skyTop: '#ff9f1c', skyBot: '#fff3b0', cloud: '#fff9e6',
    city: '#d4a373', cityShade: '#b07d4f', window: '#2ec4b6',
    bush: '#c9973e', bushBase: '#9c6e21',
    pipe: '#f4b400', pipeLight: '#fff59d', pipeDark: '#b27b00', pipeStroke: '#4a3200',
    ground: '#e6be6c', groundLine: '#cca047', grass: '#f4b400', grassStripe: '#00bfa5', grassDark: '#8c6200', dirtEdge: '#b07d2c'
  },
  {
    id: 'aurora', name: 'Cực Quang Bắc Cực', price: 1850, tier: 'legend', pipeStyle: 'aurora_ice', horizon: 'mountains', effect: 'aurora',
    skyTop: '#041224', skyBot: '#0f304d', cloud: '#143b59',
    city: '#122c44', cityShade: '#0a1c2e', window: '#72efdd',
    bush: '#1b4965', bushBase: '#0d2b3e',
    pipe: '#00b4d8', pipeLight: '#a9def9', pipeDark: '#023e8a', pipeStroke: '#80ffdb',
    ground: '#d9f2f7', groundLine: '#b2dde6', grass: '#64dfdf', grassStripe: '#c77dff', grassDark: '#0077b6', dirtEdge: '#72efdd'
  },
  {
    id: 'atlantis', name: 'Vương Quốc Atlantis', price: 2100, tier: 'mythic', pipeStyle: 'atlantis', horizon: 'atlantis', effect: 'bubbles_gold',
    skyTop: '#013a63', skyBot: '#01739c', cloud: '#014f86',
    city: '#012a4a', cityShade: '#011d33', window: '#ffd166',
    bush: '#016a70', bushBase: '#01484d',
    pipe: '#e0fbfc', pipeLight: '#ffffff', pipeDark: '#61a5c2', pipeStroke: '#ffd166',
    ground: '#2c6e7a', groundLine: '#1d4f59', grass: '#ffd166', grassStripe: '#80ffdb', grassDark: '#015b6b', dirtEdge: '#f4b400'
  },
  {
    id: 'heaven', name: 'Thiên Giới Hoàng Kim', price: 2450, tier: 'mythic', pipeStyle: 'heaven', horizon: 'heaven', effect: 'feathers',
    skyTop: '#6ec6ff', skyBot: '#fff8db', cloud: '#ffffff',
    city: '#fff4d6', cityShade: '#f0ddb3', window: '#ffd166',
    bush: '#ffffff', bushBase: '#ffe8a3',
    pipe: '#fffdf2', pipeLight: '#ffffff', pipeDark: '#d4b46a', pipeStroke: '#b8860b',
    ground: '#fff9e6', groundLine: '#f2e0ad', grass: '#ffd700', grassStripe: '#fff59d', grassDark: '#c49000', dirtEdge: '#e6b800'
  },
  {
    id: 'blackhole', name: 'Lỗ Đen Thời Không', price: 2900, tier: 'mythic', pipeStyle: 'void_gate', horizon: 'void', effect: 'blackhole',
    skyTop: '#020008', skyBot: '#1f0836', cloud: '#150426',
    city: '#0f031c', cityShade: '#080110', window: '#ff7b00',
    bush: '#2d0c4f', bushBase: '#190530',
    pipe: '#140826', pipeLight: '#ff7b00', pipeDark: '#080212', pipeStroke: '#f72585',
    ground: '#120821', groundLine: '#240f3d', grass: '#ff7b00', grassStripe: '#f72585', grassDark: '#5a189a', dirtEdge: '#ffd166'
  }
];
