import {
  W, GROUND_Y, BIRD_X, PIPE_WIDTH, PIPE_SPEED, PIPE_GAP, PIPE_SPACING, PHYSICS, TIERS
} from './constants.js';
import { SKINS, ACCESSORIES, drawBirdSprite } from './skins.js';
import { SCENERIES } from './sceneries.js';
import { drawMiniColumn } from './pipes.js';
import { loadSave, persistSave } from './storage.js';
import { ensureAudio, playSound } from './audio.js';
import {
  updateWeather, updateTrail, clearTrail, spawnFloatText, updateFloatTexts,
  drawAccessoryBackFX, drawAccessoryFrontFX, renderFrame
} from './renderer.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const homeBtn = document.getElementById('home-btn');
const pauseBtn = document.getElementById('pause-btn');
const muteBtn = document.getElementById('mute-btn');
const coinPill = document.getElementById('coin-pill');
const goldVal = document.getElementById('gold-val');
const shopGoldVal = document.getElementById('shop-gold-val');
const menuOverlay = document.getElementById('menu-overlay');
const menuBestVal = document.getElementById('menu-best-val');
const playBtn = document.getElementById('play-btn');
const menuShopBtn = document.getElementById('menu-shop-btn');
const gameoverActions = document.getElementById('gameover-actions');
const retryBtn = document.getElementById('retry-btn');
const goShopBtn = document.getElementById('go-shop-btn');
const pauseOverlay = document.getElementById('pause-overlay');
const resumeBtn = document.getElementById('resume-btn');
const pauseRestartBtn = document.getElementById('pause-restart-btn');
const pauseHomeBtn = document.getElementById('pause-home-btn');
const shopOverlay = document.getElementById('shop-overlay');
const shopCloseBtn = document.getElementById('shop-close-btn');
const shopGrid = document.getElementById('shop-grid');
const shopTabs = document.querySelectorAll('.shop-tab');

const save = loadSave();

let state = 'MENU';
let shopOpen = false;
let activeTab = 'skin';
let score = 0;
let isNewBest = false;
let scrollDist = 0;
let groundX = 0;
let flashAlpha = 0;
let shakeTime = 0;
let stateTimer = 0;
let totalTime = 0;
let countdownTimer = 0;
let countdownElapsed = 0;
let lastCountdownNum = 0;
let pipes = [];
let shopPreviews = [];
let shopAnimAcc = 0;
let coinPopTimer = null;
let recordShown = false;

const bird = {
  x: W / 2,
  y: 232,
  vy: 0,
  rot: 0,
  wingFrame: 0,
  wingTimer: 0,
  radius: 10
};

function sfx(type) {
  playSound(type, save.muted);
}

function syncHUD() {
  goldVal.textContent = save.gold;
  shopGoldVal.textContent = save.gold;
  menuBestVal.textContent = save.best;
  muteBtn.textContent = save.muted ? '🔇' : '🔊';

  const tabLabels = {
    skin: `CHIM ${save.ownedSkins.length}/${SKINS.length}`,
    accessory: `P.KIỆN ${save.ownedAccessories.length}/${ACCESSORIES.length}`,
    scenery: `CẢNH ${save.ownedSceneries.length}/${SCENERIES.length}`
  };
  shopTabs.forEach((t) => { t.textContent = tabLabels[t.dataset.tab] || t.textContent; });

  homeBtn.classList.toggle('hidden', state !== 'READY' && state !== 'GAMEOVER');
  pauseBtn.classList.toggle('hidden', state !== 'PLAYING');
  menuOverlay.classList.toggle('hidden', state !== 'MENU' || shopOpen);
  gameoverActions.classList.toggle('hidden', state !== 'GAMEOVER' || shopOpen || stateTimer <= 0.35);
  pauseOverlay.classList.toggle('hidden', state !== 'PAUSED');
}

