function startWhackACyn() {
    let gameActive = false;
    let gameTimer = null;
    let spawnTimer = null;
    let score = 0;
    let timeLeft = 20;
    let corruption = 0;

    const modal = document.createElement('div');
    modal.className = 'whack-cyn-overlay';
    modal.innerHTML = `
        <div class="whack-cyn-card">
            <div class="whack-cyn-header">
                <span class="whack-cyn-title">⬡ SOLVER_DEFENSE // [NULL] CONTAINMENT</span>
                <button type="button" class="whack-cyn-close" id="whackCynClose">&times;</button>
            </div>
            <div class="whack-cyn-hud">
                <div class="whack-stat-pill">PURGED: <strong id="wcScore">0</strong></div>
                <div class="whack-stat-pill">TIME: <strong id="wcTime">20s</strong></div>
                <div class="whack-stat-pill is-danger">CORRUPTION: <strong id="wcCorrupt">0%</strong></div>
            </div>
            <div class="whack-corrupt-bar-wrap">
                <div class="whack-corrupt-bar-fill" id="wcCorruptFill"></div>
            </div>
            <p class="whack-cyn-sub" id="wcStatus">Smash the ⬡ Cyn nodes before corruption hits 100%! Avoid 💜 Uzi cores!</p>
            <div class="whack-cyn-grid" id="wcGrid">
                ${Array.from({ length: 9 }, (_, i) => `<button type="button" class="whack-node" data-idx="${i}"><span class="whack-node-icon">·</span></button>`).join('')}
            </div>
            <div class="whack-cyn-footer">
                <button type="button" class="whack-start-btn" id="wcStartBtn">⚡ INITIATE CONTAINMENT</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const scoreEl = modal.querySelector('#wcScore');
    const timeEl = modal.querySelector('#wcTime');
    const corruptEl = modal.querySelector('#wcCorrupt');
    const corruptFill = modal.querySelector('#wcCorruptFill');
    const statusEl = modal.querySelector('#wcStatus');
    const startBtn = modal.querySelector('#wcStartBtn');
    const closeBtn = modal.querySelector('#whackCynClose');
    const nodes = Array.from(modal.querySelectorAll('.whack-node'));

    function clearAllNodes() {
        nodes.forEach(n => {
            n.dataset.type = '';
            n.className = 'whack-node';
            n.querySelector('.whack-node-icon').textContent = '·';
        });
    }

    function syncHud() {
        scoreEl.textContent = String(score);
        timeEl.textContent = `${timeLeft}s`;
        corruptEl.textContent = `${Math.min(100, corruption)}%`;
        corruptFill.style.width = `${Math.min(100, corruption)}%`;
    }

    function endRound(won) {
        gameActive = false;
        clearInterval(gameTimer);
        clearInterval(spawnTimer);
        clearAllNodes();
        startBtn.disabled = false;
        startBtn.textContent = '↻ REBOOT CONTAINMENT';

        const best = Number(localStorage.getItem('afcs_whack_cyn_best') || '0');
        if (score > best) {
            localStorage.setItem('afcs_whack_cyn_best', String(score));
        }

        if (won) {
            localStorage.setItem('afcs_whack_cyn_cleared', 'true');
            const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
            const earned = score * 5 + 25;
            localStorage.setItem('afcs_coins', String(prevCoins + earned));

            statusEl.style.color = '#a7f3d0';
            statusEl.textContent = `✓ CONTAINMENT SUCCESS! Purged ${score} nodes (+${earned} AFCS Coins • Best: ${Math.max(score, best)})`;

            const rect = modal.querySelector('.whack-cyn-card').getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#34d399', '#ffffff'], 42);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
                setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 75);
            });
        } else {
            statusEl.style.color = '#fca5a5';
            statusEl.textContent = `✕ CORE ASSIMILATED! Score: ${score} (Best: ${Math.max(score, best)}) — Try again!`;
            triggerScreenGlitch(180);
            [220, 185, 146.83, 110].forEach((f, idx) => {
                setTimeout(() => playBeep(f, 0.2, 'sawtooth', 0.05), idx * 80);
            });
        }
    }

    function spawnWave() {
        if (!gameActive) return;
        const emptyNodes = nodes.filter(n => !n.dataset.type);
        if (!emptyNodes.length) return;

        const target = emptyNodes.at(Math.floor(Math.random() * emptyNodes.length));
        const roll = Math.random();
        let kind = 'cyn';
        let icon = '⬡';

        if (roll < 0.18) {
            kind = 'uzi';
            icon = '💜';
        } else if (roll < 0.34) {
            kind = 'gold';
            icon = '⚠️';
        }

        target.dataset.type = kind;
        target.classList.add(`is-${kind}`);
        target.querySelector('.whack-node-icon').textContent = icon;

        const stayMs = Math.max(520, 1050 - score * 14);
        setTimeout(() => {
            if (!gameActive || target.dataset.type !== kind) return;
            if (kind === 'cyn' || kind === 'gold') {
                corruption += kind === 'gold' ? 16 : 10;
                syncHud();
                if (corruption >= 100) {
                    endRound(false);
                    return;
                }
            }
            target.dataset.type = '';
            target.className = 'whack-node';
            target.querySelector('.whack-node-icon').textContent = '·';
        }, stayMs);
    }

    function startRound() {
        clearInterval(gameTimer);
        clearInterval(spawnTimer);
        clearAllNodes();

        score = 0;
        timeLeft = 20;
        corruption = 0;
        gameActive = true;
        startBtn.disabled = true;
        startBtn.textContent = '⬡ DEFENDING CORE...';
        statusEl.style.color = '#fef08a';
        statusEl.textContent = 'Click ⬡ (+1) & ⚠️ (+3)! Do NOT hit 💜 Uzi!';
        syncHud();

        playBeep(659.25, 0.1, 'square', 0.045);

        gameTimer = setInterval(() => {
            if (!gameActive) return;
            timeLeft--;
            syncHud();
            if (timeLeft <= 0) {
                endRound(true);
            }
        }, 1000);

        spawnWave();
        spawnTimer = setInterval(spawnWave, 460);
    }

    nodes.forEach(node => {
        node.addEventListener('pointerdown', () => {
            if (!gameActive) return;
            const kind = node.dataset.type;
            if (!kind) return;

            node.dataset.type = '';
            node.className = 'whack-node is-hit';
            node.querySelector('.whack-node-icon').textContent = '·';
            setTimeout(() => node.classList.remove('is-hit'), 140);

            const rect = node.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            if (kind === 'cyn') {
                score += 1;
                corruption = Math.max(0, corruption - 3);
                spawnBurst(cx, cy, ['#facc15', '#ffffff'], 12);
                playBeep(783.99, 0.06, 'square', 0.04);
            } else if (kind === 'gold') {
                score += 3;
                corruption = Math.max(0, corruption - 8);
                spawnBurst(cx, cy, ['#facc15', '#ef4444', '#ffffff'], 22);
                playBeep(1046.50, 0.09, 'triangle', 0.05);
            } else if (kind === 'uzi') {
                score = Math.max(0, score - 2);
                corruption += 15;
                triggerScreenGlitch(90);
                spawnBurst(cx, cy, ['#c084fc', '#ef4444'], 16);
                playBeep(185, 0.14, 'sawtooth', 0.05);
                if (corruption >= 100) {
                    syncHud();
                    endRound(false);
                    return;
                }
            }

            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            syncHud();
        });
    });

    function openWhackModal() {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('whack');
        modal.classList.add('active');
        clearAllNodes();
        score = 0;
        timeLeft = 20;
        corruption = 0;
        syncHud();
        startBtn.disabled = false;
        startBtn.textContent = '⚡ INITIATE CONTAINMENT';
        statusEl.style.color = '#fef08a';
        statusEl.textContent = 'Smash ⬡ (+1) & ⚠️ (+3) before corruption hits 100%! Avoid 💜 Uzi (-2)!';
        triggerScreenGlitch(130);
        playBeep(880, 0.1, 'sawtooth', 0.045);
    }

    function closeWhackModal() {
        gameActive = false;
        clearInterval(gameTimer);
        clearInterval(spawnTimer);
        clearAllNodes();
        modal.classList.remove('active');
    }

    startBtn.addEventListener('click', startRound);
    closeBtn.addEventListener('click', closeWhackModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeWhackModal();
    });

    window.openWhackACynGame = openWhackModal;

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === '[null]' || val === 'whack a cyn') {
                DOM.searchInput.value = '';
                filterCards();
                openWhackModal();
                return true;
            }
            return false;
        });
    }
}
function startSimonLightboardGame() {
    const PADS = [
        { id: 0, label: 'STAGE L', color: '#38bdf8', freq: 329.63 },
        { id: 1, label: 'CENTER', color: '#facc15', freq: 392.00 },
        { id: 2, label: 'STAGE R', color: '#f472b6', freq: 440.00 },
        { id: 3, label: 'SPOT 1', color: '#34d399', freq: 523.25 },
        { id: 4, label: 'SPOT 2', color: '#c084fc', freq: 587.33 },
        { id: 5, label: 'STROBE', color: '#ef4444', freq: 659.25 }
    ];

    let sequence = [];
    let playerStep = 0;
    let locked = true;
    let round = 0;

    const modal = document.createElement('div');
    modal.className = 'mini-arcade-overlay';
    modal.innerHTML = `
        <div class="mini-arcade-card">
            <div class="mini-arcade-head">
                <span>💡 TECH BOOTH // STAGE LIGHTBOARD</span>
                <button type="button" class="mini-arcade-x" id="simonCloseBtn">&times;</button>
            </div>
            <div class="mini-arcade-stats">
                <span>ROUND: <strong id="simonRound">0</strong></span>
                <span>BEST: <strong id="simonBest">0</strong></span>
            </div>
            <div class="mini-arcade-sub" id="simonStatus">Watch the stage cue sequence, then repeat it!</div>
            <div class="simon-pads-grid" id="simonGrid">
                ${PADS.map(p => `<button type="button" class="simon-pad-btn" data-id="${p.id}" style="--pad-clr:${p.color};">${p.label}</button>`).join('')}
            </div>
            <button type="button" class="simon-start-btn" id="simonStartBtn">▶ START LIGHT SEQUENCE</button>
        </div>
    `;
    document.body.appendChild(modal);

    const roundEl = modal.querySelector('#simonRound');
    const bestEl = modal.querySelector('#simonBest');
    const statusEl = modal.querySelector('#simonStatus');
    const startBtn = modal.querySelector('#simonStartBtn');
    const padBtns = Array.from(modal.querySelectorAll('.simon-pad-btn'));

    function flashPad(id) {
        const pad = PADS.at(id);
        const btn = padBtns.at(id);
        if (!pad || !btn) return;
        btn.classList.add('is-lit');
        playBeep(pad.freq, 0.22, 'triangle', 0.055);
        setTimeout(() => btn.classList.remove('is-lit'), 260);
    }

    function playNextRound() {
        locked = true;
        playerStep = 0;
        round++;
        roundEl.textContent = String(round);
        sequence.push(Math.floor(Math.random() * PADS.length));
        statusEl.style.color = '#fde047';
        statusEl.textContent = `Watch carefully... (${sequence.length} cues)`;

        sequence.forEach((padId, idx) => {
            setTimeout(() => {
                flashPad(padId);
                if (idx === sequence.length - 1) {
                    setTimeout(() => {
                        locked = false;
                        statusEl.style.color = '#bae6fd';
                        statusEl.textContent = 'Your turn! Repeat the stage cues!';
                    }, 340);
                }
            }, 480 * (idx + 1));
        });
    }

    padBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            if (locked) {
                flashPad(id);
                return;
            }

            flashPad(id);

            if (id === sequence.at(playerStep)) {
                playerStep++;
                if (playerStep >= sequence.length) {
                    locked = true;
                    const best = Number(localStorage.getItem('afcs_simon_best') || '0');
                    if (round > best) {
                        localStorage.setItem('afcs_simon_best', String(round));
                        bestEl.textContent = String(round);
                    }
                    const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
                    localStorage.setItem('afcs_coins', String(prevCoins + 15));
                    statusEl.style.color = '#4ade80';
                    statusEl.textContent = `✓ Cue Cleared! (+15 🪙 AFCS Coins)`;
                    setTimeout(playNextRound, 800);
                }
            } else {
                locked = true;
                startBtn.disabled = false;
                startBtn.textContent = '↻ RETRY SEQUENCE';
                statusEl.style.color = '#fca5a5';
                statusEl.textContent = `✕ Missed cue on Round ${round}!`;
                playBeep(160, 0.25, 'sawtooth', 0.055);
            }
        });
    });

    startBtn.addEventListener('click', () => {
        sequence = [];
        round = 0;
        startBtn.disabled = true;
        startBtn.textContent = '💡 SEQUENCE RUNNING...';
        playNextRound();
    });

    function openSimonModal() {
        locked = true;
        sequence = [];
        round = 0;
        roundEl.textContent = '0';
        bestEl.textContent = localStorage.getItem('afcs_simon_best') || '0';
        statusEl.style.color = '#bae6fd';
        statusEl.textContent = 'Watch the stage cue sequence, then repeat it!';
        startBtn.disabled = false;
        startBtn.textContent = '▶ START LIGHT SEQUENCE';
        modal.classList.add('active');
    }

    modal.querySelector('#simonCloseBtn').addEventListener('click', () => {
        locked = true;
        modal.classList.remove('active');
    });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            locked = true;
            modal.classList.remove('active');
        }
    });

    window.openSimonLightboardGame = openSimonModal;

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'simon' || val === 'lights') {
                DOM.searchInput.value = '';
                filterCards();
                openSimonModal();
                return true;
            }
            return false;
        });
    }
}
