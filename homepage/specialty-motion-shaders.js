/* ============================================================================
 * BAREUN KOREAN MEDICINE CLINIC (바른한의원 대전본점)
 * Bespoke 60fps HiDPI Canvas Motion Engine — 11 New Specialty Detail Pages
 * 22 Signature Animations: 11 Editorial Hero Overlays (fx-*) + 11 Interactive
 * Clinical Mechanism Visualizations (mech-*)
 * ============================================================================ */

function drawSpecialtyMotionFx(ctx, w, h, type, timeSec, cycleNorm, ms) {
  if (!ctx || !type || w <= 0 || h <= 0) return false;

  // --- Pure Local Utilities (Zero External Closures) ---
  const PI = Math.PI;
  const TAU = PI * 2;
  const S = Math.min(w, h) / 420;
  const topSafe = Math.max(42, 48 * S);
  const botSafe = Math.max(88, 92 * S);
  const playH = Math.max(96, h - topSafe - botSafe);
  const cx = w * 0.5;
  const cy = topSafe + playH * 0.5;
  const A = Math.min(w / 520, playH / 255);
  const clamp = function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
  const lerp = function (a, b, t) { return a + (b - a) * t; };
  const smoothstep = function (t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  };
  const mixRgb = function (c1, c2, t) {
    const k = clamp(t, 0, 1);
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * k),
      Math.round(c1[1] + (c2[1] - c1[1]) * k),
      Math.round(c1[2] + (c2[2] - c1[2]) * k)
    ];
  };
  const rgba = function (c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + clamp(a, 0, 1).toFixed(3) + ')';
  };
  const fontPx = function (px, weight) {
    const sz = Math.max(8.5, px).toFixed(1);
    return (weight || '700') + ' ' + sz + 'px Pretendard, -apple-system, BlinkMacSystemFont, sans-serif';
  };
  const rRect = function (x, y, rw, rh, rad) {
    const r = Math.min(rad, rw * 0.5, rh * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, r);
    ctx.arcTo(x + rw, y + rh, x, y + rh, r);
    ctx.arcTo(x, y + rh, x, y, r);
    ctx.arcTo(x, y, x + rw, y, r);
    ctx.closePath();
  };
  const drawGlowDot = function (x, y, r, col, alpha) {
    if (r <= 0.2 || alpha <= 0.005) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(col, alpha));
    g.addColorStop(0.42, rgba(col, alpha * 0.45));
    g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };
  const drawDiamond = function (x, y, r, col, alpha) {
    if (r <= 0.3 || alpha <= 0.005) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = rgba(col, alpha);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r * 0.85, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r * 0.85, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  const drawTag = function (text, x, y, col, align, compact) {
    ctx.save();
    const fSize = clamp((compact ? 9.4 : 10.4) * Math.max(0.84, S), 8.8, 11.5);
    ctx.font = fontPx(fSize, '700');
    const tw = ctx.measureText(text).width;
    const padX = Math.max(6, 7.5 * S);
    const th = fSize + Math.max(6, 7 * S);
    const rw = tw + padX * 2;
    let bx = x - rw * 0.5;
    if (align === 'left') bx = x;
    else if (align === 'right') bx = x - rw;
    bx = clamp(bx, 8, w - rw - 8);
    const by = clamp(y - th * 0.5, Math.max(42, topSafe), Math.max(44, h - 92 - th));
    rRect(bx, by, rw, th, 999);
    ctx.fillStyle = 'rgba(15, 13, 11, 0.78)';
    ctx.fill();
    ctx.strokeStyle = rgba(col, 0.52);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = rgba(col, 0.96);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + rw * 0.5, by + th * 0.5 + 0.5);
    ctx.restore();
  };
  const drawQuadPoint = function (x0, y0, cx1, cy1, x1, y1, t) {
    const u = 1 - t;
    return [
      u * u * x0 + 2 * u * t * cx1 + t * t * x1,
      u * u * y0 + 2 * u * t * cy1 + t * t * y1
    ];
  };
  const drawCubicPoint = function (x0, y0, x1, y1, x2, y2, x3, y3, t) {
    const u = 1 - t;
    const tt = t * t, uu = u * u;
    return [
      uu * u * x0 + 3 * uu * t * x1 + 3 * u * tt * x2 + tt * t * x3,
      uu * u * y0 + 3 * uu * t * y1 + 3 * u * tt * y2 + tt * t * y3
    ];
  };

  // Luxury Palette Tokens
  const C_IVORY = [245, 241, 232];
  const C_GOLD = [212, 175, 55];
  const C_CHAMP = [245, 211, 108];
  const C_EMERALD = [16, 185, 129];
  const C_MINT = [110, 231, 183];
  const C_CYAN = [56, 189, 248];
  const C_ICE = [186, 230, 253];
  const C_ROSE = [232, 149, 165];
  const C_CORAL = [248, 113, 113];
  const C_CRIMSON = [220, 38, 38];
  const C_AMBER = [245, 158, 11];
  const C_SLATE = [148, 163, 184];

  // --- Mechanism Interactive Blend & Luxury HUD Helpers ---
  const computeMechBlend = function () {
    const mode = (ms && ms.stageEl && ms.stageEl.dataset && ms.stageEl.dataset.mechMode) || 'auto';
    let target = 0;
    if (mode === 'before') {
      target = 0;
    } else if (mode === 'after') {
      target = 1;
    } else {
      const ph = ((timeSec % 7.2) + 7.2) % 7.2;
      if (ph < 1.8) target = 0;
      else if (ph < 4.2) target = smoothstep((ph - 1.8) / 2.4);
      else if (ph < 6.4) target = 1;
      else target = 1 - smoothstep((ph - 6.4) / 0.8);
    }
    if (ms) {
      if (typeof ms._mechBlend !== 'number' || isNaN(ms._mechBlend)) {
        ms._mechBlend = target;
      } else {
        const spd = mode === 'auto' ? 0.16 : 0.08;
        ms._mechBlend += (target - ms._mechBlend) * spd;
        if (Math.abs(target - ms._mechBlend) < 0.001) ms._mechBlend = target;
      }
      return clamp(ms._mechBlend, 0, 1);
    }
    return clamp(target, 0, 1);
  };

  const drawMechBackdrop = function (blend, beforeAccent, afterAccent) {
    ctx.save();
    // Luxury obsidian atmospheric vignette so clinical vectors gleam sharply over blurred backdrop
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.08, w * 0.5, h * 0.48, Math.max(w, h) * 0.78);
    vg.addColorStop(0, 'rgba(16, 14, 12, 0.54)');
    vg.addColorStop(0.65, 'rgba(12, 10, 9, 0.66)');
    vg.addColorStop(1, 'rgba(8, 7, 6, 0.80)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Subtle shifting atmospheric rim aura matching clinical state
    const activeCol = mixRgb(beforeAccent || C_CORAL, afterAccent || C_GOLD, blend);
    const aura = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, Math.max(w, h) * 0.58);
    aura.addColorStop(0, rgba(activeCol, 0.11));
    aura.addColorStop(0.6, rgba(activeCol, 0.04));
    aura.addColorStop(1, rgba(activeCol, 0));
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // Subtle editorial medical blueprint corner brackets
    const pad = Math.max(8, 10 * S);
    const arm = Math.max(10, 14 * S);
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_GOLD, blend), 0.28);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad + arm); ctx.lineTo(pad, pad); ctx.lineTo(pad + arm, pad);
    ctx.moveTo(w - pad - arm, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + arm);
    ctx.moveTo(pad, h - pad - arm); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + arm, h - pad);
    ctx.moveTo(w - pad - arm, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - arm);
    ctx.stroke();
    ctx.restore();
  };

  const drawMechHud = function (blend, beforeCol, afterCol, rightMetric) {
    ctx.save();
    const bCol = beforeCol || C_CORAL;
    const aCol = afterCol || C_CHAMP;
    const curCol = mixRgb(bCol, aCol, blend);
    const isAfter = blend >= 0.5;
    const pad = Math.max(10, 14 * S);
    const isNarrow = w < 410;
    const fSize = clamp(isNarrow ? 9.5 : 10.8 * Math.max(0.88, S), 9.0, 11.8);

    // 1. Top-Left Live Status Badge (offset past .tiny-card-num-badge)
    const leftX = Math.max(pad, 48);
    const statusText = isAfter ? 'AFTER · 바른 회복 기전' : 'BEFORE · 증상 상태';
    ctx.font = fontPx(fSize, '800');
    const stTw = ctx.measureText(statusText).width;
    const dotSpace = 14;
    const pillH = Math.max(22, fSize + 12);
    const pillW = stTw + dotSpace + 18;

    rRect(leftX, pad, pillW, pillH, 999);
    ctx.fillStyle = 'rgba(14, 12, 10, 0.78)';
    ctx.fill();
    ctx.strokeStyle = rgba(curCol, 0.62);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Animated status dot
    const pulse = 0.65 + 0.35 * Math.sin(timeSec * 4.2);
    const dotX = leftX + 11;
    const dotY = pad + pillH * 0.5;
    drawGlowDot(dotX, dotY, 7.5, curCol, 0.45 * pulse);
    ctx.fillStyle = rgba(curCol, 0.98);
    ctx.beginPath();
    ctx.arc(dotX, dotY, 3.1, 0, TAU);
    ctx.fill();

    ctx.fillStyle = rgba(isAfter ? C_IVORY : [254, 226, 226], 0.96);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(statusText, leftX + 19, dotY + 0.5);

    // 2. Top-Right Live Telemetry Readout (guaranteed non-overlapping)
    if (rightMetric) {
      const mSize = clamp(isNarrow ? 9.0 : 10.4 * Math.max(0.86, S), 8.6, 11.4);
      ctx.font = fontPx(mSize, '700');
      const mTw = ctx.measureText(rightMetric).width;
      const mW = mTw + 18;
      if (leftX + pillW + 8 + mW + pad <= w) {
        const mx = w - pad - mW;
        rRect(mx, pad, mW, pillH, 999);
        ctx.fillStyle = 'rgba(14, 12, 10, 0.76)';
        ctx.fill();
        ctx.strokeStyle = rgba(curCol, 0.45);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = rgba(curCol, 0.96);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rightMetric, mx + mW * 0.5, pad + pillH * 0.5 + 0.5);
      }
    }

    // 3. Bottom-Left Live Phase Progress Bar (cleanly ABOVE interactive dock: y <= h - 68)
    const barY = Math.min(h - 74, h - 70 - Math.max(4, 6 * S));
    const barX = Math.max(14, 18 * S);
    const barW = clamp(w * 0.40, 110, 196);
    const barH = 4;

    ctx.font = fontPx(clamp(isNarrow ? 8.8 : 9.6, 8.6, 10.2), '700');
    ctx.textBaseline = 'bottom';
    ctx.textAlign = 'left';
    ctx.fillStyle = rgba(bCol, 0.78 + (1 - blend) * 0.22);
    ctx.fillText('증상 BEFORE', barX, barY - 5);
    ctx.textAlign = 'right';
    ctx.fillStyle = rgba(aCol, 0.72 + blend * 0.28);
    ctx.fillText('회복 AFTER', barX + barW, barY - 5);

    if (w >= 440) {
      ctx.font = fontPx(clamp(8.8 * Math.max(0.88, S), 8.2, 9.6), '500');
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(245, 241, 232, 0.48)';
      ctx.fillText('※ 원리 이해를 돕는 기전 모식도', w - pad, barY - 2);
    }

    rRect(barX, barY, barW, barH, 999);
    ctx.fillStyle = 'rgba(245, 241, 232, 0.16)';
    ctx.fill();

    const fillW = Math.max(4, barW * blend);
    const bg = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    bg.addColorStop(0, rgba(bCol, 0.92));
    bg.addColorStop(0.55, rgba(C_CHAMP, 0.95));
    bg.addColorStop(1, rgba(aCol, 0.98));
    rRect(barX, barY, fillW, barH, 999);
    ctx.fillStyle = bg;
    ctx.fill();

    const orbX = barX + barW * blend;
    const orbY = barY + barH * 0.5;
    drawGlowDot(orbX, orbY, 9, curCol, 0.65);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(orbX, orbY, 2.8, 0, TAU);
    ctx.fill();

    ctx.restore();
  };

  // ============================================================================
  // PART A: 11 HERO SIGNATURE CINEMA OVERLAYS (fx-*)
  // ============================================================================

  if (type === 'fx-infertility-aurora') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const breath = 0.5 + 0.5 * Math.sin(timeSec * 0.9 * PI);

    // Warm rose-gold & champagne silk aurora ribbons (low horizon framing below faces)
    for (let r = 0; r < 3; r++) {
      const baseY = h * (0.56 + r * 0.14);
      const amp = (20 + r * 10) * S;
      const col = r === 1 ? C_CHAMP : (r === 0 ? C_ROSE : C_GOLD);
      const grad = ctx.createLinearGradient(0, baseY - amp * 2.2, 0, baseY + amp * 2.2);
      grad.addColorStop(0, rgba(col, 0));
      grad.addColorStop(0.5, rgba(col, (0.14 + breath * 0.09) * (r === 1 ? 1.15 : 0.9)));
      grad.addColorStop(1, rgba(col, 0));

      ctx.beginPath();
      ctx.moveTo(0, baseY + Math.sin(timeSec * 0.7 + r) * amp);
      for (let i = 1; i <= 12; i++) {
        const px = (w * i) / 12;
        const py = baseY + Math.sin(timeSec * (0.65 + r * 0.14) + i * 0.62 + r * 1.9) * amp
          + Math.cos(timeSec * 0.45 - i * 0.35) * (amp * 0.35);
        ctx.lineTo(px, py);
      }
      ctx.lineTo(w, baseY + amp * 2.4);
      ctx.lineTo(0, baseY + amp * 2.4);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate silk specular ridge
      ctx.beginPath();
      for (let i = 0; i <= 16; i++) {
        const px = (w * i) / 16;
        const py = baseY + Math.sin(timeSec * (0.65 + r * 0.14) + i * 0.46 + r * 1.9) * amp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(r === 0 ? C_ROSE : C_CHAMP, 0.24 + breath * 0.14);
      ctx.lineWidth = Math.max(1, 1.4 * S);
      ctx.stroke();
    }

    // Floating golden cellular bokeh motes breathing organically
    for (let i = 0; i < 18; i++) {
      const p = ((timeSec * (0.045 + (i % 5) * 0.011) + i * 0.173) % 1);
      const bx = w * (0.08 + ((i * 0.317 + Math.sin(i * 1.7) * 0.11) % 0.84)) + Math.sin(timeSec * 0.8 + i * 1.3) * 16 * S;
      const by = h * (0.95 - p * 0.92);
      const rad = (5 + (i % 4) * 3.8) * S * (0.88 + 0.14 * Math.sin(timeSec * 0.9 * TAU + i));
      const fade = Math.sin(p * PI);
      const col = i % 3 === 0 ? C_ROSE : C_CHAMP;
      drawGlowDot(bx, by, rad * 2.2, col, fade * (0.28 + breath * 0.16));
      ctx.strokeStyle = rgba(C_IVORY, fade * 0.28);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(bx, by, rad * 0.72, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-thermal-thaw') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const thawWave = 0.5 + 0.5 * Math.sin(timeSec * 0.9);

    // Rising warm amber-gold vascular sunbeam wave across lower frame
    const waveY = h * (0.62 - thawWave * 0.09);
    const warmGrad = ctx.createLinearGradient(0, waveY - 55 * S, 0, h);
    warmGrad.addColorStop(0, rgba(C_CHAMP, 0));
    warmGrad.addColorStop(0.38, rgba(C_AMBER, 0.22 + thawWave * 0.08));
    warmGrad.addColorStop(0.75, rgba(C_GOLD, 0.26));
    warmGrad.addColorStop(1, rgba(C_AMBER, 0.14));
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i <= 14; i++) {
      const px = (w * i) / 14;
      const py = waveY + Math.sin(timeSec * 1.4 + i * 0.55) * 14 * S;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = warmGrad;
    ctx.fill();

    // Subtle upward golden sunbeam shafts
    for (let b = 0; b < 4; b++) {
      const sx = w * (0.15 + b * 0.23) + Math.sin(timeSec * 0.5 + b) * 14 * S;
      const sg = ctx.createLinearGradient(sx, h, sx + 30 * S, h * 0.22);
      sg.addColorStop(0, rgba(C_CHAMP, 0.16));
      sg.addColorStop(0.6, rgba(C_AMBER, 0.08));
      sg.addColorStop(1, rgba(C_CHAMP, 0));
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(sx - 26 * S, h);
      ctx.lineTo(sx + 26 * S, h);
      ctx.lineTo(sx + 56 * S, h * 0.18);
      ctx.lineTo(sx - 4 * S, h * 0.18);
      ctx.closePath();
      ctx.fill();
    }

    // Delicate frost-blue hexagonal shimmer crystals drifting from top & side edges, melting inward
    for (let i = 0; i < 14; i++) {
      const p = (timeSec * (0.11 + (i % 3) * 0.03) + i * 0.19) % 1;
      const side = i % 2 === 0 ? -1 : 1;
      const fx = side < 0 ? lerp(w * 0.03, w * 0.34, p) : lerp(w * 0.97, w * 0.66, p);
      const fy = h * (0.08 + ((i * 0.17) % 0.42)) + p * 36 * S;
      const meltAlpha = Math.sin(p * PI) * (1 - p * 0.65) * 0.55;
      const cr = (4.5 + (i % 3) * 2.2) * S;
      drawGlowDot(fx, fy, cr * 2.6, C_ICE, meltAlpha * 0.55);
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(timeSec * 0.45 * side + i);
      ctx.strokeStyle = rgba(C_ICE, meltAlpha);
      ctx.lineWidth = 0.9;
      for (let k = 0; k < 3; k++) {
        const ang = (k * PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * -cr, Math.sin(ang) * -cr);
        ctx.lineTo(Math.cos(ang) * cr, Math.sin(ang) * cr);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Rising warm micro-sparks
    for (let j = 0; j < 12; j++) {
      const p = (timeSec * 0.22 + j * 0.083) % 1;
      const px = w * (0.12 + ((j * 0.29) % 0.76)) + Math.sin(timeSec * 1.5 + j) * 12 * S;
      const py = h * (0.96 - p * 0.52);
      drawGlowDot(px, py, (4 + (j % 3) * 1.6) * S, C_CHAMP, Math.sin(p * PI) * 0.62);
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-whiplash-recoil') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const ph = ((timeSec % 4.6) + 4.6) % 4.6;
    const impactFade = ph < 1.8 ? Math.exp(-ph * 2.1) : 0;
    const alignStrength = clamp((ph - 0.5) / 1.4, 0.25, 1);

    // Subtle crimson impact micro-ripple dissipating from upper-mid spine
    const impX = w * 0.5;
    const impY = h * 0.38;
    if (impactFade > 0.02) {
      for (let r = 0; r < 3; r++) {
        const rp = clamp((ph - r * 0.14) / 1.5, 0, 1);
        if (rp > 0 && rp < 1) {
          ctx.beginPath();
          ctx.arc(impX, impY, (16 + rp * 120) * S, 0, TAU);
          ctx.strokeStyle = rgba(C_CORAL, (1 - rp) * 0.42 * impactFade);
          ctx.lineWidth = Math.max(1, (2.2 - rp * 1.4) * S);
          ctx.stroke();
        }
      }
    }

    // Calm vertical emerald-gold spinal alignment meridian line
    const lineGrad = ctx.createLinearGradient(0, h * 0.14, 0, h * 0.86);
    lineGrad.addColorStop(0, rgba(C_MINT, 0));
    lineGrad.addColorStop(0.2, rgba(C_MINT, 0.52 * alignStrength));
    lineGrad.addColorStop(0.55, rgba(C_CHAMP, 0.62 * alignStrength));
    lineGrad.addColorStop(0.85, rgba(C_EMERALD, 0.45 * alignStrength));
    lineGrad.addColorStop(1, rgba(C_EMERALD, 0));

    ctx.beginPath();
    ctx.moveTo(impX, h * 0.14);
    ctx.lineTo(impX, h * 0.86);
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = Math.max(1.2, 1.8 * S);
    ctx.stroke();

    // 7 cervical meridian alignment nodes stabilizing smoothly
    for (let i = 0; i < 7; i++) {
      const ny = lerp(h * 0.24, h * 0.72, i / 6);
      const jitter = Math.sin(timeSec * 14 + i * 1.4) * 9 * S * impactFade;
      const nx = impX + jitter;
      const nCol = mixRgb(C_CORAL, i % 2 === 0 ? C_MINT : C_CHAMP, 1 - impactFade);
      drawGlowDot(nx, ny, (9 + Math.sin(timeSec * 2.4 + i) * 2) * S, nCol, 0.42 * alignStrength);
      ctx.strokeStyle = rgba(nCol, 0.58 * alignStrength);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(nx - 9 * S, ny);
      ctx.lineTo(nx + 9 * S, ny);
      ctx.stroke();
    }

    // Stabilized ascending light dust
    for (let k = 0; k < 14; k++) {
      const p = (timeSec * 0.16 + k * 0.073) % 1;
      const dx = impX + Math.sin(k * 2.3) * (46 * S) + Math.sin(timeSec + k) * 6 * S;
      const dy = lerp(h * 0.86, h * 0.16, p);
      drawGlowDot(dx, dy, (3.2 + (k % 3) * 1.3) * S, k % 2 === 0 ? C_MINT : C_CHAMP, Math.sin(p * PI) * 0.55);
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-cranial-calm') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const calmMix = 0.5 + 0.5 * Math.sin(timeSec * 0.85);
    const jitterAmp = (1 - calmMix * 0.75) * 9 * S;

    // Upper frame subtle high-frequency coral tension wave attenuating softly
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const px = u * w;
      const env = Math.sin(u * PI);
      const py = h * 0.21 + Math.sin(u * 38 + timeSec * 11) * jitterAmp * env;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = rgba(C_CORAL, 0.32 * (1 - calmMix * 0.65));
    ctx.lineWidth = Math.max(1, 1.3 * S);
    ctx.stroke();

    // Dual serene sky-cyan & champagne-gold parasympathetic sine ribbons
    const ribbons = [
      { y: h * 0.34, col: C_CYAN, freq: 2.3, spd: 1.15, amp: 18 * S, ph: 0 },
      { y: h * 0.43, col: C_CHAMP, freq: 1.9, spd: 0.9, amp: 15 * S, ph: 1.4 }
    ];
    for (let r = 0; r < ribbons.length; r++) {
      const rb = ribbons[r];
      // Soft halo ribbon
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const px = u * w;
        const env = Math.sin(u * PI);
        const py = rb.y + Math.sin(u * TAU * rb.freq - timeSec * rb.spd + rb.ph) * rb.amp * env;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(rb.col, 0.16 + calmMix * 0.12);
      ctx.lineWidth = 7 * S;
      ctx.stroke();

      // Crisp inner harmonic core
      ctx.strokeStyle = rgba(rb.col, 0.48 + calmMix * 0.22);
      ctx.lineWidth = Math.max(1.1, 1.6 * S);
      ctx.stroke();

      // Luminous traveling phase pearls along ribbon
      for (let m = 0; m < 3; m++) {
        const u = (timeSec * 0.16 + m * 0.33 + r * 0.15) % 1;
        const px = u * w;
        const env = Math.sin(u * PI);
        const py = rb.y + Math.sin(u * TAU * rb.freq - timeSec * rb.spd + rb.ph) * rb.amp * env;
        drawGlowDot(px, py, 9 * S, rb.col, env * 0.72);
      }
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-chuna-synergy') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const padX = Math.max(16, 24 * S);
    const topY = h * 0.14;
    const botY = h * 0.84;

    // Precision architectural gold vertical alignment calibration ticks along left & right edges
    for (let side = 0; side < 2; side++) {
      const rx = side === 0 ? padX : w - padX;
      const dir = side === 0 ? 1 : -1;
      const lg = ctx.createLinearGradient(0, topY, 0, botY);
      lg.addColorStop(0, rgba(C_GOLD, 0));
      lg.addColorStop(0.2, rgba(C_CHAMP, 0.42));
      lg.addColorStop(0.8, rgba(C_CHAMP, 0.42));
      lg.addColorStop(1, rgba(C_GOLD, 0));
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx, topY);
      ctx.lineTo(rx, botY);
      ctx.stroke();

      for (let t = 0; t <= 16; t++) {
        const u = t / 16;
        const ty = lerp(topY, botY, u);
        const isMaj = t % 4 === 0;
        const len = (isMaj ? 10 : 5) * S;
        const fade = Math.sin(u * PI);
        ctx.strokeStyle = rgba(C_CHAMP, fade * (isMaj ? 0.56 : 0.28));
        ctx.beginPath();
        ctx.moveTo(rx, ty);
        ctx.lineTo(rx + dir * len, ty);
        ctx.stroke();
      }

      // Floating plumb-level indicator gliding into center symmetry
      const levelY = h * 0.48 + Math.sin(timeSec * 0.9) * 18 * S * (side === 0 ? 1 : -1) * 0.25;
      ctx.fillStyle = rgba(C_CHAMP, 0.75);
      ctx.beginPath();
      ctx.moveTo(rx + dir * 13 * S, levelY);
      ctx.lineTo(rx + dir * 6 * S, levelY - 4 * S);
      ctx.lineTo(rx + dir * 6 * S, levelY + 4 * S);
      ctx.closePath();
      ctx.fill();
    }

    // Luminous emerald herbal micro-droplets ascending gently along twin helices
    for (let i = 0; i < 16; i++) {
      const p = (timeSec * 0.14 + i * 0.0625) % 1;
      const helix = i % 2 === 0 ? 1 : -1;
      const dx = w * 0.5 + Math.sin(p * TAU * 1.4 + timeSec * 0.8 + i) * (w * 0.22) * helix;
      const dy = lerp(h * 0.90, h * 0.14, p);
      const fade = Math.sin(p * PI);
      const dr = (3.2 + (i % 3) * 1.5) * S;
      drawGlowDot(dx, dy, dr * 3.1, i % 3 === 0 ? C_CHAMP : C_MINT, fade * 0.55);
      ctx.fillStyle = rgba(C_IVORY, fade * 0.75);
      ctx.beginPath();
      ctx.arc(dx, dy, dr * 0.45, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-sono-precision') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const ox = w * 0.5;
    const oy = -8 * S;
    const radius = Math.max(w, h) * 0.84;
    const sweepAng = Math.sin(timeSec * 1.15) * 0.42;
    const halfCone = 0.22;

    // Sweeping translucent cyan-emerald B-Mode acoustic ultrasound sector beam
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.arc(ox, oy, radius, PI * 0.5 + sweepAng - halfCone, PI * 0.5 + sweepAng + halfCone);
    ctx.closePath();
    const sg = ctx.createRadialGradient(ox, oy, 16 * S, ox, oy, radius);
    sg.addColorStop(0, rgba(C_CYAN, 0.28));
    sg.addColorStop(0.55, rgba(C_EMERALD, 0.14));
    sg.addColorStop(1, rgba(C_EMERALD, 0));
    ctx.fillStyle = sg;
    ctx.fill();

    // Bright center acoustic scanline
    const scanA = PI * 0.5 + sweepAng;
    ctx.strokeStyle = rgba(C_MINT, 0.56);
    ctx.lineWidth = Math.max(1.2, 1.8 * S);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + Math.cos(scanA) * radius * 0.92, oy + Math.sin(scanA) * radius * 0.92);
    ctx.stroke();

    // Subtle concentric range depth arcs inside full fan
    for (let k = 1; k <= 4; k++) {
      const dr = radius * (k * 0.21);
      ctx.strokeStyle = rgba(C_CYAN, 0.16);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ox, oy, dr, PI * 0.5 - 0.58, PI * 0.5 + 0.58);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle millimeter depth ticks along right margin
    const rx = w - Math.max(16, 22 * S);
    const pulseIdx = Math.floor(((timeSec * 2.2) % 1) * 18);
    for (let t = 0; t <= 18; t++) {
      const ty = lerp(h * 0.14, h * 0.84, t / 18);
      const maj = t % 3 === 0;
      const active = Math.abs(t - pulseIdx) <= 1;
      ctx.strokeStyle = rgba(active ? C_MINT : C_CYAN, active ? 0.72 : (maj ? 0.42 : 0.20));
      ctx.lineWidth = maj ? 1.3 : 0.9;
      ctx.beginPath();
      ctx.moveTo(rx, ty);
      ctx.lineTo(rx - (maj ? 11 : 5) * S, ty);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-knee-articulation') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const kx = w * 0.5;
    const ky = h * 0.66;
    const flex = Math.sin(timeSec * 1.25) * 0.16;
    const rOuter = 96 * S;
    const rInner = 64 * S;

    // Dual concentric champagne-gold articular cushion arcs flexing gently
    ctx.save();
    ctx.translate(kx, ky);
    ctx.rotate(flex * 0.55);
    ctx.strokeStyle = rgba(C_CHAMP, 0.52);
    ctx.lineWidth = Math.max(1.8, 2.4 * S);
    ctx.beginPath();
    ctx.arc(0, 0, rOuter, PI * 1.15, PI * 1.85);
    ctx.stroke();
    ctx.strokeStyle = rgba(C_CHAMP, 0.18);
    ctx.lineWidth = 9 * S;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(kx, ky + 6 * S);
    ctx.rotate(-flex * 0.45);
    ctx.strokeStyle = rgba(C_GOLD, 0.48);
    ctx.lineWidth = Math.max(1.5, 2.0 * S);
    ctx.beginPath();
    ctx.arc(0, 0, rInner, PI * 1.18, PI * 1.82);
    ctx.stroke();
    ctx.restore();

    // Glowing emerald synovial cushion shimmer ribbon between arcs
    const synR = (rOuter + rInner) * 0.5;
    ctx.strokeStyle = rgba(C_MINT, 0.34 + 0.14 * Math.sin(timeSec * 2.1));
    ctx.lineWidth = 5 * S;
    ctx.beginPath();
    ctx.arc(kx, ky + 2 * S, synR, PI * 1.22, PI * 1.78);
    ctx.stroke();

    // Floating emerald synovial shimmer motes gliding along joint arc
    for (let i = 0; i < 14; i++) {
      const u = (timeSec * 0.18 + i / 14) % 1;
      const ang = lerp(PI * 1.16, PI * 1.84, u);
      const rad = synR + Math.sin(timeSec * 2 + i * 1.7) * 12 * S;
      const mx = kx + Math.cos(ang) * rad;
      const my = ky + Math.sin(ang) * rad;
      drawGlowDot(mx, my, (4 + (i % 3) * 1.8) * S, i % 3 === 0 ? C_CHAMP : C_MINT, Math.sin(u * PI) * 0.68);
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-gastric-soothe') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Faint rising amber acid embers near bottom extinguishing as they climb
    for (let e = 0; e < 12; e++) {
      const p = (timeSec * (0.24 + (e % 3) * 0.05) + e * 0.087) % 1;
      const ex = w * (0.16 + ((e * 0.27) % 0.68)) + Math.sin(timeSec * 2.4 + e) * 10 * S;
      const ey = h * (0.94 - p * 0.38);
      const ext = Math.max(0, 1 - p * 1.35) * Math.sin(p * PI);
      drawGlowDot(ex, ey, (5.5 - p * 3.5) * S, e % 2 === 0 ? C_AMBER : C_CORAL, ext * 0.65);
    }

    // Soft cooling emerald-mint mist descending gracefully from top
    for (let l = 0; l < 3; l++) {
      const dropY = h * (0.34 + l * 0.16 + 0.05 * Math.sin(timeSec * 0.9 + l));
      const mg = ctx.createLinearGradient(0, 0, 0, dropY + 50 * S);
      mg.addColorStop(0, rgba(C_MINT, 0.18 - l * 0.03));
      mg.addColorStop(0.55, rgba(C_EMERALD, 0.12));
      mg.addColorStop(1, rgba(C_EMERALD, 0));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      for (let i = 12; i >= 0; i--) {
        const px = (w * i) / 12;
        const py = dropY + Math.sin(timeSec * (0.8 + l * 0.2) + i * 0.6 + l * 2) * 18 * S;
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = mg;
      ctx.fill();
    }

    // Descending serene mint dew motes
    for (let d = 0; d < 14; d++) {
      const p = (timeSec * 0.15 + d * 0.071) % 1;
      const dx = w * (0.08 + ((d * 0.31) % 0.84)) + Math.cos(timeSec * 0.9 + d) * 14 * S;
      const dy = h * (0.04 + p * 0.72);
      drawGlowDot(dx, dy, (4.5 + (d % 3) * 1.8) * S, C_MINT, Math.sin(p * PI) * 0.56);
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-airway-breeze') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const C_AQUA = [45, 212, 191];

    // 7 silky aerodynamic Bezier laminar airflow streamlines gliding left-to-right
    for (let s = 0; s < 7; s++) {
      const uLine = s / 6;
      const yBase = lerp(h * 0.20, h * 0.78, uLine);
      const lift = Math.sin(timeSec * 0.85 + s * 0.7) * 16 * S;
      const x0 = -w * 0.05;
      const x1 = w * 0.32;
      const x2 = w * 0.68;
      const x3 = w * 1.05;
      const y1 = yBase - 22 * S + lift;
      const y2 = yBase + 22 * S - lift * 0.7;

      // Subtle continuous silk trail
      ctx.beginPath();
      ctx.moveTo(x0, yBase);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, yBase - 6 * S);
      ctx.strokeStyle = rgba(s % 2 === 0 ? C_AQUA : C_CYAN, 0.14);
      ctx.lineWidth = Math.max(1, 1.3 * S);
      ctx.stroke();

      // Gliding luminous laminar pulse segment
      const head = (timeSec * (0.34 + (s % 3) * 0.05) + s * 0.17) % 1.25;
      const tail = Math.max(0, head - 0.32);
      const hClamped = Math.min(1, head);
      if (hClamped > tail + 0.02) {
        ctx.beginPath();
        for (let k = 0; k <= 14; k++) {
          const tt = lerp(tail, hClamped, k / 14);
          const pt = drawCubicPoint(x0, yBase, x1, y1, x2, y2, x3, yBase - 6 * S, tt);
          if (k === 0) ctx.moveTo(pt[0], pt[1]);
          else ctx.lineTo(pt[0], pt[1]);
        }
        const pStart = drawCubicPoint(x0, yBase, x1, y1, x2, y2, x3, yBase - 6 * S, tail);
        const pEnd = drawCubicPoint(x0, yBase, x1, y1, x2, y2, x3, yBase - 6 * S, hClamped);
        const lg = ctx.createLinearGradient(pStart[0], pStart[1], pEnd[0], pEnd[1]);
        lg.addColorStop(0, rgba(C_AQUA, 0));
        lg.addColorStop(0.7, rgba(C_CYAN, 0.55));
        lg.addColorStop(1, rgba(C_ICE, 0.78));
        ctx.strokeStyle = lg;
        ctx.lineWidth = Math.max(1.5, 2.2 * S);
        ctx.stroke();
        drawGlowDot(pEnd[0], pEnd[1], 7 * S, C_ICE, 0.55 * Math.sin(hClamped * PI));
      }
    }

    // Crisp oxygen diamond sparkles
    for (let k = 0; k < 10; k++) {
      const p = (timeSec * 0.28 + k * 0.103) % 1;
      const ox = lerp(w * 0.04, w * 0.96, p);
      const oy = h * (0.22 + ((k * 0.23) % 0.54)) + Math.sin(timeSec * 2 + k) * 10 * S;
      drawDiamond(ox, oy, (4 + (k % 3) * 1.5) * S, C_ICE, Math.sin(p * PI) * 0.68);
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-symmetry-axis') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const ph = 0.5 + 0.5 * Math.cos(timeSec * 1.05);
    const lockFactor = smoothstep(ph); // 1 = crisp centered symmetry lock
    const tiltRad = (1 - lockFactor) * 0.042 * Math.sin(timeSec * 0.9);
    const midX = w * 0.5;

    // Ultra-refined vertical golden facial midline
    const vg = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.92);
    vg.addColorStop(0, rgba(C_GOLD, 0));
    vg.addColorStop(0.18, rgba(C_CHAMP, 0.55 + lockFactor * 0.25));
    vg.addColorStop(0.82, rgba(C_CHAMP, 0.55 + lockFactor * 0.25));
    vg.addColorStop(1, rgba(C_GOLD, 0));
    ctx.strokeStyle = vg;
    ctx.lineWidth = Math.max(1, 1.35 * S);
    ctx.beginPath();
    ctx.moveTo(midX, h * 0.08);
    ctx.lineTo(midX, h * 0.92);
    ctx.stroke();

    // Subtle horizontal eye & jaw calibration laser lines breathing into symmetry lock
    const levels = [h * 0.36, h * 0.65];
    for (let i = 0; i < levels.length; i++) {
      const ly = levels[i];
      const halfSpan = w * (i === 0 ? 0.34 : 0.26);
      ctx.save();
      ctx.translate(midX, ly);
      ctx.rotate(tiltRad * (i === 0 ? 1 : -1.2));
      const hg = ctx.createLinearGradient(-halfSpan, 0, halfSpan, 0);
      hg.addColorStop(0, rgba(C_CHAMP, 0));
      hg.addColorStop(0.25, rgba(C_CHAMP, 0.48 + lockFactor * 0.22));
      hg.addColorStop(0.5, rgba(C_IVORY, 0.68));
      hg.addColorStop(0.75, rgba(C_CHAMP, 0.48 + lockFactor * 0.22));
      hg.addColorStop(1, rgba(C_CHAMP, 0));
      ctx.strokeStyle = hg;
      ctx.lineWidth = Math.max(1, 1.2 * S);
      ctx.beginPath();
      ctx.moveTo(-halfSpan, 0);
      ctx.lineTo(halfSpan, 0);
      ctx.stroke();

      // Symmetrical calibration endpoint ticks
      for (let side = -1; side <= 1; side += 2) {
        ctx.strokeStyle = rgba(C_CHAMP, 0.55);
        ctx.beginPath();
        ctx.moveTo(side * halfSpan * 0.72, -5 * S);
        ctx.lineTo(side * halfSpan * 0.72, 5 * S);
        ctx.stroke();
      }
      ctx.restore();

      // Center intersection diamond reticle
      drawDiamond(midX, ly, (5 + lockFactor * 3) * S, C_CHAMP, 0.52 + lockFactor * 0.38);
    }

    // Golden lock bloom pulse
    if (lockFactor > 0.72) {
      const lp = (lockFactor - 0.72) / 0.28;
      ctx.strokeStyle = rgba(C_CHAMP, (1 - lp) * 0.45);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(midX, h * 0.50, (18 + lp * 64) * S, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  if (type === 'fx-hifu-collagen') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Bilateral V-line jawline contour arcs + ascending champagne-gold lifting chevrons
    for (let side = -1; side <= 1; side += 2) {
      const x0 = w * 0.5 + side * w * 0.04;
      const y0 = h * 0.80;
      const cx1 = w * 0.5 + side * w * 0.24;
      const cy1 = h * 0.72;
      const x1 = w * 0.5 + side * w * 0.34;
      const y1 = h * 0.34;

      const cg = ctx.createLinearGradient(x0, y0, x1, y1);
      cg.addColorStop(0, rgba(C_GOLD, 0.08));
      cg.addColorStop(0.5, rgba(C_CHAMP, 0.42));
      cg.addColorStop(1, rgba(C_CHAMP, 0.06));
      ctx.strokeStyle = cg;
      ctx.lineWidth = Math.max(1.2, 1.8 * S);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();

      // Ascending lifting contour chevrons along V-line
      for (let c = 0; c < 4; c++) {
        const u = (timeSec * 0.28 + c * 0.25) % 1;
        const pt = drawQuadPoint(x0, y0, cx1, cy1, x1, y1, u);
        const pt2 = drawQuadPoint(x0, y0, cx1, cy1, x1, y1, Math.min(1, u + 0.04));
        const ang = Math.atan2(pt2[1] - pt[1], pt2[0] - pt[0]);
        const fade = Math.sin(u * PI);
        ctx.save();
        ctx.translate(pt[0], pt[1]);
        ctx.rotate(ang);
        ctx.strokeStyle = rgba(C_CHAMP, fade * 0.78);
        ctx.lineWidth = Math.max(1.3, 1.8 * S);
        ctx.beginPath();
        ctx.moveTo(-6 * S, -6 * S);
        ctx.lineTo(3 * S, 0);
        ctx.lineTo(-6 * S, 6 * S);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Sparkling micro-diamond neocollagenesis shimmer rising gracefully along V-line
    for (let d = 0; d < 16; d++) {
      const p = (timeSec * 0.20 + d * 0.0625) % 1;
      const side = d % 2 === 0 ? -1 : 1;
      const x0 = w * 0.5 + side * w * 0.05;
      const y0 = h * 0.80;
      const cx1 = w * 0.5 + side * w * 0.25;
      const cy1 = h * 0.70;
      const x1 = w * 0.5 + side * w * 0.35;
      const y1 = h * 0.30;
      const pt = drawQuadPoint(x0, y0, cx1, cy1, x1, y1, p);
      const jitterX = Math.sin(d * 3.1 + timeSec * 1.4) * 14 * S;
      const twk = 0.5 + 0.5 * Math.sin(timeSec * 5.2 + d * 1.9);
      const fade = Math.sin(p * PI);
      drawDiamond(pt[0] + jitterX, pt[1], (3.5 + twk * 3.5) * S, d % 3 === 0 ? C_IVORY : C_CHAMP, fade * 0.82);
    }
    ctx.restore();
    return true;
  }

  // ============================================================================
  // PART B: 11 BESPOKE INTERACTIVE CLINICAL MECHANISM MOTIONS (mech-*)
  // ============================================================================

  if (type === 'mech-infertility-womb') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CYAN, C_ROSE);
    ctx.save();

    const ux = cx;
    const uy = cy + 6 * A;
    const colWall = mixRgb([100, 155, 200], C_ROSE, b);
    const colGlow = mixRgb(C_CYAN, C_CHAMP, b);

    // Radiant central warmth halo (grows from icy cold to lush warm golden sanctuary)
    drawGlowDot(ux, uy - 8 * A, (68 + b * 48) * A, colGlow, 0.14 + b * 0.24);

    // Bilateral Fallopian Tubes + Ovarian Halos
    for (let side = -1; side <= 1; side += 2) {
      ctx.beginPath();
      ctx.moveTo(ux + side * 42 * A, uy - 54 * A);
      ctx.bezierCurveTo(
        ux + side * 84 * A, uy - 76 * A,
        ux + side * 126 * A, uy - 64 * A,
        ux + side * 138 * A, uy - 24 * A
      );
      ctx.strokeStyle = rgba(colWall, 0.42 + b * 0.28);
      ctx.lineWidth = Math.max(2.5, 4.5 * A);
      ctx.lineCap = 'round';
      ctx.stroke();

      // Ovary luminous orb
      const ovX = ux + side * 124 * A;
      const ovY = uy - 12 * A;
      drawGlowDot(ovX, ovY, (22 + b * 8) * A, mixRgb(C_CYAN, C_CHAMP, b), 0.28 + b * 0.24);
      ctx.strokeStyle = rgba(colWall, 0.55);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(ovX, ovY, 15 * A, 10 * A, side * 0.3, 0, TAU);
      ctx.stroke();
    }

    // Stylized Pear-Shaped Uterus Exterior Silhouette
    ctx.beginPath();
    ctx.moveTo(ux, uy - 78 * A);
    ctx.bezierCurveTo(ux + 62 * A, uy - 78 * A, ux + 74 * A, uy - 18 * A, ux + 32 * A, uy + 42 * A);
    ctx.lineTo(ux + 18 * A, uy + 86 * A);
    ctx.lineTo(ux - 18 * A, uy + 86 * A);
    ctx.lineTo(ux - 32 * A, uy + 42 * A);
    ctx.bezierCurveTo(ux - 74 * A, uy - 18 * A, ux - 62 * A, uy - 78 * A, ux, uy - 78 * A);
    ctx.closePath();
    const uGrad = ctx.createRadialGradient(ux, uy - 16 * A, 8 * A, ux, uy, 92 * A);
    uGrad.addColorStop(0, rgba(mixRgb([38, 66, 98], [138, 48, 72], b), 0.58));
    uGrad.addColorStop(1, rgba(mixRgb([22, 36, 56], [76, 26, 40], b), 0.72));
    ctx.fillStyle = uGrad;
    ctx.fill();
    ctx.strokeStyle = rgba(colWall, 0.78);
    ctx.lineWidth = Math.max(1.6, 2.2 * A);
    ctx.stroke();

    // Inner Endometrium — thickens smoothly from dull thin (5.2mm) to triple-line golden sanctuary (10.4mm)
    const endoScale = lerp(0.54, 0.88, b);
    const endoLayers = b > 0.25 ? 3 : 1;
    for (let L = 0; L < endoLayers; L++) {
      const sc = endoScale - L * 0.13 * b;
      const lCol = L === 0 ? mixRgb(C_SLATE, C_CHAMP, b) : (L === 1 ? C_ROSE : C_IVORY);
      const lAlpha = L === 0 ? (0.45 + b * 0.45) : (b * 0.72);
      ctx.beginPath();
      ctx.moveTo(ux, uy - 54 * A * sc);
      ctx.bezierCurveTo(
        ux + 46 * A * sc, uy - 52 * A * sc,
        ux + 42 * A * sc, uy - 2 * A * sc,
        ux + 10 * A * sc, uy + 46 * A * sc
      );
      ctx.lineTo(ux - 10 * A * sc, uy + 46 * A * sc);
      ctx.bezierCurveTo(
        ux - 42 * A * sc, uy - 2 * A * sc,
        ux - 46 * A * sc, uy - 52 * A * sc,
        ux, uy - 54 * A * sc
      );
      ctx.closePath();
      if (L === 0) {
        ctx.fillStyle = rgba(mixRgb([45, 75, 110], [212, 140, 120], b), 0.22 + b * 0.30);
        ctx.fill();
      }
      ctx.strokeStyle = rgba(lCol, lAlpha);
      ctx.lineWidth = Math.max(1.2, (1.8 + b * 1.4 - L * 0.35) * A);
      ctx.stroke();
    }

    // Bilateral Uterine Spiral Arteries & Streaming Blood Cells
    const artCol = mixRgb(C_CYAN, [244, 114, 134], b);
    const artWidth = lerp(1.6, 3.6, b) * A;
    const flowSpd = lerp(0.18, 0.62, b);
    for (let side = -1; side <= 1; side += 2) {
      const x0 = ux + side * 66 * A, y0 = uy + 82 * A;
      const x1 = ux + side * 90 * A, y1 = uy + 24 * A;
      const x2 = ux + side * 86 * A, y2 = uy - 34 * A;
      const x3 = ux + side * 46 * A, y3 = uy - 62 * A;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.strokeStyle = rgba(artCol, 0.45 + b * 0.42);
      ctx.lineWidth = artWidth;
      ctx.stroke();

      // Inward spiral capillary branches feeding endometrium
      for (let br = 0; br < 3; br++) {
        const uBr = 0.28 + br * 0.24;
        const pStart = drawCubicPoint(x0, y0, x1, y1, x2, y2, x3, y3, uBr);
        const pEndX = ux + side * (24 + br * 4) * A;
        const pEndY = pStart[1] - 4 * A;
        ctx.beginPath();
        ctx.moveTo(pStart[0], pStart[1]);
        ctx.quadraticCurveTo(
          lerp(pStart[0], pEndX, 0.5), pStart[1] - 8 * A,
          pEndX, pEndY
        );
        ctx.strokeStyle = rgba(mixRgb(C_CYAN, C_CHAMP, b), 0.28 + b * 0.55);
        ctx.lineWidth = Math.max(1, lerp(0.9, 2.0, b) * A);
        ctx.stroke();
      }

      // Pulsing blood flow particles along uterine artery
      for (let pIdx = 0; pIdx < 6; pIdx++) {
        const u = (timeSec * flowSpd + pIdx / 6) % 1;
        const pt = drawCubicPoint(x0, y0, x1, y1, x2, y2, x3, y3, u);
        const pCol = mixRgb(C_ICE, pIdx % 2 === 0 ? C_CHAMP : [251, 113, 133], b);
        drawGlowDot(pt[0], pt[1], lerp(4.5, 8.5, b) * A, pCol, 0.55 + b * 0.4);
      }
    }

    // Central Radiant Implantation Sanctuary Aura (AFTER)
    const impPulse = 0.85 + 0.15 * Math.sin(timeSec * 3.0);
    if (b > 0.12) {
      drawGlowDot(ux, uy - 12 * A, 28 * A * b * impPulse, C_CHAMP, b * 0.65);
      ctx.strokeStyle = rgba(C_CHAMP, b * 0.85);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(ux, uy - 12 * A, (8 + b * 5) * A * impPulse, 0, TAU);
      ctx.stroke();
      drawDiamond(ux, uy - 12 * A, 7.5 * A * b, C_IVORY, b * 0.92);
    }

    // Minimalist side labels (qualitative clinical mechanism telemetry)
    drawTag(b < 0.5 ? '혈류 위축 · 얇은 내막' : '착상 친화적 내막 환경', ux, uy + 98 * A, mixRgb(C_CYAN, C_CHAMP, b), 'center', true);
    if (w >= 430) {
      drawTag(b < 0.5 ? '하복부 냉증' : '하복부 온기 순환', ux + 148 * A, uy + 38 * A, mixRgb(C_ICE, C_ROSE, b), 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_CYAN, C_CHAMP, b < 0.5 ? '내막 혈류 저하' : '자궁 온기 · 내막 순환');
    return true;
  }

  if (type === 'mech-cold-thaw') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CYAN, C_AMBER);
    ctx.save();

    const hx = cx - (w >= 400 ? 34 * A : 20 * A);
    const hy = cy + 28 * A;

    // 5 anatomical finger vectors (from palm origin outward)
    const fingers = [
      { bx: -38, by: 22, tx: -92, ty: -14, name: '엄지' },
      { bx: -24, by: -26, tx: -46, ty: -106, name: '검지' },
      { bx: -2, by: -32, tx: -4, ty: -118, name: '중지' },
      { bx: 20, by: -26, tx: 36, ty: -104, name: '약지' },
      { bx: 38, by: -12, tx: 66, ty: -72, name: '소지' }
    ];

    const skinFill = mixRgb([28, 56, 84], [116, 62, 34], b);
    const skinEdge = mixRgb(C_CYAN, C_CHAMP, b);

    // Stylized minimalist hand silhouette (wrist + palm + 5 rounded digits)
    ctx.save();
    ctx.strokeStyle = rgba(skinEdge, 0.56);
    ctx.fillStyle = rgba(skinFill, 0.44);
    ctx.lineWidth = Math.max(1.4, 1.8 * A);

    // Wrist & Palm base
    ctx.beginPath();
    ctx.moveTo(hx - 28 * A, hy + 72 * A);
    ctx.lineTo(hx - 32 * A, hy + 24 * A);
    ctx.quadraticCurveTo(hx - 46 * A, hy - 8 * A, hx - 34 * A, hy - 28 * A);
    ctx.quadraticCurveTo(hx, hy - 44 * A, hx + 40 * A, hy - 18 * A);
    ctx.quadraticCurveTo(hx + 46 * A, hy + 18 * A, hx + 28 * A, hy + 34 * A);
    ctx.lineTo(hx + 26 * A, hy + 72 * A);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 5 Finger capsules
    for (let f = 0; f < fingers.length; f++) {
      const fg = fingers[f];
      ctx.beginPath();
      ctx.moveTo(hx + fg.bx * A, hy + fg.by * A);
      ctx.lineTo(hx + fg.tx * A, hy + fg.ty * A);
      ctx.strokeStyle = rgba(skinFill, 0.62);
      ctx.lineWidth = (f === 0 ? 18 : 15) * A;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = rgba(skinEdge, 0.52);
      ctx.lineWidth = Math.max(1.2, 1.6 * A);
      ctx.stroke();
    }
    ctx.restore();

    // Vascular Capillary Tree (wrist arteries -> palmar arch -> 5 digital branches)
    const vCol = mixRgb(C_CYAN, [251, 146, 60], b);
    const vesselW = lerp(1.5, 3.4, b) * A;
    const reach = lerp(0.38, 1.0, b);

    // Radial & Ulnar wrist trunks + palmar arch
    ctx.beginPath();
    ctx.moveTo(hx - 14 * A, hy + 74 * A);
    ctx.quadraticCurveTo(hx - 20 * A, hy + 20 * A, hx - 16 * A, hy - 6 * A);
    ctx.quadraticCurveTo(hx + 2 * A, hy - 18 * A, hx + 20 * A, hy - 2 * A);
    ctx.quadraticCurveTo(hx + 18 * A, hy + 28 * A, hx + 12 * A, hy + 74 * A);
    ctx.strokeStyle = rgba(vCol, 0.65 + b * 0.30);
    ctx.lineWidth = vesselW;
    ctx.stroke();

    // 5 Digital Arterial Branches & Flowing Thermal Blood Cells
    for (let f = 0; f < fingers.length; f++) {
      const fg = fingers[f];
      const sx = hx + fg.bx * A * 0.72;
      const sy = hy + fg.by * A * 0.72;
      const ex = lerp(sx, hx + fg.tx * A, reach);
      const ey = lerp(sy, hy + fg.ty * A, reach);

      // Faded constricted full path ghost
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(hx + fg.tx * A, hy + fg.ty * A);
      ctx.strokeStyle = rgba(C_CYAN, (1 - b) * 0.25);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Active perfused arterial vessel
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = rgba(mixRgb(C_CYAN, C_CHAMP, b), 0.55 + b * 0.42);
      ctx.lineWidth = lerp(1.2, 2.7, b) * A;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Flowing blood cells traveling from wrist -> palm -> fingertip
      const spd = lerp(0.16, 0.68, b);
      for (let p = 0; p < 3; p++) {
        const u = (timeSec * spd + p * 0.33 + f * 0.13) % 1;
        const px = lerp(sx, ex, u);
        const py = lerp(sy, ey, u);
        const pCol = mixRgb(C_ICE, p % 2 === 0 ? C_CHAMP : C_AMBER, b);
        drawGlowDot(px, py, lerp(4, 7.5, b) * A, pCol, 0.58 + b * 0.38);
      }

      // Fingertip Thermal Bloom (frost shimmer in BEFORE -> warm golden sun in AFTER)
      const tipX = hx + fg.tx * A;
      const tipY = hy + fg.ty * A;
      if (b < 0.65) {
        const frAlpha = (1 - b / 0.65) * (0.55 + 0.25 * Math.sin(timeSec * 3.5 + f));
        drawGlowDot(tipX, tipY, 15 * A, C_ICE, frAlpha * 0.5);
        ctx.strokeStyle = rgba(C_ICE, frAlpha * 0.8);
        ctx.lineWidth = 1;
        for (let k = 0; k < 3; k++) {
          const ang = (k * PI) / 3 + timeSec * 0.4;
          ctx.beginPath();
          ctx.moveTo(tipX - Math.cos(ang) * 5 * A, tipY - Math.sin(ang) * 5 * A);
          ctx.lineTo(tipX + Math.cos(ang) * 5 * A, tipY + Math.sin(ang) * 5 * A);
          ctx.stroke();
        }
      }
      if (b > 0.25) {
        const wAlpha = smoothstep((b - 0.25) / 0.75);
        drawGlowDot(tipX, tipY, (16 + Math.sin(timeSec * 3 + f) * 3) * A, C_AMBER, wAlpha * 0.68);
        drawGlowDot(tipX, tipY, 8 * A, C_CHAMP, wAlpha * 0.85);
      }
    }

    // Right-Side Sleek Dual Thermal Gauge
    const gx = hx + (w >= 400 ? 154 * A : 114 * A);
    const gyTop = cy - 82 * A;
    const gH = 152 * A;
    const gW = Math.max(10, 12 * A);

    rRect(gx - gW * 0.5, gyTop, gW, gH, 999);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_CYAN, C_CHAMP, b), 0.45);
    ctx.lineWidth = 1;
    ctx.stroke();

    const fillH = gH * lerp(0.24, 0.88, b);
    const tg = ctx.createLinearGradient(0, gyTop + gH, 0, gyTop);
    tg.addColorStop(0, rgba(C_CYAN, 0.92));
    tg.addColorStop(0.5, rgba(C_AMBER, 0.95));
    tg.addColorStop(1, rgba(C_CHAMP, 0.98));
    rRect(gx - gW * 0.5 + 2, gyTop + gH - fillH + 2, gW - 4, Math.max(6, fillH - 4), 999);
    ctx.fillStyle = tg;
    ctx.fill();

    // Live thermal state readout next to gauge
    const thermalState = b < 0.5 ? '저체열' : '온기 순환';
    ctx.font = fontPx(clamp(11.2 * A, 9.5, 12.2), '800');
    ctx.fillStyle = rgba(mixRgb(C_ICE, C_CHAMP, b), 0.98);
    ctx.textAlign = 'center';
    ctx.fillText(thermalState, gx, gyTop - 10 * A);
    ctx.font = fontPx(clamp(9 * A, 8.2, 10), '600');
    ctx.fillStyle = rgba(C_SLATE, 0.85);
    ctx.fillText('말초 체열', gx, gyTop + gH + 14 * A);

    ctx.restore();
    drawMechHud(b, C_CYAN, C_AMBER, b < 0.5 ? '말초 혈류 수축' : '심부·말초 온기 순환');
    return true;
  }

  if (type === 'mech-whiplash-decompress') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_MINT);
    ctx.save();

    const sx = cx - 8 * A;
    const topY = cy - 92 * A;
    const botY = cy + 88 * A;

    // Reference Ideal Lordotic C-Curve Guide Arc (glows clearly in AFTER)
    ctx.beginPath();
    ctx.moveTo(sx - 4 * A, topY - 6 * A);
    ctx.quadraticCurveTo(sx - 36 * A, cy - 4 * A, sx + 4 * A, botY + 8 * A);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = rgba(C_CHAMP, 0.20 + b * 0.55);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    // Posterior Neck Muscular Fascia Wave (right side of cervical spine)
    ctx.beginPath();
    for (let i = 0; i <= 26; i++) {
      const u = i / 26;
      const fy = lerp(topY - 8 * A, botY + 8 * A, u);
      const lordCurve = -Math.sin(u * PI) * 20 * A * b;
      const tenseVib = (1 - b) * Math.sin(u * 24 + timeSec * 14) * 5.5 * A;
      const relaxWave = b * Math.sin(u * 7 - timeSec * 2.2) * 2.5 * A;
      const fx = sx + 54 * A + lordCurve + tenseVib + relaxWave;
      if (i === 0) ctx.moveTo(fx, fy);
      else ctx.lineTo(fx, fy);
    }
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.72);
    ctx.lineWidth = Math.max(2, 3.2 * A);
    ctx.stroke();

    // Compute C1–C7 Cervical Vertebral Positions
    const verts = [];
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      // BEFORE: straightened / reverse whiplash kink around C3-C5
      const kinkX = (i >= 2 && i <= 4) ? (18 + (i === 3 ? 10 : 0)) * A : (i === 0 ? -12 * A : 4 * A);
      // AFTER: healthy anterior-convex lordotic C-curve
      const idealX = -Math.sin(u * PI) * 26 * A;
      const vx = sx + lerp(kinkX, idealX, b);
      // Disc compression expands vertically in AFTER
      const spacing = lerp(0.84, 1.0, b);
      const vy = cy + (u - 0.5) * (botY - topY) * spacing;
      const rot = lerp((i === 3 ? 0.24 : (i === 2 ? -0.16 : 0.06)), (u - 0.5) * -0.34, b);
      verts.push({ x: vx, y: vy, rot: rot, idx: i });
    }

    // Dark Crimson 어혈 (Micro-Stasis) Clouds Dissolving into Clear Golden Circulation
    for (let c = 0; c < 12; c++) {
      const baseV = verts[1 + (c % 5)];
      const driftAngle = c * 1.37 + timeSec * (0.4 + b * 0.9);
      const spread = lerp(16, 62, b) * A;
      const px = baseV.x + 18 * A + Math.cos(driftAngle) * spread * (0.45 + (c % 3) * 0.25);
      const py = baseV.y + Math.sin(driftAngle) * spread * 0.35 - b * 24 * A;
      if (b < 0.75) {
        const stasisA = (1 - b / 0.75) * (0.34 + 0.14 * Math.sin(timeSec * 3.8 + c));
        drawGlowDot(px, py, (16 + (c % 3) * 5) * A, C_CRIMSON, stasisA);
      }
      if (b > 0.2) {
        const clearA = smoothstep((b - 0.2) / 0.8) * 0.65;
        drawGlowDot(px, py, 5.5 * A, c % 2 === 0 ? C_CHAMP : C_MINT, clearA);
      }
    }

    // Intervertebral Discs between C1–C7
    for (let i = 0; i < 6; i++) {
      const v1 = verts[i], v2 = verts[i + 1];
      const mx = (v1.x + v2.x) * 0.5;
      const my = (v1.y + v2.y) * 0.5;
      const discH = lerp(3.4, 7.6, b) * A;
      const discCol = mixRgb(i >= 1 && i <= 4 ? C_CORAL : C_AMBER, C_MINT, b);
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate((v1.rot + v2.rot) * 0.5);
      rRect(-17 * A, -discH * 0.5, 34 * A, discH, 999);
      ctx.fillStyle = rgba(discCol, 0.78);
      ctx.fill();
      drawGlowDot(0, 0, (12 + b * 8) * A, discCol, 0.25 + b * 0.28);
      ctx.restore();
    }

    // 7 Sculpted Cervical Vertebrae (Body + Posterior Spinous Process)
    for (let i = 0; i < 7; i++) {
      const v = verts[i];
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.rot);

      // Posterior spinous arch
      ctx.beginPath();
      ctx.moveTo(15 * A, -5 * A);
      ctx.lineTo(36 * A, 1 * A);
      ctx.lineTo(32 * A, 8 * A);
      ctx.lineTo(15 * A, 5 * A);
      ctx.closePath();
      ctx.fillStyle = rgba(mixRgb([180, 150, 145], C_IVORY, b), 0.65);
      ctx.fill();

      // Vertebral body
      rRect(-19 * A, -8.5 * A, 35 * A, 17 * A, 4.5 * A);
      ctx.fillStyle = rgba(mixRgb([145, 118, 118], C_IVORY, b), 0.88);
      ctx.fill();
      ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_CHAMP, b), 0.72);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = 'rgba(20, 16, 14, 0.85)';
      ctx.font = fontPx(clamp(8.5 * A, 7.8, 9.5), '800');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C' + (i + 1), -2 * A, 0.5);
      ctx.restore();
    }

    // Clean clinical labels
    if (w >= 400) {
      drawTag(b < 0.5 ? '미세 어혈 정체' : '어혈 해소 · 순환', sx + 108 * A, cy - 12 * A, mixRgb(C_CORAL, C_CHAMP, b), 'center', true);
      drawTag(b < 0.5 ? '디스크 압박' : '추간판 감압', sx - 96 * A, cy + 8 * A, mixRgb(C_CORAL, C_MINT, b), 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_CORAL, C_MINT, b < 0.5 ? '편타성 경추 긴장' : 'C자 만곡 감압 정렬');
    return true;
  }

  if (type === 'mech-vestibular-balance') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_CYAN);
    ctx.save();

    const gx = cx;
    const gy = cy - 30 * A;
    const gRad = 54 * A;
    const tiltDeg = (1 - b) * (Math.sin(timeSec * 2.5) * 13 + Math.cos(timeSec * 4.1) * 3.5);
    const tiltRad = (tiltDeg * PI) / 180;
    const gCol = mixRgb(C_CORAL, C_MINT, b);

    // Lower Zone: Twin Suboccipital Vertebral Arteries rising into Cranial Aura
    const artW = lerp(2.0, 5.0, b) * A;
    const artCol = mixRgb(C_CORAL, C_CYAN, b);
    for (let side = -1; side <= 1; side += 2) {
      const pinch = (1 - b) * 18 * A;
      const x0 = gx + side * 44 * A, y0 = cy + 106 * A;
      const x1 = gx + side * (56 * A - pinch), y1 = cy + 68 * A;
      const x2 = gx + side * (20 * A + pinch * 0.4), y2 = cy + 36 * A;
      const x3 = gx + side * 12 * A, y3 = gy + gRad * 0.72;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.strokeStyle = rgba(artCol, 0.35 + b * 0.52);
      ctx.lineWidth = artW + 4 * A;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_CHAMP, b), 0.78);
      ctx.lineWidth = artW * 0.55;
      ctx.stroke();

      // Jittery compression pressure sparks in BEFORE
      if (b < 0.7) {
        const spA = (1 - b / 0.7) * (0.55 + 0.4 * Math.sin(timeSec * 9 + side));
        drawGlowDot(x1, y1 - 8 * A, 16 * A, C_CORAL, spA * 0.65);
      }

      // Smooth arterial blood pearls pulsing up into cranial aura
      const spd = lerp(0.18, 0.72, b);
      for (let p = 0; p < 5; p++) {
        const u = (timeSec * spd + p * 0.2) % 1;
        const pt = drawCubicPoint(x0, y0, x1, y1, x2, y2, x3, y3, u);
        drawGlowDot(pt[0], pt[1], lerp(4, 7.5, b) * A, mixRgb(C_CORAL, p % 2 === 0 ? C_CYAN : C_CHAMP, b), 0.65 + b * 0.32);
      }
    }

    // Upper Zone: Cranial Aura & Inner-Ear Vestibular Gyroscope Ring
    drawGlowDot(gx, gy, (gRad + 26 * A) * (0.92 + b * 0.18), mixRgb(C_CORAL, C_CYAN, b), 0.14 + b * 0.20);

    // Outer calibrated compass ring
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CHAMP, b), 0.55);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(gx, gy, gRad, 0, TAU);
    ctx.stroke();

    // Degree tick marks around gyroscope
    for (let t = 0; t < 24; t++) {
      const ang = (t / 24) * TAU;
      const isCard = t % 6 === 0;
      ctx.strokeStyle = rgba(isCard ? C_CHAMP : C_SLATE, isCard ? 0.85 : 0.35);
      ctx.lineWidth = isCard ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(ang) * (gRad - (isCard ? 7 : 4) * A), gy + Math.sin(ang) * (gRad - (isCard ? 7 : 4) * A));
      ctx.lineTo(gx + Math.cos(ang) * (gRad + 2 * A), gy + Math.sin(ang) * (gRad + 2 * A));
      ctx.stroke();
    }

    // Tilting / Locked Vestibular Artificial Horizon
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(tiltRad);

    // Inner semicircular canal golden ring
    ctx.strokeStyle = rgba(gCol, 0.72);
    ctx.lineWidth = Math.max(1.5, 2.2 * A);
    ctx.beginPath();
    ctx.arc(0, 0, gRad * 0.68, 0, TAU);
    ctx.stroke();

    // Horizon plane beam
    ctx.beginPath();
    ctx.moveTo(-gRad * 1.18, 0);
    ctx.lineTo(gRad * 1.18, 0);
    ctx.strokeStyle = rgba(gCol, 0.92);
    ctx.lineWidth = Math.max(2, 2.8 * A);
    ctx.stroke();

    // Endpoint horizon markers
    for (let side = -1; side <= 1; side += 2) {
      drawGlowDot(side * gRad * 0.98, 0, 8 * A, gCol, 0.8);
    }

    // Center equilibrium reticle
    drawDiamond(0, 0, (7 + b * 3) * A, mixRgb(C_CORAL, C_CHAMP, b), 0.92);
    ctx.restore();

    // Vertigo instability ripples in BEFORE
    if (b < 0.65) {
      const vA = (1 - b / 0.65) * 0.42;
      const rp = (timeSec * 0.9) % 1;
      ctx.strokeStyle = rgba(C_CORAL, vA * (1 - rp));
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(gx, gy, gRad + rp * 34 * A, 0, TAU);
      ctx.stroke();
    }

    if (w >= 400) {
      drawTag(b < 0.5 ? '추골동맥 압박' : '뇌혈류 순환 개선', gx + 124 * A, cy + 56 * A, mixRgb(C_CORAL, C_CYAN, b), 'center', true);
      drawTag(b < 0.5 ? '전정 평형 흔들림' : '수평 평형 안정화', gx - 122 * A, gy, gCol, 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_CORAL, C_MINT, b < 0.5 ? '전정·혈류 불균형' : '전정 평형 · 혈류 안정');
    return true;
  }

  if (type === 'mech-chuna-yakchim-dual') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_EMERALD);
    ctx.save();

    const sx = cx;
    const topY = cy - 84 * A;
    const botY = cy + 84 * A;

    // Central Plumb Golden Alignment Axis
    ctx.beginPath();
    ctx.moveTo(sx, topY - 22 * A);
    ctx.lineTo(sx, botY + 22 * A);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = rgba(C_CHAMP, 0.25 + b * 0.62);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Lateral Collagen Fascia Weave (transforms from strained red to resilient emerald-gold lattice)
    for (let side = -1; side <= 1; side += 2) {
      const fx = sx + side * 66 * A;
      ctx.beginPath();
      for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const fy = lerp(topY - 8 * A, botY + 8 * A, u);
        const bulge = (1 - b) * Math.sin(u * PI) * 14 * A * side;
        const px = fx + bulge;
        if (i === 0) ctx.moveTo(px, fy);
        else ctx.lineTo(px, fy);
      }
      ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.35 + b * 0.42);
      ctx.lineWidth = Math.max(1.5, 2.2 * A);
      ctx.stroke();

      // Resilient collagen cross-weave stitches appearing in AFTER
      if (b > 0.25) {
        const wA = smoothstep((b - 0.25) / 0.75) * 0.38;
        ctx.strokeStyle = rgba(C_MINT, wA);
        ctx.lineWidth = 1;
        for (let k = 0; k < 7; k++) {
          const yA = lerp(topY, botY, k / 7);
          const yB = lerp(topY, botY, (k + 1) / 7);
          ctx.beginPath();
          ctx.moveTo(fx - 7 * A, yA); ctx.lineTo(fx + 7 * A, yB);
          ctx.moveTo(fx + 7 * A, yA); ctx.lineTo(fx - 7 * A, yB);
          ctx.stroke();
        }
      }
    }

    // 5 Sculpted Vertebral Segments (Posterior View)
    const shifts = [-4, -22, 24, -18, 4];
    const rots = [-0.03, -0.14, 0.16, -0.11, 0.03];
    for (let i = 0; i < 5; i++) {
      const vy = lerp(topY, botY, i / 4);
      const curShift = shifts[i] * (1 - b) * A;
      const curRot = rots[i] * (1 - b);
      const vx = sx + curShift;

      // Inflamed Facet Flare in BEFORE -> Cooled Emerald Halo in AFTER
      if (i >= 1 && i <= 3) {
        const side = shifts[i] < 0 ? -1 : 1;
        const fx = vx + side * 30 * A;
        const flPulse = 0.78 + 0.22 * Math.sin(timeSec * 4.8 + i);
        if (b < 0.78) {
          drawGlowDot(fx, vy, 28 * A * flPulse, C_CRIMSON, (1 - b / 0.78) * 0.62);
        }
        if (b > 0.22) {
          const eA = smoothstep((b - 0.22) / 0.78);
          drawGlowDot(fx, vy, 24 * A, C_MINT, eA * 0.45);
        }
      }

      // Sculpted Vertebra Shape
      ctx.save();
      ctx.translate(vx, vy);
      ctx.rotate(curRot);
      // Bilateral transverse processes
      rRect(-40 * A, -6 * A, 80 * A, 12 * A, 6 * A);
      ctx.fillStyle = rgba(mixRgb([155, 130, 128], C_IVORY, b), 0.72);
      ctx.fill();
      // Main vertebral body
      rRect(-22 * A, -12 * A, 44 * A, 24 * A, 7 * A);
      ctx.fillStyle = rgba(mixRgb([175, 145, 140], C_IVORY, b), 0.90);
      ctx.fill();
      ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_CHAMP, b), 0.78);
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Central spinous ridge
      rRect(-3.5 * A, -7 * A, 7 * A, 14 * A, 3 * A);
      ctx.fillStyle = rgba(mixRgb(C_CORAL, C_GOLD, b), 0.88);
      ctx.fill();
      ctx.restore();

      // Precision Gold Push/Pull Chuna Vector Arrows (推·拿)
      if (i >= 1 && i <= 3 && b > 0.08) {
        const dir = shifts[i] < 0 ? 1 : -1;
        const arrAlpha = Math.sin(clamp(b, 0, 1) * PI * 0.85) * 0.95;
        const ax = sx - dir * (66 + (1 - b) * 16) * A;
        const aEnd = sx - dir * 44 * A;
        ctx.strokeStyle = rgba(C_CHAMP, arrAlpha);
        ctx.lineWidth = Math.max(1.8, 2.5 * A);
        ctx.beginPath();
        ctx.moveTo(ax, vy);
        ctx.lineTo(aEnd, vy);
        ctx.lineTo(aEnd - dir * 7 * A, vy - 5.5 * A);
        ctx.moveTo(aEnd, vy);
        ctx.lineTo(aEnd - dir * 7 * A, vy + 5.5 * A);
        ctx.stroke();
      }
    }

    // Luminous Emerald-Gold Pharmacopuncture (약침) Micro-Droplets Radiating into Inflamed Fascia
    if (b > 0.15) {
      const yk = smoothstep((b - 0.15) / 0.85);
      for (let d = 0; d < 10; d++) {
        const side = d % 2 === 0 ? -1 : 1;
        const p = (timeSec * 0.55 + d * 0.1) % 1;
        const tx = sx + side * 34 * A;
        const ty = lerp(topY + 26 * A, botY - 26 * A, (d % 5) / 4);
        const startX = sx + side * 124 * A;
        const startY = ty - 28 * A;
        const px = lerp(startX, tx, p);
        const py = lerp(startY, ty, p);
        drawGlowDot(px, py, (5 + (1 - p) * 2.5) * A, d % 3 === 0 ? C_CHAMP : C_MINT, yk * Math.sin(p * PI) * 0.85);
        if (p > 0.78) {
          const rp = (p - 0.78) / 0.22;
          ctx.strokeStyle = rgba(C_MINT, yk * (1 - rp) * 0.65);
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(tx, ty, (4 + rp * 20) * A, 0, TAU);
          ctx.stroke();
        }
      }
    }

    if (w >= 410) {
      drawTag('推 · 拿 척추 정렬', sx - 130 * A, cy - 12 * A, C_CHAMP, 'center', true);
      drawTag(b < 0.5 ? '관절·인대 염증' : '약침 심부 진정', sx + 130 * A, cy + 12 * A, mixRgb(C_CORAL, C_MINT, b), 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_CORAL, C_MINT, b < 0.5 ? '분절 편위 · 심부 염증' : '척추 정렬 · 염증 진정');
    return true;
  }

  if (type === 'mech-sono-needle-lock') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_CYAN);
    ctx.save();

    const ox = cx;
    const oy = topSafe + 4 * A;
    const fanR = Math.min(playH * 0.96, w * 0.44);
    const halfAng = 0.72; // ~82 deg total B-Mode sector

    // Transducer probe arc header
    ctx.strokeStyle = rgba(C_CHAMP, 0.75);
    ctx.lineWidth = Math.max(2.5, 4 * A);
    ctx.beginPath();
    ctx.arc(ox, oy, 18 * A, PI * 0.5 - halfAng * 0.75, PI * 0.5 + halfAng * 0.75);
    ctx.stroke();

    // Clip to Authentic B-Mode Ultrasound Acoustic Fan Sector
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.arc(ox, oy, fanR, PI * 0.5 - halfAng, PI * 0.5 + halfAng);
    ctx.closePath();
    const bgFan = ctx.createRadialGradient(ox, oy, 12 * A, ox, oy, fanR);
    bgFan.addColorStop(0, 'rgba(18, 30, 36, 0.86)');
    bgFan.addColorStop(0.6, 'rgba(10, 18, 22, 0.90)');
    bgFan.addColorStop(1, 'rgba(6, 11, 14, 0.94)');
    ctx.fillStyle = bgFan;
    ctx.fill();
    ctx.clip();

    // Layered Acoustic Tissue Strata (피부 -> 근막 -> 심부 힘줄)
    const bands = [
      { r: fanR * 0.24, w: 12 * A, a: 0.14, col: C_ICE },
      { r: fanR * 0.46, w: 8 * A, a: 0.26, col: C_IVORY },
      { r: fanR * 0.72, w: 22 * A, a: 0.11, col: C_CYAN }
    ];
    for (let k = 0; k < bands.length; k++) {
      ctx.strokeStyle = rgba(bands[k].col, bands[k].a);
      ctx.lineWidth = bands[k].w;
      ctx.beginPath();
      ctx.arc(ox, oy, bands[k].r, PI * 0.5 - halfAng, PI * 0.5 + halfAng);
      ctx.stroke();
    }

    // Subtle ultrasound speckle grain texture lines
    for (let g = 0; g < 16; g++) {
      const ang = lerp(PI * 0.5 - halfAng, PI * 0.5 + halfAng, (g + 0.5) / 16);
      ctx.strokeStyle = rgba(C_CYAN, 0.06);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(ang) * fanR, oy + Math.sin(ang) * fanR);
      ctx.stroke();
    }

    // Sweeping Real-Time Ultrasound Beam (locks onto target in AFTER)
    const targetX = ox + fanR * 0.24;
    const targetY = oy + fanR * 0.68;
    const targetAng = Math.atan2(targetY - oy, targetX - ox);
    const freeSweep = PI * 0.5 + Math.sin(timeSec * 1.9) * (halfAng * 0.78);
    const beamAng = lerp(freeSweep, targetAng + Math.sin(timeSec * 2.2) * 0.04, b);

    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.arc(ox, oy, fanR, beamAng - 0.14, beamAng + 0.14);
    ctx.closePath();
    const bmG = ctx.createRadialGradient(ox, oy, 10, ox, oy, fanR);
    bmG.addColorStop(0, rgba(C_CYAN, 0.32));
    bmG.addColorStop(0.7, rgba(C_EMERALD, 0.16));
    bmG.addColorStop(1, rgba(C_EMERALD, 0));
    ctx.fillStyle = bmG;
    ctx.fill();

    // Pulsing Color-Doppler Blood Vessel ("혈관 회피") sitting near the approach path
    const vesX = ox - fanR * 0.05;
    const vesY = oy + fanR * 0.44;
    const vesPulse = 1 + 0.14 * Math.sin(timeSec * 5.8);
    drawGlowDot(vesX, vesY, 20 * A * vesPulse, C_CRIMSON, 0.55);
    ctx.beginPath();
    ctx.ellipse(vesX, vesY, 12 * A * vesPulse, 8.5 * A * vesPulse, -0.2, 0, TAU);
    const dopG = ctx.createLinearGradient(vesX - 10 * A, vesY, vesX + 10 * A, vesY);
    dopG.addColorStop(0, 'rgba(239, 68, 68, 0.92)');
    dopG.addColorStop(0.55, 'rgba(251, 146, 60, 0.85)');
    dopG.addColorStop(1, 'rgba(56, 189, 248, 0.82)');
    ctx.fillStyle = dopG;
    ctx.fill();
    ctx.strokeStyle = rgba(C_CORAL, 0.9);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Deep Inflamed Tendon Lesion -> Soothing Emerald Healing Diffusion Halo
    const lesCol = mixRgb(C_CRIMSON, C_MINT, smoothstep((b - 0.35) / 0.65));
    const lesPulse = 0.88 + 0.12 * Math.sin(timeSec * 4.2);
    drawGlowDot(targetX, targetY, (24 + b * 14) * A * lesPulse, lesCol, 0.62);
    ctx.beginPath();
    ctx.ellipse(targetX, targetY, 18 * A, 10 * A, 0.18, 0, TAU);
    ctx.fillStyle = rgba(lesCol, 0.52);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_CHAMP, b), 0.85);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Target Lock Reticle Brackets (AFTER)
    if (b > 0.15) {
      const lockA = smoothstep((b - 0.15) / 0.55);
      const br = (22 + (1 - lockA) * 14) * A;
      ctx.strokeStyle = rgba(C_CHAMP, lockA * 0.9);
      ctx.lineWidth = 1.4;
      for (let c = 0; c < 4; c++) {
        const sx2 = c % 2 === 0 ? -1 : 1;
        const sy2 = c < 2 ? -1 : 1;
        ctx.beginPath();
        ctx.moveTo(targetX + sx2 * br, targetY + sy2 * (br - 6 * A));
        ctx.lineTo(targetX + sx2 * br, targetY + sy2 * br);
        ctx.lineTo(targetX + sx2 * (br - 6 * A), targetY + sy2 * br);
        ctx.stroke();
      }
    }

    // Echo-Guided Safe Needle Path threading CLEANLY AROUND Doppler Blood Vessel (above/below safe corridor)
    const entryX = ox - fanR * 0.42;
    const entryY = oy + fanR * 0.24;
    // Notice trajectory passes safely BELOW-LEFT of blood vessel (or smoothly angled below vessel to lesion)
    const nProg = smoothstep((b - 0.08) / 0.65);
    if (b < 0.4) {
      // Blind uncertain dotted line in BEFORE
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = rgba(C_SLATE, (1 - b / 0.4) * 0.55);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(entryX, entryY);
      ctx.lineTo(vesX + 4 * A, vesY + 2 * A);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (nProg > 0.01) {
      // Safe clear route avoiding vessel cleanly (enters slightly lower-left, glides straight beneath vessel into lesion)
      const safeEntryX = ox - fanR * 0.46;
      const safeEntryY = oy + fanR * 0.50;
      const tipX = lerp(safeEntryX, targetX, nProg);
      const tipY = lerp(safeEntryY, targetY, nProg);

      // Emerald safety clearance halo around blood vessel showing avoidance
      ctx.beginPath();
      ctx.arc(vesX, vesY, 19 * A, 0, TAU);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = rgba(C_MINT, nProg * 0.65);
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Echo-bright metallic gold needle beam
      ctx.strokeStyle = rgba(C_CHAMP, 0.96);
      ctx.lineWidth = Math.max(1.8, 2.4 * A);
      ctx.beginPath();
      ctx.moveTo(safeEntryX, safeEntryY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
      drawGlowDot(tipX, tipY, 10 * A, C_IVORY, 0.9);

      // Serene emerald-gold healing diffusion halo upon lesion lock
      if (nProg > 0.82) {
        const dp = (timeSec * 0.85) % 1;
        ctx.strokeStyle = rgba(C_MINT, (1 - dp) * 0.82);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(targetX, targetY, (8 + dp * 38) * A, 0, TAU);
        ctx.stroke();
      }
    }
    ctx.restore(); // end clip

    // Fan outer crisp border
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.arc(ox, oy, fanR, PI * 0.5 - halfAng, PI * 0.5 + halfAng);
    ctx.closePath();
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CYAN, b), 0.52);
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Clean annotations
    drawTag('혈관 회피', ox - fanR * 0.46, oy + fanR * 0.34, C_CORAL, 'center', true);
    drawTag(b < 0.5 ? '심부 염증 병변' : '1mm 단위 정밀 타겟', ox + fanR * 0.52, oy + fanR * 0.68, mixRgb(C_CORAL, C_MINT, b), 'center', true);

    ctx.restore();
    drawMechHud(b, C_CORAL, C_CYAN, b < 0.5 ? '맹목 접근 한계' : '실시간 초음파 유도');
    return true;
  }

  if (type === 'mech-knee-cartilage-gap') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_MINT);
    ctx.save();

    const kx = cx;
    const ky = cy + 4 * A;
    const gap = lerp(5, 22, b) * A;
    const microFlex = b * Math.sin(timeSec * 1.9) * 0.055;

    // Bloated Murky Blue-Gray Synovial Effusion Capsule (drains & shrinks cleanly in AFTER)
    const swell = lerp(34, 6, b) * A;
    const capCol = mixRgb([96, 130, 158], C_MINT, b);
    ctx.beginPath();
    ctx.ellipse(kx, ky, (76 + swell) * A, (58 + swell * 0.45) * A, 0, 0, TAU);
    ctx.fillStyle = rgba(capCol, lerp(0.32, 0.14, b));
    ctx.fill();
    ctx.strokeStyle = rgba(capCol, lerp(0.68, 0.46, b));
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Effusion drainage droplets & arrows in transition/AFTER
    if (b < 0.85) {
      for (let d = 0; d < 8; d++) {
        const side = d % 2 === 0 ? -1 : 1;
        const dx = kx + side * (72 + (d % 4) * 7 + b * 24) * A;
        const dy = ky - 18 * A + (d % 4) * 14 * A + Math.sin(timeSec * 2 + d) * 3 * A;
        drawGlowDot(dx, dy, 6.5 * A, [125, 165, 195], (1 - b / 0.85) * 0.65);
      }
    }

    // Upper Bone: Distal Femur Condyles (lifts smoothly & flexes effortlessly in AFTER)
    ctx.save();
    ctx.translate(kx, ky - gap * 0.5);
    ctx.rotate(microFlex);
    ctx.beginPath();
    ctx.moveTo(-40 * A, -92 * A);
    ctx.lineTo(-42 * A, -46 * A);
    ctx.bezierCurveTo(-66 * A, -30 * A, -64 * A, -2 * A, -30 * A, -2 * A);
    ctx.quadraticCurveTo(0, -14 * A, 30 * A, -2 * A);
    ctx.bezierCurveTo(64 * A, -2 * A, 66 * A, -30 * A, 42 * A, -46 * A);
    ctx.lineTo(40 * A, -92 * A);
    ctx.closePath();
    const boneG1 = ctx.createLinearGradient(0, -92 * A, 0, 0);
    boneG1.addColorStop(0, 'rgba(218, 210, 198, 0.78)');
    boneG1.addColorStop(1, 'rgba(245, 241, 232, 0.94)');
    ctx.fillStyle = boneG1;
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CHAMP, b), 0.72);
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Smooth Articular Cartilage Coating on Femur Condyles
    ctx.beginPath();
    ctx.moveTo(-54 * A, -10 * A);
    ctx.quadraticCurveTo(-30 * A, 2 * A, 0, -9 * A);
    ctx.quadraticCurveTo(30 * A, 2 * A, 54 * A, -10 * A);
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.85);
    ctx.lineWidth = Math.max(2.2, lerp(2.0, 4.2, b) * A);
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Lower Bone: Tibia Plateau
    ctx.save();
    ctx.translate(kx, ky + gap * 0.5);
    ctx.beginPath();
    ctx.moveTo(-58 * A, 6 * A);
    ctx.quadraticCurveTo(0, 1 * A, 58 * A, 6 * A);
    ctx.bezierCurveTo(64 * A, 28 * A, 42 * A, 44 * A, 38 * A, 86 * A);
    ctx.lineTo(-38 * A, 86 * A);
    ctx.bezierCurveTo(-42 * A, 44 * A, -64 * A, 28 * A, -58 * A, 6 * A);
    ctx.closePath();
    const boneG2 = ctx.createLinearGradient(0, 0, 0, 86 * A);
    boneG2.addColorStop(0, 'rgba(245, 241, 232, 0.94)');
    boneG2.addColorStop(1, 'rgba(206, 198, 186, 0.75)');
    ctx.fillStyle = boneG2;
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CHAMP, b), 0.72);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    // Medial & Lateral Meniscus Cushions + Luminous Synovial Film
    const menCol = mixRgb([190, 95, 95], C_MINT, b);
    for (let side = -1; side <= 1; side += 2) {
      const mH = lerp(side < 0 ? 4.5 : 8, 13, b) * A;
      ctx.beginPath();
      ctx.moveTo(kx + side * 56 * A, ky - mH * 0.5);
      ctx.lineTo(kx + side * 14 * A, ky);
      ctx.lineTo(kx + side * 56 * A, ky + mH * 0.5);
      ctx.closePath();
      ctx.fillStyle = rgba(menCol, 0.78);
      ctx.fill();
    }

    // Glowing Gold-Emerald Synovial Film Cushion (AFTER)
    if (b > 0.2) {
      const sA = smoothstep((b - 0.2) / 0.8);
      const sg = ctx.createLinearGradient(kx - 56 * A, ky, kx + 56 * A, ky);
      sg.addColorStop(0, rgba(C_MINT, 0));
      sg.addColorStop(0.5, rgba(C_CHAMP, sA * 0.72));
      sg.addColorStop(1, rgba(C_MINT, 0));
      ctx.strokeStyle = sg;
      ctx.lineWidth = 5.5 * A;
      ctx.beginPath();
      ctx.moveTo(kx - 52 * A, ky);
      ctx.lineTo(kx + 52 * A, ky);
      ctx.stroke();
    }

    // Jagged Crimson Medial Friction Sparks (BEFORE)
    if (b < 0.65) {
      const fA = (1 - b / 0.65);
      const spX = kx - 34 * A;
      drawGlowDot(spX, ky, (18 + Math.sin(timeSec * 12) * 5) * A, C_CRIMSON, fA * 0.75);
      ctx.strokeStyle = rgba(C_CORAL, fA * 0.92);
      ctx.lineWidth = 1.5;
      for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * TAU + timeSec * 4;
        ctx.beginPath();
        ctx.moveTo(spX + Math.cos(ang) * 5 * A, ky + Math.sin(ang) * 5 * A);
        ctx.lineTo(spX + Math.cos(ang) * 16 * A, ky + Math.sin(ang) * 16 * A);
        ctx.stroke();
      }
    }

    if (w >= 400) {
      drawTag(b < 0.5 ? '내측 연골 마찰' : '관절 감압 · 윤활', kx - 122 * A, ky, mixRgb(C_CORAL, C_CHAMP, b), 'center', true);
      drawTag(b < 0.5 ? '삼출물 붓기' : '삼출물 붓기 완화', kx + 124 * A, ky + 6 * A, mixRgb([125, 170, 205], C_MINT, b), 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_CORAL, C_MINT, b < 0.5 ? '관절 압박 · 연골 마찰' : '관절 감압 · 윤활 보조');
    return true;
  }

  if (type === 'mech-gastric-peristalsis') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_AMBER, C_MINT);
    ctx.save();

    const gx = cx - 6 * A;
    const gy = cy + 6 * A;

    // Esophagus (vertical tube upper-center) + LES Valve + J-Shaped Stomach
    const lesOpen = lerp(13, 3.2, b) * A; // loose wide open -> tightly sealed
    const periPhase = timeSec * 2.4;
    const periWave = function (u) {
      return b * Math.sin(u * 10 - periPhase) * 6.5 * A;
    };

    // Esophagus walls
    const esoCol = mixRgb(C_CORAL, C_MINT, b);
    ctx.strokeStyle = rgba(esoCol, 0.78);
    ctx.lineWidth = Math.max(2, 2.8 * A);
    // Left wall -> fundus -> greater curvature -> pylorus
    ctx.beginPath();
    ctx.moveTo(gx - 14 * A, gy - 98 * A);
    ctx.lineTo(gx - lesOpen, gy - 44 * A);
    // J-shaped greater curvature sampled smoothly for live peristalsis ripple
    for (let i = 0; i <= 20; i++) {
      const u = i / 20;
      const basePt = drawCubicPoint(
        gx - lesOpen, gy - 44 * A,
        gx - 98 * A, gy - 54 * A,
        gx - 88 * A, gy + 88 * A,
        gx + 68 * A, gy + 58 * A,
        u
      );
      const rip = periWave(u);
      ctx.lineTo(basePt[0] + rip * 0.7, basePt[1] - rip * 0.7);
    }
    ctx.stroke();

    // Right wall -> lesser curvature -> pylorus
    ctx.beginPath();
    ctx.moveTo(gx + 14 * A, gy - 98 * A);
    ctx.lineTo(gx + lesOpen, gy - 44 * A);
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const basePt = drawCubicPoint(
        gx + lesOpen, gy - 44 * A,
        gx + 12 * A, gy - 12 * A,
        gx + 22 * A, gy + 30 * A,
        gx + 68 * A, gy + 36 * A,
        u
      );
      const rip = periWave(u) * 0.55;
      ctx.lineTo(basePt[0] - rip, basePt[1] + rip * 0.5);
    }
    ctx.stroke();

    // Luminous Mint-Gold Mucin Protective Lining Coating Inner Mucosa (AFTER)
    if (b > 0.18) {
      const mA = smoothstep((b - 0.18) / 0.82);
      ctx.strokeStyle = rgba(C_MINT, mA * 0.34);
      ctx.lineWidth = 8 * A;
      ctx.beginPath();
      ctx.moveTo(gx, gy - 94 * A);
      ctx.lineTo(gx, gy - 44 * A);
      ctx.bezierCurveTo(gx - 42 * A, gy - 12 * A, gx - 38 * A, gy + 48 * A, gx + 62 * A, gy + 46 * A);
      ctx.stroke();
    }

    // Hardened Rigid Stomach Wall Nodes (담적) Dissolving in AFTER
    const damNodes = [
      { x: gx - 54 * A, y: gy - 12 * A },
      { x: gx - 58 * A, y: gy + 26 * A },
      { x: gx - 28 * A, y: gy + 54 * A },
      { x: gx + 14 * A, y: gy + 58 * A }
    ];
    if (b < 0.78) {
      const dA = 1 - b / 0.78;
      for (let k = 0; k < damNodes.length; k++) {
        const nd = damNodes[k];
        drawGlowDot(nd.x, nd.y, 18 * A, [120, 42, 46], dA * 0.78);
        ctx.fillStyle = rgba([92, 44, 52], dA * 0.85);
        ctx.strokeStyle = rgba(C_CORAL, dA * 0.65);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, (7.5 + (k % 2) * 2) * A, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Fiery Orange-Red Acid Reflux Shooting Upward into Esophagus (BEFORE)
    if (b < 0.68) {
      const rA = 1 - b / 0.68;
      for (let a = 0; a < 9; a++) {
        const p = (timeSec * 0.65 + a * 0.111) % 1;
        const ax = gx + Math.sin(a * 2.1 + timeSec * 5) * 6 * A;
        const ay = lerp(gy + 16 * A, gy - 92 * A, p);
        drawGlowDot(ax, ay, (6.5 + (1 - p) * 3) * A, a % 2 === 0 ? C_AMBER : C_CRIMSON, rA * Math.sin(p * PI) * 0.88);
      }
      drawGlowDot(gx, gy - 68 * A, 22 * A, C_CORAL, rA * 0.36);
    }

    // Smooth Downward Peristaltic Digestive Flow Beads (AFTER)
    if (b > 0.22) {
      const fA = smoothstep((b - 0.22) / 0.78);
      for (let pIdx = 0; pIdx < 6; pIdx++) {
        const u = (timeSec * 0.42 + pIdx / 6) % 1;
        const pt = drawCubicPoint(
          gx - 18 * A, gy - 30 * A,
          gx - 56 * A, gy + 4 * A,
          gx - 38 * A, gy + 56 * A,
          gx + 68 * A, gy + 47 * A,
          u
        );
        drawGlowDot(pt[0], pt[1], 8.5 * A, pIdx % 2 === 0 ? C_CHAMP : C_MINT, fA * 0.85);
      }
    }

    // LES Sphincter Valve Ring (Red Loose -> Glowing Sealed Emerald-Gold Ring)
    const lesCol = mixRgb(C_CORAL, C_MINT, b);
    ctx.strokeStyle = rgba(lesCol, 0.92);
    ctx.lineWidth = Math.max(2.2, 3.2 * A);
    ctx.beginPath();
    ctx.ellipse(gx, gy - 44 * A, lesOpen + 5 * A, 5.5 * A, 0, 0, TAU);
    ctx.stroke();
    drawGlowDot(gx, gy - 44 * A, (14 + b * 8) * A, lesCol, 0.45);

    if (w >= 400) {
      drawTag(b < 0.5 ? '식도 괄약근 이완 · 역류' : '괄약근 밀폐 · 점막 보호', gx + 104 * A, gy - 48 * A, lesCol, 'center', true);
      drawTag(b < 0.5 ? '담적 경화 정체' : '정상 하행 연동파', gx - 108 * A, gy + 42 * A, mixRgb(C_AMBER, C_CHAMP, b), 'center', true);
    }

    ctx.restore();
    drawMechHud(b, C_AMBER, C_MINT, b < 0.5 ? '담적 · 위산 역류' : '연동파 · 점막 보호');
    return true;
  }

  if (type === 'mech-nasal-airway') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_CYAN);
    ctx.save();

    const nx = cx;
    const ny = cy + 6 * A;

    // Refined Sagittal Nasal Profile & Airway Chamber Silhouette
    ctx.beginPath();
    // Outer nasal bridge + nostril + palate floor -> nasopharynx descending right
    ctx.moveTo(nx - 118 * A, ny + 26 * A);
    ctx.quadraticCurveTo(nx - 104 * A, ny - 16 * A, nx - 64 * A, ny - 76 * A);
    ctx.quadraticCurveTo(nx + 12 * A, ny - 86 * A, nx + 74 * A, ny - 46 * A);
    ctx.quadraticCurveTo(nx + 114 * A, ny - 12 * A, nx + 116 * A, ny + 84 * A);
    ctx.lineTo(nx + 76 * A, ny + 84 * A);
    ctx.quadraticCurveTo(nx + 74 * A, ny + 26 * A, nx + 38 * A, ny + 32 * A);
    ctx.lineTo(nx - 96 * A, ny + 44 * A);
    ctx.closePath();
    ctx.fillStyle = rgba(mixRgb([42, 22, 26], [14, 42, 54], b), 0.62);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_ROSE, C_CYAN, b), 0.68);
    ctx.lineWidth = Math.max(1.5, 2.0 * A);
    ctx.stroke();

    // Paranasal Frontal Sinus Cavity (clears from murky haze to crystalline aqua)
    ctx.beginPath();
    ctx.ellipse(nx - 26 * A, ny - 54 * A, 28 * A, 13 * A, -0.25, 0, TAU);
    ctx.fillStyle = rgba(mixRgb([180, 120, 72], C_CYAN, b), lerp(0.45, 0.25, b));
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_AMBER, C_ICE, b), 0.65);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Middle & Inferior Turbinates (swollen engorged crimson -> shrinks ~55% to calm rose-emerald)
    const turbCol = mixRgb([225, 48, 72], [86, 198, 166], b);
    const swellMid = lerp(1.0, 0.45, b);
    const swellInf = lerp(1.0, 0.44, b);

    // Middle turbinate
    ctx.beginPath();
    ctx.ellipse(nx + 4 * A, ny - 14 * A, 46 * A * (0.78 + 0.22 * swellMid), 18 * A * swellMid, -0.08, 0, TAU);
    ctx.fillStyle = rgba(turbCol, 0.72);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.88);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Inferior turbinate
    ctx.beginPath();
    ctx.ellipse(nx - 2 * A, ny + 18 * A, 52 * A * (0.78 + 0.22 * swellInf), 21 * A * swellInf, 0.04, 0, TAU);
    ctx.fillStyle = rgba(turbCol, 0.78);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.92);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // BEFORE: Chaotic Turbulent Red/Gray Air Eddies Bouncing Back Blocked
    if (b < 0.72) {
      const tA = 1 - b / 0.72;
      for (let e = 0; e < 5; e++) {
        const ang = timeSec * 4.5 + e * 1.25;
        const ex = nx - 82 * A + Math.cos(ang) * (14 + e * 3) * A;
        const ey = ny + 18 * A + Math.sin(ang * 1.4) * 14 * A;
        ctx.strokeStyle = rgba(e % 2 === 0 ? C_CORAL : C_SLATE, tA * 0.65);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(ex, ey, (6 + (e % 3) * 3) * A, ang, ang + PI * 1.3);
        ctx.stroke();
      }
    }

    // AFTER: 7 Silky Laminar Cyan-Gold Oxygen Streamlines Gliding Effortlessly to Lungs
    if (b > 0.14) {
      const fA = smoothstep((b - 0.14) / 0.86);
      for (let s = 0; s < 7; s++) {
        const off = (s - 3) * 7.5 * A;
        const p0x = nx - 124 * A, p0y = ny + 26 * A + off * 0.45;
        const p1x = nx - 38 * A, p1y = ny - 6 * A + off * 0.85;
        const p2x = nx + 74 * A, p2y = ny - 14 * A + off * 0.75;
        const p3x = nx + 96 * A, p3y = ny + 86 * A;

        ctx.beginPath();
        ctx.moveTo(p0x, p0y);
        ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
        ctx.strokeStyle = rgba(s % 2 === 0 ? C_CYAN : C_CHAMP, fA * 0.34);
        ctx.lineWidth = Math.max(1.1, 1.5 * A);
        ctx.stroke();

        const head = (timeSec * (0.48 + (s % 3) * 0.06) + s * 0.14) % 1;
        const pt = drawCubicPoint(p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y, head);
        drawGlowDot(pt[0], pt[1], 6.5 * A, s % 3 === 0 ? C_CHAMP : C_ICE, fA * 0.9);
      }
    }

    drawTag(b < 0.5 ? '하비갑개 부종 · 기도 폐색' : '비갑개 진정 · 층류 개통', nx - 8 * A, ny + 76 * A, mixRgb(C_CORAL, C_CYAN, b), 'center', true);

    ctx.restore();
    drawMechHud(b, C_CORAL, C_CYAN, b < 0.5 ? '비갑개 부종 · 코막힘' : '비강 통기 · 점막 진정');
    return true;
  }

  if (type === 'mech-tmj-condyle-align') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_CORAL, C_CHAMP);
    ctx.save();

    const fx = cx;
    const fy = cy - 4 * A;
    const jawTiltDeg = 6.5 * (1 - b);
    const jawTiltRad = (jawTiltDeg * PI) / 180;
    const atlasTiltRad = (-4.2 * (1 - b) * PI) / 180;

    // Champagne-Gold Central Midline & Bilateral Golden Symmetry Lattice
    ctx.beginPath();
    ctx.moveTo(fx, fy - 96 * A);
    ctx.lineTo(fx, fy + 100 * A);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = rgba(C_CHAMP, 0.38 + b * 0.55);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    // Upper Facial Architecture Blueprint (Eye & Zygomatic Horizontal Reference)
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CHAMP, b), 0.36 + b * 0.35);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(fx - 86 * A, fy - 42 * A);
    ctx.lineTo(fx + 86 * A, fy - 42 * A);
    ctx.stroke();

    // Stylized Upper Cranial Contour
    ctx.beginPath();
    ctx.arc(fx, fy - 24 * A, 76 * A, PI * 1.06, PI * 1.94);
    ctx.strokeStyle = rgba(C_IVORY, 0.42);
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // C1–C2 Atlas Horizontal Axis Bar (levels cleanly to 0.0°)
    ctx.save();
    ctx.translate(fx, fy + 68 * A);
    ctx.rotate(atlasTiltRad);
    rRect(-44 * A, -6 * A, 88 * A, 12 * A, 6 * A);
    ctx.fillStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.25);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_MINT, b), 0.85);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = rgba(C_IVORY, 0.88);
    ctx.font = fontPx(clamp(8.5 * A, 7.6, 9.5), '700');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('C1 · C2 경추축', 0, 0.5);
    ctx.restore();

    // Tilting / Centered Mandible & Chin Contour
    ctx.save();
    ctx.translate(fx, fy - 16 * A);
    ctx.rotate(jawTiltRad);

    // Tense asymmetric left masseter glow in BEFORE
    if (b < 0.72) {
      drawGlowDot(-60 * A, 36 * A, 28 * A, C_CRIMSON, (1 - b / 0.72) * 0.48);
    }

    // Mandible U-line contour
    ctx.beginPath();
    ctx.moveTo(-74 * A, 2 * A);
    ctx.quadraticCurveTo(-72 * A, 52 * A, -36 * A, 74 * A);
    ctx.quadraticCurveTo(0, 92 * A, 36 * A, 74 * A);
    ctx.quadraticCurveTo(72 * A, 52 * A, 74 * A, 2 * A);
    ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_CHAMP, b), 0.90);
    ctx.lineWidth = Math.max(2, 2.8 * A);
    ctx.stroke();

    // Chin apex marker
    drawDiamond(0, 84 * A, 6.5 * A, mixRgb(C_CORAL, C_CHAMP, b), 0.95);
    ctx.restore();

    // Bilateral TMJ Condyle & Articular Disc Zoomed Sockets (Left & Right)
    for (let side = -1; side <= 1; side += 2) {
      const tx = fx + side * 98 * A;
      const ty = fy - 14 * A;
      const isLeft = side < 0;

      // Temporal fossa socket dome
      ctx.strokeStyle = rgba(C_IVORY, 0.52);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 24 * A, PI * 1.12, PI * 1.88);
      ctx.stroke();

      // Articular Disc cushion (displaced forward on left in BEFORE -> centered emerald cushion in AFTER)
      const discShiftX = isLeft ? (1 - b) * 10 * A : 0;
      const discShiftY = isLeft ? (1 - b) * -5 * A : 0;
      ctx.beginPath();
      ctx.ellipse(tx + discShiftX, ty - 7 * A + discShiftY, 13 * A, 4.5 * A, isLeft ? (1 - b) * 0.35 : 0, 0, TAU);
      ctx.fillStyle = rgba(mixRgb(isLeft ? C_CORAL : C_AMBER, C_MINT, b), 0.85);
      ctx.fill();

      // Mandibular Condyle Head (jammed posteriorly/superiorly on left in BEFORE -> smoothly centered)
      const condX = tx + (isLeft ? -(1 - b) * 9 * A : 0);
      const condY = ty + 6 * A + (isLeft ? -(1 - b) * 8 * A : 0);
      ctx.beginPath();
      ctx.arc(condX, condY, 9.5 * A, 0, TAU);
      ctx.fillStyle = rgba(mixRgb(isLeft ? C_CORAL : C_IVORY, C_CHAMP, b), 0.9);
      ctx.fill();
      ctx.strokeStyle = rgba(C_IVORY, 0.85);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Clicking shockwave rings on left TMJ in BEFORE
      if (isLeft && b < 0.65) {
        const cA = 1 - b / 0.65;
        const rp = (timeSec * 1.5) % 1;
        ctx.strokeStyle = rgba(C_CORAL, cA * (1 - rp) * 0.9);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(condX, condY, (10 + rp * 26) * A, 0, TAU);
        ctx.stroke();
      }

      // Golden Symmetry Connector Lattice (AFTER)
      if (b > 0.35) {
        const sA = smoothstep((b - 0.35) / 0.65) * 0.45;
        ctx.strokeStyle = rgba(C_CHAMP, sA);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(fx, fy - 42 * A);
        ctx.lineTo(fx, fy + 68 * A);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }
    }

    if (w >= 400) {
      drawTag(b < 0.5 ? '좌측 과두 후방 압박' : '양측 과두 · 디스크 센터링', fx - 122 * A, fy - 54 * A, mixRgb(C_CORAL, C_MINT, b), 'center', true);
      if (b > 0.55) {
        drawTag('좌우 대칭 균형', fx + 122 * A, fy - 54 * A, C_CHAMP, 'center', true);
      }
    }

    ctx.restore();
    drawMechHud(b, C_CORAL, C_CHAMP, b < 0.5 ? '하악 편위 · 관절 긴장' : '턱관절 · 경추 균형 정렬');
    return true;
  }

  if (type === 'mech-hifu-smas-lift') {
    const b = computeMechBlend();
    drawMechBackdrop(b, C_SLATE, C_CHAMP);
    ctx.save();

    // Left/Center 3-Layer Dermal Cross-Section (62% width) + Right Jawline V-Line Contour (34% width)
    const lx = cx - 158 * A;
    const lw = 204 * A;
    const topY = cy - 72 * A;
    const botY = cy + 82 * A;
    const layerH = botY - topY;
    const yEpi = topY + layerH * 0.16;
    const yDerm = topY + layerH * 0.62;
    const ySmas = topY + layerH * 0.88;

    // 3 Dermal Strata Backgrounds
    // 1. Epidermis 0mm (always untouched, safe ivory-emerald)
    ctx.fillStyle = 'rgba(245, 241, 232, 0.12)';
    ctx.fillRect(lx, topY, lw, yEpi - topY);
    // 2. Dermis 1.5~3.0mm
    ctx.fillStyle = rgba(mixRgb([60, 54, 58], [120, 88, 42], b), 0.24);
    ctx.fillRect(lx, yEpi, lw, yDerm - yEpi);
    // 3. SMAS Fascia 4.5mm
    ctx.fillStyle = rgba(mixRgb([48, 44, 52], [156, 118, 38], b), 0.30);
    ctx.fillRect(lx, yDerm, lw, ySmas - yDerm);

    // Subtle crisp stratum divider lines
    const strataY = [topY, yEpi, yDerm, ySmas];
    for (let s = 0; s < strataY.length; s++) {
      ctx.strokeStyle = rgba(s === 0 || s === 1 ? C_MINT : C_CHAMP, s === 0 ? 0.55 : 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, strataY[s]);
      ctx.lineTo(lx + lw, strataY[s]);
      ctx.stroke();
    }

    // Woven Collagen/Elastin Grid (drooping wavy sag -> taut lifted luminous gold-emerald mesh!)
    const sagAmp = lerp(12, 1.5, b) * A;
    const liftY = b * -9 * A;
    const meshCol = mixRgb(C_SLATE, C_CHAMP, b);
    for (let row = 0; row < 4; row++) {
      const baseRowY = lerp(yEpi + 10 * A, ySmas - 6 * A, row / 3) + liftY * (row >= 1 ? 1 : 0.5);
      ctx.beginPath();
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const px = lx + u * lw;
        const droop = Math.sin(u * PI) * sagAmp + Math.sin(u * PI * 3) * (sagAmp * 0.28);
        const py = baseRowY + droop;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(row === 3 ? C_CHAMP : meshCol, 0.42 + b * 0.45);
      ctx.lineWidth = Math.max(1.1, (1.2 + b * 0.9) * A);
      ctx.stroke();
    }
    // Cross elastin diagonal fibers
    for (let col = 0; col < 7; col++) {
      const xA = lx + (col / 6) * lw;
      ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_MINT, b), 0.20 + b * 0.28);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xA, yEpi + 4 * A);
      ctx.lineTo(xA + (col % 2 === 0 ? 14 : -14) * A, ySmas - 4 * A + liftY);
      ctx.stroke();
    }

    // Precision Inverted-Cone HIFU Ultrasonic Beams converging harmlessly through epidermis to SMAS TCP Focal Nodes
    const tcpCount = 5;
    if (b > 0.12) {
      const hA = smoothstep((b - 0.12) / 0.88);
      const activeIdx = Math.floor((timeSec * 2.2) % tcpCount);
      for (let k = 0; k < tcpCount; k++) {
        const fx = lx + lerp(lw * 0.14, lw * 0.86, k / (tcpCount - 1));
        const fy = (k % 2 === 0 ? ySmas - 12 * A : yDerm - 6 * A) + liftY;
        const isFiring = k === activeIdx;

        // Inverted cone beam (passes harmlessly across epidermis!)
        const coneG = ctx.createLinearGradient(fx, topY - 18 * A, fx, fy);
        coneG.addColorStop(0, rgba(C_CHAMP, isFiring ? 0.22 * hA : 0.06 * hA));
        coneG.addColorStop(0.5, rgba(C_CHAMP, isFiring ? 0.34 * hA : 0.08 * hA));
        coneG.addColorStop(1, rgba(C_CHAMP, isFiring ? 0.85 * hA : 0.24 * hA));
        ctx.fillStyle = coneG;
        ctx.beginPath();
        ctx.moveTo(fx - 15 * A, topY - 18 * A);
        ctx.lineTo(fx + 15 * A, topY - 18 * A);
        ctx.lineTo(fx, fy);
        ctx.closePath();
        ctx.fill();

        // Focal TCP Thermal Coagulation Point Node + collagen micro-spark
        drawGlowDot(fx, fy, (isFiring ? 14 : 8.5) * A, C_CHAMP, hA * (isFiring ? 0.95 : 0.65));
        drawDiamond(fx, fy, (isFiring ? 6.5 : 4) * A, C_IVORY, hA * 0.92);
      }
      // Minimalist ultrasonic cartridge bar above epidermis
      rRect(lx + lw * 0.12, topY - 22 * A, lw * 0.76, 8 * A, 4 * A);
      ctx.fillStyle = rgba(C_CHAMP, hA * 0.32);
      ctx.fill();
      ctx.strokeStyle = rgba(C_CHAMP, hA * 0.82);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Crisp Depth Axis Labels along left edge of cross-section
    ctx.font = fontPx(clamp(8.6 * A, 7.8, 9.6), '700');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(C_MINT, 0.92);
    ctx.fillText('표피 0mm', lx + 5 * A, (topY + yEpi) * 0.5);
    ctx.fillStyle = rgba(C_IVORY, 0.82);
    ctx.fillText('진피 3.0mm', lx + 5 * A, (yEpi + yDerm) * 0.5);
    ctx.fillStyle = rgba(C_CHAMP, 0.95);
    ctx.fillText('SMAS 4.5mm', lx + 5 * A, (yDerm + ySmas) * 0.5);

    // Right Panel: Graceful Jawline V-Line Contour Silhouette Lifting Synchronously!
    const rx = lx + lw + 26 * A;
    const rw = 94 * A;
    const jawSag = (1 - b) * 24 * A;

    // Ghost BEFORE sagging baseline
    ctx.beginPath();
    ctx.moveTo(rx + rw * 0.14, topY + 6 * A);
    ctx.quadraticCurveTo(rx + rw * 0.94, cy + 30 * A, rx + rw * 0.24, botY + 2 * A);
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = rgba(C_SLATE, 0.42);
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.setLineDash([]);

    // Live Lifting Champagne-Gold V-Line Silhouette
    ctx.beginPath();
    ctx.moveTo(rx + rw * 0.14, topY + 6 * A);
    ctx.quadraticCurveTo(
      rx + rw * (0.94 - b * 0.14), cy + 6 * A + jawSag,
      rx + rw * 0.24, botY - 22 * A + jawSag
    );
    ctx.strokeStyle = rgba(mixRgb(C_SLATE, C_CHAMP, b), 0.95);
    ctx.lineWidth = Math.max(2.2, 3.0 * A);
    ctx.stroke();

    // Upward lifting chevrons & sparkling collagen stars along V-line (AFTER)
    if (b > 0.2) {
      const lA = smoothstep((b - 0.2) / 0.8);
      for (let c = 0; c < 3; c++) {
        const cy2 = lerp(botY - 26 * A, topY + 34 * A, ((timeSec * 0.45 + c * 0.33) % 1));
        const cx2 = rx + rw * 0.58;
        ctx.strokeStyle = rgba(C_CHAMP, lA * 0.85);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx2 - 6 * A, cy2 + 4 * A);
        ctx.lineTo(cx2, cy2 - 3 * A);
        ctx.lineTo(cx2 + 6 * A, cy2 + 4 * A);
        ctx.stroke();
      }
      drawDiamond(rx + rw * 0.66, cy - 8 * A, 6.5 * A, C_CHAMP, lA * 0.92);
    }

    drawTag(b < 0.5 ? '근막 이완 · 처짐' : '비절개 SMAS 근막 · V라인 리프팅', cx, botY + 14 * A, mixRgb(C_SLATE, C_CHAMP, b), 'center', true);

    ctx.restore();
    drawMechHud(b, C_SLATE, C_CHAMP, b < 0.5 ? 'SMAS 근막 이완' : '비절개 SMAS 탄력 리프트');
    return true;
  }

  return false;
}

const SPECIALTY_FX_SOURCE = drawSpecialtyMotionFx.toString();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { drawSpecialtyMotionFx, SPECIALTY_FX_SOURCE };
}
if (typeof window !== 'undefined') {
  window.drawSpecialtyMotionFx = drawSpecialtyMotionFx;
}