function popCoin() {
  clearTimeout(coinPopTimer);
  coinPill.classList.add('pop');
  coinPopTimer = setTimeout(() => coinPill.classList.remove('pop'), 130);
}

function goMenu() {
  state = 'MENU';
  pipes = [];
  clearTrail();
  bird.x = W / 2;
  bird.y = 232;
  bird.vy = 0;
  bird.rot = 0;
  sfx('swoosh');
  syncHUD();
}

function startReady() {
  ensureAudio();
  state = 'READY';
  score = 0;
  isNewBest = false;
  recordShown = false;
  pipes = [];
  clearTrail();
  bird.x = BIRD_X;
  bird.y = 232;
  bird.vy = 0;
  bird.rot = 0;
  bird.wingFrame = 0;
  stateTimer = 0;
  sfx('swoosh');
  syncHUD();
}

function pauseGame() {
  if (state !== 'PLAYING' && state !== 'COUNTDOWN') return;
  state = 'PAUSED';
  syncHUD();
}

function resumeGame() {
  if (state !== 'PAUSED') return;
  state = 'COUNTDOWN';
  countdownTimer = 1.2;
  countdownElapsed = 0;
  lastCountdownNum = 4;
  syncHUD();
}

function openShop() {
  shopOpen = true;
  renderShop();
  shopOverlay.classList.remove('hidden');
  syncHUD();
  sfx('swoosh');
}

function closeShop() {
  shopOpen = false;
  shopOverlay.classList.add('hidden');
  syncHUD();
  sfx('swoosh');
}

function triggerDeath(hitPipe) {
  if (state === 'DYING' || state === 'GAMEOVER') return;
  flashAlpha = 0.85;
  shakeTime = 0.2;
  sfx('hit');
  if (hitPipe) sfx('die');

  if (score > save.best) {
    save.best = score;
    isNewBest = true;
  }
  persistSave(save);

  if (bird.y + 12 >= GROUND_Y) {
    bird.y = GROUND_Y - 12;
    state = 'GAMEOVER';
    stateTimer = 0;
  } else {
    state = 'DYING';
    bird.vy = 0;
  }
  syncHUD();
}

function spawnPipe(xPos) {
  const minTop = 52;
  const maxTop = GROUND_Y - PIPE_GAP - 52;
  const topH = Math.floor(minTop + Math.random() * (maxTop - minTop));
  pipes.push({ x: xPos, topH, passed: false });
}

function flap() {
  if (shopOpen || state === 'MENU' || state === 'PAUSED' || state === 'DYING') return;
  ensureAudio();

  if (state === 'COUNTDOWN') {
    if (countdownElapsed < 0.15) return;
    state = 'PLAYING';
    bird.vy = PHYSICS.flapVel;
    bird.rot = -0.44;
    sfx('flap');
    syncHUD();
  } else if (state === 'READY') {
    state = 'PLAYING';
    bird.vy = PHYSICS.flapVel;
    bird.rot = -0.44;
    spawnPipe(W + 110);
    sfx('flap');
    syncHUD();
  } else if (state === 'PLAYING') {
    bird.vy = PHYSICS.flapVel;
    bird.rot = -0.44;
    sfx('flap');
  } else if (state === 'GAMEOVER' && stateTimer > 0.35) {
    startReady();
  }
}

// ========================
// SHOP UI
// ========================
function getTabConfig(tab) {
  if (tab === 'skin') return { list: SKINS, owned: save.ownedSkins, key: 'skin' };
  if (tab === 'accessory') return { list: ACCESSORIES, owned: save.ownedAccessories, key: 'accessory' };
  return { list: SCENERIES, owned: save.ownedSceneries, key: 'scenery' };
}

