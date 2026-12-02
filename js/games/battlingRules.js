function startCompareBattleData() {
    function getFighterProfile(card) {
        const rawName = card.querySelector('.overlay-text').textContent.trim();
        const shortName = (rawName.split(',').at(0) || rawName).trim();
        const role = (card.dataset.displayRole || card.dataset.role || 'Student').toLowerCase();
        const team = (card.dataset.team || '').toLowerCase();
        const character = card.dataset.character || '';
        const isOfficer = card.dataset.filter === 'officer';

        let maxHp = 110;
        let atk = 20;
        let def = 10;
        let ultName = 'Cornerstone Strike';
        let ultDesc = 'Deals heavy faith-boosted damage (34 DMG)';
        let ultPower = 34;

        if (card.classList.contains('quirk-cyn-solver') || card.classList.contains('is-uzi-drone-card')) {
            maxHp = 135;
            atk = 26;
            def = 12;
            ultName = '⬡ [NULL] Singularity';
            ultDesc = 'Rips reality apart for massive damage (46 DMG)';
            ultPower = 46;
        } else if (card.classList.contains('is-lebron-card') || card.classList.contains('is-kawhi-card') || card.classList.contains('is-curry-card') || card.classList.contains('is-jordan-card')) {
            maxHp = 140;
            atk = 25;
            def = 14;
            ultName = '🏀 Championship Buzzer-Beater';
            ultDesc = 'Unstoppable clutch slam (44 DMG)';
            ultPower = 44;
        } else if (card.classList.contains('is-euler-card') || card.classList.contains('is-newton-card') || card.classList.contains('is-einstein-card') || card.classList.contains('is-galileo-card')) {
            maxHp = 125;
            atk = 27;
            def = 11;
            ultName = '∑ Theorem Overdrive';
            ultDesc = 'Calculates a critical weak point (45 DMG)';
            ultPower = 45;
        } else if (role.includes('teacher')) {
            maxHp = 150;
            atk = 24;
            def = 16;
            ultName = '🍎 Adviser’s Command';
            ultDesc = 'Restores 20 HP and strikes for 36 DMG';
            ultPower = 36;
        } else if (isOfficer || role.includes('president') || role.includes('director')) {
            maxHp = 130;
            atk = 23;
            def = 14;
            ultName = '👑 Executive Order';
            ultDesc = 'High-authority strike (40 DMG)';
            ultPower = 40;
        } else if (role.includes('tech') || team.includes('tech') || role.includes('shadow') || team.includes('shadow')) {
            maxHp = 115;
            atk = 25;
            def = 10;
            ultName = '⚡ System Overclock';
            ultDesc = 'High-voltage stage surge (42 DMG)';
            ultPower = 42;
        } else if (character) {
            maxHp = 120;
            atk = 24;
            def = 11;
            ultName = '🎭 Spotlight Finale';
            ultDesc = 'Dramatic center-stage finisher (39 DMG)';
            ultPower = 39;
        }

        return {
            name: rawName,
            shortName,
            maxHp,
            hp: maxHp,
            atk,
            def,
            ultName,
            ultDesc,
            ultPower,
            ultUsed: false,
            shielded: false
        };
    }

    window.AFCS_BATTLE_ENGINE = {
        getFighterProfile
    };
}
function startCompareBattleUI() {
    function mountBattleArena(container, cardA, cardB) {
        const engine = window.AFCS_BATTLE_ENGINE;
        if (!engine) return;

        const p1 = engine.getFighterProfile(cardA);
        const p2 = engine.getFighterProfile(cardB);
        let turn = 1;
        let battleOver = false;

        function getAvatarHTML(card) {
            const imgSrc = card.querySelector('img').src;
            const monoEl = card.querySelector('.monogram-avatar');
            return monoEl
            ? `<div class="battle-avatar monogram-avatar">${monoEl.textContent}</div>`
            : `<img class="battle-avatar" src="${imgSrc}" alt="">`;
        }

        container.innerHTML = `
            <div class="battle-arena-wrap">
                <div class="battle-fighters-row">
                    <div class="battle-fighter-card" id="bFighter1">
                        ${getAvatarHTML(cardA)}
                        <div class="battle-fname">${p1.shortName}</div>
                        <div class="battle-hp-bar"><div class="battle-hp-fill" id="bHpFill1" style="width:100%"></div></div>
                        <div class="battle-hp-text" id="bHpText1">${p1.hp} / ${p1.maxHp} HP</div>
                    </div>

                    <div class="battle-mid-vs">
                        <span class="battle-turn-tag" id="bTurnTag">P1 TURN</span>
                        <span class="battle-vs-text">⚔️</span>
                    </div>

                    <div class="battle-fighter-card" id="bFighter2">
                        ${getAvatarHTML(cardB)}
                        <div class="battle-fname">${p2.shortName}</div>
                        <div class="battle-hp-bar"><div class="battle-hp-fill" id="bHpFill2" style="width:100%"></div></div>
                        <div class="battle-hp-text" id="bHpText2">${p2.hp} / ${p2.maxHp} HP</div>
                    </div>
                </div>

                <div class="battle-log-box" id="bLogBox">⚔️ ${p1.shortName} vs ${p2.shortName}! Choose ${p1.shortName}'s move!</div>

                <div class="battle-controls" id="bControls">
                    <button type="button" class="battle-move-btn" data-move="strike">👊 Basic Strike</button>
                    <button type="button" class="battle-move-btn" data-move="guard">🛡️ Guard & Heal (+14 HP)</button>
                    <button type="button" class="battle-move-btn is-ult" id="bUltBtn" data-move="ult">✨ ${p1.ultName}</button>
                </div>
            </div>
        `;

        const fill1 = container.querySelector('#bHpFill1');
        const fill2 = container.querySelector('#bHpFill2');
        const text1 = container.querySelector('#bHpText1');
        const text2 = container.querySelector('#bHpText2');
        const cardEl1 = container.querySelector('#bFighter1');
        const cardEl2 = container.querySelector('#bFighter2');
        const turnTag = container.querySelector('#bTurnTag');
        const logBox = container.querySelector('#bLogBox');
        const controls = container.querySelector('#bControls');
        const ultBtn = container.querySelector('#bUltBtn');

        function syncBattleUI() {
            const pct1 = Math.max(0, (p1.hp / p1.maxHp) * 100);
            const pct2 = Math.max(0, (p2.hp / p2.maxHp) * 100);
            fill1.style.width = `${pct1}%`;
            fill2.style.width = `${pct2}%`;
            fill1.classList.toggle('is-low', pct1 <= 30);
            fill2.classList.toggle('is-low', pct2 <= 30);
            text1.textContent = `${Math.max(0, p1.hp)} / ${p1.maxHp} HP`;
            text2.textContent = `${Math.max(0, p2.hp)} / ${p2.maxHp} HP`;

            if (!battleOver) {
                const active = turn === 1 ? p1 : p2;
                turnTag.textContent = turn === 1 ? 'P1 TURN' : 'P2 TURN';
                ultBtn.textContent = active.ultUsed ? '✨ Ultimate Used' : `✨ ${active.ultName}`;
                ultBtn.disabled = active.ultUsed;
            }
        }

        function finishMatch(winner, loser) {
            battleOver = true;
            turnTag.textContent = 'K.O.!';
            const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
            localStorage.setItem('afcs_coins', String(prevCoins + 40));

            logBox.innerHTML = `🏆 <strong>${winner.shortName}</strong> defeated ${loser.shortName}! (+40 🪙 AFCS Coins)`;
            controls.innerHTML = `<button type="button" class="battle-move-btn is-ult" id="bRematchBtn">↻ Rematch</button>`;

            const rect = container.getBoundingClientRect();
            spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#38bdf8', '#f472b6', '#ffffff'], 42);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
                setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 75);
            });

            controls.querySelector('#bRematchBtn').addEventListener('click', () => {
                mountBattleArena(container, cardA, cardB);
            });
        }

        controls.querySelectorAll('.battle-move-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (battleOver) return;
                const move = btn.dataset.move;
                const attacker = turn === 1 ? p1 : p2;
                const defender = turn === 1 ? p2 : p1;
                const defenderCard = turn === 1 ? cardEl2 : cardEl1;

                if (move === 'strike') {
                    const variance = Math.floor(Math.random() * 7) - 2;
                    let dmg = Math.max(8, attacker.atk + variance - Math.floor(defender.def * 0.4));
                    if (defender.shielded) {
                        dmg = Math.max(4, Math.floor(dmg * 0.5));
                        defender.shielded = false;
                    }
                    defender.hp = Math.max(0, defender.hp - dmg);
                    logBox.textContent = `👊 ${attacker.shortName} landed a Basic Strike on ${defender.shortName} for ${dmg} DMG!`;
                    defenderCard.classList.remove('is-hit');
                    void defenderCard.offsetWidth;
                    defenderCard.classList.add('is-hit');
                    playBeep(440, 0.08, 'square', 0.045);
                } else if (move === 'guard') {
                    const heal = 14;
                    attacker.hp = Math.min(attacker.maxHp, attacker.hp + heal);
                    attacker.shielded = true;
                    logBox.textContent = `🛡️ ${attacker.shortName} raised a Guard (+${heal} HP & 50% next damage reduction)!`;
                    playBeep(659.25, 0.1, 'sine', 0.04);
                } else if (move === 'ult' && !attacker.ultUsed) {
                    attacker.ultUsed = true;
                    let dmg = attacker.ultPower;
                    if (defender.shielded) {
                        dmg = Math.floor(dmg * 0.65);
                        defender.shielded = false;
                    }
                    if (attacker.ultName.includes('Adviser')) {
                        attacker.hp = Math.min(attacker.maxHp, attacker.hp + 20);
                    }
                    defender.hp = Math.max(0, defender.hp - dmg);
                    logBox.textContent = `✨ ${attacker.shortName} unleashed ${attacker.ultName} for ${dmg} MASSIVE DMG!`;
                    defenderCard.classList.remove('is-hit');
                    void defenderCard.offsetWidth;
                    defenderCard.classList.add('is-hit');

                    const rect = defenderCard.getBoundingClientRect();
                    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#ef4444', '#ffffff'], 28);
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    [587.33, 880, 1174.66].forEach((f, idx) => {
                        setTimeout(() => playBeep(f, 0.12, 'sawtooth', 0.05), idx * 55);
                    });
                }

                if (defender.hp <= 0) {
                    syncBattleUI();
                    finishMatch(attacker, defender);
                    return;
                }

                turn = turn === 1 ? 2 : 1;
                syncBattleUI();
            });
        });

        syncBattleUI();
    }

    window.initCompareBattleArena = mountBattleArena;
}
function startOnlineBattleNet() {
    let peer = null;
    let conn = null;
    let isHost = false;
    let roomCode = '';
    let handlers = {
        onStatus: () => {},
        onMatchStart: () => {},
        onRemoteMove: () => {},
        onRematch: () => {}
    };

    function ensurePeerLibrary(callback) {
        if (typeof window.Peer !== 'undefined') {
            callback();
            return;
        }
        const existing = document.getElementById('afcsPeerJsScript');
        if (existing) {
            existing.addEventListener('load', callback, { once: true });
            return;
        }
        const s = document.createElement('script');
        s.id = 'afcsPeerJsScript';
        s.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
        s.onload = () => callback();
        s.onerror = () => handlers.onStatus('Failed to load PeerJS. Check internet connection.');
        document.head.appendChild(s);
    }

    function cleanup() {
        if (conn) {
            try { conn.close(); } catch (_) {}
            conn = null;
        }
        if (peer) {
            try { peer.destroy(); } catch (_) {}
            peer = null;
        }
    }

    function bindConnection(connection, localFighter, hostFlag) {
        conn = connection;
        isHost = hostFlag;

        conn.on('open', () => {
            handlers.onStatus('Connected! Syncing fighters...');
            conn.send({ type: 'HELLO', fighter: localFighter });
        });

        conn.on('data', (msg) => {
            if (!msg || typeof msg !== 'object') return;
            if (msg.type === 'HELLO') {
                handlers.onMatchStart(localFighter, msg.fighter, isHost);
            } else if (msg.type === 'MOVE') {
                if (window.AFCS_ONLINE_NET_HOOK && typeof window.AFCS_ONLINE_NET_HOOK.onRemoteMove === 'function') {
                    window.AFCS_ONLINE_NET_HOOK.onRemoteMove(msg.move, msg.roll);
                }
            } else if (msg.type === 'REMATCH') {
                if (window.AFCS_ONLINE_NET_HOOK && typeof window.AFCS_ONLINE_NET_HOOK.onRematch === 'function') {
                    window.AFCS_ONLINE_NET_HOOK.onRematch();
                }
            }
        });

        conn.on('close', () => {
            handlers.onStatus('Opponent disconnected.');
        });

        conn.on('error', () => {
            handlers.onStatus('Connection error. Try again.');
        });
    }

    function hostRoom(localFighter, customHandlers) {
        cleanup();
        handlers = { ...handlers, ...customHandlers };
        handlers.onStatus('Loading PeerJS & creating room...');

        ensurePeerLibrary(() => {
            const pin = String(1000 + Math.floor(Math.random() * 9000));
            roomCode = `AFCS-${pin}`;
            const fullId = `btm-psalms-2026-${pin}`;

            peer = new window.Peer(fullId);

            peer.on('open', () => {
                handlers.onStatus(`Room Ready! Share code: ${roomCode}`, roomCode);
            });

            peer.on('connection', (incoming) => {
                bindConnection(incoming, localFighter, true);
            });

            peer.on('error', () => {
                handlers.onStatus('Room creation failed. Retry.');
            });
        });
    }

    function joinRoom(rawCode, localFighter, customHandlers) {
        cleanup();
        handlers = { ...handlers, ...customHandlers };

        const digits = String(rawCode || '').replace(/\D/g, '').slice(-4);
        if (digits.length !== 4) {
            handlers.onStatus('Enter a valid 4-digit code (e.g. AFCS-1234).');
            return;
        }

        handlers.onStatus(`Connecting to AFCS-${digits}...`);

        ensurePeerLibrary(() => {
            const targetId = `btm-psalms-2026-${digits}`;
            peer = new window.Peer();

            peer.on('open', () => {
                const outgoing = peer.connect(targetId, { reliable: true });
                bindConnection(outgoing, localFighter, false);
            });

            peer.on('error', () => {
                handlers.onStatus('Room not found. Check the code!');
            });
        });
    }

    function sendMove(move, roll) {
        if (conn && conn.open) {
            conn.send({ type: 'MOVE', move, roll });
        }
    }

    function sendRematch() {
        if (conn && conn.open) {
            conn.send({ type: 'REMATCH' });
        }
    }

    window.AFCS_ONLINE_NET = {
        hostRoom,
        joinRoom,
        sendMove,
        sendRematch,
        cleanup
    };
}
function startOnlineBattleUI() {
    function serializeCardFighter(card) {
        const engine = window.AFCS_BATTLE_ENGINE;
        const base = engine ? engine.getFighterProfile(card) : {
            name: card.querySelector('.overlay-text').textContent.trim(),
            shortName: card.querySelector('.overlay-text').textContent.trim(),
            maxHp: 110,
            hp: 110,
            atk: 20,
            def: 10,
            ultName: 'Cornerstone Strike',
            ultPower: 34,
            ultUsed: false,
            shielded: false
        };
        const imgEl = card.querySelector('img');
        const imgSrc = imgEl ? imgEl.getAttribute('src') : 'mainpics/AFCS.jpg';
        return { ...base, imgSrc };
    }

    function openOnlineLobby(container, myCard) {
        const net = window.AFCS_ONLINE_NET;
        if (!net) return;

        const myFighter = serializeCardFighter(myCard);

        container.innerHTML = `
            <div class="online-lobby-wrap">
                <div class="online-lobby-header">🌐 ONLINE 1v1 MULTIPLAYER</div>
                <div class="online-selected-fighter">
                    <img src="${myFighter.imgSrc}" alt="${myFighter.shortName}" onerror="this.src='mainpics/AFCS.jpg'">
                    <div>
                        <div class="online-f-label">YOUR CHOSEN FIGHTER</div>
                        <div class="online-f-name">${myFighter.name}</div>
                        <div class="online-f-ult">✨ ${myFighter.ultName} (${myFighter.ultPower} DMG)</div>
                    </div>
                </div>

                <div class="online-lobby-cols">
                    <div class="online-box">
                        <h4>Host a Match</h4>
                        <button type="button" class="battle-move-btn is-ult" id="onlineHostBtn">📡 Create Room Code</button>
                        <div class="online-code-display" id="onlineCodeBox">----</div>
                    </div>

                    <div class="online-box">
                        <h4>Join a Match</h4>
                        <input type="text" class="online-code-input" id="onlineJoinInput" placeholder="AFCS-1234" maxlength="9">
                        <button type="button" class="battle-move-btn" id="onlineJoinBtn">⚡ Join Room</button>
                    </div>
                </div>

                <div class="online-status-bar" id="onlineStatusBar">Pick Host or enter your friend's Room Code!</div>
            </div>
        `;

        const hostBtn = container.querySelector('#onlineHostBtn');
        const codeBox = container.querySelector('#onlineCodeBox');
        const joinInput = container.querySelector('#onlineJoinInput');
        const joinBtn = container.querySelector('#onlineJoinBtn');
        const statusBar = container.querySelector('#onlineStatusBar');

        const callbacks = {
            onStatus: (text, code) => {
                statusBar.textContent = text;
                if (code) {
                    codeBox.textContent = code;
                    codeBox.classList.add('is-ready');
                }
            },
            onMatchStart: (localF, remoteF, amHost) => {
                launchOnlineArena(container, localF, remoteF, amHost);
            }
        };

        hostBtn.addEventListener('click', () => {
            hostBtn.disabled = true;
            net.hostRoom(myFighter, callbacks);
            playBeep(659.25, 0.08, 'triangle', 0.045);
        });

        joinBtn.addEventListener('click', () => {
            net.joinRoom(joinInput.value, myFighter, callbacks);
            playBeep(587.33, 0.08, 'triangle', 0.045);
        });
    }

    function launchOnlineArena(container, localInit, remoteInit, amHost) {
        const net = window.AFCS_ONLINE_NET;
        const me = { ...localInit, hp: localInit.maxHp, ultUsed: false, shielded: false };
        const opp = { ...remoteInit, hp: remoteInit.maxHp, ultUsed: false, shielded: false };
        let myTurn = amHost;
        let battleOver = false;

        container.innerHTML = `
            <div class="battle-arena-wrap">
                <div class="battle-fighters-row">
                    <div class="battle-fighter-card" id="onMeCard">
                        <img class="battle-avatar" src="${me.imgSrc}" alt="" onerror="this.src='mainpics/AFCS.jpg'">
                        <div class="battle-fname">${me.shortName} (YOU)</div>
                        <div class="battle-hp-bar"><div class="battle-hp-fill" id="onMeFill" style="width:100%"></div></div>
                        <div class="battle-hp-text" id="onMeText">${me.hp} / ${me.maxHp} HP</div>
                    </div>

                    <div class="battle-mid-vs">
                        <span class="battle-turn-tag" id="onTurnTag">${myTurn ? 'YOUR TURN' : 'OPPONENT TURN'}</span>
                        <span class="battle-vs-text">🌐</span>
                    </div>

                    <div class="battle-fighter-card" id="onOppCard">
                        <img class="battle-avatar" src="${opp.imgSrc}" alt="" onerror="this.src='mainpics/AFCS.jpg'">
                        <div class="battle-fname">${opp.shortName} (RIVAL)</div>
                        <div class="battle-hp-bar"><div class="battle-hp-fill" id="onOppFill" style="width:100%"></div></div>
                        <div class="battle-hp-text" id="onOppText">${opp.hp} / ${opp.maxHp} HP</div>
                    </div>
                </div>

                <div class="battle-log-box" id="onLogBox">${myTurn ? '⚡ Your move first!' : `⏳ Waiting for ${opp.shortName}...`}</div>

                <div class="battle-controls" id="onControls">
                    <button type="button" class="battle-move-btn" data-move="strike">👊 Basic Strike</button>
                    <button type="button" class="battle-move-btn" data-move="guard">🛡️ Guard & Heal (+14 HP)</button>
                    <button type="button" class="battle-move-btn is-ult" id="onUltBtn" data-move="ult">✨ ${me.ultName}</button>
                </div>
            </div>
        `;

        const meFill = container.querySelector('#onMeFill');
        const oppFill = container.querySelector('#onOppFill');
        const meText = container.querySelector('#onMeText');
        const oppText = container.querySelector('#onOppText');
        const meCardEl = container.querySelector('#onMeCard');
        const oppCardEl = container.querySelector('#onOppCard');
        const turnTag = container.querySelector('#onTurnTag');
        const logBox = container.querySelector('#onLogBox');
        const controls = container.querySelector('#onControls');
        const ultBtn = container.querySelector('#onUltBtn');

        function syncArena() {
            const pMe = Math.max(0, (me.hp / me.maxHp) * 100);
            const pOpp = Math.max(0, (opp.hp / opp.maxHp) * 100);
            meFill.style.width = `${pMe}%`;
            oppFill.style.width = `${pOpp}%`;
            meFill.classList.toggle('is-low', pMe <= 30);
            oppFill.classList.toggle('is-low', pOpp <= 30);
            meText.textContent = `${Math.max(0, me.hp)} / ${me.maxHp} HP`;
            oppText.textContent = `${Math.max(0, opp.hp)} / ${opp.maxHp} HP`;

            if (!battleOver) {
                turnTag.textContent = myTurn ? 'YOUR TURN' : 'RIVAL TURN';
                controls.querySelectorAll('.battle-move-btn').forEach(b => {
                    if (b.id === 'onUltBtn') b.disabled = !myTurn || me.ultUsed;
                    else b.disabled = !myTurn;
                });
                ultBtn.textContent = me.ultUsed ? '✨ Ultimate Used' : `✨ ${me.ultName}`;
            }
        }

        function endOnlineMatch(iWon) {
            battleOver = true;
            turnTag.textContent = iWon ? 'VICTORY!' : 'DEFEAT';

            if (iWon) {
                const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
                localStorage.setItem('afcs_coins', String(prevCoins + 75));
                logBox.innerHTML = `🏆 <strong>${me.shortName}</strong> won the Online Match! (+75 🪙 AFCS Coins)`;
                const rect = container.getBoundingClientRect();
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#38bdf8', '#ffffff'], 46);
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
                    setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 75);
                });
            } else {
                logBox.innerHTML = `💀 <strong>${opp.shortName}</strong> won the Online Match!`;
                playBeep(190, 0.25, 'sawtooth', 0.05);
            }

            controls.innerHTML = `<button type="button" class="battle-move-btn is-ult" id="onRematchBtn">↻ Online Rematch</button>`;
            controls.querySelector('#onRematchBtn').addEventListener('click', () => {
                net.sendRematch();
                launchOnlineArena(container, localInit, remoteInit, amHost);
            });
        }

        function applyTurn(isLocalAction, move, roll) {
            if (battleOver) return;
            const attacker = isLocalAction ? me : opp;
            const defender = isLocalAction ? opp : me;
            const defenderCard = isLocalAction ? oppCardEl : meCardEl;

            if (move === 'strike') {
                let dmg = Math.max(8, attacker.atk + roll - Math.floor(defender.def * 0.4));
                if (defender.shielded) {
                    dmg = Math.max(4, Math.floor(dmg * 0.5));
                    defender.shielded = false;
                }
                defender.hp = Math.max(0, defender.hp - dmg);
                logBox.textContent = `👊 ${attacker.shortName} struck ${defender.shortName} for ${dmg} DMG!`;
                defenderCard.classList.remove('is-hit');
                void defenderCard.offsetWidth;
                defenderCard.classList.add('is-hit');
                playBeep(440, 0.08, 'square', 0.045);
            } else if (move === 'guard') {
                attacker.hp = Math.min(attacker.maxHp, attacker.hp + 14);
                attacker.shielded = true;
                logBox.textContent = `🛡️ ${attacker.shortName} guarded (+14 HP & 50% next damage reduction)!`;
                playBeep(659.25, 0.1, 'sine', 0.04);
            } else if (move === 'ult' && !attacker.ultUsed) {
                attacker.ultUsed = true;
                let dmg = attacker.ultPower;
                if (defender.shielded) {
                    dmg = Math.floor(dmg * 0.65);
                    defender.shielded = false;
                }
                if (attacker.ultName.includes('Adviser')) {
                    attacker.hp = Math.min(attacker.maxHp, attacker.hp + 20);
                }
                defender.hp = Math.max(0, defender.hp - dmg);
                logBox.textContent = `✨ ${attacker.shortName} unleashed ${attacker.ultName} for ${dmg} DMG!`;
                defenderCard.classList.remove('is-hit');
                void defenderCard.offsetWidth;
                defenderCard.classList.add('is-hit');
                const rect = defenderCard.getBoundingClientRect();
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#ef4444', '#ffffff'], 28);
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                [587.33, 880, 1174.66].forEach((f, idx) => {
                    setTimeout(() => playBeep(f, 0.12, 'sawtooth', 0.05), idx * 55);
                });
            }
            if (defender.hp <= 0) {
                syncArena();
                endOnlineMatch(isLocalAction);
                return;
            }
            myTurn = !isLocalAction;
            syncArena();
        }
        net.hostRoom && (window.AFCS_ONLINE_NET_HOOK = {
            onRemoteMove: (move, roll) => applyTurn(false, move, roll),
            onRematch: () => launchOnlineArena(container, localInit, remoteInit, amHost)
        });
        controls.querySelectorAll('.battle-move-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!myTurn || battleOver) return;
                const move = btn.dataset.move;
                const roll = Math.floor(Math.random() * 7) - 2;
                net.sendMove(move, roll);
                applyTurn(true, move, roll);
            });
        });
        syncArena();
    }
    window.openOnlineBattleLobby = openOnlineLobby;
}
