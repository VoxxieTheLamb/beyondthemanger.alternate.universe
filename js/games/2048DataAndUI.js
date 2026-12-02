function start2048Data() {
    window.M2048_CFG = {
        triggers: Array.of('2048', 'merge', 'tiles', 'cornerstone 2048'),
        storageBestKey: 'afcs_2048_best',
        milestones: {
            512: 40,
            1024: 90,
            2048: 200
        },
        tileThemes: {
            2: { bg: '#1e293b', fg: '#e2e8f0', tag: 'BRICK' },
            4: { bg: '#1e3a5f', fg: '#bae6fd', tag: 'STONE' },
            8: { bg: '#0f766e', fg: '#ccfbf1', tag: 'PILLAR' },
            16: { bg: '#0369a1', fg: '#e0f2fe', tag: 'ARCH' },
            32: { bg: '#4338ca', fg: '#e0e7ff', tag: 'TOWER' },
            64: { bg: '#6d28d9', fg: '#ede9fe', tag: 'DUBAI' },
            128: { bg: '#a21caf', fg: '#fae8ff', tag: 'SKYLINE' },
            256: { bg: '#be123c', fg: '#ffe4e6', tag: 'SOLVER' },
            512: { bg: '#b45309', fg: '#fef3c7', tag: 'PSALMS' },
            1024: { bg: '#047857', fg: '#d1fae5', tag: 'BURJ 163' },
            2048: { bg: '#ca8a04', fg: '#fef9c3', tag: '⛪ CORNERSTONE' },
            4096: { bg: '#dc2626', fg: '#fee2e2', tag: '👑 LEGEND' }
        }
    };

    window.M2048_STATE = {
        active: false,
        grid: Array.of(),
        score: 0,
        best: parseInt(localStorage.getItem('afcs_2048_best') || '0', 10),
        claimedMilestones: Array.of(),
        won2048: false,
        keepPlaying: false,
        over: false,
        touchStartX: 0,
        touchStartY: 0,
        listeners: Array.of()
    };

    window.m2048AwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };

    if (typeof window.arcadeRegisterGame === 'function') {
        window.arcadeRegisterGame({
            id: 'game2048',
            title: '2048: Cornerstone Merge',
            icon: '🔢',
            reward: '+40–330 🪙',
            hint: 'Slide and merge tiles to build the 2048 Cornerstone...',
            triggers: window.M2048_CFG.triggers,
            launch: () => window.launch2048Game()
        });
    }
}
function start2048Engine() {
    window.m2048SpawnTile = function () {
        const st = window.M2048_STATE;
        const empty = Array.of();
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if (st.grid.at(r).at(c) === 0) {
                    empty.push({ r: r, c: c });
                }
            }
        }
        if (empty.length === 0) return;
        const spot = empty.at(Math.floor(Math.random() * empty.length));
        st.grid[spot.r][spot.c] = Math.random() < 0.9 ? 2 : 4;
    };

    window.m2048SlideLine = function (line) {
        const st = window.M2048_STATE;
        const filtered = line.filter(v => v !== 0);
        const merged = Array.of();
        let gained = 0;

        for (let i = 0; i < filtered.length; i++) {
            if (i + 1 < filtered.length && filtered.at(i) === filtered.at(i + 1)) {
                const nextVal = filtered.at(i) * 2;
                merged.push(nextVal);
                gained += nextVal;

                const milestoneReward = window.M2048_CFG.milestones[nextVal];
                if (milestoneReward && !st.claimedMilestones.includes(nextVal)) {
                    st.claimedMilestones.push(nextVal);
                    const bal = window.m2048AwardCoins(milestoneReward);
                    window.m2048SetBanner('🎉 Reached ' + nextVal + '! +' + milestoneReward + ' 🪙 (Balance: ' + bal + ' 🪙)', '#4ade80');
                }
                if (nextVal === 2048 && !st.won2048) {
                    st.won2048 = true;
                }
                i++;
            } else {
                merged.push(filtered.at(i));
            }
        }

        while (merged.length < 4) merged.push(0);
        return { line: merged, gained: gained };
    };

    window.m2048Move = function (dir) {
        const st = window.M2048_STATE;
        if (!st.active || st.over) return;
        if (st.won2048 && !st.keepPlaying) return;

        const before = JSON.stringify(st.grid);
        let totalGain = 0;

        if (dir === 'left' || dir === 'right') {
            for (let r = 0; r < 4; r++) {
                const row = st.grid.at(r).slice();
                if (dir === 'right') row.reverse();
                const res = window.m2048SlideLine(row);
                if (dir === 'right') res.line.reverse();
                st.grid[r] = res.line;
                totalGain += res.gained;
            }
        } else {
            for (let c = 0; c < 4; c++) {
                const col = Array.from({ length: 4 }, (_, r) => st.grid.at(r).at(c));
                if (dir === 'down') col.reverse();
                const res = window.m2048SlideLine(col);
                if (dir === 'down') res.line.reverse();
                for (let r = 0; r < 4; r++) {
                    st.grid[r][c] = res.line.at(r);
                }
                totalGain += res.gained;
            }
        }

        if (JSON.stringify(st.grid) === before) return;

        st.score += totalGain;
        if (st.score > st.best) {
            st.best = st.score;
            localStorage.setItem(window.M2048_CFG.storageBestKey, String(st.best));
        }

        window.m2048SpawnTile();
        window.m2048CheckOver();
        window.m2048Render();
    };

    window.m2048CheckOver = function () {
        const st = window.M2048_STATE;
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                const val = st.grid.at(r).at(c);
                if (val === 0) return;
                if (c + 1 < 4 && st.grid.at(r).at(c + 1) === val) return;
                if (r + 1 < 4 && st.grid.at(r + 1).at(c) === val) return;
            }
        }
        st.over = true;
        window.m2048SetBanner('💀 NO MOVES LEFT! Final Score: ' + st.score, '#f87171');
    };
}
function start2048UI() {
    window.m2048SetBanner = function (txt, color) {
        const el = document.getElementById('m2048-banner');
        if (!el) return;
        el.textContent = txt;
        el.style.color = color || '#fde047';
    };

    window.m2048BuildModal = function () {
        const old = document.getElementById('afcs-2048-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'afcs-2048-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#0f172a 0%,#020617 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:520px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;">
                <span style="font-size:1.2rem;font-weight:900;color:#fde047;letter-spacing:1px;">🔢 2048: CORNERSTONE</span>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button id="m2048-new-btn" style="background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;font-size:0.82rem;">↻ NEW</button>
                    <button id="m2048-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;font-size:0.82rem;">✕ EXIT</button>
                </div>
            </div>

            <div style="width:100%;max-width:520px;display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div style="background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:8px 14px;text-align:center;">
                    <div style="font-size:0.72rem;color:#94a3b8;font-weight:bold;">SCORE</div>
                    <div id="m2048-score-val" style="font-size:1.3rem;font-weight:900;color:#38bdf8;">0</div>
                </div>
                <div style="background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:8px 14px;text-align:center;">
                    <div style="font-size:0.72rem;color:#94a3b8;font-weight:bold;">BEST SCORE</div>
                    <div id="m2048-best-val" style="font-size:1.3rem;font-weight:900;color:#fde047;">0</div>
                </div>
            </div>

            <div id="m2048-banner" style="min-height:22px;font-size:0.92rem;font-weight:bold;color:#fde047;text-align:center;">
                Merge tiles to build 2048 (⛪ CORNERSTONE)! Rewards at 512, 1024 & 2048.
            </div>

            <div style="position:relative;">
                <div id="m2048-board" style="display:grid;grid-template-columns:repeat(4,82px);grid-template-rows:repeat(4,82px);gap:8px;background:#090d16;border:2px solid #334155;border-radius:14px;padding:10px;box-shadow:0 18px 45px rgba(0,0,0,0.85);"></div>
                <div id="m2048-overlay" style="display:none;position:absolute;inset:0;background:rgba(2,6,23,0.9);border-radius:14px;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;"></div>
            </div>

            <div style="display:flex;gap:8px;">
                <button id="m2048-btn-left" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;">◀</button>
                <button id="m2048-btn-up" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;">▲</button>
                <button id="m2048-btn-down" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;">▼</button>
                <button id="m2048-btn-right" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;">▶</button>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('m2048-exit-btn').onclick = window.m2048CloseGame;
        document.getElementById('m2048-new-btn').onclick = window.launch2048Game;
        document.getElementById('m2048-btn-left').onclick = () => window.m2048Move('left');
        document.getElementById('m2048-btn-up').onclick = () => window.m2048Move('up');
        document.getElementById('m2048-btn-down').onclick = () => window.m2048Move('down');
        document.getElementById('m2048-btn-right').onclick = () => window.m2048Move('right');

        const boardEl = document.getElementById('m2048-board');
        boardEl.ontouchstart = e => {
            const t = e.touches.item(0);
            if (!t) return;
            window.M2048_STATE.touchStartX = t.clientX;
            window.M2048_STATE.touchStartY = t.clientY;
        };
        boardEl.ontouchend = e => {
            const t = e.changedTouches.item(0);
            if (!t) return;
            const dx = t.clientX - window.M2048_STATE.touchStartX;
            const dy = t.clientY - window.M2048_STATE.touchStartY;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
            if (Math.abs(dx) > Math.abs(dy)) window.m2048Move(dx > 0 ? 'right' : 'left');
            else window.m2048Move(dy > 0 ? 'down' : 'up');
        };

        const keyHandler = function (e) {
            if (!window.M2048_STATE.active) return;
            if (e.code === 'Escape') {
                window.m2048CloseGame();
                return;
            }
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
                e.preventDefault();
                window.m2048Move('left');
            } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
                e.preventDefault();
                window.m2048Move('right');
            } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
                e.preventDefault();
                window.m2048Move('up');
            } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
                e.preventDefault();
                window.m2048Move('down');
            }
        };

        window.addEventListener('keydown', keyHandler);
        window.M2048_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.m2048Render = function () {
        const st = window.M2048_STATE;
        const board = document.getElementById('m2048-board');
        const scoreEl = document.getElementById('m2048-score-val');
        const bestEl = document.getElementById('m2048-best-val');
        const ov = document.getElementById('m2048-overlay');
        if (!board) return;

        if (scoreEl) scoreEl.textContent = String(st.score);
        if (bestEl) bestEl.textContent = String(st.best);

        board.innerHTML = st.grid.map(row =>
            row.map(val => {
                if (val === 0) {
                    return '<div style="width:82px;height:82px;background:#1e293b;border-radius:10px;opacity:0.45;"></div>';
                }
                const theme = window.M2048_CFG.tileThemes[val] || { bg: '#dc2626', fg: '#fff', tag: 'ULTRA' };
                const fontSize = val >= 1024 ? '1.3rem' : (val >= 128 ? '1.5rem' : '1.75rem');
                return `
                    <div style="width:82px;height:82px;background:${theme.bg};color:${theme.fg};border:2px solid rgba(255,255,255,0.22);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.45);">
                        <div style="font-size:${fontSize};font-weight:900;line-height:1.1;">${val}</div>
                        <div style="font-size:0.56rem;font-weight:800;letter-spacing:0.5px;margin-top:3px;opacity:0.9;">${theme.tag}</div>
                    </div>
                `;
            }).join('')
        ).join('');

        if (!ov) return;
        if (st.won2048 && !st.keepPlaying) {
            ov.style.display = 'flex';
            ov.innerHTML = `
                <div style="font-size:1.8rem;font-weight:900;color:#fde047;margin-bottom:8px;">⛪ 2048 CORNERSTONE!</div>
                <p style="color:#cbd5e1;font-size:0.9rem;margin-bottom:16px;">You built the Psalms 118:22 Cornerstone tile!</p>
                <div style="display:flex;gap:10px;">
                    <button id="m2048-endless-btn" style="background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:9px 16px;border-radius:8px;font-weight:bold;cursor:pointer;">▶ KEEP GOING</button>
                    <button id="m2048-reset-ov-btn" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;padding:9px 16px;border-radius:8px;font-weight:bold;cursor:pointer;">↻ NEW GAME</button>
                </div>
            `;
            document.getElementById('m2048-endless-btn').onclick = () => {
                st.keepPlaying = true;
                ov.style.display = 'none';
            };
            document.getElementById('m2048-reset-ov-btn').onclick = window.launch2048Game;
        } else if (st.over) {
            ov.style.display = 'flex';
            ov.innerHTML = `
                <div style="font-size:1.8rem;font-weight:900;color:#f87171;margin-bottom:8px;">GRID LOCKED!</div>
                <p style="color:#cbd5e1;font-size:0.95rem;margin-bottom:16px;">Final Score: <b>${st.score}</b></p>
                <button id="m2048-over-btn" style="background:#eab308;color:#09090b;border:none;padding:10px 20px;border-radius:8px;font-weight:900;cursor:pointer;">↻ PLAY AGAIN</button>
            `;
            document.getElementById('m2048-over-btn').onclick = window.launch2048Game;
        } else {
            ov.style.display = 'none';
        }
    };

    window.m2048CloseGame = function () {
        const st = window.M2048_STATE;
        st.active = false;
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.listeners = Array.of();
        const modal = document.getElementById('afcs-2048-modal');
        if (modal) modal.remove();
    };
    window.launch2048Game = function () {
        if (!window.M2048_CFG) start2048Data();
        if (!window.m2048SpawnTile) start2048Engine();
        window.m2048CloseGame();
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('game2048');
        const st = window.M2048_STATE;
        st.active = true;
        st.grid = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => 0));
        st.score = 0;
        st.claimedMilestones = Array.of();
        st.won2048 = false;
        st.keepPlaying = false;
        st.over = false;
        window.m2048SpawnTile();
        window.m2048SpawnTile();
        window.m2048BuildModal();
        window.m2048Render();
    };
    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.M2048_CFG.triggers.includes(clean)) {
                window.launch2048Game();
            }
        });
    }
}
