/* ============================================================================
 * BAREUN KOREAN MEDICINE CLINIC (바른한의원 대전본점)
 * Bespoke 60fps HiDPI Canvas Motion Engine — Extra Editorial Layer
 * 33 Completely Unique Luxury Photo-Overlay Motions across 11 Specialty Clinics:
 *   - Group 1 (Card 05): 11 Acute-Relief / Clinical-Action Motions (relief-*)
 *   - Group 2 (Card 08): 11 Recovery-Finale Motions (finale-*)
 *   - Group 3 (Card 09): 11 Everyday-Empathy Motions (empathy-*)
 * ============================================================================ */

function drawSpecialtyExtraMotionFx(ctx, w, h, type, timeSec, cycleNorm, ms) {
  if (!ctx || !type || !isFinite(w) || !isFinite(h) || w <= 0 || h <= 0) return false;

  // --- Pure Local Utilities (No External Closures, No Template Literals) ---
  var PI = Math.PI;
  var TAU = PI * 2;
  var t = (typeof timeSec === 'number' && isFinite(timeSec)) ? timeSec : 0;
  var S = Math.min(w, h) / 420;
  var cx = w * 0.5;
  var cy = h * 0.5;
  var diag = Math.sqrt(w * w + h * h);

  var clamp = function (v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  };
  var lerp = function (a, b, k) {
    return a + (b - a) * k;
  };
  var mod1 = function (v) {
    var m = v % 1;
    return m < 0 ? m + 1 : m;
  };
  var smoothstep = function (v) {
    var c = clamp(v, 0, 1);
    return c * c * (3 - 2 * c);
  };
  var easeOutCubic = function (v) {
    var c = 1 - clamp(v, 0, 1);
    return 1 - c * c * c;
  };
  var easeInOutSine = function (v) {
    return 0.5 - 0.5 * Math.cos(clamp(v, 0, 1) * PI);
  };
  var mixRgb = function (c1, c2, k) {
    var f = clamp(k, 0, 1);
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * f),
      Math.round(c1[1] + (c2[1] - c1[1]) * f),
      Math.round(c1[2] + (c2[2] - c1[2]) * f)
    ];
  };
  var rgba = function (c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + clamp(a, 0, 1).toFixed(3) + ')';
  };
  var rRect = function (x, y, rw, rh, rad) {
    var r = Math.max(0, Math.min(rad, rw * 0.5, rh * 0.5));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, r);
    ctx.arcTo(x + rw, y + rh, x, y + rh, r);
    ctx.arcTo(x, y + rh, x, y, r);
    ctx.arcTo(x, y, x + rw, y, r);
    ctx.closePath();
  };
  var drawGlowDot = function (x, y, r, col, alpha) {
    var rad = Math.max(0, r);
    if (rad <= 0.35 || alpha <= 0.004) return;
    var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, rgba(col, alpha));
    g.addColorStop(0.4, rgba(col, alpha * 0.44));
    g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, TAU);
    ctx.fill();
  };
  var drawStarGlint = function (x, y, r, col, alpha, rot) {
    var rad = Math.max(0, r);
    if (rad <= 0.35 || alpha <= 0.004) return;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.fillStyle = rgba(col, alpha);
    ctx.beginPath();
    ctx.moveTo(0, -rad);
    ctx.quadraticCurveTo(0, 0, rad * 0.84, 0);
    ctx.quadraticCurveTo(0, 0, 0, rad);
    ctx.quadraticCurveTo(0, 0, -rad * 0.84, 0);
    ctx.quadraticCurveTo(0, 0, 0, -rad);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  var traceEllipse = function (ex, ey, rx, ry, rot, startA, endA, segs) {
    var n = segs || 40;
    var a0 = typeof startA === 'number' ? startA : 0;
    var a1 = typeof endA === 'number' ? endA : TAU;
    var cosR = Math.cos(rot || 0);
    var sinR = Math.sin(rot || 0);
    ctx.beginPath();
    for (var i = 0; i <= n; i++) {
      var ang = a0 + ((a1 - a0) * i) / n;
      var lx = Math.cos(ang) * rx;
      var ly = Math.sin(ang) * ry;
      var px = ex + lx * cosR - ly * sinR;
      var py = ey + lx * sinR + ly * cosR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    if (Math.abs(a1 - a0) >= TAU - 0.001) ctx.closePath();
  };
  var quadPt = function (x0, y0, cx1, cy1, x1, y1, u) {
    var inv = 1 - u;
    return [
      inv * inv * x0 + 2 * inv * u * cx1 + u * u * x1,
      inv * inv * y0 + 2 * inv * u * cy1 + u * u * y1
    ];
  };
  var cubicPt = function (x0, y0, x1, y1, x2, y2, x3, y3, u) {
    var inv = 1 - u;
    var uu = u * u;
    var ii = inv * inv;
    return [
      ii * inv * x0 + 3 * ii * u * x1 + 3 * inv * uu * x2 + uu * u * x3,
      ii * inv * y0 + 3 * ii * u * y1 + 3 * inv * uu * y2 + uu * u * y3
    ];
  };

  // --- Luxury Editorial Palette Tokens ---
  var C_IVORY = [245, 241, 232];
  var C_PEARL = [252, 250, 246];
  var C_GOLD = [212, 175, 55];
  var C_CHAMP = [245, 211, 108];
  var C_AMBER = [245, 158, 11];
  var C_WARM = [251, 191, 36];
  var C_ROSE = [232, 149, 165];
  var C_BLUSH = [246, 192, 206];
  var C_CORAL = [248, 113, 113];
  var C_CRIMSON = [214, 58, 64];
  var C_EMERALD = [16, 185, 129];
  var C_JADE = [52, 211, 153];
  var C_MINT = [110, 231, 183];
  var C_SAGE = [164, 212, 180];
  var C_TURQ = [45, 212, 191];
  var C_CYAN = [56, 189, 248];
  var C_SKY = [125, 211, 252];
  var C_ICE = [186, 230, 253];
  var C_INDIGO = [129, 140, 248];
  var C_SLATE = [148, 163, 184];
  var C_SILVER = [206, 216, 228];

  // ============================================================================
  // GROUP 1 — 11 CARD 05 ACUTE-RELIEF / CLINICAL-ACTION MOTIONS (relief-*)
  // ============================================================================

  // 1. relief-infertility-warmth
  if (type === 'relief-infertility-warmth') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var ox = cx;
    var oy = h * 0.78;
    var breath = 0.5 + 0.5 * Math.sin(t * 1.15);

    // Warm pelvic hearth radial ambient bloom
    var hearthR = Math.max(w * 0.46, h * 0.56);
    var hg = ctx.createRadialGradient(ox, oy, 2, ox, oy, hearthR);
    hg.addColorStop(0, rgba(C_AMBER, 0.24 + breath * 0.08));
    hg.addColorStop(0.38, rgba(C_ROSE, 0.17 + breath * 0.06));
    hg.addColorStop(0.75, rgba(C_CHAMP, 0.06));
    hg.addColorStop(1, rgba(C_ROSE, 0));
    ctx.fillStyle = hg;
    ctx.fillRect(0, 0, w, h);

    // 5 concentric pelvic-warmth thermal rings expanding softly from lower-center
    for (var i = 0; i < 5; i++) {
      var p = mod1(t * 0.24 + i * 0.2);
      var ep = easeOutCubic(p);
      var rx = lerp(18 * S, w * 0.44, ep);
      var ry = lerp(11 * S, h * 0.36, ep);
      var ringY = oy - ep * h * 0.12;
      var fade = Math.sin(p * PI) * (1 - p * 0.35);
      var col = i % 2 === 0 ? mixRgb(C_ROSE, C_CHAMP, p) : mixRgb(C_AMBER, C_ROSE, p);

      traceEllipse(ox, ringY, rx, ry, 0, 0, TAU, 48);
      ctx.strokeStyle = rgba(col, fade * 0.20);
      ctx.lineWidth = Math.max(3.5, 6.5 * S);
      ctx.stroke();

      traceEllipse(ox, ringY, rx, ry, 0, 0, TAU, 48);
      ctx.strokeStyle = rgba(mixRgb(col, C_PEARL, 0.32), fade * 0.48);
      ctx.lineWidth = Math.max(0.9, 1.35 * S);
      ctx.stroke();
    }

    // Gentle cradling rose-gold lower crescent arc
    traceEllipse(ox, oy + 4 * S, w * 0.24, h * 0.14, 0, PI * 0.12, PI * 0.88, 32);
    ctx.strokeStyle = rgba(C_CHAMP, 0.22 + breath * 0.12);
    ctx.lineWidth = Math.max(1.0, 1.4 * S);
    ctx.stroke();

    // 22 rising golden blood-flow motes along delicate warm capillary drifts
    for (var m = 0; m < 22; m++) {
      var mp = mod1(t * (0.095 + (m % 5) * 0.018) + m * 0.137);
      var spread = ((m * 0.381966) % 1) * 2 - 1;
      var mx = ox + spread * w * (0.14 + mp * 0.34) + Math.sin(t * 1.4 + m * 1.9) * 10 * S;
      var my = lerp(h * 0.90, h * 0.12, easeOutCubic(mp));
      var mf = Math.sin(mp * PI);
      var mCol = m % 2 === 0 ? C_CHAMP : C_WARM;
      var mr = (2.8 + (m % 3) * 1.4) * S;

      // Delicate warm wake trail
      var tg = ctx.createLinearGradient(mx, my, mx, my + 18 * S);
      tg.addColorStop(0, rgba(mCol, mf * 0.38));
      tg.addColorStop(1, rgba(mCol, 0));
      ctx.strokeStyle = tg;
      ctx.lineWidth = Math.max(0.8, 1.2 * S);
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx - Math.sin(t * 1.4 + m * 1.9) * 3 * S, my + 18 * S);
      ctx.stroke();

      drawGlowDot(mx, my, mr * 2.8, mCol, mf * 0.42);
      ctx.fillStyle = rgba(C_PEARL, mf * 0.68);
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(0.8, mr * 0.42), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 2. relief-cold-capillary
  if (type === 'relief-cold-capillary') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var thawWave = 0.5 + 0.5 * Math.sin(t * 0.95);
    var rootX = cx;
    var rootY = h * 0.94;

    // Faint icy-cyan corner frost receding as warm microvascular glow rises
    var frostAlpha = 0.16 - thawWave * 0.06;
    var corners = [
      [0, 0],
      [w, 0],
      [0, h * 0.48],
      [w, h * 0.48]
    ];
    for (var c = 0; c < corners.length; c++) {
      var fg = ctx.createRadialGradient(corners[c][0], corners[c][1], 2, corners[c][0], corners[c][1], Math.min(w, h) * 0.46);
      fg.addColorStop(0, rgba(C_ICE, frostAlpha));
      fg.addColorStop(0.55, rgba(C_CYAN, frostAlpha * 0.35));
      fg.addColorStop(1, rgba(C_ICE, 0));
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, w, h);
    }

    // Warm base hearth glow at capillary origin
    drawGlowDot(rootX, rootY, Math.min(w, h) * 0.36, C_AMBER, 0.24 + thawWave * 0.08);

    // 7 branching amber-gold microvascular light filaments radiating to all corners
    var branches = [
      [0.06, 0.18, 0.28, 0.72, 0.18, 0.44],
      [0.20, 0.08, 0.36, 0.68, 0.26, 0.34],
      [0.37, 0.07, 0.45, 0.66, 0.40, 0.32],
      [0.50, 0.06, 0.50, 0.62, 0.51, 0.30],
      [0.63, 0.07, 0.55, 0.66, 0.60, 0.32],
      [0.80, 0.08, 0.64, 0.68, 0.74, 0.34],
      [0.94, 0.18, 0.72, 0.72, 0.82, 0.44]
    ];

    for (var b = 0; b < branches.length; b++) {
      var br = branches[b];
      var sway = Math.sin(t * 0.7 + b * 1.1) * 7 * S;
      var ex = w * br[0] + sway;
      var ey = h * br[1];
      var c1x = w * br[2] + sway * 0.35;
      var c1y = h * br[3];
      var c2x = w * br[4] + sway * 0.7;
      var c2y = h * br[5];

      // Main luminous microvascular trunk
      var vg = ctx.createLinearGradient(rootX, rootY, ex, ey);
      vg.addColorStop(0, rgba(C_AMBER, 0.46));
      vg.addColorStop(0.58, rgba(C_CHAMP, 0.32));
      vg.addColorStop(1, rgba(C_GOLD, 0.06));
      ctx.strokeStyle = vg;
      ctx.lineWidth = Math.max(1.0, 1.5 * S);
      ctx.beginPath();
      ctx.moveTo(rootX, rootY);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.stroke();

      // Secondary capillary fork twig branching off at u = 0.54
      var forkBase = cubicPt(rootX, rootY, c1x, c1y, c2x, c2y, ex, ey, 0.54);
      var dir = b < 3 ? -1 : (b > 3 ? 1 : (Math.sin(t * 0.5) >= 0 ? 1 : -1));
      var twigEx = forkBase[0] + dir * w * 0.11;
      var twigEy = forkBase[1] - h * 0.16;
      var twigCx = forkBase[0] + dir * w * 0.04;
      var twigCy = forkBase[1] - h * 0.09;
      ctx.strokeStyle = rgba(C_CHAMP, 0.22);
      ctx.lineWidth = Math.max(0.7, 0.95 * S);
      ctx.beginPath();
      ctx.moveTo(forkBase[0], forkBase[1]);
      ctx.quadraticCurveTo(twigCx, twigCy, twigEx, twigEy);
      ctx.stroke();

      // Traveling warm perfusion light bead along trunk
      var pu = mod1(t * 0.34 + b * 0.143);
      var pt = cubicPt(rootX, rootY, c1x, c1y, c2x, c2y, ex, ey, pu);
      var pFade = Math.sin(pu * PI);
      drawGlowDot(pt[0], pt[1], 11 * S, C_WARM, pFade * 0.56);
      ctx.fillStyle = rgba(C_PEARL, pFade * 0.78);
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], Math.max(1.1, 1.6 * S), 0, TAU);
      ctx.fill();

      // Capillary tip warming sparkle thawing corner frost
      var tipGlow = 0.45 + 0.55 * Math.sin(t * 2.1 - b * 0.9);
      var tipCol = mixRgb(C_ICE, C_CHAMP, smoothstep(0.35 + 0.65 * tipGlow));
      drawGlowDot(ex, ey, 9 * S, tipCol, 0.34 * tipGlow);
      drawStarGlint(twigEx, twigEy, 4.5 * S * tipGlow, C_CHAMP, 0.44 * tipGlow, t * 0.5 + b);
    }

    // 10 tiny thawing frost flecks near top edges shifting icy-blue to warm amber
    for (var k = 0; k < 10; k++) {
      var kp = mod1(t * 0.15 + k * 0.17);
      var kx = w * (0.06 + ((k * 0.197) % 0.88));
      var ky = h * (0.06 + (k % 3) * 0.08) + kp * 18 * S;
      var kFade = Math.sin(kp * PI);
      var kCol = mixRgb(C_ICE, C_CHAMP, smoothstep(kp));
      drawStarGlint(kx, ky, (3.2 + (k % 2) * 1.4) * S, kCol, kFade * 0.48, t * 0.6 + k);
    }
    ctx.restore();
    return true;
  }

  // 3. relief-traffic-stasis
  if (type === 'relief-traffic-stasis') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Gentle vertical spine curve coordinates
    var spineX = function (u) {
      return cx + Math.sin(u * PI * 1.6 + t * 0.55) * 14 * S;
    };
    var spineY = function (u) {
      return lerp(h * 0.88, h * 0.12, u);
    };

    // Soft emerald-gold clearing aura along upper spine
    var auraG = ctx.createRadialGradient(cx, h * 0.36, 4, cx, h * 0.44, Math.min(w, h) * 0.52);
    auraG.addColorStop(0, rgba(C_EMERALD, 0.14));
    auraG.addColorStop(0.55, rgba(C_CHAMP, 0.08));
    auraG.addColorStop(1, rgba(C_EMERALD, 0));
    ctx.fillStyle = auraG;
    ctx.fillRect(0, 0, w, h);

    // Central spine alignment curve with gentle decompressed vertebral ticks
    ctx.beginPath();
    for (var s = 0; s <= 24; s++) {
      var su = s / 24;
      var sx = spineX(su);
      var sy = spineY(su);
      if (s === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    var sg = ctx.createLinearGradient(0, h * 0.88, 0, h * 0.12);
    sg.addColorStop(0, rgba(C_CRIMSON, 0.20));
    sg.addColorStop(0.45, rgba(C_CHAMP, 0.36));
    sg.addColorStop(1, rgba(C_MINT, 0.42));
    ctx.strokeStyle = sg;
    ctx.lineWidth = Math.max(1.1, 1.5 * S);
    ctx.stroke();

    for (var v = 1; v <= 7; v++) {
      var vu = v / 8;
      var vx = spineX(vu);
      var vy = spineY(vu) - Math.sin(t * 1.3 + v * 0.4) * 2.5 * S;
      var vCol = mixRgb(C_CORAL, C_MINT, smoothstep(vu));
      ctx.strokeStyle = rgba(vCol, 0.34);
      ctx.lineWidth = Math.max(0.9, 1.2 * S);
      ctx.beginPath();
      ctx.moveTo(vx - 7 * S, vy);
      ctx.lineTo(vx + 7 * S, vy);
      ctx.stroke();
    }

    // 3 paired emerald-gold laminar decompression arcs sweeping symmetrically outward
    for (var a = 0; a < 3; a++) {
      var spreadX = (34 + a * 34) * S;
      var phaseOff = a * 0.33;
      for (var side = -1; side <= 1; side += 2) {
        ctx.beginPath();
        for (var j = 0; j <= 20; j++) {
          var ju = j / 20;
          var bulge = Math.sin(ju * PI);
          var ax = spineX(ju) + side * (12 * S + spreadX * bulge);
          var ay = spineY(ju);
          if (j === 0) ctx.moveTo(ax, ay);
          else ctx.lineTo(ax, ay);
        }
        var ag = ctx.createLinearGradient(0, h * 0.86, 0, h * 0.14);
        ag.addColorStop(0, rgba(C_GOLD, 0.04));
        ag.addColorStop(0.45, rgba(C_EMERALD, 0.28 - a * 0.05));
        ag.addColorStop(0.75, rgba(C_CHAMP, 0.26 - a * 0.04));
        ag.addColorStop(1, rgba(C_MINT, 0.04));
        ctx.strokeStyle = ag;
        ctx.lineWidth = Math.max(0.9, (1.5 - a * 0.25) * S);
        ctx.stroke();

        // Gliding decompression light bead on laminar arc
        var lu = mod1(t * 0.30 + phaseOff + (side > 0 ? 0.5 : 0));
        var lBulge = Math.sin(lu * PI);
        var lx = spineX(lu) + side * (12 * S + spreadX * lBulge);
        var ly = spineY(lu);
        var lFade = Math.sin(lu * PI);
        drawGlowDot(lx, ly, 9 * S, mixRgb(C_CHAMP, C_MINT, lu), lFade * 0.48);
      }
    }

    // 20 crimson stasis motes dissolving upward into clear emerald-gold motes
    for (var p = 0; p < 20; p++) {
      var pu = mod1(t * (0.14 + (p % 4) * 0.025) + p * 0.113);
      var pSide = p % 2 === 0 ? -1 : 1;
      var lane = (0.25 + (p % 5) * 0.18);
      var radialSpread = Math.sin(pu * PI) * (16 + lane * 86) * S;
      var px = spineX(pu) + pSide * radialSpread * smoothstep(pu * 1.3) + Math.sin(t * 2.2 + p) * 5 * S * (1 - pu);
      var py = spineY(pu);
      var pFade = Math.sin(pu * PI);
      var col1 = mixRgb(C_CRIMSON, C_CHAMP, smoothstep((pu - 0.18) / 0.36));
      var pCol = mixRgb(col1, C_MINT, smoothstep((pu - 0.52) / 0.38));
      var pr = lerp(3.4, 2.0, pu) * S;

      drawGlowDot(px, py, pr * 2.9, pCol, pFade * 0.44);
      ctx.fillStyle = rgba(mixRgb(pCol, C_PEARL, pu * 0.5), pFade * 0.65);
      ctx.beginPath();
      ctx.arc(px, py, Math.max(0.8, pr * 0.48), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 4. relief-headache-temple
  if (type === 'relief-headache-temple') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    // Smooth rhythmic unwinding cycle (tension -> calm serenity)
    var relax = easeInOutSine(0.5 + 0.5 * Math.sin(t * 0.82 - PI * 0.35));
    var tension = 1 - relax;

    // Asymmetric upper-left & upper-right coral tension rings smoothly unwinding
    var temples = [
      { x: w * 0.21, y: h * 0.28, rBase: 30 * S, freq: 7, dir: 1 },
      { x: w * 0.79, y: h * 0.23, rBase: 26 * S, freq: 6, dir: -1 }
    ];
    for (var ti = 0; ti < temples.length; ti++) {
      var tp = temples[ti];
      drawGlowDot(tp.x, tp.y, tp.rBase * 2.1, mixRgb(C_CORAL, C_SKY, relax), 0.16 + tension * 0.14);
      for (var ring = 0; ring < 3; ring++) {
        var rScale = 0.65 + ring * 0.42 + relax * 0.25;
        var rad = tp.rBase * rScale;
        var jagAmp = (5.8 - ring * 1.1) * S * tension;
        var rCol = mixRgb(C_CORAL, C_SKY, smoothstep(relax));
        var rAlpha = (0.42 - ring * 0.10) * (0.35 + tension * 0.65);
        ctx.beginPath();
        var segs = 42;
        for (var k = 0; k <= segs; k++) {
          var ang = (k / segs) * TAU;
          var jagged = Math.sin(ang * tp.freq + t * 2.8 * tp.dir + ring * 1.4) * jagAmp
            + Math.cos(ang * (tp.freq + 3) - t * 2.1) * jagAmp * 0.45;
          var rr = rad + jagged;
          var rx = tp.x + Math.cos(ang) * rr;
          var ry = tp.y + Math.sin(ang) * rr * (0.86 + relax * 0.14);
          if (k === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.strokeStyle = rgba(rCol, rAlpha);
        ctx.lineWidth = Math.max(0.85, (1.45 - ring * 0.25) * S);
        ctx.stroke();
      }
    }

    // Two serene parallel sky-blue & champagne-gold alpha waves sweeping calmly across mid-frame
    var waves = [
      { y: h * 0.50, col: C_SKY, phase: 0, amp: 14 * S },
      { y: h * 0.63, col: C_CHAMP, phase: 0.75, amp: 12 * S }
    ];
    for (var wi = 0; wi < waves.length; wi++) {
      var wv = waves[wi];
      var waveAlpha = 0.28 + relax * 0.34;
      var ampNow = wv.amp * (0.55 + relax * 0.45);

      // Soft translucent wave ribbon halo
      var wg = ctx.createLinearGradient(0, wv.y - ampNow * 2, 0, wv.y + ampNow * 2);
      wg.addColorStop(0, rgba(wv.col, 0));
      wg.addColorStop(0.5, rgba(wv.col, waveAlpha * 0.30));
      wg.addColorStop(1, rgba(wv.col, 0));
      ctx.beginPath();
      for (var x = 0; x <= 32; x++) {
        var ux = x / 32;
        var px = w * ux;
        var py = wv.y + Math.sin(ux * PI * 3.0 - t * 1.5 + wv.phase) * ampNow;
        if (x === 0) ctx.moveTo(px, py - 10 * S);
        else ctx.lineTo(px, py - 10 * S);
      }
      for (var x2 = 32; x2 >= 0; x2--) {
        var ux2 = x2 / 32;
        var px2 = w * ux2;
        var py2 = wv.y + Math.sin(ux2 * PI * 3.0 - t * 1.5 + wv.phase) * ampNow;
        ctx.lineTo(px2, py2 + 10 * S);
      }
      ctx.closePath();
      ctx.fillStyle = wg;
      ctx.fill();

      // Crisp specular alpha wave filament
      ctx.beginPath();
      for (var j = 0; j <= 40; j++) {
        var uj = j / 40;
        var jx = w * uj;
        var jy = wv.y + Math.sin(uj * PI * 3.0 - t * 1.5 + wv.phase) * ampNow;
        if (j === 0) ctx.moveTo(jx, jy);
        else ctx.lineTo(jx, jy);
      }
      ctx.strokeStyle = rgba(mixRgb(wv.col, C_PEARL, 0.25), waveAlpha);
      ctx.lineWidth = Math.max(1.1, 1.65 * S);
      ctx.stroke();

      // Gliding coherence light node along alpha wave
      var nu = mod1(t * 0.22 + wi * 0.48);
      var nx = w * nu;
      var ny = wv.y + Math.sin(nu * PI * 3.0 - t * 1.5 + wv.phase) * ampNow;
      var nFade = Math.sin(nu * PI);
      drawGlowDot(nx, ny, 14 * S, wv.col, nFade * (0.35 + relax * 0.30));
      drawStarGlint(nx, ny, 5.5 * S, C_PEARL, nFade * 0.65, t * 0.5);
    }
    ctx.restore();
    return true;
  }

  // 5. relief-chuna-fascia
  if (type === 'relief-chuna-fascia') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Fine vertical symmetry hairline at center
    var axisG = ctx.createLinearGradient(0, h * 0.14, 0, h * 0.86);
    axisG.addColorStop(0, rgba(C_CHAMP, 0));
    axisG.addColorStop(0.5, rgba(C_CHAMP, 0.28));
    axisG.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = axisG;
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.14);
    ctx.lineTo(cx, h * 0.86);
    ctx.stroke();

    // 4 paired horizontal myofascial release ribbons expanding symmetrically outward
    var rows = [0.28, 0.43, 0.57, 0.72];
    for (var r = 0; r < rows.length; r++) {
      var baseY = h * rows[r];
      var rp = mod1(t * 0.26 + r * 0.25);
      var ep = easeOutCubic(rp);
      var span = lerp(12 * S, w * 0.47, ep);
      var fade = Math.sin(rp * PI);
      var rCol = r % 2 === 0 ? C_JADE : C_CHAMP;
      var waveBow = Math.sin(t * 1.1 + r * 1.3) * 8 * S;

      for (var side = -1; side <= 1; side += 2) {
        var endX = cx + side * span;
        var midX = cx + side * span * 0.52;
        var ribH = (9 + (r % 2) * 3) * S * (0.7 + 0.3 * fade);

        // Translucent myofascial release ribbon fill
        var rg = ctx.createLinearGradient(cx, baseY, endX, baseY);
        rg.addColorStop(0, rgba(C_CHAMP, 0.04));
        rg.addColorStop(0.45, rgba(rCol, fade * 0.22));
        rg.addColorStop(0.88, rgba(C_MINT, fade * 0.28));
        rg.addColorStop(1, rgba(C_MINT, 0));
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(cx, baseY - ribH * 0.35);
        ctx.quadraticCurveTo(midX, baseY + waveBow - ribH * 0.65, endX, baseY - ribH * 0.15);
        ctx.lineTo(endX, baseY + ribH * 0.15);
        ctx.quadraticCurveTo(midX, baseY + waveBow + ribH * 0.65, cx, baseY + ribH * 0.35);
        ctx.closePath();
        ctx.fill();

        // Crisp luminous fascial thread along ribbon spine
        ctx.strokeStyle = rgba(mixRgb(rCol, C_PEARL, 0.3), fade * 0.56);
        ctx.lineWidth = Math.max(0.95, 1.35 * S);
        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.quadraticCurveTo(midX, baseY + waveBow, endX, baseY);
        ctx.stroke();

        // Glowing jade-gold tension-drop diamond node sliding outward
        var nodePt = quadPt(cx, baseY, midX, baseY + waveBow, endX, baseY, 0.78);
        var nodeCol = mixRgb(C_AMBER, C_JADE, smoothstep(rp));
        var dSize = (5.5 + fade * 3.5) * S;
        drawGlowDot(nodePt[0], nodePt[1], dSize * 2.5, nodeCol, fade * 0.48);

        // Crisp geometric diamond outline
        ctx.strokeStyle = rgba(C_CHAMP, fade * 0.68);
        ctx.lineWidth = Math.max(0.9, 1.15 * S);
        ctx.beginPath();
        ctx.moveTo(nodePt[0], nodePt[1] - dSize);
        ctx.lineTo(nodePt[0] + dSize * 0.85, nodePt[1]);
        ctx.lineTo(nodePt[0], nodePt[1] + dSize);
        ctx.lineTo(nodePt[0] - dSize * 0.85, nodePt[1]);
        ctx.closePath();
        ctx.stroke();

        drawStarGlint(nodePt[0], nodePt[1], dSize * 0.75, C_PEARL, fade * 0.74, 0);
      }
    }
    ctx.restore();
    return true;
  }

  // 6. relief-sono-echo
  if (type === 'relief-sono-echo') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var probeX = cx;
    var probeY = h * 0.05;
    var tx = cx + Math.sin(t * 0.52) * 10 * S;
    var ty = cy + 12 * S + Math.cos(t * 0.44) * 5 * S;

    // Subtle ultrasound sector field arcs radiating from upper probe
    var sectorHalf = 0.56;
    var maxFanR = h * 0.86;
    for (var fr = 1; fr <= 4; fr++) {
      var rad = maxFanR * (fr * 0.23);
      ctx.strokeStyle = rgba(C_CYAN, 0.11 + (fr === 3 ? 0.07 : 0));
      ctx.lineWidth = Math.max(0.75, 0.95 * S);
      ctx.beginPath();
      ctx.arc(probeX, probeY, rad, PI * 0.5 - sectorHalf, PI * 0.5 + sectorHalf);
      ctx.stroke();
    }

    // Sweeping translucent acoustic scan beam
    var sweepAng = PI * 0.5 + Math.sin(t * 1.15) * (sectorHalf * 0.82);
    var beamSpread = 0.14;
    var bg = ctx.createRadialGradient(probeX, probeY, 4, probeX, probeY, maxFanR);
    bg.addColorStop(0, rgba(C_CYAN, 0.18));
    bg.addColorStop(0.65, rgba(C_EMERALD, 0.08));
    bg.addColorStop(1, rgba(C_CYAN, 0));
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(probeX, probeY);
    ctx.arc(probeX, probeY, maxFanR, sweepAng - beamSpread, sweepAng + beamSpread);
    ctx.closePath();
    ctx.fill();

    // 5 high-frequency cyan-emerald acoustic ripples converging inward to target lock
    for (var i = 0; i < 5; i++) {
      var p = mod1(t * 0.42 + i * 0.2);
      var radIn = lerp(Math.min(w, h) * 0.34, 7 * S, easeOutCubic(p));
      var fade = Math.sin(p * PI);
      var col = mixRgb(C_CYAN, C_MINT, p);
      ctx.strokeStyle = rgba(col, fade * 0.46);
      ctx.lineWidth = Math.max(0.9, (1.6 - p * 0.6) * S);
      ctx.beginPath();
      ctx.arc(tx, ty, radIn, 0, TAU);
      ctx.stroke();
    }

    // Illuminated precision crosshair target lock ring
    var lockR = 26 * S;
    var lockBreath = 1 + 0.05 * Math.sin(t * 3.0);
    drawGlowDot(tx, ty, lockR * 1.8, C_TURQ, 0.24);

    // Rotating segmented outer ring
    for (var seg = 0; seg < 4; seg++) {
      var sa = t * 0.45 + seg * (PI * 0.5);
      ctx.strokeStyle = rgba(C_CYAN, 0.58);
      ctx.lineWidth = Math.max(1.1, 1.5 * S);
      ctx.beginPath();
      ctx.arc(tx, ty, lockR * lockBreath, sa + 0.24, sa + PI * 0.5 - 0.24);
      ctx.stroke();
    }

    // Inner precision crosshair ticks
    ctx.strokeStyle = rgba(C_MINT, 0.72);
    ctx.lineWidth = Math.max(0.9, 1.15 * S);
    var tickIn = 9 * S;
    var tickOut = 18 * S;
    ctx.beginPath();
    ctx.moveTo(tx - tickOut, ty); ctx.lineTo(tx - tickIn, ty);
    ctx.moveTo(tx + tickIn, ty); ctx.lineTo(tx + tickOut, ty);
    ctx.moveTo(tx, ty - tickOut); ctx.lineTo(tx, ty - tickIn);
    ctx.moveTo(tx, ty + tickIn); ctx.lineTo(tx, ty + tickOut);
    ctx.stroke();

    // Fine inner ring & glowing core
    ctx.strokeStyle = rgba(C_PEARL, 0.62);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.arc(tx, ty, 6.5 * S, 0, TAU);
    ctx.stroke();
    drawGlowDot(tx, ty, 8 * S, C_MINT, 0.75);
    ctx.fillStyle = rgba(C_PEARL, 0.92);
    ctx.beginPath();
    ctx.arc(tx, ty, Math.max(1.4, 2.0 * S), 0, TAU);
    ctx.fill();

    ctx.restore();
    return true;
  }

  // 7. relief-knee-effusion
  if (type === 'relief-knee-effusion') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var drainPulse = 0.5 + 0.5 * Math.sin(t * 0.9);

    // Murky blue-gray lower effusion haze gently lifting & thinning
    var hazeTop = h * (0.68 + drainPulse * 0.06);
    var hg = ctx.createLinearGradient(0, hazeTop - 28 * S, 0, h);
    hg.addColorStop(0, rgba(C_SLATE, 0));
    hg.addColorStop(0.5, rgba([118, 146, 174], 0.19 - drainPulse * 0.05));
    hg.addColorStop(1, rgba(C_SLATE, 0.24 - drainPulse * 0.06));
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (var i = 0; i <= 18; i++) {
      var hx = (w * i) / 18;
      var hy = hazeTop + Math.sin(t * 1.2 + i * 0.6) * 8 * S;
      ctx.lineTo(hx, hy);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Twin curved articular cushion arcs near mid-frame with golden-mint cushion glow
    var jointY = h * 0.50;
    var arcSpan = Math.min(w * 0.34, 150 * S);
    var gap = (15 + drainPulse * 5) * S;

    // Cushion glow between arcs
    drawGlowDot(cx, jointY, arcSpan * 0.75, C_MINT, 0.16 + drainPulse * 0.08);

    // Upper articular arc (curving gently downward)
    ctx.strokeStyle = rgba(C_CHAMP, 0.54);
    ctx.lineWidth = Math.max(1.3, 2.0 * S);
    ctx.beginPath();
    ctx.moveTo(cx - arcSpan, jointY - gap - 18 * S);
    ctx.quadraticCurveTo(cx, jointY - gap + 12 * S, cx + arcSpan, jointY - gap - 18 * S);
    ctx.stroke();

    // Lower articular arc (curving gently upward)
    ctx.strokeStyle = rgba(C_MINT, 0.54);
    ctx.lineWidth = Math.max(1.3, 2.0 * S);
    ctx.beginPath();
    ctx.moveTo(cx - arcSpan, jointY + gap + 18 * S);
    ctx.quadraticCurveTo(cx, jointY + gap - 12 * S, cx + arcSpan, jointY + gap + 18 * S);
    ctx.stroke();

    // Twin curved lateral lymphatic drainage flow lines sweeping around the joint
    for (var side = -1; side <= 1; side += 2) {
      var lx0 = cx + side * w * 0.16;
      var lcx = cx + side * w * 0.39;
      var lx1 = cx + side * w * 0.26;
      var lg = ctx.createLinearGradient(0, h * 0.88, 0, h * 0.12);
      lg.addColorStop(0, rgba(C_SLATE, 0.16));
      lg.addColorStop(0.5, rgba(C_EMERALD, 0.32));
      lg.addColorStop(1, rgba(C_CHAMP, 0.06));
      ctx.strokeStyle = lg;
      ctx.lineWidth = Math.max(1.0, 1.35 * S);
      ctx.beginPath();
      ctx.moveTo(lx0, h * 0.88);
      ctx.quadraticCurveTo(lcx, h * 0.50, lx1, h * 0.12);
      ctx.stroke();
    }

    // 24 shimmering lymphatic clearance particles lifting from lower haze to emerald-gold
    for (var p = 0; p < 24; p++) {
      var pu = mod1(t * (0.14 + (p % 4) * 0.028) + p * 0.107);
      var pSide = p % 2 === 0 ? -1 : 1;
      var spread = 0.72 + (p % 3) * 0.22;
      var pt = quadPt(
        cx + pSide * w * 0.15 * spread, h * 0.90,
        cx + pSide * w * 0.38 * spread, h * 0.50,
        cx + pSide * w * 0.24 * spread, h * 0.10,
        pu
      );
      var px = pt[0] + Math.sin(t * 1.8 + p * 1.4) * 5 * S;
      var py = pt[1];
      var pf = Math.sin(pu * PI);
      var colA = mixRgb(C_SLATE, C_EMERALD, smoothstep((pu - 0.12) / 0.42));
      var pCol = mixRgb(colA, C_CHAMP, smoothstep((pu - 0.55) / 0.4));
      var pr = (2.6 + (p % 3) * 1.1) * S;

      drawGlowDot(px, py, pr * 2.8, pCol, pf * 0.48);
      if (pu > 0.48 && p % 3 === 0) {
        drawStarGlint(px, py, pr * 1.35, C_PEARL, pf * 0.62, t * 0.4 + p);
      } else {
        ctx.fillStyle = rgba(mixRgb(pCol, C_PEARL, 0.35), pf * 0.68);
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.8, pr * 0.45), 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
    return true;
  }

  // 8. relief-gastric-calm
  if (type === 'relief-gastric-calm') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Faint rising warm amber embers at bottom getting hushed by descending waves
    var emberQuiet = 0.5 + 0.5 * Math.sin(t * 0.9);
    var bottomG = ctx.createRadialGradient(cx, h * 0.96, 4, cx, h * 0.96, w * 0.45);
    bottomG.addColorStop(0, rgba(C_AMBER, 0.16 - emberQuiet * 0.05));
    bottomG.addColorStop(0.6, rgba(C_CORAL, 0.08 - emberQuiet * 0.03));
    bottomG.addColorStop(1, rgba(C_AMBER, 0));
    ctx.fillStyle = bottomG;
    ctx.fillRect(0, 0, w, h);

    for (var e = 0; e < 14; e++) {
      var ep = mod1(t * (0.13 + (e % 3) * 0.03) + e * 0.17);
      var ex = cx + (((e * 0.317) % 1) - 0.5) * w * 0.68 + Math.sin(t * 2.1 + e * 1.7) * 9 * S;
      var ey = lerp(h * 0.96, h * 0.58, ep);
      var ef = Math.sin(ep * PI) * (1 - ep * 0.55);
      var eCol = mixRgb(C_AMBER, C_MINT, smoothstep((ep - 0.45) / 0.45));
      drawGlowDot(ex, ey, (4.5 + (e % 3) * 1.5) * S, eCol, ef * 0.42);
    }

    // 4 velvety botanical-mint & champagne-gold mucosal shield waves gliding downward
    for (var wv = 0; wv < 4; wv++) {
      var wp = mod1(t * 0.19 + wv * 0.25);
      var baseY = lerp(h * 0.08, h * 0.86, wp);
      var wFade = Math.sin(wp * PI);
      var col = wv % 2 === 0 ? C_MINT : C_CHAMP;
      var bandH = 38 * S;

      var wg = ctx.createLinearGradient(0, baseY - bandH, 0, baseY + bandH * 0.6);
      wg.addColorStop(0, rgba(col, 0));
      wg.addColorStop(0.55, rgba(col, wFade * 0.22));
      wg.addColorStop(0.85, rgba(C_SAGE, wFade * 0.14));
      wg.addColorStop(1, rgba(col, 0));

      ctx.beginPath();
      ctx.moveTo(0, baseY - bandH);
      for (var i = 0; i <= 20; i++) {
        var ux = i / 20;
        var px = w * ux;
        var crest = Math.sin(ux * PI * 2.2 + t * 1.1 + wv * 1.5) * 11 * S;
        ctx.lineTo(px, baseY + crest);
      }
      ctx.lineTo(w, baseY - bandH);
      ctx.closePath();
      ctx.fillStyle = wg;
      ctx.fill();

      // Velvety luminous mucosal crest highlight
      ctx.beginPath();
      for (var j = 0; j <= 24; j++) {
        var ux2 = j / 24;
        var px2 = w * ux2;
        var crest2 = Math.sin(ux2 * PI * 2.2 + t * 1.1 + wv * 1.5) * 11 * S;
        if (j === 0) ctx.moveTo(px2, baseY + crest2);
        else ctx.lineTo(px2, baseY + crest2);
      }
      ctx.strokeStyle = rgba(mixRgb(col, C_PEARL, 0.35), wFade * 0.52);
      ctx.lineWidth = Math.max(1.0, 1.5 * S);
      ctx.stroke();
    }

    // 14 calm descending botanical dewdrop motes
    for (var d = 0; d < 14; d++) {
      var dp = mod1(t * (0.11 + (d % 4) * 0.02) + d * 0.21);
      var dx = w * (0.10 + ((d * 0.271) % 0.80)) + Math.sin(t * 0.9 + d) * 8 * S;
      var dy = lerp(h * 0.10, h * 0.84, dp);
      var df = Math.sin(dp * PI);
      drawGlowDot(dx, dy, 6.5 * S, d % 2 === 0 ? C_MINT : C_CHAMP, df * 0.42);
    }
    ctx.restore();
    return true;
  }

  // 9. relief-rhinitis-decongest
  if (type === 'relief-rhinitis-decongest') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var openBreath = easeInOutSine(0.5 + 0.5 * Math.sin(t * 0.85));

    // Twin congested coral rings softly contracting on left/right periphery
    var sides = [-1, 1];
    for (var si = 0; si < 2; si++) {
      var side = sides[si];
      var rx = cx + side * w * lerp(0.24, 0.34, openBreath);
      var ry = cy + side * 6 * S;
      var baseR = lerp(38 * S, 18 * S, openBreath);
      var ringAlpha = lerp(0.42, 0.16, openBreath);
      drawGlowDot(rx, ry, baseR * 1.8, C_CORAL, ringAlpha * 0.55);

      for (var k = 0; k < 2; k++) {
        traceEllipse(rx, ry, baseR * (0.72 + k * 0.34), baseR * (0.94 + k * 0.32), side * 0.15, 0, TAU, 36);
        ctx.strokeStyle = rgba(mixRgb(C_CORAL, C_ROSE, k * 0.5), ringAlpha * (1 - k * 0.35));
        ctx.lineWidth = Math.max(0.9, (1.5 - k * 0.4) * S);
        ctx.stroke();
      }
    }

    // 5 silky turquoise-aqua laminar airflow ribbons sweeping smoothly across center
    for (var f = 0; f < 5; f++) {
      var laneOff = (f - 2) * (16 + openBreath * 9) * S;
      var fCol = f % 2 === 0 ? C_TURQ : C_SKY;
      var ribA = 0.24 + openBreath * 0.22 - Math.abs(f - 2) * 0.04;

      // Soft ribbon stream glow
      ctx.beginPath();
      for (var i = 0; i <= 28; i++) {
        var u = i / 28;
        var px = w * u;
        var pinch = 1 - 0.38 * (1 - openBreath) * Math.exp(-Math.pow((u - 0.5) * 4.2, 2));
        var py = cy + laneOff * pinch + Math.sin(u * PI * 2.2 - t * 2.2 + f * 0.65) * 9 * S;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(fCol, ribA * 0.42);
      ctx.lineWidth = Math.max(4.0, 8.5 * S);
      ctx.stroke();

      // Crisp aqua specular airflow filament
      ctx.strokeStyle = rgba(mixRgb(fCol, C_PEARL, 0.38), ribA);
      ctx.lineWidth = Math.max(0.95, 1.45 * S);
      ctx.stroke();
    }

    // 18 bright laminar oxygen micro-streaks gliding smoothly left-to-right
    for (var m = 0; m < 18; m++) {
      var mp = mod1(t * (0.32 + (m % 4) * 0.06) + m * 0.157);
      var mLane = ((m % 5) - 2) * (15 + openBreath * 8) * S;
      var pinchM = 1 - 0.36 * (1 - openBreath) * Math.exp(-Math.pow((mp - 0.5) * 4.2, 2));
      var mx = w * mp;
      var my = cy + mLane * pinchM + Math.sin(mp * PI * 2.2 - t * 2.2 + (m % 5) * 0.65) * 9 * S;
      var mf = Math.sin(mp * PI);
      var streakL = 18 * S;

      var stg = ctx.createLinearGradient(mx - streakL, my, mx, my);
      stg.addColorStop(0, rgba(C_TURQ, 0));
      stg.addColorStop(1, rgba(C_ICE, mf * 0.66));
      ctx.strokeStyle = stg;
      ctx.lineWidth = Math.max(0.9, 1.3 * S);
      ctx.beginPath();
      ctx.moveTo(mx - streakL, my);
      ctx.lineTo(mx, my);
      ctx.stroke();

      drawGlowDot(mx, my, 5.5 * S, C_TURQ, mf * 0.46);
    }
    ctx.restore();
    return true;
  }

  // 10. relief-tmj-release
  if (type === 'relief-tmj-release') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var unwind = easeInOutSine(0.5 + 0.5 * Math.sin(t * 0.78 - PI * 0.4));

    // Delicate centered balanced horizontal serenity reference line
    var hlg = ctx.createLinearGradient(w * 0.10, cy, w * 0.90, cy);
    hlg.addColorStop(0, rgba(C_CHAMP, 0));
    hlg.addColorStop(0.5, rgba(C_CHAMP, 0.22 + unwind * 0.24));
    hlg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = hlg;
    ctx.lineWidth = Math.max(0.85, 1.15 * S);
    ctx.beginPath();
    ctx.moveTo(w * 0.10, cy);
    ctx.lineTo(w * 0.90, cy);
    ctx.stroke();

    // Central balanced equilibrium star
    drawGlowDot(cx, cy, 18 * S, C_CHAMP, 0.20 + unwind * 0.22);
    drawStarGlint(cx, cy, (5 + unwind * 4) * S, C_PEARL, 0.40 + unwind * 0.36, 0);

    // Twin bilateral mirror-symmetric unwinding spirals relaxing into horizontal serenity
    for (var side = -1; side <= 1; side += 2) {
      var hx = cx + side * w * 0.26;
      var hy = cy;
      drawGlowDot(hx, hy, 32 * S, mixRgb(C_CHAMP, C_JADE, unwind), 0.18 + unwind * 0.10);

      for (var rib = 0; rib < 2; rib++) {
        var rCol = rib === 0 ? C_CHAMP : C_JADE;
        var turns = lerp(2.15, 0.35, unwind);
        var steps = 46;
        ctx.beginPath();
        for (var i = 0; i <= steps; i++) {
          var u = i / steps;
          var ang = side * (u * turns * TAU + rib * PI + t * 0.65);
          var spR = u * (38 - rib * 6) * S * (1 - unwind * 0.58);
          var flatX = side * u * w * 0.21 * unwind;
          var flatY = Math.sin(u * PI * 1.5 - t * 1.2 + rib) * 9 * S * unwind;
          var px = hx + Math.cos(ang) * spR + flatX;
          var py = hy + Math.sin(ang) * spR + flatY;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = rgba(rCol, 0.20);
        ctx.lineWidth = Math.max(3.0, 5.2 * S);
        ctx.stroke();

        ctx.strokeStyle = rgba(mixRgb(rCol, C_PEARL, 0.3), 0.56);
        ctx.lineWidth = Math.max(0.95, 1.4 * S);
        ctx.stroke();

        // Luminous ribbon-tip glint
        var tipAng = side * (turns * TAU + rib * PI + t * 0.65);
        var tipR = (38 - rib * 6) * S * (1 - unwind * 0.58);
        var tipX = hx + Math.cos(tipAng) * tipR + side * w * 0.21 * unwind;
        var tipY = hy + Math.sin(tipAng) * tipR + Math.sin(PI * 1.5 - t * 1.2 + rib) * 9 * S * unwind;
        drawGlowDot(tipX, tipY, 9 * S, rCol, 0.54);
        drawStarGlint(tipX, tipY, 4.5 * S, C_PEARL, 0.72, t * 0.6 * side);
      }
    }
    ctx.restore();
    return true;
  }

  // 11. relief-hifu-dermal
  if (type === 'relief-hifu-dermal') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Bilateral sweeping upward cheek/jawline lifting vectors with precision ultrasonic focal rows
    for (var side = -1; side <= 1; side += 2) {
      for (var row = 0; row < 3; row++) {
        var x0 = cx + side * (w * (0.06 + row * 0.035));
        var y0 = h * (0.86 - row * 0.04);
        var c1x = cx + side * (w * (0.29 + row * 0.045));
        var c1y = h * (0.72 - row * 0.055);
        var x1 = cx + side * (w * (0.43 + row * 0.025));
        var y1 = h * (0.24 + row * 0.05);

        // Ultra-fine champagne lifting trajectory vector
        var vg = ctx.createLinearGradient(x0, y0, x1, y1);
        vg.addColorStop(0, rgba(C_GOLD, 0.05));
        vg.addColorStop(0.5, rgba(C_CHAMP, 0.30 - row * 0.05));
        vg.addColorStop(1, rgba(C_BLUSH, 0.08));
        ctx.strokeStyle = vg;
        ctx.lineWidth = Math.max(0.8, (1.25 - row * 0.2) * S);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(c1x, c1y, x1, y1);
        ctx.stroke();

        // Precision row of 8 tiny champagne-gold ultrasonic focal starlights shimmering sequentially
        var wavePos = mod1(t * 0.38 - row * 0.14);
        for (var n = 0; n < 8; n++) {
          var nu = 0.08 + (n / 7) * 0.84;
          var pt = quadPt(x0, y0, c1x, c1y, x1, y1, nu);
          var dist = Math.abs(nu - wavePos);
          if (dist > 0.5) dist = 1 - dist;
          var pulse = Math.exp(-dist * dist * 46);
          var baseA = 0.18 + pulse * 0.72;
          var dotR = (2.1 + pulse * 3.8) * S;

          drawGlowDot(pt[0], pt[1], dotR * 2.8, pulse > 0.4 ? C_CHAMP : C_GOLD, baseA * 0.52);
          if (pulse > 0.22) {
            drawStarGlint(pt[0], pt[1], dotR * 1.65, C_PEARL, pulse * 0.85, t * 0.4 + n);
          } else {
            ctx.fillStyle = rgba(C_CHAMP, baseA * 0.65);
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], Math.max(0.85, 1.3 * S), 0, TAU);
            ctx.fill();
          }
        }
      }

      // Subtle upward lifting micro chevron near outer cheek arc
      var chP = mod1(t * 0.36 + (side > 0 ? 0.15 : 0));
      var chPt = quadPt(
        cx + side * w * 0.09, h * 0.80,
        cx + side * w * 0.31, h * 0.64,
        cx + side * w * 0.42, h * 0.26,
        chP
      );
      var chF = Math.sin(chP * PI);
      ctx.strokeStyle = rgba(C_CHAMP, chF * 0.48);
      ctx.lineWidth = Math.max(0.95, 1.3 * S);
      ctx.beginPath();
      ctx.moveTo(chPt[0] - 5.5 * S, chPt[1] + 4 * S);
      ctx.lineTo(chPt[0], chPt[1] - 3 * S);
      ctx.lineTo(chPt[0] + 5.5 * S, chPt[1] + 4 * S);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ============================================================================
  // GROUP 2 — 11 CARD 08 RECOVERY-FINALE MOTIONS (finale-*)
  // ============================================================================

  // 12. finale-infertility-bloom
  if (type === 'finale-infertility-bloom') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var breath = 0.5 + 0.5 * Math.sin(t * 0.95);
    var bx = cx;
    var by = cy * 0.96;
    var petalR = Math.min(w, h) * (0.165 + breath * 0.018);

    // Warm rose-champagne dawn bloom ambient glow
    var ag = ctx.createRadialGradient(bx, by, 4, bx, by, Math.min(w, h) * 0.56);
    ag.addColorStop(0, rgba(C_BLUSH, 0.22 + breath * 0.08));
    ag.addColorStop(0.45, rgba(C_CHAMP, 0.13 + breath * 0.05));
    ag.addColorStop(1, rgba(C_ROSE, 0));
    ctx.fillStyle = ag;
    ctx.fillRect(0, 0, w, h);

    // Seed-of-life 6-petal luminous bloom rosette rotating serenely
    var baseRot = t * 0.11;
    ctx.strokeStyle = rgba(C_CHAMP, 0.34 + breath * 0.14);
    ctx.lineWidth = Math.max(0.9, 1.3 * S);
    ctx.beginPath();
    ctx.arc(bx, by, petalR, 0, TAU);
    ctx.stroke();

    for (var p = 0; p < 6; p++) {
      var ang = baseRot + (p * TAU) / 6;
      var px = bx + Math.cos(ang) * petalR;
      var py = by + Math.sin(ang) * petalR;
      var pCol = p % 2 === 0 ? C_ROSE : C_CHAMP;
      ctx.strokeStyle = rgba(pCol, 0.26 + breath * 0.14);
      ctx.lineWidth = Math.max(0.85, 1.2 * S);
      ctx.beginPath();
      ctx.arc(px, py, petalR, 0, TAU);
      ctx.stroke();

      // Delicate glowing bloom vertex node
      drawGlowDot(px, py, 9 * S, C_BLUSH, 0.32 + breath * 0.16);
    }

    // Concentric expanding hope halo ring
    for (var r = 0; r < 2; r++) {
      var rp = mod1(t * 0.16 + r * 0.5);
      var hr = lerp(petalR * 1.4, Math.min(w, h) * 0.52, easeOutCubic(rp));
      var rf = Math.sin(rp * PI);
      ctx.strokeStyle = rgba(C_CHAMP, rf * 0.24);
      ctx.lineWidth = Math.max(0.8, 1.1 * S);
      ctx.beginPath();
      ctx.arc(bx, by, hr, 0, TAU);
      ctx.stroke();
    }

    // 26 floating soft morning pollen motes radiating gentle hope
    for (var m = 0; m < 26; m++) {
      var mp = mod1(t * (0.055 + (m % 5) * 0.012) + m * 0.131);
      var mAng = m * 2.39996 + t * 0.06;
      var dist = lerp(10 * S, Math.max(w, h) * 0.52, easeOutCubic(mp));
      var mx = bx + Math.cos(mAng) * dist;
      var my = by + Math.sin(mAng) * dist * 0.85 - mp * 26 * S;
      var mf = Math.sin(mp * PI);
      var mCol = m % 3 === 0 ? C_BLUSH : (m % 3 === 1 ? C_CHAMP : C_PEARL);
      var mr = (2.4 + (m % 4) * 1.1) * S;
      drawGlowDot(mx, my, mr * 2.8, mCol, mf * 0.44);
      if (m % 4 === 0) {
        drawStarGlint(mx, my, mr * 1.4, C_PEARL, mf * 0.62, t * 0.4 + m);
      }
    }
    ctx.restore();
    return true;
  }

  // 13. finale-cold-sunbeam
  if (type === 'finale-cold-sunbeam') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var sunBreath = 0.5 + 0.5 * Math.sin(t * 0.8);

    // Warm golden-hour solar origin bloom at upper-right
    var og = ctx.createRadialGradient(w * 0.84, h * 0.06, 4, w * 0.84, h * 0.06, Math.max(w, h) * 0.62);
    og.addColorStop(0, rgba(C_CHAMP, 0.28 + sunBreath * 0.08));
    og.addColorStop(0.42, rgba(C_AMBER, 0.14));
    og.addColorStop(1, rgba(C_ROSE, 0));
    ctx.fillStyle = og;
    ctx.fillRect(0, 0, w, h);

    // 5 warm golden-hour diagonal sunbeam shafts sweeping gracefully across frame
    for (var s = 0; s < 5; s++) {
      var topX = w * (0.28 + s * 0.19) + Math.sin(t * 0.42 + s * 1.2) * 16 * S;
      var beamW = (36 + (s % 3) * 18) * S;
      var botX = topX - h * 0.58;
      var pulse = 0.65 + 0.35 * Math.sin(t * 0.72 + s * 1.45);
      var col = s % 2 === 0 ? C_CHAMP : C_WARM;

      var sg = ctx.createLinearGradient(topX, 0, botX, h);
      sg.addColorStop(0, rgba(col, 0.18 * pulse));
      sg.addColorStop(0.55, rgba(C_ROSE, 0.10 * pulse));
      sg.addColorStop(1, rgba(C_AMBER, 0));
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(topX - beamW * 0.38, 0);
      ctx.lineTo(topX + beamW * 0.38, 0);
      ctx.lineTo(botX + beamW * 1.05, h);
      ctx.lineTo(botX - beamW * 1.05, h);
      ctx.closePath();
      ctx.fill();
    }

    // 28 rosy-amber thermal sparkle dust motes gliding softly upward
    for (var m = 0; m < 28; m++) {
      var mp = mod1(t * (0.068 + (m % 5) * 0.015) + m * 0.119);
      var mx = w * (0.06 + ((m * 0.293) % 0.88)) + Math.sin(t * 0.9 + m * 1.7) * 14 * S;
      var my = lerp(h * 0.96, h * 0.06, mp);
      var mf = Math.sin(mp * PI);
      var tw = 0.55 + 0.45 * Math.sin(t * 2.8 + m * 2.1);
      var mCol = m % 3 === 0 ? C_ROSE : (m % 3 === 1 ? C_CHAMP : C_AMBER);
      var mr = (2.4 + (m % 3) * 1.3) * S;

      drawGlowDot(mx, my, mr * 2.8, mCol, mf * tw * 0.46);
      if (m % 3 === 0) {
        drawStarGlint(mx, my, mr * 1.45, C_PEARL, mf * tw * 0.68, t * 0.5 + m);
      }
    }
    ctx.restore();
    return true;
  }

  // 14. finale-traffic-horizon
  if (type === 'finale-traffic-horizon') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var horY = h * 0.62;

    // Calm emerald-gold horizon luminosity band
    var hg = ctx.createLinearGradient(0, horY - 58 * S, 0, horY + 58 * S);
    hg.addColorStop(0, rgba(C_EMERALD, 0));
    hg.addColorStop(0.5, rgba(C_EMERALD, 0.14));
    hg.addColorStop(0.68, rgba(C_CHAMP, 0.11));
    hg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.fillStyle = hg;
    ctx.fillRect(0, horY - 58 * S, w, 116 * S);

    // 6 crisp emerald-gold horizon flow lines gliding smoothly with effortless stability
    var lineOffs = [-44, -24, -8, 8, 24, 42];
    for (var i = 0; i < lineOffs.length; i++) {
      var ly = horY + lineOffs[i] * S;
      var col = i % 2 === 0 ? C_EMERALD : C_CHAMP;
      var alpha = 0.44 - Math.abs(lineOffs[i]) * 0.0055;
      var amp = (2.2 + (i % 2) * 1.4) * S;

      ctx.beginPath();
      for (var x = 0; x <= 28; x++) {
        var ux = x / 28;
        var px = w * ux;
        var py = ly + Math.sin(ux * PI * 2.0 - t * (1.1 + i * 0.12) + i) * amp;
        if (x === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(col, alpha);
      ctx.lineWidth = Math.max(0.9, (i === 2 || i === 3 ? 1.55 : 1.05) * S);
      ctx.stroke();

      // Balanced cadence sparks gliding smoothly along each flow line
      for (var sp = 0; sp < 2; sp++) {
        var su = mod1(t * (0.20 + (i % 3) * 0.04) + i * 0.17 + sp * 0.5);
        var sx = w * su;
        var sy = ly + Math.sin(su * PI * 2.0 - t * (1.1 + i * 0.12) + i) * amp;
        var sf = Math.sin(su * PI);
        var dashL = 26 * S;

        var dg = ctx.createLinearGradient(sx - dashL, sy, sx, sy);
        dg.addColorStop(0, rgba(col, 0));
        dg.addColorStop(1, rgba(C_PEARL, sf * 0.72));
        ctx.strokeStyle = dg;
        ctx.lineWidth = Math.max(1.1, 1.6 * S);
        ctx.beginPath();
        ctx.moveTo(sx - dashL, sy);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        drawGlowDot(sx, sy, 8 * S, col, sf * 0.54);
        if (sp === 0 && (i === 2 || i === 3)) {
          drawStarGlint(sx, sy, 5 * S, C_PEARL, sf * 0.78, 0);
        }
      }
    }
    ctx.restore();
    return true;
  }

  // 15. finale-headache-clarity
  if (type === 'finale-headache-clarity') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var zx = cx;
    var zy = h * 0.14;
    var breath = 0.5 + 0.5 * Math.sin(t * 0.85);

    // Pure crystalline azure & pale gold zenith sky radiance
    var zg = ctx.createRadialGradient(zx, zy, 4, zx, zy, Math.max(w, h) * 0.74);
    zg.addColorStop(0, rgba(C_PEARL, 0.24 + breath * 0.06));
    zg.addColorStop(0.28, rgba(C_SKY, 0.20 + breath * 0.06));
    zg.addColorStop(0.62, rgba(C_CHAMP, 0.08));
    zg.addColorStop(1, rgba(C_SKY, 0));
    ctx.fillStyle = zg;
    ctx.fillRect(0, 0, w, h);

    // 4 calm breathing concentric zenith clarity halos
    for (var i = 0; i < 4; i++) {
      var p = mod1(t * 0.14 + i * 0.25);
      var rad = lerp(26 * S, Math.max(w * 0.56, h * 0.68), easeOutCubic(p));
      var fade = Math.sin(p * PI) * (1 - p * 0.3);
      var col = i % 2 === 0 ? C_SKY : C_CHAMP;

      ctx.strokeStyle = rgba(col, fade * 0.36);
      ctx.lineWidth = Math.max(0.85, (1.45 - p * 0.5) * S);
      ctx.beginPath();
      ctx.arc(zx, zy, rad, PI * 0.06, PI * 0.94);
      ctx.stroke();

      // Delicate crystalline refraction dot gliding along arc rim
      var dotA = lerp(PI * 0.18, PI * 0.82, 0.5 + 0.5 * Math.sin(t * 0.5 + i * 1.7));
      var dx = zx + Math.cos(dotA) * rad;
      var dy = zy + Math.sin(dotA) * rad;
      drawStarGlint(dx, dy, 5 * S, C_PEARL, fade * 0.74, t * 0.4 + i);
    }

    // Fine zenith meridian sunburst hairlines
    for (var r = 0; r < 5; r++) {
      var ra = PI * (0.24 + r * 0.13);
      var rLen = Math.min(w, h) * (0.34 + (r === 2 ? 0.14 : 0));
      var rx1 = zx + Math.cos(ra) * 18 * S;
      var ry1 = zy + Math.sin(ra) * 18 * S;
      var rx2 = zx + Math.cos(ra) * rLen;
      var ry2 = zy + Math.sin(ra) * rLen;
      var rg = ctx.createLinearGradient(rx1, ry1, rx2, ry2);
      rg.addColorStop(0, rgba(C_ICE, 0.26 + breath * 0.10));
      rg.addColorStop(1, rgba(C_CHAMP, 0));
      ctx.strokeStyle = rg;
      ctx.lineWidth = Math.max(0.75, 1.0 * S);
      ctx.beginPath();
      ctx.moveTo(rx1, ry1);
      ctx.lineTo(rx2, ry2);
      ctx.stroke();
    }

    // 18 crisp morning-sky crystalline clarity motes
    for (var m = 0; m < 18; m++) {
      var mx = w * (0.08 + ((m * 0.341) % 0.84)) + Math.sin(t * 0.55 + m) * 8 * S;
      var my = h * (0.08 + ((m * 0.173) % 0.58)) + Math.cos(t * 0.45 + m * 1.3) * 6 * S;
      var tw = 0.35 + 0.65 * Math.sin(t * 1.9 + m * 1.6);
      var mCol = m % 3 === 0 ? C_CHAMP : C_ICE;
      drawGlowDot(mx, my, 6 * S, mCol, tw * 0.38);
      if (m % 2 === 0) {
        drawStarGlint(mx, my, 4.2 * S * tw, C_PEARL, tw * 0.72, 0);
      }
    }
    ctx.restore();
    return true;
  }

  // 16. finale-chuna-axis
  if (type === 'finale-chuna-axis') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var breath = 0.5 + 0.5 * Math.sin(t * 1.0);

    // Architectural champagne-gold vertical balance meridian down center
    var mg = ctx.createLinearGradient(cx, h * 0.06, cx, h * 0.94);
    mg.addColorStop(0, rgba(C_CHAMP, 0));
    mg.addColorStop(0.22, rgba(C_CHAMP, 0.44));
    mg.addColorStop(0.5, rgba(C_PEARL, 0.56));
    mg.addColorStop(0.78, rgba(C_CHAMP, 0.44));
    mg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = mg;
    ctx.lineWidth = Math.max(1.0, 1.45 * S);
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.06);
    ctx.lineTo(cx, h * 0.94);
    ctx.stroke();

    // Golden-ratio horizontal balance cross-ticks along central axis
    var ticks = [0.26, 0.50, 0.74];
    for (var ti = 0; ti < ticks.length; ti++) {
      var ty = h * ticks[ti];
      var tw = (ti === 1 ? 26 : 14) * S;
      ctx.strokeStyle = rgba(C_CHAMP, ti === 1 ? 0.48 : 0.30);
      ctx.lineWidth = Math.max(0.85, 1.15 * S);
      ctx.beginPath();
      ctx.moveTo(cx - tw, ty);
      ctx.lineTo(cx + tw, ty);
      ctx.stroke();
    }

    // Center equilibrium halo ring
    drawGlowDot(cx, cy, 24 * S, C_CHAMP, 0.18 + breath * 0.08);
    ctx.strokeStyle = rgba(C_CHAMP, 0.38 + breath * 0.14);
    ctx.lineWidth = Math.max(0.9, 1.2 * S);
    ctx.beginPath();
    ctx.arc(cx, cy, (14 + breath * 2.5) * S, 0, TAU);
    ctx.stroke();

    // Ascending luminous golden light pulse travelling up the balance meridian
    var ap = mod1(t * 0.28);
    var ay = lerp(h * 0.90, h * 0.10, ap);
    var af = Math.sin(ap * PI);
    drawGlowDot(cx, ay, 14 * S, C_CHAMP, af * 0.62);
    drawStarGlint(cx, ay, 6 * S, C_PEARL, af * 0.80, 0);

    // Ascending emerald-gold architectural alignment chevrons along left & right margins
    var marginSides = [w * 0.12, w * 0.88];
    for (var msIdx = 0; msIdx < 2; msIdx++) {
      var mx = marginSides[msIdx];
      // Subtle architectural margin guide line
      var mlg = ctx.createLinearGradient(mx, h * 0.12, mx, h * 0.88);
      mlg.addColorStop(0, rgba(C_EMERALD, 0));
      mlg.addColorStop(0.5, rgba(C_EMERALD, 0.18));
      mlg.addColorStop(1, rgba(C_EMERALD, 0));
      ctx.strokeStyle = mlg;
      ctx.lineWidth = Math.max(0.75, 0.9 * S);
      ctx.beginPath();
      ctx.moveTo(mx, h * 0.12);
      ctx.lineTo(mx, h * 0.88);
      ctx.stroke();

      for (var c = 0; c < 5; c++) {
        var cp = mod1(t * 0.22 + c * 0.2);
        var cy2 = lerp(h * 0.86, h * 0.14, cp);
        var cf = Math.sin(cp * PI);
        var cCol = mixRgb(C_EMERALD, C_CHAMP, cp);
        var cw = 11 * S;
        var ch = 6.5 * S;

        ctx.strokeStyle = rgba(cCol, cf * 0.62);
        ctx.lineWidth = Math.max(1.05, 1.5 * S);
        ctx.beginPath();
        ctx.moveTo(mx - cw, cy2 + ch);
        ctx.lineTo(mx, cy2 - ch * 0.4);
        ctx.lineTo(mx + cw, cy2 + ch);
        ctx.stroke();

        drawGlowDot(mx, cy2 - ch * 0.3, 6 * S, cCol, cf * 0.34);
      }
    }
    ctx.restore();
    return true;
  }

  // 17. finale-sono-precision
  if (type === 'finale-sono-precision') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var pivX = cx;
    var pivY = h * 0.82;
    var arcR = Math.min(w * 0.40, h * 0.60);
    // Clean 120-degree pain-free joint motion curve (-150 deg to -30 deg)
    var angStart = -PI * (5 / 6);
    var angEnd = -PI * (1 / 6);

    // Subtle geometric arc rail & fine degree ticks
    ctx.strokeStyle = rgba(C_CYAN, 0.22);
    ctx.lineWidth = Math.max(0.9, 1.2 * S);
    ctx.beginPath();
    ctx.arc(pivX, pivY, arcR, angStart, angEnd);
    ctx.stroke();

    ctx.strokeStyle = rgba(C_EMERALD, 0.14);
    ctx.lineWidth = Math.max(0.75, 0.95 * S);
    ctx.beginPath();
    ctx.arc(pivX, pivY, arcR - 14 * S, angStart + 0.08, angEnd - 0.08);
    ctx.stroke();

    for (var tk = 0; tk <= 12; tk++) {
      var ta = lerp(angStart, angEnd, tk / 12);
      var major = tk % 3 === 0;
      var r0 = arcR - (major ? 7 : 3.5) * S;
      var r1 = arcR + (major ? 7 : 3.5) * S;
      ctx.strokeStyle = rgba(major ? C_MINT : C_CYAN, major ? 0.42 : 0.22);
      ctx.lineWidth = Math.max(0.75, (major ? 1.15 : 0.8) * S);
      ctx.beginPath();
      ctx.moveTo(pivX + Math.cos(ta) * r0, pivY + Math.sin(ta) * r0);
      ctx.lineTo(pivX + Math.cos(ta) * r1, pivY + Math.sin(ta) * r1);
      ctx.stroke();
    }

    // Smooth effortless pendulum sweep along 120-degree arc
    var sweepU = easeInOutSine(0.5 + 0.5 * Math.sin(t * 1.05));
    var sweepDir = Math.cos(t * 1.05) >= 0 ? 1 : -1;
    var curA = lerp(angStart, angEnd, sweepU);
    var tailSpan = 0.44 * sweepDir;
    var tailSteps = 18;

    // Silky luminous kinetic comet ribbon along the arc
    for (var ts = 0; ts < tailSteps; ts++) {
      var u0 = ts / tailSteps;
      var u1 = (ts + 1) / tailSteps;
      var a0 = clamp(curA - tailSpan * u0, angStart, angEnd);
      var a1 = clamp(curA - tailSpan * u1, angStart, angEnd);
      if (Math.abs(a1 - a0) < 0.0001) continue;
      var segCol = mixRgb(C_MINT, C_CYAN, u0);
      var segA = (1 - u0) * 0.68;
      ctx.strokeStyle = rgba(segCol, segA);
      ctx.lineWidth = Math.max(1.2, (3.2 * (1 - u0) + 0.8) * S);
      ctx.beginPath();
      ctx.arc(pivX, pivY, arcR, Math.min(a0, a1), Math.max(a0, a1));
      ctx.stroke();
    }

    // Luminous pivot anchor & gliding kinetic head
    var headX = pivX + Math.cos(curA) * arcR;
    var headY = pivY + Math.sin(curA) * arcR;
    drawGlowDot(headX, headY, 18 * S, C_MINT, 0.62);
    drawStarGlint(headX, headY, 7.5 * S, C_PEARL, 0.88, t * 0.7);

    // Subtle radial arm hairline connecting pivot to kinetic head
    var armG = ctx.createLinearGradient(pivX, pivY, headX, headY);
    armG.addColorStop(0, rgba(C_CYAN, 0.06));
    armG.addColorStop(1, rgba(C_MINT, 0.28));
    ctx.strokeStyle = armG;
    ctx.lineWidth = Math.max(0.75, 0.95 * S);
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(headX, headY);
    ctx.stroke();
    drawGlowDot(pivX, pivY, 9 * S, C_CYAN, 0.34);

    // 18 delicate stardust trail micro-particles drifting off the kinetic arc
    for (var d = 0; d < 18; d++) {
      var dp = mod1(t * 0.42 + d * 0.137);
      var dAng = clamp(curA - sweepDir * dp * 0.58 + Math.sin(d * 2.1) * 0.06, angStart, angEnd);
      var dRad = arcR + (Math.sin(d * 3.7) * 18 + dp * 14) * S;
      var dx = pivX + Math.cos(dAng) * dRad;
      var dy = pivY + Math.sin(dAng) * dRad;
      var df = Math.sin(dp * PI) * (1 - dp * 0.4);
      drawGlowDot(dx, dy, 4.8 * S, d % 2 === 0 ? C_MINT : C_ICE, df * 0.52);
    }
    ctx.restore();
    return true;
  }

  // 18. finale-knee-stride
  if (type === 'finale-knee-stride') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var groundY = h * 0.84;

    // Radiant golden-emerald ground buoyancy sheen across lower third
    var gg = ctx.createLinearGradient(0, h * 0.62, 0, h);
    gg.addColorStop(0, rgba(C_EMERALD, 0));
    gg.addColorStop(0.65, rgba(C_EMERALD, 0.12));
    gg.addColorStop(0.88, rgba(C_CHAMP, 0.14));
    gg.addColorStop(1, rgba(C_GOLD, 0.04));
    ctx.fillStyle = gg;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    // Subtle luminous ground stride horizon
    var hlg = ctx.createLinearGradient(w * 0.05, groundY, w * 0.95, groundY);
    hlg.addColorStop(0, rgba(C_CHAMP, 0));
    hlg.addColorStop(0.5, rgba(C_CHAMP, 0.28));
    hlg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = hlg;
    ctx.lineWidth = Math.max(0.85, 1.1 * S);
    ctx.beginPath();
    ctx.moveTo(w * 0.05, groundY);
    ctx.lineTo(w * 0.95, groundY);
    ctx.stroke();

    // Paired rhythmic buoyant footstep wave arcs undulating across lower third
    var strideH = h * 0.16;
    var pairCfg = [
      { col: C_CHAMP, phase: 0, alpha: 0.60 },
      { col: C_MINT, phase: PI * 0.5, alpha: 0.54 }
    ];
    for (var pc = 0; pc < 2; pc++) {
      var cfg = pairCfg[pc];
      ctx.beginPath();
      for (var i = 0; i <= 48; i++) {
        var ux = i / 48;
        var px = w * ux;
        var arch = Math.abs(Math.sin(ux * PI * 3.0 - t * 1.35 + cfg.phase));
        var py = groundY - Math.pow(arch, 0.78) * strideH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(cfg.col, cfg.alpha * 0.32);
      ctx.lineWidth = Math.max(3.5, 6.2 * S);
      ctx.stroke();

      ctx.strokeStyle = rgba(mixRgb(cfg.col, C_PEARL, 0.28), cfg.alpha);
      ctx.lineWidth = Math.max(1.1, 1.65 * S);
      ctx.stroke();

      // Gliding buoyant footstep crest light along the stride wave
      var lu = mod1(t * 0.24 + pc * 0.5);
      var lx = w * lu;
      var lArch = Math.abs(Math.sin(lu * PI * 3.0 - t * 1.35 + cfg.phase));
      var ly = groundY - Math.pow(lArch, 0.78) * strideH;
      var lf = Math.sin(lu * PI);
      drawGlowDot(lx, ly, 13 * S, cfg.col, lf * 0.62);
      drawStarGlint(lx, ly, 5.5 * S, C_PEARL, lf * 0.80, t * 0.5);
    }

    // 3 gentle ground-touch buoyancy ripples & rising lift sparkles
    for (var r = 0; r < 3; r++) {
      var rp = mod1(t * 0.38 + r * 0.333);
      var rx = w * (0.20 + r * 0.30);
      var rf = Math.sin(rp * PI);
      traceEllipse(rx, groundY, lerp(6 * S, 36 * S, easeOutCubic(rp)), lerp(2 * S, 8 * S, easeOutCubic(rp)), 0, 0, TAU, 32);
      ctx.strokeStyle = rgba(r % 2 === 0 ? C_CHAMP : C_MINT, rf * 0.38);
      ctx.lineWidth = Math.max(0.85, 1.15 * S);
      ctx.stroke();

      // Rising buoyant mote from stride apex
      var my = groundY - lerp(8 * S, h * 0.34, rp);
      drawGlowDot(rx + Math.sin(t + r) * 8 * S, my, 5.5 * S, C_CHAMP, rf * 0.45);
    }
    ctx.restore();
    return true;
  }

  // 19. finale-gastric-harmony
  if (type === 'finale-gastric-harmony') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 4 warm botanical sage-green & pale gold sinusoidal harmony ribbons gliding left-to-right
    var ribbons = [
      { y: 0.34, amp: 18, freq: 1.8, spd: 0.95, col: C_SAGE, phase: 0.0 },
      { y: 0.46, amp: 22, freq: 1.5, spd: 0.82, col: C_CHAMP, phase: 1.1 },
      { y: 0.58, amp: 19, freq: 1.9, spd: 1.04, col: C_MINT, phase: 2.3 },
      { y: 0.70, amp: 15, freq: 1.6, spd: 0.88, col: C_GOLD, phase: 3.4 }
    ];
    for (var r = 0; r < ribbons.length; r++) {
      var rb = ribbons[r];
      var by = h * rb.y;
      var amp = rb.amp * S;
      var halfBand = (13 + (r % 2) * 5) * S;

      var rg = ctx.createLinearGradient(0, by - amp - halfBand, 0, by + amp + halfBand);
      rg.addColorStop(0, rgba(rb.col, 0));
      rg.addColorStop(0.5, rgba(rb.col, 0.21));
      rg.addColorStop(1, rgba(rb.col, 0));

      ctx.beginPath();
      for (var i = 0; i <= 32; i++) {
        var ux = i / 32;
        var px = w * ux;
        var py = by + Math.sin(ux * PI * rb.freq - t * rb.spd + rb.phase) * amp;
        if (i === 0) ctx.moveTo(px, py - halfBand);
        else ctx.lineTo(px, py - halfBand);
      }
      for (var i2 = 32; i2 >= 0; i2--) {
        var ux2 = i2 / 32;
        var px2 = w * ux2;
        var py2 = by + Math.sin(ux2 * PI * rb.freq - t * rb.spd + rb.phase) * amp;
        ctx.lineTo(px2, py2 + halfBand);
      }
      ctx.closePath();
      ctx.fillStyle = rg;
      ctx.fill();

      // Delicate luminous silk crest edge
      ctx.beginPath();
      for (var j = 0; j <= 36; j++) {
        var uj = j / 36;
        var jx = w * uj;
        var jy = by + Math.sin(uj * PI * rb.freq - t * rb.spd + rb.phase) * amp;
        if (j === 0) ctx.moveTo(jx, jy);
        else ctx.lineTo(jx, jy);
      }
      ctx.strokeStyle = rgba(mixRgb(rb.col, C_PEARL, 0.34), 0.44);
      ctx.lineWidth = Math.max(0.95, 1.35 * S);
      ctx.stroke();
    }

    // 18 tranquil botanical dewdrop & pale gold light orbs gliding peacefully left-to-right
    for (var m = 0; m < 18; m++) {
      var rbM = ribbons[m % ribbons.length];
      var mp = mod1(t * (0.11 + (m % 3) * 0.025) + m * 0.173);
      var mx = w * mp;
      var my = h * rbM.y + Math.sin(mp * PI * rbM.freq - t * rbM.spd + rbM.phase) * rbM.amp * S + Math.cos(m * 2.1) * 9 * S;
      var mf = Math.sin(mp * PI);
      drawGlowDot(mx, my, (4.5 + (m % 3) * 1.6) * S, m % 2 === 0 ? C_CHAMP : C_SAGE, mf * 0.46);
      ctx.fillStyle = rgba(C_PEARL, mf * 0.68);
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(0.85, 1.3 * S), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 20. finale-rhinitis-sky
  if (type === 'finale-rhinitis-sky') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Airy sunlit sky-cyan & pearl-white upper wash
    var skyG = ctx.createLinearGradient(0, 0, w, h * 0.72);
    skyG.addColorStop(0, rgba(C_PEARL, 0.14));
    skyG.addColorStop(0.45, rgba(C_SKY, 0.12));
    skyG.addColorStop(1, rgba(C_CYAN, 0));
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, w, h);

    // 5 wide luminous sky-cyan & pearl-white silk breeze streams sweeping across sunlit frame
    for (var s = 0; s < 5; s++) {
      var baseY = h * (0.18 + s * 0.16);
      var slope = -h * 0.10;
      var amp = (14 + (s % 3) * 6) * S;
      var band = (16 + (s % 2) * 8) * S;
      var col = s % 2 === 0 ? C_SKY : C_PEARL;

      var bg = ctx.createLinearGradient(0, baseY - band * 1.6, 0, baseY + band * 1.6);
      bg.addColorStop(0, rgba(col, 0));
      bg.addColorStop(0.5, rgba(col, s % 2 === 0 ? 0.18 : 0.14));
      bg.addColorStop(1, rgba(col, 0));

      ctx.beginPath();
      for (var i = 0; i <= 26; i++) {
        var u = i / 26;
        var px = w * u;
        var py = baseY + slope * u + Math.sin(u * PI * 2.1 - t * (1.25 + s * 0.14) + s * 1.1) * amp;
        if (i === 0) ctx.moveTo(px, py - band);
        else ctx.lineTo(px, py - band);
      }
      for (var i2 = 26; i2 >= 0; i2--) {
        var u2 = i2 / 26;
        var px2 = w * u2;
        var py2 = baseY + slope * u2 + Math.sin(u2 * PI * 2.1 - t * (1.25 + s * 0.14) + s * 1.1) * amp;
        ctx.lineTo(px2, py2 + band);
      }
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();

      // Featherlight pearl silk breeze filament
      ctx.beginPath();
      for (var j = 0; j <= 30; j++) {
        var uj = j / 30;
        var jx = w * uj;
        var jy = baseY + slope * uj + Math.sin(uj * PI * 2.1 - t * (1.25 + s * 0.14) + s * 1.1) * amp;
        if (j === 0) ctx.moveTo(jx, jy);
        else ctx.lineTo(jx, jy);
      }
      ctx.strokeStyle = rgba(C_PEARL, 0.34);
      ctx.lineWidth = Math.max(0.85, 1.2 * S);
      ctx.stroke();
    }

    // 26 sparkling pure oxygen motes carried across the breeze
    for (var m = 0; m < 26; m++) {
      var lane = m % 5;
      var mp = mod1(t * (0.18 + (m % 4) * 0.035) + m * 0.149);
      var mx = w * mp;
      var my = h * (0.18 + lane * 0.16) - h * 0.10 * mp
        + Math.sin(mp * PI * 2.1 - t * (1.25 + lane * 0.14) + lane * 1.1) * (14 + (lane % 3) * 6) * S
        + Math.sin(m * 3.1) * 14 * S;
      var mf = Math.sin(mp * PI);
      var mr = (2.2 + (m % 3) * 1.2) * S;

      drawGlowDot(mx, my, mr * 2.6, m % 2 === 0 ? C_ICE : C_PEARL, mf * 0.48);
      if (m % 4 === 0) {
        drawStarGlint(mx, my, mr * 1.5, C_PEARL, mf * 0.78, t * 0.5 + m);
      } else {
        ctx.strokeStyle = rgba(C_PEARL, mf * 0.42);
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(mx, my, Math.max(0.9, mr * 0.7), 0, TAU);
        ctx.stroke();
      }
    }
    ctx.restore();
    return true;
  }

  // 21. finale-tmj-goldenratio
  if (type === 'finale-tmj-goldenratio') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var breath = 0.5 + 0.5 * Math.sin(t * 0.88);
    var phi = 1.6180339;
    var unitR = Math.min(w, h) * (0.135 + breath * 0.009);

    // Subtle architectural golden-ratio proportion crosshairs
    var hg = ctx.createLinearGradient(w * 0.08, cy, w * 0.92, cy);
    hg.addColorStop(0, rgba(C_CHAMP, 0));
    hg.addColorStop(0.5, rgba(C_CHAMP, 0.28));
    hg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = hg;
    ctx.lineWidth = Math.max(0.75, 0.95 * S);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, cy);
    ctx.lineTo(w * 0.92, cy);
    ctx.stroke();

    var vg = ctx.createLinearGradient(cx, h * 0.10, cx, h * 0.90);
    vg.addColorStop(0, rgba(C_CHAMP, 0));
    vg.addColorStop(0.5, rgba(C_CHAMP, 0.24));
    vg.addColorStop(1, rgba(C_CHAMP, 0));
    ctx.strokeStyle = vg;
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.10);
    ctx.lineTo(cx, h * 0.90);
    ctx.stroke();

    // Bilateral mirror-symmetric Fibonacci / golden-ratio calibration arcs
    var fibRadii = [unitR, unitR * phi, unitR * phi * 1.28];
    for (var side = -1; side <= 1; side += 2) {
      for (var f = 0; f < fibRadii.length; f++) {
        var r = fibRadii[f];
        var ox = cx + side * (f === 0 ? 0 : (f === 1 ? unitR * 0.32 : unitR * 0.55));
        var spanA = f === 0 ? PI * 0.72 : (f === 1 ? PI * 0.56 : PI * 0.42);
        var centerA = side > 0 ? 0 : PI;
        var a0 = centerA - spanA * 0.5;
        var a1 = centerA + spanA * 0.5;

        ctx.strokeStyle = rgba(f === 1 ? C_CHAMP : C_GOLD, (0.44 - f * 0.09) + breath * 0.08);
        ctx.lineWidth = Math.max(0.85, (1.35 - f * 0.2) * S);
        ctx.beginPath();
        ctx.arc(ox, cy, r, a0, a1);
        ctx.stroke();

        // Gliding golden calibration orb on symmetric arc
        var orbU = 0.5 + 0.5 * Math.sin(t * (0.72 - f * 0.14) + f * 1.4);
        var orbA = lerp(a0, a1, orbU);
        var px = ox + Math.cos(orbA) * r;
        var py = cy + Math.sin(orbA) * r;
        drawGlowDot(px, py, 7.5 * S, C_CHAMP, 0.52);
        ctx.fillStyle = rgba(C_PEARL, 0.82);
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.0, 1.5 * S), 0, TAU);
        ctx.fill();
      }

      // Delicate phi proportion tick marks along horizontal symmetry axis
      var tickX = cx + side * unitR * phi;
      ctx.strokeStyle = rgba(C_CHAMP, 0.46);
      ctx.lineWidth = Math.max(0.8, 1.0 * S);
      ctx.beginPath();
      ctx.moveTo(tickX, cy - 6 * S);
      ctx.lineTo(tickX, cy + 6 * S);
      ctx.stroke();
    }

    // Centered luminous couture focal star
    drawGlowDot(cx, cy, 28 * S, C_CHAMP, 0.30 + breath * 0.12);
    ctx.strokeStyle = rgba(C_CHAMP, 0.34 + breath * 0.12);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.arc(cx, cy, 13 * S, 0, TAU);
    ctx.stroke();
    drawStarGlint(cx, cy, (11 + breath * 2.5) * S, C_CHAMP, 0.72, 0);
    drawStarGlint(cx, cy, (6.5 + breath * 1.5) * S, C_PEARL, 0.88, PI * 0.25);

    ctx.restore();
    return true;
  }

  // 22. finale-hifu-couture
  if (type === 'finale-hifu-couture') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var sheen = 0.5 + 0.5 * Math.sin(t * 0.9);

    // Couture satin champagne-gold & blush-rose V-contour lifting light veil
    for (var side = -1; side <= 1; side += 2) {
      var x0 = cx;
      var y0 = h * 0.90;
      var c1x = cx + side * w * 0.34;
      var c1y = h * 0.76;
      var x1 = cx + side * w * 0.47;
      var y1 = h * 0.14;

      // Soft satin lifting light veil band along outer V-contour
      var vg = ctx.createLinearGradient(x0, y0, x1, y1);
      vg.addColorStop(0, rgba(C_CHAMP, 0.18 + sheen * 0.06));
      vg.addColorStop(0.52, rgba(C_BLUSH, 0.17 + sheen * 0.06));
      vg.addColorStop(1, rgba(C_CHAMP, 0));

      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(c1x, c1y, x1, y1);
      ctx.lineTo(cx + side * w * 0.50, y1);
      ctx.quadraticCurveTo(c1x + side * 26 * S, c1y + 12 * S, x0, y0 + 20 * S);
      ctx.closePath();
      ctx.fill();

      // Primary sculpted champagne satin highlight curve (feathered zero-alpha endpoints)
      var cg = ctx.createLinearGradient(x0, y0, x1, y1);
      cg.addColorStop(0, rgba(C_CHAMP, 0));
      cg.addColorStop(0.16, rgba(C_CHAMP, 0.28));
      cg.addColorStop(0.50, rgba(C_CHAMP, 0.56));
      cg.addColorStop(0.84, rgba(C_BLUSH, 0.38));
      cg.addColorStop(1, rgba(C_PEARL, 0));
      ctx.strokeStyle = cg;
      ctx.lineWidth = Math.max(1.25, 1.9 * S);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(c1x, c1y, x1, y1);
      ctx.stroke();

      // Secondary delicate inner blush satin echo curve
      ctx.strokeStyle = rgba(C_BLUSH, 0.28);
      ctx.lineWidth = Math.max(0.8, 1.05 * S);
      ctx.beginPath();
      ctx.moveTo(x0, y0 - 8 * S);
      ctx.quadraticCurveTo(c1x - side * 12 * S, c1y - 8 * S, x1 - side * 12 * S, y1 + 16 * S);
      ctx.stroke();

      // Ascending couture satin gleam traveling up the V-contour
      var gp = mod1(t * 0.28 + (side > 0 ? 0.08 : 0));
      var gPt = quadPt(x0, y0, c1x, c1y, x1, y1, gp);
      var gf = Math.sin(gp * PI);
      drawGlowDot(gPt[0], gPt[1], 18 * S, C_CHAMP, gf * 0.58);
      drawStarGlint(gPt[0], gPt[1], 7.5 * S, C_PEARL, gf * 0.86, t * 0.45 * side);

      // 12 ascending diamond micro-glints per side along V-contour
      for (var d = 0; d < 12; d++) {
        var dp = mod1(t * (0.14 + (d % 4) * 0.025) + d * 0.163 + (side > 0 ? 0.37 : 0));
        var dPt = quadPt(x0, y0, c1x, c1y, x1, y1, dp);
        var jitterX = Math.sin(d * 2.7 + t * 0.9) * 14 * S;
        var jitterY = Math.cos(d * 1.9) * 8 * S;
        var df = Math.sin(dp * PI);
        var dCol = d % 3 === 0 ? C_BLUSH : C_CHAMP;
        drawGlowDot(dPt[0] + jitterX, dPt[1] + jitterY, 6 * S, dCol, df * 0.42);
        drawStarGlint(dPt[0] + jitterX, dPt[1] + jitterY, (3.4 + (d % 3) * 1.3) * S, C_PEARL, df * 0.72, t * 0.5 + d);
      }
    }
    ctx.restore();
    return true;
  }

  // ============================================================================
  // GROUP 3 — 11 CARD 09 EVERYDAY-EMPATHY MOTIONS (empathy-*)
  // ============================================================================

  // 23. empathy-infertility-wait
  if (type === 'empathy-infertility-wait') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Quiet subtle silver-rose mist ambiance
    var mg = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.65);
    mg.addColorStop(0, rgba(C_ROSE, 0.07));
    mg.addColorStop(0.6, rgba(C_SILVER, 0.06));
    mg.addColorStop(1, rgba(C_SLATE, 0));
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, w, h);

    // 6 quiet rhythmic rain-ripple concentric rings in muted silver-rose
    var drops = [
      [0.24, 0.34, 0.00, 0.14],
      [0.72, 0.30, 0.22, 0.13],
      [0.48, 0.56, 0.41, 0.15],
      [0.20, 0.74, 0.63, 0.13],
      [0.78, 0.70, 0.79, 0.14],
      [0.54, 0.24, 0.52, 0.12]
    ];
    for (var i = 0; i < drops.length; i++) {
      var dr = drops[i];
      var dx = w * dr[0];
      var dy = h * dr[1];
      var p = mod1(t * dr[3] + dr[2]);

      // Falling delicate rain droplet before ripple begins (p in [0, 0.14])
      if (p < 0.14) {
        var fp = p / 0.14;
        var dropY = dy - (1 - fp) * 44 * S;
        var dg = ctx.createLinearGradient(dx, dropY - 14 * S, dx, dropY);
        dg.addColorStop(0, rgba(C_SILVER, 0));
        dg.addColorStop(1, rgba(C_SILVER, Math.sin(fp * PI) * 0.42));
        ctx.strokeStyle = dg;
        ctx.lineWidth = Math.max(0.75, 1.0 * S);
        ctx.beginPath();
        ctx.moveTo(dx, dropY - 14 * S);
        ctx.lineTo(dx, dropY);
        ctx.stroke();
      } else {
        var rp = (p - 0.14) / 0.86;
        for (var ring = 0; ring < 2; ring++) {
          var sub = rp - ring * 0.18;
          if (sub <= 0 || sub >= 1) continue;
          var ep = easeOutCubic(sub);
          var rx = lerp(4 * S, 56 * S, ep);
          var ry = rx * 0.54;
          var fade = Math.sin(sub * PI) * (1 - sub * 0.45);
          var col = (i + ring) % 2 === 0 ? C_SILVER : C_ROSE;
          traceEllipse(dx, dy, rx, ry, 0, 0, TAU, 38);
          ctx.strokeStyle = rgba(col, fade * (ring === 0 ? 0.40 : 0.24));
          ctx.lineWidth = Math.max(0.75, (1.2 - sub * 0.4) * S);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
    return true;
  }

  // 24. empathy-cold-frost
  if (type === 'empathy-cold-frost') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var chillBreath = 0.5 + 0.5 * Math.sin(t * 0.72);

    // Cool frosted vignette shimmer softly framing upper & outer edges (center stays clear)
    var topFrost = ctx.createLinearGradient(0, 0, 0, h * 0.42);
    topFrost.addColorStop(0, rgba(C_ICE, 0.17 + chillBreath * 0.05));
    topFrost.addColorStop(0.55, rgba(C_SKY, 0.06));
    topFrost.addColorStop(1, rgba(C_ICE, 0));
    ctx.fillStyle = topFrost;
    ctx.fillRect(0, 0, w, h * 0.42);

    var sideEdges = [[0, h * 0.5], [w, h * 0.5]];
    for (var se = 0; se < 2; se++) {
      var sg = ctx.createRadialGradient(sideEdges[se][0], sideEdges[se][1], 4, sideEdges[se][0], sideEdges[se][1], w * 0.34);
      sg.addColorStop(0, rgba(C_ICE, 0.12 + chillBreath * 0.04));
      sg.addColorStop(1, rgba(C_ICE, 0));
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
    }

    // 16 crystalline icy-blue geometric 6-branch micro-snowflakes drifting slowly from upper edges
    for (var i = 0; i < 16; i++) {
      var p = mod1(t * (0.048 + (i % 4) * 0.012) + i * 0.167);
      var xBase = w * (0.05 + ((i * 0.239) % 0.90));
      var fx = xBase + Math.sin(t * 0.65 + i * 1.8) * 16 * S;
      var fy = lerp(-12 * S, h * 0.84, p);
      var fade = Math.sin(p * PI) * 0.54;
      var cr = (4.2 + (i % 3) * 2.1) * S;
      var col = i % 3 === 0 ? C_PEARL : C_ICE;

      drawGlowDot(fx, fy, cr * 2.2, C_ICE, fade * 0.36);

      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(t * (0.28 * (i % 2 === 0 ? 1 : -1)) + i);
      ctx.strokeStyle = rgba(col, fade);
      ctx.lineWidth = Math.max(0.75, 0.95 * S);
      for (var arm = 0; arm < 3; arm++) {
        var ang = (arm * PI) / 3;
        var ca = Math.cos(ang);
        var sa = Math.sin(ang);
        ctx.beginPath();
        ctx.moveTo(-ca * cr, -sa * cr);
        ctx.lineTo(ca * cr, sa * cr);
        ctx.stroke();

        // Delicate crystalline branch ticks on larger flakes
        if (i % 2 === 0) {
          var br = cr * 0.58;
          var tick = cr * 0.26;
          for (var dir = -1; dir <= 1; dir += 2) {
            var bx = ca * br * dir;
            var by = sa * br * dir;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(ang + 0.65) * tick * dir, by + Math.sin(ang + 0.65) * tick * dir);
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(ang - 0.65) * tick * dir, by + Math.sin(ang - 0.65) * tick * dir);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }
    ctx.restore();
    return true;
  }

  // 25. empathy-traffic-recoil
  if (type === 'empathy-traffic-recoil') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 12 soft evening amber-red urban taillight bokeh orbs drifting smoothly across frame
    for (var i = 0; i < 12; i++) {
      var dir = i % 3 === 0 ? -1 : 1;
      var spd = 0.055 + (i % 4) * 0.016;
      var p = mod1(t * spd * dir + i * 0.173);
      var bx = lerp(-24 * S, w + 24 * S, p);
      var by = h * (0.22 + ((i * 0.193) % 0.62)) + Math.sin(t * 0.6 + i) * 5 * S;
      var rad = (11 + (i % 4) * 6.5) * S;
      var fade = Math.sin(p * PI);
      var col = i % 2 === 0 ? C_CRIMSON : C_AMBER;

      // Soft blurred bokeh fill
      var bg = ctx.createRadialGradient(bx, by, rad * 0.1, bx, by, rad);
      bg.addColorStop(0, rgba(col, fade * 0.22));
      bg.addColorStop(0.72, rgba(col, fade * 0.14));
      bg.addColorStop(0.92, rgba(mixRgb(col, C_PEARL, 0.35), fade * 0.18));
      bg.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, TAU);
      ctx.fill();
    }

    // Faint delayed cervical tension ripple pulsing subtly every ~3.2s near upper-center
    var recoilCy = h * 0.40;
    var rCycle = mod1(t * 0.31);
    if (rCycle < 0.78) {
      var rp = rCycle / 0.78;
      for (var k = 0; k < 2; k++) {
        var sub = rp - k * 0.16;
        if (sub <= 0 || sub >= 1) continue;
        var ep = easeOutCubic(sub);
        var rx = lerp(12 * S, 86 * S, ep);
        var ry = lerp(6 * S, 36 * S, ep);
        var fade = Math.sin(sub * PI) * (1 - sub * 0.5);
        traceEllipse(cx, recoilCy, rx, ry, 0, 0, TAU, 40);
        ctx.strokeStyle = rgba(k === 0 ? C_CORAL : C_AMBER, fade * 0.34);
        ctx.lineWidth = Math.max(0.85, (1.4 - sub * 0.5) * S);
        ctx.stroke();
      }
      drawGlowDot(cx, recoilCy, 14 * S, C_CORAL, Math.sin(rp * PI) * 0.22);
    }
    ctx.restore();
    return true;
  }

  // 26. empathy-headache-fog
  if (type === 'empathy-headache-fog') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 4 soft misty indigo-slate unfocused haze blooms hovering near upper periphery
    var clouds = [
      { x: 0.22, y: 0.18, rx: 0.34, col: C_INDIGO, ph: 0.0 },
      { x: 0.52, y: 0.14, rx: 0.38, col: C_SLATE, ph: 1.5 },
      { x: 0.80, y: 0.20, rx: 0.34, col: C_INDIGO, ph: 3.0 },
      { x: 0.38, y: 0.28, rx: 0.30, col: C_SLATE, ph: 4.3 }
    ];
    for (var c = 0; c < clouds.length; c++) {
      var cl = clouds[c];
      var driftX = w * cl.x + Math.sin(t * 0.35 + cl.ph) * 24 * S;
      var driftY = h * cl.y + Math.cos(t * 0.28 + cl.ph) * 10 * S;
      var r = Math.min(w, h) * cl.rx;
      var breathe = 0.72 + 0.28 * Math.sin(t * 0.65 + cl.ph);

      var cg = ctx.createRadialGradient(driftX, driftY, 2, driftX, driftY, r);
      cg.addColorStop(0, rgba(cl.col, 0.15 * breathe));
      cg.addColorStop(0.55, rgba(cl.col, 0.07 * breathe));
      cg.addColorStop(1, rgba(cl.col, 0));
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, w, h);
    }

    // 3 unfocused concentric misty halos breathing slowly near upper periphery
    for (var i = 0; i < 3; i++) {
      var hx = w * (0.28 + i * 0.22) + Math.sin(t * 0.4 + i * 2.1) * 12 * S;
      var hy = h * (0.22 + (i === 1 ? -0.04 : 0.04));
      var breath = 0.5 + 0.5 * Math.sin(t * 0.62 + i * 1.8);
      var rad = (26 + i * 7 + breath * 14) * S;

      // Soft wide unfocused ring
      ctx.strokeStyle = rgba(i === 1 ? C_INDIGO : C_SLATE, 0.11 + breath * 0.07);
      ctx.lineWidth = Math.max(4.5, 9.0 * S);
      ctx.beginPath();
      ctx.arc(hx, hy, rad, 0, TAU);
      ctx.stroke();

      // Secondary offset defocused echo ring
      ctx.strokeStyle = rgba(C_SILVER, 0.10 + breath * 0.06);
      ctx.lineWidth = Math.max(1.5, 2.5 * S);
      ctx.beginPath();
      ctx.arc(hx + 3 * S, hy - 2 * S, rad * 1.18, 0, TAU);
      ctx.stroke();
    }

    // 10 faint wandering upper-frame brain-fog dust specks
    for (var m = 0; m < 10; m++) {
      var mx = w * (0.12 + ((m * 0.277) % 0.76)) + Math.sin(t * 0.42 + m * 1.9) * 18 * S;
      var my = h * (0.10 + ((m * 0.143) % 0.34)) + Math.cos(t * 0.36 + m * 1.4) * 9 * S;
      var ma = 0.20 + 0.16 * Math.sin(t * 0.9 + m * 2.3);
      drawGlowDot(mx, my, 7 * S, m % 2 === 0 ? C_INDIGO : C_SILVER, ma);
    }
    ctx.restore();
    return true;
  }

  // 27. empathy-chuna-load
  if (type === 'empathy-chuna-load') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var loadCol = mixRgb(C_AMBER, C_CORAL, 0.45);
    var pulse = 0.5 + 0.5 * Math.sin(t * 0.85);

    // Subtle warm muted gravity atmospheric weight along top edge
    var topG = ctx.createLinearGradient(0, 0, 0, h * 0.38);
    topG.addColorStop(0, rgba(loadCol, 0.15 + pulse * 0.05));
    topG.addColorStop(1, rgba(loadCol, 0));
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, w, h * 0.38);

    // 4 subtle downward gravity compression chevron waves descending smoothly
    for (var i = 0; i < 4; i++) {
      var p = mod1(t * 0.20 + i * 0.25);
      // Slight deceleration near lower third showing postural compression load
      var easedY = Math.pow(p, 0.82);
      var y = lerp(h * 0.16, h * 0.78, easedY);
      var fade = Math.sin(p * PI) * 0.48;
      var halfW = lerp(w * 0.30, w * 0.22, easedY);
      var dropH = lerp(24 * S, 13 * S, easedY);

      // Soft muted downward chevron band
      ctx.strokeStyle = rgba(loadCol, fade * 0.32);
      ctx.lineWidth = Math.max(3.5, 6.0 * S);
      ctx.beginPath();
      ctx.moveTo(cx - halfW, y - dropH * 0.5);
      ctx.quadraticCurveTo(cx, y + dropH, cx + halfW, y - dropH * 0.5);
      ctx.stroke();

      // Crisp inner downward chevron vector
      ctx.strokeStyle = rgba(mixRgb(loadCol, C_CHAMP, 0.25), fade);
      ctx.lineWidth = Math.max(0.95, 1.4 * S);
      ctx.beginPath();
      ctx.moveTo(cx - halfW, y - dropH * 0.5);
      ctx.lineTo(cx, y + dropH * 0.55);
      ctx.lineTo(cx + halfW, y - dropH * 0.5);
      ctx.stroke();
    }

    // Subtle vertical plumb-line micro ticks lightly bowing under rhythmic weight
    var bow = (4 + pulse * 5) * S;
    ctx.strokeStyle = rgba(C_GOLD, 0.22);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.14);
    ctx.quadraticCurveTo(cx + bow, cy, cx, h * 0.84);
    ctx.stroke();

    ctx.restore();
    return true;
  }

  // 28. empathy-sono-deep
  if (type === 'empathy-sono-deep') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var horY = h * 0.44;
    var fx = cx + w * 0.05;
    var fy = h * 0.65;

    // Faint translucent tissue horizon hairline
    var hlg = ctx.createLinearGradient(w * 0.06, horY, w * 0.94, horY);
    hlg.addColorStop(0, rgba(C_SILVER, 0));
    hlg.addColorStop(0.5, rgba(C_SILVER, 0.32));
    hlg.addColorStop(1, rgba(C_SILVER, 0));
    ctx.strokeStyle = hlg;
    ctx.lineWidth = Math.max(0.85, 1.1 * S);
    ctx.beginPath();
    ctx.moveTo(w * 0.06, horY);
    ctx.lineTo(w * 0.94, horY);
    ctx.stroke();

    // Ultra-faint subsurface depth shimmer below tissue horizon
    var subG = ctx.createLinearGradient(0, horY, 0, h * 0.94);
    subG.addColorStop(0, rgba(C_CRIMSON, 0.08));
    subG.addColorStop(0.5, rgba(C_AMBER, 0.05));
    subG.addColorStop(1, rgba(C_CRIMSON, 0));
    ctx.fillStyle = subG;
    ctx.fillRect(0, horY, w, h * 0.50);

    // Clip sonar pings subtly to the subsurface zone beneath the tissue horizon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, horY);
    ctx.lineTo(w, horY);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();

    // 4 deep localized crimson-amber subsurface ache sonar pings
    for (var i = 0; i < 4; i++) {
      var p = mod1(t * 0.28 + i * 0.25);
      var rad = lerp(5 * S, Math.min(w * 0.34, h * 0.36), easeOutCubic(p));
      var fade = Math.sin(p * PI) * (1 - p * 0.42);
      var col = mixRgb(C_CRIMSON, C_AMBER, p * 0.7);
      ctx.strokeStyle = rgba(col, fade * 0.48);
      ctx.lineWidth = Math.max(0.9, (1.7 - p * 0.7) * S);
      ctx.beginPath();
      ctx.arc(fx, fy, rad, 0, TAU);
      ctx.stroke();
    }

    // Localized pulsing deep subsurface focal ache core
    var corePulse = 0.5 + 0.5 * Math.sin(t * 2.1);
    drawGlowDot(fx, fy, (18 + corePulse * 8) * S, C_CRIMSON, 0.32 + corePulse * 0.14);
    drawGlowDot(fx, fy, 7 * S, C_AMBER, 0.55);
    ctx.fillStyle = rgba(C_BLUSH, 0.75);
    ctx.beginPath();
    ctx.arc(fx, fy, Math.max(1.4, 2.2 * S), 0, TAU);
    ctx.fill();
    ctx.restore();

    // Faint attenuated echo glimmer where sonar meets the tissue horizon directly above
    var surfG = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 - 0.8), 2);
    drawGlowDot(fx, horY, 16 * S, C_AMBER, 0.18 * surfG);

    ctx.restore();
    return true;
  }

  // 29. empathy-knee-step
  if (type === 'empathy-knee-step') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Three stepped descending stair-contour points in soft muted gold
    var pts = [
      [w * 0.14, h * 0.32],
      [w * 0.34, h * 0.32],
      [w * 0.34, h * 0.50],
      [w * 0.56, h * 0.50],
      [w * 0.56, h * 0.68],
      [w * 0.78, h * 0.68],
      [w * 0.78, h * 0.84],
      [w * 0.90, h * 0.84]
    ];

    // Secondary soft echo stair contour shifted slightly down-right
    ctx.strokeStyle = rgba(C_GOLD, 0.16);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    for (var e = 0; e < pts.length; e++) {
      if (e === 0) ctx.moveTo(pts[e][0] + 6 * S, pts[e][1] + 7 * S);
      else ctx.lineTo(pts[e][0] + 6 * S, pts[e][1] + 7 * S);
    }
    ctx.stroke();

    // Primary soft muted-gold architectural stair contour
    var sg = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[7][0], pts[7][1]);
    sg.addColorStop(0, rgba(C_GOLD, 0.14));
    sg.addColorStop(0.5, rgba(C_CHAMP, 0.44));
    sg.addColorStop(1, rgba(C_GOLD, 0.18));
    ctx.strokeStyle = sg;
    ctx.lineWidth = Math.max(1.1, 1.55 * S);
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();

    // Subtle impact ripples triggered sequentially at the 3 step corners
    var corners = [
      [pts[1][0], pts[1][1]],
      [pts[3][0], pts[3][1]],
      [pts[5][0], pts[5][1]]
    ];
    for (var c = 0; c < 3; c++) {
      var cp = mod1(t * 0.30 - c * 0.28);
      var cx2 = corners[c][0];
      var cy2 = corners[c][1];

      // Resting subtle corner marker dot
      ctx.fillStyle = rgba(C_CHAMP, 0.55);
      ctx.beginPath();
      ctx.arc(cx2, cy2, Math.max(1.4, 2.0 * S), 0, TAU);
      ctx.fill();

      // Impact ripple expanding cleanly around step corner
      if (cp < 0.72) {
        var rp = cp / 0.72;
        var ep = easeOutCubic(rp);
        var fade = Math.sin(rp * PI) * (1 - rp * 0.35);
        var rCol = mixRgb(C_AMBER, C_CHAMP, rp);
        drawGlowDot(cx2, cy2, lerp(6 * S, 18 * S, ep), rCol, fade * 0.42);
        ctx.strokeStyle = rgba(rCol, fade * 0.50);
        ctx.lineWidth = Math.max(0.85, (1.4 - rp * 0.5) * S);
        ctx.beginPath();
        ctx.arc(cx2, cy2, lerp(4 * S, 28 * S, ep), 0, TAU);
        ctx.stroke();
      }
    }
    ctx.restore();
    return true;
  }

  // 30. empathy-gastric-burn
  if (type === 'empathy-gastric-burn') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var heatCol = mixRgb(C_AMBER, C_CORAL, 0.56);
    var simmer = 0.5 + 0.5 * Math.sin(t * 1.45);

    // Soft simmering evening orange-coral warmth at lower center
    var bg = ctx.createRadialGradient(cx, h * 0.92, 4, cx, h * 0.92, Math.min(w, h) * 0.42);
    bg.addColorStop(0, rgba(heatCol, 0.20 + simmer * 0.06));
    bg.addColorStop(0.55, rgba(C_CORAL, 0.09));
    bg.addColorStop(1, rgba(C_AMBER, 0));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 6 faint restless orange-coral heat wisps curling subtly upward from lower center
    for (var wIdx = 0; wIdx < 6; wIdx++) {
      var offX = (wIdx - 2.5) * 26 * S;
      var wH = h * (0.42 + (wIdx % 3) * 0.10);
      var baseX = cx + offX;
      var baseY = h * 0.90;
      var phase = wIdx * 1.25;
      var curlAmp = (11 + (wIdx % 2) * 5) * S;

      var wg = ctx.createLinearGradient(baseX, baseY, baseX, baseY - wH);
      wg.addColorStop(0, rgba(C_AMBER, 0.06));
      wg.addColorStop(0.32, rgba(heatCol, 0.30));
      wg.addColorStop(0.72, rgba(C_CORAL, 0.18));
      wg.addColorStop(1, rgba(C_CORAL, 0));

      ctx.beginPath();
      for (var s = 0; s <= 24; s++) {
        var u = s / 24;
        var px = baseX + Math.sin(u * PI * 2.6 - t * (1.55 + (wIdx % 3) * 0.22) + phase) * curlAmp * Math.sin(u * PI * 0.9);
        var py = baseY - u * wH;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = wg;
      ctx.lineWidth = Math.max(2.6, 5.0 * S);
      ctx.stroke();

      ctx.strokeStyle = rgba(mixRgb(heatCol, C_CHAMP, 0.3), 0.26);
      ctx.lineWidth = Math.max(0.85, 1.15 * S);
      ctx.stroke();
    }

    // 14 restless micro heat embers drifting lazily upward
    for (var m = 0; m < 14; m++) {
      var mp = mod1(t * (0.14 + (m % 4) * 0.03) + m * 0.179);
      var mx = cx + ((m % 6) - 2.5) * 24 * S + Math.sin(t * 2.3 + m * 1.7) * 10 * S;
      var my = lerp(h * 0.90, h * 0.34, mp);
      var mf = Math.sin(mp * PI) * (1 - mp * 0.35);
      drawGlowDot(mx, my, (3.6 + (m % 2) * 1.6) * S, m % 2 === 0 ? C_CORAL : C_AMBER, mf * 0.44);
    }
    ctx.restore();
    return true;
  }

  // 31. empathy-rhinitis-stuffy
  if (type === 'empathy-rhinitis-stuffy') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    // Gentle constrained breath attempt (tries to widen slightly then tightens)
    var tryExpand = Math.pow(0.5 + 0.5 * Math.sin(t * 1.15), 2);

    // Subtle cool twilight constriction vignettes on left & right edges
    var lG = ctx.createLinearGradient(0, 0, w * 0.24, 0);
    lG.addColorStop(0, rgba(C_SLATE, 0.16 - tryExpand * 0.04));
    lG.addColorStop(1, rgba(C_SLATE, 0));
    ctx.fillStyle = lG;
    ctx.fillRect(0, 0, w * 0.24, h);

    var rG = ctx.createLinearGradient(w, 0, w * 0.76, 0);
    rG.addColorStop(0, rgba(C_SLATE, 0.16 - tryExpand * 0.04));
    rG.addColorStop(1, rgba(C_SLATE, 0));
    ctx.fillStyle = rG;
    ctx.fillRect(w * 0.76, 0, w * 0.24, h);

    // 5 compressed narrow choppy cool-gray wave bands across mid-frame
    var bandGap = (9.5 + tryExpand * 4.5) * S;
    for (var b = 0; b < 5; b++) {
      var by = cy + (b - 2) * bandGap;
      var col = b % 2 === 0 ? C_SLATE : C_SILVER;
      var alpha = (0.36 - Math.abs(b - 2) * 0.06) * (0.85 + tryExpand * 0.15);

      ctx.beginPath();
      for (var i = 0; i <= 40; i++) {
        var u = i / 40;
        var px = lerp(w * 0.10, w * 0.90, u);
        var env = Math.sin(u * PI);
        var chop = (Math.sin(u * PI * 7.5 - t * 1.6 + b * 1.3) * 3.2
          + Math.cos(u * PI * 12.0 + t * 1.1 - b) * 1.4) * S * env;
        var py = by + chop;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba(col, alpha);
      ctx.lineWidth = Math.max(0.95, 1.35 * S);
      ctx.stroke();
    }

    // 10 hesitant pale-silver air motes drifting slowly through narrow channel
    for (var m = 0; m < 10; m++) {
      var mp = mod1(t * (0.07 + (m % 3) * 0.018) + m * 0.19);
      var mx = lerp(w * 0.16, w * 0.84, mp);
      var my = cy + ((m % 5) - 2) * bandGap * 0.85 + Math.sin(t * 2.2 + m) * 2.5 * S;
      var mf = Math.sin(mp * PI);
      drawGlowDot(mx, my, 4.5 * S, C_SILVER, mf * 0.38);
    }
    ctx.restore();
    return true;
  }

  // 32. empathy-tmj-click
  if (type === 'empathy-tmj-click') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Subtly tilted calibration hairline (~4.5 degrees asymmetry)
    var tilt = 0.078 + Math.sin(t * 0.55) * 0.012;
    var span = w * 0.38;
    var x0 = cx - Math.cos(tilt) * span;
    var y0 = cy - Math.sin(tilt) * span;
    var x1 = cx + Math.cos(tilt) * span;
    var y1 = cy + Math.sin(tilt) * span;

    var lg = ctx.createLinearGradient(x0, y0, x1, y1);
    lg.addColorStop(0, rgba(C_CHAMP, 0));
    lg.addColorStop(0.28, rgba(C_CORAL, 0.36));
    lg.addColorStop(0.5, rgba(C_CHAMP, 0.42));
    lg.addColorStop(0.75, rgba(C_SILVER, 0.24));
    lg.addColorStop(1, rgba(C_SILVER, 0));
    ctx.strokeStyle = lg;
    ctx.lineWidth = Math.max(0.85, 1.15 * S);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // Delicate center calibration pivot mark
    ctx.strokeStyle = rgba(C_CHAMP, 0.44);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6 * S);
    ctx.lineTo(cx, cy + 6 * S);
    ctx.stroke();

    // Off-center asymmetric clicking sonar arc on the left side of the tilted line
    var clickX = cx - Math.cos(tilt) * (w * 0.21);
    var clickY = cy - Math.sin(tilt) * (w * 0.21);
    var cPhase = mod1(t * 0.42);
    var clickCol = mixRgb(C_CORAL, C_CHAMP, 0.42);

    // Subtle quiet resting hinge dot on right side for asymmetric contrast
    var quietX = cx + Math.cos(tilt) * (w * 0.21);
    var quietY = cy + Math.sin(tilt) * (w * 0.21);
    ctx.fillStyle = rgba(C_SILVER, 0.32);
    ctx.beginPath();
    ctx.arc(quietX, quietY, Math.max(1.4, 2.0 * S), 0, TAU);
    ctx.fill();

    // Asymmetric clicking sonar arc + subtle double-tap echo on left side
    for (var k = 0; k < 2; k++) {
      var sub = cPhase - k * 0.14;
      if (sub > 0 && sub < 0.72) {
        var sp = sub / 0.72;
        var ep = easeOutCubic(sp);
        var rad = lerp(6 * S, 46 * S, ep);
        var fade = Math.sin(sp * PI) * (1 - sp * 0.45);
        var arcCenter = PI + tilt;
        var halfArc = 0.96;

        ctx.strokeStyle = rgba(k === 0 ? clickCol : C_CHAMP, fade * (k === 0 ? 0.62 : 0.36));
        ctx.lineWidth = Math.max(1.0, (1.8 - sp * 0.7) * S);
        ctx.beginPath();
        ctx.arc(clickX, clickY, rad, arcCenter - halfArc, arcCenter + halfArc);
        ctx.stroke();

        // Subtle opposite minor click arc
        ctx.strokeStyle = rgba(clickCol, fade * 0.26);
        ctx.lineWidth = Math.max(0.8, 1.0 * S);
        ctx.beginPath();
        ctx.arc(clickX, clickY, rad * 0.72, tilt - 0.55, tilt + 0.55);
        ctx.stroke();
      }
    }

    // Crisp transient click spark right at trigger onset
    var snap = cPhase < 0.16 ? Math.sin((cPhase / 0.16) * PI) : 0;
    drawGlowDot(clickX, clickY, (8 + snap * 10) * S, clickCol, 0.30 + snap * 0.45);
    if (snap > 0.15) {
      drawStarGlint(clickX, clickY, 6.5 * S * snap, C_PEARL, snap * 0.78, tilt);
    } else {
      ctx.fillStyle = rgba(clickCol, 0.65);
      ctx.beginPath();
      ctx.arc(clickX, clickY, Math.max(1.5, 2.2 * S), 0, TAU);
      ctx.fill();
    }

    ctx.restore();
    return true;
  }

  // 33. empathy-hifu-mirror
  if (type === 'empathy-hifu-mirror') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Faint subtle editorial vanity mirror contour guide lines & delicate corner ticks
    var pad = Math.max(14, 20 * S);
    var arm = Math.max(12, 18 * S);
    ctx.strokeStyle = rgba(C_SILVER, 0.24);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.beginPath();
    ctx.moveTo(pad, pad + arm); ctx.lineTo(pad, pad); ctx.lineTo(pad + arm, pad);
    ctx.moveTo(w - pad - arm, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + arm);
    ctx.moveTo(pad, h - pad - arm); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + arm, h - pad);
    ctx.moveTo(w - pad - arm, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - arm);
    ctx.stroke();

    // Subtle delicate oval/contour symmetry guide arcs framing center
    var ovalRx = Math.min(w * 0.28, 145 * S);
    var ovalRy = Math.min(h * 0.36, 150 * S);
    traceEllipse(cx, cy, ovalRx, ovalRy, 0, -PI * 0.34, PI * 0.34, 28);
    ctx.strokeStyle = rgba(C_CHAMP, 0.22);
    ctx.lineWidth = Math.max(0.8, 1.0 * S);
    ctx.stroke();

    traceEllipse(cx, cy, ovalRx, ovalRy, 0, PI * 0.66, PI * 1.34, 28);
    ctx.strokeStyle = rgba(C_SILVER, 0.22);
    ctx.stroke();

    // Delicate champagne-silver mirror light reflection sweep gliding diagonally across frame
    var sweepCycle = mod1(t * 0.22);
    var sweepU = sweepCycle < 0.72 ? easeInOutSine(sweepCycle / 0.72) : -1;
    if (sweepU >= 0) {
      var sweepFade = Math.sin(sweepU * PI);
      var offset = lerp(-diag * 0.65, diag * 0.65, sweepU);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.56);

      // Wide silky mirror sheen band
      var bandW = Math.min(w, h) * 0.34;
      var mg = ctx.createLinearGradient(offset - bandW, 0, offset + bandW, 0);
      mg.addColorStop(0, rgba(C_SILVER, 0));
      mg.addColorStop(0.36, rgba(C_SILVER, sweepFade * 0.14));
      mg.addColorStop(0.50, rgba(C_PEARL, sweepFade * 0.24));
      mg.addColorStop(0.64, rgba(C_CHAMP, sweepFade * 0.14));
      mg.addColorStop(1, rgba(C_CHAMP, 0));
      ctx.fillStyle = mg;
      ctx.fillRect(offset - bandW, -diag, bandW * 2, diag * 2);

      // Companion narrow specular reflection stripe
      var thinOff = offset + bandW * 0.42;
      var thinW = Math.max(6, 11 * S);
      var tg = ctx.createLinearGradient(thinOff - thinW, 0, thinOff + thinW, 0);
      tg.addColorStop(0, rgba(C_PEARL, 0));
      tg.addColorStop(0.5, rgba(C_PEARL, sweepFade * 0.22));
      tg.addColorStop(1, rgba(C_PEARL, 0));
      ctx.fillStyle = tg;
      ctx.fillRect(thinOff - thinW, -diag, thinW * 2, diag * 2);
      ctx.restore();
    }

    // Subtle pearlescent contour dust glints softly revealed as mirror sweep passes
    for (var g = 0; g < 8; g++) {
      var ang = (g / 8) * TAU + 0.35;
      var gx = cx + Math.cos(ang) * ovalRx;
      var gy = cy + Math.sin(ang) * ovalRy;
      var proj = ((gx - cx) * Math.cos(0.56) - (gy - cy) * Math.sin(0.56)) / (diag * 0.65);
      var sweepPos = sweepU >= 0 ? lerp(-1, 1, sweepU) : -5;
      var prox = Math.exp(-Math.pow((proj - sweepPos) * 4.5, 2));
      var gAlpha = 0.14 + prox * 0.62;
      drawGlowDot(gx, gy, (4 + prox * 5) * S, g % 2 === 0 ? C_CHAMP : C_SILVER, gAlpha * 0.5);
      if (prox > 0.25) {
        drawStarGlint(gx, gy, 5.2 * S * prox, C_PEARL, prox * 0.78, t * 0.4 + g);
      }
    }
    ctx.restore();
    return true;
  }

  return false;
}

var SPECIALTY_EXTRA_FX_SOURCE = drawSpecialtyExtraMotionFx.toString();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { drawSpecialtyExtraMotionFx: drawSpecialtyExtraMotionFx, SPECIALTY_EXTRA_FX_SOURCE: SPECIALTY_EXTRA_FX_SOURCE };
}
if (typeof window !== 'undefined') {
  window.drawSpecialtyExtraMotionFx = drawSpecialtyExtraMotionFx;
}
