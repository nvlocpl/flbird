import { SKINS, ACCESSORIES } from './skins.js';
import { SCENERIES } from './sceneries.js';

const SAVE_KEY = 'flappy_commercial_v1';

function createDefaultSave() {
  let legacyBest = 0;
  try {
    legacyBest = parseInt(localStorage.getItem('flappy_best_classic') || '0', 10) || 0;
  } catch {}
  return {
    best: legacyBest,
    gold: 0,
    muted: false,
    ownedSkins: ['classic'],
    ownedAccessories: ['none'],
    ownedSceneries: ['day'],
    equipped: { skin: 'classic', accessory: 'none', scenery: 'day' }
  };
}

export function loadSave() {
  const base = createDefaultSave();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    const parsedBest = Number(parsed.best);
    const parsedGold = Number(parsed.gold);
    const save = {
      ...base,
      ...parsed,
      best: Number.isFinite(parsedBest) && parsedBest >= 0 ? Math.floor(parsedBest) : base.best,
      gold: Number.isFinite(parsedGold) && parsedGold >= 0 ? Math.floor(parsedGold) : base.gold,
      muted: Boolean(parsed.muted),
      ownedSkins: Array.isArray(parsed.ownedSkins) ? parsed.ownedSkins.filter(id => SKINS.some(s => s.id === id)) : base.ownedSkins,
      ownedAccessories: Array.isArray(parsed.ownedAccessories) ? parsed.ownedAccessories.filter(id => ACCESSORIES.some(a => a.id === id)) : base.ownedAccessories,
      ownedSceneries: Array.isArray(parsed.ownedSceneries) ? parsed.ownedSceneries.filter(id => SCENERIES.some(s => s.id === id)) : base.ownedSceneries,
      equipped: { ...base.equipped, ...(parsed.equipped || {}) }
    };
    if (!save.ownedSkins.includes('classic')) save.ownedSkins.unshift('classic');
    if (!save.ownedAccessories.includes('none')) save.ownedAccessories.unshift('none');
    if (!save.ownedSceneries.includes('day')) save.ownedSceneries.unshift('day');
    if (!SKINS.some(s => s.id === save.equipped.skin)) save.equipped.skin = 'classic';
    if (!ACCESSORIES.some(a => a.id === save.equipped.accessory)) save.equipped.accessory = 'none';
    if (!SCENERIES.some(s => s.id === save.equipped.scenery)) save.equipped.scenery = 'day';
    return save;
  } catch {
    return base;
  }
}

export function persistSave(save) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {}
}
