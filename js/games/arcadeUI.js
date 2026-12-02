function startArcadeHubData() {
    window.ARCADE_STORAGE_KEY = 'afcs_unlocked_games';

    window.ARCADE_REGISTRY = Array.of(
        {
            id: 'cards',
            title: 'Holographic Card Binder',
            icon: '🃏',
            reward: '400 🪙 / Pack',
            hint: 'Search what you collect in a TCG...',
            triggers: Array.of('cards', 'binder', 'tcg'),
            launch: () => {
                if (typeof window.openTradingCardBinder === 'function') window.openTradingCardBinder();
            }
        },
        {
            id: 'whack',
            title: 'Solver Core Defense',
            icon: '⬡',
            reward: '+25–150 🪙',
            hint: 'Type the Solver error symbol [null]...',
            triggers: Array.of('[null]', 'whack a cyn', 'cyn'),
            launch: () => {
                if (typeof window.openWhackACynGame === 'function') window.openWhackACynGame();
            }
        },
        {
            id: 'pjsk',
            title: '3D PJSK Live Stage',
            icon: '🎵',
            reward: '+15–110 🪙',
            hint: 'Say the signature Wonderhoi catchphrase...',
            triggers: Array.of('pjsk', 'sekai', 'wonderhoi'),
            launch: () => {
                if (typeof window.openPjskLiveGame === 'function') window.openPjskLiveGame();
            }
        },
        {
            id: 'fission',
            title: 'Fission Man1a! OS',
            icon: '☢️',
            reward: '+120 🪙',
            hint: 'Search the 50,000-line nuclear reactor simulator...',
            triggers: Array.of('fission', 'fission mania'),
            launch: () => {
                if (typeof window.openFissionMania === 'function') window.openFissionMania();
                else if (typeof window.openFissionManiaGame === 'function') window.openFissionManiaGame();
            }
        },
        {
            id: 'chess',
            title: 'Chess.com Bot Gauntlet',
            icon: '♟️',
            reward: '+10–1000 🪙',
            hint: 'Challenge Martin, Magnus, or the dreaded Fish...',
            triggers: Array.of('chess', 'chess.com', 'stockfish', '2823'),
            launch: () => {
                if (typeof window.openChessComBots === 'function') window.openChessComBots();
            }
        },
        {
            id: 'doors',
            title: 'DOORS: The Hotel (0000–0100)',
            icon: '🚪',
            reward: '+250 🪙',
            hint: 'Enter the hotel where Guiding Light watches...',
            triggers: Array.of('doors', 'rush', 'ambush', 'figure', 'seek', 'eyes', 'guiding light', 'door 100', 'hotel'),
            launch: () => {
                if (typeof window.launchDoorsGame === 'function') window.launchDoorsGame();
            }
        },
        {
            id: 'elevator',
            title: 'Burj Khalifa Expedition (163F)',
            icon: '🏙️',
            reward: '+300 🪙',
            hint: 'Search the Dubai skyscraper in lockdown...',
            triggers: Array.of('burj', 'burj khalifa', 'elevator', '163', 'lockdown', 'dubai'),
            launch: () => {
                if (typeof window.launchBurjElevator === 'function') window.launchBurjElevator();
            }
        },
        {
            id: 'gd',
            title: 'Geometry Dash: Deadlocked',
            icon: '⚡',
            reward: '+500 🪙',
            hint: 'Search RobTop’s iconic 3x wave demon level...',
            triggers: Array.of('gd', 'geometry dash', 'deadlocked', 'wave', 'dash', 'robtop'),
            launch: () => {
                if (typeof window.launchGdDeadlocked === 'function') window.launchGdDeadlocked();
            }
        },
        {
            id: 'buckshot',
            title: 'Buckshot Roulette: Solver',
            icon: '🎲',
            reward: '+250 🪙',
            hint: 'Challenge the Dealer to live & blank shells...',
            triggers: Array.of('buckshot', 'roulette', 'dealer', 'shotgun', 'solver roulette'),
            launch: () => {
                if (typeof window.launchBuckshotSolver === 'function') window.launchBuckshotSolver();
            }
        }
    );

    window.arcadeGetUnlocked = function () {
        try {
            const raw = JSON.parse(localStorage.getItem(window.ARCADE_STORAGE_KEY) || '[]');
            return Array.isArray(raw) ? raw : Array.of();
        } catch (e) {
            return Array.of();
        }
    };

    window.arcadeUnlockGame = function (gameId) {
        const unlocked = window.arcadeGetUnlocked();
        if (!unlocked.includes(gameId)) {
            unlocked.push(gameId);
            localStorage.setItem(window.ARCADE_STORAGE_KEY, JSON.stringify(unlocked));
            if (typeof window.arcadeUpdateBadge === 'function') window.arcadeUpdateBadge();
        }
    };

    window.arcadeRegisterGame = function (entry) {
        if (!entry || !entry.id) return;
        const idx = window.ARCADE_REGISTRY.findIndex(g => g.id === entry.id);
        if (idx >= 0) window.ARCADE_REGISTRY[idx] = entry;
        else window.ARCADE_REGISTRY.push(entry);
        if (typeof window.arcadeUpdateBadge === 'function') window.arcadeUpdateBadge();
    };
}
function startArcadeHubUI() {
    window.openArcadeHub = function () {
        const old = document.getElementById('afcs-arcade-modal');
        if (old) old.remove();

        const unlocked = window.arcadeGetUnlocked();
        const totalCount = window.ARCADE_REGISTRY.length;
        const foundCount = window.ARCADE_REGISTRY.filter(g => unlocked.includes(g.id)).length;
        const coins = parseInt(localStorage.getItem('afcs_coins') || '150', 10);

        const modal = document.createElement('div');
        modal.id = 'afcs-arcade-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(2,6,23,0.92);backdrop-filter:blur(8px);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:18px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:860px;max-height:88vh;background:#0f172a;border:2px solid #334155;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.85);">
                <div style="padding:16px 20px;background:#090d16;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <span style="font-size:1.3rem;font-weight:900;color:#38bdf8;letter-spacing:1px;">🕹️ AFCS ARCADE CODEX</span>
                        <span style="background:#1e293b;border:1px solid #38bdf8;color:#7dd3fc;padding:4px 10px;border-radius:999px;font-size:0.8rem;font-weight:bold;">
                            ${foundCount} / ${totalCount} UNLOCKED
                        </span>
                    </div>
                    <div style="display:flex;align-items:center;gap:12px;">
                        <span style="background:#172554;border:1px solid #eab308;color:#fde047;padding:4px 12px;border-radius:8px;font-size:0.85rem;font-weight:bold;">
                            Balance: ${coins} 🪙
                        </span>
                        <button id="arcade-close-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;">✕ CLOSE</button>
                    </div>
                </div>

                <div style="padding:18px 20px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;">
                    ${window.ARCADE_REGISTRY.map(game => {
        const isUnlocked = unlocked.includes(game.id);
        if (!isUnlocked) {
            return `
                                <div style="background:#090d16;border:1px dashed #334155;border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;opacity:0.78;">
                                    <div>
                                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                            <span style="font-size:1.6rem;filter:grayscale(1) brightness(0.4);">🔒</span>
                                            <span style="font-size:0.72rem;background:#1e293b;color:#64748b;padding:3px 8px;border-radius:6px;font-weight:bold;">LOCKED</span>
                                        </div>
                                        <div style="font-weight:800;font-size:1rem;color:#64748b;margin-bottom:6px;">??? UNDISCOVERED</div>
                                        <p style="font-size:0.8rem;color:#94a3b8;line-height:1.4;margin:0;">
                                            💡 <i>${game.hint}</i>
                                        </p>
                                    </div>
                                    <div style="margin-top:12px;font-size:0.74rem;color:#475569;border-top:1px solid #1e293b;padding-top:8px;">
                                        Find via search bar to unlock
                                    </div>
                                </div>
                            `;
        }
        return `
                            <div style="background:linear-gradient(180deg,#1e293b 0%,#0f172a 100%);border:1px solid #38bdf8;border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 8px 20px rgba(2,132,199,0.18);">
                                <div>
                                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                        <span style="font-size:1.8rem;">${game.icon}</span>
                                        <span style="font-size:0.75rem;background:#083344;border:1px solid #06b6d4;color:#67e8f9;padding:3px 8px;border-radius:6px;font-weight:bold;">${game.reward}</span>
                                    </div>
                                    <div style="font-weight:800;font-size:1.02rem;color:#f8fafc;margin-bottom:4px;">${game.title}</div>
                                    <div style="font-size:0.75rem;color:#94a3b8;">Code: <code style="color:#fde047;">${game.triggers.at(0)}</code></div>
                                </div>
                                <button class="arcade-play-btn" data-id="${game.id}" style="margin-top:14px;width:100%;background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:9px 12px;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.88rem;">
                                    ▶ LAUNCH GAME
                                </button>
                            </div>
                        `;
    }).join('')}
                </div>

                <div style="padding:10px 20px;background:#090d16;border-top:1px solid #1e293b;font-size:0.78rem;color:#94a3b8;display:flex;justify-content:space-between;">
                    <span>Discover hidden mini-games via the search bar to permanently add them to your Arcade Codex.</span>
                    <span>Shortcut: type <b style="color:#38bdf8;">arcade</b></span>
                </div>
            </div>
        `;

    document.body.appendChild(modal);

    const closeModal = () => {
        modal.remove();
        window.removeEventListener('keydown', escHandler);
    };
    const escHandler = e => {
        if (e.code === 'Escape') closeModal();
    };

    document.getElementById('arcade-close-btn').onclick = closeModal;
    modal.onclick = e => {
        if (e.target === modal) closeModal();
    };
    window.addEventListener('keydown', escHandler);

    modal.querySelectorAll('.arcade-play-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-id');
            const target = window.ARCADE_REGISTRY.find(g => g.id === id);
            closeModal();
            if (target && typeof target.launch === 'function') {
                target.launch();
            }
        };
    });
};
}
function startArcadeHubHook() {
    window.arcadeUpdateBadge = function () {
        const btn = document.getElementById('afcs-arcade-dock-btn');
        if (!btn) return;
        const unlocked = window.arcadeGetUnlocked();
        const count = window.ARCADE_REGISTRY.filter(g => unlocked.includes(g.id)).length;
        btn.innerHTML = '🕹️ Arcade <span style="background:#083344;color:#67e8f9;padding:1px 6px;border-radius:999px;font-size:0.72rem;margin-left:4px;">' + count + '/' + window.ARCADE_REGISTRY.length + '</span>';
    };

    window.arcadeGetOrCreateDock = function () {
        let dock = document.getElementById('afcs-quick-dock');
        if (dock) return dock;

        dock = document.createElement('div');
        dock.id = 'afcs-quick-dock';
        dock.style.cssText = 'position:fixed;left:24px;top:176px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;z-index:90;max-width:calc(100vw - 48px);';
        if (window.innerWidth <= 768) {
            dock.style.left = '12px';
            dock.style.top = '152px';
        }
        document.body.appendChild(dock);
        return dock;
    };

    window.arcadeMountButton = function () {
        const dock = window.arcadeGetOrCreateDock();
        if (document.getElementById('afcs-arcade-dock-btn')) {
            window.arcadeUpdateBadge();
            return;
        }

        const btn = document.createElement('button');
        btn.id = 'afcs-arcade-dock-btn';
        btn.title = 'Open AFCS Arcade Codex (Unlocked Mini-Games)';
        btn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:4px;background:rgba(15,23,42,0.92);color:#e2e8f0;border:1px solid #38bdf8;border-radius:10px;padding:7px 12px;font-size:0.84rem;font-weight:800;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:transform 0.15s,background 0.15s;';
        btn.onmouseenter = () => { btn.style.background = '#083344'; };
        btn.onmouseleave = () => { btn.style.background = 'rgba(15,23,42,0.92)'; };
        btn.onclick = window.openArcadeHub;

        dock.prepend(btn);
        window.arcadeUpdateBadge();
    };

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (!clean) return;
            if (clean === 'arcade' || clean === 'games' || clean === 'game codex') {
                window.openArcadeHub();
                return;
            }
            for (const game of window.ARCADE_REGISTRY) {
                if (game.triggers.includes(clean)) {
                    window.arcadeUnlockGame(game.id);
                }
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.arcadeMountButton);
    } else {
        window.arcadeMountButton();
    }
}
function startArcadeCompareEntry() {
    window.arcadeRegisterGame({
        id: 'compare',
        title: '1v1 Classmate RPG Battle',
        icon: '⚔️',
        reward: '+40–75 🪙',
        hint: 'Click "Compare With Another..." on any classmate card or search battle...',
        triggers: Array.of('compare', 'battle', '1v1', 'pvp', 'fight'),
        launch: () => window.openQuickComparePicker()
    });

    window.arcadeGetRoster = function () {
        if (typeof PEOPLE !== 'undefined' && Array.isArray(PEOPLE) && PEOPLE.length > 0) return PEOPLE;
        if (typeof window.PEOPLE !== 'undefined' && Array.isArray(window.PEOPLE) && window.PEOPLE.length > 0) return window.PEOPLE;
        if (typeof STATE !== 'undefined' && Array.isArray(STATE.people) && STATE.people.length > 0) return STATE.people;
        return Array.from({ length: 26 }, (_, i) => ({
            name: 'Classmate #' + (i + 1),
            role: 'Grade 7 – Psalms'
        }));
    };

    window.arcadeLaunchBattlePair = function (fighterA, fighterB, isOnline) {
        window.arcadeUnlockGame('compare');
        if (isOnline) {
            if (typeof window.startOnlineBattleUI === 'function') {
                window.startOnlineBattleUI(fighterA, fighterB);
                return;
            }
            if (typeof startOnlineBattleUI === 'function') {
                startOnlineBattleUI(fighterA, fighterB);
                return;
            }
        }
        if (typeof window.launchCompareBattle === 'function') {
            window.launchCompareBattle(fighterA, fighterB);
            return;
        }
        if (typeof window.startCompareBattleUI === 'function') {
            window.startCompareBattleUI(fighterA, fighterB);
            return;
        }
        if (typeof startCompareBattleUI === 'function') {
            startCompareBattleUI(fighterA, fighterB);
            return;
        }
        const compareBtns = Array.from(document.querySelectorAll('button, a')).filter(el =>
            (el.textContent || '').toLowerCase().includes('compare with another')
        );
        if (compareBtns.length > 0) compareBtns.at(0).click();
    };

    window.openQuickComparePicker = function () {
        const old = document.getElementById('arcade-compare-picker');
        if (old) old.remove();

        const roster = window.arcadeGetRoster();
        let idxA = 0;
        let idxB = roster.length > 1 ? 1 : 0;

        const modal = document.createElement('div');
        modal.id = 'arcade-compare-picker';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.92);backdrop-filter:blur(8px);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:18px;user-select:none;';

        const optionsHtml = roster.map((p, i) => {
            const label = typeof p === 'string' ? p : (p.name || p.fullName || ('Fighter #' + (i + 1)));
            return `<option value="${i}">${label}</option>`;
        }).join('');

        modal.innerHTML = `
            <div style="width:100%;max-width:520px;background:#0f172a;border:2px solid #38bdf8;border-radius:16px;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,0.85);">
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:12px;margin-bottom:16px;">
                    <span style="font-size:1.2rem;font-weight:900;color:#38bdf8;">⚔️ QUICK 1V1 RPG MATCHUP</span>
                    <button id="cmp-pick-close" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:5px 10px;border-radius:6px;cursor:pointer;font-weight:bold;">✕</button>
                </div>

                <p style="font-size:0.85rem;color:#94a3b8;margin-bottom:16px;">
                    Pick any two fighters directly without leaving the Arcade Hub (+40 🪙 Local / +75 🪙 Online).
                </p>

                <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-bottom:16px;">
                    <div>
                        <label style="display:block;font-size:0.75rem;color:#38bdf8;font-weight:bold;margin-bottom:4px;">PLAYER 1 (YOU)</label>
                        <select id="cmp-select-a" style="width:100%;background:#1e293b;color:#f8fafc;border:1px solid #475569;padding:9px;border-radius:8px;font-weight:bold;">
                            ${optionsHtml}
                        </select>
                    </div>
                    <div style="font-weight:900;color:#f43f5e;font-size:1.1rem;padding-top:16px;">VS</div>
                    <div>
                        <label style="display:block;font-size:0.75rem;color:#f43f5e;font-weight:bold;margin-bottom:4px;">OPPONENT</label>
                        <select id="cmp-select-b" style="width:100%;background:#1e293b;color:#f8fafc;border:1px solid #475569;padding:9px;border-radius:8px;font-weight:bold;">
                            ${optionsHtml}
                        </select>
                    </div>
                </div>

                <div style="display:flex;gap:8px;margin-bottom:14px;">
                    <button id="cmp-rand-btn" style="flex:1;background:#1e293b;color:#fde047;border:1px solid #eab308;padding:8px;border-radius:8px;cursor:pointer;font-weight:bold;font-size:0.82rem;">
                        🎲 RANDOMIZE FIGHTERS
                    </button>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                    <button id="cmp-start-local" style="background:#0284c7;color:#fff;border:1px solid #38bdf8;padding:11px;border-radius:8px;font-weight:900;cursor:pointer;">
                        🤖 LOCAL 1V1 (+40 🪙)
                    </button>
                    <button id="cmp-start-online" style="background:#7e22ce;color:#fff;border:1px solid #c084fc;padding:11px;border-radius:8px;font-weight:900;cursor:pointer;">
                        🌐 PEERJS ONLINE (+75 🪙)
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const selA = document.getElementById('cmp-select-a');
        const selB = document.getElementById('cmp-select-b');
        selA.value = String(idxA);
        selB.value = String(idxB);

        const closePicker = () => modal.remove();
        document.getElementById('cmp-pick-close').onclick = closePicker;
        modal.onclick = e => {
            if (e.target === modal) closePicker();
        };

        document.getElementById('cmp-rand-btn').onclick = () => {
            if (roster.length < 2) return;
            const a = Math.floor(Math.random() * roster.length);
            let b = Math.floor(Math.random() * roster.length);
            if (b === a) b = (a + 1) % roster.length;
            selA.value = String(a);
            selB.value = String(b);
        };

        document.getElementById('cmp-start-local').onclick = () => {
            const pA = roster.at(parseInt(selA.value, 10));
            const pB = roster.at(parseInt(selB.value, 10));
            closePicker();
            window.arcadeLaunchBattlePair(pA, pB, false);
        };

        document.getElementById('cmp-start-online').onclick = () => {
            const pA = roster.at(parseInt(selA.value, 10));
            const pB = roster.at(parseInt(selB.value, 10));
            closePicker();
            window.arcadeLaunchBattlePair(pA, pB, true);
        };
    };

    document.addEventListener('click', function (e) {
        const btn = e.target.closest('button, a');
        if (!btn) return;
        const txt = (btn.textContent || '').toLowerCase();
        if (txt.includes('compare with another')) {
            window.arcadeUnlockGame('compare');
        }
    });

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (Array.of('compare', 'battle', '1v1', 'pvp', 'fight').includes(clean)) {
                window.arcadeUnlockGame('compare');
                window.openQuickComparePicker();
            }
        });
    }
}
