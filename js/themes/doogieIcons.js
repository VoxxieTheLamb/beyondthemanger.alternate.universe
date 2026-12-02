function startDoggieUfoJumper() {
    if (document.getElementById('doggieUfoJumper')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'doggieUfoJumper';
    btn.className = 'doggie-ufo-jumper';
    btn.title = 'Click to UFO-hop to the next section!';
    btn.innerHTML = `
        <span class="doggie-ufo-icon-wrap"></span>
        <span class="doggie-ufo-label">Jump to Cast &amp; Crew</span>
    `;
    document.body.appendChild(btn);

    const labelEl = btn.querySelector('.doggie-ufo-label');

    function getSections() {
        const list = [
            { label: 'Top (Title)', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }
        ];
        const synopsis = document.querySelector('#synopsis, .synopsis-card, .about-section');
        if (synopsis) list.push({ label: 'Synopsis', action: () => synopsis.scrollIntoView({ behavior: 'smooth', block: 'center' }) });

        const cast = document.querySelector('.People');
        if (cast) list.push({ label: 'Cast & Crew', action: () => cast.scrollIntoView({ behavior: 'smooth', block: 'start' }) });

        const floorplan = document.querySelector('#floorplan, .floorplan-card');
        if (floorplan) list.push({ label: 'Venue Floorplan', action: () => floorplan.scrollIntoView({ behavior: 'smooth', block: 'center' }) });

        const scripture = document.querySelector('.scripture-card, #scripture');
        if (scripture) list.push({ label: 'Scripture & FAQ', action: () => scripture.scrollIntoView({ behavior: 'smooth', block: 'center' }) });

        return list;
    }

    let stepIdx = 1;
    function syncNextLabel() {
        const sections = getSections();
        const next = sections[stepIdx % sections.length];
        labelEl.textContent = `Jump to ${next.label}`;
    }

    syncNextLabel();

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sections = getSections();
        const target = sections[stepIdx % sections.length];
        stepIdx = (stepIdx + 1) % sections.length;
        btn.classList.remove('is-hopping');
        void btn.offsetWidth;
        btn.classList.add('is-hopping');

        const rect = btn.getBoundingClientRect();
        if (typeof spawnBurst === 'function') {
            spawnBurst(rect.left + 25, rect.top + 20, ['#ff00dd', '#fff04d', '#ffae42', '#ffffff'], 18);
        }
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof playBeep === 'function') {
            playBeep(392.00, 0.06, 'sawtooth', 0.045);
            setTimeout(() => playBeep(587.33, 0.09, 'triangle', 0.045), 45);
        }

        target.action();
        syncNextLabel();
    });
}
let griefMenuInitialized = false;
function startGriefContextMenu() {
    if (griefMenuInitialized) return;
    griefMenuInitialized = true;

    let griefMenu = null;
    function closeGriefMenu() {
        if (griefMenu) {
            griefMenu.remove();
            griefMenu = null;
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (griefMenu && !e.target.closest('.griefer-context-menu')) closeGriefMenu();
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeGriefMenu();
    });
    window.addEventListener('scroll', closeGriefMenu, { passive: true });

    document.addEventListener('contextmenu', (e) => {
        if (!document.body.classList.contains('theme-griefer')) return;
        e.preventDefault();
        e.stopPropagation();
        closeGriefMenu();

        const isBordersOn = document.body.classList.contains('grief-highlights-active');

        const menu = document.createElement('div');
        menu.className = 'griefer-context-menu';
        menu.innerHTML = `
            <div class="grief-ctx-header">
                <span>🔥 GRIEF.EXE // DOGGIE WAVE</span>
                <span class="grief-ctx-badge">80%</span>
            </div>
            <div class="grief-ctx-item" data-act="roster">
                <span>🎭 Jump to Cast & Crew</span>
                <span class="grief-ctx-key">Roster</span>
            </div>
            <div class="grief-ctx-item" data-act="codex">
                <span>📖 Open Secret Codex</span>
                <span class="grief-ctx-key">Vault</span>
            </div>
            <div class="grief-ctx-item" data-act="print">
                <span>🎟️ Export Playbill</span>
                <span class="grief-ctx-key">Ctrl+P</span>
            </div>
            <div class="grief-ctx-sep"></div>
            <div class="grief-ctx-item" data-act="pulse">
                <span>⚡ Trigger Wave Pulse</span>
                <span class="grief-ctx-key">4×</span>
            </div>
            <div class="grief-ctx-item" data-act="verify">
                <span>🏆 Verify Grief (100%)</span>
                <span class="grief-ctx-key">GG</span>
            </div>
            <div class="grief-ctx-item" data-act="highlights">
                <span>⬜ ${isBordersOn ? 'Disable' : 'Enable'} Grief Borders</span>
                <span class="grief-ctx-key">UI</span>
            </div>
            <div class="grief-ctx-item" data-act="deadlocked">
                <span>🟦 Launch Deadlocked</span>
                <span class="grief-ctx-key">GD</span>
            </div>
            <div class="grief-ctx-sep"></div>
            <div class="grief-ctx-item" data-act="guiding">
                <span>🌙 Return to Guiding Light</span>
                <span class="grief-ctx-key">Reset</span>
            </div>
        `;

        document.body.appendChild(menu);
        griefMenu = menu;

        const rect = menu.getBoundingClientRect();
        const safeX = Math.max(10, Math.min(window.innerWidth - rect.width - 10, e.clientX));
        const safeY = Math.max(10, Math.min(window.innerHeight - rect.height - 10, e.clientY));
        menu.style.left = `${safeX}px`;
        menu.style.top = `${safeY}px`;

        if (typeof playBeep === 'function') playBeep(110, 0.09, 'sawtooth', 0.042);

        menu.querySelectorAll('.grief-ctx-item').forEach(item => {
            item.addEventListener('click', (ev) => {
                ev.stopPropagation();
                const act = item.dataset.act;
                closeGriefMenu();

                if (act === 'roster') {
                    document.querySelector('.People')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    if (typeof playBeep === 'function') playBeep(440, 0.1, 'triangle', 0.04);
                } else if (act === 'codex') {
                    const codexTrigger = Array.from(document.querySelectorAll('button, [role="button"], div, span')).find(el =>
                        el.textContent.trim().toLowerCase().includes('secrets:')
                    );
                    if (codexTrigger) codexTrigger.click();
                } else if (act === 'print') {
                    setTimeout(() => window.print(), 100);
                } else if (act === 'pulse') {
                    const flash = document.createElement('div');
                    flash.className = 'griefer-wave-flash';
                    document.body.appendChild(flash);
                    setTimeout(() => flash.remove(), 850);
                    if (typeof STATE !== 'undefined' && Array.isArray(STATE.particles)) {
                        STATE.particles.push({
                            type: 'SHOCKWAVE',
                            x: safeX + 80,
                            y: safeY + 60,
                            radius: 10,
                            maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.85,
                            alpha: 1.0,
                            color: '#ff00dd'
                        });
                    }
                    if (typeof spawnBurst === 'function') {
                        spawnBurst(safeX + 80, safeY + 60, ['#ff00dd', '#ffae42', '#fff04d', '#cc0000'], 48);
                    }
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    if (typeof playBeep === 'function') {
                        playBeep(110, 0.25, 'sawtooth', 0.14);
                        setTimeout(() => playBeep(82.41, 0.45, 'sawtooth', 0.16), 90);
                    }
                } else if (act === 'verify') {
                    if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(160);
                    const banner = document.createElement('div');
                    banner.className = 'theme-announce-banner';
                    banner.style.borderColor = '#fff04d';
                    banner.style.background = 'linear-gradient(135deg, rgba(20, 0, 0, 0.97), rgba(75, 0, 45, 0.95))';
                    banner.style.color = '#fff04d';
                    banner.style.boxShadow = '0 0 32px rgba(255, 0, 221, 0.85), 0 0 48px rgba(255, 240, 77, 0.55)';
                    banner.textContent = '🔥 NEW BEST! 80% ➔ 100% // GRIEF VERIFIED BY DOGGIE!';
                    document.body.appendChild(banner);
                    setTimeout(() => banner.remove(), 3000);

                    if (typeof spawnBurst === 'function') {
                        spawnBurst(window.innerWidth / 2, window.innerHeight * 0.45, ['#ff00dd', '#fff04d', '#ffffff', '#cc0000'], 60);
                    }
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    if (typeof playBeep === 'function') {
                        [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
                            setTimeout(() => playBeep(f, 0.18, 'triangle', 0.055), i * 80);
                        });
                    }
                } else if (act === 'highlights') {
                    document.body.classList.toggle('grief-highlights-active');
                } else if (act === 'deadlocked') {
                    const input = document.getElementById('searchInput');
                    if (input) {
                        input.value = 'deadlocked';
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                } else if (act === 'guiding') {
                    if (typeof window.applyTheme === 'function') window.applyTheme('blue');
                }
            });
        });
    }, true);
}
function startDoggieCubeJumper() {
    if (document.getElementById('doggieCubeJumper')) return;

    const cards = Array.from(document.querySelectorAll('.PeoplePics'));
    if (!cards.length) return;

    const homeCard = cards.find(c => {
        const txt = c.querySelector('.overlay-text')?.textContent.toLowerCase() || '';
        return txt.includes('abrena') || txt.includes('caleb');
    }) || cards[0];

    const homeWrapper = homeCard.closest('.PersonWrapper') || homeCard;
    if (getComputedStyle(homeWrapper).position === 'static') {
        homeWrapper.style.position = 'relative';
    }

    const cubeEl = document.createElement('div');
    cubeEl.id = 'doggieCubeJumper';
    cubeEl.className = 'doggie-cube-jumper';
    homeWrapper.appendChild(cubeEl);

    let currentHost = homeWrapper;

    document.addEventListener('click', (e) => {
        if (!document.body.classList.contains('theme-griefer')) return;
        const clickedCard = e.target.closest('.PeoplePics');
        if (!clickedCard) return;

        const targetWrapper = clickedCard.closest('.PersonWrapper') || clickedCard;
        if (targetWrapper === currentHost) return;

        if (getComputedStyle(targetWrapper).position === 'static') {
            targetWrapper.style.position = 'relative';
        }

        currentHost = targetWrapper;
        targetWrapper.appendChild(cubeEl);

        cubeEl.classList.remove('is-jumping');
        void cubeEl.offsetWidth;
        cubeEl.classList.add('is-jumping');

        const rect = targetWrapper.getBoundingClientRect();
        if (typeof spawnBurst === 'function') {
            spawnBurst(rect.left + rect.width / 2, rect.top, ['#ff00dd', '#fff04d', '#ffae42', '#ffffff'], 16);
        }
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof playBeep === 'function') {
            playBeep(330, 0.05, 'square', 0.04);
            setTimeout(() => playBeep(523.25, 0.08, 'triangle', 0.04), 45);
        }
    }, true);
}
function startDoggieSpiderToggle() {
    if (document.getElementById('doggieSpiderToggle')) return;

    const track = document.createElement('button');
    track.type = 'button';
    track.id = 'doggieSpiderToggle';
    track.className = 'doggie-spider-track';
    track.title = 'Spider Teleport: Warp to flip ALL Alter-Egos!';
    track.innerHTML = `
        <span class="doggie-spider-pad"></span>
        <span class="doggie-spider-track-laser"></span>
        <span class="doggie-spider-icon"></span>
        <span class="doggie-spider-pad"></span>
    `;
    document.body.appendChild(track);

    let allAltersActive = false;

    const alterRoster = [
        { match: 'sevilla',      altClass: 'is-vox-pfp',      altSrc: 'otherpics/Vox.jpg' },
        { match: 'angeles',      altClass: 'is-zerotwo-pfp',  altSrc: 'otherpics/ZeroTwo.jpg' },
        { match: 'del rosario',  altClass: 'is-carl-pfp',     altSrc: 'otherpics/CarlGrimes.jfif' },
        { match: 'suzon',        altClass: 'is-cortis-pfp',   altSrc: 'otherpics/CortisGroup.jpg' },
        { match: 'dela cruz',    altClass: 'is-kobe-pfp',     altSrc: 'otherpics/Kobe.jpg' },
        { match: 'mantal',       altClass: 'is-crowbar-pfp',  altSrc: 'otherpics/crowbar.jpg' },
        { match: 'abrena',       altCardClass: 'quirk-cyn-solver', altSrc: 'otherpics/Cyn.jpg' },

        { match: 'euler',        altCardClass: 'is-newton-mode', altSrc: 'otherpics/Newton.jpg',  origName: 'Leonhard Euler',    altName: 'Sir Isaac Newton' },
        { match: 'curry',        altCardClass: 'is-jordan-mode', altSrc: 'otherpics/Jordan.jpg',  origName: 'Stephen Curry',     altName: 'Michael Jordan' },
        { match: 'einstein',     altCardClass: 'is-galileo-mode', altSrc: 'otherpics/Galileo.jpg', origName: 'Albert Einstein',   altName: 'Galileo Galilei' },
        { match: 'doggie',       altCardClass: 'is-zoink-mode',  altSrc: 'otherpics/zoink.jpg',   origName: 'Doggie',            altName: 'Zoink' },
        { match: 'tesla',        altCardClass: 'is-gauss-mode',  altSrc: 'otherpics/gauss.jpg',   origName: 'Nikola Tesla',      altName: 'Carl Friedrich Gauss' }
    ];

    track.addEventListener('click', (e) => {
        e.stopPropagation();
        allAltersActive = !allAltersActive;

        track.classList.toggle('is-active', allAltersActive);
        track.classList.remove('is-warping');
        void track.offsetWidth;
        track.classList.add('is-warping');

        const cards = Array.from(document.querySelectorAll('.PeoplePics'));
        cards.forEach((card, idx) => {
            const nameEl = card.querySelector('.overlay-text');
            if (!nameEl) return;
            const raw = nameEl.textContent.toLowerCase();

            const entry = alterRoster.find(item =>
                raw.includes(item.match) ||
                (item.origName && raw === item.origName.toLowerCase()) ||
                (item.altName && raw === item.altName.toLowerCase())
            );
            if (!entry) return;

            const img = card.querySelector('img');
            const mono = card.querySelector('.monogram-avatar');

            if (allAltersActive) {
                if (img) {
                    if (!img.dataset.spiderOrigSrc) img.dataset.spiderOrigSrc = img.getAttribute('src') || '';
                    img.style.display = 'block';
                    img.src = entry.altSrc;
                    if (entry.altClass) img.classList.add(entry.altClass);
                }
                if (mono) mono.style.display = 'none';
                if (entry.altCardClass) card.classList.add(entry.altCardClass);
                if (entry.altName) nameEl.textContent = entry.altName;
            } else {
                if (img) {
                    if (entry.altClass) img.classList.remove(entry.altClass);
                    if (mono) {
                        img.style.display = 'none';
                        mono.style.display = 'flex';
                    } else if (img.dataset.spiderOrigSrc) {
                        img.src = img.dataset.spiderOrigSrc;
                    }
                }
                if (entry.altCardClass) card.classList.remove(entry.altCardClass);
                if (entry.origName) nameEl.textContent = entry.origName;
            }

            if (idx % 3 === 0) {
                const r = card.getBoundingClientRect();
                if (r.top >= 0 && r.bottom <= window.innerHeight) {
                    const beam = document.createElement('div');
                    beam.className = 'doggie-spider-beam';
                    beam.style.left = `${r.left + r.width / 2}px`;
                    document.body.appendChild(beam);
                    setTimeout(() => beam.remove(), 450);
                }
            }
        });

        const tRect = track.getBoundingClientRect();
        const burstY = allAltersActive ? tRect.top + 26 : tRect.bottom - 26;
        if (typeof spawnBurst === 'function') {
            spawnBurst(tRect.left + tRect.width / 2, burstY, ['#ff00dd', '#fff04d', '#ffae42', '#ffffff'], 24);
        }
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(120);
        if (typeof playBeep === 'function') {
            playBeep(allAltersActive ? 220 : 660, 0.05, 'sawtooth', 0.05);
            setTimeout(() => playBeep(allAltersActive ? 880 : 293.66, 0.1, 'square', 0.05), 35);
        }
    });
}
function startDoggieShipScrollRider() {
    if (document.getElementById('doggieShipScrollRider')) return;

    const shipEl = document.createElement('div');
    shipEl.id = 'doggieShipScrollRider';
    shipEl.className = 'doggie-ship-scroll-rider';
    document.body.appendChild(shipEl);

    let lastScrollY = window.scrollY;
    let tiltTimer = null;

    function syncShipPosition() {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        const x = Math.max(4, Math.min(window.innerWidth - 58, pct * window.innerWidth - 27));


        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        const pitch = dy > 1 ? -16 : (dy < -1 ? 16 : 0);

        shipEl.style.left = `${x.toFixed(1)}px`;
        shipEl.style.transform = `rotate(${pitch}deg)`;

        clearTimeout(tiltTimer);
        tiltTimer = setTimeout(() => {
            shipEl.style.transform = 'rotate(0deg)';
        }, 140);
    }

    window.addEventListener('scroll', syncShipPosition, { passive: true });
    window.addEventListener('resize', syncShipPosition, { passive: true });
    syncShipPosition();
}
function startDoggieRobotSpotlight() {
    if (document.getElementById('doggieRobotLauncher')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'doggieRobotLauncher';
    btn.className = 'doggie-robot-launcher';
    btn.title = 'Hold to charge Robot jetpack, release to land on a random student!';
    btn.innerHTML = `
        <span class="doggie-robot-icon"></span>
        <span class="doggie-robot-label">Hold Robot to Launch</span>
    `;
    document.body.appendChild(btn);

    const labelEl = btn.querySelector('.doggie-robot-label');
    let charging = false;
    let chargeVal = 0;
    let chargeRaf = null;
    let launchLock = false;

    function updateChargeLoop() {
        if (!charging) return;
        chargeVal = Math.min(1, chargeVal + 0.022);
        btn.style.setProperty('--robot-charge', chargeVal.toFixed(3));
        const pct = Math.round(chargeVal * 100);
        labelEl.textContent = pct >= 100 ? 'MAX BOOST! Release!' : `Boosting... ${pct}%`;

        if (Math.random() < 0.35 && typeof spawnBurst === 'function') {
            const r = btn.getBoundingClientRect();
            spawnBurst(r.left + 24, r.top + 28 - chargeVal * 26, ['#ff00dd', '#fff04d', '#ffffff'], 4);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        }

        chargeRaf = requestAnimationFrame(updateChargeLoop);
    }

    function releaseAndLaunch() {
        if (!charging) return;
        charging = false;
        cancelAnimationFrame(chargeRaf);
        btn.classList.remove('is-charging');

        const startRect = btn.getBoundingClientRect();
        const startX = startRect.left + 8;
        const startY = startRect.top - chargeVal * 28;
        const power = Math.max(0.25, chargeVal);

        chargeVal = 0;
        btn.style.setProperty('--robot-charge', '0');
        labelEl.textContent = 'Hold Robot to Launch';

        if (launchLock) return;

        const visibleCards = Array.from(document.querySelectorAll('.PeoplePics')).filter(c => {
            const w = c.closest('.PersonWrapper');
            return !c.classList.contains('is-filtered-out') && (!w || w.style.display !== 'none');
        });
        if (!visibleCards.length) return;

        launchLock = true;
        const targetCard = visibleCards[Math.floor(Math.random() * visibleCards.length)];
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

        if (typeof playBeep === 'function') {
            playBeep(261.63, 0.08, 'sawtooth', 0.05);
            setTimeout(() => playBeep(523.25 + power * 260, 0.14, 'square', 0.05), 60);
        }

        setTimeout(() => {
            const endRect = targetCard.getBoundingClientRect();
            const endX = endRect.left + endRect.width / 2 - 23;
            const endY = endRect.top + endRect.height / 2 - 23;

            const flyer = document.createElement('div');
            flyer.className = 'doggie-robot-flyer';
            flyer.style.left = `${startX}px`;
            flyer.style.top = `${startY}px`;
            document.body.appendChild(flyer);

            const arcHeight = 140 + power * 180;
            const duration = 680;
            const t0 = performance.now();

            function animateFlight(now) {
                const p = Math.min(1, (now - t0) / duration);
                const ease = 1 - Math.pow(1 - p, 2.2);
                const curX = startX + (endX - startX) * ease;
                const linearY = startY + (endY - startY) * ease;
                const arcOffset = Math.sin(p * Math.PI) * arcHeight;
                const curY = linearY - arcOffset;
                const rot = p * 720;

                flyer.style.left = `${curX.toFixed(1)}px`;
                flyer.style.top = `${curY.toFixed(1)}px`;
                flyer.style.transform = `rotate(${rot.toFixed(1)}deg) scale(${(1 + Math.sin(p * Math.PI) * 0.35).toFixed(2)})`;

                if (Math.random() < 0.45 && typeof spawnBurst === 'function') {
                    spawnBurst(curX + 23, curY + 23, ['#ff00dd', '#fff04d', '#ffae42'], 4);
                    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                }

                if (p < 1) {
                    requestAnimationFrame(animateFlight);
                } else {
                    flyer.remove();
                    if (typeof spawnBurst === 'function') {
                        spawnBurst(endX + 23, endY + 23, ['#ff00dd', '#fff04d', '#ffffff', '#cc0000'], 36);
                        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                    }
                    if (typeof playBeep === 'function') {
                        playBeep(196, 0.08, 'sawtooth', 0.06);
                        setTimeout(() => playBeep(659.25, 0.16, 'triangle', 0.06), 60);
                    }
                    targetCard.classList.add('spotlight-winner');
                    setTimeout(() => targetCard.classList.remove('spotlight-winner'), 2200);
                    if (typeof openCard === 'function') openCard(targetCard);
                    launchLock = false;
                }
            }

            requestAnimationFrame(animateFlight);
        }, 320);
    }

    btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (launchLock) return;
        charging = true;
        chargeVal = 0.08;
        btn.classList.add('is-charging');
        if (typeof playBeep === 'function') playBeep(220, 0.07, 'sawtooth', 0.04);
        chargeRaf = requestAnimationFrame(updateChargeLoop);
    });

    window.addEventListener('pointerup', releaseAndLaunch);
    window.addEventListener('pointercancel', releaseAndLaunch);
}
function startDoggieSwingViewToggle() {
    if (document.getElementById('doggieSwingToggle')) return;

    const track = document.createElement('button');
    track.type = 'button';
    track.id = 'doggieSwingToggle';
    track.className = 'doggie-swing-track';
    track.title = 'Swing Gravity Flip: Fly up to toggle Grid View vs Compact View!';
    track.innerHTML = `
        <span class="doggie-swing-pad"></span>
        <span class="doggie-swing-track-trail"></span>
        <span class="doggie-swing-icon"></span>
        <span class="doggie-swing-pad"></span>
    `;
    document.body.appendChild(track);

    function syncCompactState(isCompact) {
        document.body.classList.toggle('is-compact-view', isCompact);
        track.classList.toggle('is-compact', isCompact);
        localStorage.setItem('afcs_compact_view', isCompact ? 'true' : 'false');
    }

    if (localStorage.getItem('afcs_compact_view') === 'true') {
        syncCompactState(true);
    }

    track.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextCompact = !document.body.classList.contains('is-compact-view');
        syncCompactState(nextCompact);

        track.classList.remove('is-flying');
        void track.offsetWidth;
        track.classList.add('is-flying');

        const rect = track.getBoundingClientRect();
        const burstY = nextCompact ? rect.top + 26 : rect.bottom - 26;
        if (typeof spawnBurst === 'function') {
            spawnBurst(rect.left + rect.width / 2, burstY, ['#ff00dd', '#fff04d', '#ffae42', '#ffffff'], 20);
        }
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof playBeep === 'function') {
            playBeep(nextCompact ? 392 : 587.33, 0.08, 'triangle', 0.045);
            setTimeout(() => playBeep(nextCompact ? 659.25 : 392, 0.12, 'sine', 0.045), 65);
        }
    });
}

window.addEventListener('popstate', () => {
    if (!cacebCard || !cacebCard.classList.contains('quirk-cyn-solver')) {
        cynHistoryTrapped = false;
        return;
    }
    history.pushState({ cynSolverTrap: true }, '', window.location.href);

    const trapLine = 'Giggle. Did you really think the Back button would save you?';
    lastCynSpeech = trapLine;
    spawnBadge(cacebCard, `⬡ [NAVIGATION DENIED] ${trapLine}`, 'quirk-cyn-badge', 1800);
    speakCynLine(trapLine);
    triggerScreenGlitch(160);
    syncCynSidePanel(trapLine);

    const rect = cacebCard.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#ef4444', '#ffffff'], 28);
    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
});
