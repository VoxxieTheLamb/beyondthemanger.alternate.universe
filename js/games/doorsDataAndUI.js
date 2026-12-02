function startDoorsGameData() {
    window.DOORS_CFG = {
        startDoor: 0,
        libraryDoor: 50,
        finalDoor: 100,
        maxHp: 100,
        rewardCoins: 250,
        triggers: ['doors', 'rush', 'ambush', 'figure', 'seek', 'eyes', 'guiding light', 'door 100', 'hotel'],
        shapes: [
            { id: 'star', symbol: '★', name: 'Star', color: '#fbbf24' },
            { id: 'square', symbol: '■', name: 'Square', color: '#38bdf8' },
            { id: 'triangle', symbol: '▲', name: 'Triangle', color: '#f43f5e' },
            { id: 'circle', symbol: '●', name: 'Circle', color: '#a855f7' }
        ],
        knobs: [
            { x: 18, y: 28 },
            { x: 78, y: 24 },
            { x: 24, y: 74 },
            { x: 82, y: 72 },
            { x: 50, y: 48 }
        ],
        guidingTips: {
            dupe: 'You fell for Dupe... Pay close attention to the number on the previous door, or wait for my cyan shimmer to show you the real way.',
            rush: 'You died to Rush. Whenever the lights flicker, stop moving forward and press [C] to hide inside a closet until it passes.',
            ambush: 'You died to Ambush. Unlike Rush, Ambush rebounds back through the hall multiple times—stay inside the closet until it is truly quiet.',
            screech: 'You died to Screech. When you hear "PSST!" in the dark, quickly spot and click Screech before it strikes.',
            eyes: 'You died to Eyes. Never look directly at it—keep your mouse cursor away from Eyes while opening the next door.',
            seek: 'You died to Seek. During the chase, react fast and click the glowing cyan Guiding Light path button before Seek catches up.',
            figure: 'You died to Figure. It is blind, so it hunts by sound—hold [SPACE] to hold your breath whenever its footsteps draw close.',
            breaker: 'You died to Figure in The Electrical Room. Flip the 6 breaker switches quietly and hold [SPACE] whenever Figure nears the panel.'
        }
    };

    window.DOORS_STATE = {
        active: false,
        door: 0,
        hp: 100,
        hiding: false,
        breath: 100,
        holdingBreath: false,
        hazard: null,
        lastKiller: 'rush',
        screechFound: false,
        booksFound: [],
        codeDigits: [],
        inputDigits: [],
        breakersFlipped: [],
        figureDist: 100,
        timers: [],
        intervals: [],
        listeners: []
    };

    window.doorsAddTimer = function (fn, ms) {
        const id = setTimeout(fn, ms);
        window.DOORS_STATE.timers.push(id);
        return id;
    };

    window.doorsAddInterval = function (fn, ms) {
        const id = setInterval(fn, ms);
        window.DOORS_STATE.intervals.push(id);
        return id;
    };

    window.doorsClearAllAsync = function () {
        const st = window.DOORS_STATE;
        st.timers.forEach(clearTimeout);
        st.intervals.forEach(clearInterval);
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.timers = [];
        st.intervals = [];
        st.listeners = [];
    };

    window.doorsAwardCoins = function (amount) {
        const current = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const updated = current + amount;
        localStorage.setItem('afcs_coins', String(updated));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = updated + ' 🪙';
        return updated;
    };
}
function startDoorsCore() {
    window.doorsBuildModal = function () {
        const old = document.getElementById('doors-game-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'doors-game-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at center,#18120e 0%,#050404 100%);color:#f5ebd6;font-family:Georgia,serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #4a3723;padding-bottom:10px;">
                <div style="display:flex;gap:14px;align-items:center;">
                    <span id="doors-room-label" style="font-size:1.3rem;font-weight:bold;letter-spacing:2px;color:#e5b96c;">DOOR 0000</span>
                    <div style="width:150px;height:14px;background:#241911;border:1px solid #6b4e31;border-radius:4px;overflow:hidden;">
                        <div id="doors-hp-bar" style="width:100%;height:100%;background:#dc2626;transition:width 0.2s;"></div>
                    </div>
                    <span id="doors-hp-text" style="font-size:0.9rem;color:#fca5a5;">100 HP</span>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button id="doors-guide-btn" style="background:#083344;color:#67e8f9;border:1px solid #06b6d4;padding:7px 12px;border-radius:6px;cursor:pointer;font-weight:bold;">✨ GUIDING LIGHT [G]</button>
                    <button id="doors-closet-btn" style="background:#2d1f14;color:#f5ebd6;border:1px solid #8c663e;padding:7px 14px;border-radius:6px;cursor:pointer;font-weight:bold;">🚪 HIDE IN CLOSET [C]</button>
                    <button id="doors-exit-btn" style="background:#3f1515;color:#fecaca;border:1px solid #991b1b;padding:7px 12px;border-radius:6px;cursor:pointer;">✕ LEAVE</button>
                </div>
            </div>

            <div id="doors-banner" style="min-height:28px;font-size:1rem;letter-spacing:1px;color:#fde68a;text-align:center;text-shadow:0 0 10px rgba(251,191,36,0.4);">
                Enter Door 0001 to begin your climb to Door 0100...
            </div>

            <div id="doors-stage" style="position:relative;width:100%;max-width:880px;height:420px;background:#0d0907;border:2px solid #3d2b1a;border-radius:12px;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 80px #000;"></div>

            <div style="width:100%;max-width:880px;display:flex;justify-content:space-between;align-items:center;font-size:0.85rem;color:#a89070;">
                <span>Controls: Click Doors • [C] Closet • [G] Guiding Light • [SPACE] Hold Breath</span>
                <span id="doors-breath-wrap" style="display:none;color:#93c5fd;">🫁 Breath: <b id="doors-breath-val">100%</b></span>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('doors-exit-btn').onclick = window.doorsCloseGame;
        document.getElementById('doors-closet-btn').onclick = window.doorsToggleCloset;
        document.getElementById('doors-guide-btn').onclick = window.doorsInvokeGuidingLight;

        const keyDownHandler = function (e) {
            if (!window.DOORS_STATE.active) return;
            if (e.code === 'KeyC') window.doorsToggleCloset();
            if (e.code === 'KeyG') window.doorsInvokeGuidingLight();
            if (e.code === 'Space') {
                e.preventDefault();
                window.DOORS_STATE.holdingBreath = true;
            }
            if (e.code === 'Escape') window.doorsCloseGame();
            if (e.code === 'KeyA' || e.code === 'ArrowLeft') window.doorsPan3DRoom(22);
            if (e.code === 'KeyD' || e.code === 'ArrowRight') window.doorsPan3DRoom(-22);
        };

        const keyUpHandler = function (e) {
            if (e.code === 'Space') window.DOORS_STATE.holdingBreath = false;
        };

        window.addEventListener('keydown', keyDownHandler);
        window.addEventListener('keyup', keyUpHandler);
        window.DOORS_STATE.listeners.push([window, 'keydown', keyDownHandler]);
        window.DOORS_STATE.listeners.push([window, 'keyup', keyUpHandler]);
    };

    window.doorsSetBanner = function (text, color) {
        const el = document.getElementById('doors-banner');
        if (!el) return;
        el.textContent = text;
        el.style.color = color || '#fde68a';
    };

    window.doorsInvokeGuidingLight = function () {
        const st = window.DOORS_STATE;
        if (!st.active) return;

        if (st.door === window.DOORS_CFG.libraryDoor) {
            const unfound = st.codeDigits.find(item => !st.booksFound.includes(item.id));
            if (unfound) {
                const btn = document.querySelector(`.lib-book-btn[data-id="${unfound.id}"]`);
                if (btn) {
                    btn.style.boxShadow = '0 0 28px 10px #22d3ee';
                    btn.style.borderColor = '#67e8f9';
                }
                window.doorsSetBanner('✨ Guiding Light illuminates a hidden ' + unfound.name + ' book in cyan!', '#67e8f9');
            } else {
                window.doorsSetBanner('✨ Guiding Light: All 4 books are found! Enter their digits on the padlock.', '#67e8f9');
            }
            return;
        }

        if (st.door === window.DOORS_CFG.finalDoor) {
            const nextSwitch = [1, 2, 3, 4, 5, 6].find(n => !st.breakersFlipped.includes(n));
            if (nextSwitch) {
                const swEl = document.querySelector(`.breaker-btn[data-sw="${nextSwitch}"]`);
                if (swEl) swEl.style.boxShadow = '0 0 24px 8px #22d3ee';
                window.doorsSetBanner('✨ Guiding Light highlights Breaker Switch #' + nextSwitch + '!', '#67e8f9');
            }
            return;
        }

        const trueDoorCard = document.querySelector(`.hotel-door-card[data-num="${st.door + 1}"]`);
        if (trueDoorCard) {
            trueDoorCard.style.borderColor = '#22d3ee';
            trueDoorCard.style.boxShadow = '0 0 32px rgba(34,211,238,0.85)';
            window.doorsSetBanner('✨ Guiding Light shimmers around Door ' + String(st.door + 1).padStart(4, '0') + '!', '#67e8f9');
        } else if (st.hazard === 'rush' || st.hazard === 'ambush') {
            window.doorsSetBanner('✨ Guiding Light: Get inside a closet immediately ([C])!', '#67e8f9');
        }
        if (st.hazard === 'keyroom' && window.doorsGuideKeyRoom) {
            window.doorsGuideKeyRoom();
            return;
        }
    };

    window.doorsDamage = function (amount, reason, killerKey) {
        const st = window.DOORS_STATE;
        if (!st.active) return;
        st.lastKiller = killerKey || st.lastKiller;
        st.hp = Math.max(0, st.hp - amount);
        const bar = document.getElementById('doors-hp-bar');
        const txt = document.getElementById('doors-hp-text');
        if (bar) bar.style.width = st.hp + '%';
        if (txt) txt.textContent = st.hp + ' HP';
        window.doorsSetBanner(reason + ' (-' + amount + ' HP)', '#f87171');

        const stage = document.getElementById('doors-stage');
        if (stage) {
            stage.style.boxShadow = 'inset 0 0 90px rgba(220,38,38,0.85)';
            window.doorsAddTimer(() => {
                if (stage) stage.style.boxShadow = 'inset 0 0 80px #000';
            }, 350);
        }

        if (st.hp <= 0) {
            window.doorsEndScreen(false, reason);
        }
    };

    window.doorsToggleCloset = function () {
        const st = window.DOORS_STATE;
        if (!st.active || st.door === window.DOORS_CFG.libraryDoor || st.door >= window.DOORS_CFG.finalDoor) return;
        st.hiding = !st.hiding;
        const btn = document.getElementById('doors-closet-btn');
        const stage = document.getElementById('doors-stage');
        if (!btn || !stage) return;

        if (st.hiding) {
            btn.textContent = '🚪 EXIT CLOSET [C]';
            btn.style.background = '#1e3a2f';
            stage.innerHTML = `
                <div style="width:100%;height:100%;background:#040302;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;">
                    <div style="width:220px;height:280px;border-left:14px solid #291b10;border-right:14px solid #291b10;background:repeating-linear-gradient(0deg,#120c07 0px,#120c07 18px,#050302 18px,#050302 26px);display:flex;align-items:center;justify-content:center;">
                        <span style="color:#a89070;font-size:0.95rem;">Peeking through the louvers...</span>
                    </div>
                </div>
            `;
        } else {
            btn.textContent = '🚪 HIDE IN CLOSET [C]';
            btn.style.background = '#2d1f14';
            window.doorsRenderCorridor();
        }
    };
}
function startDoorsEntities() {
    window.doorsFlickerLights = function (durationMs, callback) {
        const stage = document.getElementById('doors-stage');
        if (!stage) return;
        let ticks = 0;
        const maxTicks = Math.floor(durationMs / 110);
        const flickerId = window.doorsAddInterval(() => {
            ticks++;
            stage.style.opacity = ticks % 2 === 0 ? '0.2' : '1';
            if (ticks >= maxTicks) {
                clearInterval(flickerId);
                stage.style.opacity = '1';
                if (callback) callback();
            }
        }, 110);
    };

    window.doorsTriggerRushOrAmbush = function (isAmbush) {
        const st = window.DOORS_STATE;
        st.hazard = isAmbush ? 'ambush' : 'rush';
        window.doorsSetBanner('⚡ The lights flicker violently... HIDE IN A CLOSET NOW!', '#fbbf24');

        window.doorsFlickerLights(1500, () => {
            if (!st.active) return;
            const passes = isAmbush ? (st.door > 60 ? 3 : 2) : 1;
            let currentPass = 0;

            const runPass = () => {
                if (!st.active) return;
                currentPass++;
                window.doorsSetBanner(isAmbush ? '💀 AMBUSH PASS ' + currentPass + '/' + passes + '!' : '💀 RUSH IS PASSING THROUGH!', '#ef4444');

                window.doorsAddTimer(() => {
                    if (!st.active) return;
                    if (!st.hiding) {
                        window.doorsDamage(100, isAmbush ? 'Caught outside by Ambush' : 'Trampled by Rush', isAmbush ? 'ambush' : 'rush');
                        return;
                    }
                    if (currentPass < passes) {
                        window.doorsSetBanner('Ambush is rebounding! Stay hidden!', '#f97316');
                        window.doorsAddTimer(runPass, 1300);
                    } else {
                        st.hazard = null;
                        window.doorsSetBanner('The corridor goes quiet. Safe to exit closet.', '#86efac');
                    }
                }, 1250);
            };

            runPass();
        });
    };

    window.doorsTriggerScreech = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        if (!stage || st.hiding) return;

        st.hazard = 'screech';
        st.screechFound = false;
        window.doorsSetBanner('👁️ "PSST!" — Click Screech before it bites!', '#c084fc');

        const rx = 15 + Math.floor(Math.random() * 70);
        const ry = 18 + Math.floor(Math.random() * 64);

        const screechEl = document.createElement('button');
        screechEl.textContent = '👾 PSST!';
        screechEl.style.cssText = 'position:absolute;left:' + rx + '%;top:' + ry + '%;transform:translate(-50%,-50%);background:#18181b;color:#f3e8ff;border:2px solid #a855f7;border-radius:50%;width:74px;height:74px;font-weight:bold;cursor:pointer;box-shadow:0 0 24px #9333ea;z-index:20;';
        screechEl.onclick = function () {
            st.screechFound = true;
            st.hazard = null;
            screechEl.remove();
            window.doorsSetBanner('You scared Screech away!', '#86efac');
        };
        stage.appendChild(screechEl);

        window.doorsAddTimer(() => {
            if (!st.active) return;
            if (!st.screechFound) {
                screechEl.remove();
                st.hazard = null;
                window.doorsDamage(25, 'Bitten in the dark by Screech', 'screech');
            }
        }, 2200);
    };

    window.doorsTriggerEyes = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        if (!stage || st.hiding) return;

        window.doorsSetBanner('👁️‍🗨️ EYES SPAWNED — Do NOT touch or hover over Eyes!', '#a855f7');
        const eyesEl = document.createElement('div');
        eyesEl.innerHTML = '👁️👁️👁️<div style="font-size:0.75rem;color:#e9d5ff;">LOOK AWAY!</div>';
        eyesEl.style.cssText = 'position:absolute;top:16px;left:50%;transform:translateX(-50%);background:rgba(59,7,100,0.9);border:2px solid #c084fc;padding:8px 18px;border-radius:12px;text-align:center;box-shadow:0 0 30px #9333ea;z-index:15;';
        eyesEl.onmouseenter = function () {
            window.doorsDamage(20, 'Looked directly at Eyes', 'eyes');
        };
        stage.appendChild(eyesEl);
    };

    window.doorsTriggerSeekDodge = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        if (!stage) return;

        st.hazard = 'seek';
        let dodged = false;
        window.doorsSetBanner('🏃‍♂️ SEEK CHASE! Follow the cyan Guiding Light path immediately!', '#22d3ee');

        const dirs = ['⬅️ DUCK LEFT', '⬆️ JUMP BEAM', '➡️ SLIDE RIGHT'];
        const label = dirs[Math.floor(Math.random() * dirs.length)];
        const rx = 22 + Math.floor(Math.random() * 56);
        const ry = 25 + Math.floor(Math.random() * 50);

        const pathBtn = document.createElement('button');
        pathBtn.textContent = '✨ ' + label;
        pathBtn.style.cssText = 'position:absolute;left:' + rx + '%;top:' + ry + '%;transform:translate(-50%,-50%);background:#083344;color:#cffafe;border:3px solid #22d3ee;padding:12px 18px;border-radius:10px;font-weight:bold;cursor:pointer;box-shadow:0 0 28px #06b6d4;z-index:25;';
        pathBtn.onclick = function () {
            dodged = true;
            st.hazard = null;
            pathBtn.remove();
            window.doorsSetBanner('✨ Guiding Light guided you past Seek!', '#67e8f9');
        };
        stage.appendChild(pathBtn);

        window.doorsAddTimer(() => {
            if (!st.active) return;
            if (!dodged) {
                pathBtn.remove();
                st.hazard = null;
                window.doorsDamage(45, 'Tripped while running from Seek', 'seek');
            }
        }, 1900);
    };
}
function startDoorsCorridor() {
    window.doorsRenderCorridor = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        const roomLabel = document.getElementById('doors-room-label');
        const closetBtn = document.getElementById('doors-closet-btn');
        const breathWrap = document.getElementById('doors-breath-wrap');
        if (!stage || !roomLabel) return;

        roomLabel.textContent = 'DOOR ' + String(st.door).padStart(4, '0');
        if (closetBtn) closetBtn.style.display = 'inline-block';
        if (breathWrap) breathWrap.style.display = 'none';

        if (st.door === window.DOORS_CFG.libraryDoor) {
            window.doorsStartLibrary();
            return;
        }
        if (st.door >= window.DOORS_CFG.finalDoor) {
            window.doorsStartElectricalRoom();
            return;
        }

        const nextNum = st.door + 1;
        const isGreenhouse = st.door >= 90;
        const hasDupe = !isGreenhouse && st.door >= 8 && Math.random() < (st.door > 50 ? 0.55 : 0.4);
        const fakeNum = Math.random() < 0.5 ? nextNum + 1 : nextNum + 2;
        const doorsList = hasDupe
        ? (Math.random() < 0.5 ? [nextNum, fakeNum] : [fakeNum, nextNum])
        : [nextNum];

        const bgTone = isGreenhouse
        ? 'radial-gradient(circle at center,#0b1c12 0%,#030805 100%)'
        : (st.door > 50 ? 'radial-gradient(circle at center,#12101c 0%,#040308 100%)' : 'transparent');

        stage.innerHTML = `
            <div id="doors-corridor-wrap" style="background:${bgTone};display:flex;gap:48px;align-items:center;justify-content:center;width:100%;height:100%;transition:filter 0.1s;">
                ${doorsList.map(num => `
                    <div class="hotel-door-card" data-num="${num}" style="width:170px;height:300px;background:linear-gradient(180deg,#4a3019 0%,#2b1a0c 100%);border:4px solid #6b4726;border-radius:8px 8px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:24px 12px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.8);transition:transform 0.15s,border-color 0.3s,box-shadow 0.3s;">
                        <div style="background:#1c1208;border:2px solid #b88946;padding:6px 16px;border-radius:4px;font-weight:bold;font-size:1.25rem;color:#f5d08a;letter-spacing:2px;">
                            ${String(num).padStart(4, '0')}
                        </div>
                        <div style="width:110px;height:140px;border:2px solid #5c3b1e;border-radius:4px;"></div>
                        <div style="width:100%;display:flex;justify-content:flex-end;padding-right:10px;">
                            <div style="width:16px;height:16px;border-radius:50%;background:radial-gradient(circle,#fde047,#92400e);"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        if (hasDupe) {
            window.doorsAddTimer(() => {
                if (st.active && st.door === nextNum - 1 && !st.hiding) {
                    window.doorsInvokeGuidingLight();
                }
            }, 4200);
        }

        stage.querySelectorAll('.hotel-door-card').forEach(card => {
            card.onmouseenter = () => { card.style.transform = 'scale(1.04)'; };
            card.onmouseleave = () => { card.style.transform = 'scale(1)'; };
            card.onclick = () => {
                const isSpecialDoor = nextNum === window.DOORS_CFG.libraryDoor || nextNum >= window.DOORS_CFG.finalDoor || nextNum >= 90 || (nextNum >= 35 && nextNum <= 38) || (nextNum >= 75 && nextNum <= 78);
                if (!isSpecialDoor && nextNum >= 4 && st.hazard !== 'keyroom' && Math.random() < 0.28) {
                    window.doorsStartKeyRoom(nextNum);
                    return;
                }
                if (st.hazard === 'rush' || st.hazard === 'ambush' || st.hazard === 'seek') {
                    window.doorsSetBanner('You cannot open doors while an entity is attacking!', '#f87171');
                    return;
                }
                const picked = parseInt(card.getAttribute('data-num'), 10);
                if (picked === nextNum) {
                    st.door = nextNum;
                    if (st.door % 10 === 0 && st.hp < 100) {
                        st.hp = Math.min(100, st.hp + 15);
                        const bar = document.getElementById('doors-hp-bar');
                        const txt = document.getElementById('doors-hp-text');
                        if (bar) bar.style.width = st.hp + '%';
                        if (txt) txt.textContent = st.hp + ' HP';
                    }
                    const isSpecialDoor = nextNum === window.DOORS_CFG.libraryDoor || nextNum >= window.DOORS_CFG.finalDoor || nextNum >= 90 || (nextNum >= 35 && nextNum <= 38) || (nextNum >= 75 && nextNum <= 78);
                    if (!isSpecialDoor && nextNum >= 4 && st.hazard !== 'keyroom' && Math.random() < 0.28) {
                        window.doorsStartKeyRoom(nextNum);
                        return;
                    }
                    window.doorsOnDoorEntered();
                } else {
                    card.style.background = '#450a0a';
                    card.innerHTML = '<div style="margin:auto;font-size:2.4rem;">👁️</div><div style="color:#fca5a5;font-weight:bold;">DUPE!</div>';
                    window.doorsDamage(35, 'Attacked by Dupe behind Door ' + String(picked).padStart(4, '0'), 'dupe');
                }
            };
        });
    };
}
function startDoorsLibrary() {
    window.doorsStartLibrary = function () {
        const st = window.DOORS_STATE;
        const cfg = window.DOORS_CFG;
        st.hazard = 'figure';
        st.hiding = false;
        st.booksFound = [];
        st.inputDigits = [];
        st.figureDist = 95;

        const closetBtn = document.getElementById('doors-closet-btn');
        const breathWrap = document.getElementById('doors-breath-wrap');
        if (closetBtn) closetBtn.style.display = 'none';
        if (breathWrap) breathWrap.style.display = 'inline';

        st.codeDigits = cfg.shapes.map(s => ({
            ...s,
            digit: Math.floor(Math.random() * 10)
        }));

        window.doorsSetBanner('DOOR 0050: THE LIBRARY — Collect 4 books, enter the padlock code, and hold [SPACE] when Figure nears!', '#fbbf24');
        window.doorsRenderLibraryScene();

        window.doorsAddInterval(() => {
            if (!st.active || st.door !== cfg.libraryDoor) return;
            const breathVal = document.getElementById('doors-breath-val');
            const dangerEl = document.getElementById('figure-proximity');

            if (st.holdingBreath && st.breath > 0) {
                st.breath = Math.max(0, st.breath - 4);
            } else {
                st.holdingBreath = false;
                st.breath = Math.min(100, st.breath + 3);
            }
            if (breathVal) breathVal.textContent = st.breath + '%';

            st.figureDist -= st.holdingBreath ? 2 : 7;
            if (st.figureDist <= 0) {
                if (!st.holdingBreath) {
                    window.doorsDamage(50, 'Figure heard your heartbeat in The Library', 'figure');
                } else {
                    window.doorsSetBanner('Figure walked right past you... Quiet!', '#93c5fd');
                }
                st.figureDist = 90;
            }

            if (dangerEl) {
                if (st.figureDist <= 30) {
                    dangerEl.textContent = '⚠️ FIGURE IS RIGHT NEXT TO YOU — HOLD [SPACE]!';
                    dangerEl.style.color = '#ef4444';
                } else {
                    dangerEl.textContent = '👣 Figure Footsteps Distance: ' + st.figureDist + 'm';
                    dangerEl.style.color = '#d6d3d1';
                }
            }
        }, 250);
    };

    window.doorsRenderLibraryScene = function () {
        const st = window.DOORS_STATE;
        const cfg = window.DOORS_CFG;
        const stage = document.getElementById('doors-stage');
        if (!stage) return;

        const allBooksFound = st.booksFound.length === 4;
        const padNumbers = Array.from({ length: 10 }, (_, n) => n);

        stage.innerHTML = `
            <div style="width:100%;height:100%;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="display:flex;justify-content:space-between;align-items:center;background:#1c130b;padding:8px 14px;border-radius:8px;border:1px solid #4a3520;">
                    <span id="figure-proximity" style="font-weight:bold;color:#d6d3d1;">👣 Figure Footsteps Distance: ${st.figureDist}m</span>
                    <span style="color:#fde68a;">Books Found: ${st.booksFound.length} / 4</span>
                </div>

                <div style="position:relative;flex:1;margin:10px 0;background:repeating-linear-gradient(90deg,#1f140b 0px,#1f140b 60px,#120b06 60px,#120b06 90px);border:1px solid #3f2a17;border-radius:8px;">
                    ${st.codeDigits.map((item, idx) => {
        const found = st.booksFound.includes(item.id);
        const pos = cfg.knobs[idx];
        if (found) return '';
        return `<button class="lib-book-btn" data-id="${item.id}" style="position:absolute;left:${pos.x}%;top:${pos.y}%;transform:translate(-50%,-50%);background:#291a0e;color:${item.color};border:2px solid ${item.color};border-radius:6px;padding:6px 10px;font-weight:bold;cursor:pointer;box-shadow:0 0 14px ${item.color};">📕 ${item.symbol}</button>`;
    }).join('')}

                    <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#140e09;border:2px solid #9a6b32;border-radius:10px;padding:14px 18px;text-align:center;min-width:290px;">
                        <div style="font-size:0.85rem;color:#d6b88d;margin-bottom:8px;">DOOR 0050 PADLOCK</div>
                        <div style="display:flex;justify-content:center;gap:10px;margin-bottom:10px;">
                            ${st.codeDigits.map(item => {
    const unlocked = st.booksFound.includes(item.id);
    return `<div style="background:#26190e;border:1px solid #785226;padding:4px 10px;border-radius:4px;">
                                    <div style="color:${item.color};font-size:1rem;">${item.symbol}</div>
                                    <div style="font-weight:bold;font-size:1.1rem;">${unlocked ? item.digit : '?'}</div>
                                </div>`;
}).join('')}
                        </div>
                        <div style="font-size:0.9rem;color:#fde68a;margin-bottom:8px;">
                            Entered: <b>${st.inputDigits.join(' - ') || '_ - _ - _ - _'}</b>
                        </div>
                        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;">
                            ${padNumbers.map(n => `<button class="padlock-digit" data-digit="${n}" style="background:#2d1e12;color:#f5ebd6;border:1px solid #6b4c2a;padding:5px;border-radius:4px;cursor:pointer;font-weight:bold;">${n}</button>`).join('')}
                        </div>
                        ${allBooksFound ? '<div style="margin-top:6px;font-size:0.75rem;color:#86efac;">All clues found! Enter the 4 digits in order.</div>' : ''}
                    </div>
                </div>
            </div>
        `;

stage.querySelectorAll('.lib-book-btn').forEach(btn => {
    btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        if (!st.booksFound.includes(id)) {
            st.booksFound.push(id);
            window.doorsRenderLibraryScene();
        }
    };
});

stage.querySelectorAll('.padlock-digit').forEach(btn => {
    btn.onclick = () => {
        const d = parseInt(btn.getAttribute('data-digit'), 10);
        st.inputDigits.push(d);
        if (st.inputDigits.length === 4) {
            const correct = st.codeDigits.every((item, i) => item.digit === st.inputDigits[i]);
            if (correct) {
                st.door = 51;
                st.hazard = null;
                window.doorsSetBanner('✨ Door 0050 unlocked! Continue up to Door 0100!', '#67e8f9');
                window.doorsRenderCorridor();
                return;
            } else {
                st.inputDigits = [];
                st.figureDist = Math.max(15, st.figureDist - 25);
                window.doorsSetBanner('❌ Wrong code! The padlock clanked and alerted Figure!', '#f87171');
            }
        }
        window.doorsRenderLibraryScene();
    };
});
};
}
function startDoorsFinaleAndRun() {
    window.doorsStartElectricalRoom = function () {
        const st = window.DOORS_STATE;
        st.hazard = 'breaker';
        st.breakersFlipped = [];
        st.figureDist = 85;

        const closetBtn = document.getElementById('doors-closet-btn');
        const breathWrap = document.getElementById('doors-breath-wrap');
        if (closetBtn) closetBtn.style.display = 'none';
        if (breathWrap) breathWrap.style.display = 'inline';

        window.doorsSetBanner('⚡ DOOR 0100: THE ELECTRICAL ROOM — Flip all 6 elevator breakers while avoiding Figure!', '#38bdf8');
        window.doorsRenderElectricalScene();

        window.doorsAddInterval(() => {
            if (!st.active || st.door < window.DOORS_CFG.finalDoor) return;
            const breathVal = document.getElementById('doors-breath-val');
            const dangerEl = document.getElementById('breaker-proximity');

            if (st.holdingBreath && st.breath > 0) {
                st.breath = Math.max(0, st.breath - 4);
            } else {
                st.holdingBreath = false;
                st.breath = Math.min(100, st.breath + 3);
            }
            if (breathVal) breathVal.textContent = st.breath + '%';

            st.figureDist -= st.holdingBreath ? 2 : 8;
            if (st.figureDist <= 0) {
                if (!st.holdingBreath) {
                    window.doorsDamage(55, 'Figure caught you at the Elevator Breaker', 'breaker');
                } else {
                    window.doorsSetBanner('Figure stomped past the breaker panel... Quiet!', '#93c5fd');
                }
                st.figureDist = 80;
            }

            if (dangerEl) {
                if (st.figureDist <= 28) {
                    dangerEl.textContent = '⚠️ FIGURE IS AT THE BREAKER PANEL — HOLD [SPACE]!';
                    dangerEl.style.color = '#ef4444';
                } else {
                    dangerEl.textContent = '👣 Figure Distance: ' + st.figureDist + 'm';
                    dangerEl.style.color = '#d6d3d1';
                }
            }
        }, 250);
    };

    window.doorsRenderElectricalScene = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        if (!stage) return;

        const switches = Array.from({ length: 6 }, (_, i) => i + 1);

        stage.innerHTML = `
            <div style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at center,#0f172a 0%,#020617 100%);">
                <div style="display:flex;justify-content:space-between;align-items:center;background:#1e293b;padding:10px 16px;border-radius:8px;border:1px solid #334155;">
                    <span id="breaker-proximity" style="font-weight:bold;color:#d6d3d1;">👣 Figure Distance: ${st.figureDist}m</span>
                    <span style="color:#38bdf8;font-weight:bold;">Elevator Power: ${st.breakersFlipped.length} / 6</span>
                </div>

                <div style="margin:auto;background:#0f172a;border:2px solid #475569;border-radius:12px;padding:20px 28px;text-align:center;box-shadow:0 0 40px rgba(0,0,0,0.9);">
                    <div style="font-size:1rem;color:#94a3b8;letter-spacing:2px;margin-bottom:14px;">ELEVATOR CIRCUIT BREAKER</div>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
                        ${switches.map(n => {
        const on = st.breakersFlipped.includes(n);
        return `<button class="breaker-btn" data-sw="${n}" style="padding:14px 18px;border-radius:8px;font-weight:bold;cursor:pointer;border:2px solid ${on ? '#22d3ee' : '#475569'};background:${on ? '#083344' : '#1e293b'};color:${on ? '#67e8f9' : '#cbd5e1'};">
                                SWITCH #${n}<br><span style="font-size:0.8rem;">${on ? '⚡ ON' : 'OFF'}</span>
                            </button>`;
    }).join('')}
                    </div>
                </div>
            </div>
        `;

    stage.querySelectorAll('.breaker-btn').forEach(btn => {
        btn.onclick = () => {
            const sw = parseInt(btn.getAttribute('data-sw'), 10);
            if (!st.breakersFlipped.includes(sw)) {
                st.breakersFlipped.push(sw);
                if (st.breakersFlipped.length === 6) {
                    window.doorsEndScreen(true, 'You restored elevator power at Door 0100 and escaped The Hotel!');
                    return;
                }
                window.doorsRenderElectricalScene();
            }
        };
    });
};

