window.AFCS_ARCHIVES_DATA = {
    secrets: [
        {
            id: 'theme_blue',
            icon: '🌌',
            title: 'Guiding Light (Midnight Blue)',
            hint: 'Walk the default celestial path under a calm cyan sky.',
            check: () => true
        },
        {
            id: 'theme_red',
            icon: '🛑',
            title: 'Mischievous Light (Crimson Royale)',
            hint: 'An unstable crimson architect—shift your palette through the theme selector.',
            check: () => document.body.classList.contains('theme-red') || localStorage.getItem('afcs_codex_red') === 'true'
        },
        {
            id: 'theme_gold',
            icon: '✨',
            title: 'Curious Light (Cornerstone)',
            hint: 'Seek the stone the builders rejected, hidden in plain sight.',
            check: () => localStorage.getItem('afcs_cornerstone_unlocked') === 'true'
        },
        {
            id: 'theme_neon',
            icon: '☢️',
            title: 'Reactor Neon Override',
            hint: 'Speak the root directory of the school year into the void.',
            check: () => localStorage.getItem('afcs_neon_unlocked') === 'true'
        },
        {
            id: 'theme_doomsday',
            icon: '💚',
            title: 'Doomsday Emerald Rift',
            hint: 'Earth\'s Mightiest Heroes face a Latverian incursion—call the crossover.',
            check: () => localStorage.getItem('afcs_doomsday_unlocked') === 'true'
        },
        {
            id: 'theme_faithian',
            icon: '🛡️',
            title: 'AFCS Faithian Pride',
            hint: 'Mount the secondary drive that carries our school\'s name.',
            check: () => localStorage.getItem('afcs_faithian_unlocked') === 'true'
        },
        {
            id: 'theme_hamilton',
            icon: '★',
            title: 'Hamilton Broadway Stage',
            hint: 'Do not throw away your chance at the spotlight.',
            check: () => localStorage.getItem('afcs_hamilton_unlocked') === 'true'
        },
        {
            id: 'theme_epic',
            icon: '⚡',
            title: 'Epic Odyssey Tempest',
            hint: 'Echo the humble title of a warrior who blinded a cyclops.',
            check: () => localStorage.getItem('afcs_epic_unlocked') === 'true'
        },
        {
            id: 'theme_solver',
            icon: '⬡',
            title: 'Absolute Solver Core',
            hint: 'Call upon the worker-hunting machines of Copper-9.',
            check: () => localStorage.getItem('afcs_murderdrones_unlocked') === 'true'
        },
        {
            id: 'theme_griefer',
            icon: '👑',
            title: 'Grief\'s Return (Crimson & Void)',
            hint: 'Acquire Doggie\'s legendary crimson aesthetic inside the AFCS Coin Shop.',
            check: () => {
                try {
                    const owned = JSON.parse(localStorage.getItem('afcs_shop_owned') || '[]');
                    return Array.isArray(owned) && owned.includes('theme_griefer');
                } catch (_) {
                    return false;
                }
            }
        },
        {
            id: 'shop_collector',
            icon: '🛒',
            title: 'AFCS Coin Shop Patron',
            hint: 'Spend your hard-earned AFCS Coins on a custom song, theme, trail, or title.',
            check: () => {
                try {
                    const owned = JSON.parse(localStorage.getItem('afcs_shop_owned') || '[]');
                    return Array.isArray(owned) && owned.length > 4;
                } catch (_) {
                    return false;
                }
            }
        },
        {
            id: 'solver_pacifist',
            icon: '❤️',
            title: 'Pacifist SOUL (No-Hit Clear)',
            hint: 'Survive Cyn\'s 30-second Battle Box without taking a single point of damage.',
            check: () => localStorage.getItem('afcs_codex_solver_pacifist') === 'true'
        },
        {
            id: 'casino_blackjack',
            icon: '🎰',
            title: 'Burj Sky High Roller',
            hint: 'Step up to the felt table and try your luck at Blackjack.',
            check: () => {
                try {
                    const unlocked = JSON.parse(localStorage.getItem('afcs_arcade_unlocked') || '[]');
                    return Array.isArray(unlocked) && unlocked.includes('blackjack');
                } catch (_) {
                    return false;
                }
            }
        },
        {
            id: 'guest_lebron',
            icon: '🏀',
            title: 'VIP Guest: King James',
            hint: 'Summon the Akron-born King of the hardwood.',
            check: () => localStorage.getItem('afcs_lebron_unlocked') === 'true'
        },
        {
            id: 'guest_kawhi',
            icon: '🧊',
            title: 'VIP Guest: The Klaw',
            hint: 'A silent two-way cyborg steps onto the court to challenge the King.',
            check: () => localStorage.getItem('afcs_kawhi_unlocked') === 'true'
        },
        {
            id: 'guest_euler',
            icon: '∑',
            title: 'VIP Guest: Leonhard Euler',
            hint: 'Call the Swiss master who united e, i, π, 1, and 0.',
            check: () => localStorage.getItem('afcs_euler_unlocked') === 'true'
        },
        {
            id: 'guest_curry',
            icon: '🎯',
            title: 'VIP Guest: Chef Curry',
            hint: 'Look for the Baby-Faced Assassin from beyond the arc.',
            check: () => localStorage.getItem('afcs_curry_unlocked') === 'true'
        },
        {
            id: 'guest_hamilton',
            icon: '✒️',
            title: 'VIP Guest: Alexander Hamilton',
            hint: 'Summon the ten-dollar Founding Father without a father.',
            check: () => localStorage.getItem('afcs_hamilton_guest_unlocked') === 'true'
        },
        {
            id: 'guest_einstein',
            icon: '🔭',
            title: 'VIP Guest: Albert Einstein',
            hint: 'Prove that energy equals mass times the speed of light squared.',
            check: () => localStorage.getItem('afcs_einstein_unlocked') === 'true'
        },
        {
            id: 'guest_ndrone',
            icon: '💛',
            title: 'VIP Guest: Serial Designation N',
            hint: 'Offer a warm baked treat to a cheerful disassembly drone.',
            check: () => localStorage.getItem('afcs_ndrone_unlocked') === 'true'
        },
        {
            id: 'guest_doggie',
            icon: '🔥',
            title: 'VIP Guest: Doggie (→ Zoink)',
            hint: 'Meet the man behind the legendary 2 year verification to his top 1.',
            check: () => localStorage.getItem('afcs_doggie_unlocked') === 'true'
        },
        {
            id: 'guest_tesla',
            icon: '⚡',
            title: 'VIP Guest: Nikola Tesla (→ Gauss)',
            hint: 'Find the eccentric genius who electrified the world with alternating current, yet was never fully appreciated in his lifetime.',
            check: () => localStorage.getItem('afcs_tesla_unlocked') === 'true'
        },
        {
            id: 'alter_egos',
            icon: '🎭',
            title: 'Hidden Portrait Alter Egos',
            hint: 'Some faces wear masks—knock thrice on a classmate\'s portrait.',
            check: () => Boolean(document.querySelector('.is-vox-pfp, .is-alastor-pfp, .is-zerotwo-pfp, .is-carl-pfp, .is-cortis-pfp, .is-kobe-pfp, .quirk-cyn-solver'))
        },
        {
            id: 'freedom_motif',
            icon: '♪',
            title: 'The Freedom Motif',
            hint: 'Listen closely—every student holds a note to an unspoken song.',
            check: () => Boolean(document.querySelector('.freedom-tracker.is-unlocked'))
        },
        {
            id: 'cyn_pet',
            icon: '🎀',
            title: 'Cyn Desktop Companion',
            hint: 'Invite a tiny, giggling administrator to walk your screen.',
            check: () => localStorage.getItem('afcs_cyn_pet_active') === 'true' || localStorage.getItem('uzi_solver_infected') === 'true'
        },
        {
            id: 'callback_ping',
            icon: '⚠️',
            title: 'Callback Ping Assimilation',
            hint: 'Test the patience of a yellow-eyed vessel until the ping answers back.',
            check: () => localStorage.getItem('uzi_solver_infected') === 'true'
        },
        {
            id: 'konami_cascade',
            icon: '🎮',
            title: 'Konami Cast Cascade',
            hint: 'Input the ancient 1986 cheat code into the ether.',
            check: () => localStorage.getItem('afcs_codex_konami') === 'true'
        },
        {
            id: 'bsod_crash',
            icon: '💻',
            title: 'Burj Khalifa Mainframe BSOD',
            hint: 'Divide the impossible or trigger a fatal exception.',
            check: () => localStorage.getItem('afcs_codex_bsod') === 'true'
        }
    ],
    lore: [
        {
            id: 'lore_dubai',
            tag: 'ACT I • DUBAI',
            title: 'Burj Khalifa Meet-and-Greet',
            desc: 'Grade 7 – Psalms gathers at the tallest tower in the world for a star-studded Christmas showcase hosted by Lydia and Ace.'
        },
        {
            id: 'lore_lockdown',
            tag: 'INCIDENT • 00:03',
            title: 'The Lockdown Spiral',
            desc: 'Virelle triggers a building-wide security lockdown. Officers Ryo and Theo seal the perimeter while Bobby and Vollow hold the gates.'
        },
        {
            id: 'lore_nativity',
            tag: 'CLUE • NATIVITY',
            title: 'The Four-Dial Lantern',
            desc: 'Cosmos, Mics, and Jolianne decode the Nativity sequence: Shepherd → Guiding Star → Wise Men → Manger at the center.'
        },
        {
            id: 'lore_cornerstone',
            tag: 'THEME • PSALMS',
            title: 'Beyond The Manger',
            desc: 'Even when the spotlight fades and chaos strikes, Jesus Christ remains the unshakable Cornerstone.'
        }
    ],
    relics: [
        {
            id: 'relic_lantern',
            tag: 'RELIC #01',
            title: 'Cornerstone Nativity Lantern',
            desc: 'Recovered from the Burj Khalifa stage—displays the four-step Christmas sequence when aligned.'
        },
        {
            id: 'relic_deck',
            tag: 'RELIC #02',
            title: 'Virelle’s Override Deck',
            desc: 'Modified handheld terminal used to initiate the lockdown countdown before being defused at 00:03.'
        },
        {
            id: 'relic_prodigy',
            tag: 'RELIC #03',
            title: '7.8s Speedcube & 2823 Endgame',
            desc: 'Dual prodigy artifacts belonging to Zach Ibarra and Kei Dela Cruz from the VIP lounge.'
        },
        {
            id: 'relic_playbill',
            tag: 'RELIC #04',
            title: 'AFCS 2026 Playbill & Pass',
            desc: 'Official Antipolo Faith Christian School Grade 7 – Psalms production dossier for December 17, 2026.'
        }
    ]
};
window.registerArchiveEntries = function (category, entries) {
    const list = window.AFCS_ARCHIVES_DATA[category];
    if (!Array.isArray(list)) return;
    const incoming = Array.isArray(entries) ? entries : [entries];
    incoming.forEach((item) => {
        if (!item) return;
        const exists = item.id && list.some((existing) => existing.id === item.id);
        if (!exists) list.push(item);
    });
    if (typeof window.refreshTheArchives === 'function') {
        window.refreshTheArchives(true);
    }
};
function startTheArchives() {
    const edgeBtn = document.createElement('button');
    edgeBtn.type = 'button';
    edgeBtn.className = 'archives-edge-trigger';
    edgeBtn.setAttribute('aria-label', 'Slide to The Archives');
    edgeBtn.textContent = '◄ THE ARCHIVES';
    document.body.appendChild(edgeBtn);

    const returnEdgeBtn = document.createElement('button');
    returnEdgeBtn.type = 'button';
    returnEdgeBtn.className = 'archives-return-trigger';
    returnEdgeBtn.setAttribute('aria-label', 'Slide back to Stage');
    returnEdgeBtn.textContent = 'MAIN STAGE ►';
    document.body.appendChild(returnEdgeBtn);

    let leftPeekTimer = null;
    let rightPeekTimer = null;

    window.addEventListener('pointermove', (e) => {
        const midY = window.innerHeight * 0.5;
        const nearMiddleY = Math.abs(e.clientY - midY) <= window.innerHeight * 0.24;
        const inArchives = document.body.classList.contains('is-in-archives');

        if (!inArchives) {
            if (e.clientX <= 48 && nearMiddleY) {
                edgeBtn.classList.add('is-peeking');
                clearTimeout(leftPeekTimer);
            } else if (edgeBtn.classList.contains('is-peeking') && !edgeBtn.matches(':hover')) {
                clearTimeout(leftPeekTimer);
                leftPeekTimer = setTimeout(() => edgeBtn.classList.remove('is-peeking'), 450);
            }
        } else {
            if (e.clientX >= window.innerWidth - 48 && nearMiddleY) {
                returnEdgeBtn.classList.add('is-peeking');
                clearTimeout(rightPeekTimer);
            } else if (returnEdgeBtn.classList.contains('is-peeking') && !returnEdgeBtn.matches(':hover')) {
                clearTimeout(rightPeekTimer);
                rightPeekTimer = setTimeout(() => returnEdgeBtn.classList.remove('is-peeking'), 450);
            }
        }
    }, { passive: true });

    const realm = document.createElement('section');
    realm.className = 'archives-scene-realm';
    realm.id = 'archivesSceneRealm';

    const inner = document.createElement('div');
    inner.className = 'archives-realm-inner';

    const hero = document.createElement('div');
    hero.className = 'archives-hero-banner';

    const astrolabeWrap = document.createElement('div');
    astrolabeWrap.className = 'archives-astrolabe-bg';
    astrolabeWrap.innerHTML = '<svg viewBox="0 0 200 200" width="340" height="340" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="92" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="100" cy="100" r="74" stroke="#38bdf8" stroke-width="1"/><polygon points="100,12 118,82 188,100 118,118 100,188 82,118 12,100 82,82" stroke="#fde047" stroke-width="1.1"/><circle cx="100" cy="100" r="36" stroke="#fde047" stroke-width="1.3"/></svg>';
    hero.appendChild(astrolabeWrap);

    const header = document.createElement('div');
    header.className = 'archives-realm-header';

    const titleWrap = document.createElement('div');
    const eyebrow = document.createElement('div');
    eyebrow.className = 'archives-eyebrow';
    eyebrow.textContent = '✦ GRAND CELESTIAL SANCTUM • BEYOND THE MANGER';

    const titleEl = document.createElement('div');
    titleEl.className = 'archives-realm-title';
    titleEl.textContent = '🏛️ THE ARCHIVES // GRADE 7 – PSALMS';

    const subEl = document.createElement('div');
    subEl.className = 'archives-realm-sub';
    subEl.textContent = 'Classified Secrets Codex • Production Lore • Cast Dossiers • Sacred Relics';

    titleWrap.appendChild(eyebrow);
    titleWrap.appendChild(titleEl);
    titleWrap.appendChild(subEl);

    const returnBtn = document.createElement('button');
    returnBtn.type = 'button';
    returnBtn.className = 'archives-return-btn';
    returnBtn.id = 'archivesReturnBtn';
    returnBtn.textContent = 'Return to Stage ►';

    header.appendChild(titleWrap);
    header.appendChild(returnBtn);

    const progressWrap = document.createElement('div');
    progressWrap.className = 'archives-progress-wrap';

    const progressMeta = document.createElement('div');
    progressMeta.className = 'archives-progress-meta';

    const progressLabel = document.createElement('span');
    progressLabel.id = 'archivesProgressLabel';
    progressLabel.textContent = 'VAULT COMPLETION';

    const progressPct = document.createElement('span');
    progressPct.id = 'archivesProgressPct';
    progressPct.textContent = '0%';

    progressMeta.appendChild(progressLabel);
    progressMeta.appendChild(progressPct);

    const progressTrack = document.createElement('div');
    progressTrack.className = 'archives-progress-track';

    const progressFill = document.createElement('div');
    progressFill.className = 'archives-progress-fill';
    progressFill.id = 'archivesProgressFill';

    progressTrack.appendChild(progressFill);
    progressWrap.appendChild(progressMeta);
    progressWrap.appendChild(progressTrack);

    hero.appendChild(header);
    hero.appendChild(progressWrap);

    const controlsRow = document.createElement('div');
    controlsRow.className = 'archives-controls-row';

    const tabsBar = document.createElement('div');
    tabsBar.className = 'archives-tabs-bar';
    tabsBar.id = 'archivesTabsBar';

    const tabDefs = [
        { tab: 'codex', label: '🔐 Secrets Codex' },
        { tab: 'lore', label: '📜 Play Lore' },
        { tab: 'dossiers', label: '🎭 Cast Dossiers' },
        { tab: 'relics', label: '🏺 Relics' }
    ];

    tabDefs.forEach((t, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'archives-tab-btn' + (idx === 0 ? ' is-active' : '');
        b.dataset.tab = t.tab;
        b.textContent = t.label;
        tabsBar.appendChild(b);
    });

    const filterInput = document.createElement('input');
    filterInput.type = 'text';
    filterInput.className = 'archives-filter-input';
    filterInput.id = 'archivesFilterInput';
    filterInput.placeholder = '🔍 Filter archive entries...';

    controlsRow.appendChild(tabsBar);
    controlsRow.appendChild(filterInput);

    const bodyEl = document.createElement('div');
    bodyEl.id = 'archivesScrollBody';

    inner.appendChild(hero);
    inner.appendChild(controlsRow);
    inner.appendChild(bodyEl);
    realm.appendChild(inner);
    document.body.appendChild(realm);

    const inspectOverlay = document.createElement('div');
    inspectOverlay.className = 'archives-inspect-overlay';

    const inspectFolio = document.createElement('div');
    inspectFolio.className = 'archives-inspect-folio';

    const inspectClose = document.createElement('button');
    inspectClose.type = 'button';
    inspectClose.className = 'archives-inspect-close';
    inspectClose.textContent = '×';

    const inspectContent = document.createElement('div');

    inspectFolio.appendChild(inspectClose);
    inspectFolio.appendChild(inspectContent);
    inspectOverlay.appendChild(inspectFolio);
    document.body.appendChild(inspectOverlay);

    function openArchiveFolio(tagText, titleText, descText, avatarSrc, initialsText) {
        inspectContent.innerHTML = '';

        if (avatarSrc !== undefined) {
            const head = document.createElement('div');
            head.className = 'archives-dossier-head';
            head.style.marginBottom = '16px';

            if (avatarSrc) {
                const img = document.createElement('img');
                img.className = 'archives-dossier-avatar';
                img.style.width = '72px';
                img.style.height = '72px';
                img.src = avatarSrc;
                img.alt = titleText;
                head.appendChild(img);
            } else {
                const mono = document.createElement('div');
                mono.className = 'archives-dossier-mono';
                mono.style.width = '72px';
                mono.style.height = '72px';
                mono.style.fontSize = '1.35rem';
                mono.textContent = initialsText || '★';
                head.appendChild(mono);
            }

            const info = document.createElement('div');
            const tag = document.createElement('div');
            tag.className = 'archives-entry-tag';
            tag.textContent = tagText;

            const title = document.createElement('div');
            title.className = 'archives-entry-title';
            title.style.fontSize = '1.3rem';
            title.textContent = titleText;

            info.appendChild(tag);
            info.appendChild(title);
            head.appendChild(info);
            inspectContent.appendChild(head);
        } else {
            const tag = document.createElement('div');
            tag.className = 'archives-entry-tag';
            tag.textContent = tagText;

            const title = document.createElement('div');
            title.className = 'archives-entry-title';
            title.style.fontSize = '1.35rem';
            title.style.marginBottom = '12px';
            title.textContent = titleText;

            inspectContent.appendChild(tag);
            inspectContent.appendChild(title);
        }

        const desc = document.createElement('div');
        desc.className = 'archives-entry-desc';
        desc.style.fontSize = '0.96rem';
        desc.style.lineHeight = '1.68';
        desc.textContent = descText;
        inspectContent.appendChild(desc);

        inspectOverlay.classList.add('is-open');
        if (typeof playBeep === 'function') {
            playBeep(659.25, 0.07, 'triangle', 0.04);
            setTimeout(() => playBeep(987.77, 0.11, 'sine', 0.04), 60);
        }
    }

    function closeArchiveFolio() {
        inspectOverlay.classList.remove('is-open');
    }

    inspectClose.addEventListener('click', closeArchiveFolio);
    inspectOverlay.addEventListener('click', (e) => {
        if (e.target === inspectOverlay) closeArchiveFolio();
    });
    let currentTab = 'codex';
    let lastUnlockedCount = -1;
    function isSecretUnlocked(entry) {
        if (!entry) return false;
        if (typeof entry.check === 'function') {
            try {
                return Boolean(entry.check());
            } catch (_) {
                return false;
            }
        }
        if (entry.storageKey) {
            return localStorage.getItem(entry.storageKey) === (entry.storageValue || 'true');
        }
        return false;
    }
    function evaluateArchiveProgress(silent = false) {
        if (document.body.classList.contains('theme-red')) {
            localStorage.setItem('afcs_codex_red', 'true');
        }
        const secrets = window.AFCS_ARCHIVES_DATA.secrets || [];
        let unlockedSecrets = 0;
        secrets.forEach((entry) => {
            if (isSecretUnlocked(entry)) unlockedSecrets++;
        });
        let dblDiscovered = [];
        try {
            dblDiscovered = JSON.parse(localStorage.getItem('afcs_dbl_discovered') || '[]');
            if (!Array.isArray(dblDiscovered)) dblDiscovered = [];
        } catch (_) {
            dblDiscovered = [];
        }
        const total = secrets.length + 26;
        const found = unlockedSecrets + dblDiscovered.length;
        const pct = total > 0 ? Math.min(100, Math.round((found / total) * 100)) : 0;
        const isAllSecretsDone = secrets.length > 0 && unlockedSecrets === secrets.length;
        edgeBtn.textContent = '◄ THE ARCHIVES (' + unlockedSecrets + '/' + secrets.length + ')';
        if (isAllSecretsDone) {
            const navTitle = document.querySelector('.nav-school-title');
            if (navTitle && !navTitle.querySelector('.codex-master-badge')) {
                const crown = document.createElement('span');
                crown.className = 'codex-master-badge';
                crown.textContent = 'MASTER ARCHIVIST';
                navTitle.appendChild(crown);
            }
        }
        if (!silent && lastUnlockedCount !== -1 && unlockedSecrets > lastUnlockedCount && typeof playBeep === 'function') {
            playBeep(587.33, 0.08, 'triangle', 0.04);
            setTimeout(() => playBeep(880.00, 0.14, 'triangle', 0.045), 75);
        }
        lastUnlockedCount = unlockedSecrets;
        progressLabel.textContent = 'VAULT SYNCHRONIZATION • ' + unlockedSecrets + '/' + secrets.length + ' SECRETS • ' + dblDiscovered.length + '/26 CAST SPOTLIGHTS';
        progressPct.textContent = pct + '%';
        progressFill.style.width = pct + '%';
        return { unlockedSecrets: unlockedSecrets, totalSecrets: secrets.length, dblDiscovered: dblDiscovered };
    }
    function getFilterQuery() {
        return (filterInput.value || '').toLowerCase().trim();
    }
    function makeArchiveCard(tagText, titleText, descText, isUnlocked, delayMs, avatarSrc, initialsText) {
        const card = document.createElement('div');
        card.className = 'archives-entry-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked');
        if (delayMs) card.style.animationDelay = delayMs + 'ms';
        if (avatarSrc !== undefined) {
            const head = document.createElement('div');
            head.className = 'archives-dossier-head';
            if (avatarSrc) {
                const img = document.createElement('img');
                img.className = 'archives-dossier-avatar';
                img.src = avatarSrc;
                img.alt = titleText;
                head.appendChild(img);
            } else {
                const mono = document.createElement('div');
                mono.className = 'archives-dossier-mono';
                mono.textContent = initialsText || '★';
                head.appendChild(mono);
            }
            const info = document.createElement('div');
            const tag = document.createElement('div');
            tag.className = 'archives-entry-tag';
            tag.style.marginBottom = '4px';
            tag.textContent = tagText;
            const title = document.createElement('div');
            title.className = 'archives-entry-title';
            title.style.marginBottom = '0';
            title.textContent = titleText;
            info.appendChild(tag);
            info.appendChild(title);
            head.appendChild(info);
            card.appendChild(head);
        } else {
            const tag = document.createElement('div');
            tag.className = 'archives-entry-tag';
            tag.textContent = tagText;
            const title = document.createElement('div');
            title.className = 'archives-entry-title';
            title.textContent = titleText;
            card.appendChild(tag);
            card.appendChild(title);
        }
        const desc = document.createElement('div');
        desc.className = 'archives-entry-desc';
        desc.textContent = descText;
        card.appendChild(desc);
        if (isUnlocked) {
            card.addEventListener('click', () => {
                openArchiveFolio(tagText, titleText, descText, avatarSrc, initialsText);
            });
        }
        return card;
    }
    function renderCodexTab(progressStats) {
        const q = getFilterQuery();
        const secrets = window.AFCS_ARCHIVES_DATA.secrets || [];
        const dblDiscovered = progressStats.dblDiscovered || [];
        bodyEl.innerHTML = '';
        const spotlightCard = makeArchiveCard(
            '✦ CAST SPOTLIGHT ARCHIVE',
            'Double-Click Cast Discoveries: ' + dblDiscovered.length + ' / 26',
            'Double-click any classmate or teacher portrait on the main stage to log their signature line and props into The Archives.',
            true,
            0
        );
        spotlightCard.style.marginBottom = '18px';
        bodyEl.appendChild(spotlightCard);
        const grid = document.createElement('div');
        grid.className = 'archives-lore-grid';
        secrets
        .filter((entry) => {
            if (!q) return true;
            const isDone = isSecretUnlocked(entry);
            const text = isDone
            ? [entry.title || '', entry.hint || '', entry.desc || ''].join(' ').toLowerCase()
            : ['undiscovered secret', entry.hint || ''].join(' ').toLowerCase();
            return text.includes(q);
        })
        .forEach((entry, i) => {
            const isDone = isSecretUnlocked(entry);
            const icon = isDone ? (entry.icon || '★') : '🔒';
            const tagText = isDone ? (icon + ' UNLOCKED') : '🔒 CLASSIFIED';
            const titleText = isDone ? entry.title : '??? Undiscovered Secret';
            const descText = isDone && entry.desc ? entry.desc : entry.hint;
            grid.appendChild(makeArchiveCard(tagText, titleText, descText, isDone, Math.min(i * 20, 300)));
        });
        bodyEl.appendChild(grid);
    }
    function renderLoreTab() {
        const q = getFilterQuery();
        const items = (window.AFCS_ARCHIVES_DATA.lore || []).filter((item) => {
            if (!q) return true;
            return [item.tag, item.title, item.desc].join(' ').toLowerCase().includes(q);
        });
        bodyEl.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'archives-lore-grid';
        items.forEach((item, i) => {
            grid.appendChild(makeArchiveCard(item.tag, item.title, item.desc, true, i * 35));
        });
        bodyEl.appendChild(grid);
    }
    function renderDossiersTab() {
        const q = getFilterQuery();
        const cards = typeof getCards === 'function' ? getCards() : [];
        bodyEl.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'archives-lore-grid';
        cards
        .filter((c) => {
            if (!q) return true;
            const overlayEl = c.querySelector('.overlay-text');
            const name = overlayEl ? (overlayEl.textContent || '') : '';
            const role = c.dataset.displayRole || c.dataset.role || '';
            const character = c.dataset.character || '';
            const bio = c.dataset.bio || '';
            return [name, role, character, bio].join(' ').toLowerCase().includes(q);
        })
        .forEach((c, i) => {
            const overlayEl = c.querySelector('.overlay-text');
            const name = (overlayEl ? overlayEl.textContent : 'Unknown').trim();
            const role = c.dataset.displayRole || c.dataset.role || 'Student';
            const character = c.dataset.character || 'Ensemble';
            const bio = (c.dataset.bio || 'No archive file recorded.').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
            const imgEl = c.querySelector('img');
            const initials = name
            .split(/[\s,]+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join('')
            .toUpperCase();
            grid.appendChild(
                makeArchiveCard(
                    role.toUpperCase() + ' • ' + character,
                    name,
                    bio,
                    true,
                    Math.min(i * 20, 300),
                    imgEl && imgEl.src ? imgEl.src : '',
                    initials
                )
            );
        });
        bodyEl.appendChild(grid);
    }
    function renderRelicsTab() {
        const q = getFilterQuery();
        const items = (window.AFCS_ARCHIVES_DATA.relics || []).filter((item) => {
            if (!q) return true;
            return [item.tag, item.title, item.desc].join(' ').toLowerCase().includes(q);
        });
        bodyEl.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'archives-lore-grid';
        items.forEach((item, i) => {
            grid.appendChild(makeArchiveCard(item.tag, item.title, item.desc, true, i * 35));
        });
        bodyEl.appendChild(grid);
    }
    function renderActiveTab(silent = false) {
        const stats = evaluateArchiveProgress(silent);
        if (currentTab === 'codex') renderCodexTab(stats);
        else if (currentTab === 'lore') renderLoreTab();
        else if (currentTab === 'dossiers') renderDossiersTab();
        else if (currentTab === 'relics') renderRelicsTab();
    }
    function openTheArchives(tabName) {
        if (tabName) currentTab = tabName;
        tabsBar.querySelectorAll('.archives-tab-btn').forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.tab === currentTab);
        });
        renderActiveTab(true);
        realm.scrollTop = 0;
        document.body.classList.add('is-in-archives');
        if (typeof spawnBurst === 'function') {
            spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.5, ['#fde047', '#38bdf8', '#ffffff'], 28);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        }
        if (typeof playBeep === 'function') {
            playBeep(523.25, 0.08, 'triangle', 0.045);
            setTimeout(() => playBeep(783.99, 0.12, 'sine', 0.05), 70);
        }
    }
    function closeTheArchives() {
        if (!document.body.classList.contains('is-in-archives')) return;
        closeArchiveFolio();
        document.body.classList.remove('is-in-archives');
        if (typeof playBeep === 'function') playBeep(440, 0.07, 'sine', 0.04);
    }
    tabsBar.querySelectorAll('.archives-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            currentTab = btn.dataset.tab;
            tabsBar.querySelectorAll('.archives-tab-btn').forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            renderActiveTab(true);
            if (typeof playBeep === 'function') playBeep(659.25, 0.05, 'triangle', 0.035);
        });
    });
    filterInput.addEventListener('input', () => renderActiveTab(true));
    realm.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || e.target.closest('button, input, .archives-entry-card')) return;
        if (typeof spawnBurst === 'function') {
            spawnBurst(e.clientX, e.clientY, ['#fde047', '#38bdf8', '#ffffff'], 14);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        }
        if (typeof playBeep === 'function') playBeep(880, 0.05, 'sine', 0.025);
    }, { passive: true });
    edgeBtn.addEventListener('click', () => openTheArchives());
    returnEdgeBtn.addEventListener('click', closeTheArchives);
    returnBtn.addEventListener('click', closeTheArchives);
    window.addEventListener('keydown', (e) => {
        const activeEl = document.activeElement;
        const tag = activeEl ? activeEl.tagName : '';
        const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || (activeEl && activeEl.isContentEditable);
        if (isTyping) return;
        if (inspectOverlay.classList.contains('is-open')) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeArchiveFolio();
            }
            return;
        }
        const inArchives = document.body.classList.contains('is-in-archives');
        const panelOpen = document.body.classList.contains('panel-is-open');
        const otherModalOpen = document.querySelector('.chesscom-modal-overlay.active, .vip-modal-overlay.active, .arcade-modal-overlay.active, .tcg-modal-overlay.active');
        if (e.key === 'ArrowLeft' && !inArchives && !panelOpen && !otherModalOpen) {
            e.preventDefault();
            openTheArchives();
        } else if ((e.key === 'ArrowRight' || e.key === 'Escape') && inArchives) {
            e.preventDefault();
            closeTheArchives();
        }
    });
    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push((val) => {
            if (val === 'archieves' || val === 'archives' || val === 'the archieves' || val === 'the archives' || val === 'codex') {
                if (DOM.searchInput) {
                    DOM.searchInput.value = '';
                    if (typeof filterCards === 'function') filterCards();
                }
                openTheArchives();
                return true;
            }
            return false;
        });
    }
    const origBsod = window.triggerAFCSBsod;
    if (typeof origBsod === 'function') {
        window.triggerAFCSBsod = function (...args) {
            localStorage.setItem('afcs_codex_bsod', 'true');
            evaluateArchiveProgress(true);
            return origBsod.apply(this, args);
        };
    }
    let kStep = 0;
    const kSeq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a', 'Enter'];
    window.addEventListener('keydown', (e) => {
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (key === kSeq[kStep]) {
            kStep++;
            if (kStep === kSeq.length) {
                kStep = 0;
                localStorage.setItem('afcs_codex_konami', 'true');
                evaluateArchiveProgress(false);
            }
        } else {
            kStep = key === kSeq[0] ? 1 : 0;
        }
    });
    evaluateArchiveProgress(true);
    setInterval(() => {
        if (document.body.classList.contains('is-in-archives')) {
            renderActiveTab(false);
        } else {
            evaluateArchiveProgress(false);
        }
    }, 2500);
    window.openTheArchives = openTheArchives;
    window.openCodex = () => openTheArchives('codex');
    window.refreshTheArchives = (silent) => renderActiveTab(silent);
    (function () {
        function registerGlowShopItem() {
            const glowItem = {
                id: 'fx_archive_glow',
                category: 'special',
                icon: '✨',
                name: 'Add Glow',
                price: 500,
                desc: 'Adds a radiant golden & cyan celestial glow to every glassmorphic Archive entry and stage portrait.'
            };

            if (Array.isArray(window.AFCS_SHOP_ITEMS) && !window.AFCS_SHOP_ITEMS.some((i) => i.id === glowItem.id)) {
                window.AFCS_SHOP_ITEMS.push(glowItem);
            }
        }

        function syncArchiveGlow() {
            try {
                const owned = JSON.parse(localStorage.getItem('afcs_shop_owned') || '[]');
                const eq = JSON.parse(localStorage.getItem('afcs_shop_equipped') || '{}');
                const isOwned = Array.isArray(owned) && owned.includes('fx_archive_glow');
                const isEquipped = eq.fx === 'fx_archive_glow' || eq.special === 'fx_archive_glow' || (isOwned && eq.fx_archive_glow !== false);
                document.body.classList.toggle('archives-celestial-glow', isOwned && isEquipped);
            } catch (_) {}
        }

        registerGlowShopItem();
        syncArchiveGlow();
        setInterval(() => {
            registerGlowShopItem();
            syncArchiveGlow();
        }, 1200);
    })();
}
