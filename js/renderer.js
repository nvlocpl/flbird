import { W, H, GROUND_H, GROUND_Y, PIPE_GAP } from './constants.js';
import { SKINS, ACCESSORIES, drawBirdSprite } from './skins.js';
import { SCENERIES } from './sceneries.js';
import { drawColumnPair } from './pipes.js';

const moonCanvas = document.createElement('canvas');
moonCanvas.width = 48;
moonCanvas.height = 48;
(() => {
  const mctx = moonCanvas.getContext('2d');
  mctx.fillStyle = '#fff5b8';
  mctx.beginPath();
  mctx.arc(22, 24, 18, 0, Math.PI * 2);
  mctx.fill();
  mctx.globalCompositeOperation = 'destination-out';
  mctx.beginPath();
  mctx.arc(30, 19, 15, 0, Math.PI * 2);
  mctx.fill();
})();

const stars = Array.from({ length: 34 }, () => ({
  x: Math.floor(Math.random() * W),
  y: Math.floor(Math.random() * (GROUND_Y - 120)),
  size: Math.random() < 0.7 ? 2 : 3,
  phase: Math.random() * Math.PI * 2,
  tint: Math.random()
}));

const particles = Array.from({ length: 30 }, () => ({
  x: Math.random() * W,
  y: Math.random() * GROUND_Y,
  vx: -0.35 - Math.random() * 0.5,
  vy: 0.45 + Math.random() * 0.85,
  size: Math.random() < 0.5 ? 2 : 3,
  phase: Math.random() * Math.PI * 2,
  alt: Math.random() < 0.5
}));

const trail = [];
const floatTexts = [];
let trailSpawnAcc = 0;

const TRAIL_COLORS = {
  shadow: ['#2b2d42', '#e63946', '#111111'],
  spark: ['#00f5d4', '#00bbf9', '#ffffff'],
  gold: ['#ffd700', '#fff59d', '#ffffff'],
  sakura: ['#ff758f', '#ffc2d1', '#ffffff'],
  fire: ['#ff5400', '#ffbe0b', '#d00000'],
  phoenix: ['#ffea00', '#ff7b00', '#e63946', '#ffffff'],
  galaxy: ['#4cc9f0', '#f72585', '#7209b7', '#ffffff'],
  peacock: ['#00a896', '#72efdd', '#ffd166', '#3a0ca3'],
  ice: ['#caf0f8', '#00b4d8', '#ffffff', '#90e0ef'],
  rainbow: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#b197fc'],
  void: ['#5a189a', '#f72585', '#00f5d4', '#1a0933'],
  solar: ['#fff3b0', '#ffd60a', '#ff7b00', '#ffffff']
};

export function clearTrail() {
  trail.length = 0;
  floatTexts.length = 0;
}

export function spawnFloatText(x, y, text, color = '#ffd700', size = 14) {
  floatTexts.push({ x, y, text, color, size, life: 0.7, maxLife: 0.7, vy: -1.1 });
}

export function updateFloatTexts(dt) {
  const dt60 = dt * 60;
  for (let i = floatTexts.length - 1; i >= 0; i--) {
    const f = floatTexts[i];
    f.y += f.vy * dt60;
    f.life -= dt;
    if (f.life <= 0) floatTexts.splice(i, 1);
  }
}

export function updateWeather(sceneryId, dt60) {
  const scen = SCENERIES.find(s => s.id === sceneryId) || SCENERIES[0];
  const eff = scen.effect;
  if (eff === 'none' || eff === 'sun' || eff === 'night') return;

  for (const p of particles) {
    if (eff === 'rain') {
      p.x -= 1.8 * dt60;
      p.y += 5.2 * dt60;
    } else if (eff === 'fireflies' || eff === 'bubbles' || eff === 'bubbles_gold' || eff === 'embers' || eff === 'embers_soft') {
      const speedY = eff === 'embers' ? 0.95 : ((eff === 'bubbles' || eff === 'bubbles_gold') ? 0.65 : 0.35);
      p.x += Math.sin(p.phase + p.y * 0.05) * 0.32 * dt60 - (eff === 'embers' ? 0.45 : 0.15) * dt60;
      p.y -= speedY * dt60;
    } else if (eff === 'sparkles' || eff === 'gold_dust') {
      p.x -= (eff === 'gold_dust' ? 0.65 : 0.25) * dt60;
      p.y += Math.sin(p.phase + p.x * 0.06) * 0.25 * dt60;
    } else if (eff === 'blackhole') {
      p.x -= 1.2 * dt60;
      p.y += (p.alt ? -0.35 : 0.35) * dt60;
    } else {
      p.x += p.vx * dt60;
      p.y += p.vy * dt60;
    }

    if (p.x < -8) p.x = W + 6;
    if (eff === 'fireflies' || eff === 'bubbles' || eff === 'bubbles_gold' || eff === 'embers' || eff === 'embers_soft') {
      if (p.y < -6) {
        p.y = GROUND_Y - 4;
        p.x = Math.random() * W;
      }
    } else if (p.y > GROUND_Y || p.y < -12) {
      p.y = p.y < -12 ? GROUND_Y - 6 : -6;
      p.x = Math.random() * W;
    }
  }
}

