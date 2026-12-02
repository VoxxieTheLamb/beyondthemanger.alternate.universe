function startWordleData() {
    const rawWords = 'PSALM DUBAI RISEN STONE LIGHT STAGE CROWN FAITH GRACE ANGEL STARS PEACE TOWER CHESS DOORS SOLVE SPARK HEART GLORY CHOIR ABOUT APPLE BEACH BLOCK CLOUD DANCE DREAM EARTH FLAME GHOST GLASS GREEN HAPPY HOUSE JUICE LEMON MAGIC MONEY MUSIC NIGHT OCEAN PARTY PHONE PLANT QUICK RIVER SHAPE SMILE SPACE STORM TABLE TIGER TRAIN WATER WORLD ALIVE ANGRY AWARD BADGE BASIC BRAIN BREAD BRICK BROWN BRUSH CHAIR CHALK CHASE CHILD CLOCK CLOWN COACH COAST CORAL COUNT CRAFT CRANE DAILY DOUBT DRAFT DRINK DRIVE EAGLE EARLY EMPTY ENEMY ENJOY ENTER EQUAL EVENT EXACT EXTRA FALSE FANCY FIELD FINAL FLOOR FOCUS FORCE FRAME FRESH FRONT FRUIT GIANT GLOBE GRADE GRAND GRAPE GRASS GREAT GROUP GUARD GUESS GUIDE HABIT HEAVY HONEY HORSE HOTEL HUMAN IDEAL IMAGE INDEX INNER ISSUE JOINT JUDGE KNIFE KNOCK LABEL LARGE LASER LAUGH LAYER LEARN LEVEL LIMIT LOCAL LOGIC LOOSE LUCKY LUNCH MAJOR MARCH MATCH METAL MODEL MONTH MOTOR MOUSE MOUTH MOVIE NEVER NOISE NORTH NOVEL NURSE OFFER OLIVE ORDER OTHER OUTER PAINT PANEL PAPER PHASE PIANO PIECE PILOT PITCH PLACE PLAIN PLANE PLATE POINT POUND POWER PRESS PRICE PRIDE PRIME PRINT PRIZE PROOF PROUD QUEEN RADIO RAISE RANGE REACH READY RIGHT ROBOT ROUGH ROUND ROUTE ROYAL RULER SCALE SCENE SCOPE SCORE SENSE SERVE SHADE SHAKE SHALL SHARE SHARP SHEET SHELF SHELL SHIFT SHINE SHIRT SHOCK SHOOT SHORT SIGHT SINCE SKILL SLEEP SLIDE SMALL SMART SMOKE SOLID SOUND SOUTH SPEAK SPEED SPEND SPLIT SPORT STAND START STATE STEAM STEEL STICK STILL STOCK STORE STORY STUDY STYLE SUGAR SUPER SWEET SWING TASTE TEACH THANK THEME THERE THICK THING THINK THIRD THROW TIGHT TITLE TODAY TOPIC TOTAL TOUCH TOUGH TRACK TRADE TRAIL TREAT TRUCK TRUST TRUTH UNDER UNION UNITY UNTIL UPPER URBAN USUAL VALID VALUE VIDEO VISIT VOICE WASTE WATCH WHEEL WHITE WHOLE WOMAN YOUTH ZEBRA';


    window.WORDLE_CFG = {
        triggers: Array.of('wordle', 'word', '5 letters', 'afcs wordle'),
        rewardCoins: 60,
        maxRows: 6,
        wordLen: 5,
        words: rawWords.trim().toUpperCase().split(/\s+/).filter(w => w.length === 5)
    };

    window.addWordleWords = function (...newWords) {
        newWords.forEach(item => {
            String(item || '').trim().toUpperCase().split(/\s+/).forEach(w => {
                if (w.length === 5 && !window.WORDLE_CFG.words.includes(w)) {
                    window.WORDLE_CFG.words.push(w);
                }
            });
        });
    };

    window.WORDLE_STATE = {
        active: false,
        secret: 'PSALM',
        grid: Array.of(),
        row: 0,
        col: 0,
        keyColors: {},
        over: false,
        listeners: Array.of()
    };

    window.wordleAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };

    if (typeof window.arcadeRegisterGame === 'function') {
        window.arcadeRegisterGame({
            id: 'wordle',
            title: 'AFCS 5-Letter Wordle',
            icon: '🟩',
            reward: '+60 🪙',
            hint: 'Guess the secret 5-letter play or game word...',
            triggers: window.WORDLE_CFG.triggers,
            launch: () => window.launchWordleGame()
        });
    }
}
function startWordleUI() {
    window.wordleBuildModal = function () {
        const old = document.getElementById('afcs-wordle-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'afcs-wordle-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#0f172a 0%,#020617 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:540px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;">
                <span style="font-size:1.2rem;font-weight:900;color:#4ade80;letter-spacing:1px;">🟩 AFCS WORDLE</span>
                <button id="wordle-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;">✕ EXIT</button>
            </div>

            <div id="wordle-banner" style="min-height:24px;font-size:0.95rem;font-weight:bold;color:#fde047;text-align:center;">
                Guess the 5-letter Beyond The Manger / AFCS word in 6 tries!
            </div>

            <div id="wordle-board" style="display:grid;grid-template-rows:repeat(6,50px);gap:6px;"></div>

            <div id="wordle-kb" style="display:flex;flex-direction:column;gap:6px;width:100%;max-width:500px;"></div>

            <div id="wordle-footer" style="min-height:36px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:0.82rem;color:#94a3b8;">
                <span>Type on your keyboard or tap keys below (+60 🪙 on solve)</span>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('wordle-exit-btn').onclick = window.wordleCloseGame;

        const keyHandler = function (e) {
            const st = window.WORDLE_STATE;
            if (!st.active) return;
            if (e.code === 'Escape') {
                window.wordleCloseGame();
                return;
            }
            if (st.over) return;
            if (e.key === 'Enter') {
                e.preventDefault();
                window.wordleSubmitRow();
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                window.wordleBackspace();
            } else if (/^[a-zA-Z]$/.test(e.key)) {
                window.wordleTypeLetter(e.key.toUpperCase());
            }
        };

        window.addEventListener('keydown', keyHandler);
        window.WORDLE_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.wordleSetBanner = function (txt, color) {
        const el = document.getElementById('wordle-banner');
        if (!el) return;
        el.textContent = txt;
        el.style.color = color || '#fde047';
    };

    window.wordleTypeLetter = function (ch) {
        const st = window.WORDLE_STATE;
        if (st.over || st.col >= 5) return;
        st.grid.at(st.row)[st.col] = { ch: ch, state: 'filled' };
        st.col++;
        window.wordleRender();
    };

    window.wordleBackspace = function () {
        const st = window.WORDLE_STATE;
        if (st.over || st.col <= 0) return;
        st.col--;
        st.grid.at(st.row)[st.col] = { ch: '', state: 'empty' };
        window.wordleRender();
    };

    window.wordleSubmitRow = function () {
        const st = window.WORDLE_STATE;
        if (st.over) return;
        if (st.col < 5) {
            window.wordleSetBanner('Not enough letters — enter 5 letters!', '#f87171');
            return;
        }

        const rowCells = st.grid.at(st.row);
        const guess = rowCells.map(c => c.ch).join('');
        const secretArr = st.secret.split('');
        const states = Array.from({ length: 5 }, () => 'absent');

        for (let i = 0; i < 5; i++) {
            if (guess.charAt(i) === secretArr.at(i)) {
                states[i] = 'correct';
                secretArr[i] = null;
            }
        }
        for (let i = 0; i < 5; i++) {
            if (states.at(i) === 'correct') continue;
            const foundIdx = secretArr.indexOf(guess.charAt(i));
            if (foundIdx !== -1) {
                states[i] = 'present';
                secretArr[foundIdx] = null;
            }
        }

        const rank = { correct: 3, present: 2, absent: 1 };
        for (let i = 0; i < 5; i++) {
            const ch = guess.charAt(i);
            const nextState = states.at(i);
            rowCells[i].state = nextState;
            const prevState = st.keyColors[ch];
            if (!prevState || rank[nextState] > rank[prevState]) {
                st.keyColors[ch] = nextState;
            }
        }

        if (guess === st.secret) {
            st.over = true;
            const bal = window.wordleAwardCoins(window.WORDLE_CFG.rewardCoins);
            window.wordleSetBanner('🏆 SOLVED "' + st.secret + '"! +' + window.WORDLE_CFG.rewardCoins + ' 🪙 (Balance: ' + bal + ' 🪙)', '#4ade80');
            window.wordleRender();
            window.wordleShowReplay();
            return;
        }

        st.row++;
        st.col = 0;

        if (st.row >= 6) {
            st.over = true;
            window.wordleSetBanner('💀 Out of tries! The secret word was "' + st.secret + '".', '#f87171');
            window.wordleRender();
            window.wordleShowReplay();
            return;
        }

        window.wordleSetBanner('Try ' + (st.row + 1) + ' of 6...', '#94a3b8');
        window.wordleRender();
    };

    window.wordleShowReplay = function () {
        const footer = document.getElementById('wordle-footer');
        if (!footer) return;
        footer.innerHTML = `
            <button id="wordle-again-btn" style="background:#16a34a;color:#fff;border:1px solid #4ade80;padding:8px 18px;border-radius:8px;font-weight:bold;cursor:pointer;">↻ NEW WORD</button>
        `;
        document.getElementById('wordle-again-btn').onclick = window.launchWordleGame;
    };

    window.wordleRender = function () {
        const st = window.WORDLE_STATE;
        const board = document.getElementById('wordle-board');
        const kb = document.getElementById('wordle-kb');
        if (!board || !kb) return;

        const colorMap = {
            empty: { bg: '#090d16', border: '#334155' },
            filled: { bg: '#1e293b', border: '#64748b' },
            correct: { bg: '#15803d', border: '#4ade80' },
            present: { bg: '#a16207', border: '#facc15' },
            absent: { bg: '#1e293b', border: '#1e293b' }
        };

        board.innerHTML = st.grid.map(row => `
            <div style="display:grid;grid-template-columns:repeat(5,50px);gap:6px;">
                ${row.map(cell => {
            const style = colorMap[cell.state] || colorMap.empty;
            return `<div style="width:50px;height:50px;background:${style.bg};border:2px solid ${style.border};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.45rem;font-weight:900;color:${cell.state === 'absent' ? '#64748b' : '#f8fafc'};">
                        ${cell.ch}
                    </div>`;
        }).join('')}
            </div>
        `).join('');

        const rows = Array.of(
            Array.of('Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'),
            Array.of('A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'),
            Array.of('ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫')
        );

        kb.innerHTML = rows.map(keys => `
            <div style="display:flex;justify-content:center;gap:5px;">
                ${keys.map(k => {
            const ks = st.keyColors[k];
            const bg = ks === 'correct' ? '#15803d' : (ks === 'present' ? '#a16207' : (ks === 'absent' ? '#0f172a' : '#334155'));
            const wide = k.length > 1;
            return `<button class="wordle-key-btn" data-key="${k}" style="min-width:${wide ? '62px' : '38px'};height:42px;background:${bg};color:${ks === 'absent' ? '#475569' : '#f8fafc'};border:1px solid #475569;border-radius:6px;font-weight:bold;font-size:${wide ? '0.75rem' : '0.9rem'};cursor:pointer;">
                        ${k}
                    </button>`;
        }).join('')}
            </div>
        `).join('');

        kb.querySelectorAll('.wordle-key-btn').forEach(btn => {
            btn.onclick = () => {
                const k = btn.getAttribute('data-key');
                if (k === 'ENTER') window.wordleSubmitRow();
                else if (k === '⌫') window.wordleBackspace();
                else window.wordleTypeLetter(k);
            };
        });
    };

    window.wordleCloseGame = function () {
        const st = window.WORDLE_STATE;
        st.active = false;
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.listeners = Array.of();
        const modal = document.getElementById('afcs-wordle-modal');
        if (modal) modal.remove();
    };

    window.launchWordleGame = function () {
        if (!window.WORDLE_CFG) startWordleData();
        window.wordleCloseGame();
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('wordle');

        const st = window.WORDLE_STATE;
        const pool = window.WORDLE_CFG.words;
        st.active = true;
        st.secret = pool.at(Math.floor(Math.random() * pool.length));
        st.grid = Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ({ ch: '', state: 'empty' })));
        st.row = 0;
        st.col = 0;
        st.keyColors = {};
        st.over = false;

        window.wordleBuildModal();
        window.wordleRender();
    };

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.WORDLE_CFG.triggers.includes(clean)) {
                window.launchWordleGame();
            }
        });
    }
}
function startHangmanData() {
    const rawPuzzles = Array.of(
        'Among Us',
        'Antipolo Faith Christian School',
        'Armor Of God',
        'Banaue Rice Terraces',
        'Beyond The Manger',
        'Buckshot Roulette',
        'Burj Khalifa',
        'Chocolate Hills',
        'Colosseum',
        'David And Goliath',
        'Deadlocked',
        'Eiffel Tower',
        'Elden Ring',
        'Fruit Of The Spirit',
        'Garden Of Eden',
        'Geometry Dash',
        'Golden Ratio',
        'Grade Seven Psalms',
        'Great Wall Of China',
        'Hinulugang Taktak',
        'Hollow Knight',
        'Jesus Christ',
        'Legend Of Zelda',
        'Lethal Company',
        'Mayon Volcano',
        'Milky Way Galaxy',
        'Minecraft',
        'Mount Everest',
        'Noah And The Ark',
        'Northern Lights',
        'Pacific Ocean',
        'Periodic Table',
        'Pinto Art Museum',
        'Pythagorean Theorem',
        'Rizal Province',
        'Rocket League',
        'Sermon On The Mount',
        'Sierra Madre',
        'Solar System',
        'Stardew Valley',
        'Starry Night',
        'Statue Of Liberty',
        'Super Mario Odyssey',
        'Terraria',
        'Three Architects',
        'Tower Of Babel'
    );

    const parsePuzzle = entry => {
        const text = String(entry || '').trim().toUpperCase();
        const splitIdx = text.indexOf(':');
        if (splitIdx === -1) return { cat: 'AFCS CLUE', phrase: text };
        return {
            cat: text.slice(0, splitIdx).trim(),
            phrase: text.slice(splitIdx + 1).trim()
        };
    };

    window.HANG_CFG = {
        triggers: Array.of('hangman', 'hang', 'guess word', 'phrase'),
        rewardCoins: 70,
        maxWrong: 6,
        puzzles: rawPuzzles.map(parsePuzzle).filter(p => p.phrase.length > 0)
    };

    window.addHangmanPuzzles = function (...newEntries) {
        newEntries.forEach(entry => {
            const parsed = parsePuzzle(entry);
            if (parsed.phrase && !window.HANG_CFG.puzzles.some(p => p.phrase === parsed.phrase)) {
                window.HANG_CFG.puzzles.push(parsed);
            }
        });
    };

    window.HANG_STATE = {
        active: false,
        category: '',
        phrase: '',
        guessed: Array.of(),
        wrong: 0,
        over: false,
        listeners: Array.of()
    };

    window.hangAwardCoins = function (amount) {
        const cur = parseInt(localStorage.getItem('afcs_coins') || '150', 10);
        const next = cur + amount;
        localStorage.setItem('afcs_coins', String(next));
        const badge = document.getElementById('afcs-coin-display');
        if (badge) badge.textContent = next + ' 🪙';
        return next;
    };

    if (typeof window.arcadeRegisterGame === 'function') {
        window.arcadeRegisterGame({
            id: 'hangman',
            title: 'Beyond The Manger Hangman',
            icon: '🪢',
            reward: '+70 🪙',
            hint: 'Guess hidden phrases from the Christmas play...',
            triggers: window.HANG_CFG.triggers,
            launch: () => window.launchHangmanGame()
        });
    }
}
function startHangmanUI() {
    window.hangBuildModal = function () {
        const old = document.getElementById('afcs-hangman-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'afcs-hangman-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#1c1917 0%,#09090b 100%);color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px;user-select:none;';

        modal.innerHTML = `
            <div style="width:100%;max-width:760px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #292524;padding-bottom:10px;">
                <div style="display:flex;gap:12px;align-items:center;">
                    <span style="font-size:1.2rem;font-weight:900;color:#fbbf24;letter-spacing:1px;">🪢 BEYOND THE MANGER HANGMAN</span>
                    <span id="hang-cat-badge" style="background:#292524;border:1px solid #eab308;color:#fde047;padding:4px 10px;border-radius:6px;font-size:0.8rem;font-weight:bold;">CATEGORY</span>
                </div>
                <button id="hang-exit-btn" style="background:#450a0a;color:#fecaca;border:1px solid #991b1b;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:bold;">✕ EXIT</button>
            </div>

            <div id="hang-banner" style="min-height:24px;font-size:0.98rem;font-weight:bold;color:#e2e8f0;text-align:center;">
                Guess letters using your keyboard or click below!
            </div>

            <div style="width:100%;max-width:760px;display:flex;flex-direction:column;align-items:center;gap:18px;background:#141210;border:2px solid #292524;border-radius:14px;padding:20px;">
                <div id="hang-svg-wrap"></div>
                <div id="hang-phrase-wrap" style="display:flex;flex-wrap:wrap;justify-content:center;gap:18px;padding:8px;"></div>
            </div>

            <div id="hang-kb" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:660px;width:100%;"></div>

            <div id="hang-footer" style="min-height:36px;display:flex;align-items:center;justify-content:center;font-size:0.82rem;color:#a8a29e;">
                <span>6 Mistakes Allowed • Solve Phrase Reward: <b style="color:#4ade80;">+70 🪙</b></span>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('hang-exit-btn').onclick = window.hangCloseGame;

        const keyHandler = function (e) {
            const st = window.HANG_STATE;
            if (!st.active) return;
            if (e.code === 'Escape') {
                window.hangCloseGame();
                return;
            }
            if (!st.over && /^[a-zA-Z]$/.test(e.key)) {
                window.hangGuessLetter(e.key.toUpperCase());
            }
        };

        window.addEventListener('keydown', keyHandler);
        window.HANG_STATE.listeners.push(Array.of(window, 'keydown', keyHandler));
    };

    window.hangRenderSvg = function (wrong) {
        return `
            <svg width="160" height="145" viewBox="0 0 160 145" style="stroke:#fde047;stroke-width:3.5;fill:none;stroke-linecap:round;">
                <line x1="20" y1="135" x2="110" y2="135" />
                <line x1="45" y1="135" x2="45" y2="15" />
                <line x1="45" y1="15" x2="105" y2="15" />
                <line x1="105" y1="15" x2="105" y2="32" />
                ${wrong >= 1 ? '<circle cx="105" cy="46" r="14" stroke="#f43f5e" />' : ''}
                ${wrong >= 2 ? '<line x1="105" y1="60" x2="105" y2="96" stroke="#f43f5e" />' : ''}
                ${wrong >= 3 ? '<line x1="105" y1="70" x2="84" y2="86" stroke="#f43f5e" />' : ''}
                ${wrong >= 4 ? '<line x1="105" y1="70" x2="126" y2="86" stroke="#f43f5e" />' : ''}
                ${wrong >= 5 ? '<line x1="105" y1="96" x2="88" y2="122" stroke="#f43f5e" />' : ''}
                ${wrong >= 6 ? '<line x1="105" y1="96" x2="122" y2="122" stroke="#f43f5e" />' : ''}
            </svg>
        `;
    };

    window.hangGuessLetter = function (ch) {
        const st = window.HANG_STATE;
        if (st.over || st.guessed.includes(ch)) return;

        st.guessed.push(ch);
        if (!st.phrase.includes(ch)) {
            st.wrong++;
        }

        const allSolved = st.phrase.split('').every(c => c === ' ' || st.guessed.includes(c));
        const banner = document.getElementById('hang-banner');

        if (allSolved) {
            st.over = true;
            const bal = window.hangAwardCoins(window.HANG_CFG.rewardCoins);
            if (banner) {
                banner.textContent = '🏆 PHRASE SOLVED! +' + window.HANG_CFG.rewardCoins + ' 🪙 (Balance: ' + bal + ' 🪙)';
                banner.style.color = '#4ade80';
            }
            window.hangShowReplay();
        } else if (st.wrong >= window.HANG_CFG.maxWrong) {
            st.over = true;
            if (banner) {
                banner.textContent = '💀 OUT OF TRIES! The phrase was: "' + st.phrase + '"';
                banner.style.color = '#f87171';
            }
            window.hangShowReplay();
        } else if (banner) {
            const left = window.HANG_CFG.maxWrong - st.wrong;
            banner.textContent = 'Lives Remaining: ' + left + ' / ' + window.HANG_CFG.maxWrong;
            banner.style.color = left <= 2 ? '#fbbf24' : '#e2e8f0';
        }

        window.hangRender();
    };

    window.hangShowReplay = function () {
        const footer = document.getElementById('hang-footer');
        if (!footer) return;
        footer.innerHTML = `
            <button id="hang-again-btn" style="background:#eab308;color:#09090b;border:none;padding:8px 20px;border-radius:8px;font-weight:900;cursor:pointer;">↻ NEXT PHRASE</button>
        `;
        document.getElementById('hang-again-btn').onclick = window.launchHangmanGame;
    };

    window.hangRender = function () {
        const st = window.HANG_STATE;
        const catEl = document.getElementById('hang-cat-badge');
        const svgWrap = document.getElementById('hang-svg-wrap');
        const phraseWrap = document.getElementById('hang-phrase-wrap');
        const kb = document.getElementById('hang-kb');
        if (!svgWrap || !phraseWrap || !kb) return;

        if (catEl) catEl.textContent = 'CATEGORY: ' + st.category;
        svgWrap.innerHTML = window.hangRenderSvg(st.wrong);

        const words = st.phrase.split(' ');
        phraseWrap.innerHTML = words.map(word => `
            <div style="display:flex;gap:6px;">
                ${word.split('').map(ch => {
            const revealed = st.guessed.includes(ch) || st.over;
            const missed = st.over && !st.guessed.includes(ch);
            return `<span style="width:32px;height:40px;border-bottom:3px solid ${missed ? '#ef4444' : '#eab308'};display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:900;color:${missed ? '#fca5a5' : '#f8fafc'};">
                        ${revealed ? ch : ''}
                    </span>`;
        }).join('')}
            </div>
        `).join('');

        const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
        kb.innerHTML = alphabet.map(ch => {
            const used = st.guessed.includes(ch);
            const hit = used && st.phrase.includes(ch);
            const bg = hit ? '#15803d' : (used ? '#1c1917' : '#292524');
            const border = hit ? '#4ade80' : (used ? '#292524' : '#57534e');
            return `<button class="hang-key-btn" data-ch="${ch}" ${used || st.over ? 'disabled' : ''} style="width:40px;height:40px;background:${bg};color:${used && !hit ? '#57534e' : '#f8fafc'};border:1px solid ${border};border-radius:8px;font-weight:bold;cursor:${used || st.over ? 'not-allowed' : 'pointer'};">
                ${ch}
            </button>`;
        }).join('');

        kb.querySelectorAll('.hang-key-btn').forEach(btn => {
            btn.onclick = () => window.hangGuessLetter(btn.getAttribute('data-ch'));
        });
    };

    window.hangCloseGame = function () {
        const st = window.HANG_STATE;
        st.active = false;
        st.listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
        st.listeners = Array.of();
        const modal = document.getElementById('afcs-hangman-modal');
        if (modal) modal.remove();
    };

    window.launchHangmanGame = function () {
        if (!window.HANG_CFG) startHangmanData();
        window.hangCloseGame();
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('hangman');

        const st = window.HANG_STATE;
        const pick = window.HANG_CFG.puzzles.at(Math.floor(Math.random() * window.HANG_CFG.puzzles.length));
        st.active = true;
        st.category = pick.cat;
        st.phrase = pick.phrase;
        st.guessed = Array.of();
        st.wrong = 0;
        st.over = false;

        window.hangBuildModal();
        window.hangRender();
    };

    if (typeof STATE !== 'undefined' && Array.isArray(STATE.onSearchInput)) {
        STATE.onSearchInput.push(function (query) {
            const clean = String(query || '').trim().toLowerCase();
            if (window.HANG_CFG.triggers.includes(clean)) {
                window.launchHangmanGame();
            }
        });
    }
}
