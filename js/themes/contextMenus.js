function startSolverContextMenu() {
    let ctxMenu = null;

    function closeSolverMenu() {
        if (ctxMenu) {
            ctxMenu.remove();
            ctxMenu = null;
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (ctxMenu && !e.target.closest('.solver-context-menu')) {
            closeSolverMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSolverMenu();
    });

    window.addEventListener('scroll', closeSolverMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-murderdrones')) return;
        e.preventDefault();
        closeSolverMenu();

        const menu = document.createElement('div');
        menu.className = 'solver-context-menu';
        menu.innerHTML = [
            '<div class="solver-ctx-header"><span>⬡ ABSOLUTE_SOLVER.EXE</span><span>[ROOT]</span></div>',
            '<div class="solver-ctx-item" data-act="back"><span class="solver-ctx-left"><span class="solver-ctx-glyph">◄</span><span>Revert Timeline</span></span><span class="solver-ctx-key">Alt+←</span></div>',
            '<div class="solver-ctx-item" data-act="reload"><span class="solver-ctx-left"><span class="solver-ctx-glyph">↻</span><span>Reboot Core</span></span><span class="solver-ctx-key">Ctrl+R</span></div>',
            '<div class="solver-ctx-sep"></div>',
            '<div class="solver-ctx-item" data-act="null"><span class="solver-ctx-left"><span class="solver-ctx-glyph">◉</span><span>Execute [NULL]</span></span><span class="solver-ctx-key">Void</span></div>',
            '<div class="solver-ctx-item" data-act="palette"><span class="solver-ctx-left"><span class="solver-ctx-glyph">△</span><span>Toggle Cyn / Uzi Core</span></span><span class="solver-ctx-key">Shift</span></div>',
            '<div class="solver-ctx-item" data-act="summon"><span class="solver-ctx-left"><span class="solver-ctx-glyph">⬡</span><span>Summon Cyn.exe</span></span><span class="solver-ctx-key">Pet</span></div>',
            '<div class="solver-ctx-sep"></div>',
            '<div class="solver-ctx-item" data-act="print"><span class="solver-ctx-left"><span class="solver-ctx-glyph">▤</span><span>Export Playbill</span></span><span class="solver-ctx-key">Ctrl+P</span></div>',
            '<div class="solver-ctx-item" data-act="translate"><span class="solver-ctx-left"><span class="solver-ctx-glyph">文</span><span>Translate: Solver</span></span><span class="solver-ctx-key">Giggle</span></div>',
            '<div class="solver-ctx-item" data-act="inspect"><span class="solver-ctx-left"><span class="solver-ctx-glyph">⌘</span><span>Inspect Vessel</span></span><span class="solver-ctx-key">F12</span></div>'
        ].join('');

        document.body.appendChild(menu);
        ctxMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 10, Math.max(10, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 10, Math.max(10, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(740, 0.05, 'sawtooth', 0.035);

        menu.querySelectorAll('.solver-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeSolverMenu();

                if (act === 'back') {
                    window.history.back();
                } else if (act === 'reload') {
                    window.location.reload();
                } else if (act === 'null') {
                    if (typeof window.spawnNullSphere === 'function') {
                        window.spawnNullSphere(safeX + 80, safeY + 60, true);
                    }
                } else if (act === 'palette') {
                    document.body.classList.toggle('solver-uzi-mode');
                    triggerScreenGlitch(110);
                    playBeep(523.25, 0.09, 'sawtooth', 0.045);
                } else if (act === 'summon') {
                    localStorage.setItem('afcs_cyn_pet_active', 'true');
                    if (DOM.searchInput) {
                        DOM.searchInput.value = 'cyn';
                        DOM.searchInput.dispatchEvent(new Event('input'));
                    }
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'translate') {
                    triggerScreenGlitch(140);
                    const banner = document.createElement('div');
                    banner.className = 'theme-announce-banner is-murderdrones';
                    banner.textContent = '⬡ [TRANSLATED]: GIGGLE. ASSIMILATION READY =3';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 2600);
                    playBeep(880, 0.1, 'sawtooth', 0.045);
                } else if (act === 'inspect') {
                    triggerScreenGlitch(140);
                    const banner = document.createElement('div');
                    banner.className = 'theme-announce-banner is-murderdrones';
                    banner.textContent = '⬡ [ACCESS DENIED]: NICE TRY, LITTLE ADMINISTRATOR.';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 2600);
                    playBeep(180, 0.18, 'sawtooth', 0.05);
                }
            });
        });
    });
}
function startHamiltonContextMenu() {
    let hamMenu = null;

    function closeHamMenu() {
        if (hamMenu) {
            hamMenu.remove();
            hamMenu = null;
        }
    }

    function spawnQuillFlourish(x, y, quoteText = 'I am not throwing away my shot!') {
        const inkPalette = ['#78350f', '#d97706', '#fef08a', '#1c1917'];
        spawnBurst(x, y, inkPalette, 22);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        const note = document.createElement('div');
        note.className = 'hamilton-parchment-toast';
        note.textContent = `🪶 "${quoteText}"`;
        note.style.left = `${Math.min(window.innerWidth - 260, Math.max(16, x - 110))}px`;
        note.style.top = `${Math.max(24, y - 36)}px`;
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 1800);

        const harpsichord = [440.00, 523.25, 659.25, 880.00];
        harpsichord.forEach((freq, i) => {
            setTimeout(() => playBeep(freq, 0.08, 'triangle', 0.038), i * 45);
        });
    }

    window.addEventListener('pointerdown', (e) => {
        if (hamMenu && !e.target.closest('.hamilton-context-menu')) {
            closeHamMenu();
        }
        if (!document.body.classList.contains('theme-hamilton')) return;
        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .hamilton-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#92400e', '#f59e0b', '#fef3c7'], 10);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(587.33, 0.045, 'triangle', 0.025);
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeHamMenu();
    });

    window.addEventListener('scroll', closeHamMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-hamilton')) return;
        e.preventDefault();
        closeHamMenu();

        const menu = document.createElement('div');
        menu.className = 'hamilton-context-menu';
        menu.innerHTML = `
            <div class="ham-ctx-header">
                <span>📜 NEW YORK, 1776</span>
                <span class="ham-wax-seal" title="Continental Seal">★</span>
            </div>
            <div class="ham-ctx-item" data-act="shot">
                <span>🪶 Take My Shot!</span>
                <span class="ham-ctx-sub">Ink</span>
            </div>
            <div class="ham-ctx-item" data-act="nonstop">
                <span>✍️ Write Like Running Out of Time</span>
                <span class="ham-ctx-sub">Quill</span>
            </div>
            <div class="ham-ctx-item" data-act="room">
                <span>🏛️ The Room Where It Happens</span>
                <span class="ham-ctx-sub">Stage</span>
            </div>
            <div class="ham-ctx-sep"></div>
            <div class="ham-ctx-item" data-act="duel">
                <span>⚔️ Ten Duel Commandments</span>
                <span class="ham-ctx-sub">1–10</span>
            </div>
            <div class="ham-ctx-item" data-act="print">
                <span>📰 Print Continental Playbill</span>
                <span class="ham-ctx-sub">Ctrl+P</span>
            </div>
            <div class="ham-ctx-item" data-act="back">
                <span>↩ Turn Back the Clock</span>
                <span class="ham-ctx-sub">Back</span>
            </div>
        `;

        document.body.appendChild(menu);
        hamMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(659.25, 0.06, 'triangle', 0.035);

        menu.querySelectorAll('.ham-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeHamMenu();

                if (act === 'shot') {
                    spawnQuillFlourish(safeX + 90, safeY + 40, 'I am not throwing away my shot!');
                } else if (act === 'nonstop') {
                    spawnQuillFlourish(safeX + 90, safeY + 40, 'Why do you write like you’re running out of time?!');
                } else if (act === 'room') {
                    const floorplan = document.querySelector('#floorplan, .floorplan-card');
                    if (floorplan) floorplan.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    spawnQuillFlourish(safeX + 90, safeY + 40, 'Click-boom! Welcome to the room where it happens.');
                } else if (act === 'duel') {
                    const banner = document.createElement('div');
                    banner.className = 'theme-announce-banner is-hamilton';
                    banner.textContent = '⚔️ ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT, NINE... NUMBER TEN PACES, FIRE!';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 3000);
                    [392, 440, 493.88, 523.25, 587.33, 659.25, 739.99, 783.99, 880, 1046.5].forEach((f, i) => {
                        setTimeout(() => playBeep(f, 0.07, 'triangle', 0.04), i * 85);
                    });
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'back') {
                    window.history.back();
                }
            });
        });
    });
}
function startEpicContextMenu() {
    let epicMenu = null;

    function closeEpicMenu() {
        if (epicMenu) {
            epicMenu.remove();
            epicMenu = null;
        }
    }

    function callLightning(x, y, big = false) {
        if (typeof window.strikeEpicLightning === 'function') {
            window.strikeEpicLightning(x, y, big);
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (epicMenu && !e.target.closest('.epic-context-menu')) {
            closeEpicMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeEpicMenu();
    });
    window.addEventListener('scroll', closeEpicMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-epic')) return;
        e.preventDefault();
        e.stopPropagation();
        closeEpicMenu();

        const isZeus = typeof window.isEpicZeusMode === 'function' && window.isEpicZeusMode();

        const menu = document.createElement('div');
        menu.className = 'epic-context-menu';
        menu.innerHTML = `
            <div class="epic-ctx-header">
                <span>⚡ OLYMPUS STORM // ODYSSEY</span>
                <span class="epic-ctx-crest">🔱</span>
            </div>
            <div class="epic-ctx-item" data-act="thunder">
                <span>⚡ Thunder Bringer</span>
                <span class="epic-ctx-key">Zeus</span>
            </div>
            <div class="epic-ctx-item" data-act="ruthlessness">
                <span>🌊 Ruthlessness Surge</span>
                <span class="epic-ctx-key">Poseidon</span>
            </div>
            <div class="epic-ctx-item" data-act="weapon">
                <span>${isZeus ? '🔱 Wield Poseidon’s Trident' : '⚡ Wield Zeus’s Thunderbolt'}</span>
                <span class="epic-ctx-key">Weapon</span>
            </div>
            <div class="epic-ctx-sep"></div>
            <div class="epic-ctx-item" data-act="men600">
                <span>🛡️ Rally the 600 Men</span>
                <span class="epic-ctx-key">Aura</span>
            </div>
            <div class="epic-ctx-item" data-act="windbag">
                <span>🌪️ Open the Wind Bag</span>
                <span class="epic-ctx-key">Aeolus</span>
            </div>
            <div class="epic-ctx-sep"></div>
            <div class="epic-ctx-item" data-act="ithaca">
                <span>🏛️ Sail Back to Ithaca</span>
                <span class="epic-ctx-key">Top</span>
            </div>
            <div class="epic-ctx-item" data-act="print">
                <span>📜 Inscribe Odyssey Playbill</span>
                <span class="epic-ctx-key">Ctrl+P</span>
            </div>
        `;

        document.body.appendChild(menu);
        epicMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(220.00, 0.08, 'sawtooth', 0.04);

        menu.querySelectorAll('.epic-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeEpicMenu();

                if (act === 'thunder') {
                    callLightning(safeX + 60, safeY + 40, true);
                    [220.00, 196.00, 164.81, 146.83].forEach((f, idx) => {
                        setTimeout(() => playBeep(f, 0.22, 'sawtooth', 0.05), idx * 120);
                    });
                } else if (act === 'ruthlessness') {
                    callLightning(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    const banner = document.createElement('div');
                    banner.className = 'theme-announce-banner is-epic';
                    banner.textContent = '🌊 RUTHLESSNESS IS MERCY UPON OURSELVES!';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 2600);
                } else if (act === 'weapon') {
                    const nextState = typeof window.syncEpicCursorWeapon === 'function'
                    ? window.syncEpicCursorWeapon(!isZeus)
                    : false;
                    spawnBurst(safeX + 80, safeY + 40, ['#facc15', '#38bdf8', '#ffffff'], 24);
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    playBeep(nextState ? 880 : 440, 0.1, 'triangle', 0.045);
                } else if (act === 'men600') {
                    document.body.classList.toggle('epic-600-aura');
                    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, ['#38bdf8', '#facc15', '#ffffff'], 34);
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    playBeep(440, 0.16, 'triangle', 0.05);
                } else if (act === 'windbag') {
                    for (let i = 0; i < 4; i++) {
                        setTimeout(() => {
                            const rx = window.innerWidth * (0.15 + Math.random() * 0.7);
                            const ry = window.innerHeight * (0.2 + Math.random() * 0.6);
                            callLightning(rx, ry, i === 3);
                        }, i * 160);
                    }
                } else if (act === 'ithaca') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    playBeep(523.25, 0.12, 'triangle', 0.04);
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                }
            });
        });
    }, true);

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (!document.body.classList.contains('theme-epic')) return;

            if (val === 'ruthlessness' || val === 'poseidon') {
                DOM.searchInput.value = '';
                filterCards();
                if (typeof window.syncEpicCursorWeapon === 'function') window.syncEpicCursorWeapon(false);
                callLightning(window.innerWidth / 2, window.innerHeight * 0.45, true);
                const banner = document.createElement('div');
                banner.className = 'theme-announce-banner is-epic';
                banner.textContent = '🌊 RUTHLESSNESS IS MERCY UPON OURSELVES!';
                document.body.appendChild(banner);
                setTimeout(() => banner.remove(), 2600);
            } else if (val === 'thunder bringer' || val === 'zeus') {
                DOM.searchInput.value = '';
                filterCards();
                if (typeof window.syncEpicCursorWeapon === 'function') window.syncEpicCursorWeapon(true);
                callLightning(window.innerWidth / 2, window.innerHeight * 0.45, true);
                [220.00, 196.00, 164.81, 146.83].forEach((f, idx) => {
                    setTimeout(() => playBeep(f, 0.24, 'sawtooth', 0.055), idx * 140);
                });
            } else if (val === '600 men') {
                DOM.searchInput.value = '';
                filterCards();
                document.body.classList.toggle('epic-600-aura');
                spawnBurst(window.innerWidth / 2, window.innerHeight / 2, ['#38bdf8', '#facc15', '#ffffff'], 34);
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                playBeep(440, 0.16, 'triangle', 0.05);
            }
        });
    }
}
function startDoomsdayContextMenu() {
    let doomMenu = null;

    function closeDoomMenu() {
        if (doomMenu) {
            doomMenu.remove();
            doomMenu = null;
        }
    }

    function spawnIncursionWave(x, y) {
        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: x,
            y: y,
            radius: 10,
            maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.65,
            alpha: 1.0,
            color: '#10b981'
        });
        spawnBurst(x, y, ['#10b981', '#a7f3d0', '#facc15', '#ffffff'], 42);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        triggerScreenGlitch(130);

        [73.42, 110.00, 146.83, 220.00].forEach((freq, idx) => {
            setTimeout(() => playBeep(freq, 0.35, 'sawtooth', 0.045), idx * 75);
        });
    }

    window.addEventListener('pointerdown', (e) => {
        if (doomMenu && !e.target.closest('.doomsday-context-menu')) {
            closeDoomMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDoomMenu();
    });
    window.addEventListener('scroll', closeDoomMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-doomsday')) return;
        e.preventDefault();
        e.stopPropagation();
        closeDoomMenu();

        const stage = typeof window.getDoomsdayCrackStage === 'function' ? window.getDoomsdayCrackStage() : 0;

        const menu = document.createElement('div');
        menu.className = 'doomsday-context-menu';
        menu.innerHTML = `
            <div class="doom-ctx-header">
                <span>🟢 LATVERIA_OS // DOOM.EXE</span>
                <span class="doom-ctx-stage">RIFT ${stage}/8</span>
            </div>
            <div class="doom-ctx-item" data-act="footdive">
                <span>⚡ Execute FOOT DIVE</span>
                <span class="doom-ctx-key">Fracture</span>
            </div>
            <div class="doom-ctx-item" data-act="incursion">
                <span>🌀 Multiverse Shockwave</span>
                <span class="doom-ctx-key">616</span>
            </div>
            <div class="doom-ctx-item" data-act="seal">
                <span>🛡️ Seal Reality Rift</span>
                <span class="doom-ctx-key">Reset</span>
            </div>
            <div class="doom-ctx-sep"></div>
            <div class="doom-ctx-item" data-act="decree">
                <span>👑 Latverian Proclamation</span>
                <span class="doom-ctx-key">Doom</span>
            </div>
            <div class="doom-ctx-item" data-act="print">
                <span>📄 Export Dossier</span>
                <span class="doom-ctx-key">Ctrl+P</span>
            </div>
            <div class="doom-ctx-item" data-act="reload">
                <span>↻ Reboot Timeline</span>
                <span class="doom-ctx-key">Ctrl+R</span>
            </div>
        `;

        document.body.appendChild(menu);
        doomMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(110.00, 0.09, 'sawtooth', 0.04);

        menu.querySelectorAll('.doom-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeDoomMenu();

                if (act === 'footdive') {
                    window.escalateDoomsdayCrack();
                } else if (act === 'incursion') {
                    spawnIncursionWave(safeX + 80, safeY + 40);
                } else if (act === 'seal') {
                    if (typeof window.repairDoomsdayCrack === 'function') {
                        window.repairDoomsdayCrack();
                    }
                } else if (act === 'decree') {
                    spawnIncursionWave(window.innerWidth / 2, window.innerHeight * 0.45);
                    const banner = document.createElement('div');
                    banner.className = 'doomsday-unlock-banner';
                    banner.textContent = '🟢 ALL HOPE LIES IN DOOM — GRADE 7 PSALMS KNEELS TO NO MULTIVERSE!';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 2800);
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'reload') {
                    window.location.reload();
                }
            });
        });
    }, true);

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'foot dive' && document.body.classList.contains('theme-doomsday')) {
                DOM.searchInput.value = '';
                filterCards();
                if (typeof window.escalateDoomsdayCrack === 'function') {
                    window.escalateDoomsdayCrack();
                }
            }
        });
    }
}
function startFaithianContextMenu() {
    let faithMenu = null;

    function closeFaithMenu() {
        if (faithMenu) {
            faithMenu.remove();
            faithMenu = null;
        }
    }

    function runRally(cx, cy, big = true) {
        if (typeof window.triggerFaithianRallyBurst === 'function') {
            window.triggerFaithianRallyBurst(cx, cy, big);
        }
    }

    function showFaithianVerseBanner(title, text) {
        document.querySelectorAll('.theme-announce-banner').forEach(el => el.remove());
        const banner = document.createElement('div');
        banner.className = 'theme-announce-banner is-faithian';
        banner.innerHTML = `<strong>${title}</strong><br><span style="font-size:12.5px;font-weight:600;opacity:0.95;">${text}</span>`;
        document.body.appendChild(banner);
        setTimeout(() => banner.remove(), 4200);
    }

    window.addEventListener('pointerdown', (e) => {
        if (faithMenu && !e.target.closest('.faithian-context-menu')) {
            closeFaithMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeFaithMenu();
    });
    window.addEventListener('scroll', closeFaithMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-faithian')) return;
        e.preventDefault();
        e.stopPropagation();
        closeFaithMenu();

        const isPsalmsActive = document.body.classList.contains('faithian-psalms-rally');

        const menu = document.createElement('div');
        menu.className = 'faithian-context-menu';
        menu.innerHTML = `
            <div class="faith-ctx-header">
                <span>★ AFCS // CALLED FOR A PURPOSE</span>
                <span class="faith-ctx-badge">G7</span>
            </div>
            <div class="faith-ctx-item" data-act="rally">
                <span>📣 Go Faithians! Rally</span>
                <span class="faith-ctx-key">Cheer</span>
            </div>
            <div class="faith-ctx-item" data-act="psalms">
                <span>👑 ${isPsalmsActive ? 'Reset Psalms Aura' : 'Grade 7 – Psalms Aura'}</span>
                <span class="faith-ctx-key">Aura</span>
            </div>
            <div class="faith-ctx-sep"></div>
            <div class="faith-ctx-item" data-act="schoolverse">
                <span>💡 School Verse</span>
                <span class="faith-ctx-key">Matt 5:16</span>
            </div>
            <div class="faith-ctx-item" data-act="yearlyverse">
                <span>🦅 Yearly Verse</span>
                <span class="faith-ctx-key">Isa 40:31</span>
            </div>
            <div class="faith-ctx-sep"></div>
            <div class="faith-ctx-item" data-act="floorplan">
                <span>🗺️ Venue Floorplan</span>
                <span class="faith-ctx-key">Stage</span>
            </div>
            <div class="faith-ctx-item" data-act="print">
                <span>🎟️ Export AFCS Playbill</span>
                <span class="faith-ctx-key">Ctrl+P</span>
            </div>
            <div class="faith-ctx-item" data-act="top">
                <span>⬆️ Back to Top</span>
                <span class="faith-ctx-key">Home</span>
            </div>
        `;

        document.body.appendChild(menu);
        faithMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(523.25, 0.08, 'triangle', 0.04);

        menu.querySelectorAll('.faith-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeFaithMenu();

                if (act === 'rally') {
                    runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    showFaithianVerseBanner('★ ANTIPOLO FAITH CHRISTIAN SCHOOL', 'CALLED FOR A PURPOSE — GO FAITHIANS!');
                } else if (act === 'psalms') {
                    const active = document.body.classList.toggle('faithian-psalms-rally');
                    runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    showFaithianVerseBanner('★ GRADE 7 – PSALMS', active ? 'CHAMPIONSHIP AURA ACTIVATED!' : 'CHAMPIONSHIP AURA RESET');
                } else if (act === 'schoolverse') {
                    runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    showFaithianVerseBanner(
                        '💡 AFCS SCHOOL VERSE — MATTHEW 5:16',
                        '"Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven."'
                    );
                } else if (act === 'yearlyverse') {
                    runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    showFaithianVerseBanner(
                        '🦅 AFCS YEARLY VERSE — ISAIAH 40:31',
                        '"But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint."'
                    );
                } else if (act === 'floorplan') {
                    const fp = document.querySelector('#floorplan, .floorplan-card');
                    if (fp) fp.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    runRally(safeX + 80, safeY + 40, false);
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    playBeep(659.25, 0.1, 'triangle', 0.04);
                }
            });
        });
    }, true);

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (!document.body.classList.contains('theme-faithian')) return;

            if (val === 'go faithians' || val === 'afcs') {
                DOM.searchInput.value = '';
                filterCards();
                runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                showFaithianVerseBanner('★ ANTIPOLO FAITH CHRISTIAN SCHOOL', 'CALLED FOR A PURPOSE — GO FAITHIANS!');
            } else if (val === 'psalms') {
                DOM.searchInput.value = '';
                filterCards();
                const active = document.body.classList.toggle('faithian-psalms-rally');
                runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                showFaithianVerseBanner('★ GRADE 7 – PSALMS', active ? 'CHAMPIONSHIP AURA ACTIVATED!' : 'CHAMPIONSHIP AURA RESET');
            } else if (val === 'matthew 5:16' || val === 'matt 5:16') {
                DOM.searchInput.value = '';
                filterCards();
                runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                showFaithianVerseBanner(
                    '💡 AFCS SCHOOL VERSE — MATTHEW 5:16',
                    '"Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven."'
                );
            } else if (val === 'isaiah 40:31' || val === 'isa 40:31') {
                DOM.searchInput.value = '';
                filterCards();
                runRally(window.innerWidth / 2, window.innerHeight * 0.45, true);
                showFaithianVerseBanner(
                    '🦅 AFCS YEARLY VERSE — ISAIAH 40:31',
                    '"But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint."'
                );
            }
        });
    }
}
function startMischievousLightContextMenu() {
    let redMenu = null;

    function isMischievousActive() {
        return document.body.classList.contains('theme-red')
        || document.body.classList.contains('theme-reactor')
        || document.body.classList.contains('theme-mischievous');
    }

    function closeRedMenu() {
        if (redMenu) {
            redMenu.remove();
            redMenu = null;
        }
    }

    function showRedMockery(title, line) {
        document.querySelectorAll('.theme-announce-banner').forEach(el => el.remove());
        const banner = document.createElement('div');
        banner.className = 'theme-announce-banner';
        banner.style.borderColor = '#ef4444';
        banner.style.background = 'rgba(28, 5, 8, 0.96)';
        banner.style.boxShadow = '0 12px 32px rgba(0,0,0,0.9), 0 0 28px rgba(239, 68, 68, 0.75)';
        banner.innerHTML = `<strong style="color:#fca5a5;">🌀 ${title}</strong><br><span style="font-size:12.5px;font-weight:600;color:#ffffff;">"${line}"</span>`;
        document.body.appendChild(banner);
        setTimeout(() => banner.remove(), 4200);
    }

    function triggerCrimsonMalice(x, y, fullRoom = false) {
        if (fullRoom) {
            const flash = document.createElement('div');
            flash.className = 'mischievous-crimson-flash';
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 850);
            triggerScreenGlitch(180);
            document.body.classList.add('quirk-bomb-shake');
            setTimeout(() => document.body.classList.remove('quirk-bomb-shake'), 360);
        }

        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: x,
            y: y,
            radius: 10,
            maxRadius: Math.max(window.innerWidth, window.innerHeight) * (fullRoom ? 0.85 : 0.45),
            alpha: 1.0,
            color: '#ef4444'
        });

        spawnBurst(x, y, ['#ef4444', '#dc2626', '#fca5a5', '#09090b'], fullRoom ? 58 : 30);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        [220.00, 196.00, 155.56, 130.81, 110.00].forEach((freq, idx) => {
            setTimeout(() => playBeep(freq, 0.24, 'sawtooth', 0.048), idx * 65);
        });
    }

    window.addEventListener('pointerdown', (e) => {
        if (redMenu && !e.target.closest('.mischievous-context-menu')) {
            closeRedMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeRedMenu();
    });
    window.addEventListener('scroll', closeRedMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!isMischievousActive()) return;
        e.preventDefault();
        e.stopPropagation();
        closeRedMenu();

        const menu = document.createElement('div');
        menu.className = 'mischievous-context-menu';
        menu.innerHTML = `
            <div class="red-ctx-header">
                <span>🌀 MISCHIEVOUS LIGHT // MODIFIER</span>
                <span class="red-ctx-badge">∅</span>
            </div>
            <div class="red-ctx-item" data-act="taunt">
                <span>🩸 Hear Its Whisper</span>
                <span class="red-ctx-key">Mock</span>
            </div>
            <div class="red-ctx-item" data-act="barricade">
                <span>🚫 Seal the Door</span>
                <span class="red-ctx-key">Pulse</span>
            </div>
            <div class="red-ctx-item" data-act="modifier">
                <span>🎲 Activate Random Modifier</span>
                <span class="red-ctx-key">+150%</span>
            </div>
            <div class="red-ctx-sep"></div>
            <div class="red-ctx-item" data-act="codex">
                <span>📕 Peek Into the Codex</span>
                <span class="red-ctx-key">Vault</span>
            </div>
            <div class="red-ctx-item" data-act="crucifix">
                <span>💥 Shatter the Run</span>
                <span class="red-ctx-key">BSOD</span>
            </div>
            <div class="red-ctx-item" data-act="restart">
                <span>↻ Enter the Elevator Again</span>
                <span class="red-ctx-key">Ctrl+R</span>
            </div>
        `;

        document.body.appendChild(menu);
        redMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(155.56, 0.11, 'sawtooth', 0.042);

        menu.querySelectorAll('.red-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeRedMenu();

                if (act === 'taunt') {
                    const taunts = Array.of(
                        'Did you really think Guiding Light was going to help you with this one? How adorable.',
                        'You keep clicking around Grade 7 – Psalms like you expect mercy. Let’s turn up the modifiers!',
                        'Oh, look who wandered into the crimson light. Careful—not every door in this tower leads out.',
                        'Curious Light is too friendly, and Guiding Light is too soft. I prefer making things... interesting.',
                        'Why don’t you triple-click Abrena’s portrait again? I promise nothing bad will happen. Probably.'
                    );
                    const picked = taunts.at(Math.floor(Math.random() * taunts.length));
                    triggerCrimsonMalice(safeX + 80, safeY + 40, false);
                    showRedMockery('MISCHIEVOUS LIGHT', picked);
                } else if (act === 'barricade') {
                    triggerCrimsonMalice(window.innerWidth / 2, window.innerHeight * 0.45, true);
                } else if (act === 'modifier') {
                    const modifiers = Array.of(
                        'MODIFIER ACTIVE: MAXIMUM OVERDRIVE (+150% CHAOS)',
                        'MODIFIER ACTIVE: LIGHTS OUT IN THE BURJ KHALIFA',
                        'MODIFIER ACTIVE: TRICKSTER’S GAMBIT — WATCH YOUR STEP',
                        'MODIFIER ACTIVE: NO GUIDANCE — YOU’RE ON YOUR OWN'
                    );
                    const modText = modifiers.at(Math.floor(Math.random() * modifiers.length));
                    triggerCrimsonMalice(window.innerWidth / 2, window.innerHeight * 0.45, true);
                    showRedMockery('MODIFIER APPLIED', modText);
                } else if (act === 'codex') {
                    const codexTrigger = Array.from(document.querySelectorAll('button, [role="button"], div, span')).find(el =>
                        el.textContent.trim().toLowerCase().includes('secrets:')
                    );
                    if (codexTrigger) codexTrigger.click();
                    triggerCrimsonMalice(safeX + 80, safeY + 40, false);
                } else if (act === 'crucifix') {
                    if (typeof window.triggerAFCSBsod === 'function') {
                        window.triggerAFCSBsod('MISCHIEVOUS_LIGHT_MODIFIER_FATAL', 'CRIMSON_SPIRAL_0xR3D', false);
                    }
                } else if (act === 'restart') {
                    window.location.reload();
                }
            });
        });
    }, true);
}
function startCuriousLightContextMenu() {
    let curiousMenu = null;

    function isCuriousLightActive() {
        return document.body.classList.contains('theme-yellow')
        || document.body.classList.contains('theme-curious')
        || document.body.classList.contains('search-fx-cornerstone');
    }

    function closeCuriousMenu() {
        if (curiousMenu) {
            curiousMenu.remove();
            curiousMenu = null;
        }
    }

    function showCuriousWhisper(title, line) {
        document.querySelectorAll('.theme-announce-banner').forEach(el => el.remove());
        const banner = document.createElement('div');
        banner.className = 'theme-announce-banner';
        banner.style.borderColor = '#fde047';
        banner.style.boxShadow = '0 12px 32px rgba(0,0,0,0.85), 0 0 28px rgba(250, 204, 21, 0.65)';
        banner.innerHTML = `<strong style="color:#fef08a;">✦ ${title}</strong><br><span style="font-size:12.5px;font-weight:600;color:#ffffff;">"${line}"</span>`;
        document.body.appendChild(banner);
        setTimeout(() => banner.remove(), 4000);
    }

    function triggerStarlightBurst(x, y, fullRoom = false) {
        if (fullRoom) {
            const flash = document.createElement('div');
            flash.className = 'curious-illuminate-flash';
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 850);
        }

        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: x,
            y: y,
            radius: 10,
            maxRadius: Math.max(window.innerWidth, window.innerHeight) * (fullRoom ? 0.85 : 0.45),
            alpha: 1.0,
            color: '#fef08a'
        });

        spawnBurst(x, y, ['#fef08a', '#facc15', '#ffffff', '#fde68a'], fullRoom ? 60 : 32);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
            setTimeout(() => playBeep(freq, 0.24, 'sine', 0.045), idx * 65);
        });
    }

    window.addEventListener('pointerdown', (e) => {
        if (curiousMenu && !e.target.closest('.curious-context-menu')) {
            closeCuriousMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCuriousMenu();
    });
    window.addEventListener('scroll', closeCuriousMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!isCuriousLightActive()) return;
        e.preventDefault();
        e.stopPropagation();
        closeCuriousMenu();

        const menu = document.createElement('div');
        menu.className = 'curious-context-menu';
        menu.innerHTML = `
            <div class="curious-ctx-header">
                <span>✦ CURIOUS LIGHT // THE ROOMS</span>
                <span class="curious-ctx-badge">A-000</span>
            </div>
            <div class="curious-ctx-item" data-act="whisper">
                <span>✨ Seek Guidance</span>
                <span class="curious-ctx-key">Hint</span>
            </div>
            <div class="curious-ctx-item" data-act="starlight">
                <span>🌟 Illuminate Room</span>
                <span class="curious-ctx-key">Pulse</span>
            </div>
            <div class="curious-ctx-item" data-act="codex">
                <span>📖 Inspect Secret Codex</span>
                <span class="curious-ctx-key">Vault</span>
            </div>
            <div class="curious-ctx-sep"></div>
            <div class="curious-ctx-item" data-act="nextdoor">
                <span>🚪 Advance to Next Room</span>
                <span class="curious-ctx-key">Roster</span>
            </div>
            <div class="curious-ctx-item" data-act="print">
                <span>📜 Preserve Playbill</span>
                <span class="curious-ctx-key">Ctrl+P</span>
            </div>
            <div class="curious-ctx-item" data-act="top">
                <span>⬆️ Return to A-000</span>
                <span class="curious-ctx-key">Top</span>
            </div>
        `;

        document.body.appendChild(menu);
        curiousMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(1046.50, 0.1, 'sine', 0.038);

        menu.querySelectorAll('.curious-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeCuriousMenu();

                if (act === 'whisper') {
                    const whispers = Array.of(
                        'Oh, hello... I didn’t expect to see anyone wandering this far into Grade 7 – Psalms.',
                        'Hmm? You’re looking for secrets? Try triple-clicking the portraits... or typing familiar names.',
                        'Be careful around Abrena’s portrait. Once the yellow eye wakes up, it doesn’t like letting go.',
                        'December 17 is approaching fast. Make sure you’ve checked the floorplan before the doors open!',
                        'You seem determined. Keep shining—even in the darkest rooms of the Burj Khalifa.'
                    );
                    const picked = whispers.at(Math.floor(Math.random() * whispers.length));
                    triggerStarlightBurst(safeX + 80, safeY + 40, false);
                    showCuriousWhisper('CURIOUS LIGHT', picked);
                } else if (act === 'starlight') {
                    triggerStarlightBurst(window.innerWidth / 2, window.innerHeight * 0.45, true);
                } else if (act === 'codex') {
                    const codexTrigger = Array.from(document.querySelectorAll('button, [role="button"], div, span')).find(el =>
                        el.textContent.trim().toLowerCase().includes('secrets:')
                    );
                    if (codexTrigger) {
                        codexTrigger.click();
                    }
                    triggerStarlightBurst(safeX + 80, safeY + 40, false);
                } else if (act === 'nextdoor') {
                    const roster = document.querySelector('.People');
                    if (roster) roster.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    playBeep(783.99, 0.12, 'sine', 0.04);
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    playBeep(1046.50, 0.12, 'sine', 0.04);
                }
            });
        });
    }, true);
}
function startPartyHackerContextMenu() {
    let partyMenu = null;

    function closePartyMenu() {
        if (partyMenu) {
            partyMenu.remove();
            partyMenu = null;
        }
    }

    function runMatrixRainBurst(cx, cy) {
        const glyphs = Array.of('0', '1', '0x7F', 'ROOT', 'NULL', 'ACK', 'SYN', 'HEX');
        for (let i = 0; i < 16; i++) {
            setTimeout(() => {
                const tag = document.createElement('div');
                tag.className = 'quirk-star-glow';
                tag.textContent = glyphs.at(Math.floor(Math.random() * glyphs.length));
                const rx = cx + (Math.random() - 0.5) * 320;
                const ry = cy + (Math.random() - 0.5) * 180;
                tag.style.cssText = `left:${rx}px;top:${ry}px;font-family:Consolas,monospace;font-size:13px;font-weight:900;color:#00ff88;text-shadow:0 0 10px #00ff88,0 0 18px #00f0ff;`;
                document.body.appendChild(tag);
                setTimeout(() => tag.remove(), 1100);
            }, i * 35);
        }
        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: cx,
            y: cy,
            radius: 10,
            maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.6,
            alpha: 1.0,
            color: '#00ff88'
        });
        spawnBurst(cx, cy, ['#00ff88', '#00f0ff', '#ff0055', '#ffffff'], 45);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
    }

    window.addEventListener('pointerdown', (e) => {
        if (partyMenu && !e.target.closest('.party-context-menu')) {
            closePartyMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePartyMenu();
    });
    window.addEventListener('scroll', closePartyMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('party-mode')) return;
        e.preventDefault();
        e.stopPropagation();
        closePartyMenu();

        const menu = document.createElement('div');
        menu.className = 'party-context-menu';
        menu.innerHTML = `
            <div class="party-ctx-header">
                <span>💻 ROOT@AFCS // OVERCLOCK</span>
                <span class="party-ctx-badge">SUDO</span>
            </div>
            <div class="party-ctx-item" data-act="inject">
                <span>⚡ ./inject_payload.sh</span>
                <span class="party-ctx-key">0xFF</span>
            </div>
            <div class="party-ctx-item" data-act="glitch">
                <span>📡 Force CRT Desync</span>
                <span class="party-ctx-key">Glitch</span>
            </div>
            <div class="party-ctx-item" data-act="unlock">
                <span>🔓 Dump Secret Codex</span>
                <span class="party-ctx-key">Vault</span>
            </div>
            <div class="party-ctx-sep"></div>
            <div class="party-ctx-item" data-act="exitparty">
                <span>🛑 kill -9 party_mode</span>
                <span class="party-ctx-key">Exit</span>
            </div>
            <div class="party-ctx-item" data-act="bsod">
                <span>💀 Trigger Kernel Panic</span>
                <span class="party-ctx-key">0x00</span>
            </div>
            <div class="party-ctx-item" data-act="reload">
                <span>↻ sudo reboot --now</span>
                <span class="party-ctx-key">Ctrl+R</span>
            </div>
        `;

        document.body.appendChild(menu);
        partyMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(1180, 0.06, 'square', 0.038);

        menu.querySelectorAll('.party-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closePartyMenu();

                if (act === 'inject') {
                    runMatrixRainBurst(safeX + 80, safeY + 40);
                    triggerScreenGlitch(160);
                    [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
                        setTimeout(() => playBeep(f, 0.08, 'square', 0.045), idx * 55);
                    });
                } else if (act === 'glitch') {
                    triggerScreenGlitch(320);
                    document.body.classList.add('quirk-bomb-shake');
                    setTimeout(() => document.body.classList.remove('quirk-bomb-shake'), 320);
                    playBeep(180, 0.22, 'sawtooth', 0.05);
                } else if (act === 'unlock') {
                    const codexTrigger = Array.from(document.querySelectorAll('button, [role="button"], div, span')).find(el =>
                        el.textContent.trim().toLowerCase().includes('secrets:')
                    );
                    if (codexTrigger) codexTrigger.click();
                    playBeep(880, 0.09, 'square', 0.04);
                } else if (act === 'exitparty') {
                    if (typeof togglePartyMode === 'function') {
                        togglePartyMode();
                    } else {
                        document.body.classList.remove('party-mode');
                    }
                    playBeep(320, 0.12, 'sawtooth', 0.045);
                } else if (act === 'bsod') {
                    if (typeof window.triggerAFCSBsod === 'function') {
                        window.triggerAFCSBsod('ROOT_SHELL_KERNEL_PANIC', 'OVERCLOCK_DAEMON_0x1337', false);
                    }
                } else if (act === 'reload') {
                    window.location.reload();
                }
            });
        });
    }, true);
}
function startGuidingLightContextMenu() {
    let guidingMenu = null;

    function isGuidingLightActive() {
        const b = document.body.classList;
        return !b.contains('is-in-archives')
        && !b.contains('theme-griefer')
        && !b.contains('theme-hamilton')
        && !b.contains('theme-epic')
        && !b.contains('theme-doomsday')
        && !b.contains('theme-faithian')
        && !b.contains('theme-red')
        && !b.contains('theme-reactor')
        && !b.contains('theme-yellow')
        && !b.contains('theme-curious')
        && !b.contains('search-fx-cornerstone')
        && !b.contains('theme-murderdrones')
        && !b.contains('party-mode');
    }


    function closeGuidingMenu() {
        if (guidingMenu) {
            guidingMenu.remove();
            guidingMenu = null;
        }
    }

    function showGuidingMessage(title, text) {
        document.querySelectorAll('.theme-announce-banner').forEach(el => el.remove());
        const banner = document.createElement('div');
        banner.className = 'theme-announce-banner';
        banner.style.borderColor = '#38bdf8';
        banner.style.boxShadow = '0 12px 32px rgba(0,0,0,0.85), 0 0 28px rgba(56, 189, 248, 0.65)';
        banner.innerHTML = `<strong style="color:#bae6fd;">☾ ${title}</strong><br><span style="font-size:12.5px;font-weight:600;color:#ffffff;">"${text}"</span>`;
        document.body.appendChild(banner);
        setTimeout(() => banner.remove(), 4200);
    }

    function triggerBlueGuidance(x, y, fullFlash = false) {
        if (fullFlash) {
            const flash = document.createElement('div');
            flash.className = 'guiding-illuminate-flash';
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 850);
        }

        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: x,
            y: y,
            radius: 10,
            maxRadius: Math.max(window.innerWidth, window.innerHeight) * (fullFlash ? 0.85 : 0.45),
            alpha: 1.0,
            color: '#38bdf8'
        });

        spawnBurst(x, y, ['#38bdf8', '#7dd3fc', '#bae6fd', '#ffffff'], fullFlash ? 56 : 28);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        [392.00, 493.88, 587.33, 783.99, 987.77].forEach((freq, idx) => {
            setTimeout(() => playBeep(freq, 0.24, 'sine', 0.042), idx * 65);
        });
    }

    window.addEventListener('pointerdown', (e) => {
        if (guidingMenu && !e.target.closest('.guiding-context-menu')) {
            closeGuidingMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeGuidingMenu();
    });
    window.addEventListener('scroll', closeGuidingMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!isGuidingLightActive()) return;
        e.preventDefault();
        e.stopPropagation();
        closeGuidingMenu();

        const menu = document.createElement('div');
        menu.className = 'guiding-context-menu';
        menu.innerHTML = `
            <div class="guide-ctx-header">
                <span>☾ GUIDING LIGHT // DOOR 001</span>
                <span class="guide-ctx-badge">AFCS</span>
            </div>
            <div class="guide-ctx-item" data-act="guidance">
                <span>🕯️ Illuminate the Path</span>
                <span class="guide-ctx-key">Guide</span>
            </div>
            <div class="guide-ctx-item" data-act="whisper">
                <span>💙 Listen to Guiding Light</span>
                <span class="guide-ctx-key">Hint</span>
            </div>
            <div class="guide-ctx-item" data-act="codex">
                <span>📖 Open Secret Codex</span>
                <span class="guide-ctx-key">Vault</span>
            </div>
            <div class="guide-ctx-sep"></div>
            <div class="guide-ctx-item" data-act="cast">
                <span>🎭 Guide to Cast & Crew</span>
                <span class="guide-ctx-key">Roster</span>
            </div>
            <div class="guide-ctx-item" data-act="floorplan">
                <span>🗺️ Burj Khalifa Floorplan</span>
                <span class="guide-ctx-key">Map</span>
            </div>
            <div class="guide-ctx-item" data-act="print">
                <span>🎟️ Export Official Playbill</span>
                <span class="guide-ctx-key">Ctrl+P</span>
            </div>
        `;

        document.body.appendChild(menu);
        guidingMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 12, Math.max(12, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 12, Math.max(12, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        playBeep(783.99, 0.1, 'sine', 0.038);

        menu.querySelectorAll('.guide-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const act = item.dataset.act;
                closeGuidingMenu();

                if (act === 'guidance') {
                    triggerBlueGuidance(window.innerWidth / 2, window.innerHeight * 0.45, true);
                } else if (act === 'whisper') {
                    const hints = Array.of(
                        'It seems you have found Beyond The Manger. Take your time exploring every student’s story.',
                        'Whenever you feel lost in the tower, follow the blue light—it will always guide you back.',
                        'Try triple-clicking on certain classmates’ portraits... each one hides a soul of its own.',
                        'You can switch between Curious Light, Olympus, Latveria, and more using the search bar.',
                        'December 17 is fast approaching. Grade 7 – Psalms is ready to shine on stage!'
                    );
                    const picked = hints.at(Math.floor(Math.random() * hints.length));
                    triggerBlueGuidance(safeX + 80, safeY + 40, false);
                    showGuidingMessage('GUIDING LIGHT', picked);
                } else if (act === 'codex') {
                    const codexTrigger = Array.from(document.querySelectorAll('button, [role="button"], div, span')).find(el =>
                        el.textContent.trim().toLowerCase().includes('secrets:')
                    );
                    if (codexTrigger) codexTrigger.click();
                    triggerBlueGuidance(safeX + 80, safeY + 40, false);
                } else if (act === 'cast') {
                    const roster = document.querySelector('.People');
                    if (roster) roster.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    playBeep(587.33, 0.12, 'sine', 0.04);
                } else if (act === 'floorplan') {
                    const fp = document.querySelector('#floorplan, .floorplan-card');
                    if (fp) fp.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    playBeep(659.25, 0.12, 'sine', 0.04);
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                }
            });
        });
    }, true);
}
function startArchivesContextMenu() {
    let archMenu = null;

    function closeArchivesMenu() {
        if (archMenu) {
            archMenu.remove();
            archMenu = null;
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (archMenu && !e.target.closest('.archives-context-menu')) {
            closeArchivesMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeArchivesMenu();
    });

    window.addEventListener('scroll', closeArchivesMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('is-in-archives')) return;
        e.preventDefault();
        closeArchivesMenu();

        const menu = document.createElement('div');
        menu.className = 'archives-context-menu';
        menu.innerHTML = `
            <div class="archives-ctx-header">
                <span>🏛️ ARCHIVE VAULT</span>
                <span>PSALMS</span>
            </div>
            <div class="archives-ctx-item" data-tab="codex">
                <span>🔐 Secrets Codex</span>
                <span class="archives-ctx-key">Tab 1</span>
            </div>
            <div class="archives-ctx-item" data-tab="lore">
                <span>📜 Play Lore</span>
                <span class="archives-ctx-key">Tab 2</span>
            </div>
            <div class="archives-ctx-item" data-tab="dossiers">
                <span>🎭 Cast Dossiers</span>
                <span class="archives-ctx-key">Tab 3</span>
            </div>
            <div class="archives-ctx-item" data-tab="relics">
                <span>🏺 Relics & Artifacts</span>
                <span class="archives-ctx-key">Tab 4</span>
            </div>
            <div class="archives-ctx-sep"></div>
            <div class="archives-ctx-item" data-act="return">
                <span>► Return to Main Stage</span>
                <span class="archives-ctx-key">→</span>
            </div>
        `;

        document.body.appendChild(menu);
        archMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.min(window.innerWidth - rect.width - 10, Math.max(10, e.clientX));
        const safeY = Math.min(window.innerHeight - rect.height - 10, Math.max(10, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        if (typeof playBeep === 'function') playBeep(659.25, 0.05, 'triangle', 0.035);

        menu.querySelectorAll('.archives-ctx-item').forEach(item => {
            item.addEventListener('click', () => {
                const tab = item.dataset.tab;
                const act = item.dataset.act;
                closeArchivesMenu();

                if (tab && typeof window.openTheArchives === 'function') {
                    window.openTheArchives(tab);
                } else if (act === 'return') {
                    document.body.classList.remove('is-in-archives');
                    if (typeof playBeep === 'function') playBeep(440, 0.07, 'sine', 0.04);
                }
            });
        });
    }, true);
}