export function updateTrail(skinId, birdX, birdY, dt, state) {
  const skin = SKINS.find(s => s.id === skinId);
  if (skin && skin.trail && (state === 'PLAYING' || state === 'READY' || state === 'MENU')) {
    trailSpawnAcc += dt;
    const rate = state === 'PLAYING' ? 0.032 : 0.075;
    if (trailSpawnAcc >= rate) {
      trailSpawnAcc = 0;
      const palette = TRAIL_COLORS[skin.trail] || TRAIL_COLORS.gold;
      trail.push({
        x: birdX - 12 + (Math.random() - 0.5) * 6,
        y: birdY + (Math.random() - 0.5) * 10,
        vx: state === 'PLAYING' ? -1.4 - Math.random() * 0.8 : -0.6 - Math.random() * 0.5,
        vy: (Math.random() - 0.5) * 0.65 - (skin.trail === 'phoenix' || skin.trail === 'fire' ? 0.35 : 0),
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        size: 2 + (Math.random() < 0.4 ? 1 : 0),
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  const dt60 = dt * 60;
  for (let i = trail.length - 1; i >= 0; i--) {
    const t = trail[i];
    t.x += t.vx * dt60;
    t.y += t.vy * dt60;
    t.life -= dt;
    if (t.life <= 0) trail.splice(i, 1);
  }
}

function drawSkyEffects(ctx, eff, totalTime) {
  if (eff === 'night' || eff === 'space' || eff === 'neon' || eff === 'aurora' || eff === 'blackhole') {
    for (const st of stars) {
      const a = 0.45 + 0.55 * Math.sin(totalTime * 2.5 + st.phase);
      let col = `rgba(255, 250, 210, ${a.toFixed(2)})`;
      if (eff === 'neon' || eff === 'aurora') col = `rgba(180, 245, 255, ${a.toFixed(2)})`;
      else if ((eff === 'space' || eff === 'blackhole') && st.tint > 0.75) col = `rgba(247, 37, 133, ${a.toFixed(2)})`;
      else if ((eff === 'space' || eff === 'blackhole') && st.tint > 0.5) col = `rgba(128, 255, 219, ${a.toFixed(2)})`;
      ctx.fillStyle = col;
      ctx.fillRect(st.x, st.y, st.size, st.size);
    }
  }

  if (eff === 'night') {
    ctx.drawImage(moonCanvas, 202, 62);
  } else if (eff === 'sun' || eff === 'gold_dust') {
    ctx.fillStyle = 'rgba(255, 236, 153, 0.35)';
    ctx.beginPath();
    ctx.arc(220, 108, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(220, 108, 23, 0, Math.PI * 2);
    ctx.fill();
  } else if (eff === 'aurora') {
    // Rippling Northern Lights curtains
    ctx.save();
    for (let b = 0; b < 3; b++) {
      const grad = ctx.createLinearGradient(0, 40 + b * 24, 0, 165 + b * 18);
      if (b % 2 === 0) {
        grad.addColorStop(0, 'rgba(100, 223, 223, 0)');
        grad.addColorStop(0.5, 'rgba(128, 255, 219, 0.32)');
        grad.addColorStop(1, 'rgba(123, 44, 191, 0)');
      } else {
        grad.addColorStop(0, 'rgba(199, 125, 255, 0)');
        grad.addColorStop(0.5, 'rgba(114, 239, 221, 0.28)');
        grad.addColorStop(1, 'rgba(0, 180, 216, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 160);
      for (let x = 0; x <= W; x += 24) {
        const y = 78 + b * 20 + Math.sin(x * 0.025 + totalTime * 1.6 + b * 1.8) * 18;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, 200);
      ctx.lineTo(0, 200);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (eff === 'blackhole') {
    // Spinning Black Hole accretion disk
    ctx.save();
    ctx.translate(206, 98);
    ctx.rotate(-0.22);
    const pulse = 1 + Math.sin(totalTime * 4) * 0.06;
    ctx.strokeStyle = 'rgba(247, 37, 133, 0.55)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, 0, 48 * pulse, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ff7b00';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 40 * pulse, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  } else if (eff === 'feathers') {
    // Heaven sunbeams
    ctx.save();
    ctx.fillStyle = 'rgba(255, 250, 205, 0.28)';
    for (let i = 0; i < 4; i++) {
      const rx = 20 + i * 76 + Math.sin(totalTime * 0.8 + i) * 10;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + 36, 0);
      ctx.lineTo(rx - 30, GROUND_Y);
      ctx.lineTo(rx - 74, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (eff === 'neon') {
    const grad = ctx.createLinearGradient(0, 82, 0, 150);
    grad.addColorStop(0, '#ffbe0b');
    grad.addColorStop(1, '#ff006e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(212, 118, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#250840';
    for (let y = 112; y <= 148; y += 7) {
      ctx.fillRect(176, y, 72, 2);
    }
  } else if (eff === 'space') {
    ctx.fillStyle = '#a29bfe';
    ctx.beginPath();
    ctx.arc(216, 92, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6c5ce7';
    ctx.beginPath();
    ctx.arc(220, 96, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#80ffdb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(216, 92, 34, 8, -0.32, 0, Math.PI * 2);
    ctx.stroke();
  } else if (eff === 'bubbles' || eff === 'bubbles_gold') {
    ctx.save();
    ctx.fillStyle = eff === 'bubbles_gold' ? 'rgba(255, 224, 130, 0.14)' : 'rgba(202, 240, 248, 0.14)';
    for (let i = 0; i < 4; i++) {
      const rx = 28 + i * 74 + Math.sin(totalTime + i) * 8;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + 28, 0);
      ctx.lineTo(rx - 28, GROUND_Y);
      ctx.lineTo(rx - 62, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (eff === 'embers') {
    // Volcano glowing moon/ash glow
    ctx.fillStyle = 'rgba(255, 109, 0, 0.25)';
    ctx.beginPath();
    ctx.arc(218, 92, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff5400';
    ctx.beginPath();
    ctx.arc(218, 92, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9e00';
    ctx.beginPath();
    ctx.arc(213, 87, 14, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHorizon(ctx, scen, scrollDist) {
  const offset = -((scrollDist * 0.22) % W);
  const h = scen.horizon || 'city';

  for (let rep = 0; rep <= 1; rep++) {
    const ox = Math.floor(offset + rep * W);

    if (h === 'pyramids') {
      ctx.fillStyle = scen.city;
      const drawPyr = (px, bw, bh) => {
        ctx.beginPath();
        ctx.moveTo(ox + px, GROUND_Y);
        ctx.lineTo(ox + px + bw / 2, GROUND_Y - bh);
        ctx.lineTo(ox + px + bw, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = scen.cityShade;
        ctx.beginPath();
        ctx.moveTo(ox + px + bw / 2, GROUND_Y - bh);
        ctx.lineTo(ox + px + bw, GROUND_Y);
        ctx.lineTo(ox + px + bw / 2, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = scen.city;
      };
      drawPyr(10, 96, 78);
      drawPyr(108, 72, 56);
      drawPyr(186, 108, 92);
    } else if (h === 'fuji') {
      // Mount Fuji + pagoda silhouettes
      ctx.fillStyle = scen.city;
      ctx.beginPath();
      ctx.moveTo(ox + 20, GROUND_Y);
      ctx.lineTo(ox + 115, GROUND_Y - 115);
      ctx.lineTo(ox + 150, GROUND_Y - 115);
      ctx.lineTo(ox + 250, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(ox + 115, GROUND_Y - 115);
      ctx.lineTo(ox + 150, GROUND_Y - 115);
      ctx.lineTo(ox + 170, GROUND_Y - 88);
      ctx.lineTo(ox + 142, GROUND_Y - 96);
      ctx.lineTo(ox + 124, GROUND_Y - 85);
      ctx.lineTo(ox + 98, GROUND_Y - 92);
      ctx.closePath();
      ctx.fill();
    } else if (h === 'mountains' || h === 'volcano' || h === 'crater') {
      ctx.fillStyle = scen.city;
      ctx.beginPath();
      ctx.moveTo(ox, GROUND_Y);
      ctx.lineTo(ox + 42, GROUND_Y - 86);
      ctx.lineTo(ox + 88, GROUND_Y - 38);
      ctx.lineTo(ox + 136, GROUND_Y - 106);
      ctx.lineTo(ox + 188, GROUND_Y - 32);
      ctx.lineTo(ox + 236, GROUND_Y - 92);
      ctx.lineTo(ox + 288, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      if (scen.effect === 'snow') {
        ctx.fillStyle = '#ffffff';
        [[42, 86], [136, 106], [236, 92]].forEach(([mx, mh]) => {
          ctx.beginPath();
          ctx.moveTo(ox + mx, GROUND_Y - mh);
          ctx.lineTo(ox + mx - 16, GROUND_Y - mh + 26);
          ctx.lineTo(ox + mx + 16, GROUND_Y - mh + 26);
          ctx.closePath();
          ctx.fill();
        });
      } else if (h === 'volcano') {
        ctx.fillStyle = '#ff6d00';
        ctx.fillRect(ox + 130, GROUND_Y - 108, 12, 6);
        ctx.fillRect(ox + 230, GROUND_Y - 94, 10, 5);
      }
    } else if (h === 'candy') {
      // Lollipop silhouettes
      const pops = [[34, 72, '#ff70a6'], [104, 96, '#70d6ff'], [178, 66, '#ffd670'], [246, 88, '#c77dff']];
      for (const [px, ph, col] of pops) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ox + px - 2, GROUND_Y - ph, 4, ph);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(ox + px, GROUND_Y - ph, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(ox + px - 5, GROUND_Y - ph - 5, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (h === 'castle') {
      const towers = [[12, 62, 28], [62, 92, 34], [122, 56, 40], [186, 102, 36], [244, 70, 32]];
      for (const [bx, bh, bw] of towers) {
        const by = GROUND_Y - 26 - bh;
        ctx.fillStyle = scen.city;
        ctx.fillRect(ox + bx, by, bw, bh + 26);
        ctx.fillStyle = scen.cityShade;
        ctx.fillRect(ox + bx + bw - 6, by, 6, bh + 26);
        // Pointy roof
        ctx.beginPath();
        ctx.moveTo(ox + bx - 3, by);
        ctx.lineTo(ox + bx + bw / 2, by - 22);
        ctx.lineTo(ox + bx + bw + 3, by);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = scen.window;
        ctx.fillRect(ox + bx + bw / 2 - 3, by + 12, 6, 10);
      }
    } else if (h === 'reef') {
      ctx.fillStyle = scen.city;
      const spires = [[20, 62, 20], [66, 86, 26], [132, 54, 30], [190, 92, 24], [242, 68, 22]];
      for (const [rx, rh, rw] of spires) {
        ctx.beginPath();
        ctx.arc(ox + rx, GROUND_Y - rh + 24, rw / 2, Math.PI, 0);
        ctx.lineTo(ox + rx + rw / 2, GROUND_Y);
        ctx.lineTo(ox + rx - rw / 2, GROUND_Y);
        ctx.closePath();
        ctx.fill();
      }
    } else if (h === 'sphinx') {
      ctx.fillStyle = scen.city;
      ctx.beginPath();
      ctx.moveTo(ox + 10, GROUND_Y); ctx.lineTo(ox + 68, GROUND_Y - 96); ctx.lineTo(ox + 126, GROUND_Y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = scen.cityShade;
      ctx.beginPath();
      ctx.moveTo(ox + 68, GROUND_Y - 96); ctx.lineTo(ox + 126, GROUND_Y); ctx.lineTo(ox + 68, GROUND_Y); ctx.closePath(); ctx.fill();
      // Golden obelisk + temple
      ctx.fillStyle = '#f4b400';
      ctx.fillRect(ox + 178, GROUND_Y - 88, 12, 88);
      ctx.beginPath(); ctx.moveTo(ox + 178, GROUND_Y - 88); ctx.lineTo(ox + 184, GROUND_Y - 102); ctx.lineTo(ox + 190, GROUND_Y - 88); ctx.closePath(); ctx.fill();
      ctx.fillStyle = scen.city;
      ctx.fillRect(ox + 210, GROUND_Y - 52, 64, 52);
      ctx.fillStyle = '#00bfa5';
      ctx.fillRect(ox + 210, GROUND_Y - 56, 64, 6);
    } else if (h === 'atlantis') {
      ctx.fillStyle = scen.city;
      const domes = [[36, 78, 36], [116, 104, 48], [208, 86, 42]];
      for (const [dx, dh, dw] of domes) {
        ctx.fillRect(ox + dx - dw / 2, GROUND_Y - dh + 22, dw, dh - 22);
        ctx.beginPath();
        ctx.arc(ox + dx, GROUND_Y - dh + 22, dw / 2, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(ox + dx - 2, GROUND_Y - dh - 8, 4, 14);
        ctx.fillStyle = scen.window;
        ctx.fillRect(ox + dx - 6, GROUND_Y - dh + 36, 12, 16);
        ctx.fillStyle = scen.city;
      }
    } else if (h === 'heaven') {
      ctx.fillStyle = scen.city;
      const temples = [[36, 72, 48], [134, 96, 62], [234, 68, 46]];
      for (const [tx, th, tw] of temples) {
        ctx.fillRect(ox + tx - tw / 2, GROUND_Y - th, tw, th);
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.moveTo(ox + tx - tw / 2 - 4, GROUND_Y - th);
        ctx.lineTo(ox + tx, GROUND_Y - th - 26);
        ctx.lineTo(ox + tx + tw / 2 + 4, GROUND_Y - th);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = scen.city;
      }
    } else if (h === 'void') {
      const shards = [[22, 68, 16], [84, 102, 20], [156, 78, 22], [228, 96, 18]];
      for (const [vx, vh, vw] of shards) {
        ctx.fillStyle = scen.city;
        ctx.beginPath();
        ctx.moveTo(ox + vx, GROUND_Y - vh + 14);
        ctx.lineTo(ox + vx + vw / 2, GROUND_Y - vh - 12);
        ctx.lineTo(ox + vx + vw, GROUND_Y - vh + 14);
        ctx.lineTo(ox + vx + vw - 4, GROUND_Y);
        ctx.lineTo(ox + vx + 4, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = scen.window;
        ctx.fillRect(ox + vx + vw / 2 - 2, GROUND_Y - vh + 12, 4, 24);
      }
    } else {
      // Classic city skyline
      const buildings = [
        [6, 46, 26], [34, 64, 24], [62, 38, 22],
        [92, 74, 30], [126, 48, 24], [158, 60, 28],
        [194, 42, 22], [222, 68, 28], [254, 52, 26]
      ];
      for (const [bx, bh, bw] of buildings) {
        const by = GROUND_Y - 38 - bh;
        ctx.fillStyle = scen.city;
        ctx.fillRect(ox + bx, by, bw, bh + 38);
        ctx.fillStyle = scen.cityShade;
        ctx.fillRect(ox + bx + bw - 5, by, 5, bh + 38);

        ctx.fillStyle = scen.window;
        for (let wy = by + 7; wy < GROUND_Y - 44; wy += 9) {
          for (let wx = bx + 4; wx < bx + bw - 8; wx += 7) {
            ctx.fillRect(ox + wx, wy, 4, 5);
          }
        }
      }
    }
  }
}

function drawWeatherParticles(ctx, eff, totalTime) {
  if (eff === 'rain') {
    ctx.strokeStyle = 'rgba(210, 235, 255, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const p of particles) {
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 3, p.y + 8);
    }
    ctx.stroke();
    return;
  }

  for (const p of particles) {
    if (eff === 'snow') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    } else if (eff === 'sakura') {
      ctx.fillStyle = p.alt ? 'rgba(255, 179, 198, 0.92)' : 'rgba(255, 117, 143, 0.88)';
    } else if (eff === 'leaves') {
      ctx.fillStyle = p.alt ? 'rgba(230, 81, 0, 0.9)' : 'rgba(255, 183, 3, 0.9)';
    } else if (eff === 'leaves_green') {
      ctx.fillStyle = p.alt ? 'rgba(82, 183, 136, 0.88)' : 'rgba(183, 228, 199, 0.88)';
    } else if (eff === 'sparkles') {
      const a = 0.35 + 0.65 * Math.abs(Math.sin(totalTime * 4 + p.phase));
      ctx.fillStyle = p.alt ? `rgba(255, 255, 255, ${a.toFixed(2)})` : `rgba(255, 230, 109, ${a.toFixed(2)})`;
    } else if (eff === 'bubbles' || eff === 'bubbles_gold') {
      ctx.strokeStyle = eff === 'bubbles_gold'
        ? (p.alt ? 'rgba(255, 215, 0, 0.85)' : 'rgba(128, 255, 219, 0.78)')
        : 'rgba(224, 251, 252, 0.72)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size + 0.5, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    } else if (eff === 'gold_dust') {
      const a = 0.4 + 0.6 * Math.abs(Math.sin(totalTime * 4 + p.phase));
      ctx.fillStyle = p.alt ? `rgba(255, 245, 157, ${a.toFixed(2)})` : `rgba(255, 215, 0, ${a.toFixed(2)})`;
    } else if (eff === 'feathers') {
      ctx.fillStyle = p.alt ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 215, 0, 0.85)';
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size + 2, 2);
      continue;
    } else if (eff === 'blackhole') {
      ctx.fillStyle = p.alt ? 'rgba(255, 123, 0, 0.82)' : 'rgba(247, 37, 133, 0.82)';
    } else if (eff === 'embers' || eff === 'embers_soft') {
      const a = eff === 'embers' ? 0.85 : 0.55;
      ctx.fillStyle = p.alt ? `rgba(255, 183, 3, ${a})` : `rgba(255, 84, 0, ${a})`;
    } else if (eff === 'fireflies') {
      const a = 0.35 + 0.65 * Math.abs(Math.sin(totalTime * 3 + p.phase));
      ctx.fillStyle = `rgba(236, 243, 158, ${a.toFixed(2)})`;
    } else {
      continue;
    }
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
}

function drawBackground(ctx, scen, scrollDist, totalTime) {
  if (scen.skyTop === scen.skyBot) {
    ctx.fillStyle = scen.skyTop;
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    grad.addColorStop(0, scen.skyTop);
    grad.addColorStop(1, scen.skyBot);
    ctx.fillStyle = grad;
  }
  ctx.fillRect(0, 0, W, GROUND_Y);

  drawSkyEffects(ctx, scen.effect, totalTime);

  const cloudOffset = -((scrollDist * 0.12) % W);
  for (let rep = 0; rep <= 1; rep++) {
    const ox = cloudOffset + rep * W;
    ctx.fillStyle = scen.cloud;
    const clouds = [
      [0, 312, 54], [48, 300, 62], [108, 314, 52],
      [156, 298, 66], [220, 310, 56], [268, 302, 50]
    ];
    for (const [cx, cy, cr] of clouds) {
      ctx.beginPath();
      ctx.arc(ox + cx, cy, cr * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillRect(ox, 312, W + 2, 90);
  }

  drawHorizon(ctx, scen, scrollDist);

  const bushOffset = -((scrollDist * 0.35) % W);
  for (let rep = 0; rep <= 1; rep++) {
    const ox = bushOffset + rep * W;
    ctx.fillStyle = scen.bush;
    for (let x = 0; x <= W; x += 24) {
      ctx.beginPath();
      ctx.arc(ox + x, GROUND_Y - 12, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = scen.bushBase;
    ctx.fillRect(ox, GROUND_Y - 12, W + 2, 14);
  }

  drawWeatherParticles(ctx, scen.effect, totalTime);
}

function drawGround(ctx, scen, groundX) {
  const stripH = 16;

  ctx.fillStyle = scen.ground;
  ctx.fillRect(0, GROUND_Y, W, GROUND_H);

  ctx.fillStyle = scen.groundLine;
  ctx.fillRect(0, GROUND_Y + 24, W, 6);

  ctx.fillStyle = scen.grass;
  ctx.fillRect(0, GROUND_Y, W, stripH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, GROUND_Y + 2, W, stripH - 4);
  ctx.clip();

  ctx.fillStyle = scen.grassStripe;
  const gx = Math.floor(groundX);
  for (let x = gx - 24; x < W + 24; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y + stripH);
    ctx.lineTo(x + 10, GROUND_Y);
    ctx.lineTo(x + 20, GROUND_Y);
    ctx.lineTo(x + 10, GROUND_Y + stripH);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = '#2c2c2c';
  ctx.fillRect(0, GROUND_Y, W, 2);
  ctx.fillStyle = scen.grassDark;
  ctx.fillRect(0, GROUND_Y + stripH - 2, W, 2);
  ctx.fillStyle = scen.dirtEdge;
  ctx.fillRect(0, GROUND_Y + stripH, W, 3);
}

function drawSpiritOrb(ctx, x, y, color, radius) {
  const g = ctx.createRadialGradient(x, y, 0.5, x, y, radius * 2.5);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(Math.round(x - 1), Math.round(y - 1.5), 2, 2);
}

function drawSeraphWing(ctx, side, flapAng, scale) {
  ctx.save();
  ctx.scale(side, 1);
  ctx.rotate(flapAng);
  ctx.scale(scale, scale);

  const feathers = [
    { rot: -0.72, len: 31, w: 6.2 },
    { rot: -0.45, len: 29, w: 6.2 },
    { rot: -0.18, len: 26, w: 5.8 },
    { rot: 0.08, len: 22, w: 5.4 },
    { rot: 0.34, len: 18, w: 5.0 },
    { rot: 0.60, len: 13, w: 4.5 }
  ];
  for (const f of feathers) {
    ctx.save();
    ctx.rotate(f.rot);
    // Soft outer feather glow
    ctx.fillStyle = 'rgba(255, 224, 102, 0.38)';
    ctx.beginPath();
    ctx.moveTo(0, -f.w * 0.7);
    ctx.lineTo(-f.len - 4, 0);
    ctx.lineTo(0, f.w * 0.75);
    ctx.closePath();
    ctx.fill();
    // Gold outer rim
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.moveTo(0, -f.w * 0.5);
    ctx.lineTo(-f.len - 2, -f.w * 0.25);
    ctx.lineTo(-f.len - 4, 0);
    ctx.lineTo(-f.len - 1, f.w * 0.55);
    ctx.lineTo(0, f.w * 0.55);
    ctx.closePath();
    ctx.fill();
    // Radiant ivory-white feather core
    ctx.fillStyle = '#fffef7';
    ctx.beginPath();
    ctx.moveTo(0, -f.w * 0.3);
    ctx.lineTo(-f.len, -f.w * 0.1);
    ctx.lineTo(-f.len - 1.5, 0);
    ctx.lineTo(-f.len + 1, f.w * 0.32);
    ctx.lineTo(0, f.w * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Golden wing shoulder crest
  ctx.fillStyle = '#ffea00';
  ctx.beginPath();
  ctx.arc(-2, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-3.5, -1.5, 3, 3);
  ctx.restore();
}

function drawFourPointStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x - 1), Math.round(y - r), 2, r * 2);
  ctx.fillRect(Math.round(x - r), Math.round(y - 1), r * 2, 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(Math.round(x - 1), Math.round(y - 1), 2, 2);
}

export function drawAccessoryBackFX(ctx, x, y, fx, totalTime, scale = 1) {
  if (!fx) return;
  ctx.save();
  ctx.translate(x, y);

  if (fx === 'god_wings') {
    const r = 34 * scale;
    const glow = ctx.createRadialGradient(0, 0, 4 * scale, 0, 0, r);
    glow.addColorStop(0, 'rgba(255, 238, 120, 0.55)');
    glow.addColorStop(0.6, 'rgba(255, 200, 50, 0.22)');
    glow.addColorStop(1, 'rgba(255, 200, 50, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Spinning sacred mandala
    ctx.save();
    ctx.rotate(totalTime * 1.1);
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
    ctx.lineWidth = 1.6 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, 21 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, 16 * scale, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = i % 2 === 0 ? '#fff59d' : '#ffd700';
      ctx.fillRect(-1 * scale, -27 * scale, 2 * scale, (i % 2 === 0 ? 6 : 4) * scale);
    }
    ctx.restore();

    // Real flapping massive seraphic wings
    const flap = Math.sin(totalTime * 10) * 0.22;
    ctx.save();
    ctx.translate(-4 * scale, -1 * scale);
    drawSeraphWing(ctx, 1, flap, scale * 0.96);
    ctx.restore();
    ctx.save();
    ctx.translate(2 * scale, -3 * scale);
    drawSeraphWing(ctx, -1, -flap * 0.7 - 0.15, scale * 0.68);
    ctx.restore();
  } else if (fx === 'orbs') {
    const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, 28 * scale);
    glow.addColorStop(0, 'rgba(114, 9, 183, 0.35)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 28 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Back half of 3D tilted orbital ring
    ctx.save();
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(255, 224, 130, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 25 * scale, 9.5 * scale, 0, Math.PI, Math.PI * 2);
    ctx.stroke();

    const colors = ['#00f5d4', '#f72585', '#ffd700'];
    for (let i = 0; i < 3; i++) {
      const ang = totalTime * 3.4 + (i * Math.PI * 2) / 3;
      if (Math.sin(ang) < 0) {
        // Mini comet tail along the orbital ellipse
        for (let k = 1; k <= 3; k++) {
          const ta = ang - k * 0.18;
          ctx.globalAlpha = 0.45 - k * 0.12;
          ctx.fillStyle = colors[i];
          ctx.beginPath();
          ctx.arc(Math.cos(ta) * 25 * scale, Math.sin(ta) * 9.5 * scale, (3 - k * 0.6) * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        const ox = Math.cos(ang) * 25 * scale;
        const oy = Math.sin(ang) * 9.5 * scale;
        drawSpiritOrb(ctx, ox, oy, colors[i], 3.2 * scale);
      }
    }
    ctx.restore();
  } else if (fx === 'dragon_ring') {
    const glow = ctx.createRadialGradient(0, 0, 4 * scale, 0, 0, 34 * scale);
    glow.addColorStop(0, 'rgba(255, 190, 11, 0.48)');
    glow.addColorStop(0.55, 'rgba(230, 57, 70, 0.28)');
    glow.addColorStop(1, 'rgba(157, 2, 8, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 34 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(-totalTime * 1.4);
    ctx.strokeStyle = '#ff9e00';
    ctx.lineWidth = 2.4 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, 22 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff3b0';
    ctx.lineWidth = 1.1 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, 17 * scale, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      // Dragon flame tooth
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.moveTo(-4 * scale, -21 * scale);
      ctx.lineTo(0, -30 * scale);
      ctx.lineTo(4 * scale, -21 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffea00';
      ctx.fillRect(-1.5 * scale, -27 * scale, 3 * scale, 5 * scale);
    }
    ctx.restore();
  } else if (fx === 'lightning') {
    const pulse = 0.28 + 0.16 * Math.sin(totalTime * 18);
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 30 * scale);
    glow.addColorStop(0, `rgba(0, 229, 255, ${pulse.toFixed(2)})`);
    glow.addColorStop(1, 'rgba(0, 119, 182, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 30 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(0, 229, 255, ${(0.35 + 0.25 * Math.sin(totalTime * 14)).toFixed(2)})`;
    ctx.lineWidth = 1.4 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, 21 * scale, 0, Math.PI * 2);
    ctx.stroke();
  } else if (fx === 'fire_ring') {
    const glow = ctx.createRadialGradient(0, -18 * scale, 2, 0, -18 * scale, 20 * scale);
    glow.addColorStop(0, 'rgba(255, 160, 0, 0.48)');
    glow.addColorStop(1, 'rgba(255, 50, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -18 * scale, 20 * scale, 0, Math.PI * 2);
    ctx.fill();
  } else if (fx === 'halo_glow' || fx === 'diamond') {
    const col = fx === 'diamond' ? 'rgba(0, 229, 255, 0.36)' : 'rgba(255, 215, 0, 0.36)';
    const glow = ctx.createRadialGradient(0, -17 * scale, 2, 0, -17 * scale, 18 * scale);
    glow.addColorStop(0, col);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -17 * scale, 18 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawBirdTrailAndAura(ctx, bird, skinId, accId, totalTime) {
  for (const t of trail) {
    const a = Math.max(0, t.life / t.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = t.color;
    ctx.fillRect(Math.round(t.x), Math.round(t.y), t.size, t.size);
  }
  ctx.globalAlpha = 1;

  const skin = SKINS.find(s => s.id === skinId);
  if (skin && (skin.tier === 'mythic' || skin.tier === 'legend')) {
    const grad = ctx.createRadialGradient(bird.x, bird.y, 4, bird.x, bird.y, 28);
    if (skin.id === 'galaxy_phoenix' || skin.id === 'void_reaper') {
      grad.addColorStop(0, 'rgba(76, 201, 240, 0.36)');
      grad.addColorStop(1, 'rgba(114, 9, 183, 0)');
    } else if (skin.id === 'frost_dragon') {
      grad.addColorStop(0, 'rgba(144, 224, 239, 0.38)');
      grad.addColorStop(1, 'rgba(0, 119, 182, 0)');
    } else if (skin.id === 'celestial_peacock') {
      grad.addColorStop(0, 'rgba(114, 239, 221, 0.36)');
      grad.addColorStop(1, 'rgba(2, 195, 154, 0)');
    } else if (skin.id === 'celestial_unicorn') {
      grad.addColorStop(0, 'rgba(255, 194, 209, 0.38)');
      grad.addColorStop(1, 'rgba(177, 151, 252, 0)');
    } else if (skin.id === 'phoenix' || skin.id === 'dragon' || skin.id === 'solar_emperor') {
      grad.addColorStop(0, 'rgba(255, 214, 10, 0.4)');
      grad.addColorStop(1, 'rgba(255, 84, 0, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 245, 157, 0.32)');
      grad.addColorStop(1, 'rgba(255, 215, 0, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  const acc = ACCESSORIES.find(a => a.id === accId);
  if (acc && acc.fx) {
    drawAccessoryBackFX(ctx, bird.x, bird.y, acc.fx, totalTime, 1);
  }
}

export function drawAccessoryFrontFX(ctx, x, y, fx, totalTime, scale = 1) {
  if (!fx) return;
  ctx.save();
  ctx.translate(x, y);

  if (fx === 'sword') {
    const hover = Math.sin(totalTime * 4.5) * 3 * scale;
    ctx.save();
    ctx.translate(21 * scale, -4 * scale + hover);
    ctx.rotate(0.42);
    // Flowing energy ribbon behind blade
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.45)';
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(-4 * scale, -14 * scale);
    ctx.quadraticCurveTo(-12 * scale, -2 * scale, -6 * scale, 10 * scale);
    ctx.stroke();
    // Blade energy glow
    const glow = ctx.createRadialGradient(0, -6 * scale, 1, 0, -6 * scale, 14 * scale);
    glow.addColorStop(0, 'rgba(0, 245, 212, 0.55)');
    glow.addColorStop(1, 'rgba(0, 245, 212, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -6 * scale, 14 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Pixel greatsword (clean beveled blade + winged gold crossguard + gem pommel)
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(-3 * scale, -18 * scale, 6 * scale, 22 * scale);
    ctx.fillStyle = '#00f5d4';
    ctx.fillRect(-2 * scale, -17 * scale, 4 * scale, 20 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-1 * scale, -18 * scale, 2 * scale, 20 * scale);
    // Pointed blade tip
    ctx.fillStyle = '#00f5d4';
    ctx.beginPath();
    ctx.moveTo(-3 * scale, -17 * scale);
    ctx.lineTo(0, -23 * scale);
    ctx.lineTo(3 * scale, -17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-1 * scale, -21 * scale, 2 * scale, 4 * scale);
    // Winged gold crossguard
    ctx.fillStyle = '#4a3200';
    ctx.fillRect(-7 * scale, 2 * scale, 14 * scale, 4 * scale);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-6 * scale, 3 * scale, 12 * scale, 2 * scale);
    ctx.fillRect(-7 * scale, 1 * scale, 2 * scale, 2 * scale);
    ctx.fillRect(5 * scale, 1 * scale, 2 * scale, 2 * scale);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(-1 * scale, 3 * scale, 2 * scale, 2 * scale);
    // Hilt & pommel
    ctx.fillStyle = '#5c3317';
    ctx.fillRect(-1.5 * scale, 6 * scale, 3 * scale, 5 * scale);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-2.5 * scale, 11 * scale, 5 * scale, 3 * scale);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(-1 * scale, 12 * scale, 2 * scale, 1 * scale);
    ctx.restore();

    if (Math.floor(totalTime * 6) % 2 === 0) {
      drawFourPointStar(ctx, 27 * scale, -16 * scale + hover, 3.5 * scale, '#00f5d4');
    }
  } else if (fx === 'orbs') {
    // Front half of tilted orbital ring + depth-sorted front orbs
    ctx.save();
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(255, 224, 130, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 25 * scale, 9.5 * scale, 0, 0, Math.PI);
    ctx.stroke();

    const colors = ['#00f5d4', '#f72585', '#ffd700'];
    for (let i = 0; i < 3; i++) {
      const ang = totalTime * 3.4 + (i * Math.PI * 2) / 3;
      if (Math.sin(ang) >= 0) {
        for (let k = 1; k <= 3; k++) {
          const ta = ang - k * 0.18;
          ctx.globalAlpha = 0.52 - k * 0.14;
          ctx.fillStyle = colors[i];
          ctx.beginPath();
          ctx.arc(Math.cos(ta) * 25 * scale, Math.sin(ta) * 9.5 * scale, (3.4 - k * 0.7) * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        const ox = Math.cos(ang) * 25 * scale;
        const oy = Math.sin(ang) * 9.5 * scale;
        drawSpiritOrb(ctx, ox, oy, colors[i], 3.8 * scale);
      }
    }
    ctx.restore();
  } else if (fx === 'dragon_ring') {
    for (let i = 0; i < 4; i++) {
      const ph = (totalTime * 3.2 + i * 0.65) % 1;
      const sx = (Math.sin(totalTime * 3 + i * 1.6) * 22) * scale;
      const sy = (10 - ph * 34) * scale;
      ctx.globalAlpha = 1 - ph;
      ctx.fillStyle = i % 2 === 0 ? '#ffea00' : '#ff5400';
      ctx.fillRect(Math.round(sx), Math.round(sy), 3 * scale, 3 * scale);
    }
    ctx.globalAlpha = 1;
    drawFourPointStar(ctx, 18 * scale, -18 * scale, 3 * scale, '#ffea00');
  } else if (fx === 'lightning') {
    const tick = Math.floor(totalTime * 15);
    const drawBolt = (pts) => {
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.65)';
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'miter';
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * scale, pts[0][1] * scale);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * scale, pts[i][1] * scale);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
    };
    const j1 = (tick % 3) * 2 - 2;
    const j2 = ((tick + 1) % 3) * 2 - 2;
    drawBolt([[-20, -14 + j1], [-14, -7], [-19, -2 + j2], [-13, 6], [-18, 12]]);
    drawBolt([[18, -16 - j2], [23, -8], [17, -2 + j1], [24, 5], [16, 12]]);
    if (tick % 2 === 0) {
      drawBolt([[-8, -22], [-2, -16 + j1], [5, -20], [10, -15]]);
    }
    // Electric sparks
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(-23 * scale, (j1 * 3) * scale, 2 * scale, 2 * scale);
    ctx.fillRect(21 * scale, (-j2 * 3) * scale, 2 * scale, 2 * scale);
  } else if (fx === 'god_wings') {
    // Rising golden motes around wings and halo
    for (let i = 0; i < 4; i++) {
      const a = totalTime * 2.2 + i * 1.57;
      const mx = Math.cos(a) * (24 + (i % 2) * 4) * scale;
      const my = -4 * scale + Math.sin(a * 1.3) * 14 * scale;
      drawFourPointStar(ctx, mx, my, (i % 2 === 0 ? 3 : 2) * scale, '#ffd700');
    }
  } else if (fx === 'sparkle' || fx === 'diamond' || fx === 'crown_glint') {
    const col = fx === 'diamond' ? '#00e5ff' : '#ffd700';
    const phase = Math.floor(totalTime * 5) % 3;
    if (fx === 'diamond' || phase !== 2) {
      const pts = fx === 'diamond'
        ? [[-10, -21], [10, -20], [0, -25]]
        : [[-10, -21], [9, -18]];
      const [sx, sy] = pts[phase % pts.length];
      drawFourPointStar(ctx, sx * scale, sy * scale, (fx === 'diamond' ? 4 : 3) * scale, col);
    }
  } else if (fx === 'sakura_acc') {
    for (let i = 0; i < 3; i++) {
      const a = totalTime * 2.2 + i * 2.1;
      const px = Math.cos(a) * 20 * scale;
      const py = -8 * scale + Math.sin(a * 1.4) * 9 * scale;
      ctx.fillStyle = i % 2 === 0 ? '#ff8fab' : '#ffc2d1';
      ctx.fillRect(Math.round(px), Math.round(py), 3 * scale, 2 * scale);
    }
  } else if (fx === 'fire_ring') {
    for (let i = 0; i < 5; i++) {
      const ph = (totalTime * 4 + i * 0.7) % 1;
      const fxPos = (-10 + i * 5) * scale;
      const fyPos = (-24 - ph * 10) * scale;
      ctx.globalAlpha = 1 - ph;
      ctx.fillStyle = ph < 0.4 ? '#fff3b0' : (ph < 0.75 ? '#ff9e00' : '#e63946');
      ctx.fillRect(Math.round(fxPos), Math.round(fyPos), 3 * scale, (3 - ph * 1.5) * scale);
    }
    ctx.globalAlpha = 1;
  } else if (fx === 'visor_scan') {
    const t = (totalTime * 1.8) % 1;
    const gx = (-2 + t * 14) * scale;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(Math.round(gx), -8 * scale, 2 * scale, 5 * scale);
  }

  ctx.restore();
}

function drawOutlinedText(ctx, text, x, y, size, fill = '#ffffff', stroke = '#2c2c2c', lineWidth = 5) {
  ctx.font = `900 ${size}px "Trebuchet MS", "Arial Black", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

function drawReadyUI(ctx, totalTime) {
  drawOutlinedText(ctx, 'CHUẨN BỊ!', W / 2, 126, 30, '#73bf2e', '#ffffff', 7);
  drawOutlinedText(ctx, 'CHUẨN BỊ!', W / 2, 126, 30, '#73bf2e', '#2c2c2c', 3);

  const pulse = 1 + Math.sin(totalTime * 6) * 0.05;
  ctx.save();
  ctx.translate(W / 2, 295);
  ctx.scale(pulse, pulse);

  ctx.fillStyle = '#e86101';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-72, -14, 46, 28, 4);
  ctx.roundRect(26, -14, 46, 28, 4);
  ctx.fill();
  ctx.stroke();

  drawOutlinedText(ctx, 'CHẠM', -49, 1, 11, '#ffffff', '#2c2c2c', 3);
  drawOutlinedText(ctx, 'BAY', 49, 1, 11, '#ffffff', '#2c2c2c', 3);
  drawOutlinedText(ctx, '👆', 0, 2, 24, '#ffffff', '#2c2c2c', 2);
  ctx.restore();
}

function drawMedal(ctx, cx, cy, s, totalTime) {
  if (s < 10) {
    ctx.fillStyle = '#c4bc7a';
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  let mainColor = '#cd7f32';
  let lightColor = '#e6a564';
  if (s >= 40) {
    mainColor = '#e5e4e2';
    lightColor = '#ffffff';
  } else if (s >= 30) {
    mainColor = '#f7c924';
    lightColor = '#fff099';
  } else if (s >= 20) {
    mainColor = '#c0c6cc';
    lightColor = '#eef2f5';
  }

  ctx.fillStyle = mainColor;
  ctx.strokeStyle = '#543847';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = lightColor;
  ctx.beginPath();
  ctx.arc(cx - 5, cy - 5, 7, 0, Math.PI * 2);
  ctx.fill();

  if (Math.floor(totalTime * 4) % 2 === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx + 9, cy - 12, 3, 9);
    ctx.fillRect(cx + 6, cy - 9, 9, 3);
  }
}

function drawGameOverUI(ctx, { score, best, isNewBest, stateTimer, totalTime }) {
  const t = Math.min(1, stateTimer / 0.25);
  const ease = 1 - Math.pow(1 - t, 3);
  const yOffset = (1 - ease) * 40;

  drawOutlinedText(ctx, 'GAME OVER', W / 2, 110 + yOffset * 0.5, 34, '#f39c12', '#ffffff', 7);
  drawOutlinedText(ctx, 'GAME OVER', W / 2, 110 + yOffset * 0.5, 34, '#f39c12', '#2c2c2c', 3);

  const cardX = 32;
  const cardY = 148 + yOffset;
  const cardW = W - 64;
  const cardH = 118;

  ctx.fillStyle = '#ded895';
  ctx.strokeStyle = '#543847';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#f2ecc2';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX + 4, cardY + 4, cardW - 8, cardH - 8, 5);
  ctx.stroke();

  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#d36f33';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HUY CHƯƠNG', cardX + 54, cardY + 24);
  drawMedal(ctx, cardX + 54, cardY + 66, score, totalTime);

  ctx.textAlign = 'right';
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#d36f33';
  ctx.fillText('ĐIỂM', cardX + cardW - 20, cardY + 24);

  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#2c2c2c';
  ctx.strokeText(String(score), cardX + cardW - 20, cardY + 47);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(score), cardX + cardW - 20, cardY + 47);

  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#d36f33';
  ctx.fillText('KỶ LỤC', cardX + cardW - 20, cardY + 72);

  if (isNewBest) {
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(cardX + cardW - 102, cardY + 65, 32, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MỚI', cardX + cardW - 86, cardY + 72);
    ctx.textAlign = 'right';
  }

  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 4;
  ctx.strokeText(String(best), cardX + cardW - 20, cardY + 95);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(best), cardX + cardW - 20, cardY + 95);

  if (score > 0 && stateTimer > 0.2) {
    drawOutlinedText(ctx, `+${score} VÀNG`, W / 2, cardY + cardH + 20, 15, '#ffd700', '#2c2c2c', 4);
  }
}

export function renderFrame(ctx, vm) {
  const scen = SCENERIES.find(s => s.id === vm.equipped.scenery) || SCENERIES[0];
  ctx.save();

  if (vm.shakeTime > 0) {
    const mag = (vm.shakeTime / 0.25) * 5;
    ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
  }

  drawBackground(ctx, scen, vm.scrollDist, vm.totalTime);
  if (vm.state !== 'MENU') {
    for (const p of vm.pipes) {
      drawColumnPair(ctx, Math.round(p.x), Math.round(p.topH), PIPE_GAP, GROUND_Y, scen, vm.totalTime);
    }
  }
  drawGround(ctx, scen, vm.groundX);

  drawBirdTrailAndAura(ctx, vm.bird, vm.equipped.skin, vm.equipped.accessory, vm.totalTime);

  ctx.save();
  ctx.translate(Math.round(vm.bird.x), Math.round(vm.bird.y));
  ctx.rotate(vm.bird.rot);
  const frameIdx = vm.bird.wingFrame === 3 ? 1 : vm.bird.wingFrame;
  drawBirdSprite(ctx, vm.equipped.skin, vm.equipped.accessory, frameIdx, 0, 0, 2);
  ctx.restore();

  const equippedAcc = ACCESSORIES.find(a => a.id === vm.equipped.accessory);
  if (equippedAcc && equippedAcc.fx) {
    drawAccessoryFrontFX(ctx, vm.bird.x, vm.bird.y, equippedAcc.fx, vm.totalTime);
  }

  if (vm.state === 'READY') {
    drawReadyUI(ctx, vm.totalTime);
  } else if (vm.state === 'PLAYING' || vm.state === 'DYING' || vm.state === 'PAUSED') {
    drawOutlinedText(ctx, String(vm.score), W / 2, 56, 42, '#ffffff', '#2c2c2c', 6);
  } else if (vm.state === 'COUNTDOWN') {
    drawOutlinedText(ctx, String(vm.score), W / 2, 56, 42, '#ffffff', '#2c2c2c', 6);
    const count = Math.max(1, Math.ceil(vm.countdownTimer / 0.4));
    drawOutlinedText(ctx, String(count), W / 2, H * 0.44, 58, '#ffd700', '#2c2c2c', 7);
  } else if (vm.state === 'GAMEOVER') {
    drawGameOverUI(ctx, vm);
  }

  for (const f of floatTexts) {
    const a = Math.max(0, Math.min(1, f.life / f.maxLife));
    ctx.globalAlpha = a;
    drawOutlinedText(ctx, f.text, Math.round(f.x), Math.round(f.y), f.size, f.color, '#2c2c2c', 3);
  }
  ctx.globalAlpha = 1;

  if (vm.flashAlpha > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${vm.flashAlpha})`;
    ctx.fillRect(0, 0, W, H);
  }

  ctx.restore();
}