window.doorsOnDoorEntered = function () {
    const st = window.DOORS_STATE;
    st.hiding = false;
    const btn = document.getElementById('doors-closet-btn');
    if (btn) {
        btn.textContent = '🚪 HIDE IN CLOSET [C]';
        btn.style.background = '#2d1f14';
    }

    window.doorsRenderCorridor();

    if (st.door === window.DOORS_CFG.libraryDoor || st.door >= window.DOORS_CFG.finalDoor) return;

    if ((st.door >= 35 && st.door <= 38) || (st.door >= 75 && st.door <= 78)) {
        window.doorsAddTimer(() => window.doorsTriggerSeekDodge(), 350);
        return;
    }

    const roll = Math.random();
    if (st.door >= 90) {
        if (roll < 0.45) {
            window.doorsAddTimer(() => window.doorsTriggerRushOrAmbush(false), 450);
        } else if (roll < 0.8) {
            window.doorsAddTimer(() => window.doorsTriggerScreech(), 600);
        } else {
            window.doorsSetBanner('🌿 The Greenhouse is pitch dark... Watch your step.', '#86efac');
        }
        return;
    }

    if (roll < 0.26) {
        window.doorsAddTimer(() => window.doorsTriggerRushOrAmbush(false), 450);
    } else if (roll < 0.40 && st.door > 15) {
        window.doorsAddTimer(() => window.doorsTriggerRushOrAmbush(true), 450);
    } else if (roll < 0.62) {
        window.doorsAddTimer(() => window.doorsTriggerScreech(), 650);
    } else if (roll < 0.78 && st.door > 10) {
        window.doorsTriggerEyes();
    } else {
        window.doorsSetBanner('The hallway is quiet... Keep moving toward Door 0100.', '#a89070');
    }
};

