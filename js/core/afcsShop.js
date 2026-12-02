function startAfcsShopData() {
    window.SHOP_STORAGE_OWNED = 'afcs_shop_owned';
    window.SHOP_STORAGE_EQUIPPED = 'afcs_shop_equipped';
    window.SHOP_STORAGE_CUSTOM_EQ = 'afcs_shop_custom_eq';

    window.SHOP_CATALOG = Array.of(
        {
            id: 'music_default',
            category: 'music',
            icon: '🎶',
            name: 'Song - Default Audio',
            price: 0,
            desc: 'Original site audio configuration.',
            synthNotes: null
        },
        {
            id: 'music_lofi',
            category: 'music',
            icon: '🎹',
            name: 'Song - Lofi Browsing',
            price: 80,
            desc: 'A chill ambient track, for when you don\'t want anything harsh in your music, but prefer some ambience to your browsing experience.',
            src: 'music/lofi.mp3'
        },
        {
            id: 'music_memories',
            category: 'music',
            icon: '🎵',
            name: 'Song - Memories by Maroon 5',
            price: 120,
            desc: 'A nostalgic track that brings back fond memories.',
            src: 'music/memories.mp3'
        },
        {
            id: 'music_dubai',
            category: 'music',
            icon: '🌃',
            name: 'Song - Dubai Midnight',
            price: 140,
            desc: 'Sleek futuristic arpeggio inspired by Dubai at night.',
            src: 'music/dubaiLofi.mp3'
        },
        {
            id: 'music_grief',
            category: 'music',
            icon: '👑',
            name: 'Song - Grief\'s Return',
            price: 140,
            desc: 'Listen to the song that once plagued a streamer for over 2 years. A song that caused grief, but now returns to bring peace.',
            src: 'music/grief.mp3'
        },
        {
            id: 'music_undertale',
            category: 'music',
            icon: '🦴',
            name: 'Song - Save the World (Undertale)',
            price: 180,
            desc: 'The theme that plays when the God of Hyperdeath is at their final form. A song of hope and determination.',
            src: 'music/StW.mp3'
        },
        {
            id: 'music_CMMM',
            category: 'music',
            icon: '👑',
            name: 'Song - Cutie Mew Mew Magic',
            price: 190,
            desc: 'Mew! This the song that Mad Mew Mew listens to whenever she\'s happy or joyful. It\'s also Japanese, Mew!',
            src: 'music/CMMM.mp3'
        },
        {
            id: 'music_Nullscapes',
            category: 'music',
            icon: '👑',
            name: 'Song - Flow by Creo',
            price: 190,
            desc: 'Listen to the song that accompanies the unholy Robot timings of the level Nullscapes. A song that brings chill vibes, even if it\'s accompanied by unholy timings.',
            src: 'music/Nullscapes.mp3'
        },
        {
            id: 'music_solver',
            category: 'music',
            icon: '⬡',
            name: 'Song - Absolute Solver',
            price: 200,
            desc: 'The Music that the Absolute Solver uses to bring power and [NULL] to the world. A song that brings power and peace to [NULL].',
            src: 'music/solver.mp3'
        },
        {
            id: 'music_hamilton',
            category: 'music',
            icon: '🪶',
            name: 'Song - Non-Stop (Broadway)',
            price: 210,
            desc: 'Relentless orchestral hustle for writing like you\'re running out of time.',
            src: 'music/hamilton.mp3'
        },
        {
            id: 'music_epic',
            category: 'music',
            icon: '🔱',
            name: 'Song - Storm of Ithaca (EPIC)',
            price: 210,
            desc: 'Thunderous ocean-voyage anthem worthy of 600 men.',
            src: 'music/epic.mp3'
        },
        {
            id: 'music_deadlocked',
            category: 'music',
            icon: '⚡',
            name: 'Song - Deadlocked (F-777)',
            price: 220,
            desc: 'High-voltage 3x wave bassline straight from RobTop\'s iconic demon.',
            src: 'music/deadlocked.mp3'
        },
        {
            id: 'theme_default',
            category: 'theme',
            icon: '🖥️',
            name: 'Default Theme',
            price: 0,
            desc: 'Standard Beyond The Manger styling.',
            cssVars: ''
        },
        {
            id: 'theme_gold',
            category: 'theme',
            icon: '👑',
            name: 'Theme - Royal Gold',
            price: 120,
            desc: 'Luxurious obsidian & gold accent glow across modals and borders.',
            cssVars: 'body { background-color: #090704 !important; color: #fef3c7 !important; } button, input { border-color: #eab308 !important; }'
        },
        {
            id: 'theme_cyan',
            category: 'theme',
            icon: '✨',
            name: 'Guiding Light Aura',
            price: 150,
            desc: 'Ethereal midnight-cyan theme inspired by Guiding Light.',
            cssVars: 'body { background-color: #030b14 !important; color: #cffafe !important; } button, input { border-color: #22d3ee !important; }'
        },
        {
            id: 'theme_emerald',
            category: 'theme',
            icon: '🌿',
            name: 'Theme - Emerald Skyline',
            price: 160,
            desc: 'Deep forest-emerald atmosphere with crisp mint accents.',
            cssVars: 'body { background-color: #03120c !important; color: #d1fae5 !important; } button, input { border-color: #10b981 !important; }'
        },
        {
            id: 'theme_frost',
            category: 'theme',
            icon: '❄️',
            name: 'Theme - Bethlehem Winter Frost',
            price: 180,
            desc: 'Crisp starlight silver and glacial ice-blue glow.',
            cssVars: 'body { background-color: #06101d !important; color: #e0f2fe !important; } button, input { border-color: #7dd3fc !important; }'
        },
        {
            id: 'theme_sunset',
            category: 'theme',
            icon: '🌇',
            name: 'Theme - Dubai Sunset Mirage',
            price: 190,
            desc: 'Warm desert amber and coral dusk over the Burj Khalifa.',
            cssVars: 'body { background-color: #140805 !important; color: #ffedd5 !important; } button, input { border-color: #f97316 !important; }'
        },
        {
            id: 'theme_rose',
            category: 'theme',
            icon: '🎭',
            name: 'Theme - Velvet Curtain Encore',
            price: 210,
            desc: 'Grand theater-stage burgundy and champagne rose borders.',
            cssVars: 'body { background-color: #14050c !important; color: #ffe4e6 !important; } button, input { border-color: #fb7185 !important; }'
        },
        {
            id: 'theme_crimson',
            category: 'theme',
            icon: '🩸',
            name: 'Solver Crimson Override',
            price: 220,
            desc: 'High-contrast crimson & void black Solver aesthetic.',
            cssVars: 'body { background-color: #0c0306 !important; color: #ffe4e6 !important; } button, input { border-color: #f43f5e !important; }'
        },
        {
            id: 'theme_midnight_purple',
            category: 'theme',
            icon: '🌌',
            name: 'Theme - Copper-9 Void',
            price: 220,
            desc: 'Deep violet glow inspired by Copper-9.',
            cssVars: 'body { background-color: #0b0514 !important; color: #f3e8ff !important; } button, input { border-color: #a855f7 !important; }'
        },
        {
            id: 'theme_matrix',
            category: 'theme',
            icon: '📟',
            name: 'Theme - Terminal Override (01)',
            price: 240,
            desc: 'Retro phosphor-green mainframe terminal aesthetic.',
            cssVars: 'body { background-color: #020a04 !important; color: #bbf7d0 !important; } button, input { border-color: #22c55e !important; }'
        },
        {
            id: 'theme_griefer',
            category: 'theme',
            icon: '👑',
            name: 'Grief\'s Return',
            price: 250,
            desc: 'A red, black, and white theme to showcase GRIEF\'s aesthetic, without the frame perfect clicks..',
            cssVars: ''
        },
        {
            id: 'trail_none',
            category: 'trail',
            icon: '🚫',
            name: 'No Cursor Trail',
            price: 0,
            desc: 'Clean standard pointer with zero particles.',
            trailColor: null
        },
        {
            id: 'trail_cyan',
            category: 'trail',
            icon: '💠',
            name: 'Guiding Light Sparkles',
            price: 100,
            desc: 'Leaves glowing cyan dust wherever your mouse moves.',
            trailColor: '#22d3ee'
        },
        {
            id: 'trail_emerald',
            category: 'trail',
            icon: '🍀',
            name: 'Emerald Spark Trail',
            price: 130,
            desc: 'Leaves vibrant emerald-green embers behind your pointer.',
            trailColor: '#34d399'
        },
        {
            id: 'trail_ice',
            category: 'trail',
            icon: '❄️',
            name: 'Winter Frost Trail',
            price: 140,
            desc: 'Leaves frosty ice-crystal motes as you glide across the screen.',
            trailColor: '#bae6fd'
        },
        {
            id: 'trail_gold',
            category: 'trail',
            icon: '⭐',
            name: 'Cornerstone Gold Stars',
            price: 160,
            desc: 'Leaves golden starlight particles behind your cursor.',
            trailColor: '#fde047'
        },
        {
            id: 'trail_orange',
            category: 'trail',
            icon: '🪛',
            name: 'HEV Hazard Orange Trail',
            price: 170,
            desc: 'Leaves Black Mesa hazard-orange sparks in your wake.',
            trailColor: '#f97316'
        },
        {
            id: 'trail_purple',
            category: 'trail',
            icon: '💜',
            name: 'Absolute Solver Violet Trail',
            price: 180,
            desc: 'Leaves Copper-9 violet energy sparks behind your cursor.',
            trailColor: '#c084fc'
        },
        {
            id: 'trail_Red',
            category: 'trail',
            icon: '🩸',
            name: 'Crimson Trail',
            price: 200,
            desc: 'Leaves glowing crimson dust wherever your mouse moves.',
            trailColor: '#f43f5e'
        },
        {
            id: 'trail_pink',
            category: 'trail',
            icon: '🔥',
            name: 'Doggie Wave Magenta Trail',
            price: 220,
            desc: 'Leaves 4x speed neon-magenta wave sparks wherever you aim.',
            trailColor: '#ff00dd'
        },
        {
            id: 'trail_Cyn',
            category: 'trail',
            icon: '⬡',
            name: 'Cyn\'s Trail',
            price: 250,
            desc: 'Leaves the blood of innocent Worker Drones wherever your mouse moves..',
            trailColor: '#000000'
        },
        {
            id: 'fx_frost_clicks',
            category: 'effect',
            icon: '❄️',
            name: 'Bethlehem Starlight Clicks',
            price: 260,
            desc: 'Equippable cosmetic effect: every click bursts in glacial cyan & silver stars.',
            multiToggle: true
        },
        {
            id: 'fx_midas_clicks',
            category: 'effect',
            icon: '🪙',
            name: 'Golden Midas Click Burst',
            price: 300,
            desc: 'Equippable cosmetic effect: every click erupts in 24K gold coins & chimes.',
            multiToggle: true
        },
        {
            id: 'fx_solver_clicks',
            category: 'effect',
            icon: '⬡',
            name: 'Solver Glitch Click Burst',
            price: 340,
            desc: 'Equippable cosmetic effect: every click detonates purple-gold [NULL] sparks.',
            multiToggle: true
        },
        {
            id: 'tcg_booster_3',
            category: 'TCG',
            icon: '🃏',
            name: 'TCG Booster Pack (3 Cards)',
            price: 400,
            desc: 'Repeatable pack! Pull 3 random Cast & Crew cards straight into your TCG Binder.',
            repeatable: true
        },
        {
            id: 'tcg_prismatic_pack',
            category: 'TCG',
            icon: '💎',
            name: 'Prismatic Foil TCG Pack',
            price: 750,
            desc: 'Repeatable premium pack! Pull 3 cards with a guaranteed Mythic/Epic card.',
            repeatable: true
        },
        {
            id: 'tcg_foil_sleeves',
            category: 'TCG',
            icon: '✨',
            name: 'Holographic TCG Binder Sleeves',
            price: 280,
            desc: 'Equippable cosmetic: wraps every card in your TCG Binder in iridescent foil.',
            multiToggle: true
        },
        {
            id: 'badge_none',
            category: 'badge',
            icon: '🏷️',
            name: 'No Equipped Title',
            price: 0,
            desc: 'Hide equipped title tag.',
            badgeText: ''
        },
        {
            id: 'badge_psalms',
            category: 'badge',
            icon: '📖',
            name: 'Grade 7 – Psalms',
            price: 75,
            desc: 'Displays [📖 Grade 7 – Psalms] proudly on your HUD.',
            badgeText: '📖 Grade 7 – Psalms'
        },
        {
            id: 'badge_cornerstone',
            category: 'badge',
            icon: '⛪',
            name: 'Psalms 118:22 Cornerstone',
            price: 90,
            desc: 'Displays [⛪ Cornerstone] beside your HUD.',
            badgeText: '⛪ Cornerstone'
        },
        {
            id: 'badge_burj',
            category: 'badge',
            icon: '🏙️',
            name: 'Floor 163 Survivor',
            price: 140,
            desc: 'Awarded to brave climbers who conquered the Burj Khalifa lockdown.',
            badgeText: '🏙️ Floor 163 Survivor'
        },
        {
            id: 'badge_collector',
            category: 'badge',
            icon: '🃏',
            name: 'TCG Master Collector',
            price: 220,
            desc: 'Shows off your dedication to completing the 40-card Psalms Binder.',
            badgeText: '🃏 TCG Collector'
        },
        {
            id: 'badge_grandmaster',
            category: 'badge',
            icon: '♟️',
            name: '2823 Grandmaster',
            price: 260,
            desc: 'Tactical title inspired by Kei Boberx and the Chess.com Bot Gauntlet.',
            badgeText: '♟️ 2823 Grandmaster'
        },
        {
            id: 'badge_griefer',
            category: 'badge',
            icon: '🔥',
            name: 'Grief Verifier (80%)',
            price: 280,
            desc: 'Honors the relentless 2-year verification grind.',
            badgeText: '🔥 Grief Verifier'
        },
        {
            id: 'badge_pacifist',
            category: 'badge',
            icon: '❤️',
            name: 'Determined SOUL',
            price: 300,
            desc: 'For players who faced Cyn\'s [NULL] barrage and refused to yield.',
            badgeText: '❤️ Determined SOUL'
        },
        {
            id: 'badge_architect',
            category: 'badge',
            icon: '📐',
            name: 'Three Architects',
            price: 320,
            desc: 'Prestigious title honoring Euler, Gauss, and the Three Architects.',
            badgeText: '📐 Three Architects'
        },
        {
            id: 'badge_solver',
            category: 'badge',
            icon: '⬡',
            name: 'Title: Absolute Solver Host',
            price: 350,
            desc: 'Equippable purple-gold glitched title badge from Copper 9.',
            badgeText: '⬡ Solver Host'
        },
        {
            id: 'badge_king',
            category: 'badge',
            icon: '🏆',
            name: 'Undisputed GD King',
            price: 350,
            desc: 'Prestigious badge for leaderboard champions.',
            badgeText: '🏆 Undisputed King'
        },
        {
            id: 'badge_billionaire',
            category: 'badge',
            icon: '💎',
            name: 'AFCS Coin Mogul',
            price: 500,
            desc: 'Ultimate flex badge for high rollers of the Burj Sky Casino.',
            badgeText: '💎 AFCS Mogul'
        },
        {
            id: 'fx_archive_glow',
            category: 'fx',
            icon: '✨',
            name: 'Add Glow (Celestial Aura)',
            price: 500,
            desc: 'Infuses every glassmorphic Archive entry and stage portrait with a radiant golden-cyan aura.'
        }
    );
    window.shopGetOwned = function () {
        try {
            const raw = JSON.parse(localStorage.getItem(window.SHOP_STORAGE_OWNED) || '[]');
            const defaults = Array.of('music_default', 'theme_default', 'trail_none', 'badge_none');
            const merged = Array.isArray(raw) ? raw.slice() : Array.of();
            defaults.forEach(d => {
                if (!merged.includes(d)) merged.push(d);
            });
            return merged;
        } catch (e) {
            return Array.of('music_default', 'theme_default', 'trail_none', 'badge_none');
        }
    };
    window.shopGetEquipped = function () {
        try {
            const raw = JSON.parse(localStorage.getItem(window.SHOP_STORAGE_EQUIPPED) || '{}');
            return {
                music: raw.music || 'music_default',
                theme: raw.theme || 'theme_default',
                trail: raw.trail || 'trail_none',
                badge: raw.badge || 'badge_none'
            };
        } catch (e) {
            return { music: 'music_default', theme: 'theme_default', trail: 'trail_none', badge: 'badge_none' };
        }
    };
    window.shopGetCustomEquipped = function () {
        try {
            const raw = JSON.parse(localStorage.getItem(window.SHOP_STORAGE_CUSTOM_EQ) || '[]');
            return Array.isArray(raw) ? raw : Array.of();
        } catch (e) {
            return Array.of();
        }
    };
    window.registerShopItem = function (item) {
        if (!item || !item.id || !item.category) return;
        const idx = window.SHOP_CATALOG.findIndex(x => x.id === item.id);
        if (idx >= 0) window.SHOP_CATALOG[idx] = item;
        else window.SHOP_CATALOG.push(item);
    };
}
function startAfcsShopEffects() {
    window.SHOP_RUNTIME = {
        musicTimer: null,
        audioCtx: null,
        htmlAudio: null,
        defaultBgmRef: null,
        playHooked: false,
        noteIdx: 0,
        trailBound: false,
        trailColor: null,
        lastSpark: 0,
        trackedAudios: new Set(),
        previewAudio: null,
        previewTimer: null,
        previewId: null,
        midasBound: false
    };

    window.shopSyncCustomCosmetics = function () {
        const list = typeof window.shopGetCustomEquipped === 'function' ? window.shopGetCustomEquipped() : [];
        document.body.classList.toggle('shop-tcg-foil-sleeves', list.includes('tcg_foil_sleeves'));
    };

    window.shopToggleCustomCosmetic = function (itemId) {
        const list = typeof window.shopGetCustomEquipped === 'function' ? window.shopGetCustomEquipped() : [];
        const idx = list.indexOf(itemId);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(itemId);
        localStorage.setItem(window.SHOP_STORAGE_CUSTOM_EQ || 'afcs_shop_custom_eq', JSON.stringify(list));
        window.shopSyncCustomCosmetics();
    };

    window.shopHookAudioPlay = function () {
        const rt = window.SHOP_RUNTIME;
        if (rt.playHooked) return;
        rt.playHooked = true;

        const origPlay = HTMLAudioElement.prototype.play;
        HTMLAudioElement.prototype.play = function (...args) {
            const src = String(this.currentSrc || this.src || '').toLowerCase();
            const isShopTrack = (this === window.SHOP_RUNTIME.htmlAudio);
            if (!isShopTrack && src.includes('praise')) {
                window.SHOP_RUNTIME.defaultBgmRef = this;
                const eq = window.shopGetEquipped();
                if (eq.music !== 'music_default') {
                    this.pause();
                    this.muted = true;
                    this.currentTime = 0;
                    return Promise.resolve();
                }
            }
            return origPlay.apply(this, args);
        };

        document.addEventListener('play', (e) => {
            const target = e.target;
            if (!(target instanceof HTMLAudioElement)) return;
            const src = String(target.currentSrc || target.src || '').toLowerCase();
            if (target !== window.SHOP_RUNTIME.htmlAudio && src.includes('praise')) {
                window.SHOP_RUNTIME.defaultBgmRef = target;
                const eq = window.shopGetEquipped();
                if (eq.music !== 'music_default') {
                    target.pause();
                    target.muted = true;
                }
            }
        }, true);
    };

    window.shopToggleDefaultBgm = function (shouldPlay) {
        const rt = window.SHOP_RUNTIME;
        const candidates = new Set([
            ...document.querySelectorAll('audio'),
            ...(rt.trackedAudios || [])
        ]);
        if (rt.defaultBgmRef) candidates.add(rt.defaultBgmRef);
        if (typeof STATE !== 'undefined') {
            [STATE.bgm, STATE.musicAudio, STATE.audio].forEach(a => { if (a) candidates.add(a); });
        }

        candidates.forEach(a => {
            if (!a || a === rt.htmlAudio || a === rt.previewAudio) return;
            if (shouldPlay) {
                a.muted = false;
                a.volume = window.shopGetMusicVolume();
                a.play().catch(() => {});
            } else {
                a.pause();
                a.muted = true;
            }
        });
    };

    window.shopGetMusicVolume = function () {
        if (typeof STATE !== 'undefined') {
            const master = typeof STATE.masterVol === 'number' ? STATE.masterVol : (typeof STATE.masterVolume === 'number' ? STATE.masterVolume : 1);
            const music = typeof STATE.musicVol === 'number' ? STATE.musicVol : (typeof STATE.musicVolume === 'number' ? STATE.musicVolume : 0.5);
            return Math.max(0, Math.min(1, master * music));
        }
        const mSlider = document.querySelector('input[id*="master" i][type="range"]');
        const bSlider = document.querySelector('input[id*="music" i][type="range"]');
        const mVal = mSlider ? parseFloat(mSlider.value) / (parseFloat(mSlider.max) || 1) : 1;
        const bVal = bSlider ? parseFloat(bSlider.value) / (parseFloat(bSlider.max) || 1) : 0.5;
        return Math.max(0, Math.min(1, mVal * bVal));
    };

    window.shopRefreshMusicVolume = function () {
        const rt = window.SHOP_RUNTIME;
        if (rt.htmlAudio) {
            rt.htmlAudio.volume = window.shopGetMusicVolume();
        }
    };

    window.shopStopMusic = function () {
        const rt = window.SHOP_RUNTIME;
        if (rt.musicTimer) clearInterval(rt.musicTimer);
        rt.musicTimer = null;
        if (rt.htmlAudio) {
            rt.htmlAudio.pause();
            rt.htmlAudio.src = '';
            rt.htmlAudio = null;
        }
    };

    window.shopStopPreview = function (resumeEquipped = true) {
        const rt = window.SHOP_RUNTIME;
        if (rt.previewTimer) clearTimeout(rt.previewTimer);
        rt.previewTimer = null;
        if (rt.previewAudio) {
            rt.previewAudio.pause();
            rt.previewAudio.src = '';
            rt.previewAudio = null;
        }
        const wasPreviewing = rt.previewId !== null;
        rt.previewId = null;

        if (wasPreviewing && resumeEquipped) {
            const eq = window.shopGetEquipped();
            const item = window.SHOP_CATALOG.find(x => x.id === eq.music);
            window.shopApplyMusic(item);
        }
    };

    window.shopPreviewMusic = function (itemId) {
        const rt = window.SHOP_RUNTIME;
        if (rt.previewId === itemId) {
            window.shopStopPreview(true);
            if (document.getElementById('afcs-shop-modal')) window.openAfcsShop(window.SHOP_ACTIVE_TAB);
            return;
        }

        window.shopStopPreview(false);
        const item = window.SHOP_CATALOG.find(x => x.id === itemId);
        if (!item || !item.src) return;

        window.shopStopMusic();
        window.shopToggleDefaultBgm(false);

        const audio = new Audio(item.src);
        audio.volume = window.shopGetMusicVolume();
        rt.previewAudio = audio;
        rt.previewId = itemId;

        audio.play().catch(() => {});

        rt.previewTimer = setTimeout(() => {
            window.shopStopPreview(true);
            if (document.getElementById('afcs-shop-modal')) window.openAfcsShop(window.SHOP_ACTIVE_TAB);
        }, 5000);

        if (document.getElementById('afcs-shop-modal')) window.openAfcsShop(window.SHOP_ACTIVE_TAB);
    };

    window.shopSyncThemePill = function () {
        const pill = document.querySelector('.theme-mode-pill');
        if (!pill) return;

        const isGriefActive = document.body.classList.contains('theme-griefer');
        if (isGriefActive) {
            pill.classList.remove('is-blue', 'is-red', 'is-neon', 'is-doomsday', 'is-faithian', 'is-hamilton', 'is-epic', 'is-murderdrones');
            pill.classList.add('is-griefer', 'is-unlocked');
            pill.style.display = 'inline-flex';
            pill.textContent = '👑 Theme: Grief\'s Return ⇄';
        } else {
            pill.classList.remove('is-griefer');
        }
    };

    window.shopApplyMusic = function (item) {
        window.shopHookAudioPlay();
        window.shopStopMusic();
        if (!item || item.id === 'music_default') {
            window.shopToggleDefaultBgm(true);
            return;
        }

        window.shopToggleDefaultBgm(false);

        if (item.src) {
            const audio = new Audio(item.src);
            audio.loop = true;
            audio.volume = window.shopGetMusicVolume();
            window.SHOP_RUNTIME.htmlAudio = audio;
            const tryPlay = () => {
                if (window.SHOP_RUNTIME.htmlAudio === audio) {
                    window.shopToggleDefaultBgm(false);
                    audio.play().catch(() => {});
                }
            };
            tryPlay();
            window.addEventListener('pointerdown', tryPlay, { once: true });
            return;
        }

        if (!Array.isArray(item.synthNotes) || item.synthNotes.length === 0) return;

        const rt = window.SHOP_RUNTIME;
        rt.noteIdx = 0;
        rt.musicTimer = setInterval(() => {
            if (document.hidden) return;
            window.shopToggleDefaultBgm(false);
            const vol = window.shopGetMusicVolume() * 0.06;
            if (vol <= 0.0002) return;
            try {
                if (!rt.audioCtx) {
                    const Ctx = window.AudioContext || window.webkitAudioContext;
                    if (Ctx) rt.audioCtx = new Ctx();
                }
                if (!rt.audioCtx) return;
                if (rt.audioCtx.state === 'suspended') rt.audioCtx.resume();
                const freq = item.synthNotes.at(rt.noteIdx % item.synthNotes.length);
                rt.noteIdx++;
                const osc = rt.audioCtx.createOscillator();
                const gain = rt.audioCtx.createGain();
                osc.type = item.wave || 'sine';
                osc.frequency.setValueAtTime(freq, rt.audioCtx.currentTime);
                gain.gain.setValueAtTime(vol, rt.audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, rt.audioCtx.currentTime + (item.tempoMs || 400) / 1000);
                osc.connect(gain);
                gain.connect(rt.audioCtx.destination);
                osc.start();
                osc.stop(rt.audioCtx.currentTime + (item.tempoMs || 400) / 1000);
            } catch (e) {}
        }, item.tempoMs || 420);
    };
    function syncArchiveGlowEffect() {
        try {
            const owned = JSON.parse(localStorage.getItem('afcs_shop_owned') || '[]');
            const eq = JSON.parse(localStorage.getItem('afcs_shop_equipped') || '{}');
            const hasGlow = Array.isArray(owned) && owned.includes('fx_archive_glow');
            const isDisabled = eq && eq.fx_archive_glow === false;
            document.body.classList.toggle('archives-celestial-glow', hasGlow && !isDisabled);
        } catch (_) {}
    }
    window.shopSyncGriefClasses = function () {
        const eq = window.shopGetEquipped();
        const isGriefEquipped = eq.theme === 'theme_griefer';

        document.body.classList.toggle('grief-highlights-active', isGriefEquipped);
        if (!isGriefEquipped && document.body.classList.contains('theme-griefer')) {
            document.body.classList.remove('theme-griefer');
            if (typeof window.applyTheme === 'function') {
                window.applyTheme('blue', true);
            }
        }
        if (typeof window.syncThemePill === 'function') window.syncThemePill();
    };
    window.shopApplyTheme = function (item) {
        if (item && item.id === 'theme_griefer') {
            if (typeof window.applyTheme === 'function') {
                window.applyTheme('griefer');
            }
        } else if (item && item.id !== 'theme_griefer') {
            if (document.body.classList.contains('theme-griefer') && typeof window.applyTheme === 'function') {
                window.applyTheme('blue');
            }
        }
        window.shopSyncGriefClasses();
        let styleEl = document.getElementById('afcs-shop-theme-style');
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = 'afcs-shop-theme-style';
            document.head.appendChild(styleEl);
        }
        styleEl.textContent = (item && item.cssVars) ? item.cssVars : '';
        if (!window.SHOP_RUNTIME.themeObserver) {
            const obs = new MutationObserver(() => {
                const eq = window.shopGetEquipped();
                document.body.classList.toggle('grief-highlights-active', eq.theme === 'theme_griefer');
            });
            obs.observe(document.body, { attributes: true, attributeFilter: Array.of('class') });
            window.SHOP_RUNTIME.themeObserver = obs;
        }
    };
    window.shopApplyTrail = function (item) {
        const rt = window.SHOP_RUNTIME;
        rt.trailColor = item ? item.trailColor : null;
        if (rt.trailBound) return;
        rt.trailBound = true;
        window.addEventListener('mousemove', e => {
            if (!rt.trailColor) return;
            const now = performance.now();
            if (now - rt.lastSpark < 45) return;
            rt.lastSpark = now;
            const dot = document.createElement('div');
            dot.style.cssText = 'position:fixed;left:' + e.clientX + 'px;top:' + e.clientY + 'px;width:7px;height:7px;border-radius:50%;background:' + rt.trailColor + ';box-shadow:0 0 8px ' + rt.trailColor + ';pointer-events:none;z-index:99997;transform:translate(-50%,-50%);transition:opacity 0.45s,transform 0.45s;';
            document.body.appendChild(dot);
            requestAnimationFrame(() => {
                dot.style.opacity = '0';
                dot.style.transform = 'translate(-50%,-18px) scale(0.3)';
            });
            setTimeout(() => dot.remove(), 460);
        });
    };
    window.shopApplyBadge = function (item) {
        let badgeEl = document.getElementById('afcs-equipped-title-pill');
        if (!item || !item.badgeText) {
            if (badgeEl) badgeEl.remove();
            return;
        }
        if (!badgeEl) {
            badgeEl = document.createElement('div');
            badgeEl.id = 'afcs-equipped-title-pill';
            badgeEl.style.cssText = 'position:fixed;left:14px;top:218px;background:rgba(15,23,42,0.92);color:#fde047;border:1px solid #eab308;border-radius:999px;padding:4px 10px;font-size:0.75rem;font-weight:800;z-index:1;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,0.4);';
            document.body.appendChild(badgeEl);
        }
        badgeEl.textContent = item.badgeText;
    };
    window.shopSyncAllEquipped = function () {
        window.shopHookAudioPlay();
        window.shopSyncCustomCosmetics();
        const eq = window.shopGetEquipped();
        const findItem = id => window.SHOP_CATALOG.find(x => x.id === id);
        window.shopApplyMusic(findItem(eq.music));
        window.shopApplyTheme(findItem(eq.theme));
        window.shopApplyTrail(findItem(eq.trail));
        window.shopApplyBadge(findItem(eq.badge));
    };
    if (!window.SHOP_RUNTIME.midasBound) {
        window.SHOP_RUNTIME.midasBound = true;
        window.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            const list = typeof window.shopGetCustomEquipped === 'function' ? window.shopGetCustomEquipped() : [];
            if (list.includes('fx_midas_clicks')) {
                if (typeof spawnBurst === 'function') {
                    spawnBurst(e.clientX, e.clientY, ['#facc15', '#fde047', '#f59e0b', '#ffffff'], 18);
                }
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                if (typeof playBeep === 'function') playBeep(1318.51, 0.06, 'sine', 0.03);
            }
            if (list.includes('fx_solver_clicks')) {
                if (typeof spawnBurst === 'function') {
                    spawnBurst(e.clientX, e.clientY, ['#c084fc', '#facc15', '#a855f7', '#ffffff'], 18);
                }
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                if (typeof playBeep === 'function') playBeep(880, 0.05, 'sawtooth', 0.025);
            }
            if (list.includes('fx_frost_clicks')) {
                if (typeof spawnBurst === 'function') {
                    spawnBurst(e.clientX, e.clientY, ['#bae6fd', '#38bdf8', '#e0f2fe', '#ffffff'], 18);
                }
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                if (typeof playBeep === 'function') playBeep(1567.98, 0.06, 'triangle', 0.025);
            }
        }, { passive: true });
    }
    document.addEventListener('input', e => {
        if (e.target && e.target.type === 'range') {
            const eq = window.shopGetEquipped();
            if (eq.music !== 'music_default') {
                window.shopToggleDefaultBgm(false);
                window.shopRefreshMusicVolume();
            }
        }
    });
}
function startAfcsShopUI() {
    window.SHOP_ACTIVE_TAB = 'all';

    window.shopBuyOrEquip = function (itemId) {
        window.shopStopPreview(false);
        const item = window.SHOP_CATALOG.find(x => x.id === itemId);
        if (!item) return;

        const owned = window.shopGetOwned();
        const equipped = window.shopGetEquipped();
        const isRepeatable = Boolean(item.repeatable);
        const isMultiToggle = Boolean(item.multiToggle);

        if (!owned.includes(item.id) || isRepeatable) {
            const coins = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
            if (coins < item.price) {
                const msg = document.getElementById('shop-status-msg');
                if (msg) {
                    msg.textContent = '❌ Not enough AFCS Coins! Play Arcade mini-games to earn more.';
                    msg.style.color = '#f87171';
                }
                return;
            }
            const nextBal = coins - item.price;
            localStorage.setItem('afcs_coins', String(nextBal));
            const hudCoins = document.getElementById('afcs-coin-display');
            if (hudCoins) hudCoins.textContent = nextBal + ' 🪙';

            if (item.id === 'tcg_booster_3' || item.id === 'tcg_prismatic_pack') {
                const tcg = window.AFCS_TCG;
                if (tcg) {
                    const ownedMap = tcg.getOwnedMap();
                    const pulls = [];
                    let dupCoins = 0;

                    for (let i = 0; i < 3; i++) {
                        let picked = null;
                        if (item.id === 'tcg_prismatic_pack' && i === 0) {
                            const highTier = tcg.catalog.filter(c => c.rarity === 'Mythic' || c.rarity === 'Epic');
                            const unownedHigh = highTier.filter(c => !ownedMap[c.id]);
                            const pool = unownedHigh.length ? unownedHigh : (highTier.length ? highTier : tcg.catalog);
                            picked = pool[Math.floor(Math.random() * pool.length)];
                        } else {
                            picked = tcg.pickRandomCard();
                        }
                        const prev = ownedMap[picked.id] || 0;
                        const isNew = prev === 0;
                        ownedMap[picked.id] = prev + 1;
                        if (!isNew) dupCoins += tcg.rarities[picked.rarity]?.dupCoins || 10;
                        pulls.push(`${isNew ? '🆕' : '⭐'} [${picked.rarity}] ${picked.name}`);
                    }

                    tcg.saveOwnedMap(ownedMap);
                    if (dupCoins > 0) tcg.setCoins(tcg.getCoins() + dupCoins);

                    if (typeof spawnBurst === 'function') {
                        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, ['#38bdf8', '#facc15', '#a855f7', '#ffffff'], 42);
                    }
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    if (typeof playBeep === 'function') {
                        [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
                            setTimeout(() => playBeep(f, 0.14, 'triangle', 0.05), idx * 70);
                        });
                    }
                    const unlockedTotal = tcg.catalog.filter(c => (ownedMap[c.id] || 0) > 0).length;
                    alert(`🃏 ${item.name.toUpperCase()} OPENED!\n\n${pulls.join('\n')}${dupCoins > 0 ? `\n\n(+${dupCoins} 🪙 Duplicate Bonus)` : ''}\nBinder: ${unlockedTotal}/${tcg.catalog.length} Cards`);
                }
                window.openAfcsShop(window.SHOP_ACTIVE_TAB);
                return;
            }

            if (!owned.includes(item.id)) {
                owned.push(item.id);
                localStorage.setItem(window.SHOP_STORAGE_OWNED, JSON.stringify(owned));
            }
        }

        if (isMultiToggle) {
            if (typeof window.shopToggleCustomCosmetic === 'function') {
                window.shopToggleCustomCosmetic(item.id);
            }
        } else {
            equipped[item.category] = item.id;
            localStorage.setItem(window.SHOP_STORAGE_EQUIPPED, JSON.stringify(equipped));
            window.shopSyncAllEquipped();
        }
        window.openAfcsShop(window.SHOP_ACTIVE_TAB);
    };
    window.openAfcsShop = function (tab) {
        window.SHOP_ACTIVE_TAB = tab || 'all';
        const old = document.getElementById('afcs-shop-modal');
        if (old) old.remove();

        const owned = window.shopGetOwned();
        const equipped = window.shopGetEquipped();
        const customEq = typeof window.shopGetCustomEquipped === 'function' ? window.shopGetCustomEquipped() : [];
        const coins = parseInt(localStorage.getItem('afcs_coins') || '150', 10);

        const itemsToShow = window.SHOP_ACTIVE_TAB === 'all'
        ? window.SHOP_CATALOG
        : window.SHOP_CATALOG.filter(x => x.category === window.SHOP_ACTIVE_TAB);

        const tabs = Array.of(
            { id: 'all', label: '🛍️ ALL' },
            { id: 'music', label: '🎵 MUSIC' },
            { id: 'theme', label: '🎨 THEMES' },
            { id: 'trail', label: '✨ TRAILS' },
            { id: 'badge', label: '🏅 BADGES' },
            { id: 'TCG', label: '🃏 TCG' },
            { id: 'effect', label: '⚡ EFFECTS' }
        );

        const modal = document.createElement('div');
        modal.id = 'afcs-shop-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(2,6,23,0.92);backdrop-filter:blur(8px);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:18px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:880px;max-height:88vh;background:#0f172a;border:2px solid #eab308;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.85);">
                <div style="padding:16px 20px;background:#090d16;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <span style="font-size:1.3rem;font-weight:900;color:#fde047;letter-spacing:1px;">🛒 AFCS COIN SHOP</span>
                        <span style="background:#172554;border:1px solid #eab308;color:#fde047;padding:4px 12px;border-radius:8px;font-size:0.88rem;font-weight:bold;">
                            Balance: ${coins} 🪙
                        </span>
                    </div>
                    <button id="shop-close-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;">✕ CLOSE</button>
                </div>

                <div style="padding:10px 20px;background:#090d16;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${tabs.map(t => {
        const active = window.SHOP_ACTIVE_TAB === t.id;
        return `<button class="shop-tab-btn" data-tab="${t.id}" style="background:${active ? '#854d0e' : '#1e293b'};color:${active ? '#fef08a' : '#cbd5e1'};border:1px solid ${active ? '#eab308' : '#334155'};padding:6px 12px;border-radius:8px;font-weight:bold;font-size:0.8rem;cursor:pointer;">
                                ${t.label}
                            </button>`;
    }).join('')}
                    </div>
                    <span id="shop-status-msg" style="font-size:0.8rem;color:#94a3b8;">Customize music, themes, trails, TCG & badges</span>
                </div>

                <div style="padding:18px 20px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:14px;">
                    ${itemsToShow.map(item => {
    const isRepeatable = Boolean(item.repeatable);
    const isMultiToggle = Boolean(item.multiToggle);
    const isOwned = !isRepeatable && owned.includes(item.id);
    const isEquipped = isMultiToggle ? customEq.includes(item.id) : (equipped[item.category] === item.id);
    let btnText = '🛒 BUY (' + item.price + ' 🪙)';
    let btnBg = '#0284c7';
    let btnBorder = '#38bdf8';

    if (isRepeatable) {
        btnText = '🎁 OPEN PACK (' + item.price + ' 🪙)';
        btnBg = '#6d28d9';
        btnBorder = '#c084fc';
    } else if (isEquipped) {
        btnText = isMultiToggle ? '✅ ACTIVE (TOGGLE OFF)' : '✅ EQUIPPED';
        btnBg = '#14532d';
        btnBorder = '#4ade80';
    } else if (isOwned) {
        btnText = '⚡ EQUIP';
        btnBg = '#1e293b';
        btnBorder = '#eab308';
    }

    const isPreviewing = window.SHOP_RUNTIME && window.SHOP_RUNTIME.previewId === item.id;
    const previewBtnHtml = (item.category === 'music' && item.src)
    ? `<button class="shop-preview-btn" data-id="${item.id}" style="margin-top:8px;width:100%;background:${isPreviewing ? '#7f1d1d' : '#1e293b'};color:${isPreviewing ? '#fca5a5' : '#7dd3fc'};border:1px solid ${isPreviewing ? '#ef4444' : '#38bdf8'};padding:7px 10px;border-radius:8px;font-weight:bold;cursor:pointer;font-size:0.8rem;">
            ${isPreviewing ? '⏹️ STOP PREVIEW' : '🔊 PREVIEW (5s)'}
           </button>`
    : '';

    return `
        <div style="background:linear-gradient(180deg,#1e293b 0%,#0f172a 100%);border:1px solid ${isEquipped ? '#4ade80' : '#334155'};border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span style="font-size:1.8rem;">${item.icon}</span>
                    <span style="font-size:0.72rem;background:#090d16;border:1px solid #334155;color:#94a3b8;padding:3px 8px;border-radius:6px;text-transform:uppercase;font-weight:bold;">
                        ${item.category}
                    </span>
                </div>
                <div style="font-weight:800;font-size:1rem;color:#f8fafc;margin-bottom:4px;">${item.name}</div>
                <p style="font-size:0.8rem;color:#94a3b8;line-height:1.4;margin:0;">${item.desc}</p>
            </div>
            <div>
                ${previewBtnHtml}
                <button class="shop-action-btn" data-id="${item.id}" style="margin-top:8px;width:100%;background:${btnBg};color:#fff;border:1px solid ${btnBorder};padding:9px 12px;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.85rem;">
                    ${btnText}
                </button>
            </div>
        </div>
    `;
}).join('')}
                </div>
            </div>
        `;

document.body.appendChild(modal);

const closeShop = () => {
    window.shopStopPreview(true);
    modal.remove();
    window.removeEventListener('keydown', escHandler);
};
const escHandler = e => {
    if (e.code === 'Escape') closeShop();
};

document.getElementById('shop-close-btn').onclick = closeShop;
modal.onclick = e => {
    if (e.target === modal) closeShop();
};
window.addEventListener('keydown', escHandler);

modal.querySelectorAll('.shop-tab-btn').forEach(btn => {
    btn.onclick = () => window.openAfcsShop(btn.getAttribute('data-tab'));
});

modal.querySelectorAll('.shop-action-btn').forEach(btn => {
    btn.onclick = () => window.shopBuyOrEquip(btn.getAttribute('data-id'));
});
modal.querySelectorAll('.shop-preview-btn').forEach(btn => {
    btn.onclick = () => window.shopPreviewMusic(btn.getAttribute('data-id'));
});
};

window.shopMountDockButton = function () {
    if (document.getElementById('afcs-shop-dock-btn')) return;

    const dock = typeof window.arcadeGetOrCreateDock === 'function'
    ? window.arcadeGetOrCreateDock()
    : document.body;

    const btn = document.createElement('button');
    btn.id = 'afcs-shop-dock-btn';
    btn.title = 'Open AFCS Coin Shop (Custom Music, Themes & Trails)';
    btn.innerHTML = '🛒 Shop';
    btn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:5px;background:rgba(15,23,42,0.92);color:#fde047;border:1px solid #eab308;border-radius:10px;padding:7px 12px;font-size:0.84rem;font-weight:800;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:background 0.15s;';
    btn.onmouseenter = () => { btn.style.background = '#422006'; };
    btn.onmouseleave = () => { btn.style.background = 'rgba(15,23,42,0.92)'; };
    btn.onclick = () => window.openAfcsShop('all');

    dock.appendChild(btn);
};

if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
    STATE.onSearchInput.push(function (query) {
        const clean = String(query || '').trim().toLowerCase();
        if (Array.of('shop', 'store', 'buy', 'market', 'music').includes(clean)) {
            window.openAfcsShop('all');
        }
    });
}

const initShop = () => {
    window.shopMountDockButton();
    window.shopSyncAllEquipped();
};
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShop);
} else {
    initShop();
}
}
