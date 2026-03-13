/* ═══════════════════════════════════════════
   Generative Architecture Canvas Renders
   ═══════════════════════════════════════════ */

/**
 * Helper: size a canvas to fit its parent element.
 */
function sizeCanvas(canvas) {
    const item = canvas.parentElement;
    const r = item.getBoundingClientRect();
    canvas.width = Math.max(r.width, 300);
    canvas.height = Math.max(r.height, 260);
}

/**
 * Draw the hero: nocturnal glass tower skyline.
 */
export function drawHero(canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;

    // Sky gradient — deep indigo night
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#05030f');
    sky.addColorStop(0.35, '#120825');
    sky.addColorStop(0.7, '#1e0a20');
    sky.addColorStop(1, '#080408');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Stars
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 180; i++) {
        const sx = Math.random() * W, sy = Math.random() * H * 0.55, ss = Math.random() * 1.5;
        ctx.beginPath(); ctx.arc(sx, sy, ss, 0, Math.PI * 2); ctx.fill();
    }

    // Moon halo
    const moon = ctx.createRadialGradient(W * 0.78, H * 0.1, 2, W * 0.78, H * 0.1, 90);
    moon.addColorStop(0, 'rgba(255,248,220,0.95)');
    moon.addColorStop(0.15, 'rgba(255,240,180,0.4)');
    moon.addColorStop(1, 'transparent');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.arc(W * 0.78, H * 0.1, 15, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,248,220,0.95)'; ctx.fill();

    // Background city
    ctx.fillStyle = 'rgba(12,6,28,0.92)';
    const bldgs = [[0.03, 0.52, 0.08, 0.48], [0.12, 0.44, 0.06, 0.56], [0.2, 0.55, 0.09, 0.45], [0.3, 0.48, 0.07, 0.52], [0.63, 0.46, 0.08, 0.54], [0.72, 0.52, 0.06, 0.48], [0.8, 0.44, 0.07, 0.56], [0.89, 0.5, 0.09, 0.5]];
    bldgs.forEach(([bx, by, bw, bh]) => { ctx.fillRect(bx * W, by * H, bw * W, bh * H); });

    // Distant lit windows in city
    ctx.fillStyle = 'rgba(255,200,80,0.4)';
    for (let i = 0; i < 60; i++) { ctx.fillRect(Math.random() * W * 0.95, H * 0.45 + Math.random() * H * 0.1, 3, 3); }

    // MAIN TOWER
    const tw = W * 0.16, th = H * 0.82, tx = W * 0.42, ty = H - th;
    const tg = ctx.createLinearGradient(tx, 0, tx + tw, 0);
    tg.addColorStop(0, 'rgba(18,10,40,0.98)');
    tg.addColorStop(0.25, 'rgba(35,20,65,0.9)');
    tg.addColorStop(0.55, 'rgba(55,35,90,0.85)');
    tg.addColorStop(0.8, 'rgba(30,18,55,0.9)');
    tg.addColorStop(1, 'rgba(12,6,28,0.98)');
    ctx.fillStyle = tg;
    ctx.fillRect(tx, ty, tw, th);

    // Glass floor lines
    ctx.strokeStyle = 'rgba(180,140,255,0.12)'; ctx.lineWidth = 0.6;
    for (let fy = ty; fy < H; fy += th / 45) { ctx.beginPath(); ctx.moveTo(tx, fy); ctx.lineTo(tx + tw, fy); ctx.stroke(); }
    // Vertical mullion
    ctx.strokeStyle = 'rgba(180,140,255,0.08)'; ctx.lineWidth = 0.8;
    for (let fx = 0; fx < 5; fx++) { ctx.beginPath(); ctx.moveTo(tx + tw * fx / 4, ty); ctx.lineTo(tx + tw * fx / 4, H); ctx.stroke(); }

    // Lit windows
    for (let row = 1; row < 42; row++) {
        for (let col = 0; col < 4; col++) {
            if (Math.random() > 0.3) {
                const wx = tx + col * (tw / 4) + tw * 0.04, wy = ty + row * (th / 44) + 2;
                const ww = tw / 4 * 0.65, wh = th / 44 * 0.55;
                const wc = Math.random();
                ctx.fillStyle = wc > 0.6 ? `rgba(255,220,120,${0.6 + Math.random() * 0.3})` : `rgba(180,210,255,${0.4 + Math.random() * 0.3})`;
                ctx.fillRect(wx, wy, ww, wh);
                if (wc > 0.6) {
                    const wg = ctx.createRadialGradient(wx + ww / 2, wy + wh / 2, 0, wx + ww / 2, wy + wh / 2, ww * 1.5);
                    wg.addColorStop(0, 'rgba(255,200,80,0.15)'); wg.addColorStop(1, 'transparent');
                    ctx.fillStyle = wg; ctx.fillRect(wx - ww, wy - wh, ww * 3, wh * 3);
                }
            }
        }
    }

    // Spire
    ctx.fillStyle = 'rgba(60,40,100,0.95)';
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + tw, ty); ctx.lineTo(tx + tw * 0.55, ty - H * 0.1); ctx.lineTo(tx + tw * 0.45, ty - H * 0.1); ctx.closePath(); ctx.fill();
    // Spire light
    ctx.fillStyle = 'rgba(200,150,255,0.6)'; ctx.beginPath(); ctx.arc(tx + tw * 0.5, ty - H * 0.1, 4, 0, Math.PI * 2); ctx.fill();
    const spireGlow = ctx.createRadialGradient(tx + tw * 0.5, ty - H * 0.1, 0, tx + tw * 0.5, ty - H * 0.1, 60);
    spireGlow.addColorStop(0, 'rgba(200,150,255,0.3)'); spireGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = spireGlow; ctx.fillRect(tx - 30, ty - H * 0.1 - 30, tw + 60, 80);

    // Ground glow
    const gg = ctx.createRadialGradient(tx + tw / 2, H, 0, tx + tw / 2, H, W * 0.35);
    gg.addColorStop(0, 'rgba(100,60,180,0.3)'); gg.addColorStop(1, 'transparent');
    ctx.fillStyle = gg; ctx.fillRect(0, H - 100, W, 100);

    // Water reflection
    ctx.save(); ctx.globalAlpha = 0.12;
    for (let row = 1; row < 42; row++) {
        for (let col = 0; col < 4; col++) {
            if (Math.random() > 0.35) {
                const wx = tx + col * (tw / 4) + tw * 0.04, distY = row * (th / 44) * 2;
                ctx.fillStyle = 'rgba(255,200,100,0.5)'; ctx.fillRect(wx, H + distY * 0.15, tw / 4 * 0.6, th / 44 * 0.3);
            }
        }
    }
    ctx.restore();
}

