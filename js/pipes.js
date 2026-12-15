import { PIPE_WIDTH } from './constants.js';

function drawClassicSegment(ctx, x, y, w, h, scen) {
  ctx.fillStyle = scen.pipe;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = scen.pipeLight;
  ctx.fillRect(x + 4, y, 8, h);
  ctx.fillRect(x + 14, y, 3, h);
  ctx.fillStyle = scen.pipeDark;
  ctx.fillRect(x + w - 11, y, 8, h);
  ctx.fillRect(x + w - 15, y, 2, h);
  ctx.strokeStyle = scen.pipeStroke;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
}

function drawCactusCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 10, y, 5, h);
    ctx.fillRect(x + 26, y, 4, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + 18, y, 3, h);
    ctx.fillRect(x + 36, y, 6, h);
    ctx.fillStyle = '#e8f5e9';
    for (let sy = y + 10; sy < y + h - 8; sy += 16) {
      ctx.fillRect(x + 6, sy, 2, 2);
      ctx.fillRect(x + 42, sy + 7, 2, 2);
      ctx.fillRect(x + 24, sy + 3, 2, 2);
    }
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);

    // Desert flower bud on cap facing the gap
    const fy = isTop ? y + h - 6 : y + 1;
    ctx.fillStyle = '#ff5d8f';
    ctx.fillRect(x + 19, fy, 14, 6);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x + 23, fy + 1, 6, 4);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawBambooCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 4, y, PIPE_WIDTH - 8, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 9, y, 9, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 13, y, 7, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, y + 1, PIPE_WIDTH - 8, h - 2);

    // Bamboo joints/nodes
    for (let ny = y + 22; ny < y + h - 10; ny += 34) {
      ctx.fillStyle = '#2d6a4f';
      ctx.fillRect(x + 1, ny, PIPE_WIDTH - 2, 6);
      ctx.fillStyle = '#b7e4c7';
      ctx.fillRect(x + 3, ny + 1, PIPE_WIDTH - 6, 2);
      ctx.strokeRect(x + 1, ny, PIPE_WIDTH - 2, 6);
    }

    // Small bamboo leaf near gap
    const ly = isTop ? y + h - 14 : y + 6;
    ctx.fillStyle = '#74c69d';
    ctx.fillRect(x - 3, ly, 8, 4);
    ctx.fillRect(x + PIPE_WIDTH - 5, ly + 4, 8, 4);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawIceCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x, y, PIPE_WIDTH, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 4, y, 10, h);
    ctx.fillRect(x + 22, y, 4, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 12, y, 10, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, PIPE_WIDTH - 2, h - 2);

    // Diagonal crystal glint
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 2, y + 2, PIPE_WIDTH - 4, h - 4);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let gy = y; gy < y + h + 30; gy += 42) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + PIPE_WIDTH, gy - 20);
      ctx.lineTo(x + PIPE_WIDTH, gy - 12);
      ctx.lineTo(x, gy + 8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Snowy/icy cap + icicles
    const cy = isTop ? y + h - 18 : y;
    ctx.fillStyle = '#e1f5fe';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 18);
    ctx.fillStyle = '#81d4fa';
    ctx.fillRect(x - 3, cy + (isTop ? 0 : 12), PIPE_WIDTH + 6, 6);
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 18);

    if (isTop) {
      ctx.fillStyle = '#e1f5fe';
      for (let ix = x + 6; ix < x + PIPE_WIDTH - 8; ix += 14) {
        ctx.beginPath();
        ctx.moveTo(ix, y + h);
        ctx.lineTo(ix + 5, y + h + 9);
        ctx.lineTo(ix + 10, y + h);
        ctx.closePath();
        ctx.fill();
      }
    }
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawCandyCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.clip();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = scen.pipe;
    for (let sy = y - 40; sy < y + h + 40; sy += 22) {
      ctx.beginPath();
      ctx.moveTo(x, sy);
      ctx.lineTo(x + PIPE_WIDTH, sy + 18);
      ctx.lineTo(x + PIPE_WIDTH, sy + 29);
      ctx.lineTo(x, sy + 11);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);

    // Frosting cap + sprinkles
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#ff99c8';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 20);
    ctx.fillStyle = '#ffe5ec';
    ctx.fillRect(x - 1, cy + 2, PIPE_WIDTH + 2, 6);
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 20);
    const sprinkleColors = ['#00bbf9', '#fee440', '#9b5de5', '#00f5d4'];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = sprinkleColors[i];
      ctx.fillRect(x + 4 + i * 12, cy + 11, 5, 3);
    }
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawToriiCol(ctx, x, topH, botY, botH, scen) {
  const drawShaft = (y, h) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 5, y, PIPE_WIDTH - 10, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 10, y, 7, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 15, y, 8, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 5, y + 1, PIPE_WIDTH - 10, h - 2);
  };
  const drawBeam = (y) => {
    ctx.fillStyle = '#2b2024';
    ctx.fillRect(x - 5, y, PIPE_WIDTH + 10, 10);
    ctx.fillStyle = '#d62828';
    ctx.fillRect(x - 3, y + 10, PIPE_WIDTH + 6, 12);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x - 5, y + 2, 4, 6);
    ctx.fillRect(x + PIPE_WIDTH + 1, y + 2, 4, 6);
    ctx.fillRect(x + PIPE_WIDTH / 2 - 4, y + 12, 8, 8);
    ctx.strokeStyle = '#1c0f12';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 5, y, PIPE_WIDTH + 10, 10);
    ctx.strokeRect(x - 3, y + 10, PIPE_WIDTH + 6, 12);
  };

  drawShaft(-4, topH - 18);
  drawBeam(topH - 22);
  drawShaft(botY + 20, botH - 16);
  drawBeam(botY);
}

function drawStoneCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x, y, PIPE_WIDTH, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 2, y, 6, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 10, y, 8, h);

    // Brick mortar
    ctx.fillStyle = '#3d405b';
    let row = 0;
    for (let by = y + 12; by < y + h; by += 14) {
      ctx.fillRect(x, by, PIPE_WIDTH, 2);
      const offset = (row % 2) * 12;
      for (let bx = x + 12 + offset; bx < x + PIPE_WIDTH - 4; bx += 24) {
        ctx.fillRect(bx, by - 12, 2, 12);
      }
      row++;
    }
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, PIPE_WIDTH - 2, h - 2);

    // Battlement crenelated cap
    const cy = isTop ? y + h - 18 : y;
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 18);
    ctx.fillStyle = '#adb5bd';
    for (let bx = x - 3; bx < x + PIPE_WIDTH + 2; bx += 14) {
      ctx.fillRect(bx, isTop ? cy + 12 : cy, 9, 6);
    }
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 18);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawCoralCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = '#d4d4d8';
    ctx.fillRect(x + 4, y, PIPE_WIDTH - 8, h);
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(x + 9, y, 7, h);
    ctx.fillStyle = '#a1a1aa';
    ctx.fillRect(x + PIPE_WIDTH - 13, y, 7, h);
    ctx.fillStyle = '#71717a';
    for (let py = y + 14; py < y + h - 8; py += 20) {
      ctx.fillRect(x + 16, py, 3, h > 30 ? 10 : 4);
      ctx.fillRect(x + 28, py, 3, h > 30 ? 10 : 4);
    }
    ctx.strokeStyle = '#3f3f46';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, y + 1, PIPE_WIDTH - 8, h - 2);

    // Coral cluster cap
    const cy = isTop ? y + h - 16 : y;
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 16);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x, cy + 3, 12, 8);
    ctx.fillRect(x + 28, cy + 5, 14, 7);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + 14, cy + 2, 11, 10);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 16);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawLaserCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const pulse = 0.65 + 0.35 * Math.sin(totalTime * 7);
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = '#1b0a33';
    ctx.fillRect(x + 6, y, PIPE_WIDTH - 12, h);
    // Glowing core
    ctx.fillStyle = `rgba(0, 245, 212, ${pulse.toFixed(2)})`;
    ctx.fillRect(x + 18, y, PIPE_WIDTH - 36, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 23, y, 6, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 6, y + 1, PIPE_WIDTH - 12, h - 2);

    // Energy bands
    ctx.fillStyle = '#f72585';
    for (let by = y + 18; by < y + h - 16; by += 28) {
      ctx.fillRect(x + 3, by, PIPE_WIDTH - 6, 4);
    }

    // Emitter cap
    const cy = isTop ? y + h - 18 : y;
    ctx.fillStyle = '#2d1254';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 18);
    ctx.fillStyle = '#00f5d4';
    ctx.fillRect(x + 2, cy + 7, PIPE_WIDTH - 4, 4);
    ctx.strokeStyle = '#ff2a85';
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 18);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawObsidianCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const glow = 0.7 + 0.3 * Math.sin(totalTime * 5);
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x, y, PIPE_WIDTH, h);
    ctx.fillStyle = '#473636';
    ctx.fillRect(x + 4, y, 7, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 11, y, 9, h);

    // Molten lava cracks
    ctx.fillStyle = `rgba(255, 109, 0, ${glow.toFixed(2)})`;
    for (let ly = y + 14; ly < y + h - 14; ly += 26) {
      ctx.fillRect(x + 12, ly, 10, 3);
      ctx.fillRect(x + 20, ly, 3, 14);
      ctx.fillRect(x + 22, ly + 11, 14, 3);
    }
    ctx.strokeStyle = '#ff9e00';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, PIPE_WIDTH - 2, h - 2);

    // Dripping magma cap
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#1f1212';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 20);
    ctx.fillStyle = '#ff5400';
    ctx.fillRect(x - 1, isTop ? cy + 14 : cy + 2, PIPE_WIDTH + 2, 5);
    ctx.fillStyle = '#ffea00';
    ctx.fillRect(x + 8, isTop ? cy + 15 : cy + 3, 14, 3);
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawCrystalCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const shimmer = 0.65 + 0.35 * Math.sin(totalTime * 6);
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = '#3a0ca3';
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 6, y, 22, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 10, y, 7, h);
    ctx.fillStyle = `rgba(128, 255, 219, ${shimmer.toFixed(2)})`;
    ctx.fillRect(x + 24, y, 4, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);

    // Floating crystal gate cap
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#5e60ce';
    ctx.fillRect(x - 4, cy, PIPE_WIDTH + 8, 20);
    ctx.fillStyle = '#b5f8fe';
    ctx.fillRect(x, cy + 4, PIPE_WIDTH, 4);
    ctx.fillStyle = '#f72585';
    ctx.fillRect(x + PIPE_WIDTH / 2 - 5, cy + 10, 10, 6);
    ctx.strokeStyle = '#80ffdb';
    ctx.strokeRect(x - 4, cy, PIPE_WIDTH + 8, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawGoldPillarCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = scen.pipeLight;
    ctx.fillRect(x + 6, y, 7, h);
    ctx.fillRect(x + 20, y, 5, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + 15, y, 3, h);
    ctx.fillRect(x + 30, y, 3, h);
    ctx.fillRect(x + PIPE_WIDTH - 10, y, 7, h);
    // Turquoise lapis bands
    for (let by = y + 20; by < y + h - 18; by += 34) {
      ctx.fillStyle = '#00bfa5';
      ctx.fillRect(x + 2, by, PIPE_WIDTH - 4, 6);
      ctx.fillStyle = '#fff59d';
      ctx.fillRect(x + 2, by + 2, PIPE_WIDTH - 4, 2);
    }
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#ffd600';
    ctx.fillRect(x - 4, cy, PIPE_WIDTH + 8, 20);
    ctx.fillStyle = '#00bfa5';
    ctx.fillRect(x - 2, cy + 7, PIPE_WIDTH + 4, 6);
    ctx.fillStyle = '#fff9c4';
    ctx.fillRect(x + 1, cy + 2, PIPE_WIDTH - 2, 3);
    ctx.strokeRect(x - 4, cy, PIPE_WIDTH + 8, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawAuroraIceCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const glow = 0.55 + 0.45 * Math.sin(totalTime * 5);
  const drawBody = (y, h, isTop) => {
    const grad = ctx.createLinearGradient(x, y, x + PIPE_WIDTH, y);
    grad.addColorStop(0, '#0077b6');
    grad.addColorStop(0.45, '#64dfdf');
    grad.addColorStop(1, '#7b2cbf');
    ctx.fillStyle = grad;
    ctx.fillRect(x + 1, y, PIPE_WIDTH - 2, h);
    ctx.fillStyle = `rgba(255, 255, 255, ${(0.35 + glow * 0.35).toFixed(2)})`;
    ctx.fillRect(x + 9, y, 6, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, PIPE_WIDTH - 2, h - 2);
    const cy = isTop ? y + h - 18 : y;
    ctx.fillStyle = '#e0fbfc';
    ctx.fillRect(x - 3, cy, PIPE_WIDTH + 6, 18);
    ctx.fillStyle = '#c77dff';
    ctx.fillRect(x - 1, cy + 6, PIPE_WIDTH + 2, 5);
    ctx.strokeRect(x - 3, cy, PIPE_WIDTH + 6, 18);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawAtlantisCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const pulse = 0.6 + 0.4 * Math.sin(totalTime * 4.5);
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 12, y, 9, h);
    ctx.fillStyle = '#90e0ef';
    ctx.fillRect(x + 10, y, 4, h);
    ctx.fillRect(x + 26, y, 4, h);
    // Glowing turquoise rune strip
    ctx.fillStyle = `rgba(128, 255, 219, ${pulse.toFixed(2)})`;
    for (let ry = y + 18; ry < y + h - 14; ry += 28) {
      ctx.fillRect(x + 16, ry, 20, 4);
      ctx.fillRect(x + 24, ry - 4, 4, 12);
    }
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x - 4, cy, PIPE_WIDTH + 8, 20);
    ctx.fillStyle = '#00b4d8';
    ctx.fillRect(x + 18, cy + 5, 16, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 22, cy + 7, 6, 4);
    ctx.strokeStyle = '#9e6a00';
    ctx.strokeRect(x - 4, cy, PIPE_WIDTH + 8, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawHeavenCol(ctx, x, topH, botY, botH, scen) {
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 3, y, PIPE_WIDTH - 6, h);
    ctx.fillStyle = '#f3e5ab';
    ctx.fillRect(x + 10, y, 3, h);
    ctx.fillRect(x + 22, y, 3, h);
    ctx.fillRect(x + 34, y, 3, h);
    ctx.fillStyle = scen.pipeDark;
    ctx.fillRect(x + PIPE_WIDTH - 10, y, 6, h);
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 1, PIPE_WIDTH - 6, h - 2);
    // Golden winged capital
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x - 5, cy, PIPE_WIDTH + 10, 20);
    ctx.fillStyle = '#fff9c4';
    ctx.fillRect(x - 2, cy + 3, PIPE_WIDTH + 4, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + PIPE_WIDTH / 2 - 5, cy + 9, 10, 8);
    ctx.strokeStyle = '#8c6200';
    ctx.strokeRect(x - 5, cy, PIPE_WIDTH + 10, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

function drawVoidGateCol(ctx, x, topH, botY, botH, scen, totalTime) {
  const pulse = 0.65 + 0.35 * Math.sin(totalTime * 8);
  const drawBody = (y, h, isTop) => {
    ctx.fillStyle = scen.pipe;
    ctx.fillRect(x + 2, y, PIPE_WIDTH - 4, h);
    ctx.fillStyle = `rgba(255, 123, 0, ${pulse.toFixed(2)})`;
    ctx.fillRect(x + 16, y, 20, h);
    ctx.fillStyle = '#090014';
    ctx.fillRect(x + 20, y, 12, h);
    ctx.fillStyle = '#f72585';
    for (let vy = y + 14; vy < y + h - 14; vy += 24) {
      ctx.fillRect(x + 2, vy, 12, 3);
      ctx.fillRect(x + PIPE_WIDTH - 14, vy + 8, 12, 3);
    }
    ctx.strokeStyle = scen.pipeStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 1, PIPE_WIDTH - 4, h - 2);
    const cy = isTop ? y + h - 20 : y;
    ctx.fillStyle = '#1f0836';
    ctx.fillRect(x - 4, cy, PIPE_WIDTH + 8, 20);
    ctx.fillStyle = '#ff7b00';
    ctx.fillRect(x, cy + 4, PIPE_WIDTH, 4);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x + 8, cy + 10, PIPE_WIDTH - 16, 4);
    ctx.strokeStyle = '#f72585';
    ctx.strokeRect(x - 4, cy, PIPE_WIDTH + 8, 20);
  };
  drawBody(-4, topH + 4, true);
  drawBody(botY, botH + 4, false);
}