window.doorsEndScreen = function (won, summary) {
    const st = window.DOORS_STATE;
    st.active = false;
    window.doorsClearAllAsync();

    const stage = document.getElementById('doors-stage');
    const closetBtn = document.getElementById('doors-closet-btn');
    const guideBtn = document.getElementById('doors-guide-btn');
    if (closetBtn) closetBtn.style.display = 'none';
    if (guideBtn) guideBtn.style.display = 'none';
    if (!stage) return;

    let newBalance = null;
    if (won) {
        newBalance = window.doorsAwardCoins(window.DOORS_CFG.rewardCoins);
    }

    const guidingAdvice = window.DOORS_CFG.guidingTips[st.lastKiller] || window.DOORS_CFG.guidingTips.rush;

    stage.innerHTML = `
            <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;background:${won ? 'radial-gradient(circle,#14532d 0%,#052e16 100%)' : 'radial-gradient(circle,#083344 0%,#020617 100%)'};">
                <div style="font-size:2.2rem;margin-bottom:8px;color:${won ? '#fde047' : '#67e8f9'};text-shadow:0 0 20px ${won ? '#eab308' : '#06b6d4'};">
                    ${won ? '🏆 DOOR 0100 ELEVATOR ESCAPE!' : '✨ GUIDING LIGHT'}
                </div>
                <p style="color:${won ? '#dcfce7' : '#cffafe'};font-size:1.05rem;max-width:540px;line-height:1.5;margin-bottom:16px;">
                    ${won ? summary : guidingAdvice}
                </p>
                ${won ? `<div style="background:#052e16;border:1px solid #4ade80;color:#bbf7d0;padding:10px 18px;border-radius:8px;margin-bottom:18px;font-weight:bold;">+${window.DOORS_CFG.rewardCoins} AFCS COINS (Balance: ${newBalance} 🪙)</div>` : `<div style="font-size:0.85rem;color:#7dd3fc;margin-bottom:16px;">Reached Door ${String(st.door).padStart(4, '0')} / 0100</div>`}
                <div style="display:flex;gap:12px;justify-content:center;">
                    <button id="doors-retry-btn" style="background:${won ? '#854d0e' : '#0e7490'};color:#fff;border:1px solid ${won ? '#eab308' : '#22d3ee'};padding:10px 20px;border-radius:6px;cursor:pointer;font-weight:bold;">↻ PLAY AGAIN</button>
                    <button id="doors-done-btn" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;padding:10px 20px;border-radius:6px;cursor:pointer;">EXIT</button>
                </div>
            </div>
        `;

    document.getElementById('doors-retry-btn').onclick = window.launchDoorsGame;
    document.getElementById('doors-done-btn').onclick = window.doorsCloseGame;
};

