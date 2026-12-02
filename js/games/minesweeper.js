function startMinesweeperData() {
    window.MINE_CFG = {
        triggers: Array.of('minesweeper', 'mines', 'sweeper', 'solver grid'),
        levels: {
            easy: { label: 'EASY (9×9)', rows: 9, cols: 9, mines: 10, reward: 50 },
            medium: { label: 'MEDIUM (12×12)', rows: 12, cols: 12, mines: 22, reward: 100 },
            hard: { label: 'HARD (16×16)', rows: 16, cols: 16, mines: 40, reward: 180 }
        },
        numColors: Array.of('', '#38bdf8', '#4ade80', '#f43f5e', '#a855f7', '#fb923c', '#22d3ee', '#e2e8f0', '#94a3b8')
    };

    window.MINE_STATE = {
        active: false,
        diffKey: 'easy',
        rows: 9,
        cols: 9,
        mineCount: 10,
        board: Array.of(),
        firstClick: true,
        flagMode: false,
        flagsPlaced: 0,
        seconds: 0,
        over: false,
        timerId: null,
        listeners: Array.of()
    };

    window.mineAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };

    if (typeof window.arcadeRegisterGame === 'function') {
        window.arcadeRegisterGame({
            id: 'minesweeper',
            title: 'Minesweeper: Solver Grid',
            icon: '💣',
            reward: '+50–180 🪙',
            hint: 'Sweep hidden Solver Cores on a classic logic grid...',
            triggers: window.MINE_CFG.triggers,
            launch: () => window.launchMinesweeper()
        });
    }
}
function startMinesweeperEngine() {
    window.mineInitBoard = function () {
        const st = window.MINE_STATE;
        st.board = Array.from({ length: st.rows }, (_, r) =>
            Array.from({ length: st.cols }, (_, c) => ({
            r: r,
            c: c,
            mine: false,
            revealed: false,
            flagged: false,
            adj: 0,
            tripped: false
        }))
    );
    st.firstClick = true;
    st.flagsPlaced = 0;
    st.seconds = 0;
    st.over = false;
};

window.mineGetNeighbors = function (r, c) {
    const st = window.MINE_STATE;
    const list = Array.of();
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < st.rows && nc >= 0 && nc < st.cols) {
                list.push(st.board.at(nr).at(nc));
            }
        }
    }
    return list;
};

window.minePopulateMines = function (safeR, safeC) {
    const st = window.MINE_STATE;
    let placed = 0;
    while (placed < st.mineCount) {
        const rr = Math.floor(Math.random() * st.rows);
        const cc = Math.floor(Math.random() * st.cols);
        if (Math.abs(rr - safeR) <= 1 && Math.abs(cc - safeC) <= 1) continue;
        const cell = st.board.at(rr).at(cc);
        if (!cell.mine) {
            cell.mine = true;
            placed++;
        }
    }

    for (let r = 0; r < st.rows; r++) {
        for (let c = 0; c < st.cols; c++) {
            const cell = st.board.at(r).at(c);
            if (cell.mine) continue;
            cell.adj = window.mineGetNeighbors(r, c).filter(n => n.mine).length;
        }
    }
};

window.mineToggleFlag = function (r, c) {
    const st = window.MINE_STATE;
    if (st.over) return;
    const cell = st.board.at(r)?.at(c);
    if (!cell || cell.revealed) return;
    cell.flagged = !cell.flagged;
    st.flagsPlaced += cell.flagged ? 1 : -1;
    window.mineRender();
};

window.mineRevealCell = function (r, c) {
    const st = window.MINE_STATE;
    if (st.over) return;
    const cell = st.board.at(r)?.at(c);
    if (!cell || cell.flagged) return;

    if (st.firstClick) {
        st.firstClick = false;
        window.minePopulateMines(r, c);
        window.mineStartTimer();
    }

    if (cell.revealed) {
        if (cell.adj > 0) {
            const neighbors = window.mineGetNeighbors(r, c);
            const flaggedCount = neighbors.filter(n => n.flagged).length;
            if (flaggedCount === cell.adj) {
                neighbors.forEach(n => {
                    if (!n.revealed && !n.flagged) window.mineRevealCell(n.r, n.c);
                });
            }
        }
        return;
    }

    if (cell.mine) {
        cell.revealed = true;
        cell.tripped = true;
        st.over = true;
        window.mineStopTimer();
        for (let rr = 0; rr < st.rows; rr++) {
            for (let cc = 0; cc < st.cols; cc++) {
                const item = st.board.at(rr).at(cc);
                if (item.mine) item.revealed = true;
            }
        }
        window.mineSetBanner('💥 DETONATED A SOLVER CORE! Click Restart to try again.', '#f87171');
        window.mineRender();
        return;
    }

    const queue = Array.of(cell);
    while (queue.length > 0) {
        const cur = queue.shift();
        if (cur.revealed || cur.flagged) continue;
        cur.revealed = true;
        if (cur.adj === 0) {
            window.mineGetNeighbors(cur.r, cur.c).forEach(n => {
                if (!n.revealed && !n.flagged && !n.mine) queue.push(n);
            });
        }
    }

    window.mineCheckVictory();
    window.mineRender();
};