export function drawColumnPair(ctx, x, topH, pipeGap, groundY, scen, totalTime) {
  const botY = topH + pipeGap;
  const botH = groundY - botY;

  switch (scen.pipeStyle) {
    case 'cactus': drawCactusCol(ctx, x, topH, botY, botH, scen); break;
    case 'bamboo': drawBambooCol(ctx, x, topH, botY, botH, scen); break;
    case 'ice': drawIceCol(ctx, x, topH, botY, botH, scen); break;
    case 'candy': drawCandyCol(ctx, x, topH, botY, botH, scen); break;
    case 'torii': drawToriiCol(ctx, x, topH, botY, botH, scen); break;
    case 'stone': drawStoneCol(ctx, x, topH, botY, botH, scen); break;
    case 'coral': drawCoralCol(ctx, x, topH, botY, botH, scen); break;
    case 'laser': drawLaserCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    case 'obsidian': drawObsidianCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    case 'crystal': drawCrystalCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    case 'gold_pillar': drawGoldPillarCol(ctx, x, topH, botY, botH, scen); break;
    case 'aurora_ice': drawAuroraIceCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    case 'atlantis': drawAtlantisCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    case 'heaven': drawHeavenCol(ctx, x, topH, botY, botH, scen); break;
    case 'void_gate': drawVoidGateCol(ctx, x, topH, botY, botH, scen, totalTime); break;
    default: {
      const capH = 24;
      const ov = 3;
      drawClassicSegment(ctx, x, -4, PIPE_WIDTH, topH - capH + 6, scen);
      drawClassicSegment(ctx, x - ov, topH - capH, PIPE_WIDTH + ov * 2, capH, scen);
      drawClassicSegment(ctx, x, botY + capH - 2, PIPE_WIDTH, botH - capH + 4, scen);
      drawClassicSegment(ctx, x - ov, botY, PIPE_WIDTH + ov * 2, capH, scen);
    }
  }
}