function drawItemPreview(previewCanvas, tab, item, animTime = 0.6) {
  const pw = 76;
  const ph = 58;
  const pctx = previewCanvas.getContext('2d');
  pctx.imageSmoothingEnabled = false;
  pctx.clearRect(0, 0, pw, ph);

  const scen = SCENERIES.find(s => s.id === (tab === 'scenery' ? item.id : save.equipped.scenery)) || SCENERIES[0];
  if ((tab === 'skin' || tab === 'accessory') && (item.tier === 'mythic' || item.tier === 'legend' || item.tier === 'epic')) {
    const bg = pctx.createLinearGradient(0, 0, 0, ph);
    if (item.id === 'galaxy_phoenix' || item.id === 'void_reaper' || item.id === 'orbit_orbs' || item.id === 'wizard_hat') {
      bg.addColorStop(0, '#10002b'); bg.addColorStop(1, '#3c096c');
    } else if (item.id === 'phoenix' || item.id === 'dragon' || item.id === 'flaming_halo' || item.id === 'solar_emperor' || item.id === 'royal_cape' || item.id === 'dragon_aura') {
      bg.addColorStop(0, '#2b0909'); bg.addColorStop(1, '#8c1d18');
    } else if (item.id === 'frost_dragon' || item.id === 'diamond_crown' || item.id === 'lightning_aura') {
      bg.addColorStop(0, '#022b4d'); bg.addColorStop(1, '#0077b6');
    } else if (item.id === 'celestial_peacock') {
      bg.addColorStop(0, '#053b3b'); bg.addColorStop(1, '#028090');
    } else if (item.id === 'samurai_crest') {
      bg.addColorStop(0, '#3a1c2e'); bg.addColorStop(1, '#9e4762');
    } else if (item.id === 'god_wings') {
      bg.addColorStop(0, '#1a2a4c'); bg.addColorStop(1, '#6b5323');
    } else {
      bg.addColorStop(0, '#2f2947'); bg.addColorStop(1, '#6e583b');
    }
    pctx.fillStyle = bg;
    pctx.fillRect(0, 0, pw, ph);
    pctx.fillStyle = 'rgba(255,255,255,0.55)';
    pctx.fillRect(8, 8, 2, 2);
    pctx.fillRect(65, 10, 2, 2);
    pctx.fillRect(58, 45, 2, 2);
  } else {
    const grad = pctx.createLinearGradient(0, 0, 0, ph);
    grad.addColorStop(0, scen.skyTop);
    grad.addColorStop(1, scen.skyBot);
    pctx.fillStyle = grad;
    pctx.fillRect(0, 0, pw, ph);
  }

  if (tab === 'scenery') {
    if (scen.effect === 'aurora') {
      pctx.fillStyle = 'rgba(128, 255, 219, 0.45)';
      pctx.fillRect(0, 10, pw, 6);
      pctx.fillStyle = 'rgba(199, 125, 255, 0.4)';
      pctx.fillRect(0, 16, pw, 5);
    } else if (scen.effect === 'blackhole') {
      pctx.strokeStyle = '#ff7b00'; pctx.lineWidth = 2;
      pctx.beginPath(); pctx.ellipse(20, 15, 12, 3.5, -0.2, 0, Math.PI * 2); pctx.stroke();
      pctx.fillStyle = '#000'; pctx.beginPath(); pctx.arc(20, 15, 5.5, 0, Math.PI * 2); pctx.fill();
    } else if (scen.effect === 'night' || scen.effect === 'space' || scen.effect === 'neon') {
      pctx.fillStyle = '#fff5b8';
      pctx.fillRect(10, 7, 2, 2);
      pctx.fillRect(26, 11, 2, 2);
      pctx.fillRect(64, 7, 2, 2);
    } else if (scen.effect === 'sun' || scen.effect === 'gold_dust' || scen.effect === 'feathers') {
      pctx.fillStyle = '#fff3b0';
      pctx.beginPath();
      pctx.arc(14, 12, 6, 0, Math.PI * 2);
      pctx.fill();
    } else if (scen.effect === 'embers') {
      pctx.fillStyle = '#ff6d00';
      pctx.beginPath();
      pctx.arc(14, 12, 6, 0, Math.PI * 2);
      pctx.fill();
    }
    pctx.save();
    pctx.translate(4, 5);
    drawMiniColumn(pctx, scen);
    pctx.restore();
    pctx.fillStyle = scen.grass;
    pctx.fillRect(0, 46, pw, 4);
    pctx.fillStyle = scen.ground;
    pctx.fillRect(0, 50, pw, 8);
    drawBirdSprite(pctx, 'classic', 'none', 1, 21, 28, 1);
  } else if (tab === 'skin') {
    const showAcc = item.model ? 'none' : save.equipped.accessory;
    const frame = Math.floor(animTime * 6) % 4;
    const fIdx = frame === 3 ? 1 : frame;
    drawBirdSprite(pctx, item.id, showAcc, fIdx, item.model ? 41 : 38, 33, 2);
  } else {
    const bx = 38;
    const by = 34;
    const frame = Math.floor(animTime * 6) % 4;
    const fIdx = frame === 3 ? 1 : frame;
    if (item.fx) drawAccessoryBackFX(pctx, bx, by, item.fx, animTime, 0.9);
    drawBirdSprite(pctx, 'classic', item.id, fIdx, bx, by, 2);
    if (item.fx) drawAccessoryFrontFX(pctx, bx, by, item.fx, animTime, 0.9);
  }
}

