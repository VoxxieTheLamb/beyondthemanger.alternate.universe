function startBuckshotData() {
    window.BUCK_CFG = {
        triggers: Array.of('buckshot', 'roulette', 'dealer', 'shotgun', 'solver roulette'),
        rewardCoins: 250,
        maxRounds: 3,
        roundHp: Array.of(2, 3, 4),
        items: Array.of(
            { id: 'glass', icon: '🔍', name: 'Magnifying Glass', desc: 'Inspect the current shell in the chamber.' },
            { id: 'saw', icon: '🪚', name: 'Hand Saw', desc: 'Double damage (2 DMG) on your next shot.' },
            { id: 'soda', icon: '🥤', name: 'Solver Soda', desc: 'Eject the current shell without firing.' },
            { id: 'cuffs', icon: '⛓️', name: 'Handcuffs', desc: 'Cyn skips her next turn.' },
            { id: 'battery', icon: '🔋', name: 'Battery Core', desc: 'Restore +1 Charge (up to round max).' }
        )
    };

    window.BUCK_STATE = {
        active: false,
        round: 1,
        maxHp: 2,
        playerHp: 2,
        cynHp: 2,
        shells: Array.of(),
        playerItems: Array.of(),
        cynItems: Array.of(),
        sawed: false,
        cynCuffed: false,
        playerCuffed: false,
        turn: 'player',
        busy: false,
        knownShell: null,
        logs: Array.of(),
        audioCtx: null,
        timers: Array.of(),
        listeners: Array.of()
    };

    window.buckAddTimer = function (fn, ms) {
        const id = setTimeout(fn, ms);
        window.BUCK_STATE.timers.push(id);
        return id;
    };

    window.buckClearAsync = function () {
        const st = window.BUCK_STATE;
        st.timers.forEach(clearTimeout);
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.timers = Array.of();
        st.listeners = Array.of();
    };

    window.buckSfx = function (kind) {
        const st = window.BUCK_STATE;
        try {
            if (!st.audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) st.audioCtx = new Ctx();
            }
            if (!st.audioCtx) return;
            if (st.audioCtx.state === 'suspended') st.audioCtx.resume();
            const now = st.audioCtx.currentTime;
            const osc = st.audioCtx.createOscillator();
            const gain = st.audioCtx.createGain();
            if (kind === 'live') {
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(140, now);
                osc.frequency.exponentialRampToValueAtTime(32, now + 0.35);
                gain.gain.setValueAtTime(0.16, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
            } else if (kind === 'blank') {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(520, now);
                osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            } else {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(640, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
            }
            osc.connect(gain);
            gain.connect(st.audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.38);
        } catch (e) {}
    };

    window.buckAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };
}
function startBuckshotAI() {
    window.buckPushLog = function (msg) {
        const st = window.BUCK_STATE;
        st.logs.unshift(msg);
        if (st.logs.length > 5) st.logs.pop();
    };

    window.buckDealItems = function (arr, count) {
        const pool = window.BUCK_CFG.items;
        for (let i = 0; i < count; i++) {
            if (arr.length >= 4) break;
            const pick = pool.at(Math.floor(Math.random() * pool.length));
            arr.push(pick.id);
        }
    };

    window.buckLoadChamber = function () {
        const st = window.BUCK_STATE;
        const total = Math.min(8, 3 + st.round + Math.floor(Math.random() * 2));
        const liveCount = Math.max(1, Math.min(total - 1, Math.floor(total / 2) + (Math.random() < 0.5 ? 1 : 0)));
        const blankCount = total - liveCount;

        const chamber = Array.of();
        for (let i = 0; i < liveCount; i++) chamber.push('live');
        for (let i = 0; i < blankCount; i++) chamber.push('blank');

        for (let i = chamber.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = chamber.at(i);
            chamber[i] = chamber.at(j);
            chamber[j] = tmp;
        }

        st.shells = chamber;
        st.sawed = false;
        st.knownShell = null;

        const dealQty = st.round === 1 ? 2 : 3;
        window.buckDealItems(st.playerItems, dealQty);
        window.buckDealItems(st.cynItems, dealQty);

        window.buckSfx('item');
        window.buckPushLog('🔄 Chamber loaded: ' + liveCount + ' LIVE (🔴) • ' + blankCount + ' BLANK (🔵)');
        window.buckRenderTable('🔄 NEW LOAD: ' + liveCount + ' LIVE 🔴  |  ' + blankCount + ' BLANK 🔵', '#fde047');
    };

    window.buckStartRound = function (roundNum) {
        const st = window.BUCK_STATE;
        st.round = roundNum;
        const hp = window.BUCK_CFG.roundHp.at(roundNum - 1) || 3;
        st.maxHp = hp;
        st.playerHp = hp;
        st.cynHp = hp;
        st.playerItems = Array.of();
        st.cynItems = Array.of();
        st.cynCuffed = false;
        st.playerCuffed = false;
        st.turn = 'player';
        st.busy = false;
        window.buckLoadChamber();
    };

    window.buckUseItem = function (who, itemIdx) {
        const st = window.BUCK_STATE;
        if (!st.active || st.busy) return;
        const inv = who === 'player' ? st.playerItems : st.cynItems;
        const itemId = inv.at(itemIdx);
        if (!itemId) return;

        inv.splice(itemIdx, 1);
        window.buckSfx('item');
        const label = who === 'player' ? 'You' : 'Cyn';

        if (itemId === 'glass') {
            const top = st.shells.at(0);
            if (who === 'player') {
                st.knownShell = top;
                window.buckPushLog('🔍 Magnifying Glass: Current shell is ' + (top === 'live' ? 'LIVE 🔴' : 'BLANK 🔵') + '!');
                window.buckRenderTable('🔍 THE CURRENT SHELL IS ' + (top === 'live' ? 'LIVE 🔴' : 'BLANK 🔵'), top === 'live' ? '#f87171' : '#60a5fa');
            } else {
                st.knownShell = top;
                window.buckPushLog('🔍 Cyn peered through a Magnifying Glass...');
                window.buckRenderTable('🔍 Cyn inspected the chamber...', '#c084fc');
            }
        } else if (itemId === 'saw') {
            st.sawed = true;
            window.buckPushLog('🪚 ' + label + ' sawed off the barrel! (Next shot: 2 DMG)');
            window.buckRenderTable('🪚 BARREL SAWED OFF — NEXT SHOT DEALS 2 DAMAGE!', '#fb923c');
        } else if (itemId === 'soda') {
            const ejected = st.shells.shift();
            st.knownShell = null;
            window.buckPushLog('🥤 ' + label + ' racked out a ' + (ejected === 'live' ? 'LIVE 🔴' : 'BLANK 🔵') + ' shell.');
            window.buckRenderTable('🥤 EJECTED: ' + (ejected === 'live' ? 'LIVE 🔴' : 'BLANK 🔵'), '#38bdf8');
            if (st.shells.length === 0) {
                st.busy = true;
                window.buckAddTimer(() => {
                    if (!st.active) return;
                    st.busy = false;
                    window.buckLoadChamber();
                }, 900);
            }
        } else if (itemId === 'cuffs') {
            if (who === 'player') {
                st.cynCuffed = true;
                window.buckPushLog('⛓️ You cuffed Cyn! She will skip her next turn.');
                window.buckRenderTable('⛓️ CYN HANDCUFFED — SHE SKIPS HER NEXT TURN!', '#fde047');
            } else {
                st.playerCuffed = true;
                window.buckPushLog('⛓️ Cyn cuffed your wrists! You will skip your next turn.');
                window.buckRenderTable('⛓️ YOU ARE HANDCUFFED — NEXT TURN SKIPPED!', '#f87171');
            }
        } else if (itemId === 'battery') {
            if (who === 'player') {
                st.playerHp = Math.min(st.maxHp, st.playerHp + 1);
            } else {
                st.cynHp = Math.min(st.maxHp, st.cynHp + 1);
            }
            window.buckPushLog('🔋 ' + label + ' absorbed a Battery Core (+1 Charge).');
            window.buckRenderTable('🔋 ' + label.toUpperCase() + ' RESTORED +1 CHARGE!', '#4ade80');
        }
    };

    window.buckFireShot = function (shooter, target) {
        const st = window.BUCK_STATE;
        if (!st.active || st.busy || st.shells.length === 0) return;
        st.busy = true;

        const shell = st.shells.shift();
        const dmg = st.sawed ? 2 : 1;
        st.sawed = false;
        st.knownShell = null;

        if (shell === 'live') {
            window.buckSfx('live');
            if (target === 'cyn') {
                st.cynHp = Math.max(0, st.cynHp - dmg);
                window.buckPushLog('💥 LIVE SHELL! ' + (shooter === 'player' ? 'You' : 'Cyn') + ' blasted Cyn for ' + dmg + ' DMG!');
                window.buckRenderTable('💥 BOOM! LIVE SHELL HIT CYN (-' + dmg + ' CHARGE)', '#ef4444');
            } else {
                st.playerHp = Math.max(0, st.playerHp - dmg);
                window.buckPushLog('💥 LIVE SHELL! ' + (shooter === 'player' ? 'You' : 'Cyn') + ' took ' + dmg + ' DMG!');
                window.buckRenderTable('💥 BOOM! LIVE SHELL HIT YOU (-' + dmg + ' CHARGE)', '#ef4444');
            }
        } else {
            window.buckSfx('blank');
            window.buckPushLog('💨 *CLICK* — Blank shell at ' + (target === 'cyn' ? 'Cyn' : 'You') + '.');
            window.buckRenderTable('💨 *CLICK* — IT WAS A BLANK SHELL!', '#60a5fa');
        }

        window.buckAddTimer(() => {
            if (!st.active) return;

            if (st.playerHp <= 0) {
                window.buckEndMatch(false);
                return;
            }
            if (st.cynHp <= 0) {
                if (st.round < window.BUCK_CFG.maxRounds) {
                    window.buckPushLog('⚡ Cyn rebooting... Advancing to Round ' + (st.round + 1) + '!');
                    window.buckStartRound(st.round + 1);
                } else {
                    window.buckEndMatch(true);
                }
                return;
            }

            const keepTurn = (shell === 'blank' && shooter === target);
            let nextTurn = keepTurn ? shooter : (shooter === 'player' ? 'cyn' : 'player');

            if (nextTurn === 'cyn' && st.cynCuffed) {
                st.cynCuffed = false;
                nextTurn = 'player';
                window.buckPushLog('⛓️ Cyn struggled against the cuffs — still your turn!');
            } else if (nextTurn === 'player' && st.playerCuffed) {
                st.playerCuffed = false;
                nextTurn = 'cyn';
                window.buckPushLog('⛓️ You were cuffed — Cyn takes another turn!');
            }

            st.turn = nextTurn;
            st.busy = false;

            if (st.shells.length === 0) {
                window.buckLoadChamber();
            } else {
                window.buckRenderTable(
                    st.turn === 'player' ? '🎯 YOUR TURN — Choose your move!' : '⚠️ CYN IS CALCULATING...',
                    st.turn === 'player' ? '#fde047' : '#f43f5e'
                );
            }

            if (st.turn === 'cyn') {
                window.buckAddTimer(window.buckRunCynTurn, 1050);
            }
        }, 950);
    };

    window.buckRunCynTurn = function () {
        const st = window.BUCK_STATE;
        if (!st.active || st.turn !== 'cyn' || st.busy) return;

        if (st.cynHp < st.maxHp && st.cynItems.includes('battery')) {
            window.buckUseItem('cyn', st.cynItems.indexOf('battery'));
            window.buckAddTimer(window.buckRunCynTurn, 850);
            return;
        }

        if (!st.knownShell && st.shells.length > 1 && st.cynItems.includes('glass')) {
            window.buckUseItem('cyn', st.cynItems.indexOf('glass'));
            window.buckAddTimer(window.buckRunCynTurn, 850);
            return;
        }

        const liveLeft = st.shells.filter(s => s === 'live').length;
        const blankLeft = st.shells.length - liveLeft;

        if (st.knownShell === 'blank' && st.shells.length > 1 && st.cynItems.includes('soda')) {
            window.buckUseItem('cyn', st.cynItems.indexOf('soda'));
            window.buckAddTimer(window.buckRunCynTurn, 850);
            return;
        }

        const highLiveOdds = st.knownShell === 'live' || (st.knownShell !== 'blank' && liveLeft >= blankLeft);

        if (highLiveOdds && !st.cynCuffed && st.cynItems.includes('cuffs') && !st.playerCuffed) {
            window.buckUseItem('cyn', st.cynItems.indexOf('cuffs'));
            window.buckAddTimer(window.buckRunCynTurn, 850);
            return;
        }

        if (highLiveOdds && !st.sawed && st.cynItems.includes('saw')) {
            window.buckUseItem('cyn', st.cynItems.indexOf('saw'));
            window.buckAddTimer(window.buckRunCynTurn, 850);
            return;
        }

        if (highLiveOdds) {
            window.buckFireShot('cyn', 'player');
        } else {
            window.buckFireShot('cyn', 'cyn');
        }
    };
}
function startBuckshotModal() {
    window.buckBuildModal = function () {
        const old = document.getElementById('buckshot-solver-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'buckshot-solver-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at center,#1c1917 0%,#09090b 100%);color:#f5f5f4;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #292524;padding-bottom:10px;">
                <div style="display:flex;gap:12px;align-items:center;">
                    <span style="font-size:1.2rem;font-weight:900;color:#fbbf24;letter-spacing:1px;">🎲 BUCKSHOT ROULETTE: SOLVER EDITION</span>
                    <span id="buck-round-badge" style="background:#292524;border:1px solid #eab308;color:#fde047;padding:4px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;">ROUND 1 / 3</span>
                </div>
                <button id="buck-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:bold;">✕ LEAVE TABLE</button>
            </div>

            <div id="buck-banner" style="font-size:1.05rem;font-weight:bold;color:#fde047;text-align:center;min-height:28px;">
                Loading chamber...
            </div>

            <div id="buck-table" style="width:100%;max-width:880px;flex:1;margin:10px 0;background:#141210;border:2px solid #44403c;border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:inset 0 0 70px #000;"></div>

            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;font-size:0.82rem;color:#a8a29e;">
                <span>Tip: Shooting YOURSELF with a BLANK (🔵) gives you an extra turn!</span>
                <span>Round 3 Clear Reward: <b style="color:#4ade80;">+250 🪙</b></span>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('buck-exit-btn').onclick = window.buckCloseGame;

        const keyHandler = function (e) {
            if (!window.BUCK_STATE.active) return;
            if (e.code === 'Escape') window.buckCloseGame();
        };
        window.addEventListener('keydown', keyHandler);
        window.BUCK_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.buckRenderHp = function (cur, max, color) {
        return Array.from({ length: max }, (_, i) => {
            const on = i < cur;
            return `<span style="display:inline-block;width:22px;height:14px;border-radius:3px;background:${on ? color : '#292524'};border:1px solid ${on ? '#fff' : '#57534e'};margin-right:4px;"></span>`;
        }).join('');
    };

    window.buckRenderTable = function (bannerText, bannerColor) {
        const st = window.BUCK_STATE;
        const table = document.getElementById('buck-table');
        const roundBadge = document.getElementById('buck-round-badge');
        const banner = document.getElementById('buck-banner');
        if (!table) return;

        if (roundBadge) roundBadge.textContent = 'ROUND ' + st.round + ' / ' + window.BUCK_CFG.maxRounds;
        if (banner && bannerText) {
            banner.textContent = bannerText;
            banner.style.color = bannerColor || '#fde047';
        }

        const isPlayerTurn = st.turn === 'player' && !st.busy;
        const itemMap = new Map(window.BUCK_CFG.items.map(it => Array.of(it.id, it)));

        table.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;background:#1c1917;border:1px solid #44403c;padding:12px 16px;border-radius:10px;">
                <div>
                    <div style="font-weight:900;color:#f43f5e;font-size:1rem;margin-bottom:4px;">
                        ⬡ CYN (ABSOLUTE SOLVER) ${st.cynCuffed ? '⛓️ [CUFFED]' : ''}
                    </div>
                    <div>${window.buckRenderHp(st.cynHp, st.maxHp, '#f43f5e')}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                    ${st.cynItems.map(id => {
        const it = itemMap.get(id);
        return `<span title="${it?.name || ''}" style="background:#292524;border:1px solid #57534e;padding:6px 10px;border-radius:8px;font-size:1.1rem;">${it?.icon || '📦'}</span>`;
    }).join('') || '<span style="font-size:0.78rem;color:#78716c;">No items</span>'}
                </div>
            </div>

            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;margin:10px 0;">
                <div style="display:flex;align-items:center;gap:14px;">
                    <div style="background:#292524;border:2px solid ${st.sawed ? '#fb923c' : '#78716c'};padding:10px 20px;border-radius:10px;text-align:center;">
                        <div style="font-size:1.8rem;">🔫 ${st.sawed ? '🪚 (2 DMG)' : ''}</div>
                        <div style="font-size:0.78rem;color:#d6d3d1;margin-top:4px;">Shells Left: <b>${st.shells.length}</b></div>
                    </div>
                    ${st.knownShell ? `<div style="background:#083344;border:2px solid #22d3ee;padding:10px 14px;border-radius:10px;color:#67e8f9;font-weight:bold;font-size:0.85rem;">🔍 NEXT: ${st.knownShell === 'live' ? 'LIVE 🔴' : 'BLANK 🔵'}</div>` : ''}
                </div>

                <div style="display:flex;gap:14px;">
                    <button id="buck-shoot-cyn" ${isPlayerTurn ? '' : 'disabled'} style="background:${isPlayerTurn ? '#991b1b' : '#292524'};color:${isPlayerTurn ? '#fecaca' : '#78716c'};border:2px solid ${isPlayerTurn ? '#ef4444' : '#44403c'};padding:12px 22px;border-radius:10px;font-weight:900;cursor:${isPlayerTurn ? 'pointer' : 'not-allowed'};font-size:0.95rem;">
                        🎯 SHOOT CYN
                    </button>
                    <button id="buck-shoot-self" ${isPlayerTurn ? '' : 'disabled'} style="background:${isPlayerTurn ? '#1e3a8a' : '#292524'};color:${isPlayerTurn ? '#bfdbfe' : '#78716c'};border:2px solid ${isPlayerTurn ? '#3b82f6' : '#44403c'};padding:12px 22px;border-radius:10px;font-weight:900;cursor:${isPlayerTurn ? 'pointer' : 'not-allowed'};font-size:0.95rem;">
                        🔄 SHOOT SELF
                    </button>
                </div>

                <div style="width:100%;max-width:560px;background:#0c0a09;border:1px solid #292524;border-radius:8px;padding:8px 12px;font-size:0.78rem;color:#a8a29e;min-height:54px;">
                    ${st.logs.slice(0, 3).map((line, i) => `<div style="opacity:${1 - i * 0.25};">${line}</div>`).join('')}
                </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;background:#1c1917;border:1px solid #44403c;padding:12px 16px;border-radius:10px;">
                <div>
                    <div style="font-weight:900;color:#38bdf8;font-size:1rem;margin-bottom:4px;">
                        🧑‍🎓 YOU ${st.playerCuffed ? '⛓️ [CUFFED]' : ''}
                    </div>
                    <div>${window.buckRenderHp(st.playerHp, st.maxHp, '#38bdf8')}</div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
                    ${st.playerItems.map((id, idx) => {
    const it = itemMap.get(id);
    return `<button class="buck-item-btn" data-idx="${idx}" ${isPlayerTurn ? '' : 'disabled'} title="${it?.desc || ''}" style="background:#292524;color:#fde047;border:1px solid ${isPlayerTurn ? '#eab308' : '#44403c'};padding:8px 12px;border-radius:8px;cursor:${isPlayerTurn ? 'pointer' : 'not-allowed'};font-size:0.82rem;font-weight:bold;">
                            ${it?.icon || '📦'} ${it?.name || id}
                        </button>`;
}).join('') || '<span style="font-size:0.78rem;color:#78716c;">No items remaining</span>'}
                </div>
            </div>
        `;

const shootCynBtn = document.getElementById('buck-shoot-cyn');
const shootSelfBtn = document.getElementById('buck-shoot-self');
if (shootCynBtn) shootCynBtn.onclick = () => window.buckFireShot('player', 'cyn');
if (shootSelfBtn) shootSelfBtn.onclick = () => window.buckFireShot('player', 'player');

table.querySelectorAll('.buck-item-btn').forEach(btn => {
    btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        window.buckUseItem('player', idx);
    };
});
};
}
function startBuckshotController() {
    window.buckEndMatch = function (won) {
        const st = window.BUCK_STATE;
        st.active = false;
        window.buckClearAsync();

        const table = document.getElementById('buck-table');
        if (!table) return;

        let bal = null;
        if (won) {
            bal = window.buckAwardCoins(window.BUCK_CFG.rewardCoins);
        }

        table.innerHTML = `
            <div style="margin:auto;text-align:center;max-width:460px;">
                <div style="font-size:2.3rem;margin-bottom:8px;">${won ? '🏆 YOU OUTSMARTED CYN!' : '💀 SOLVER ELIMINATED YOU'}</div>
                <p style="color:#d6d3d1;line-height:1.5;margin-bottom:16px;">
                    ${won ? 'All 3 rounds survived! You walked away from the table with the AFCS jackpot.' : 'Cyn read the chamber odds and drained your charges in Round ' + st.round + '.'}
                </p>
                ${won ? `<div style="background:#052e16;border:1px solid #4ade80;color:#bbf7d0;padding:10px;border-radius:8px;margin-bottom:16px;font-weight:bold;">+${window.BUCK_CFG.rewardCoins} AFCS COINS (Balance: ${bal} 🪙)</div>` : ''}
                <div style="display:flex;gap:12px;justify-content:center;">
                    <button id="buck-retry-btn" style="background:#eab308;color:#09090b;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;font-weight:900;">↻ PLAY AGAIN</button>
                    <button id="buck-done-btn" style="background:#292524;color:#e7e5e4;border:1px solid #57534e;padding:10px 20px;border-radius:8px;cursor:pointer;">EXIT</button>
                </div>
            </div>
        `;

        document.getElementById('buck-retry-btn').onclick = window.launchBuckshotSolver;
        document.getElementById('buck-done-btn').onclick = window.buckCloseGame;
    };

    window.buckCloseGame = function () {
        window.BUCK_STATE.active = false;
        window.buckClearAsync();
        const modal = document.getElementById('buckshot-solver-modal');
        if (modal) modal.remove();
    };

    window.launchBuckshotSolver = function () {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('buckshot');
        if (!window.BUCK_CFG) startBuckshotData();
        if (!window.buckStartRound) startBuckshotAI();
        if (!window.buckBuildModal) startBuckshotModal();
        window.buckClearAsync();
        const st = window.BUCK_STATE;
        st.active = true;
        st.logs = Array.of();
        window.buckBuildModal();
        window.buckStartRound(1);
    };

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.BUCK_CFG.triggers.includes(clean)) {
                window.launchBuckshotSolver();
            }
        });
    }
}
