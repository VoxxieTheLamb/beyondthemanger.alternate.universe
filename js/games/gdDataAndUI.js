function startGdDeadlockedData() {
    window.GD_CFG = {
        triggers: Array.of('gd', 'geometry dash', 'deadlocked', 'wave', 'dash', 'robtop'),
        rewardCoins: 500,
        levelLength: 16500,
        groundY: 330,
        ceilingY: 40,
        storageBestKey: 'afcs_gd_deadlocked_best',
        storageBoardKey: 'afcs_gd_deadlocked_board',
        defaultRivals: Array.of(
            { name: 'Zoink', pct: 94, attempts: 42 },
            { name: 'Riot', pct: 86, attempts: 67 },
            { name: 'Viprin', pct: 73, attempts: 89 },
            { name: 'RobTop', pct: 61, attempts: 110 }
        )
    };

    window.GD_STATE = {
        active: false,
        rafId: null,
        lastTime: 0,
        practiceMode: false,
        muted: false,
        attempts: 1,
        bestPct: parseInt(localStorage.getItem('afcs_gd_deadlocked_best') || '0', 10),
        x: 0,
        y: 300,
        vy: 0,
        rot: 0,
        mode: 'cube',
        mini: false,
        gravity: 1,
        speedMult: 1.0,
        holding: false,
        justPressed: false,
        onGround: true,
        dead: false,
        won: false,
        trail: Array.of(),
        checkpoints: Array.of(),
        obstacles: Array.of(),
        portals: Array.of(),
        orbs: Array.of(),
        particles: Array.of(),
        audioCtx: null,
        musicStep: 0,
        musicTimer: 0,
        listeners: Array.of()
    };

    window.gdPlayTone = function (freq, dur, type, vol) {
        const st = window.GD_STATE;
        if (st.muted) return;
        try {
            if (!st.audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) st.audioCtx = new Ctx();
            }
            if (!st.audioCtx) return;
            if (st.audioCtx.state === 'suspended') st.audioCtx.resume();
            const osc = st.audioCtx.createOscillator();
            const gain = st.audioCtx.createGain();
            osc.type = type || 'sawtooth';
            osc.frequency.setValueAtTime(freq, st.audioCtx.currentTime);
            gain.gain.setValueAtTime(vol || 0.04, st.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, st.audioCtx.currentTime + dur);
            osc.connect(gain);
            gain.connect(st.audioCtx.destination);
            osc.start();
            osc.stop(st.audioCtx.currentTime + dur);
        } catch (e) {}
    };

    window.gdStepMusic = function (dt) {
        const st = window.GD_STATE;
        if (st.muted || st.dead || st.won) return;
        st.musicTimer += dt;
        if (st.musicTimer < 0.145) return;
        st.musicTimer = 0;
        const bassNotes = Array.of(87.31, 87.31, 103.83, 87.31, 130.81, 116.54, 103.83, 98.0);
        const leadNotes = Array.of(349.23, 0, 415.3, 523.25, 466.16, 415.3, 349.23, 311.13);
        const idx = st.musicStep % bassNotes.length;
        window.gdPlayTone(bassNotes.at(idx), 0.13, 'sawtooth', 0.032);
        const lead = leadNotes.at(idx);
        if (lead > 0 && st.musicStep % 2 === 0) {
            window.gdPlayTone(lead, 0.16, 'square', 0.022);
        }
        st.musicStep++;
    };

    window.gdAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };

    window.gdUpdateLeaderboard = function (pct) {
        const st = window.GD_STATE;
        if (st.practiceMode) return;
        if (pct > st.bestPct) {
            const gain = Math.floor((pct - st.bestPct) * 2);
            if (gain > 0) window.gdAwardCoins(gain);
            st.bestPct = pct;
            localStorage.setItem(window.GD_CFG.storageBestKey, String(pct));
        }
        const board = Array.of(
            { name: '👑 Caceb (You)', pct: st.bestPct, attempts: st.attempts, isUser: true },
            ...window.GD_CFG.defaultRivals
        ).sort((a, b) => b.pct - a.pct);
        localStorage.setItem(window.GD_CFG.storageBoardKey, JSON.stringify(board));
        return board;
    };
}
function startGdDeadlockedLevel() {
    window.gdBuildDeadlockedMap = function () {
        const st = window.GD_STATE;
        const gY = window.GD_CFG.groundY;
        const cY = window.GD_CFG.ceilingY;
        st.obstacles = Array.of();
        st.portals = Array.of();
        st.orbs = Array.of();

        const addSpike = (x, y, up, w, h) => {
            st.obstacles.push({ type: 'spike', x: x, y: y, w: w || 26, h: h || 28, up: up !== false });
        };
        const addSpikeRow = (startX, y, count, up = true, step = 28) => {
            for (let i = 0; i < count; i++) {
                addSpike(startX + i * step, y, up);
            }
        };
        const addBlock = (x, y, w, h) => {
            st.obstacles.push({ type: 'block', x: x, y: y, w: w, h: h });
        };
        const addBlockRow = (startX, y, count, w = 28, h = 28, step = 28) => {
            for (let i = 0; i < count; i++) {
                addBlock(startX + i * step, y, w, h);
            }
        };

        const addBlockBlock = (startX, startY, cols, rows, w = 28, h = 28) => {
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    addBlock(startX + c * w, startY + r * h, w, h);
                }
            }
        };
        const addSlope = (x, y, w, h, dir) => {
            st.obstacles.push({ type: 'slope', x: x, y: y, w: w || 28, h: h || 28, dir: dir || 'tl' });
        };

        const addSlopeRow = (startX, startY, count, dir, w = 28, h = 28) => {
            const dy = (dir === 'tr' || dir === 'br') ? h : -h;
            for (let i = 0; i < count; i++) {
                addSlope(startX + i * w, startY + i * dy, w, h, dir);
            }
        };

        const addTopPyramid = (startX, steps, flatCols = 2, extraH = 0) => {
            for (let i = 0; i < steps; i++) {
                if (i > 0) addBlockBlock(startX + i * 28, cY, 1, i, 28, 28);
                if (extraH > 0) addBlock(startX + i * 28, cY + i * 28, 28, extraH);
                addSlope(startX + i * 28, cY + i * 28 + extraH, 28, 28, 'tr');
            }
            const peakX = startX + steps * 28;
            addBlockBlock(peakX, cY, flatCols, steps, 28, 28);
            if (extraH > 0) addBlockRow(peakX, cY + steps * 28, flatCols, 28, extraH, 28);
            const rightStart = peakX + flatCols * 28;
            for (let i = 0; i < steps; i++) {
                const rowCount = steps - 1 - i;
                if (rowCount > 0) addBlockBlock(rightStart + i * 28, cY, 1, rowCount, 28, 28);
                if (extraH > 0) addBlock(rightStart + i * 28, cY + rowCount * 28, 28, extraH);
                addSlope(rightStart + i * 28, cY + rowCount * 28 + extraH, 28, 28, 'tl');
            }
        };

        const addBottomPyramid = (startX, steps, flatCols = 2, extraH = 0) => {
            for (let i = 0; i < steps; i++) {
                if (i > 0) addBlockBlock(startX + i * 28, gY - i * 28, 1, i, 28, 28);
                if (extraH > 0) addBlock(startX + i * 28, gY - i * 28 - extraH, 28, extraH);
                addSlope(startX + i * 28, gY - (i + 1) * 28 - extraH, 28, 28, 'bl');
            }
            const peakX = startX + steps * 28;
            addBlockBlock(peakX, gY - steps * 28, flatCols, steps, 28, 28);
            if (extraH > 0) addBlockRow(peakX, gY - steps * 28 - extraH, flatCols, 28, extraH, 28);
            const rightStart = peakX + flatCols * 28;
            for (let i = 0; i < steps; i++) {
                const rowCount = steps - 1 - i;
                if (rowCount > 0) addBlockBlock(rightStart + i * 28, gY - rowCount * 28, 1, rowCount, 28, 28);
                if (extraH > 0) addBlock(rightStart + i * 28, gY - rowCount * 28 - extraH, 28, extraH);
                addSlope(rightStart + i * 28, gY - (rowCount + 1) * 28 - extraH, 28, 28, 'br');
            }
        };
        const addSaw = (x, y, r) => {
            st.obstacles.push({ type: 'saw', x: x, y: y, r: r || 24 });
        };
        const addPortal = (x, kind, value, color, label) => {
            st.portals.push({ x: x, kind: kind, value: value, color: color, label: label, hit: false });
        };
        const addOrb = (x, y, kind) => {
            st.orbs.push({ x: x, y: y, kind: kind, hit: false });
        };

        addSpike(520, gY, true);
        addSpike(548, gY, true);
        addBlock(720, gY - 36, 90, 36);
        addSpike(880, gY, true);
        addSpike(908, gY, true);
        addSpike(936, gY, true);
        addOrb(1080, gY - 75, 'yellow');
        addBlock(1180, gY - 70, 130, 70);
        addSpike(1360, gY, true);
        addOrb(1400, gY - 85, 'blue');
        addSpike(1440, cY + 28, false);
        addSpike(1620, cY + 28, false);
        addSpikeRow(1388, gY, 12, true);
        addOrb(1860, cY + 95, 'blue');
        addSpikeRow(2020, gY, 3, true);
        addSpikeRow(2020, cY + 28, 5, false);

        addPortal(2200, 'mode', 'wave', '#38bdf8', 'WAVE');
        addPortal(2260, 'speed', 1.28, '#f43f5e', '2.5X NC WAVE');

        for (let wx = 2440; wx <= 3940; wx += 520) {
            addTopPyramid(wx, 4, 2, 14);
            addBottomPyramid(wx + 140, 3, 2, 14);

            addSaw(wx + 355, cY + 145, 20);

            addSlope(wx + 395, cY + 66, 28, 28, 'bl');
            addSlope(wx + 423, cY + 66, 28, 28, 'br');
            addSlope(wx + 395, cY + 94, 28, 28, 'tl');
            addSlope(wx + 423, cY + 94, 28, 28, 'tr');

            addSlope(wx + 395, gY - 122, 28, 28, 'bl');
            addSlope(wx + 423, gY - 122, 28, 28, 'br');
            addSlope(wx + 395, gY - 94, 28, 28, 'tl');
            addSlope(wx + 423, gY - 94, 28, 28, 'tr');

            addSaw(wx + 485, cY + 145, 20);
        }

        addPortal(4380, 'mini', true, '#a855f7', 'MINI WAVE');
        for (let mx = 4560; mx <= 5440; mx += 220) {
            addBlock(mx, gY - 125, 28, 125);
            addSpike(mx + 1, gY - 125, true, 26, 26);

            addBlock(mx + 110, cY, 28, 125);
            addSpike(mx + 111, cY + 151, false, 26, 26);
        }

        addPortal(5600, 'mini', false, '#22c55e', 'NORMAL');
        addPortal(5660, 'mode', 'ship', '#ec4899', 'SHIP');
        addPortal(5720, 'speed', 1.15, '#fbbf24', '2X SPEED');

        addBlockBlock(5940, cY, 78, 4, 28, 28);
        addBlockBlock(5940, gY - 112, 78, 4, 28, 28);

        for (let sx = 6100; sx <= 7950; sx += 310) {
            if ((sx / 310) % 2 === 0) {
                addPortal(sx, 'gravity', -1, '#3b82f6', 'GRAVITY FLIP');
            } else {
                addPortal(sx, 'gravity', 1, '#eab308', 'GRAVITY NORMAL');
            }
        }

        addPortal(8350, 'gravity', 1, '#eab308', 'NORMAL GRAV');
        addPortal(8410, 'mode', 'ufo', '#f97316', 'UFO');
        addPortal(8470, 'speed', 1.2, '#fbbf24', '2X UFO');

        for (let ux = 8650; ux <= 10150; ux += 380) {
            addBlockBlock(ux, cY, 2, 3, 28, 28);
            addSpike(ux + 1, cY + 112, false, 26, 28);
            addSpike(ux + 29, cY + 112, false, 26, 28);

            addBlockBlock(ux, gY - 84, 2, 3, 28, 28);
            addSpike(ux + 1, gY - 84, true, 26, 28);
            addSpike(ux + 29, gY - 84, true, 26, 28);

            addOrb(ux + 115, cY + 145, 'yellow');

            addBlockBlock(ux + 190, cY, 2, 5, 28, 28);
            addSpike(ux + 191, cY + 168, false, 26, 28);
            addSpike(ux + 219, cY + 168, false, 26, 28);

            addBlockBlock(ux + 190, gY - 28, 2, 1, 28, 28);
            addSpike(ux + 191, gY - 28, true, 26, 28);
            addSpike(ux + 219, gY - 28, true, 26, 28);

            addSaw(ux + 305, cY + 85, 20);
            addOrb(ux + 305, gY - 85, 'blue');
            addPortal(ux + 355, 'gravity', 1, '#eab308', 'NORM');
        }

        addPortal(10620, 'mode', 'robot', '#ef4444', 'ROBOT');
        for (let rx = 10850; rx <= 12200; rx += 340) {
            addBlock(rx, gY - 52, 85, 52);
            addSpike(rx + 140, gY, true);
            addSpike(rx + 168, gY, true);
            addSpike(rx + 196, gY, true);
        }

        addPortal(12450, 'mode', 'wave', '#38bdf8', 'FINAL NC WAVE');
        addPortal(12510, 'speed', 1.34, '#f43f5e', '3X BOSS NC');

        for (let bx = 12720; bx <= 14520; bx += 600) {
            addBottomPyramid(bx, 4, 1, 14);
            addTopPyramid(bx + 130, 4, 1, 14);

            addSaw(bx + 295, cY + 145, 22);

            addSlope(bx + 340, cY + 52, 28, 28, 'bl');
            addSlope(bx + 368, cY + 52, 28, 28, 'br');
            addSlope(bx + 340, cY + 80, 28, 28, 'tl');
            addSlope(bx + 368, cY + 80, 28, 28, 'tr');

            addSlope(bx + 340, cY + 118, 28, 28, 'bl');
            addSlope(bx + 368, cY + 118, 28, 28, 'br');
            addSlope(bx + 340, cY + 146, 28, 28, 'tl');
            addSlope(bx + 368, cY + 146, 28, 28, 'tr');

            addSlope(bx + 340, gY - 108, 28, 28, 'bl');
            addSlope(bx + 368, gY - 108, 28, 28, 'br');
            addSlope(bx + 340, gY - 80, 28, 28, 'tl');
            addSlope(bx + 368, gY - 80, 28, 28, 'tr');

            addPortal(bx + 440, 'gravity', ((bx / 600) % 2 === 0) ? -1 : 1, '#3b82f6', 'GRAV WAVE');

            addTopPyramid(bx + 475, 3, 1, 20);
            addBottomPyramid(bx + 475, 3, 1, 20);
        }

        addPortal(14940, 'gravity', 1, '#eab308', 'NORMAL GRAV');

        addPortal(15020, 'mode', 'ship', '#ec4899', 'FINAL SHIP');
        for (let fx = 15240; fx <= 16150; fx += 290) {
            addSaw(fx, cY + 48, 25);
            addSaw(fx + 145, gY - 48, 25);
        }
    };
}
function startGdDeadlockedEngine() {
    window.gdSpawnBurst = function (px, py, color, count) {
        const st = window.GD_STATE;
        for (let i = 0; i < (count || 18); i++) {
            const ang = (Math.PI * 2 * i) / (count || 18);
            const spd = 90 + Math.random() * 240;
            st.particles.push({
                x: px,
                y: py,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 0.45 + Math.random() * 0.25,
                color: color
            });
        }
    };

    window.gdSaveCheckpoint = function () {
        const st = window.GD_STATE;
        if (!st.practiceMode || st.dead || st.won) return;
        st.checkpoints.push({
            x: st.x,
            y: st.y,
            vy: st.vy,
            mode: st.mode,
            mini: st.mini,
            gravity: st.gravity,
            speedMult: st.speedMult
        });
        window.gdPlayTone(660, 0.12, 'triangle', 0.05);
    };

    window.gdDeleteCheckpoint = function () {
        const st = window.GD_STATE;
        if (st.practiceMode && st.checkpoints.length > 0) {
            st.checkpoints.pop();
            window.gdPlayTone(330, 0.1, 'triangle', 0.04);
        }
    };

    window.gdResetRun = function (useCheckpoint) {
        const st = window.GD_STATE;
        st.dead = false;
        st.won = false;
        st.trail = Array.of();
        st.portals.forEach(p => { p.hit = false; });
        st.orbs.forEach(o => { o.hit = false; });

        if (useCheckpoint && st.practiceMode && st.checkpoints.length > 0) {
            const cp = st.checkpoints.at(-1);
            st.x = cp.x;
            st.y = cp.y;
            st.vy = cp.vy;
            st.mode = cp.mode;
            st.mini = cp.mini;
            st.gravity = cp.gravity;
            st.speedMult = cp.speedMult;
        } else {
            st.x = 0;
            st.y = window.GD_CFG.groundY - 26;
            st.vy = 0;
            st.rot = 0;
            st.mode = 'cube';
            st.mini = false;
            st.gravity = 1;
            st.speedMult = 1.0;
            st.onGround = true;
            st.checkpoints = Array.of();
        }
    };

    window.gdCrashPlayer = function () {
        const st = window.GD_STATE;
        if (st.dead || st.won) return;
        st.dead = true;
        window.gdPlayTone(110, 0.35, 'sawtooth', 0.08);
        window.gdSpawnBurst(160, st.y + 12, '#f43f5e', 24);
        const pct = Math.min(99, Math.floor((st.x / window.GD_CFG.levelLength) * 100));
        window.gdUpdateLeaderboard(pct);
        window.gdRefreshHud(pct);

        setTimeout(() => {
            if (!window.GD_STATE.active) return;
            window.GD_STATE.attempts++;
            window.gdResetRun(true);
        }, 620);
    };

    window.gdUpdatePhysics = function (dt) {
        const st = window.GD_STATE;
        const cfg = window.GD_CFG;
        if (st.dead || st.won) return;

        window.gdStepMusic(dt);

        const baseSpeed = 345 * st.speedMult;
        st.x += baseSpeed * dt;

        const size = st.mini ? 16 : 24;
        const floorLimit = cfg.groundY - size;
        const ceilLimit = cfg.ceilingY;

        if (st.mode === 'wave') {
            const slope = (st.mini ? 1.15 : 0.82) * baseSpeed;
            const dir = st.holding ? -1 : 1;
            st.vy = dir * slope * st.gravity;
            st.y += st.vy * dt;
            st.rot = st.vy < 0 ? -34 : 34;

            if (st.y <= ceilLimit) {
                st.y = ceilLimit;
                st.rot = 0;
            } else if (st.y >= floorLimit) {
                st.y = floorLimit;
                st.rot = 0;
            }
        } else if (st.mode === 'ship') {
            const thrust = st.holding ? -1250 : 980;
            st.vy += thrust * st.gravity * dt;
            st.vy = Math.max(-440, Math.min(440, st.vy));
            st.y += st.vy * dt;
            st.rot = st.vy * 0.06;
        } else if (st.mode === 'ufo') {
            if (st.justPressed) {
                st.vy = -445 * st.gravity;
                window.gdPlayTone(520, 0.07, 'sine', 0.04);
            }
            st.vy += 1950 * st.gravity * dt;
            st.y += st.vy * dt;
            st.rot = st.vy * 0.045;
        } else if (st.mode === 'robot') {
            if (st.justPressed && st.onGround) {
                st.vy = -560 * st.gravity;
                st.onGround = false;
                window.gdPlayTone(440, 0.08, 'square', 0.04);
            } else if (st.holding && st.vy * st.gravity < 0) {
                st.vy += 1150 * st.gravity * dt;
            } else {
                st.vy += 2950 * st.gravity * dt;
            }
            st.y += st.vy * dt;
            st.rot = st.onGround ? 0 : st.vy * 0.035;
        } else {
            if ((st.justPressed || st.holding) && st.onGround) {
                st.vy = -675 * st.gravity;
                st.onGround = false;
                window.gdPlayTone(480, 0.07, 'triangle', 0.04);
            }
            st.vy += 3150 * st.gravity * dt;
            st.y += st.vy * dt;
            if (!st.onGround) {
                st.rot += 465 * st.gravity * dt;
            } else {
                st.rot = Math.round(st.rot / 90) * 90;
            }
        }
        if (st.justPressed) {
            for (const orb of st.orbs) {
                if (!orb.hit && Math.abs((st.x + 160) - orb.x) < 42 && Math.abs((st.y + size / 2) - orb.y) < 42) {
                    orb.hit = true;
                    window.gdSpawnBurst(160, st.y + size / 2, orb.kind === 'blue' ? '#38bdf8' : '#fde047', 10);
                    if (orb.kind === 'blue') {
                        st.gravity *= -1;
                        st.vy = 260 * st.gravity;
                    } else {
                        st.vy = -540 * st.gravity;
                    }
                    st.onGround = false;
                    window.gdPlayTone(740, 0.09, 'sine', 0.05);
                    break;
                }
            }
        }
        st.justPressed = false;

        if (st.mode === 'wave') {
            if (st.y <= ceilLimit || st.y >= floorLimit) {
                window.gdCrashPlayer();
                return;
            }
        } else {
            if (st.gravity === 1 && st.y >= floorLimit) {
                st.y = floorLimit;
                st.vy = 0;
                st.onGround = true;
            } else if (st.gravity === -1 && st.y <= ceilLimit) {
                st.y = ceilLimit;
                st.vy = 0;
                st.onGround = true;
            } else if (st.y < ceilLimit || st.y > floorLimit) {
                window.gdCrashPlayer();
                return;
            }
        }

        const worldPlayerX = st.x + 160;
        st.trail.push({ x: worldPlayerX, y: st.y + size / 2 });
        if (st.trail.length > 36) st.trail.shift();

        for (const p of st.portals) {
            if (!p.hit && Math.abs(worldPlayerX - p.x) < 24) {
                p.hit = true;
                if (p.kind === 'mode') st.mode = p.value;
                if (p.kind === 'speed') st.speedMult = p.value;
                if (p.kind === 'mini') st.mini = p.value;
                if (p.kind === 'gravity') st.gravity = p.value;
                window.gdSpawnBurst(160, st.y + size / 2, p.color, 14);
                window.gdPlayTone(620, 0.11, 'sine', 0.05);
            }
        }

        const pad = 5;
        const pLeft = worldPlayerX + pad;
        const pRight = worldPlayerX + size - pad;
        const pTop = st.y + pad;
        const pBot = st.y + size - pad;

        for (const ob of st.obstacles) {
            if (ob.x < worldPlayerX - 120 || ob.x > worldPlayerX + 120) continue;
            if (ob.type === 'spike') {
                const sLeft = ob.x + 6;
                const sRight = ob.x + ob.w - 6;
                const sTop = ob.up ? (ob.y - ob.h + 6) : (ob.y - ob.h);
                const sBot = ob.up ? ob.y : (ob.y - 6);
                if (pRight > sLeft && pLeft < sRight && pBot > sTop && pTop < sBot) {
                    window.gdCrashPlayer();
                    return;
                }
            } else if (ob.type === 'saw') {
                const cx = worldPlayerX + size / 2;
                const cy = st.y + size / 2;
                const dist = Math.hypot(cx - ob.x, cy - ob.y);
                if (dist < ob.r + size * 0.36) {
                    window.gdCrashPlayer();
                    return;
                }
            } else if (ob.type === 'block') {
                if (pRight > ob.x && pLeft < ob.x + ob.w && pBot > ob.y && pTop < ob.y + ob.h) {
                    if (st.mode === 'cube' || st.mode === 'robot') {
                        if (st.gravity === 1 && pBot - st.vy * dt <= ob.y + 10) {
                            st.y = ob.y - size;
                            st.vy = 0;
                            st.onGround = true;
                            continue;
                        }
                    }
                    window.gdCrashPlayer();
                    return;
                }
            } else if (ob.type === 'slope') {
                if (pRight > ob.x && pLeft < ob.x + ob.w && pBot > ob.y && pTop < ob.y + ob.h) {
                    const cx = (pLeft + pRight) / 2;
                    const cy = (pTop + pBot) / 2;
                    const nx = Math.max(0, Math.min(1, (cx - ob.x) / ob.w));
                    const ny = Math.max(0, Math.min(1, (cy - ob.y) / ob.h));
                    let hitSlope = false;
                    if (ob.dir === 'tl') hitSlope = (nx + ny <= 1.05);
                    else if (ob.dir === 'tr') hitSlope = ((1 - nx) + ny <= 1.05);
                    else if (ob.dir === 'bl') hitSlope = ((1 - nx) + (1 - ny) <= 1.05);
                    else if (ob.dir === 'br') hitSlope = (nx + (1 - ny) <= 1.05);
                    if (hitSlope) {
                        window.gdCrashPlayer();
                        return;
                    }
                }
            }
        }

        const pct = Math.min(100, Math.floor((st.x / cfg.levelLength) * 100));
        window.gdRefreshHud(pct);

        if (st.x >= cfg.levelLength) {
            st.won = true;
            window.gdPlayTone(880, 0.4, 'triangle', 0.08);
            const board = window.gdUpdateLeaderboard(100);
            const coinsAdded = st.practiceMode ? 50 : cfg.rewardCoins;
            const bal = window.gdAwardCoins(coinsAdded);
            window.gdShowVictoryOverlay(bal, coinsAdded, board);
        }
    };

    window.gdRenderCanvas = function (ctx, canvas) {
        const st = window.GD_STATE;
        const cfg = window.GD_CFG;
        const w = canvas.width;
        const h = canvas.height;
        const pct = Math.min(100, (st.x / cfg.levelLength) * 100);

        const isBoss = pct >= 62;
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, isBoss ? '#2a0818' : '#09192f');
        grad.addColorStop(1, '#04070d');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = isBoss ? 'rgba(244,63,94,0.14)' : 'rgba(56,189,248,0.12)';
        ctx.lineWidth = 1;
        const gridOffset = -(st.x * 0.45) % 48;
        for (let gx = gridOffset; gx < w; gx += 48) {
            ctx.beginPath();
            ctx.moveTo(gx, cfg.ceilingY);
            ctx.lineTo(gx, cfg.groundY);
            ctx.stroke();
        }
        ctx.fillStyle = isBoss ? '#4c0519' : '#0f172a';
        ctx.fillRect(0, 0, w, cfg.ceilingY);
        ctx.fillRect(0, cfg.groundY, w, h - cfg.groundY);
        ctx.strokeStyle = isBoss ? '#fb7185' : '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, cfg.ceilingY);
        ctx.lineTo(w, cfg.ceilingY);
        ctx.moveTo(0, cfg.groundY);
        ctx.lineTo(w, cfg.groundY);
        ctx.stroke();
        const camX = st.x;
        if (st.trail.length > 1) {
            ctx.strokeStyle = st.mode === 'wave' ? '#22d3ee' : 'rgba(56,189,248,0.55)';
            ctx.lineWidth = st.mode === 'wave' ? 5 : 3;
            ctx.beginPath();
            st.trail.forEach((pt, idx) => {
                const sx = pt.x - camX;
                if (idx === 0) ctx.moveTo(sx, pt.y);
                else ctx.lineTo(sx, pt.y);
            });
            ctx.stroke();
        }
        for (const p of st.portals) {
            const sx = p.x - camX;
            if (sx < -60 || sx > w + 60) continue;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 4;
            ctx.strokeRect(sx - 10, cfg.ceilingY + 12, 20, cfg.groundY - cfg.ceilingY - 24);
            ctx.fillStyle = p.color;
            ctx.font = 'bold 10px monospace';
            ctx.fillText(p.label, sx - 24, cfg.ceilingY + 26);
        }
        for (const orb of st.orbs) {
            const sx = orb.x - camX;
            if (sx < -40 || sx > w + 40) continue;
            ctx.fillStyle = orb.kind === 'blue' ? '#38bdf8' : '#fde047';
            ctx.beginPath();
            ctx.arc(sx, orb.y, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        for (const ob of st.obstacles) {
            const sx = ob.x - camX;
            if (sx < -160 || sx > w + 160) continue;
            if (ob.type === 'block') {
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(sx, ob.y, ob.w, ob.h);
                ctx.strokeStyle = isBoss ? '#f43f5e' : '#38bdf8';
                ctx.lineWidth = 2;
                ctx.strokeRect(sx, ob.y, ob.w, ob.h);
            } else if (ob.type === 'spike') {
                ctx.fillStyle = '#090d16';
                ctx.strokeStyle = '#f43f5e';
                ctx.lineWidth = 2;
                ctx.beginPath();
                if (ob.up) {
                    ctx.moveTo(sx, ob.y);
                    ctx.lineTo(sx + ob.w / 2, ob.y - ob.h);
                    ctx.lineTo(sx + ob.w, ob.y);
                } else {
                    ctx.moveTo(sx, ob.y - ob.h);
                    ctx.lineTo(sx + ob.w / 2, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y - ob.h);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else if (ob.type === 'saw') {
                ctx.save();
                ctx.translate(sx, ob.y);
                ctx.rotate(performance.now() * 0.008);
                ctx.fillStyle = '#18181b';
                ctx.strokeStyle = '#fb7185';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                for (let t = 0; t < 16; t++) {
                    const rad = t % 2 === 0 ? ob.r : ob.r * 0.65;
                    const a = (Math.PI * 2 * t) / 16;
                    if (t === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
                    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            } else if (ob.type === 'slope') {
                const ncPulse = st.mode === 'wave' && Math.floor(performance.now() / 85) % 2 === 0;
                ctx.fillStyle = ncPulse ? '#450a0a' : '#18181b';
                ctx.strokeStyle = ncPulse ? '#fde047' : '#f43f5e';
                ctx.lineWidth = 2;
                ctx.beginPath();
                if (ob.dir === 'tl') {
                    ctx.moveTo(sx, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y);
                    ctx.lineTo(sx, ob.y + ob.h);
                } else if (ob.dir === 'tr') {
                    ctx.moveTo(sx, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y + ob.h);
                } else if (ob.dir === 'bl') {
                    ctx.moveTo(sx + ob.w, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y + ob.h);
                    ctx.lineTo(sx, ob.y + ob.h);
                } else {
                    ctx.moveTo(sx, ob.y);
                    ctx.lineTo(sx + ob.w, ob.y + ob.h);
                    ctx.lineTo(sx, ob.y + ob.h);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
        }
        for (const cp of st.checkpoints) {
            const sx = cp.x + 160 - camX;
            if (sx < -20 || sx > w + 20) continue;
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.moveTo(sx, cp.y - 10);
            ctx.lineTo(sx + 10, cp.y);
            ctx.lineTo(sx, cp.y + 10);
            ctx.lineTo(sx - 10, cp.y);
            ctx.closePath();
            ctx.fill();
        }
        if (!st.dead) {
            const size = st.mini ? 16 : 24;
            ctx.save();
            ctx.translate(160 + size / 2, st.y + size / 2);
            ctx.rotate((st.rot * Math.PI) / 180);
            ctx.fillStyle = '#22d3ee';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 2.5;
            if (st.mode === 'wave') {
                ctx.beginPath();
                ctx.moveTo(-size / 2, -size / 2);
                ctx.lineTo(size / 2 + 4, 0);
                ctx.lineTo(-size / 2, size / 2);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else {
                ctx.fillRect(-size / 2, -size / 2, size, size);
                ctx.strokeRect(-size / 2, -size / 2, size, size);
            }
            ctx.restore();
        }
        for (let i = st.particles.length - 1; i >= 0; i--) {
            const pt = st.particles.at(i);
            pt.x += pt.vx * 0.016;
            pt.y += pt.vy * 0.016;
            pt.life -= 0.016;
            if (pt.life <= 0) {
                st.particles.splice(i, 1);
                continue;
            }
            ctx.fillStyle = pt.color;
            ctx.fillRect(pt.x, pt.y, 5, 5);
        }
    };
};
function startGdDeadlockedUI() {
    window.gdBuildModal = function () {
        const old = document.getElementById('gd-deadlocked-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'gd-deadlocked-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#111827 0%,#030712 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:920px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;">
                <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
                    <span style="font-size:1.2rem;font-weight:900;color:#22d3ee;letter-spacing:1px;">⚡ GEOMETRY DASH: DEADLOCKED</span>
                    <span id="gd-attempt-badge" style="background:#1e293b;border:1px solid #38bdf8;color:#7dd3fc;padding:4px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;">ATTEMPT 1</span>
                    <span id="gd-mode-badge" style="background:#172554;border:1px solid #60a5fa;color:#bfdbfe;padding:4px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;">CUBE • 1X</span>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button id="gd-practice-btn" style="background:#1e293b;color:#86efac;border:1px solid #22c55e;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.8rem;">💎 PRACTICE: OFF [P]</button>
                    <button id="gd-mute-btn" style="background:#1e293b;color:#fde047;border:1px solid #eab308;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.8rem;">🔊 SFX</button>
                    <button id="gd-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.8rem;">✕ EXIT</button>
                </div>
            </div>

            <div style="width:100%;max-width:920px;display:flex;align-items:center;gap:12px;">
                <div style="flex:1;height:14px;background:#1e293b;border:1px solid #334155;border-radius:7px;overflow:hidden;">
                    <div id="gd-pct-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#06b6d4,#f43f5e);transition:width 0.08s;"></div>
                </div>
                <span id="gd-pct-text" style="font-weight:800;color:#22d3ee;min-width:48px;text-align:right;">0%</span>
            </div>

            <div style="width:100%;max-width:920px;display:flex;gap:14px;align-items:stretch;">
                <div id="gd-canvas-wrap" style="position:relative;flex:1;height:370px;border:2px solid #334155;border-radius:12px;overflow:hidden;background:#04070d;">
                    <canvas id="gd-canvas" width="660" height="370" style="width:100%;height:100%;display:block;cursor:pointer;"></canvas>
                    <div id="gd-overlay-msg" style="display:none;position:absolute;inset:0;background:rgba(2,6,23,0.88);flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;"></div>
                </div>

                <div style="width:230px;background:#090d16;border:2px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div>
                        <div style="font-size:0.82rem;font-weight:800;color:#fde047;letter-spacing:1px;border-bottom:1px solid #1e293b;padding-bottom:6px;margin-bottom:8px;">
                            🏆 DEADLOCKED TOP 5
                        </div>
                        <div id="gd-leaderboard-list" style="display:flex;flex-direction:column;gap:6px;font-size:0.8rem;"></div>
                    </div>
                    <div style="font-size:0.74rem;color:#94a3b8;border-top:1px solid #1e293b;padding-top:8px;">
                        Normal 100% Clear: <b style="color:#4ade80;">+500 🪙</b>
                    </div>
                </div>
            </div>

            <div style="width:100%;max-width:920px;display:flex;justify-content:space-between;font-size:0.8rem;color:#94a3b8;">
                <span>Controls: Hold [SPACE / Click / Up] Jump & Wave • [P] Practice • [Z] Checkpoint • [X] Del</span>
                <span>Best Normal: <b id="gd-best-label" style="color:#fde047;">0%</b></span>
            </div>
        `;

        document.body.appendChild(modal);
        window.gdRenderLeaderboard();

        const canvas = document.getElementById('gd-canvas');
        const setHold = val => {
            const st = window.GD_STATE;
            if (val && !st.holding) st.justPressed = true;
            st.holding = val;
        };

        canvas.onmousedown = () => setHold(true);
        canvas.onmouseup = () => setHold(false);
        canvas.ontouchstart = e => {
            e.preventDefault();
            setHold(true);
        };
        canvas.ontouchend = () => setHold(false);

        document.getElementById('gd-exit-btn').onclick = window.gdCloseGame;
        document.getElementById('gd-mute-btn').onclick = () => {
            window.GD_STATE.muted = !window.GD_STATE.muted;
            document.getElementById('gd-mute-btn').textContent = window.GD_STATE.muted ? '🔇 MUTED' : '🔊 SFX';
        };
        document.getElementById('gd-practice-btn').onclick = window.gdTogglePractice;

        const keyDown = e => {
            if (!window.GD_STATE.active) return;
            if (e.code === 'Escape') window.gdCloseGame();
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                e.preventDefault();
                setHold(true);
            }
            if (e.code === 'KeyP') window.gdTogglePractice();
            if (e.code === 'KeyZ') window.gdSaveCheckpoint();
            if (e.code === 'KeyX') window.gdDeleteCheckpoint();
        };
        const keyUp = e => {
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') setHold(false);
        };

        window.addEventListener('keydown', keyDown);
        window.addEventListener('keyup', keyUp);
        window.GD_STATE.listeners.push(Array.of(window, 'keydown', keyDown));
        window.GD_STATE.listeners.push(Array.of(window, 'keyup', keyUp));
    };

    window.gdTogglePractice = function () {
        const st = window.GD_STATE;
        st.practiceMode = !st.practiceMode;
        const btn = document.getElementById('gd-practice-btn');
        if (btn) btn.textContent = st.practiceMode ? '💎 PRACTICE: ON [P]' : '💎 PRACTICE: OFF [P]';
        st.attempts = 1;
        window.gdResetRun(false);
    };

    window.gdRefreshHud = function (pct) {
        const st = window.GD_STATE;
        const bar = document.getElementById('gd-pct-bar');
        const txt = document.getElementById('gd-pct-text');
        const att = document.getElementById('gd-attempt-badge');
        const mode = document.getElementById('gd-mode-badge');
        const best = document.getElementById('gd-best-label');
        if (bar) bar.style.width = pct + '%';
        if (txt) txt.textContent = pct + '%';
        if (att) att.textContent = 'ATTEMPT ' + st.attempts;
        if (mode) mode.textContent = (st.mini ? 'MINI ' : '') + st.mode.toUpperCase() + ' • ' + st.speedMult.toFixed(1) + 'X';
        if (best) best.textContent = st.bestPct + '%';
    };

    window.gdRenderLeaderboard = function () {
        const listEl = document.getElementById('gd-leaderboard-list');
        if (!listEl) return;
        const board = window.gdUpdateLeaderboard(window.GD_STATE.bestPct) || Array.of();
        listEl.innerHTML = board.map((row, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:6px;background:${row.isUser ? '#083344' : '#1e293b'};border:1px solid ${row.isUser ? '#22d3ee' : '#334155'};">
                <span style="font-weight:${row.isUser ? 'bold' : 'normal'};color:${row.isUser ? '#67e8f9' : '#e2e8f0'};">#${i + 1} ${row.name}</span>
                <span style="font-weight:bold;color:#fde047;">${row.pct}%</span>
            </div>
        `).join('');
    };

    window.gdShowVictoryOverlay = function (bal, coinsAdded, board) {
        window.gdRenderLeaderboard();
        const ov = document.getElementById('gd-overlay-msg');
        if (!ov) return;
        ov.style.display = 'flex';
        ov.innerHTML = `
            <div style="font-size:2.1rem;font-weight:900;color:#fde047;margin-bottom:8px;">🏆 DEADLOCKED 100% COMPLETE!</div>
            <p style="color:#cbd5e1;margin-bottom:14px;">Undisputed King of the Leaderboard in ${window.GD_STATE.attempts} attempt(s)!</p>
            <div style="background:#052e16;border:1px solid #4ade80;color:#bbf7d0;padding:10px 16px;border-radius:8px;margin-bottom:16px;font-weight:bold;">
                +${coinsAdded} AFCS COINS (Balance: ${bal} 🪙)
            </div>
            <button id="gd-replay-btn" style="background:#06b6d4;color:#042f2e;border:none;padding:10px 22px;border-radius:8px;font-weight:900;cursor:pointer;">↻ PLAY AGAIN</button>
        `;
        document.getElementById('gd-replay-btn').onclick = () => {
            ov.style.display = 'none';
            window.GD_STATE.attempts = 1;
            window.gdResetRun(false);
        };
    };

    window.gdStartLoop = function () {
        const st = window.GD_STATE;
        const canvas = document.getElementById('gd-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        st.lastTime = performance.now();

        const tick = now => {
            if (!st.active) return;
            const dt = Math.min(0.033, (now - st.lastTime) / 1000);
            st.lastTime = now;
            window.gdUpdatePhysics(dt);
            window.gdRenderCanvas(ctx, canvas);
            st.rafId = requestAnimationFrame(tick);
        };
        st.rafId = requestAnimationFrame(tick);
    };
    window.gdCloseGame = function () {
        const st = window.GD_STATE;
        st.active = false;
        if (st.rafId) cancelAnimationFrame(st.rafId);
        st.rafId = null;
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.listeners = Array.of();
        const modal = document.getElementById('gd-deadlocked-modal');
        if (modal) modal.remove();
    };
    window.launchGdDeadlocked = function () {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('gd');
        if (!window.GD_CFG) startGdDeadlockedData();
        if (!window.gdBuildDeadlockedMap) startGdDeadlockedLevel();
        if (!window.gdUpdatePhysics) startGdDeadlockedEngine();
        window.gdCloseGame();
        const st = window.GD_STATE;
        st.active = true;
        st.attempts = 1;
        window.gdBuildDeadlockedMap();
        window.gdBuildModal();
        window.gdResetRun(false);
        window.gdStartLoop();
    };
    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.GD_CFG.triggers.includes(clean)) {
                window.launchGdDeadlocked();
            }
        });
    }
}