function renderShop() {
  const { list, owned, key } = getTabConfig(activeTab);
  const equippedId = save.equipped[key];
  shopGrid.innerHTML = '';
  shopPreviews = [];

  for (const item of list) {
    const isOwned = owned.includes(item.id);
    const isEquipped = equippedId === item.id;
    const canAfford = save.gold >= item.price;
    const tier = item.tier ? TIERS[item.tier] : null;

    const card = document.createElement('div');
    card.className = `shop-item${item.tier ? ` tier-${item.tier}` : ''}${isEquipped ? ' equipped' : ''}`;

    if (tier && item.tier !== 'common') {
      const badge = document.createElement('div');
      badge.className = 'tier-badge';
      badge.style.background = tier.color;
      badge.textContent = tier.label;
      card.appendChild(badge);
    }

    const prevWrap = document.createElement('div');
    prevWrap.className = 'item-preview';
    const prevCanvas = document.createElement('canvas');
    prevCanvas.width = 76;
    prevCanvas.height = 58;
    drawItemPreview(prevCanvas, activeTab, item, totalTime);
    if ((activeTab === 'accessory' && item.fx) || (activeTab === 'skin' && item.model)) {
      shopPreviews.push({ canvas: prevCanvas, tab: activeTab, item });
    }
    prevWrap.appendChild(prevCanvas);

    const nameEl = document.createElement('div');
    nameEl.className = 'item-name';
    nameEl.textContent = item.name;

    const btn = document.createElement('button');
    if (isEquipped) {
      btn.className = 'item-btn active';
      btn.textContent = '✓ ĐANG DÙNG';
    } else if (isOwned) {
      btn.className = 'item-btn select';
      btn.textContent = 'CHỌN';
    } else if (canAfford) {
      btn.className = 'item-btn buy';
      btn.textContent = `🪙 ${item.price}`;
    } else {
      btn.className = 'item-btn locked';
      btn.textContent = `🔒 ${item.price}`;
    }

    btn.addEventListener('click', () => {
      if (isEquipped) return;
      if (isOwned) {
        save.equipped[key] = item.id;
        if (key === 'skin') clearTrail();
        persistSave(save);
        sfx('swoosh');
        renderShop();
      } else if (save.gold >= item.price) {
        save.gold -= item.price;
        owned.push(item.id);
        save.equipped[key] = item.id;
        if (key === 'skin') clearTrail();
        persistSave(save);
        sfx('buy');
        syncHUD();
        popCoin();
        renderShop();
      }
    });

    card.append(prevWrap, nameEl, btn);
    shopGrid.appendChild(card);
  }
}