window.mineCheckVictory = function () {
    const st = window.MINE_STATE;
    let unrevealedSafe = 0;
    for (let r = 0; r < st.rows; r++) {
        for (let c = 0; c < st.cols; c++) {
            const cell = st.board.at(r).at(c);
            if (!cell.mine && !cell.revealed) unrevealedSafe++;
        }
    }

    if (unrevealedSafe === 0) {
        st.over = true;
        window.mineStopTimer();
        const lvl = window.MINE_CFG.levels[st.diffKey];
        const reward = lvl ? lvl.reward : 50;
        const bal = window.mineAwardCoins(reward);
        window.mineSetBanner('🏆 GRID CLEARED IN ' + st.seconds + 's! +' + reward + ' 🪙 (Balance: ' + bal + ' 🪙)', '#4ade80');
    }
};
}
function startMinesweeperUI() {
    window.mineStartTimer = function () {
        const st = window.MINE_STATE;
        window.mineStopTimer();
        st.timerId = setInterval(() => {
            if (!st.active || st.over) return;
            st.seconds++;
            const el = document.getElementById('mine-time-txt');
            if (el) el.textContent = '⏱️ ' + st.seconds + 's';
        }, 1000);
    };

    window.mineStopTimer = function () {
        const st = window.MINE_STATE;
        if (st.timerId) clearInterval(st.timerId);
        st.timerId = null;
    };

    window.mineSetBanner = function (txt, color) {
        const el = document.getElementById('mine-banner');
        if (!el) return;
        el.textContent = txt;
        el.style.color = color || '#fde047';
    };

    window.mineBuildModal = function () {
        const old = document.getElementById('afcs-minesweeper-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'afcs-minesweeper-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#0f172a 0%,#020617 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:760px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;flex-wrap:wrap;gap:8px;">
                <span style="font-size:1.2rem;font-weight:900;color:#38bdf8;letter-spacing:1px;">💣 MINESWEEPER: SOLVER GRID</span>
                <div style="display:flex;gap:6px;align-items:center;">
                    <button class="mine-diff-btn" data-diff="easy" style="background:#1e293b;color:#7dd3fc;border:1px solid #38bdf8;padding:5px 10px;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:bold;">EASY (+50 🪙)</button>
                    <button class="mine-diff-btn" data-diff="medium" style="background:#1e293b;color:#7dd3fc;border:1px solid #38bdf8;padding:5px 10px;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:bold;">MED (+100 🪙)</button>
                    <button class="mine-diff-btn" data-diff="hard" style="background:#1e293b;color:#7dd3fc;border:1px solid #38bdf8;padding:5px 10px;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:bold;">HARD (+180 🪙)</button>
                    <button id="mine-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:5px 11px;border-radius:6px;cursor:pointer;font-weight:bold;">✕ EXIT</button>
                </div>
            </div>

            <div style="width:100%;max-width:760px;display:flex;justify-content:space-between;align-items:center;background:#090d16;border:1px solid #1e293b;padding:8px 14px;border-radius:10px;">
                <span id="mine-left-txt" style="font-weight:bold;color:#f43f5e;">⬡ Cores Left: 10</span>
                <div style="display:flex;gap:8px;">
                    <button id="mine-flag-toggle" style="background:#1e293b;color:#fde047;border:1px solid #eab308;padding:5px 12px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.82rem;">🚩 FLAG MODE: OFF [F]</button>
                    <button id="mine-restart-btn" style="background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:5px 12px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.82rem;">↻ RESTART</button>
                </div>
                <span id="mine-time-txt" style="font-weight:bold;color:#38bdf8;">⏱️ 0s</span>
            </div>

            <div id="mine-banner" style="min-height:22px;font-size:0.92rem;font-weight:bold;color:#fde047;text-align:center;">
                First click is always safe! Right-click or press [F] to place flags.
            </div>

            <div style="flex:1;display:flex;align-items:center;justify-content:center;overflow:auto;max-width:100%;">
                <div id="mine-grid-wrap" style="background:#090d16;border:2px solid #334155;border-radius:10px;padding:8px;box-shadow:0 16px 40px rgba(0,0,0,0.8);"></div>
            </div>

            <div style="width:100%;max-width:760px;display:flex;justify-content:space-between;font-size:0.8rem;color:#94a3b8;">
                <span>Controls: Left-Click Reveal • Right-Click / [F] Flag • Click Number to Chord</span>
                <span>Zero idle background timers when closed</span>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('mine-exit-btn').onclick = window.mineCloseGame;
        document.getElementById('mine-restart-btn').onclick = () => window.mineSelectDifficulty(window.MINE_STATE.diffKey);
        document.getElementById('mine-flag-toggle').onclick = window.mineToggleFlagMode;

        modal.querySelectorAll('.mine-diff-btn').forEach(btn => {
            btn.onclick = () => window.mineSelectDifficulty(btn.getAttribute('data-diff'));
        });

        const keyHandler = function (e) {
            if (!window.MINE_STATE.active) return;
            if (e.code === 'Escape') window.mineCloseGame();
            if (e.code === 'KeyF') window.mineToggleFlagMode();
        };
        window.addEventListener('keydown', keyHandler);
        window.MINE_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.mineToggleFlagMode = function () {
        const st = window.MINE_STATE;
        st.flagMode = !st.flagMode;
        const btn = document.getElementById('mine-flag-toggle');
        if (btn) {
            btn.textContent = st.flagMode ? '🚩 FLAG MODE: ON [F]' : '🚩 FLAG MODE: OFF [F]';
            btn.style.background = st.flagMode ? '#854d0e' : '#1e293b';
        }
    };

    window.mineSelectDifficulty = function (diffKey) {
        const st = window.MINE_STATE;
        const cfg = window.MINE_CFG.levels[diffKey] || window.MINE_CFG.levels.easy;
        window.mineStopTimer();
        st.diffKey = diffKey;
        st.rows = cfg.rows;
        st.cols = cfg.cols;
        st.mineCount = cfg.mines;
        window.mineInitBoard();
        window.mineSetBanner(cfg.label + ' — Clear all safe tiles for +' + cfg.reward + ' 🪙!', '#fde047');
        const timeEl = document.getElementById('mine-time-txt');
        if (timeEl) timeEl.textContent = '⏱️ 0s';
        window.mineRender();
    };

    window.mineRender = function () {
        const st = window.MINE_STATE;
        const wrap = document.getElementById('mine-grid-wrap');
        const leftEl = document.getElementById('mine-left-txt');
        if (!wrap) return;

        if (leftEl) leftEl.textContent = '⬡ Cores Left: ' + Math.max(0, st.mineCount - st.flagsPlaced);

        const cellPx = st.cols >= 16 ? 25 : (st.cols >= 12 ? 30 : 35);

        wrap.innerHTML = `
            <div style="display:grid;grid-template-columns:repeat(${st.cols},${cellPx}px);gap:2px;">
                ${st.board.map(row =>
        row.map(cell => {
            let bg = '#1e293b';
            let border = '#334155';
            let content = '';
            let color = '#f8fafc';

            if (cell.revealed) {
                if (cell.mine) {
                    bg = cell.tripped ? '#991b1b' : '#3f1515';
                    border = '#ef4444';
                    content = '⬡';
                    color = '#fca5a5';
                } else {
                    bg = '#0f172a';
                    border = '#1e293b';
                    if (cell.adj > 0) {
                        content = String(cell.adj);
                        color = window.MINE_CFG.numColors.at(cell.adj) || '#38bdf8';
                    }
                }
            } else if (cell.flagged) {
                bg = '#172554';
                border = '#eab308';
                content = '🚩';
            }

            return `<button class="mine-cell-btn" data-r="${cell.r}" data-c="${cell.c}" style="width:${cellPx}px;height:${cellPx}px;background:${bg};border:1px solid ${border};border-radius:4px;color:${color};font-weight:900;font-size:${cellPx >= 32 ? '0.95rem' : '0.8rem'};cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;">
                            ${content}
                        </button>`;
        }).join('')
    ).join('')}
            </div>
        `;

    wrap.querySelectorAll('.mine-cell-btn').forEach(btn => {
        const r = parseInt(btn.getAttribute('data-r'), 10);
        const c = parseInt(btn.getAttribute('data-c'), 10);
        btn.onclick = () => {
            if (st.flagMode) window.mineToggleFlag(r, c);
            else window.mineRevealCell(r, c);
        };
        btn.oncontextmenu = e => {
            e.preventDefault();
            window.mineToggleFlag(r, c);
        };
    });
};

window.mineCloseGame = function () {
    const st = window.MINE_STATE;
    st.active = false;
    window.mineStopTimer();
    st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
    st.listeners = Array.of();
    const modal = document.getElementById('afcs-minesweeper-modal');
    if (modal) modal.remove();
};

window.launchMinesweeper = function () {
    if (!window.MINE_CFG) startMinesweeperData();
    if (!window.mineInitBoard) startMinesweeperEngine();
    window.mineCloseGame();
    if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('minesweeper');
    const st = window.MINE_STATE;
    st.active = true;
    st.flagMode = false;
    window.mineBuildModal();
    window.mineSelectDifficulty('easy');
};
if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
    STATE.onSearchInput.push(function (query) {
        const clean = String(query || '').trim().toLowerCase();
        if (window.MINE_CFG.triggers.includes(clean)) {
            window.launchMinesweeper();
        }
    });
}
}
