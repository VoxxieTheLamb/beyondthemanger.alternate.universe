function startPjskData() {
    const PJSK_SONGS = [
        {
            id: 'cornerstone_overdrive',
            title: 'Cornerstone Overdrive (Psalms Mix)',
            difficulty: 'EXPERT • LV. 27',
            bpm: 136,
            durationSec: 26,
            notes: [
                { t: 1.0, lane: 0, type: 'tap', f: 523.25 },
                { t: 1.4, lane: 1, type: 'tap', f: 587.33 },
                { t: 1.8, lane: 2, type: 'tap', f: 659.25 },
                { t: 2.2, lane: 3, type: 'flick', f: 880.00 },
                { t: 2.8, lane: 1, type: 'tap', f: 659.25 },
                { t: 3.1, lane: 2, type: 'tap', f: 587.33 },
                { t: 3.4, lane: 0, type: 'tap', f: 523.25 },
                { t: 3.7, lane: 3, type: 'tap', f: 659.25 },
                { t: 4.2, lane: 0, type: 'flick', f: 1046.50 },
                { t: 4.2, lane: 3, type: 'flick', f: 1046.50 },
                { t: 4.9, lane: 1, type: 'tap', f: 587.33 },
                { t: 5.2, lane: 2, type: 'tap', f: 659.25 },
                { t: 5.5, lane: 1, type: 'tap', f: 783.99 },
                { t: 5.8, lane: 2, type: 'flick', f: 987.77 },
                { t: 6.3, lane: 0, type: 'tap', f: 659.25 },
                { t: 6.6, lane: 1, type: 'tap', f: 587.33 },
                { t: 6.9, lane: 2, type: 'tap', f: 523.25 },
                { t: 7.2, lane: 3, type: 'gold', f: 783.99 },
                { t: 7.8, lane: 2, type: 'tap', f: 880.00 },
                { t: 8.1, lane: 1, type: 'tap', f: 783.99 },
                { t: 8.4, lane: 0, type: 'tap', f: 659.25 },
                { t: 8.7, lane: 3, type: 'flick', f: 880.00 },
                { t: 9.2, lane: 1, type: 'flick', f: 1174.66 },
                { t: 9.2, lane: 2, type: 'flick', f: 1174.66 },
                { t: 9.9, lane: 0, type: 'tap', f: 523.25 },
                { t: 10.15, lane: 1, type: 'tap', f: 587.33 },
                { t: 10.4, lane: 2, type: 'tap', f: 659.25 },
                { t: 10.65, lane: 3, type: 'tap', f: 783.99 },
                { t: 11.1, lane: 3, type: 'tap', f: 880.00 },
                { t: 11.35, lane: 2, type: 'tap', f: 783.99 },
                { t: 11.6, lane: 1, type: 'tap', f: 659.25 },
                { t: 11.85, lane: 0, type: 'flick', f: 1046.50 },
                { t: 12.5, lane: 0, type: 'tap', f: 523.25 },
                { t: 12.5, lane: 2, type: 'tap', f: 659.25 },
                { t: 13.0, lane: 1, type: 'tap', f: 587.33 },
                { t: 13.0, lane: 3, type: 'tap', f: 783.99 },
                { t: 13.5, lane: 0, type: 'flick', f: 1174.66 },
                { t: 13.5, lane: 3, type: 'flick', f: 1174.66 },
                { t: 14.2, lane: 1, type: 'tap', f: 659.25 },
                { t: 14.45, lane: 2, type: 'tap', f: 783.99 },
                { t: 14.7, lane: 1, type: 'tap', f: 880.00 },
                { t: 14.95, lane: 2, type: 'gold', f: 1046.50 },
                { t: 15.5, lane: 0, type: 'tap', f: 783.99 },
                { t: 15.8, lane: 3, type: 'tap', f: 880.00 },
                { t: 16.1, lane: 1, type: 'tap', f: 783.99 },
                { t: 16.4, lane: 2, type: 'flick', f: 1174.66 },
                { t: 17.0, lane: 3, type: 'tap', f: 659.25 },
                { t: 17.25, lane: 2, type: 'tap', f: 587.33 },
                { t: 17.5, lane: 1, type: 'tap', f: 523.25 },
                { t: 17.75, lane: 0, type: 'tap', f: 659.25 },
                { t: 18.2, lane: 1, type: 'gold', f: 880.00 },
                { t: 18.2, lane: 2, type: 'gold', f: 880.00 },
                { t: 18.8, lane: 0, type: 'tap', f: 523.25 },
                { t: 19.05, lane: 3, type: 'tap', f: 783.99 },
                { t: 19.3, lane: 1, type: 'tap', f: 659.25 },
                { t: 19.55, lane: 2, type: 'tap', f: 880.00 },
                { t: 20.0, lane: 0, type: 'flick', f: 1174.66 },
                { t: 20.0, lane: 1, type: 'flick', f: 1174.66 },
                { t: 20.5, lane: 2, type: 'flick', f: 1174.66 },
                { t: 20.5, lane: 3, type: 'flick', f: 1174.66 },
                { t: 21.1, lane: 0, type: 'tap', f: 523.25 },
                { t: 21.3, lane: 1, type: 'tap', f: 587.33 },
                { t: 21.5, lane: 2, type: 'tap', f: 659.25 },
                { t: 21.7, lane: 3, type: 'tap', f: 783.99 },
                { t: 21.9, lane: 2, type: 'tap', f: 880.00 },
                { t: 22.1, lane: 1, type: 'tap', f: 1046.50 },
                { t: 22.5, lane: 0, type: 'flick', f: 1318.51 },
                { t: 22.5, lane: 3, type: 'flick', f: 1318.51 },
                { t: 23.2, lane: 1, type: 'gold', f: 1046.50 },
                { t: 23.2, lane: 2, type: 'gold', f: 1046.50 },
                { t: 24.0, lane: 0, type: 'flick', f: 1396.91 },
                { t: 24.0, lane: 1, type: 'flick', f: 1396.91 },
                { t: 24.0, lane: 2, type: 'flick', f: 1396.91 },
                { t: 24.0, lane: 3, type: 'flick', f: 1396.91 }
            ]
        },
        {
            id: 'wonderhoi_parade',
            title: 'WONDERHOI☆Stage Rush!',
            difficulty: 'MASTER • LV. 30',
            bpm: 152,
            durationSec: 24,
            notes: [
                { t: 0.9, lane: 0, type: 'flick', f: 880.00 },
                { t: 1.15, lane: 3, type: 'flick', f: 1046.50 },
                { t: 1.4, lane: 1, type: 'tap', f: 659.25 },
                { t: 1.65, lane: 2, type: 'tap', f: 783.99 },
                { t: 1.9, lane: 0, type: 'tap', f: 880.00 },
                { t: 2.15, lane: 3, type: 'tap', f: 1046.50 },
                { t: 2.5, lane: 1, type: 'flick', f: 1174.66 },
                { t: 2.5, lane: 2, type: 'flick', f: 1174.66 },
                { t: 3.1, lane: 0, type: 'tap', f: 523.25 },
                { t: 3.3, lane: 1, type: 'tap', f: 587.33 },
                { t: 3.5, lane: 2, type: 'tap', f: 659.25 },
                { t: 3.7, lane: 3, type: 'tap', f: 783.99 },
                { t: 3.9, lane: 2, type: 'tap', f: 659.25 },
                { t: 4.1, lane: 1, type: 'tap', f: 587.33 },
                { t: 4.3, lane: 0, type: 'flick', f: 1046.50 },
                { t: 4.8, lane: 0, type: 'tap', f: 659.25 },
                { t: 4.8, lane: 2, type: 'tap', f: 880.00 },
                { t: 5.2, lane: 1, type: 'tap', f: 783.99 },
                { t: 5.2, lane: 3, type: 'tap', f: 1046.50 },
                { t: 5.6, lane: 0, type: 'tap', f: 659.25 },
                { t: 5.6, lane: 2, type: 'tap', f: 880.00 },
                { t: 6.0, lane: 1, type: 'flick', f: 1174.66 },
                { t: 6.0, lane: 3, type: 'flick', f: 1174.66 },
                { t: 6.6, lane: 3, type: 'tap', f: 1046.50 },
                { t: 6.8, lane: 2, type: 'tap', f: 880.00 },
                { t: 7.0, lane: 1, type: 'tap', f: 783.99 },
                { t: 7.2, lane: 0, type: 'tap', f: 659.25 },
                { t: 7.4, lane: 1, type: 'tap', f: 783.99 },
                { t: 7.6, lane: 2, type: 'tap', f: 880.00 },
                { t: 7.8, lane: 3, type: 'flick', f: 1318.51 },
                { t: 8.4, lane: 0, type: 'gold', f: 783.99 },
                { t: 8.7, lane: 1, type: 'gold', f: 880.00 },
                { t: 9.0, lane: 2, type: 'gold', f: 1046.50 },
                { t: 9.3, lane: 3, type: 'flick', f: 1174.66 },
                { t: 9.8, lane: 0, type: 'tap', f: 523.25 },
                { t: 10.0, lane: 2, type: 'tap', f: 659.25 },
                { t: 10.2, lane: 1, type: 'tap', f: 587.33 },
                { t: 10.4, lane: 3, type: 'tap', f: 783.99 },
                { t: 10.6, lane: 0, type: 'tap', f: 659.25 },
                { t: 10.8, lane: 2, type: 'tap', f: 880.00 },
                { t: 11.1, lane: 1, type: 'flick', f: 1174.66 },
                { t: 11.1, lane: 3, type: 'flick', f: 1174.66 },
                { t: 11.7, lane: 0, type: 'tap', f: 783.99 },
                { t: 11.7, lane: 1, type: 'tap', f: 783.99 },
                { t: 12.1, lane: 2, type: 'tap', f: 880.00 },
                { t: 12.1, lane: 3, type: 'tap', f: 880.00 },
                { t: 12.5, lane: 0, type: 'tap', f: 1046.50 },
                { t: 12.5, lane: 3, type: 'tap', f: 1046.50 },
                { t: 12.9, lane: 1, type: 'flick', f: 1318.51 },
                { t: 12.9, lane: 2, type: 'flick', f: 1318.51 },
                { t: 13.6, lane: 0, type: 'tap', f: 523.25 },
                { t: 13.78, lane: 1, type: 'tap', f: 587.33 },
                { t: 13.96, lane: 2, type: 'tap', f: 659.25 },
                { t: 14.14, lane: 3, type: 'tap', f: 783.99 },
                { t: 14.32, lane: 2, type: 'tap', f: 880.00 },
                { t: 14.5, lane: 1, type: 'tap', f: 1046.50 },
                { t: 14.68, lane: 0, type: 'flick', f: 1174.66 },
                { t: 15.3, lane: 1, type: 'tap', f: 659.25 },
                { t: 15.55, lane: 2, type: 'tap', f: 783.99 },
                { t: 15.8, lane: 0, type: 'tap', f: 880.00 },
                { t: 16.05, lane: 3, type: 'tap', f: 1046.50 },
                { t: 16.4, lane: 0, type: 'flick', f: 1174.66 },
                { t: 16.4, lane: 2, type: 'flick', f: 1174.66 },
                { t: 16.8, lane: 1, type: 'flick', f: 1318.51 },
                { t: 16.8, lane: 3, type: 'flick', f: 1318.51 },
                { t: 17.5, lane: 0, type: 'tap', f: 523.25 },
                { t: 17.7, lane: 1, type: 'tap', f: 659.25 },
                { t: 17.9, lane: 2, type: 'tap', f: 783.99 },
                { t: 18.1, lane: 3, type: 'tap', f: 1046.50 },
                { t: 18.5, lane: 0, type: 'tap', f: 1046.50 },
                { t: 18.7, lane: 1, type: 'tap', f: 783.99 },
                { t: 18.9, lane: 2, type: 'tap', f: 659.25 },
                { t: 19.1, lane: 3, type: 'tap', f: 523.25 },
                { t: 19.6, lane: 0, type: 'flick', f: 1046.50 },
                { t: 19.6, lane: 1, type: 'flick', f: 1046.50 },
                { t: 20.0, lane: 2, type: 'flick', f: 1174.66 },
                { t: 20.0, lane: 3, type: 'flick', f: 1174.66 },
                { t: 20.5, lane: 0, type: 'tap', f: 783.99 },
                { t: 20.68, lane: 1, type: 'tap', f: 880.00 },
                { t: 20.86, lane: 2, type: 'tap', f: 1046.50 },
                { t: 21.04, lane: 3, type: 'tap', f: 1174.66 },
                { t: 21.4, lane: 0, type: 'flick', f: 1396.91 },
                { t: 21.4, lane: 1, type: 'flick', f: 1396.91 },
                { t: 21.4, lane: 2, type: 'flick', f: 1396.91 },
                { t: 21.4, lane: 3, type: 'flick', f: 1396.91 }
            ]
        }
    ];
    window.AFCS_PJSK_DATA = {
        songs: PJSK_SONGS
    };
}
function startPjskUI() {
    const pjskData = window.AFCS_PJSK_DATA;
    if (!pjskData) return;

    let selectedIdx = 0;
    let playing = false;
    let tasEnabled = false;
    let rafId = null;
    let startTime = 0;
    let activeNotes = [];
    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    let counts = { perfect: 0, great: 0, good: 0, miss: 0 };

    const modal = document.createElement('div');
    modal.className = 'pjsk-modal-overlay';
    modal.innerHTML = `
        <div class="pjsk-stage-card">
            <div class="pjsk-topbar">
                <div>
                    <span class="pjsk-tag">🎵 COLORFUL STAGE // 3D LIVE</span>
                    <div class="pjsk-song-select-row">
                        <button type="button" class="pjsk-song-nav" id="pjskPrevSong">◀</button>
                        <div class="pjsk-song-meta">
                            <div class="pjsk-song-title" id="pjskSongTitle"></div>
                            <div class="pjsk-song-diff" id="pjskSongDiff"></div>
                        </div>
                        <button type="button" class="pjsk-song-nav" id="pjskNextSong">▶</button>
                    </div>
                </div>
                <div class="pjsk-top-actions">
                    <button type="button" class="pjsk-tas-btn" id="pjskTasBtn" title="Toggle Tool-Assisted Auto-Play">🤖 TAS: OFF</button>
                    <button type="button" class="pjsk-close-btn" id="pjskCloseBtn">&times;</button>
                </div>
            </div>

            <div class="pjsk-score-strip">
                <div>SCORE: <strong id="pjskScore">000000</strong></div>
                <div>COMBO: <strong id="pjskMaxCombo">0</strong></div>
                <div>BEST: <strong id="pjskBest">0</strong></div>
            </div>

            <div class="pjsk-3d-viewport" id="pjskViewport">
                <div class="pjsk-combo-display" id="pjskComboBox">
                    <div class="pjsk-combo-num" id="pjskComboNum">0</div>
                    <div class="pjsk-combo-lbl">COMBO</div>
                </div>
                <div class="pjsk-judge-pop" id="pjskJudgePop"></div>

                <div class="pjsk-3d-highway" id="pjskHighway">
                    <div class="pjsk-lanes-grid" id="pjskLanes">
                        <div class="pjsk-lane" data-lane="0"><div class="pjsk-lane-beam"></div></div>
                        <div class="pjsk-lane" data-lane="1"><div class="pjsk-lane-beam"></div></div>
                        <div class="pjsk-lane" data-lane="2"><div class="pjsk-lane-beam"></div></div>
                        <div class="pjsk-lane" data-lane="3"><div class="pjsk-lane-beam"></div></div>
                    </div>
                    <div class="pjsk-hit-line"></div>
                </div>

                <div class="pjsk-pads-row">
                    <button type="button" class="pjsk-pad" data-lane="0"><span class="pad-flick-key">▲ E</span><span class="pad-tap-key">D</span></button>
                    <button type="button" class="pjsk-pad" data-lane="1"><span class="pad-flick-key">▲ R</span><span class="pad-tap-key">F</span></button>
                    <button type="button" class="pjsk-pad" data-lane="2"><span class="pad-flick-key">▲ I</span><span class="pad-tap-key">J</span></button>
                    <button type="button" class="pjsk-pad" data-lane="3"><span class="pad-flick-key">▲ O</span><span class="pad-tap-key">K</span></button>
                </div>
            </div>

            <div class="pjsk-result-banner" id="pjskResultBanner"></div>

            <div class="pjsk-footer">
                <button type="button" class="pjsk-start-btn" id="pjskStartBtn">▶ START 3D LIVE SHOW</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const titleEl = modal.querySelector('#pjskSongTitle');
    const diffEl = modal.querySelector('#pjskSongDiff');
    const scoreEl = modal.querySelector('#pjskScore');
    const maxComboEl = modal.querySelector('#pjskMaxCombo');
    const bestEl = modal.querySelector('#pjskBest');
    const tasBtn = modal.querySelector('#pjskTasBtn');
    const highwayEl = modal.querySelector('#pjskHighway');
    const comboBox = modal.querySelector('#pjskComboBox');
    const comboNum = modal.querySelector('#pjskComboNum');
    const judgePop = modal.querySelector('#pjskJudgePop');
    const laneEls = Array.from(modal.querySelectorAll('.pjsk-lane'));
    const padEls = Array.from(modal.querySelectorAll('.pjsk-pad'));
    const resultBanner = modal.querySelector('#pjskResultBanner');
    const startBtn = modal.querySelector('#pjskStartBtn');
    const closeBtn = modal.querySelector('#pjskCloseBtn');

    function syncSongMeta() {
        const song = pjskData.songs.at(selectedIdx);
        titleEl.textContent = song.title;
        diffEl.textContent = song.difficulty;
        const best = Number(localStorage.getItem(`afcs_pjsk_best_${song.id}`) || '0');
        bestEl.textContent = String(best);
    }

    function showJudgment(label, cls) {
        judgePop.textContent = label;
        judgePop.className = `pjsk-judge-pop is-pop ${cls}`;
        clearTimeout(judgePop._t);
        judgePop._t = setTimeout(() => {
            judgePop.classList.remove('is-pop');
        }, 380);
    }

    function syncScoreHud() {
        scoreEl.textContent = String(score).padStart(6, '0');
        maxComboEl.textContent = String(maxCombo);
        comboNum.textContent = String(combo);
        comboBox.classList.toggle('is-active', combo >= 2);
    }

    function clearNotesDOM() {
        highwayEl.querySelectorAll('.pjsk-note').forEach(el => el.remove());
        activeNotes = [];
    }

    function finishLiveShow() {
        playing = false;
        cancelAnimationFrame(rafId);
        clearNotesDOM();
        startBtn.disabled = false;
        startBtn.textContent = '↻ PLAY AGAIN';

        const song = pjskData.songs.at(selectedIdx);
        if (!tasEnabled) {
            const prevBest = Number(localStorage.getItem(`afcs_pjsk_best_${song.id}`) || '0');
            if (score > prevBest) {
                localStorage.setItem(`afcs_pjsk_best_${song.id}`, String(score));
            }
        }
        syncSongMeta();

        const isAP = counts.miss === 0 && counts.good === 0 && counts.great === 0 && counts.perfect > 0;
        const isFC = counts.miss === 0 && (counts.perfect + counts.great + counts.good) > 0;
        const badgeText = tasEnabled
        ? '🤖 TAS DEMO COMPLETE (0 🪙)'
        : isAP
        ? '🌈 ALL PERFECT!!'
        : isFC
        ? '💎 FULL COMBO!'
        : '✨ SHOW CLEAR!';

        let coinTag = '';
        if (!tasEnabled) {
            const coinsEarned = Math.max(15, Math.round(score / 450) + (isAP ? 50 : isFC ? 30 : 0));
            const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
            localStorage.setItem('afcs_coins', String(prevCoins + coinsEarned));
            coinTag = ` (+${coinsEarned} 🪙 AFCS Coins)`;
        }

        resultBanner.innerHTML = `
            <div class="pjsk-res-badge">${badgeText}${coinTag}</div>
            <div class="pjsk-res-breakdown">
                <span style="color:#f0abfc;">PERFECT: ${counts.perfect}</span> •
                <span style="color:#f472b6;">GREAT: ${counts.great}</span> •
                <span style="color:#38bdf8;">GOOD: ${counts.good}</span> •
                <span style="color:#94a3b8;">MISS: ${counts.miss}</span>
            </div>
        `;
        resultBanner.classList.add('is-visible');

        const rect = highwayEl.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#38bdf8', '#f472b6', '#facc15', '#ffffff'], isFC ? 52 : 28);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, idx) => {
            setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 70);
        });
    }

    function triggerLaneHit(laneIdx, isFlickInput = false, forcePerfect = false) {
        const laneEl = laneEls.at(laneIdx);
        const padEl = padEls.at(laneIdx);
        if (laneEl) {
            laneEl.classList.add('is-lit');
            setTimeout(() => laneEl.classList.remove('is-lit'), 120);
        }
        if (padEl) {
            padEl.classList.add(isFlickInput ? 'is-flicked' : 'is-pressed');
            setTimeout(() => padEl.classList.remove('is-pressed', 'is-flicked'), 130);
        }

        if (!playing) {
            const baseNotes = Array.of(523.25, 587.33, 659.25, 783.99);
            playBeep(baseNotes.at(laneIdx) * (isFlickInput ? 1.5 : 1), 0.08, isFlickInput ? 'sawtooth' : 'triangle', 0.04);
            return;
        }

        const elapsed = (performance.now() - startTime) / 1000;
        const candidates = activeNotes.filter(n => !n.hit && n.lane === laneIdx && Math.abs(n.t - elapsed) <= 0.24);
        if (!candidates.length) return;

        candidates.sort((a, b) => Math.abs(a.t - elapsed) - Math.abs(b.t - elapsed));
        const target = candidates.at(0);
        const diff = forcePerfect ? 0 : Math.abs(target.t - elapsed);

        if (target.type === 'flick' && !isFlickInput && !forcePerfect) {
            target.hit = true;
            if (target.el) target.el.remove();
            counts.good++;
            combo++;
            if (combo > maxCombo) maxCombo = combo;
            score += 450;
            showJudgment('TAP (FLICK ▲!)', 'is-good');
            playBeep(target.f * 0.85, 0.08, 'sine', 0.035);
            syncScoreHud();
            return;
        }

        target.hit = true;
        if (target.el) target.el.remove();

        const mult = (target.type === 'gold' || target.type === 'flick') ? 2 : 1;
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        if (diff <= 0.08) {
            counts.perfect++;
            score += 1000 * mult + combo * 15;
            const label = target.type === 'flick' ? 'FLICK PERFECT! ▲' : target.type === 'gold' ? 'CRITICAL PERFECT!' : 'PERFECT!';
            showJudgment(label, 'is-perfect');
            playBeep(target.f, 0.11, target.type === 'flick' ? 'sawtooth' : 'triangle', 0.055);
        } else if (diff <= 0.15) {
            counts.great++;
            score += 700 * mult + combo * 10;
            showJudgment(target.type === 'flick' ? 'FLICK GREAT! ▲' : 'GREAT!', 'is-great');
            playBeep(target.f, 0.1, 'sine', 0.045);
        } else {
            counts.good++;
            score += 400 * mult;
            showJudgment('GOOD', 'is-good');
            playBeep(target.f * 0.95, 0.08, 'sine', 0.035);
        }
        const padRect = padEl.getBoundingClientRect();
        const burstColors = target.type === 'flick'
        ? ['#f472b6', '#fda4af', '#ffffff']
        : target.type === 'gold'
        ? ['#facc15', '#fef08a', '#ffffff']
        : ['#38bdf8', '#bae6fd', '#ffffff'];
        spawnBurst(padRect.left + padRect.width / 2, padRect.top, burstColors, mult === 2 ? 18 : 10);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        syncScoreHud();
    }
    function startLiveShow() {
        cancelAnimationFrame(rafId);
        clearNotesDOM();
        resultBanner.classList.remove('is-visible');
        const song = pjskData.songs.at(selectedIdx);
        score = 0;
        combo = 0;
        maxCombo = 0;
        counts = { perfect: 0, great: 0, good: 0, miss: 0 };
        syncScoreHud();
        playing = true;
        startBtn.disabled = true;
        startBtn.textContent = tasEnabled ? '🤖 TAS AUTO-PLAYING...' : '🎵 3D LIVE IN PROGRESS...';
        activeNotes = song.notes.map(n => {
            const el = document.createElement('div');
            el.className = `pjsk-note is-${n.type}`;
            if (n.type === 'flick') el.textContent = '▲';
            el.style.left = `calc(${n.lane * 25}% + 6px)`;
            el.style.width = 'calc(25% - 12px)';
            el.style.display = 'none';
            highwayEl.appendChild(el);
            return { ...n, hit: false, el };
        });
        startTime = performance.now();
        const fallDuration = 0.44;

        function loop(now) {
            if (!playing) return;
            const elapsed = (now - startTime) / 1000;
            const hitLineY = highwayEl.clientHeight - 18;

            for (const n of activeNotes) {
                if (n.hit) continue;
                const timeUntilHit = n.t - elapsed;

                if (tasEnabled && timeUntilHit <= 0.012 && timeUntilHit >= -0.05) {
                    triggerLaneHit(n.lane, n.type === 'flick', true);
                    continue;
                }

                if (timeUntilHit < -0.22) {
                    n.hit = true;
                    if (n.el) n.el.remove();
                    counts.miss++;
                    combo = 0;
                    showJudgment('MISS', 'is-miss');
                    syncScoreHud();
                    continue;
                }

                if (timeUntilHit <= fallDuration) {
                    const linearProgress = 1 - (timeUntilHit / fallDuration);
                    const curvedProgress = Math.pow(linearProgress, 1.38);
                    const topPx = curvedProgress * hitLineY;
                    const scaleX = 0.45 + curvedProgress * 0.62;
                    const scaleY = 0.45 + curvedProgress * 0.65;
                    n.el.style.display = 'flex';
                    n.el.style.opacity = String(Math.min(1, 0.25 + linearProgress * 1.4));
                    n.el.style.transform = `translate3d(0, ${topPx.toFixed(1)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
                }
            }

            if (elapsed >= song.durationSec) {
                finishLiveShow();
                return;
            }

            rafId = requestAnimationFrame(loop);
        }
        rafId = requestAnimationFrame(loop);
    }
    padEls.forEach(pad => {
        let startY = 0;
        let fired = false;
        pad.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            if (tasEnabled && playing) return;
            startY = e.clientY;
            fired = false;
            pad.setPointerCapture(e.pointerId);
        });
        pad.addEventListener('pointermove', (e) => {
            if (fired || startY === 0) return;
            if (startY - e.clientY >= 18) {
                fired = true;
                startY = 0;
                triggerLaneHit(Number(pad.dataset.lane), true);
            }
        });
        pad.addEventListener('pointerup', () => {
            if (!fired && startY !== 0) {
                triggerLaneHit(Number(pad.dataset.lane), false);
            }
            startY = 0;
            fired = false;
        });
    });
    window.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active') || e.repeat) return;
        if (tasEnabled && playing) return;
        const k = e.key.toLowerCase();
        if (k === 'd') triggerLaneHit(0, false);
        else if (k === 'f') triggerLaneHit(1, false);
        else if (k === 'j') triggerLaneHit(2, false);
        else if (k === 'k') triggerLaneHit(3, false);
        else if (k === 'e') triggerLaneHit(0, true);
        else if (k === 'r') triggerLaneHit(1, true);
        else if (k === 'i') triggerLaneHit(2, true);
        else if (k === 'o') triggerLaneHit(3, true);

    });

    tasBtn.addEventListener('click', () => {
        tasEnabled = !tasEnabled;
        tasBtn.textContent = tasEnabled ? '🤖 TAS: ON' : '🤖 TAS: OFF';
        tasBtn.classList.toggle('is-active', tasEnabled);
        playBeep(tasEnabled ? 880 : 440, 0.08, 'square', 0.04);
    });
    modal.querySelector('#pjskPrevSong').addEventListener('click', () => {
        if (playing) return;
        selectedIdx = (selectedIdx - 1 + pjskData.songs.length) % pjskData.songs.length;
        syncSongMeta();
        playBeep(523.25, 0.06, 'triangle', 0.04);
    });
    modal.querySelector('#pjskNextSong').addEventListener('click', () => {
        if (playing) return;
        selectedIdx = (selectedIdx + 1) % pjskData.songs.length;
        syncSongMeta();
        playBeep(659.25, 0.06, 'triangle', 0.04);
    });
    function openPjskModal() {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('pjsk');
        resultBanner.classList.remove('is-visible');
        syncSongMeta();
        clearNotesDOM();
        score = 0;
        combo = 0;
        maxCombo = 0;
        syncScoreHud();
        startBtn.disabled = false;
        startBtn.textContent = '▶ START 3D LIVE SHOW';
        modal.classList.add('active');
        [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
            setTimeout(() => playBeep(f, 0.1, 'triangle', 0.045), idx * 55);
        });
    }
    function closePjskModal() {
        playing = false;
        cancelAnimationFrame(rafId);
        clearNotesDOM();
        modal.classList.remove('active');
    }
    startBtn.addEventListener('click', startLiveShow);
    closeBtn.addEventListener('click', closePjskModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closePjskModal();
    });
    window.openPjskLiveGame = openPjskModal;
    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'pjsk' || val === 'sekai' || val === 'wonderhoi') {
                DOM.searchInput.value = '';
                filterCards();
                openPjskModal();
                return true;
            }
            return false;
        });
    }
}