/**
 * Project render functions — one per work item.
 */
export const projectRenderers = [
    // 0: Villa Solara — poolside concrete villa
    function villaSolara(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.58);
        sky.addColorStop(0, '#a8c8e0'); sky.addColorStop(1, '#d8e8f0');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = '#ffe080';
        for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(W * 0.85, 0); ctx.lineTo(W * (0.6 + i * 0.08), H * 0.6); ctx.lineTo(W * (0.65 + i * 0.08), H * 0.6); ctx.closePath(); ctx.fill(); }
        ctx.restore();
        const lawn = ctx.createLinearGradient(0, H * 0.58, 0, H);
        lawn.addColorStop(0, '#8aad60'); lawn.addColorStop(1, '#6a8d44');
        ctx.fillStyle = lawn; ctx.fillRect(0, H * 0.58, W, H * 0.42);
        ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(0, H * 0.58, W, H * 0.04);
        const pool = ctx.createLinearGradient(0, H * 0.6, 0, H * 0.76);
        pool.addColorStop(0, '#4aadcc'); pool.addColorStop(1, '#1a7a9a');
        ctx.fillStyle = pool; ctx.fillRect(W * 0.04, H * 0.61, W * 0.33, H * 0.16);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
        for (let px = W * 0.04; px < W * 0.37; px += W * 0.025) { ctx.beginPath(); ctx.moveTo(px, H * 0.61); for (let sx = px; sx < px + W * 0.025; sx += 3) { ctx.lineTo(sx, H * 0.61 + Math.sin(sx * 0.2) * 2); } ctx.stroke(); }
        ctx.fillStyle = '#d8d0b8'; ctx.fillRect(W * 0.03, H * 0.59, W * 0.35, H * 0.02); ctx.fillRect(W * 0.03, H * 0.77, W * 0.35, H * 0.02);
        const hx = W * 0.4, hy = H * 0.18, hw = W * 0.56, hh = H * 0.43;
        ctx.fillStyle = '#ddd5c4'; ctx.fillRect(hx, hy, hw, hh);
        ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(hx + hw * 0.7, hy, hw * 0.3, hh);
        ctx.fillStyle = '#c8c0ae'; ctx.fillRect(hx - W * 0.01, hy - H * 0.035, hw + W * 0.02, H * 0.038);
        ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(hx, hy, hw, H * 0.03);
        const glassG = ctx.createLinearGradient(hx, 0, hx + hw, 0);
        glassG.addColorStop(0, 'rgba(160,190,210,0.75)'); glassG.addColorStop(0.5, 'rgba(200,220,235,0.8)'); glassG.addColorStop(1, 'rgba(140,175,200,0.7)');
        ctx.fillStyle = glassG; ctx.fillRect(hx + hw * 0.03, hy + hh * 0.45, hw * 0.9, hh * 0.48);
        ctx.strokeStyle = 'rgba(180,170,155,0.6)'; ctx.lineWidth = 1.5;
        [0.25, 0.5, 0.75].forEach(fx => { ctx.beginPath(); ctx.moveTo(hx + hw * fx, hy + hh * 0.45); ctx.lineTo(hx + hw * fx, hy + hh * 0.93); ctx.stroke(); });
        ctx.fillStyle = 'rgba(160,190,210,0.5)'; ctx.fillRect(hx + hw * 0.03, hy + hh * 0.1, hw * 0.9, hh * 0.25);
        ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = 'white'; ctx.fillRect(hx + hw * 0.04, hy + hh * 0.46, hw * 0.08, hh * 0.45); ctx.restore();
        ctx.fillStyle = '#b8b0a0'; ctx.fillRect(hx, hy + hh * 0.42, hw * 0.35, H * 0.025);
        ctx.fillStyle = 'rgba(30,20,15,0.9)'; ctx.fillRect(hx + hw * 0.48, hy + hh * 0.55, hw * 0.1, hh * 0.38);
        [[W * 0.02, H * 0.56], [W * 0.35, H * 0.55], [W * 0.97, H * 0.54]].forEach(([tx, ty]) => {
            ctx.fillStyle = 'rgba(55,85,35,0.75)'; ctx.beginPath(); ctx.arc(tx, ty, W * 0.028, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(35,60,20,0.55)'; ctx.beginPath(); ctx.arc(tx + W * 0.01, ty + H * 0.015, W * 0.02, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#6a5030'; ctx.fillRect(tx - W * 0.004, ty + W * 0.025, W * 0.008, H * 0.04);
        });
    },

    // 1: Tour Lumière — glass tower, blue twilight
    function tourLumiere(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#08101e'); sky.addColorStop(0.5, '#102040'); sky.addColorStop(1, '#081528');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(Math.random() * W, Math.random() * H * 0.4, Math.random() * 1.2, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = 'rgba(8,14,28,0.95)';
        [[0, 0.55, 0.13, 0.45], [0.14, 0.5, 0.09, 0.5], [0.74, 0.48, 0.12, 0.52], [0.87, 0.55, 0.13, 0.45]].forEach(([x, y, w, h]) => ctx.fillRect(x * W, y * H, w * W, h * H));
        ctx.fillStyle = 'rgba(255,200,100,0.4)';
        for (let i = 0; i < 40; i++) { ctx.fillRect(Math.random() * W * 0.92 + W * 0.04, (H * 0.5 + Math.random() * H * 0.1), 4, 3); }
        const tw = W * 0.28, th = H * 0.9, tx = (W - tw) / 2;
        const tg = ctx.createLinearGradient(tx, 0, tx + tw, 0);
        tg.addColorStop(0, 'rgba(12,22,45,0.98)'); tg.addColorStop(0.2, 'rgba(25,45,80,0.9)'); tg.addColorStop(0.45, 'rgba(45,75,120,0.85)'); tg.addColorStop(0.7, 'rgba(30,55,90,0.88)'); tg.addColorStop(1, 'rgba(10,18,38,0.98)');
        ctx.fillStyle = tg; ctx.fillRect(tx, H - th, tw, th);
        ctx.strokeStyle = 'rgba(100,160,220,0.18)'; ctx.lineWidth = 0.7;
        for (let fy = H - th; fy < H; fy += th / 48) { ctx.beginPath(); ctx.moveTo(tx, fy); ctx.lineTo(tx + tw, fy); ctx.stroke(); }
        ctx.strokeStyle = 'rgba(100,160,220,0.1)'; ctx.lineWidth = 1;
        for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(tx + tw * i / 5, H - th); ctx.lineTo(tx + tw * i / 5, H); ctx.stroke(); }
        for (let row = 2; row < 46; row++) {
            for (let col = 0; col < 5; col++) {
                if (Math.random() > 0.28) {
                    const light = Math.random() > 0.5 ? `rgba(255,215,100,0.7)` : `rgba(180,215,255,0.5)`;
                    ctx.fillStyle = light; ctx.fillRect(tx + col * (tw / 5) + tw * 0.025, (H - th) + row * (th / 48) + 1, tw / 5 * 0.7, th / 48 * 0.6);
                }
            }
        }
        ctx.fillStyle = 'rgba(20,35,65,0.95)';
        ctx.beginPath(); ctx.moveTo(tx, H - th); ctx.lineTo(tx + tw, H - th); ctx.lineTo(tx + tw * 0.6, H - th - H * 0.07); ctx.lineTo(tx + tw * 0.4, H - th - H * 0.07); ctx.closePath(); ctx.fill();
        const agl = ctx.createRadialGradient(tx + tw / 2, H - th - H * 0.075, 0, tx + tw / 2, H - th - H * 0.075, 40);
        agl.addColorStop(0, 'rgba(255,100,100,0.5)'); agl.addColorStop(1, 'transparent');
        ctx.fillStyle = agl; ctx.fillRect(0, 0, W, H);
        ctx.save(); ctx.globalAlpha = 0.1; ctx.scale(1, -0.25); ctx.fillStyle = tg; ctx.fillRect(tx, -(H + 5), tw, th); ctx.restore();
    },

    // 2: Maison Brume — foggy hillside
    function maisonBrume(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#d8e2e8'); sky.addColorStop(0.6, '#c0ced8'); sky.addColorStop(1, '#a8bcc8');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        [0.28, 0.45, 0.58, 0.7].forEach((y, i) => {
            const fg = ctx.createLinearGradient(0, (y - .06) * H, 0, (y + .08) * H);
            fg.addColorStop(0, 'transparent'); fg.addColorStop(0.5, `rgba(215,225,235,${.35 - i * .06})`); fg.addColorStop(1, 'transparent');
            ctx.fillStyle = fg; ctx.fillRect(0, (y - .06) * H, W, H * .14);
        });
        [['rgba(100,120,105,0.5)', H * 0.45], ['rgba(80,105,82,0.65)', H * 0.55], ['rgba(65,88,65,0.8)', H * 0.65]].forEach(([col, base]) => {
            ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, base);
            for (let x = 0; x <= W; x += W / 20) { ctx.lineTo(x, base - Math.sin(x / W * Math.PI * 2.5 + base) * H * 0.12); }
            ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
        });
        const hx = W * 0.22, hy = H * 0.42, hw = W * 0.56, hh = H * 0.3;
        ctx.fillStyle = '#ccc4b4'; ctx.fillRect(hx, hy, hw, hh);
        ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(hx + hw * 0.55, hy, hw * 0.45, hh);
        ctx.fillStyle = '#484038'; ctx.fillRect(hx - W * 0.015, hy - H * 0.04, hw + W * 0.03, H * 0.045);
        const wg = ctx.createLinearGradient(hx, 0, hx + hw, 0);
        wg.addColorStop(0, 'rgba(130,160,180,0.8)'); wg.addColorStop(0.5, 'rgba(180,200,215,0.7)'); wg.addColorStop(1, 'rgba(110,145,165,0.75)');
        ctx.fillStyle = wg; ctx.fillRect(hx + hw * 0.07, hy + hh * 0.25, hw * 0.84, hh * 0.38);
        ctx.strokeStyle = 'rgba(160,150,135,0.5)'; ctx.lineWidth = 1.5;
        [0.35, 0.65].forEach(fx => { ctx.beginPath(); ctx.moveTo(hx + hw * fx, hy + hh * 0.25); ctx.lineTo(hx + hw * fx, hy + hh * 0.63); ctx.stroke(); });
        ctx.fillStyle = '#584840'; ctx.fillRect(hx + hw * 0.72, hy - hh * 0.28, hw * 0.07, hh * 0.3);
        ctx.fillStyle = 'rgba(215,225,235,0.4)'; ctx.beginPath(); ctx.arc(hx + hw * 0.755, hy - hh * 0.32, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + hw * 0.765, hy - hh * 0.42, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(160,150,135,0.5)'; ctx.fillRect(hx + hw * 0.42, hy + hh, hw * 0.16, H * 0.2);
    },

    // 3: Pavillon Zénith — brutalist cultural centre
    function pavillonZenith(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.58);
        sky.addColorStop(0, '#e8e0d0'); sky.addColorStop(1, '#f0e8d8');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        const sg = ctx.createRadialGradient(W * 0.82, H * 0.1, 0, W * 0.82, H * 0.1, H * 0.35);
        sg.addColorStop(0, 'rgba(255,220,120,0.5)'); sg.addColorStop(1, 'transparent');
        ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#c8c0b0'; ctx.fillRect(0, H * 0.58, W, H * 0.42);
        ctx.strokeStyle = 'rgba(0,0,0,0.05)'; ctx.lineWidth = 1;
        for (let gx = 0; gx < W; gx += W / 10) { ctx.beginPath(); ctx.moveTo(gx, H * 0.58); ctx.lineTo(gx, H); ctx.stroke(); }
        for (let gy = H * 0.58; gy < H; gy += H / 8) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
        const wf = ctx.createLinearGradient(0, H * 0.78, 0, H * 0.86);
        wf.addColorStop(0, '#7aacbc'); wf.addColorStop(1, '#4a8aaa');
        ctx.fillStyle = wf; ctx.fillRect(W * 0.55, H * 0.78, W * 0.42, H * 0.08);
        const bx = W * 0.05, by = H * 0.25, bw = W * 0.9, bh = H * 0.35;
        ctx.fillStyle = '#c8c0b0'; ctx.fillRect(bx, by, bw, bh);
        [0.33, 0.66].forEach(sy => { ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(bx, by + bh * sy - 2, bw, 8); });
        ctx.fillStyle = '#b0a898'; ctx.fillRect(bx - W * 0.04, by - H * 0.04, bw + W * 0.08, H * 0.05);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(bx - W * 0.04, by + H * 0.005, bw + W * 0.08, H * 0.015);
        ctx.fillStyle = '#b8b0a0';
        [0.12, 0.25, 0.38, 0.51, 0.64, 0.77].forEach(cx => {
            ctx.fillRect(bx + bw * cx - W * 0.012, by, W * 0.024, bh);
            ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(bx + bw * cx + W * 0.008, by, W * 0.004, bh); ctx.fillStyle = '#b8b0a0';
        });
        ctx.fillStyle = 'rgba(35,25,15,0.8)';
        [[0.07, 0.15, 0.14, 0.6], [0.24, 0.15, 0.12, 0.6], [0.4, 0.15, 0.18, 0.6], [0.62, 0.15, 0.12, 0.6], [0.78, 0.15, 0.14, 0.6]].forEach(([rx, ry, rw, rh]) => {
            ctx.fillRect(bx + bw * rx, by + bh * ry, bw * rw, bh * rh);
            const ig = ctx.createRadialGradient(bx + bw * (rx + rw / 2), by + bh * (ry + rh / 2), 0, bx + bw * (rx + rw / 2), by + bh * (ry + rh / 2), bw * rw);
            ig.addColorStop(0, 'rgba(255,190,80,0.15)'); ig.addColorStop(1, 'transparent');
            ctx.fillStyle = ig; ctx.fillRect(bx + bw * rx, by + bh * ry, bw * rw, bh * rh);
        });
        ctx.fillStyle = 'rgba(50,40,30,0.6)';
        [[W * 0.35, H * 0.59], [W * 0.48, H * 0.58], [W * 0.61, H * 0.6], [W * 0.75, H * 0.59]].forEach(([px, py]) => {
            ctx.fillRect(px, py - H * 0.06, W * 0.008, H * 0.06); ctx.beginPath(); ctx.arc(px + W * 0.004, py - H * 0.065, W * 0.006, 0, Math.PI * 2); ctx.fill();
        });
    },

    // 4: Résidence Ombre — black coastal home
    function residenceOmbre(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
        sky.addColorStop(0, '#08101a'); sky.addColorStop(0.3, '#15253a'); sky.addColorStop(0.65, '#2a3848'); sky.addColorStop(1, '#1a2d38');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.6);
        const hg = ctx.createLinearGradient(0, H * 0.48, 0, H * 0.62);
        hg.addColorStop(0, 'transparent'); hg.addColorStop(0.5, 'rgba(255,130,40,0.35)'); hg.addColorStop(1, 'transparent');
        ctx.fillStyle = hg; ctx.fillRect(0, H * 0.48, W, H * 0.14);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(Math.random() * W, Math.random() * H * 0.45, Math.random() * 1.1, 0, Math.PI * 2); ctx.fill(); }
        const oc = ctx.createLinearGradient(0, H * 0.6, 0, H);
        oc.addColorStop(0, '#0f2535'); oc.addColorStop(0.5, '#0a1c28'); oc.addColorStop(1, '#060f18');
        ctx.fillStyle = oc; ctx.fillRect(0, H * 0.6, W, H * 0.4);
        ctx.strokeStyle = 'rgba(80,140,180,0.2)'; ctx.lineWidth = 1;
        for (let wv = 0; wv < 7; wv++) { ctx.beginPath(); for (let x = 0; x <= W; x += 8) { ctx.lineTo(x, H * (0.62 + wv * 0.04) + Math.sin(x * 0.04 + wv) * 4); } ctx.stroke(); }
        const mr = ctx.createLinearGradient(W * 0.45, H * 0.6, W * 0.55, H);
        mr.addColorStop(0, 'rgba(255,240,180,0.12)'); mr.addColorStop(1, 'transparent');
        ctx.fillStyle = mr; ctx.fillRect(W * 0.3, H * 0.6, W * 0.4, H * 0.4);
        ctx.fillStyle = 'rgba(255,248,220,0.9)'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.08, H * 0.04, 0, Math.PI * 2); ctx.fill();
        const hx = W * 0.06, hy = H * 0.2, hw = W * 0.88, hh = H * 0.42;
        ctx.fillStyle = '#1a1410'; ctx.fillRect(hx, hy, hw, hh);
        ctx.strokeStyle = 'rgba(255,200,120,0.04)'; ctx.lineWidth = 1;
        for (let sy = hy; sy < hy + hh; sy += hh / 20) { ctx.beginPath(); ctx.moveTo(hx, sy); ctx.lineTo(hx + hw, sy); ctx.stroke(); }
        ctx.fillStyle = '#252018'; ctx.fillRect(hx - W * 0.02, hy - H * 0.035, hw + W * 0.04, H * 0.04);
        ctx.strokeStyle = 'rgba(255,200,80,0.3)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(hx - W * 0.02, hy - H * 0.015); ctx.lineTo(hx + hw + W * 0.02, hy - H * 0.015); ctx.stroke();
        [[0.04, 0.2, 0.22, 0.65], [0.3, 0.2, 0.2, 0.65], [0.55, 0.2, 0.24, 0.65], [0.83, 0.2, 0.13, 0.65]].forEach(([rx, ry, rw, rh]) => {
            const wg = ctx.createLinearGradient(hx + hw * rx, 0, hx + hw * (rx + rw), 0);
            wg.addColorStop(0, 'rgba(30,60,90,0.7)'); wg.addColorStop(0.4, 'rgba(50,90,130,0.75)'); wg.addColorStop(1, 'rgba(20,50,80,0.65)');
            ctx.fillStyle = wg; ctx.fillRect(hx + hw * rx, hy + hh * ry, hw * rw, hh * rh);
            const il = ctx.createRadialGradient(hx + hw * (rx + rw / 2), hy + hh * (ry + rh / 2), 0, hx + hw * (rx + rw / 2), hy + hh * (ry + rh / 2), hw * rw * 0.8);
            il.addColorStop(0, 'rgba(255,180,60,0.18)'); il.addColorStop(1, 'transparent');
            ctx.fillStyle = il; ctx.fillRect(hx + hw * rx, hy + hh * ry, hw * rw, hh * rh);
            ctx.save(); ctx.globalAlpha = 0.15; ctx.fillStyle = 'white'; ctx.fillRect(hx + hw * rx + 2, hy + hh * ry + 2, hw * rw * 0.15, hh * rh); ctx.restore();
        });
        ctx.fillStyle = '#2a2018'; ctx.fillRect(hx, hy + hh, hw, H * 0.025);
        const fg = ctx.createRadialGradient(W * 0.25, hy + hh + H * 0.04, 0, W * 0.25, hy + hh + H * 0.04, H * 0.12);
        fg.addColorStop(0, 'rgba(255,140,30,0.25)'); fg.addColorStop(1, 'transparent');
        ctx.fillStyle = fg; ctx.fillRect(0, hy + hh, W, H * 0.12);
    },

    // 5: Campus Nova — daylight modernist campus
    function campusNova(c) {
        sizeCanvas(c); const ctx = c.getContext('2d'), W = c.width, H = c.height;
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.55);
        sky.addColorStop(0, '#c8dce8'); sky.addColorStop(1, '#dce8f0');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        [[W * 0.2, H * 0.12, W * 0.15, H * 0.06], [W * 0.6, H * 0.08, W * 0.18, H * 0.07], [W * 0.82, H * 0.18, W * 0.1, H * 0.05]].forEach(([cx, cy, cw, ch]) => {
            ctx.beginPath(); ctx.ellipse(cx, cy, cw / 2, ch / 2, 0, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#c0cab0'; ctx.fillRect(0, H * 0.55, W, H * 0.45);
        ctx.fillStyle = '#d0ccc0'; ctx.fillRect(W * 0.38, H * 0.55, W * 0.24, H * 0.45); ctx.fillRect(0, H * 0.7, W, H * 0.06);
        ctx.fillStyle = 'rgba(140,170,110,0.6)'; ctx.fillRect(W * 0.04, H * 0.56, W * 0.15, H * 0.12); ctx.fillRect(W * 0.81, H * 0.56, W * 0.15, H * 0.12);
        const lx = W * 0.03, ly = H * 0.25, lw = W * 0.32, lh = H * 0.32;
        ctx.fillStyle = '#ccc8bc'; ctx.fillRect(lx, ly, lw, lh);
        ctx.fillStyle = '#b8b4a8'; ctx.fillRect(lx - W * 0.01, ly - H * 0.04, lw + W * 0.02, H * 0.045);
        const gg = ctx.createLinearGradient(lx, 0, lx + lw, 0);
        gg.addColorStop(0, 'rgba(140,175,200,0.7)'); gg.addColorStop(0.5, 'rgba(180,210,225,0.75)'); gg.addColorStop(1, 'rgba(120,160,185,0.65)');
        ctx.fillStyle = gg; ctx.fillRect(lx + lw * 0.06, ly + lh * 0.12, lw * 0.88, lh * 0.75);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1;
        for (let gx = lx + lw * 0.06; gx < lx + lw * 0.94; gx += lw * 0.12) { ctx.beginPath(); ctx.moveTo(gx, ly + lh * 0.12); ctx.lineTo(gx, ly + lh * 0.87); ctx.stroke(); }
        for (let gy = ly + lh * 0.12; gy < ly + lh * 0.87; gy += lh * 0.18) { ctx.beginPath(); ctx.moveTo(lx + lw * 0.06, gy); ctx.lineTo(lx + lw * 0.94, gy); ctx.stroke(); }
        const rx = W * 0.65, ry = H * 0.15, rw = W * 0.32, rh = H * 0.42;
        ctx.fillStyle = '#d0ccc0'; ctx.fillRect(rx, ry, rw, rh);
        ctx.fillStyle = '#b8b4a8'; ctx.fillRect(rx - W * 0.01, ry - H * 0.04, rw + W * 0.02, H * 0.045);
        ctx.fillStyle = 'rgba(110,155,185,0.7)'; ctx.fillRect(rx + rw * 0.05, ry + rh * 0.1, rw * 0.9, rh * 0.82);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8;
        for (let gx = rx + rw * 0.05; gx < rx + rw * 0.95; gx += rw * 0.15) { ctx.beginPath(); ctx.moveTo(gx, ry + rh * 0.1); ctx.lineTo(gx, ry + rh * 0.92); ctx.stroke(); }
        for (let gy = ry + rh * 0.1; gy < ry + rh * 0.92; gy += rh * 0.08) { ctx.beginPath(); ctx.moveTo(rx + rw * 0.05, gy); ctx.lineTo(rx + rw * 0.95, gy); ctx.stroke(); }
        ctx.fillStyle = 'rgba(190,185,175,0.9)'; ctx.fillRect(W * 0.34, H * 0.32, W * 0.32, H * 0.25);
        ctx.fillStyle = 'rgba(30,25,20,0.7)'; ctx.fillRect(W * 0.44, H * 0.42, W * 0.12, H * 0.15);
        ctx.fillStyle = 'rgba(150,185,210,0.6)'; ctx.fillRect(W * 0.35, H * 0.33, W * 0.3, H * 0.12);
        ctx.fillStyle = 'rgba(55,80,45,0.7)';
        [W * 0.01, W * 0.2, W * 0.62, W * 0.99].forEach(tx => { ctx.beginPath(); ctx.arc(tx, H * 0.54, W * 0.022, 0, Math.PI * 2); ctx.fill(); });
    }
];

/**
 * Draw the About section: architect in studio.
 */
export function drawAbout(canvas) {
    const W = canvas.offsetWidth || 300, H = canvas.offsetHeight || 400;
    canvas.width = W * 2; canvas.height = H * 2;
    canvas.style.width = '100%'; canvas.style.height = '100%';
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#1e1612'); bg.addColorStop(1, '#120e0a');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const light = ctx.createRadialGradient(W * 0.15, -20, 0, W * 0.15, -20, H * 0.9);
    light.addColorStop(0, 'rgba(255,225,160,0.2)'); light.addColorStop(0.6, 'rgba(255,200,120,0.06)'); light.addColorStop(1, 'transparent');
    ctx.fillStyle = light; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,200,120,0.05)'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
    ctx.fillStyle = 'rgba(80,60,40,0.7)'; ctx.fillRect(0, H * 0.72, W, H * 0.04);

    ctx.strokeStyle = 'rgba(200,175,130,0.1)'; ctx.lineWidth = 0.5;
    [[W * 0.05, H * 0.1, W * 0.35, H * 0.45], [W * 0.45, H * 0.08, W * 0.5, H * 0.5]].forEach(([rx, ry, rw, rh]) => {
        ctx.strokeRect(rx, ry, rw, rh);
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(rx + rw * 0.1, ry + rh * (0.15 + i * 0.12)); ctx.lineTo(rx + rw * 0.9, ry + rh * (0.15 + i * 0.12)); ctx.stroke(); }
    });

    ctx.fillStyle = 'rgba(10,7,5,0.8)'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.95, W * 0.25, H * 0.06, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(25,18,12,0.9)'; ctx.fillRect(W * 0.42, H * 0.6, W * 0.07, H * 0.14); ctx.fillRect(W * 0.51, H * 0.6, W * 0.07, H * 0.14);
    ctx.fillStyle = 'rgba(35,28,20,0.92)'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.52, W * 0.14, H * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(180,160,130,0.3)'; ctx.fillRect(W * 0.47, H * 0.38, W * 0.06, H * 0.16);
    ctx.fillStyle = 'rgba(180,140,60,0.5)'; ctx.fillRect(W * 0.49, H * 0.39, W * 0.02, H * 0.12);

    ctx.fillStyle = 'rgba(30,22,15,0.9)';
    ctx.beginPath(); ctx.moveTo(W * 0.36, H * 0.4); ctx.lineTo(W * 0.27, H * 0.6); ctx.lineTo(W * 0.32, H * 0.61); ctx.lineTo(W * 0.42, H * 0.43); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W * 0.64, H * 0.4); ctx.lineTo(W * 0.7, H * 0.58); ctx.lineTo(W * 0.75, H * 0.56); ctx.lineTo(W * 0.67, H * 0.38); ctx.closePath(); ctx.fill();

    ctx.fillStyle = 'rgba(160,120,90,0.8)'; ctx.beginPath(); ctx.ellipse(W * 0.27, H * 0.61, W * 0.035, H * 0.025, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W * 0.74, H * 0.57, W * 0.035, H * 0.025, -0.3, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = 'rgba(160,120,85,0.85)'; ctx.fillRect(W * 0.47, H * 0.26, W * 0.06, H * 0.09);
    ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.22, W * 0.1, W * 0.115, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(18,12,8,0.95)'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.15, W * 0.1, W * 0.07, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(10,6,3,0.45)'; ctx.beginPath(); ctx.ellipse(W * 0.53, H * 0.22, W * 0.055, W * 0.07, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(220,200,160,0.6)'; ctx.beginPath(); ctx.arc(W * 0.47, H * 0.21, W * 0.008, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,170,110,0.25)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, H * 0.13); ctx.lineTo(W * 0.35, H * 0.13); ctx.stroke();
}

/**
 * Draw the Featured section: Maison du Silence, desert golden hour.
 */
export function drawFeatured(canvas) {
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || 500;
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;

    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.58);
    sky.addColorStop(0, '#0d0608'); sky.addColorStop(0.2, '#3a1005'); sky.addColorStop(0.5, '#882808'); sky.addColorStop(0.75, '#c84820'); sky.addColorStop(1, '#e87830');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.58);

    const sg = ctx.createRadialGradient(W * 0.72, H * 0.42, 0, W * 0.72, H * 0.42, H * 0.28);
    sg.addColorStop(0, 'rgba(255,220,80,0.9)'); sg.addColorStop(0.3, 'rgba(255,160,40,0.5)'); sg.addColorStop(1, 'transparent');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,230,100,0.8)'; ctx.beginPath(); ctx.arc(W * 0.72, H * 0.42, H * 0.045, 0, Math.PI * 2); ctx.fill();

    const land = ctx.createLinearGradient(0, H * 0.58, 0, H);
    land.addColorStop(0, '#c87838'); land.addColorStop(0.4, '#a86028'); land.addColorStop(1, '#885020');
    ctx.fillStyle = land; ctx.fillRect(0, H * 0.58, W, H * 0.42);

    ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 1;
    for (let ly = H * 0.6; ly < H; ly += H * 0.04) { ctx.beginPath(); for (let x = 0; x <= W; x += 20) { ctx.lineTo(x, ly + Math.sin(x * 0.01 + ly) * 4); } ctx.stroke(); }

    const hx = W * 0.08, hy = H * 0.26, hw = W * 0.62, hh = H * 0.34;
    ctx.fillStyle = '#d8c8a8'; ctx.fillRect(hx, hy, hw, hh);
    ctx.fillStyle = '#c8b898'; ctx.fillRect(hx + hw * 0.55, hy - H * 0.08, hw * 0.45, hh + H * 0.08);
    ctx.fillStyle = 'rgba(80,40,10,0.1)'; ctx.fillRect(hx, hy, hw, H * 0.02);
    ctx.fillStyle = 'rgba(80,40,10,0.06)'; ctx.fillRect(hx + hw * 0.55, hy - H * 0.08, hw * 0.45, H * 0.02);
    ctx.fillStyle = '#b0a088'; ctx.fillRect(hx - W * 0.025, hy - H * 0.038, hw + W * 0.04, H * 0.042);
    ctx.fillStyle = '#a89878'; ctx.fillRect(hx + hw * 0.52, hy - H * 0.118, hw * 0.48, H * 0.042);

    ctx.fillStyle = 'rgba(40,15,5,0.3)';
    ctx.beginPath(); ctx.moveTo(hx, hy + hh); ctx.lineTo(hx + hw, hy + hh); ctx.lineTo(hx + hw + W * 0.18, H * 0.6); ctx.lineTo(hx + W * 0.06, H * 0.6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx + hw * 0.54, hy + hh * 0.65); ctx.lineTo(hx + hw * 0.99, hy + hh * 0.65); ctx.lineTo(hx + hw * 0.99 + W * 0.12, H * 0.59); ctx.lineTo(hx + hw * 0.54 + W * 0.06, H * 0.59); ctx.closePath(); ctx.fill();

    ctx.fillStyle = 'rgba(8,4,2,0.88)';
    [[0.04, 0.18, 0.16, 0.58], [0.24, 0.18, 0.14, 0.58], [0.42, 0.18, 0.22, 0.58]].forEach(([rx, ry, rw, rh]) => {
        ctx.fillRect(hx + hw * rx, hy + hh * ry, hw * rw, hh * rh);
        const ig = ctx.createRadialGradient(hx + hw * (rx + rw / 2), hy + hh * (ry + rh * 0.6), 0, hx + hw * (rx + rw / 2), hy + hh * (ry + rh * 0.6), hw * rw);
        ig.addColorStop(0, 'rgba(255,170,50,0.22)'); ig.addColorStop(1, 'transparent');
        ctx.fillStyle = ig; ctx.fillRect(hx + hw * rx, hy + hh * ry, hw * rw, hh * rh);
    });
    ctx.fillStyle = 'rgba(8,4,2,0.85)'; ctx.fillRect(hx + hw * 0.58, hy - H * 0.07, hw * 0.35, hh * 0.6);
    ctx.fillStyle = 'rgba(160,130,90,0.4)'; ctx.fillRect(hx + hw * 0.72, hy + hh, W * 0.1, H * 0.04);

    ctx.fillStyle = 'rgba(35,48,18,0.65)';
    [[W * 0.78, H * 0.53], [W * 0.84, H * 0.5], [W * 0.9, H * 0.54], [W * 0.95, H * 0.51]].forEach(([tx, ty]) => {
        ctx.beginPath(); ctx.ellipse(tx, ty, W * 0.022, H * 0.06, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(tx - W * 0.003, ty + H * 0.055, W * 0.006, H * 0.025);
    });
}