// ========================
// EVENTS
// ========================
playBtn.addEventListener('click', (e) => { e.stopPropagation(); playBtn.blur(); startReady(); });
menuShopBtn.addEventListener('click', (e) => { e.stopPropagation(); menuShopBtn.blur(); openShop(); });
goShopBtn.addEventListener('click', (e) => { e.stopPropagation(); goShopBtn.blur(); openShop(); });
retryBtn.addEventListener('click', (e) => { e.stopPropagation(); retryBtn.blur(); startReady(); });
shopCloseBtn.addEventListener('click', (e) => { e.stopPropagation(); shopCloseBtn.blur(); closeShop(); });

homeBtn.addEventListener('click', (e) => { e.stopPropagation(); homeBtn.blur(); goMenu(); });
pauseBtn.addEventListener('click', (e) => { e.stopPropagation(); pauseBtn.blur(); pauseGame(); });
resumeBtn.addEventListener('click', (e) => { e.stopPropagation(); resumeBtn.blur(); resumeGame(); });
pauseRestartBtn.addEventListener('click', (e) => { e.stopPropagation(); pauseRestartBtn.blur(); startReady(); });
pauseHomeBtn.addEventListener('click', (e) => { e.stopPropagation(); pauseHomeBtn.blur(); goMenu(); });

muteBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  save.muted = !save.muted;
  persistSave(save);
  syncHUD();
  muteBtn.blur();
});

shopTabs.forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    shopTabs.forEach(t => t.classList.remove('active'));
    tabBtn.classList.add('active');
    activeTab = tabBtn.dataset.tab;
    renderShop();
  });
});

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (shopOpen) { closeShop(); return; }
    if (state === 'PLAYING' || state === 'COUNTDOWN') pauseGame();
    else if (state === 'PAUSED') resumeGame();
    return;
  }
  if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
    if (state === 'MENU' || state === 'PAUSED' || shopOpen) return;
    e.preventDefault();
    flap();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && (state === 'PLAYING' || state === 'COUNTDOWN')) {
    pauseGame();
  }
});

canvas.addEventListener('mousedown', (e) => { if (e.button === 0) flap(); });
canvas.addEventListener('touchstart', (e) => { e.preventDefault(); flap(); }, { passive: false });

// ========================
// PHYSICS & MAIN LOOP
// ========================
function circleRectCollide(cx, cy, r, rx, ry, rw, rh) {
  const closestX = Math.max(rx, Math.min(cx, rx + rw));
  const closestY = Math.max(ry, Math.min(cy, ry + rh));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return (dx * dx + dy * dy) < (r * r);
}