window.doorsCloseGame = function () {
    window.DOORS_STATE.active = false;
    window.doorsClearAllAsync();
    const modal = document.getElementById('doors-game-modal');
    if (modal) modal.remove();
};

window.launchDoorsGame = function () {
    if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('doors');
    if (!window.doorsBuildModal) startDoorsCore();
    if (!window.doorsRenderCorridor) startDoorsCorridor();
    if (!window.doorsFlickerLights) startDoorsEntities();
    if (!window.doorsStartLibrary) startDoorsLibrary();
    window.doorsClearAllAsync();
    const st = window.DOORS_STATE;
    st.active = true;
    st.door = window.DOORS_CFG.startDoor;
    st.hp = window.DOORS_CFG.maxHp;
    st.hiding = false;
    st.breath = 100;
    st.holdingBreath = false;
    st.hazard = null;
    window.doorsBuildModal();
    window.doorsRenderCorridor();
};
if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
    STATE.onSearchInput.push(function (query) {
        const clean = String(query || '').trim().toLowerCase();
        if (window.DOORS_CFG.triggers.includes(clean)) {
            window.launchDoorsGame();
        }
    });
}
}
function startDoorsKeyRoom() {
    if (window.DOORS_CFG && window.DOORS_CFG.guidingTips) {
        window.DOORS_CFG.guidingTips.timothy = 'You got startled by Timothy hiding inside a drawer. Keep your health up and search carefully for the glowing Room Key.';
    }

    window.doorsStartKeyRoom = function (targetDoor) {
        const st = window.DOORS_STATE;
        st.hazard = 'keyroom';
        st.hasKey = false;
        st.keyTargetDoor = targetDoor;
        st.roomYaw = 0;

        const keyIdx = Math.floor(Math.random() * 5);
        const timothyIdx = (keyIdx + 1 + Math.floor(Math.random() * 3)) % 5;

        st.roomSpots = [
            { id: 0, label: 'Left Dresser Top', wall: 'left', x: 16, y: 46, opened: false, loot: 'empty' },
            { id: 1, label: 'Left Nightstand', wall: 'left', x: 24, y: 68, opened: false, loot: 'empty' },
            { id: 2, label: 'Center Reception Desk', wall: 'center', x: 50, y: 66, opened: false, loot: 'empty' },
            { id: 3, label: 'Right Wardrobe Drawer', wall: 'right', x: 76, y: 68, opened: false, loot: 'empty' },
            { id: 4, label: 'Right Bookshelf Box', wall: 'right', x: 84, y: 44, opened: false, loot: 'empty' }
        ];

        st.roomSpots[keyIdx].loot = 'key';
        st.roomSpots[timothyIdx].loot = 'timothy';
        st.roomSpots.forEach((spot, i) => {
            if (spot.loot === 'empty' && i % 2 === 0) spot.loot = 'coins';
        });

        window.doorsSetBanner('🔒 Door ' + String(targetDoor).padStart(4, '0') + ' is LOCKED! Pan the 3D room ([A]/[D]) and search drawers for the Key!', '#fbbf24');
        window.doorsRender3DKeyRoom();

        window.doorsAddTimer(() => {
            if (st.active && st.hazard === 'keyroom' && !st.hasKey) {
                window.doorsGuideKeyRoom();
            }
        }, 6500);
    };

    window.doorsGuideKeyRoom = function () {
        const st = window.DOORS_STATE;
        if (!st.active || st.hazard !== 'keyroom') return;
        if (st.hasKey) {
            st.roomYaw = 0;
            window.doorsRender3DKeyRoom();
            window.doorsSetBanner('✨ Guiding Light: You have the key! Click the locked door in the center!', '#67e8f9');
            return;
        }
        const keySpot = st.roomSpots.find(s => s.loot === 'key');
        if (!keySpot) return;
        st.roomYaw = keySpot.wall === 'left' ? 24 : (keySpot.wall === 'right' ? -24 : 0);
        window.doorsRender3DKeyRoom();
        const el = document.querySelector(`.doors-3d-drawer[data-spot="${keySpot.id}"]`);
        if (el) {
            el.style.borderColor = '#22d3ee';
            el.style.boxShadow = '0 0 28px 8px rgba(34,211,238,0.9)';
        }
        window.doorsSetBanner('✨ Guiding Light shimmers toward the ' + keySpot.label + '!', '#67e8f9');
    };

    window.doorsPan3DRoom = function (deltaYaw) {
        const st = window.DOORS_STATE;
        if (!st.active || st.hazard !== 'keyroom') return;
        st.roomYaw = Math.max(-28, Math.min(28, (st.roomYaw || 0) + deltaYaw));
        const world = document.getElementById('doors-3d-world');
        if (world) {
            world.style.transform = 'translateZ(60px) rotateY(' + st.roomYaw + 'deg)';
        }
    };

    window.doorsRender3DKeyRoom = function () {
        const st = window.DOORS_STATE;
        const stage = document.getElementById('doors-stage');
        if (!stage) return;

        const targetStr = String(st.keyTargetDoor).padStart(4, '0');

        stage.innerHTML = `
            <div style="position:relative;width:100%;height:100%;perspective:880px;overflow:hidden;background:#070504;">
                <div style="position:absolute;top:10px;left:12px;right:12px;z-index:50;display:flex;justify-content:space-between;align-items:center;pointer-events:none;">
                    <div style="background:rgba(20,14,9,0.92);border:1px solid #785226;padding:6px 12px;border-radius:6px;font-size:0.85rem;color:${st.hasKey ? '#fde047' : '#a89070'};">
                        ${st.hasKey ? '🗝️ KEY ' + targetStr + ' ACQUIRED' : '🔍 KEY ' + targetStr + ': MISSING'}
                    </div>
                    <div style="display:flex;gap:8px;pointer-events:auto;">
                        <button id="doors-pan-left" style="background:#291a0e;color:#f5ebd6;border:1px solid #8c663e;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:bold;">◀ LOOK LEFT [A]</button>
                        <button id="doors-pan-center" style="background:#291a0e;color:#f5ebd6;border:1px solid #8c663e;padding:6px 10px;border-radius:6px;cursor:pointer;">●</button>
                        <button id="doors-pan-right" style="background:#291a0e;color:#f5ebd6;border:1px solid #8c663e;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:bold;">LOOK RIGHT [D] ▶</button>
                    </div>
                </div>

                <div id="doors-3d-world" style="position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:translateZ(60px) rotateY(${st.roomYaw || 0}deg);transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);">
                    <div style="pointer-events:none;position:absolute;inset:-40px -120px;background:linear-gradient(180deg,#120b07 0%,#26180d 55%,#140c06 100%);transform:translateZ(-180px);"></div>

                    <div style="pointer-events:none;position:absolute;left:-140px;right:-140px;bottom:-60px;height:220px;background:repeating-linear-gradient(90deg,#1f130a 0px,#1f130a 48px,#140c06 48px,#140c06 52px);transform:rotateX(76deg) translateZ(-90px);border-top:2px solid #3d2817;"></div>

                    <div style="pointer-events:none;position:absolute;left:-140px;right:-140px;top:-60px;height:200px;background:radial-gradient(circle,#2e1d10 0%,#0a0604 100%);transform:rotateX(-76deg) translateZ(-90px);"></div>

                    <div style="pointer-events:none;position:absolute;left:-90px;top:10px;bottom:10px;width:240px;background:linear-gradient(90deg,#1a1008,#2e1d10);border-right:3px solid #4a3019;transform:rotateY(62deg) translateZ(-80px);"></div>

                    <div style="pointer-events:none;position:absolute;right:-90px;top:10px;bottom:10px;width:240px;background:linear-gradient(-90deg,#1a1008,#2e1d10);border-left:3px solid #4a3019;transform:rotateY(-62deg) translateZ(-80px);"></div>

                    <div id="doors-3d-locked-door" style="pointer-events:auto;position:absolute;left:50%;top:52%;width:154px;height:265px;transform:translate(-50%,-50%) translateZ(0px);background:linear-gradient(180deg,#4a3019 0%,#26160a 100%);border:4px solid ${st.hasKey ? '#eab308' : '#6b4726'};border-radius:8px 8px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px 10px;cursor:pointer;z-index:10;box-shadow:0 0 ${st.hasKey ? '32px rgba(234,179,8,0.6)' : '24px #000'};">
                        <div style="background:#1c1208;border:2px solid #b88946;padding:4px 14px;border-radius:4px;font-weight:bold;font-size:1.1rem;color:#f5d08a;letter-spacing:2px;">
                            ${targetStr}
                        </div>
                        <div style="font-size:2rem;">${st.hasKey ? '🔓' : '🔒'}</div>
                        <div style="font-size:0.75rem;color:${st.hasKey ? '#fde047' : '#a89070'};font-weight:bold;">
                            ${st.hasKey ? 'CLICK TO UNLOCK' : 'LOCKED'}
                        </div>
                    </div>

                    ${st.roomSpots.map(spot => {
        const wallRot = spot.wall === 'left' ? 'rotateY(28deg)' : (spot.wall === 'right' ? 'rotateY(-28deg)' : 'rotateY(0deg)');
        const bg = spot.opened ? '#140d08' : '#3b2412';
        const border = spot.opened ? '#4a3520' : '#8c6239';
        let icon = '🗄️';
        if (spot.opened) {
            icon = spot.loot === 'key' ? '🗝️' : (spot.loot === 'coins' ? '🪙' : (spot.loot === 'timothy' ? '🕷️' : '💨'));
        }
        return `
                            <button class="doors-3d-drawer" data-spot="${spot.id}" style="pointer-events:auto;position:absolute;left:${spot.x}%;top:${spot.y}%;transform:translate(-50%,-50%) translateZ(25px) ${wallRot};width:118px;height:68px;background:${bg};border:2px solid ${border};border-radius:6px;color:#f5ebd6;cursor:pointer;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;box-shadow:0 10px 22px rgba(0,0,0,0.85);transition:transform 0.15s,box-shadow 0.25s;">
                                <span style="font-size:1.25rem;">${icon}</span>
                                <span style="font-size:0.68rem;color:#d6b88d;">${spot.opened ? 'OPENED' : spot.label}</span>
                            </button>
                        `;
    }).join('')}
                </div>
            </div>
        `;

    document.getElementById('doors-pan-left').onclick = () => window.doorsPan3DRoom(22);
    document.getElementById('doors-pan-center').onclick = () => {
        st.roomYaw = 0;
        window.doorsPan3DRoom(0);
    };
    document.getElementById('doors-pan-right').onclick = () => window.doorsPan3DRoom(-22);

    document.getElementById('doors-3d-locked-door').onclick = () => {
        if (!st.hasKey) {
            window.doorsSetBanner('🔒 It is locked! Search the 3D drawers on the left and right walls for Key ' + targetStr + '.', '#f87171');
            return;
        }
        st.door = st.keyTargetDoor;
        st.hazard = null;
        st.hasKey = false;
        window.doorsSetBanner('🗝️ Unlocked Door ' + targetStr + '!', '#86efac');
        window.doorsOnDoorEntered();
    };

    stage.querySelectorAll('.doors-3d-drawer').forEach(btn => {
        btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-spot'), 10);
            const spot = st.roomSpots[idx];
            if (!spot || spot.opened) return;
            spot.opened = true;

            if (spot.loot === 'key') {
                st.hasKey = true;
                window.doorsSetBanner('🗝️ You found the Room Key! Pan back to the center and unlock Door ' + targetStr + '!', '#fde047');
            } else if (spot.loot === 'coins') {
                const bal = window.doorsAwardCoins(5);
                window.doorsSetBanner('🪙 Found +5 AFCS Coins inside the drawer! (Balance: ' + bal + ' 🪙)', '#fde68a');
            } else if (spot.loot === 'timothy') {
                window.doorsDamage(5, '🕷️ Timothy jumped out of the drawer!', 'timothy');
            } else {
                window.doorsSetBanner('Nothing inside that drawer... Keep searching!', '#a89070');
            }
            window.doorsRender3DKeyRoom();
        };
    });
};
}
