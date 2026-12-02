let masterSfxGain = null;
function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
        sharedAudioCtx = new AudioCtx();
        masterSfxGain = sharedAudioCtx.createGain();
        masterSfxGain.connect(sharedAudioCtx.destination);
    }
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
    syncSfxGain();
    return sharedAudioCtx;
}
function getSfxDestination() {
    const ctx = getAudioContext();
    return masterSfxGain || (ctx ? ctx.destination : null);
}
function syncSfxGain() {
    if (!masterSfxGain || !sharedAudioCtx) return;
    const effectiveVol = (STATE.masterMuted || STATE.sfxMuted)
    ? 0
    : Math.max(0, Math.min(1, STATE.masterVol * STATE.sfxVol));
    masterSfxGain.gain.setValueAtTime(effectiveVol, sharedAudioCtx.currentTime);
}
window.addEventListener('pointerdown', () => {
    try { getAudioContext(); } catch (_) { }
}, { passive: true });
function playBeep(freq = 520, duration = 0.08, type = 'square', vol = 0.04) {
    if (STATE.masterMuted || STATE.sfxMuted || STATE.masterVol === 0 || STATE.sfxVol === 0) return;
    try {
        const ctx = getAudioContext();
        const dest = getSfxDestination();
        if (!ctx || !dest) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    } catch (_) { }
}
function startSustainedNote(freq, waveType = 'triangle') {
    if (STATE.masterMuted || STATE.sfxMuted || STATE.masterVol === 0 || STATE.sfxVol === 0) return null;
    try {
        const ctx = getAudioContext();
        const dest = getSfxDestination();
        if (!ctx || !dest) return null;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = waveType;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);

        let released = false;
        return function releaseNote() {
            if (released) return;
            released = true;
            const t = ctx.currentTime;
            gain.gain.cancelScheduledValues(t);
            gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
            osc.stop(t + 0.28);
        };
    } catch (_) {
        return null;
    }
}
function startHideUiToggle() {
    if (document.getElementById('afcs-hide-ui-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'afcs-hide-ui-btn';
    btn.type = 'button';
    btn.title = 'Toggle Clean View / Hide HUD Overlays [H]';
    btn.textContent = '👁️ Hide UI';
    document.body.appendChild(btn);

    function setHidden(hidden) {
        document.body.classList.toggle('afcs-ui-hidden', hidden);
        btn.textContent = hidden ? '👁️ Show UI' : '👁️ Hide UI';
    }

    btn.onclick = () => {
        const next = !document.body.classList.contains('afcs-ui-hidden');
        setHidden(next);
        if (typeof playBeep === 'function') playBeep(next ? 420 : 620, 0.06, 'sine', 0.035);
    };

    window.addEventListener('keydown', (e) => {
        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
        if (e.code === 'KeyH' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            btn.click();
        }
    });
}
function startAudioControls() {
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'audio-toggle-btn settings-hub-btn';
    toggleBtn.title = 'Site Settings (Audio, Graphics & Waves)';
    toggleBtn.textContent = '⚙️';

    const mixer = document.createElement('div');
    mixer.className = 'audio-mixer-popover settings-hub-popover';
    mixer.innerHTML = `
        <div class="mixer-header">
            <span>⚙️ SITE SETTINGS</span>
            <button type="button" class="mixer-close-btn" title="Close">&times;</button>
        </div>

        <div class="settings-section-label">AUDIO MIXER</div>
        <div class="mixer-row">
            <div class="mixer-label-row">
                <button type="button" class="mixer-mute-chip" id="muteMasterBtn">🔊 Master</button>
                <span class="mixer-pct" id="masterPct">80%</span>
            </div>
            <input type="range" class="mixer-slider" id="masterSlider" min="0" max="100" step="1">
        </div>

        <div class="mixer-row">
            <div class="mixer-label-row">
                <button type="button" class="mixer-mute-chip" id="muteMusicBtn">🎵 Music</button>
                <span class="mixer-pct" id="musicPct">15%</span>
            </div>
            <input type="range" class="mixer-slider" id="musicSlider" min="0" max="100" step="1">
        </div>

        <div class="mixer-row">
            <div class="mixer-label-row">
                <button type="button" class="mixer-mute-chip" id="muteSfxBtn">⚡ SFX</button>
                <span class="mixer-pct" id="sfxPct">70%</span>
            </div>
            <input type="range" class="mixer-slider" id="sfxSlider" min="0" max="100" step="1">
        </div>

        <div class="settings-divider"></div>
        <div class="settings-section-label">DISPLAY & VISUALS</div>

        <div class="settings-action-row">
            <span>Low Detail Mode (FPS)</span>
            <button type="button" class="mixer-mute-chip" id="settingsLdmBtn">OFF</button>
        </div>

        <div class="settings-action-row">
            <span>Background Waves</span>
            <button type="button" class="mixer-mute-chip" id="settingsWaveBtn">Animated</button>
        </div>
        <div class="settings-divider"></div>
        <div class="settings-action-row">
            <span>Official Showcase</span>
            <button type="button" class="mixer-mute-chip" id="settingsFormalBtn">Return ↗</button>
        </div>
        <div class="settings-action-row">
        <span>Collectible Binder</span>
        <button type="button" class="mixer-mute-chip" id="settingsTcgBtn">🃏 Cards</button>
    </div>
    `;

    document.body.appendChild(toggleBtn);
    document.body.appendChild(mixer);
    const formalBtn = mixer.querySelector('#settingsFormalBtn');
    if (formalBtn) {
        formalBtn.addEventListener('click', () => {
            window.location.href = 'https://voxxiethelamb.github.io/beyondthemanger/';
        });
    }
    const masterSlider = mixer.querySelector('#masterSlider');
    const musicSlider = mixer.querySelector('#musicSlider');
    const sfxSlider = mixer.querySelector('#sfxSlider');

    const masterPct = mixer.querySelector('#masterPct');
    const musicPct = mixer.querySelector('#musicPct');
    const sfxPct = mixer.querySelector('#sfxPct');

    const muteMasterBtn = mixer.querySelector('#muteMasterBtn');
    const muteMusicBtn = mixer.querySelector('#muteMusicBtn');
    const muteSfxBtn = mixer.querySelector('#muteSfxBtn');

    const ldmBtn = mixer.querySelector('#settingsLdmBtn');
    const waveBtn = mixer.querySelector('#settingsWaveBtn');

    function syncAllAudioUI() {
        const mVal = Math.round(STATE.masterVol * 100);
        const bgmVal = Math.round(STATE.musicVol * 100);
        const sfxVal = Math.round(STATE.sfxVol * 100);

        masterSlider.value = mVal;
        musicSlider.value = bgmVal;
        sfxSlider.value = sfxVal;

        masterPct.textContent = STATE.masterMuted ? 'MUTED' : `${mVal}%`;
        musicPct.textContent = (STATE.masterMuted || STATE.musicMuted) ? 'MUTED' : `${bgmVal}%`;
        sfxPct.textContent = (STATE.masterMuted || STATE.sfxMuted) ? 'MUTED' : `${sfxVal}%`;

        muteMasterBtn.classList.toggle('is-muted', STATE.masterMuted);
        muteMusicBtn.classList.toggle('is-muted', STATE.musicMuted);
        muteSfxBtn.classList.toggle('is-muted', STATE.sfxMuted);

        const allSilent = STATE.masterMuted || (STATE.musicMuted && STATE.sfxMuted) || mVal === 0;
        toggleBtn.classList.toggle('is-muted', allSilent);

        syncSfxGain();
        if (typeof window.syncPraiseAudio === 'function') {
            window.syncPraiseAudio();
        }
    }
    const tcgBtn = mixer.querySelector('#settingsTcgBtn');
    if (tcgBtn) {
        tcgBtn.addEventListener('click', () => {
            mixer.classList.remove('is-open');
            toggleBtn.classList.remove('is-open');
            if (typeof window.openTradingCardBinder === 'function') {
                window.openTradingCardBinder();
            }
        });
    }
    masterSlider.addEventListener('input', () => {
        STATE.masterVol = Number(masterSlider.value) / 100;
        if (STATE.masterVol > 0) STATE.masterMuted = false;
        localStorage.setItem('afcsMasterVol', String(STATE.masterVol));
        localStorage.setItem('afcsMasterMuted', String(STATE.masterMuted));
        syncAllAudioUI();
    });

    musicSlider.addEventListener('input', () => {
        STATE.musicVol = Number(musicSlider.value) / 100;
        if (STATE.musicVol > 0) STATE.musicMuted = false;
        localStorage.setItem('afcsMusicVol', String(STATE.musicVol));
        localStorage.setItem('afcsMusicMuted', String(STATE.musicMuted));
        syncAllAudioUI();
    });

    sfxSlider.addEventListener('input', () => {
        STATE.sfxVol = Number(sfxSlider.value) / 100;
        if (STATE.sfxVol > 0) STATE.sfxMuted = false;
        localStorage.setItem('afcsSfxVol', String(STATE.sfxVol));
        localStorage.setItem('afcsSfxMuted', String(STATE.sfxMuted));
        syncAllAudioUI();
    });

    sfxSlider.addEventListener('change', () => {
        playBeep(620, 0.06, 'sine', 0.045);
    });

    muteMasterBtn.addEventListener('click', () => {
        STATE.masterMuted = !STATE.masterMuted;
        localStorage.setItem('afcsMasterMuted', String(STATE.masterMuted));
        syncAllAudioUI();
        if (!STATE.masterMuted) playBeep(580, 0.07, 'sine', 0.045);
    });

    muteMusicBtn.addEventListener('click', () => {
        STATE.musicMuted = !STATE.musicMuted;
        localStorage.setItem('afcsMusicMuted', String(STATE.musicMuted));
        syncAllAudioUI();
        playBeep(520, 0.05, 'sine', 0.035);
    });

    muteSfxBtn.addEventListener('click', () => {
        STATE.sfxMuted = !STATE.sfxMuted;
        localStorage.setItem('afcsSfxMuted', String(STATE.sfxMuted));
        syncAllAudioUI();
        if (!STATE.sfxMuted) playBeep(660, 0.07, 'sine', 0.045);
    });

    // Low Detail Mode (LDM) Sync
    let ldmOn = localStorage.getItem('afcs_ldm') === 'true';
    function syncLDM() {
        STATE.ldmActive = ldmOn;
        document.body.classList.toggle('ldm-active', ldmOn);
        ldmBtn.textContent = ldmOn ? 'ON (Fast)' : 'OFF';
        ldmBtn.classList.toggle('is-active-chip', ldmOn);
        if (!ldmOn && typeof window.wakeStarCanvas === 'function') {
            window.wakeStarCanvas();
        }
    }
    syncLDM();

    ldmBtn.addEventListener('click', () => {
        ldmOn = !ldmOn;
        localStorage.setItem('afcs_ldm', String(ldmOn));
        syncLDM();
        playBeep(ldmOn ? 420 : 680, 0.06, 'sine', 0.035);
    });

    // Background Waves Sync
    let savedMode = localStorage.getItem('afcs_waves_mode');
    if (savedMode === null) {
        savedMode = localStorage.getItem('afcs_waves_paused') === 'true' ? '1' : '0';
    }
    let waveMode = Number(savedMode) || 0;

    function syncWaveState(mode) {
        document.body.classList.toggle('waves-paused', mode === 1);
        document.body.classList.toggle('waves-hidden', mode === 2);
        if (mode === 0) waveBtn.textContent = 'Animated';
        else if (mode === 1) waveBtn.textContent = 'Paused';
        else waveBtn.textContent = 'Hidden';
        waveBtn.classList.toggle('is-muted', mode === 2);
    }
    syncWaveState(waveMode);

    waveBtn.addEventListener('click', () => {
        waveMode = (waveMode + 1) % 3;
        localStorage.setItem('afcs_waves_mode', String(waveMode));
        localStorage.setItem('afcs_waves_paused', String(waveMode === 1));
        syncWaveState(waveMode);
        const tones = Array.of(480, 360, 620);
        playBeep(tones.at(waveMode), 0.06, 'sine', 0.03);
    });
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mixer.classList.toggle('is-open');
        toggleBtn.classList.toggle('is-open', isOpen);
        playBeep(isOpen ? 640 : 440, 0.05, 'sine', 0.035);
    });

    mixer.querySelector('.mixer-close-btn').addEventListener('click', () => {
        mixer.classList.remove('is-open');
        toggleBtn.classList.remove('is-open');
    });

    window.addEventListener('click', (e) => {
        if (mixer.classList.contains('is-open') && !mixer.contains(e.target) && e.target !== toggleBtn) {
            mixer.classList.remove('is-open');
            toggleBtn.classList.remove('is-open');
        }
    });

    syncAllAudioUI();

    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => playBeep(620, 0.045, 'sine', 0.03));
    });

    STATE.onClosePanel.push(() => {
        playBeep(420, 0.06, 'sine', 0.03);
        setTimeout(() => playBeep(320, 0.08, 'sine', 0.03), 55);
    });
}
function playTeacherChord() {
    if (STATE.masterMuted || STATE.sfxMuted || STATE.masterVol === 0 || STATE.sfxVol === 0) return;
    const notes = [261.63, 329.63, 392.00, 523.25];
    notes.forEach((freq, idx) => {
        setTimeout(() => playBeep(freq, 0.8, 'triangle', 0.12), idx * 80);
    });
}
