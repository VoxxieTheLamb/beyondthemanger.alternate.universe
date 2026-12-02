function startBurjElevatorData() {
    window.ELEV_CFG = {
        triggers: Array.of('burj', 'burj khalifa', 'elevator', '163', 'lockdown', 'dubai'),
        rewardCoins: 300,
        startTime: 180,
        totalClassmates: 26,
        floors: Array.of(
            { floor: 15, type: 'circuit', rescued: 3, title: 'FLOOR 015 — LOWER ATRIUM RELAY', lore: 'Picked up 3 classmates near the fountain lobby! Reroute the relay grid.' },
            { floor: 32, type: 'keypad', rescued: 3, title: 'FLOOR 032 — SECURITY CHECKPOINT ALPHA', lore: '6 classmates aboard. Memorize the 5-digit security passkey!' },
            { floor: 54, type: 'mirrors', rescued: 2, title: 'FLOOR 054 — SKYBRIDGE OPTICS', lore: '8 classmates aboard. Align all 4 infrared prisms to clear the shaft.' },
            { floor: 71, type: 'breakers', rescued: 3, title: 'FLOOR 071 — AUXILIARY POWER SUBSTATION', lore: '11 classmates aboard. Energize all 6 elevator circuit breakers!' },
            { floor: 88, type: 'brake', rescued: 3, title: 'FLOOR 088 — MID-TOWER TRANSFER BRAKE', lore: '14 classmates aboard. Lock the magnetic brake inside the green zone!' },
            { floor: 108, type: 'circuit', rescued: 3, title: 'FLOOR 108 — HIGH-ZONE RELAY JUNCTION', lore: '17 classmates aboard. Match all 5 high-voltage relay nodes!' },
            { floor: 124, type: 'keypad', rescued: 3, title: 'FLOOR 124 — AT THE TOP OBSERVATION GATE', lore: '20 classmates aboard. Bypass the 6-digit observation deck keypad!' },
            { floor: 140, type: 'mirrors', rescued: 3, title: 'FLOOR 140 — LASER CONTAINMENT SHAFT', lore: '23 classmates aboard. Rotate all 5 optical prisms to 0 degrees!' },
            { floor: 155, type: 'breakers', rescued: 2, title: 'FLOOR 155 — SPIRE GENERATOR CORE', lore: '25 classmates aboard. Restore main spire power across all 6 switches!' },
            { floor: 163, type: 'brake', rescued: 1, title: 'FLOOR 163 — CORNERSTONE SUMMIT OVERRIDE', lore: 'All 26 classmates aboard! Engage the Psalms 118:22 Cornerstone Brake!' }
        )
    };

    window.ELEV_STATE = {
        active: false,
        stageIdx: 0,
        currentFloor: 1,
        rescuedCount: 1,
        timeLeft: 180,
        heat: 0,
        circuitNodes: Array.of(),
        mirrorAngles: Array.of(),
        pinCode: Array.of(),
        pinInput: Array.of(),
        pinShowing: false,
        breakers: Array.of(),
        brakePos: 0,
        brakeDir: 1,
        brakeTargetStart: 42,
        brakeTargetWidth: 16,
        timers: Array.of(),
        intervals: Array.of(),
        listeners: Array.of()
    };

    window.elevAddTimer = function (fn, ms) {
        const id = setTimeout(fn, ms);
        window.ELEV_STATE.timers.push(id);
        return id;
    };

    window.elevAddInterval = function (fn, ms) {
        const id = setInterval(fn, ms);
        window.ELEV_STATE.intervals.push(id);
        return id;
    };

    window.elevClearAsync = function () {
        const st = window.ELEV_STATE;
        st.timers.forEach(clearTimeout);
        st.intervals.forEach(clearInterval);
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.timers = Array.of();
        st.intervals = Array.of();
        st.listeners = Array.of();
    };

    window.elevAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };
}
function startBurjElevatorPuzzlesA() {
    window.elevRenderCircuit = function () {
        const st = window.ELEV_STATE;
        const arena = document.getElementById('elev-arena');
        if (!arena) return;

        const count = st.stageIdx >= 5 ? 5 : 4;
        if (st.circuitNodes.length === 0) {
            st.circuitNodes = Array.from({ length: count }, (_, i) => ({
                id: i,
                target: (i * 2 + 1) % 4,
                val: Math.floor(Math.random() * 4)
            }));
            if (st.circuitNodes.every(n => n.val === n.target)) {
                st.circuitNodes.at(0).val = (st.circuitNodes.at(0).val + 1) % 4;
            }
        }

        const symbols = Array.of('⚡', '🔷', '🔶', '💠');

        arena.innerHTML = `
            <div style="text-align:center;max-width:580px;width:100%;">
                <div style="font-size:0.85rem;color:#38bdf8;letter-spacing:2px;margin-bottom:6px;">MATCH EACH RELAY NODE TO ITS TARGET SYMBOL</div>
                <div style="display:grid;grid-template-columns:repeat(${count},1fr);gap:10px;margin:16px 0;">
                    ${st.circuitNodes.map(node => {
        const matched = node.val === node.target;
        return `
                            <div style="background:#0f172a;border:2px solid ${matched ? '#22c55e' : '#334155'};border-radius:10px;padding:10px 6px;">
                                <div style="font-size:0.7rem;color:#94a3b8;margin-bottom:4px;">TARGET: ${symbols.at(node.target)}</div>
                                <button class="elev-node-btn" data-id="${node.id}" style="width:100%;padding:12px 0;font-size:1.5rem;background:${matched ? '#14532d' : '#1e293b'};border:1px solid ${matched ? '#4ade80' : '#475569'};border-radius:8px;cursor:pointer;">
                                    ${symbols.at(node.val)}
                                </button>
                                <div style="font-size:0.68rem;color:${matched ? '#86efac' : '#f87171'};margin-top:6px;font-weight:bold;">
                                    ${matched ? 'LOCKED' : 'CYCLE'}
                                </div>
                            </div>
                        `;
    }).join('')}
                </div>
            </div>
        `;

    arena.querySelectorAll('.elev-node-btn').forEach(btn => {
        btn.onclick = () => {
            const id = parseInt(btn.getAttribute('data-id'), 10);
            const node = st.circuitNodes.at(id);
            if (!node) return;
            node.val = (node.val + 1) % 4;
            window.elevAddHeat(3);
            if (st.circuitNodes.every(n => n.val === n.target)) {
                st.circuitNodes = Array.of();
                window.elevAdvanceStage();
                return;
            }
            window.elevRenderCircuit();
        };
    });
};

window.elevRenderMirrors = function () {
    const st = window.ELEV_STATE;
    const arena = document.getElementById('elev-arena');
    if (!arena) return;

    if (st.mirrorAngles.length === 0) {
        st.mirrorAngles = st.stageIdx >= 5
        ? Array.of(90, 180, 270, 90, 180)
        : Array.of(90, 180, 270, 90);
    }

    arena.innerHTML = `
            <div style="text-align:center;max-width:580px;width:100%;">
                <div style="font-size:0.85rem;color:#38bdf8;letter-spacing:2px;margin-bottom:6px;">ROTATE ALL OPTICAL PRISMS TO 0° (ALIGN LASER BEAM)</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:20px 0;">
                    <span style="font-size:1.4rem;">🔦</span>
                    ${st.mirrorAngles.map((deg, idx) => {
    const aligned = deg % 360 === 0;
    return `
                            <button class="elev-prism-btn" data-idx="${idx}" style="width:76px;height:76px;background:${aligned ? '#083344' : '#1e293b'};border:2px solid ${aligned ? '#22d3ee' : '#475569'};border-radius:12px;color:${aligned ? '#67e8f9' : '#cbd5e1'};cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:${aligned ? '0 0 20px rgba(34,211,238,0.45)' : 'none'};">
                                <span style="font-size:1.5rem;display:inline-block;transform:rotate(${deg}deg);transition:transform 0.2s;">💠</span>
                                <span style="font-size:0.72rem;margin-top:6px;font-weight:bold;">${deg % 360}°</span>
                            </button>
                        `;
}).join('')}
                    <span style="font-size:1.4rem;">🎯</span>
                </div>
            </div>
        `;

arena.querySelectorAll('.elev-prism-btn').forEach(btn => {
    btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        st.mirrorAngles[idx] = (st.mirrorAngles.at(idx) + 90) % 360;
        window.elevAddHeat(3);
        if (st.mirrorAngles.every(deg => deg % 360 === 0)) {
            st.mirrorAngles = Array.of();
            window.elevAdvanceStage();
            return;
        }
        window.elevRenderMirrors();
    };
});
};
}
function startBurjElevatorPuzzlesB() {
    window.elevStartKeypad = function () {
        const st = window.ELEV_STATE;
        const len = st.stageIdx >= 5 ? 6 : 5;
        st.pinCode = Array.from({ length: len }, () => Math.floor(Math.random() * 9) + 1);
        st.pinInput = Array.of();
        st.pinShowing = true;
        window.elevRenderKeypad();

        window.elevAddTimer(() => {
            if (!st.active) return;
            st.pinShowing = false;
            window.elevRenderKeypad();
        }, 2400);
    };

    window.elevRenderKeypad = function () {
        const st = window.ELEV_STATE;
        const arena = document.getElementById('elev-arena');
        if (!arena) return;

        const digits = Array.from({ length: 9 }, (_, i) => i + 1);
        const displayCode = st.pinShowing
        ? st.pinCode.join(' - ')
        : (st.pinInput.join(' - ') || Array.from({ length: st.pinCode.length }, () => '_').join(' - '));

        arena.innerHTML = `
            <div style="text-align:center;max-width:340px;width:100%;">
                <div style="font-size:0.82rem;color:${st.pinShowing ? '#fde047' : '#38bdf8'};letter-spacing:1.5px;margin-bottom:8px;">
                    ${st.pinShowing ? 'MEMORIZE THIS SECURITY CODE!' : 'ENTER THE ' + st.pinCode.length + '-DIGIT CODE'}
                </div>
                <div style="background:#0f172a;border:2px solid #38bdf8;border-radius:10px;padding:10px;font-size:1.35rem;font-weight:bold;letter-spacing:3px;color:#f8fafc;margin-bottom:14px;">
                    ${displayCode}
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                    ${digits.map(n => `
                        <button class="elev-pin-btn" data-num="${n}" style="padding:12px;font-size:1.15rem;font-weight:bold;background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;cursor:pointer;">
                            ${n}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        arena.querySelectorAll('.elev-pin-btn').forEach(btn => {
            btn.onclick = () => {
                if (st.pinShowing) return;
                const num = parseInt(btn.getAttribute('data-num'), 10);
                st.pinInput.push(num);
                const idx = st.pinInput.length - 1;
                if (st.pinInput.at(idx) !== st.pinCode.at(idx)) {
                    window.elevAddHeat(8);
                    window.elevSetBanner('❌ Wrong digit! Generating new security code (+8% Heat)...', '#f87171');
                    window.elevStartKeypad();
                    return;
                }
                if (st.pinInput.length === st.pinCode.length) {
                    st.pinCode = Array.of();
                    st.pinInput = Array.of();
                    window.elevAdvanceStage();
                    return;
                }
                window.elevRenderKeypad();
            };
        });
    };

    window.elevRenderBreakers = function () {
        const st = window.ELEV_STATE;
        const arena = document.getElementById('elev-arena');
        if (!arena) return;

        if (st.breakers.length === 0) {
            st.breakers = Array.from({ length: 6 }, (_, i) => ({
                id: i + 1,
                on: false
            }));
        }

        arena.innerHTML = `
            <div style="text-align:center;max-width:460px;width:100%;">
                <div style="font-size:0.85rem;color:#38bdf8;letter-spacing:2px;margin-bottom:12px;">ACTIVATE ALL 6 HIGH-VOLTAGE BREAKERS</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
                    ${st.breakers.map(b => `
                        <button class="elev-brk-btn" data-id="${b.id}" style="padding:16px 10px;border-radius:10px;font-weight:bold;cursor:pointer;border:2px solid ${b.on ? '#22d3ee' : '#475569'};background:${b.on ? '#083344' : '#1e293b'};color:${b.on ? '#67e8f9' : '#cbd5e1'};">
                            BREAKER #${b.id}<br>
                            <span style="font-size:0.8rem;">${b.on ? '⚡ ONLINE' : 'OFFLINE'}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        arena.querySelectorAll('.elev-brk-btn').forEach(btn => {
            btn.onclick = () => {
                const id = parseInt(btn.getAttribute('data-id'), 10);
                const item = st.breakers.find(b => b.id === id);
                if (!item || item.on) return;
                item.on = true;
                window.elevAddHeat(3);
                if (st.breakers.every(b => b.on)) {
                    st.breakers = Array.of();
                    window.elevAdvanceStage();
                    return;
                }
                window.elevRenderBreakers();
            };
        });
    };

    window.elevStartBrake = function () {
        const st = window.ELEV_STATE;
        const isFinale = st.stageIdx === window.ELEV_CFG.floors.length - 1;
        st.brakePos = 0;
        st.brakeDir = 1;
        st.brakeTargetWidth = isFinale ? 14 : 20;
        st.brakeTargetStart = 35 + Math.floor(Math.random() * 20);
        window.elevRenderBrake();

        const speed = isFinale ? 3.5 : 2.6;
        const brakeLoop = window.elevAddInterval(() => {
            const curType = window.ELEV_CFG.floors.at(st.stageIdx)?.type;
            if (!st.active || curType !== 'brake') {
                clearInterval(brakeLoop);
                return;
            }
            st.brakePos += st.brakeDir * speed;
            if (st.brakePos >= 100) {
                st.brakePos = 100;
                st.brakeDir = -1;
            } else if (st.brakePos <= 0) {
                st.brakePos = 0;
                st.brakeDir = 1;
            }
            const needle = document.getElementById('elev-brake-needle');
            if (needle) needle.style.left = st.brakePos + '%';
        }, 28);
    };

    window.elevTriggerBrake = function () {
        const st = window.ELEV_STATE;
        const curType = window.ELEV_CFG.floors.at(st.stageIdx)?.type;
        if (curType !== 'brake') return;
        const hit = st.brakePos >= st.brakeTargetStart && st.brakePos <= (st.brakeTargetStart + st.brakeTargetWidth);
        if (hit) {
            window.elevAdvanceStage();
        } else {
            window.elevAddHeat(14);
            window.elevSetBanner('⚠️ Missed the magnetic brake zone! Heat spiked (+14%) — try again!', '#f87171');
        }
    };

    window.elevRenderBrake = function () {
        const st = window.ELEV_STATE;
        const arena = document.getElementById('elev-arena');
        if (!arena) return;

        arena.innerHTML = `
            <div style="text-align:center;max-width:520px;width:100%;">
                <div style="font-size:0.9rem;color:#fde047;letter-spacing:2px;margin-bottom:14px;">MAGNETIC LIFT BRAKE LOCK</div>
                <div style="position:relative;width:100%;height:34px;background:#1e293b;border:2px solid #475569;border-radius:10px;overflow:hidden;margin-bottom:20px;">
                    <div style="position:absolute;left:${st.brakeTargetStart}%;width:${st.brakeTargetWidth}%;top:0;bottom:0;background:rgba(34,197,94,0.38);border-left:2px solid #4ade80;border-right:2px solid #4ade80;"></div>
                    <div id="elev-brake-needle" style="position:absolute;left:${st.brakePos}%;top:0;bottom:0;width:6px;background:#38bdf8;box-shadow:0 0 12px #38bdf8;transform:translateX(-50%);"></div>
                </div>
                <button id="elev-brake-btn" style="background:#0284c7;color:#fff;border:2px solid #7dd3fc;padding:14px 30px;border-radius:10px;font-size:1.1rem;font-weight:800;cursor:pointer;box-shadow:0 0 24px rgba(56,189,248,0.45);">
                    🛑 ENGAGE BRAKE [SPACE]
                </button>
            </div>
        `;

        document.getElementById('elev-brake-btn').onclick = window.elevTriggerBrake;
    };
}
function startBurjElevatorModal() {
    window.elevBuildModal = function () {
        const old = document.getElementById('burj-elevator-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'burj-elevator-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#0f172a 0%,#020617 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;">
                <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
                    <span style="font-size:1.15rem;font-weight:800;color:#38bdf8;">🏙️ BURJ KHALIFA EXPEDITION</span>
                    <span id="elev-floor-display" style="background:#1e293b;border:1px solid #38bdf8;color:#7dd3fc;padding:4px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;">FLOOR 001 / 163</span>
                    <span id="elev-squad-display" style="background:#172554;border:1px solid #60a5fa;color:#bfdbfe;padding:4px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;">🧑‍🎓 1 / 26 RESCUED</span>
                </div>
                <div style="display:flex;gap:10px;align-items:center;">
                    <span id="elev-heat-txt" style="font-size:0.9rem;font-weight:bold;color:#4ade80;">🌡️ Heat: 0%</span>
                    <span id="elev-timer-txt" style="font-size:1rem;font-weight:bold;color:#fbbf24;">⏱️ 180s</span>
                    <button id="elev-vent-btn" style="background:#083344;color:#67e8f9;border:1px solid #06b6d4;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.82rem;">❄️ VENT [V]</button>
                    <button id="elev-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:bold;font-size:0.82rem;">✕ EXIT</button>
                </div>
            </div>

            <div id="elev-banner" style="font-size:0.96rem;color:#e2e8f0;text-align:center;min-height:26px;">
                Ascend all 10 lockdown checkpoints to rescue all 26 classmates!
            </div>

            <div style="width:100%;max-width:880px;display:flex;gap:16px;align-items:stretch;">
                <div style="width:68px;background:#090d16;border:2px solid #1e293b;border-radius:12px;padding:10px 6px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;font-size:0.72rem;color:#64748b;">
                    <span>163</span>
                    <div style="position:relative;width:14px;flex:1;margin:8px 0;background:#1e293b;border-radius:7px;overflow:hidden;">
                        <div id="elev-shaft-fill" style="position:absolute;bottom:0;left:0;right:0;height:2%;background:linear-gradient(0deg,#0284c7,#38bdf8);transition:height 0.45s;"></div>
                    </div>
                    <span>001</span>
                </div>

                <div id="elev-arena" style="flex:1;height:390px;background:#090d16;border:2px solid #1e293b;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-shadow:inset 0 0 60px rgba(0,0,0,0.85);"></div>
            </div>

            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;font-size:0.82rem;color:#94a3b8;">
                <span>"We rise because Jesus Christ is our Cornerstone" — Psalms 118:22</span>
                <span>Stage: <b id="elev-stage-num" style="color:#38bdf8;">1 / 10</b> • +12s Bonus per Floor</span>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('elev-exit-btn').onclick = window.elevCloseGame;
        document.getElementById('elev-vent-btn').onclick = window.elevVentHeat;

        const keyHandler = function (e) {
            if (!window.ELEV_STATE.active) return;
            if (e.code === 'Escape') window.elevCloseGame();
            if (e.code === 'KeyV') window.elevVentHeat();
            const curType = window.ELEV_CFG.floors.at(window.ELEV_STATE.stageIdx)?.type;
            if (e.code === 'Space' && curType === 'brake') {
                e.preventDefault();
                window.elevTriggerBrake();
            }
        };

        window.addEventListener('keydown', keyHandler);
        window.ELEV_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.elevSetBanner = function (text, color) {
        const el = document.getElementById('elev-banner');
        if (!el) return;
        el.textContent = text;
        el.style.color = color || '#e2e8f0';
    };

    window.elevAddHeat = function (delta) {
        const st = window.ELEV_STATE;
        if (!st.active) return;
        st.heat = Math.max(0, Math.min(100, st.heat + delta));
        const heatEl = document.getElementById('elev-heat-txt');
        if (heatEl) {
            heatEl.textContent = '🌡️ Heat: ' + st.heat + '%';
            heatEl.style.color = st.heat >= 75 ? '#ef4444' : (st.heat >= 45 ? '#fbbf24' : '#4ade80');
        }
        if (st.heat >= 100) {
            window.elevFinishGame(false, 'The elevator cables overheated at Floor ' + String(st.currentFloor).padStart(3, '0') + '! Press [V] regularly to vent coolant.');
        }
    };

    window.elevVentHeat = function () {
        const st = window.ELEV_STATE;
        if (!st.active) return;
        window.elevAddHeat(-25);
        window.elevSetBanner('❄️ Coolant vented! Cable temperature dropped (-25%).', '#67e8f9');
    };

    window.elevLoadCurrentStage = function () {
        const st = window.ELEV_STATE;
        const cfg = window.ELEV_CFG.floors.at(st.stageIdx);
        if (!cfg) return;

        st.currentFloor = cfg.floor;
        const floorEl = document.getElementById('elev-floor-display');
        const fillEl = document.getElementById('elev-shaft-fill');
        const squadEl = document.getElementById('elev-squad-display');
        const stageEl = document.getElementById('elev-stage-num');

        if (floorEl) floorEl.textContent = 'FLOOR ' + String(cfg.floor).padStart(3, '0') + ' / 163';
        if (fillEl) fillEl.style.height = Math.round((cfg.floor / 163) * 100) + '%';
        if (squadEl) squadEl.textContent = '🧑‍🎓 ' + st.rescuedCount + ' / 26 RESCUED';
        if (stageEl) stageEl.textContent = (st.stageIdx + 1) + ' / ' + window.ELEV_CFG.floors.length;

        window.elevSetBanner(cfg.title + ' — ' + cfg.lore, '#7dd3fc');

        if (cfg.type === 'circuit') window.elevRenderCircuit();
        if (cfg.type === 'mirrors') window.elevRenderMirrors();
        if (cfg.type === 'keypad') window.elevStartKeypad();
        if (cfg.type === 'breakers') window.elevRenderBreakers();
        if (cfg.type === 'brake') window.elevStartBrake();
    };
}
function startBurjElevatorController() {
    window.elevAdvanceStage = function () {
        const st = window.ELEV_STATE;
        const cleared = window.ELEV_CFG.floors.at(st.stageIdx);
        if (cleared) {
            st.rescuedCount = Math.min(26, st.rescuedCount + cleared.rescued);
        }

        st.stageIdx++;
        if (st.stageIdx >= window.ELEV_CFG.floors.length) {
            window.elevFinishGame(true, 'Cornerstone Override complete! All 26 Grade 7 – Psalms classmates reached Floor 163 safely!');
            return;
        }

        st.timeLeft += 12;
        window.elevAddHeat(-15);
        window.elevLoadCurrentStage();
    };

    window.elevFinishGame = function (won, summary) {
        const st = window.ELEV_STATE;
        st.active = false;
        window.elevClearAsync();

        const arena = document.getElementById('elev-arena');
        if (!arena) return;

        let bal = null;
        if (won) {
            bal = window.elevAwardCoins(window.ELEV_CFG.rewardCoins);
        }

        arena.innerHTML = `
            <div style="text-align:center;max-width:480px;">
                <div style="font-size:2.2rem;margin-bottom:8px;">${won ? '🏆 ALL 26 CLASSMATES SAFE!' : '🚨 LOCKDOWN STALLED'}</div>
                <p style="color:#cbd5e1;line-height:1.5;margin-bottom:14px;">${summary}</p>
                <div style="font-size:0.9rem;color:#93c5fd;margin-bottom:14px;">
                    Reached Floor ${String(st.currentFloor).padStart(3, '0')} • Rescued ${st.rescuedCount} / 26 Classmates
                </div>
                ${won ? `<div style="background:#052e16;border:1px solid #4ade80;color:#bbf7d0;padding:10px;border-radius:8px;margin-bottom:16px;font-weight:bold;">+${window.ELEV_CFG.rewardCoins} AFCS COINS (Balance: ${bal} 🪙)</div>` : ''}
                <div style="display:flex;gap:12px;justify-content:center;">
                    <button id="elev-retry-btn" style="background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:10px 20px;border-radius:8px;cursor:pointer;font-weight:bold;">↻ PLAY AGAIN</button>
                    <button id="elev-done-btn" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;padding:10px 20px;border-radius:8px;cursor:pointer;">EXIT</button>
                </div>
            </div>
        `;

        document.getElementById('elev-retry-btn').onclick = window.launchBurjElevator;
        document.getElementById('elev-done-btn').onclick = window.elevCloseGame;
    };

    window.elevCloseGame = function () {
        window.ELEV_STATE.active = false;
        window.elevClearAsync();
        const modal = document.getElementById('burj-elevator-modal');
        if (modal) modal.remove();
    };

    window.launchBurjElevator = function () {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('elevator');
        if (!window.ELEV_CFG) startBurjElevatorData();
        if (!window.elevRenderCircuit) startBurjElevatorPuzzlesA();
        if (!window.elevStartKeypad) startBurjElevatorPuzzlesB();
        if (!window.elevBuildModal) startBurjElevatorModal();
        window.elevClearAsync();
        const st = window.ELEV_STATE;
        st.active = true;
        st.stageIdx = 0;
        st.currentFloor = 1;
        st.rescuedCount = 1;
        st.timeLeft = window.ELEV_CFG.startTime;
        st.heat = 0;
        st.circuitNodes = Array.of();
        st.mirrorAngles = Array.of();
        st.pinCode = Array.of();
        st.pinInput = Array.of();
        st.breakers = Array.of();
        window.elevBuildModal();
        window.elevLoadCurrentStage();

        window.elevAddInterval(() => {
            if (!st.active) return;
            st.timeLeft--;
            const timerEl = document.getElementById('elev-timer-txt');
            if (timerEl) {
                timerEl.textContent = '⏱️ ' + st.timeLeft + 's';
                if (st.timeLeft <= 15) timerEl.style.color = '#ef4444';
            }
            if (st.timeLeft <= 0) {
                window.elevFinishGame(false, 'Lockdown timer expired at Floor ' + String(st.currentFloor).padStart(3, '0') + '.');
            }
        }, 1000);
    };

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.ELEV_CFG.triggers.includes(clean)) {
                window.launchBurjElevator();
            }
        });
    }
}
