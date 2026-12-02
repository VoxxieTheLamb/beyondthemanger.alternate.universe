function startTradingCardData() {
    const CARD_CATALOG = [
        { id: 'c01', num: '001', name: 'Jenn V. Batumbakal', rarity: 'Mythic', role: 'Lead • Costume Head', img: 'mainpics/Arles.jpg', quote: 'We rise because Jesus Christ is our Cornerstone.' },
        { id: 'c02', num: '002', name: 'Sir Mark Christian Eulogio', rarity: 'Mythic', role: 'Class Adviser • Co-Director', img: 'mainpics/Eulogio.jpg', quote: 'Grade 7 – Psalms, shine bright on stage!' },
        { id: 'c03', num: '003', name: 'Cosmos Baterbonia (Caceb)', rarity: 'Epic', role: 'Vlogger 3 • Research Head', img: 'mainpics/Uzi.jfif', quote: 'Live from Floor 163 of the Burj Khalifa!' },
        { id: 'c04', num: '004', name: 'Mics Batumbakal (Recca)', rarity: 'Rare', role: 'Father of Jenn • Asst. Tech', img: 'mainpics/Amadora.jpg', quote: 'Steady and calm through every lockdown.' },
        { id: 'c05', num: '005', name: 'Nakano Hazumake (Prince)', rarity: 'Epic', role: 'Artist 4 • Manga Artist', img: 'mainpics/Angeles.jpg', quote: 'Sketching the whole skyline from Japan!' },
        { id: 'c06', num: '006', name: 'Kei Boberx (Kief)', rarity: 'Epic', role: 'Artist 5 • 2823 Grandmaster', img: 'mainpics/DelaCruz.jpg', quote: 'Checkmate in four moves.' },
        { id: 'c07', num: '007', name: 'Zach Xander (Xander)', rarity: 'Rare', role: 'Artist 1 • Speedcuber', img: 'mainpics/Ibarra.jpg', quote: 'Solved under 8 seconds!' },
        { id: 'c08', num: '008', name: 'Ella Brooks (Janaya)', rarity: 'Rare', role: 'Artist 2 • Stage Director', img: 'mainpics/Tulaylay.jpg', quote: 'Places everyone, curtain up!' },
        { id: 'c09', num: '009', name: 'Virelle Valdez (Rosh)', rarity: 'Rare', role: 'Artist 3 • Head Lighting', img: 'mainpics/Uba.jpg', quote: 'Spotlights locked and loaded.' },
        { id: 'c10', num: '010', name: 'Jolianne Batumbakal (Giechelle)', rarity: 'Epic', role: 'Class President • Floor Dir.', img: 'mainpics/Tan.jpg', quote: 'Leading Grade 7 – Psalms with heart.' },
        { id: 'c11', num: '011', name: 'Scarlet Hernandez (Jennah)', rarity: 'Epic', role: 'Research Head • VIP Cast', img: 'mainpics/Mantal.jpg', quote: 'Only the best for the Burj Khalifa VIP lounge!' },
        { id: 'c12', num: '012', name: 'Hazel Sallow (Veronica)', rarity: 'Common', role: 'Vlogger 1 • Prop Head', img: 'mainpics/DelRosario.jpg', quote: 'Welcome back to another Dubai mukbang!' },
        { id: 'c13', num: '013', name: 'Lloyd Barell (Jordan)', rarity: 'Common', role: 'Vlogger 2 • Shadow Head', img: 'mainpics/Barcenas.jpg', quote: 'Rolling camera on Floor 148!' },
        { id: 'c14', num: '014', name: 'Kyle Tucker (Aleb)', rarity: 'Common', role: 'Vlogger 4 • Shadow Head', img: 'mainpics/Pagarigan.jpg', quote: 'Exploring every corner of the tower.' },
        { id: 'c15', num: '015', name: 'Lydia Phileo (Charlyn)', rarity: 'Common', role: 'Host 1 • Prop Head', img: 'mainpics/Tesoro.jpg', quote: 'Welcome to the Christmas Meet & Greet!' },
        { id: 'c16', num: '016', name: 'Ace Rosehearts (Alyana)', rarity: 'Common', role: 'Host 2 • Research Head', img: 'mainpics/Pinpin.jpg', quote: 'Give it up for our celebrity guests!' },
        { id: 'c17', num: '017', name: 'Bobby Dridger (Eldrige)', rarity: 'Common', role: 'Security Guard 1 • Tech Head', img: 'mainpics/Operana.jpg', quote: 'Perimeter secure, all clear.' },
        { id: 'c18', num: '018', name: 'Vollow (Ethan)', rarity: 'Common', role: 'Security Guard 2 • Shadow', img: 'mainpics/Sevilla.jpg', quote: 'Watching every exit.' },
        { id: 'c19', num: '019', name: 'Officer Ryo (Ezekiel)', rarity: 'Common', role: 'Police Officer 1 • Shadow', img: 'mainpics/SanAndres.jpg', quote: 'Lockdown protocol initiated.' },
        { id: 'c20', num: '020', name: 'Officer Theo (Roberto)', rarity: 'Common', role: 'Police Officer 2 • Choreo', img: 'mainpics/Gapasin.jpg', quote: 'Keep the crowd moving safely!' },
        { id: 'c21', num: '021', name: 'Absolute Solver: Cyn', rarity: 'Mythic', role: 'Secret Anomaly • [NULL]', img: 'otherpics/Cyn.jpg', quote: 'Giggle. Did you think you could collect me?' },
        { id: 'c22', num: '022', name: 'Leonhard Euler', rarity: 'Mythic', role: 'VIP Math Legend • e^(iπ)+1=0', img: 'otherpics/euler.jpg', quote: 'Mathematics is the queen of the sciences.' },
        { id: 'c23', num: '023', name: 'Johanna Mitchel De Guzman', rarity: 'Rare', role: 'Grade 7 – Psalms • Cast & Crew', img: 'mainpics/DeGuzman.jpg', quote: 'Standing strong together in faith!' },
        { id: 'c24', num: '024', name: 'Carlaine Missha Kaera Mallari', rarity: 'Rare', role: 'Grade 7 – Psalms • Choreo & Cast', img: 'mainpics/Mallari.jpg', quote: 'Every step synchronized for December 17!' },
        { id: 'c25', num: '025', name: 'Shekinah Chloe San Agustin', rarity: 'Rare', role: 'Grade 7 – Psalms • Choir & Cast', img: 'mainpics/SanAgustin.jpg', quote: 'Lifting our voices above the skyline!' },
        { id: 'c26', num: '026', name: 'Precious Jade Tridanio', rarity: 'Rare', role: 'Grade 7 – Psalms • Stage Crew', img: 'mainpics/Tridanio.jpg', quote: 'Behind every scene is a prayer and a plan.' },
        { id: 'c27', num: '027', name: 'Psalmist Shadow & Tech Unit', rarity: 'Common', role: 'Backstage • Sound & Rigging', img: 'mainpics/AFCS.jpg', quote: 'Cues primed, mics hot, lights ready!' },
        { id: 'c28', num: '028', name: 'Psalmist Ensemble Chorus', rarity: 'Common', role: 'Grade 7 – Psalms • Full Cast', img: 'mainpics/AFCS.jpg', quote: 'Twenty-six voices, one Cornerstone!' },
        { id: 'c29', num: '029', name: 'LeBron James', rarity: 'Mythic', role: 'VIP Guest • 4× NBA Champion', img: 'otherpics/Lebron.jpg', quote: 'Strive for greatness, Grade 7 – Psalms!' },
        { id: 'c30', num: '030', name: 'Kawhi Leonard', rarity: 'Epic', role: 'VIP Alter-Ego • The Klaw', img: 'otherpics/Kawhi.jpg', quote: 'Board man gets paid. Lockdown defense!' },
        { id: 'c31', num: '031', name: 'Stephen Curry', rarity: 'Mythic', role: 'VIP Guest • All-Time 3PT King', img: 'otherpics/Curry.jpg', quote: 'From the Burj Khalifa logo... BANG!' },
        { id: 'c32', num: '032', name: 'Michael Jordan', rarity: 'Mythic', role: 'VIP Alter-Ego • His Airness (6×)', img: 'otherpics/Jordan.jpg', quote: 'Limits, like fears, are often just an illusion.' },
        { id: 'c33', num: '033', name: 'Albert Einstein', rarity: 'Mythic', role: 'VIP Guest • E = mc²', img: 'otherpics/Einstein.jpg', quote: 'Imagination is more important than knowledge.' },
        { id: 'c34', num: '034', name: 'Alexander Hamilton', rarity: 'Epic', role: 'VIP Guest • Founding Father', img: 'otherpics/Hamilton.jpg', quote: 'I am not throwing away my shot!' },
        { id: 'c35', num: '035', name: 'Serial Designation N', rarity: 'Epic', role: 'VIP Guest • Disassembly Drone', img: 'otherpics/N.jpg', quote: 'I love doing anything—especially biscuits!' },
        { id: 'c36', num: '036', name: 'Doggie & Zoink', rarity: 'Mythic', role: 'VIP Legends • Grief & Tidal Wave', img: 'otherpics/Doggie.jpg', quote: '4× wave speed locked in—GG!' },
        { id: 'c37', num: '037', name: 'Nikola Tesla & Gauss', rarity: 'Mythic', role: 'VIP Legends • 3-6-9 & Symmetry', img: 'otherpics/Tesla.jpg', quote: 'Energy, frequency, and vibration!' },
        { id: 'c38', num: '038', name: 'Sir Isaac Newton', rarity: 'Epic', role: 'VIP Alter-Ego • Gravity Apple', img: 'otherpics/Newton.jpg', quote: 'Every action has an equal and opposite reaction.' },
        { id: 'c39', num: '039', name: 'Jennah’s Steel Crowbar', rarity: 'Epic', role: 'Secret Relic • HEV Mark IV', img: 'otherpics/Crowbar.jpg', quote: '*CLANG!* Zero words, 100% problem solving.' },
        { id: 'c40', num: '040', name: 'The Cornerstone Key', rarity: 'Mythic', role: 'Psalms 118:22 • Floor 163 Relic', img: 'mainpics/AFCS.jpg', quote: 'The stone the builders rejected has become the cornerstone.' }
    ];

    const RARITY_CONFIG = {
        Common: { weight: 60, color: '#94a3b8', dupCoins: 25 },
        Rare:   { weight: 28, color: '#38bdf8', dupCoins: 50 },
        Epic:   { weight: 10, color: '#c084fc', dupCoins: 100 },
        Mythic: { weight: 2,  color: '#facc15', dupCoins: 250 }
    };

    const PACK_COST = 400;

    if (localStorage.getItem('afcs_coins') === null) {
        localStorage.setItem('afcs_coins', '150');
    }

    function getCoins() {
        return Number(localStorage.getItem('afcs_coins') || '0');
    }

    function setCoins(val) {
        localStorage.setItem('afcs_coins', String(Math.max(0, val)));
    }

    function getOwnedMap() {
        try {
            return JSON.parse(localStorage.getItem('afcs_tcg_owned') || '{}');
        } catch (_) {
            return {};
        }
    }

    function saveOwnedMap(map) {
        localStorage.setItem('afcs_tcg_owned', JSON.stringify(map));
    }

    function pickRandomCard() {
        const totalW = CARD_CATALOG.reduce((sum, c) => sum + (RARITY_CONFIG[c.rarity]?.weight || 10), 0);
        let roll = Math.random() * totalW;
        for (const card of CARD_CATALOG) {
            roll -= (RARITY_CONFIG[card.rarity]?.weight || 10);
            if (roll <= 0) return card;
        }
        return CARD_CATALOG[0];
    }

    function addCards(...newEntries) {
        newEntries.flat().forEach(entry => {
            if (!entry || !entry.name) return;
            const cleanName = String(entry.name).trim();
            if (CARD_CATALOG.some(c => c.name.toLowerCase() === cleanName.toLowerCase())) return;

            const nextIdx = CARD_CATALOG.length + 1;
            const rawRarity = String(entry.rarity || 'Rare').trim().toLowerCase();
            const rarity = rawRarity === 'mythic' ? 'Mythic'
            : rawRarity === 'epic' ? 'Epic'
            : rawRarity === 'common' ? 'Common'
            : 'Rare';

            CARD_CATALOG.push({
                id: entry.id || `c${String(nextIdx).padStart(3, '0')}`,
                num: entry.num || String(nextIdx).padStart(3, '0'),
                name: cleanName,
                rarity,
                role: entry.role || 'Grade 7 – Psalms • Special Edition',
                img: entry.img || 'mainpics/AFCS.jpg',
                quote: entry.quote || 'We rise because Jesus Christ is our Cornerstone.'
            });
        });
    }

    window.addTradingCards = addCards;

    window.AFCS_TCG = {
        catalog: CARD_CATALOG,
        rarities: RARITY_CONFIG,
        packCost: PACK_COST,
        getCoins,
        setCoins,
        getOwnedMap,
        saveOwnedMap,
        pickRandomCard,
        addCards
    };
}
function startTradingCardBinderUI() {
    const tcg = window.AFCS_TCG;
    if (!tcg) return;
    function resolveCardVisual(card) {
        const rosterMatchKeys = {
            c01: 'arles',
            c02: 'eulogio',
            c03: 'abrena',
            c04: 'amadora',
            c05: 'angeles',
            c06: 'dela cruz',
            c07: 'ibarra',
            c08: 'tulaylay',
            c09: 'uba',
            c10: 'tan',
            c11: 'mantal',
            c12: 'del rosario',
            c13: 'barcenas',
            c14: 'pagarigan',
            c15: 'tesoro',
            c16: 'pinpin',
            c17: 'opera',
            c18: 'sevilla',
            c19: 'san andres',
            c20: 'gapasin',
            c23: 'de guzman',
            c24: 'mallari',
            c25: 'san agustin',
            c26: 'tridanio'
        };
        const clean = card.name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
        const initials = ((clean.at(0)?.charAt(0) || '') + (clean.at(-1)?.charAt(0) || '')).toUpperCase();
        const fallbackHtml = `<div class="monogram-avatar" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;">${initials}</div>`;
        const key = rosterMatchKeys[card.id];
        if (key) {
            const match = Array.from(document.querySelectorAll('.PeoplePics')).find(el => {
                const txt = (el.querySelector('.overlay-text')?.textContent || '').toLowerCase();
                return txt.includes(key);
            });

            if (match) {
                const domImg = match.querySelector('img');
                const isMissing = match.classList.contains('is-missing-photo') || !domImg || domImg.style.display === 'none';
                if (!isMissing) {
                    const liveSrc = domImg.getAttribute('src') || domImg.dataset.src;
                    if (liveSrc) {
                        return `<img src="${liveSrc}" alt="${card.name}" onerror="this.outerHTML='${fallbackHtml.replace(/"/g, '&quot;')}'">`;
                    }
                }
            }
            return fallbackHtml;
        }

        return `<img src="${card.img}" alt="${card.name}" onerror="this.outerHTML='${fallbackHtml.replace(/"/g, '&quot;')}'">`;
    }
    const modal = document.createElement('div');
    modal.className = 'tcg-modal-overlay';
    modal.innerHTML = `
        <div class="tcg-modal-card">
            <div class="tcg-header">
                <div>
                    <span class="tcg-badge">🃏 PSALMS 2026 COLLECTIBLE BINDER</span>
                    <h2 class="tcg-title">Beyond The Manger TCG</h2>
                </div>
                <div class="tcg-header-right">
                    <span class="tcg-coin-pill">🪙 <strong id="tcgCoinCount">0</strong> AFCS Coins</span>
                    <button type="button" class="tcg-close-btn" id="tcgCloseBtn">&times;</button>
                </div>
            </div>

            <div class="tcg-pack-bar">
                <div class="tcg-progress-text" id="tcgProgressText">Collected: 0 / ${tcg.catalog.length}</div>
                <button type="button" class="tcg-open-pack-btn" id="tcgBuyPackBtn">✨ Open Booster Pack (${tcg.packCost} 🪙)</button>
            </div>

            <div class="tcg-pack-reveal" id="tcgPackReveal"></div>
            <div class="tcg-binder-grid" id="tcgBinderGrid"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const inspectOverlay = document.createElement('div');
    inspectOverlay.className = 'tcg-inspect-overlay';
    inspectOverlay.innerHTML = `<div class="tcg-inspect-stage" id="tcgInspectStage"></div>`;
    document.body.appendChild(inspectOverlay);

    const coinEl = modal.querySelector('#tcgCoinCount');
    const progressEl = modal.querySelector('#tcgProgressText');
    const buyBtn = modal.querySelector('#tcgBuyPackBtn');
    const revealEl = modal.querySelector('#tcgPackReveal');
    const gridEl = modal.querySelector('#tcgBinderGrid');
    const closeBtn = modal.querySelector('#tcgCloseBtn');
    const inspectStage = inspectOverlay.querySelector('#tcgInspectStage');

    function buildCardHTML(card, count = 1, isNew = false) {
        const rarityLower = card.rarity.toLowerCase();
        return `
            <div class="tcg-card rarity-${rarityLower}" data-card-id="${card.id}">
                <div class="tcg-card-holo"></div>
                <div class="tcg-card-top">
                    <span class="tcg-card-num">#${card.num}</span>
                    <span class="tcg-card-rarity">${card.rarity}</span>
                </div>
                 <div class="tcg-card-art">
                    ${resolveCardVisual(card)}
                </div>
                <div class="tcg-card-name">${card.name}</div>
                <div class="tcg-card-role">${card.role}</div>
                <div class="tcg-card-quote">"${card.quote}"</div>
                <div class="tcg-card-foot">
                    ${isNew ? '<span class="tcg-new-tag">NEW!</span>' : `<span>Owned: ×${count}</span>`}
                </div>
            </div>
        `;
    }

    function openCardInspector(card, count) {
        inspectStage.innerHTML = buildCardHTML(card, count, false);
        const bigCard = inspectStage.querySelector('.tcg-card');
        bigCard.classList.add('is-inspected');
        inspectOverlay.classList.add('active');

        bigCard.addEventListener('pointermove', (e) => {
            const rect = bigCard.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width;
            const ny = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - ny) * 26;
            const ry = (nx - 0.5) * 26;
            bigCard.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.04)`;
            bigCard.style.setProperty('--holo-x', `${(nx * 100).toFixed(1)}%`);
            bigCard.style.setProperty('--holo-y', `${(ny * 100).toFixed(1)}%`);
        });

        bigCard.addEventListener('pointerleave', () => {
            bigCard.style.transform = '';
        });

        playBeep(659.25, 0.08, 'triangle', 0.045);
    }

    inspectOverlay.addEventListener('click', (e) => {
        if (e.target === inspectOverlay) inspectOverlay.classList.remove('active');
    });

    function renderBinder() {
        const coins = tcg.getCoins();
        const owned = tcg.getOwnedMap();
        const unlockedCount = tcg.catalog.filter(c => (owned[c.id] || 0) > 0).length;

        coinEl.textContent = String(coins);
        progressEl.textContent = `Collected: ${unlockedCount} / ${tcg.catalog.length} (${Math.round((unlockedCount / tcg.catalog.length) * 100)}%)`;
        buyBtn.disabled = coins < tcg.packCost;
        buyBtn.textContent = coins < tcg.packCost
        ? `Need ${tcg.packCost} 🪙 (Play [NULL] for Coins!)`
        : `✨ Open Booster Pack (${tcg.packCost} 🪙)`;

        gridEl.innerHTML = tcg.catalog.map(card => {
            const count = owned[card.id] || 0;
            if (count > 0) {
                return buildCardHTML(card, count, false);
            }
            return `
                <div class="tcg-card is-locked">
                    <div class="tcg-card-top">
                        <span class="tcg-card-num">#${card.num}</span>
                        <span class="tcg-card-rarity">${card.rarity}</span>
                    </div>
                    <div class="tcg-locked-art">?</div>
                    <div class="tcg-card-name">Undiscovered</div>
                    <div class="tcg-card-role">Open packs to unlock</div>
                </div>
            `;
        }).join('');

        gridEl.querySelectorAll('.tcg-card:not(.is-locked)').forEach(el => {
            el.addEventListener('click', () => {
                const c = tcg.catalog.find(item => item.id === el.dataset.cardId);
                if (c) openCardInspector(c, owned[c.id] || 1);
            });
        });
    }

    buyBtn.addEventListener('click', () => {
        const currentCoins = tcg.getCoins();
        if (currentCoins < tcg.packCost) return;

        tcg.setCoins(currentCoins - tcg.packCost);
        const owned = tcg.getOwnedMap();
        const pulls = Array.of(tcg.pickRandomCard(), tcg.pickRandomCard(), tcg.pickRandomCard());
        let refundCoins = 0;

        const pullHTML = pulls.map(card => {
            const prevCount = owned[card.id] || 0;
            const isNew = prevCount === 0;
            owned[card.id] = prevCount + 1;
            if (!isNew) {
                refundCoins += tcg.rarities[card.rarity]?.dupCoins || 10;
            }
            return buildCardHTML(card, owned[card.id], isNew);
        }).join('');

        tcg.saveOwnedMap(owned);
        if (refundCoins > 0) {
            tcg.setCoins(tcg.getCoins() + refundCoins);
        }

        const hasMythic = pulls.some(p => p.rarity === 'Mythic');
        const hasEpic = pulls.some(p => p.rarity === 'Epic');

        revealEl.innerHTML = `
            <div class="tcg-reveal-banner">
                <span>🎉 PACK OPENED! ${refundCoins > 0 ? `(+${refundCoins} 🪙 duplicate bonus)` : ''}</span>
                <button type="button" class="tcg-hide-reveal-btn" id="tcgHideReveal">Hide</button>
            </div>
            <div class="tcg-reveal-row">${pullHTML}</div>
        `;
        revealEl.classList.add('is-visible');

        revealEl.querySelector('#tcgHideReveal').addEventListener('click', () => {
            revealEl.classList.remove('is-visible');
        });

        const rect = buyBtn.getBoundingClientRect();
        const burstColors = hasMythic
        ? ['#facc15', '#fef08a', '#c084fc', '#ffffff']
        : hasEpic
        ? ['#c084fc', '#38bdf8', '#ffffff']
        : ['#38bdf8', '#bae6fd', '#ffffff'];
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, burstColors, hasMythic ? 48 : 26);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        const notes = hasMythic ? Array.of(523.25, 659.25, 783.99, 1046.50, 1318.51) : Array.of(440, 554.37, 659.25);
        notes.forEach((f, idx) => {
            setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 75);
        });

        renderBinder();
    });

    function openBinderModal() {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('cards');
        revealEl.classList.remove('is-visible');
        renderBinder();
        modal.classList.add('active');
        playBeep(587.33, 0.08, 'triangle', 0.04);
    }

    function closeBinderModal() {
        modal.classList.remove('active');
        inspectOverlay.classList.remove('active');
    }

    closeBtn.addEventListener('click', closeBinderModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBinderModal();
    });

    window.openTradingCardBinder = openBinderModal;

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'cards' || val === 'binder' || val === 'tcg') {
                DOM.searchInput.value = '';
                filterCards();
                openBinderModal();
                return true;
            }
            return false;
        });
    }
}