// Mini column preview for Shop cards (68x52)
export function drawMiniColumn(pctx, scen) {
  const x = 42;
  const y = 16;
  const w = 16;
  const h = 26;

  if (scen.pipeStyle === 'cactus') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = scen.pipeLight; pctx.fillRect(x + 4, y, 3, h);
    pctx.fillStyle = '#ff5d8f'; pctx.fillRect(x + 4, y - 3, 8, 4);
  } else if (scen.pipeStyle === 'bamboo') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x + 2, y, w - 4, h);
    pctx.fillStyle = scen.pipeLight; pctx.fillRect(x + 4, y, 3, h);
    pctx.fillStyle = '#2d6a4f';
    pctx.fillRect(x, y + 6, w, 3);
    pctx.fillRect(x, y + 17, w, 3);
  } else if (scen.pipeStyle === 'ice') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x, y, w, h);
    pctx.fillStyle = '#e1f5fe'; pctx.fillRect(x - 2, y, w + 4, 6);
    pctx.fillStyle = 'rgba(255,255,255,0.6)'; pctx.fillRect(x + 3, y + 6, 4, h - 6);
  } else if (scen.pipeStyle === 'candy') {
    pctx.fillStyle = '#fff'; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = scen.pipe;
    pctx.fillRect(x + 1, y + 5, w - 2, 4);
    pctx.fillRect(x + 1, y + 14, w - 2, 4);
    pctx.fillStyle = '#ff99c8'; pctx.fillRect(x - 2, y, w + 4, 6);
  } else if (scen.pipeStyle === 'torii') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x + 2, y + 4, w - 4, h - 4);
    pctx.fillStyle = '#2b2024'; pctx.fillRect(x - 3, y, w + 6, 4);
    pctx.fillStyle = '#d62828'; pctx.fillRect(x - 1, y + 4, w + 2, 4);
    pctx.fillStyle = '#ffd166'; pctx.fillRect(x + 6, y + 4, 4, 4);
  } else if (scen.pipeStyle === 'stone') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x, y, w, h);
    pctx.fillStyle = '#3d405b';
    pctx.fillRect(x, y + 10, w, 1);
    pctx.fillRect(x, y + 18, w, 1);
    pctx.fillStyle = '#adb5bd';
    pctx.fillRect(x - 2, y, 5, 4);
    pctx.fillRect(x + 6, y, 5, 4);
    pctx.fillRect(x + 14, y, 4, 4);
  } else if (scen.pipeStyle === 'coral') {
    pctx.fillStyle = '#e4e4e7'; pctx.fillRect(x + 2, y + 5, w - 4, h - 5);
    pctx.fillStyle = scen.pipe; pctx.fillRect(x - 2, y, w + 4, 6);
    pctx.fillStyle = scen.pipeLight; pctx.fillRect(x, y + 1, 5, 4);
  } else if (scen.pipeStyle === 'laser') {
    pctx.fillStyle = '#1b0a33'; pctx.fillRect(x + 2, y, w - 4, h);
    pctx.fillStyle = '#00f5d4'; pctx.fillRect(x + 6, y, 4, h);
    pctx.fillStyle = '#ff2a85'; pctx.fillRect(x - 2, y, w + 4, 5);
  } else if (scen.pipeStyle === 'obsidian') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x, y, w, h);
    pctx.fillStyle = '#ff6d00';
    pctx.fillRect(x + 3, y + 10, 6, 2);
    pctx.fillRect(x + 7, y + 10, 2, 10);
    pctx.fillStyle = '#ffea00'; pctx.fillRect(x - 2, y + 2, w + 4, 3);
  } else if (scen.pipeStyle === 'crystal') {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = '#b5f8fe'; pctx.fillRect(x + 4, y, 3, h);
    pctx.fillStyle = '#80ffdb'; pctx.fillRect(x - 2, y, w + 4, 5);
  } else if (scen.pipeStyle === 'gold_pillar') {
    pctx.fillStyle = '#f4b400'; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = '#00bfa5'; pctx.fillRect(x + 1, y + 10, w - 2, 4);
    pctx.fillStyle = '#fff59d'; pctx.fillRect(x - 2, y, w + 4, 5);
  } else if (scen.pipeStyle === 'aurora_ice') {
    pctx.fillStyle = '#00b4d8'; pctx.fillRect(x, y, w, h);
    pctx.fillStyle = '#64dfdf'; pctx.fillRect(x + 4, y, 4, h);
    pctx.fillStyle = '#c77dff'; pctx.fillRect(x - 2, y, w + 4, 5);
  } else if (scen.pipeStyle === 'atlantis') {
    pctx.fillStyle = '#e0fbfc'; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = '#80ffdb'; pctx.fillRect(x + 5, y + 12, 6, 4);
    pctx.fillStyle = '#ffd166'; pctx.fillRect(x - 2, y, w + 4, 6);
  } else if (scen.pipeStyle === 'heaven') {
    pctx.fillStyle = '#fffdf2'; pctx.fillRect(x + 1, y, w - 2, h);
    pctx.fillStyle = '#ffd700'; pctx.fillRect(x - 2, y, w + 4, 6);
  } else if (scen.pipeStyle === 'void_gate') {
    pctx.fillStyle = '#140826'; pctx.fillRect(x, y, w, h);
    pctx.fillStyle = '#ff7b00'; pctx.fillRect(x + 5, y, 6, h);
    pctx.fillStyle = '#f72585'; pctx.fillRect(x - 2, y, w + 4, 5);
  } else {
    pctx.fillStyle = scen.pipe; pctx.fillRect(x + 1, y + 4, w - 2, h - 4);
    pctx.fillRect(x - 1, y, w + 2, 6);
    pctx.fillStyle = scen.pipeLight;
    pctx.fillRect(x + 3, y + 5, 3, h - 5);
    pctx.fillRect(x + 1, y + 1, 4, 4);
  }
}