function update(dt) {
  const dt60 = dt * 60;
  totalTime += dt;
  const prevTimer = stateTimer;
  stateTimer += dt;

  if (state === 'GAMEOVER' && prevTimer <= 0.35 && stateTimer > 0.35) {
    syncHUD();
  }

  if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 3.2);
  if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

  if (state !== 'PAUSED') {
    updateWeather(save.equipped.scenery, dt60);
    updateTrail(save.equipped.skin, bird.x, bird.y, dt, state);
    updateFloatTexts(dt);
  }

  if (shopOpen && shopPreviews.length) {
    shopAnimAcc += dt;
    if (shopAnimAcc >= 0.05) {
      shopAnimAcc = 0;
      for (const entry of shopPreviews) {
        drawItemPreview(entry.canvas, entry.tab, entry.item, totalTime);
      }
    }
  }

  if (state === 'MENU' || state === 'READY') {
    groundX = (groundX - PIPE_SPEED * dt60) % 24;
    scrollDist += PIPE_SPEED * dt60;
    bird.y = 232 + Math.sin(totalTime * 7.5) * 6;
    bird.rot = 0;

    bird.wingTimer += dt;
    if (bird.wingTimer >= 0.1) {
      bird.wingTimer = 0;
      bird.wingFrame = (bird.wingFrame + 1) % 4;
    }
  } else if (state === 'COUNTDOWN') {
    countdownElapsed += dt;
    countdownTimer -= dt;
    const num = Math.ceil(countdownTimer / 0.4);
    if (num !== lastCountdownNum && num >= 1) {
      lastCountdownNum = num;
      sfx('tick');
    }
    if (countdownTimer <= 0) {
      state = 'PLAYING';
      syncHUD();
    }
  } else if (state === 'PLAYING') {
    groundX = (groundX - PIPE_SPEED * dt60) % 24;
    scrollDist += PIPE_SPEED * dt60;

    bird.vy = Math.min(PHYSICS.maxFall, bird.vy + PHYSICS.gravity * dt60);
    bird.y += bird.vy * dt60;

    if (bird.y < 12) {
      bird.y = 12;
      if (bird.vy < 0) bird.vy = 0;
    }

    if (bird.vy < 2.2) {
      bird.rot = Math.max(-0.44, bird.rot - 0.18 * dt60);
    } else {
      bird.rot = Math.min(Math.PI / 2, bird.rot + 0.085 * dt60 * (bird.vy / 3.4));
    }

    bird.wingTimer += dt;
    if (bird.rot > 0.85) {
      bird.wingFrame = 1;
    } else if (bird.wingTimer >= 0.07) {
      bird.wingTimer = 0;
      bird.wingFrame = (bird.wingFrame + 1) % 4;
    }

    for (let i = pipes.length - 1; i >= 0; i--) {
      const p = pipes[i];
      p.x -= PIPE_SPEED * dt60;

      if (!p.passed && p.x + PIPE_WIDTH / 2 < bird.x) {
        p.passed = true;
        score++;
        save.gold++;
        persistSave(save);
        goldVal.textContent = save.gold;
        popCoin();
        spawnFloatText(bird.x + 8, bird.y - 20, '+1', '#ffd700', 14);
        if (!recordShown && save.best > 0 && score === save.best + 1) {
          recordShown = true;
          spawnFloatText(W / 2, 92, 'KỶ LỤC MỚI!', '#ffea00', 16);
          sfx('record');
        } else {
          sfx('point');
        }
      }

      const hitTop = circleRectCollide(bird.x, bird.y, bird.radius, p.x, -400, PIPE_WIDTH, p.topH + 400);
      const hitBottom = circleRectCollide(bird.x, bird.y, bird.radius, p.x, p.topH + PIPE_GAP, PIPE_WIDTH, GROUND_Y - (p.topH + PIPE_GAP));

      if (hitTop || hitBottom) {
        triggerDeath(true);
        return;
      }

      if (p.x + PIPE_WIDTH < -10) pipes.splice(i, 1);
    }

    const lastPipe = pipes[pipes.length - 1];
    if (!lastPipe || lastPipe.x <= W - PIPE_SPACING) {
      spawnPipe(W + 10);
    }

    if (bird.y + 12 >= GROUND_Y) {
      triggerDeath(false);
    }
  } else if (state === 'DYING') {
    bird.vy = Math.min(PHYSICS.maxFall + 2, bird.vy + PHYSICS.gravity * 1.2 * dt60);
    bird.y += bird.vy * dt60;
    bird.rot = Math.min(Math.PI / 2, bird.rot + 0.16 * dt60);
    bird.wingFrame = 1;

    if (bird.y + 12 >= GROUND_Y) {
      bird.y = GROUND_Y - 12;
      state = 'GAMEOVER';
      stateTimer = 0;
      syncHUD();
    }
  }
}

syncHUD();

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  renderFrame(ctx, {
    state,
    score,
    best: save.best,
    isNewBest,
    scrollDist,
    groundX,
    flashAlpha,
    shakeTime,
    stateTimer,
    totalTime,
    countdownTimer,
    pipes,
    bird,
    equipped: save.equipped
  });
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
