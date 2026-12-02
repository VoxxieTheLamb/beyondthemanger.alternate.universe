function startHamiltonCursor() {
    const quillEl = document.createElement('div');
    quillEl.className = 'hamilton-quill-cursor';
    quillEl.innerHTML = `
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M35 2C25 4 15 13 9 24L3 35l2.5 1 5-7.5c6.5-1.5 14-6.5 19-14C32 10.5 34 5.5 35 2z" fill="#fef3c7" stroke="#78350f" stroke-width="1.6"/>
            <path d="M4.5 34.5L29 8" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M15 17l-4-1M19 13l-4.5-1M23 9.5l-4-1" stroke="#b45309" stroke-width="1.1" stroke-linecap="round"/>
            <circle cx="3.5" cy="35" r="1.8" fill="#1c1917"/>
        </svg>
    `;
    document.body.appendChild(quillEl);

    let lastQuillX = window.innerWidth / 2;
    let quillActive = false;

    window.addEventListener('pointermove', (e) => {
        const isHam = document.body.classList.contains('theme-hamilton');
        if (!isHam) {
            if (quillActive) {
                quillEl.classList.remove('is-visible');
                quillActive = false;
            }
            return;
        }

        if (!quillActive) {
            quillEl.classList.add('is-visible');
            quillActive = true;
        }

        const dx = Math.max(-18, Math.min(18, e.clientX - lastQuillX));
        lastQuillX = e.clientX;
        const tilt = dx * 0.9;

        quillEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY - 36}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        quillEl.classList.remove('is-visible');
        quillActive = false;
    });

    window.addEventListener('pointerdown', () => {
        if (!document.body.classList.contains('theme-hamilton')) return;
        quillEl.classList.add('is-writing');
        setTimeout(() => quillEl.classList.remove('is-writing'), 160);
    }, { passive: true });
}
function startEpicCursorAndStorm() {
    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    let zeusCursorMode = false;

    const epicCursor = document.createElement('div');
    epicCursor.className = 'epic-olympus-cursor';

    const tridentSVG = `
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 5L33 33" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M4 4L14 6L8 10L6 16L4 4Z" fill="#38bdf8" stroke="#fef08a" stroke-width="1.3"/>
        <path d="M13 3C10 7 10 11 13 14" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 3L11 7L15 6L13 3Z" fill="#fef08a"/>
        <path d="M3 13C7 10 11 10 14 13" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M3 13L7 11L6 15L3 13Z" fill="#fef08a"/>
        <circle cx="15" cy="15" r="2.2" fill="#facc15"/>
    </svg>
`;

    const thunderboltSVG = `
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4L19 15L14 19L33 34L20 21L25 17L4 4Z" fill="#facc15" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M8 7L28 29" stroke="#38bdf8" stroke-width="1.2" stroke-linecap="round"/>
    </svg>
`;

    epicCursor.innerHTML = tridentSVG;
    document.body.appendChild(epicCursor);

    function syncEpicCursorWeapon(forceState) {
        if (typeof forceState === 'boolean') zeusCursorMode = forceState;
        epicCursor.innerHTML = zeusCursorMode ? thunderboltSVG : tridentSVG;
        epicCursor.classList.toggle('is-zeus-bolt', zeusCursorMode);
        return zeusCursorMode;
    }

    let lastEpicX = window.innerWidth / 2;
    let epicCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        const isEpic = document.body.classList.contains('theme-epic');
        if (!isEpic) {
            if (epicCursorActive) {
                epicCursor.classList.remove('is-visible');
                epicCursorActive = false;
            }
            return;
        }

        if (!epicCursorActive) {
            epicCursor.classList.add('is-visible');
            epicCursorActive = true;
        }

        const dx = Math.max(-16, Math.min(16, e.clientX - lastEpicX));
        lastEpicX = e.clientX;
        const tilt = dx * 0.75;

        epicCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        epicCursor.classList.remove('is-visible');
        epicCursorActive = false;
    });

    function strikeLightning(targetX, targetY, big = false) {
        if (STATE.ldmActive) return;

        const flash = document.createElement('div');
        flash.className = 'epic-lightning-flash';
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 450);

        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'epic-lightning-svg');
        svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);

        let curX = targetX + (Math.random() - 0.5) * 180;
        let curY = 0;
        const steps = big ? 12 : 8;
        let pts = `${curX.toFixed(1)},0`;

        for (let i = 1; i <= steps; i++) {
            const progress = i / steps;
            curX = curX + (targetX - curX) * 0.45 + (Math.random() - 0.5) * (big ? 95 : 55);
            curY = targetY * progress;
            pts += ` ${curX.toFixed(1)},${curY.toFixed(1)}`;
        }

        const outerBolt = document.createElementNS(svgNS, 'polyline');
        outerBolt.setAttribute('points', pts);
        outerBolt.setAttribute('fill', 'none');
        outerBolt.setAttribute('stroke', '#38bdf8');
        outerBolt.setAttribute('stroke-width', big ? '7' : '4');
        outerBolt.setAttribute('stroke-linecap', 'round');
        outerBolt.setAttribute('stroke-linejoin', 'round');

        const coreBolt = document.createElementNS(svgNS, 'polyline');
        coreBolt.setAttribute('points', pts);
        coreBolt.setAttribute('fill', 'none');
        coreBolt.setAttribute('stroke', '#fef9c3');
        coreBolt.setAttribute('stroke-width', big ? '3' : '1.8');
        coreBolt.setAttribute('stroke-linecap', 'round');
        coreBolt.setAttribute('stroke-linejoin', 'round');

        svg.appendChild(outerBolt);
        svg.appendChild(coreBolt);
        document.body.appendChild(svg);
        setTimeout(() => svg.remove(), 520);

        if (big) {
            document.body.classList.add('quirk-bomb-shake');
            setTimeout(() => document.body.classList.remove('quirk-bomb-shake'), 450);
            STATE.particles.push({
                type: 'SHOCKWAVE',
                x: targetX,
                y: targetY,
                radius: 10,
                maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.55,
                alpha: 1.0,
                color: '#38bdf8'
            });
        }

        spawnBurst(targetX, targetY, ['#facc15', '#38bdf8', '#ffffff'], big ? 36 : 16);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        playBeep(big ? 95 : 150, big ? 0.35 : 0.14, 'sawtooth', big ? 0.07 : 0.04);
        if (big) {
            setTimeout(() => playBeep(62, 0.45, 'square', 0.065), 80);
        }
    }

    setInterval(() => {
        if (!document.body.classList.contains('theme-epic') || STATE.ldmActive) return;
        if (Math.random() < 0.38) {
            const rx = window.innerWidth * (0.15 + Math.random() * 0.7);
            const ry = window.innerHeight * (0.25 + Math.random() * 0.55);
            strikeLightning(rx, ry, Math.random() < 0.35);
        }
    }, 4200);

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('theme-epic')) return;

        epicCursor.classList.add('is-striking');
        setTimeout(() => epicCursor.classList.remove('is-striking'), 170);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .epic-context-menu')) return;
        strikeLightning(e.clientX, e.clientY, zeusCursorMode);
    }, { passive: true });

    window.strikeEpicLightning = strikeLightning;
    window.syncEpicCursorWeapon = syncEpicCursorWeapon;
    window.isEpicZeusMode = () => zeusCursorMode;
}
function startDoomsdayCursor() {
    const doomCursor = document.createElement('div');
    doomCursor.className = 'doomsday-gauntlet-cursor';
    doomCursor.innerHTML = `
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="4,4 22,10 15,16 32,33 27,36 12,19 7,25" fill="#1e293b" stroke="#10b981" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="6,6 18,11 13,15" fill="#a7f3d0"/>
            <circle cx="16" cy="17" r="3.2" fill="#10b981" stroke="#ecfdf5" stroke-width="1.2"/>
            <path d="M20 23L29 32" stroke="#34d399" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
    `;
    document.body.appendChild(doomCursor);

    let lastDoomX = window.innerWidth / 2;
    let doomCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        const isDoom = document.body.classList.contains('theme-doomsday');
        if (!isDoom) {
            if (doomCursorActive) {
                doomCursor.classList.remove('is-visible');
                doomCursorActive = false;
            }
            return;
        }

        if (!doomCursorActive) {
            doomCursor.classList.add('is-visible');
            doomCursorActive = true;
        }

        const dx = Math.max(-14, Math.min(14, e.clientX - lastDoomX));
        lastDoomX = e.clientX;
        const tilt = dx * 0.65;

        doomCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        doomCursor.classList.remove('is-visible');
        doomCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('theme-doomsday')) return;

        doomCursor.classList.add('is-blasting');
        setTimeout(() => doomCursor.classList.remove('is-blasting'), 170);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .doomsday-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#10b981', '#a7f3d0', '#ffffff'], 14);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(110, 0.08, 'sawtooth', 0.032);
    }, { passive: true });
}
function startCuriousLightCursor() {
    function isCuriousLightActive() {
        return document.body.classList.contains('theme-yellow')
        || document.body.classList.contains('theme-curious')
        || document.body.classList.contains('search-fx-cornerstone');
    }

    const lightCursor = document.createElement('div');
    lightCursor.className = 'curious-light-cursor';
    lightCursor.innerHTML = `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="4,4 26,13 16,17 12,27" fill="#fef08a" stroke="#facc15" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M27 17L29.2 24.8L37 27L29.2 29.2L27 37L24.8 29.2L17 27L24.8 24.8L27 17Z" fill="#ffffff" stroke="#fde047" stroke-width="1.2"/>
            <circle cx="27" cy="27" r="3" fill="#fef08a"/>
        </svg>
    `;
    document.body.appendChild(lightCursor);

    let lastLightX = window.innerWidth / 2;
    let lightCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        if (!isCuriousLightActive()) {
            if (lightCursorActive) {
                lightCursor.classList.remove('is-visible');
                lightCursorActive = false;
            }
            return;
        }

        if (!lightCursorActive) {
            lightCursor.classList.add('is-visible');
            lightCursorActive = true;
        }

        const dx = Math.max(-14, Math.min(14, e.clientX - lastLightX));
        lastLightX = e.clientX;
        const tilt = dx * 0.6;

        lightCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        lightCursor.classList.remove('is-visible');
        lightCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!isCuriousLightActive()) return;

        lightCursor.classList.add('is-shining');
        setTimeout(() => lightCursor.classList.remove('is-shining'), 180);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .curious-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#fef08a', '#facc15', '#ffffff'], 16);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(880, 0.09, 'sine', 0.03);
    }, { passive: true });
}
function startFaithianCursorAndRally() {
    const faithCursor = document.createElement('div');
    faithCursor.className = 'faithian-emblem-cursor';
    faithCursor.innerHTML = `
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="4,4 28,13 17,18 13,29" fill="#2563eb" stroke="#facc15" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="4,4 17,18 13,29" fill="#ef4444"/>
            <polygon points="24,20 26,25 31,25 27,28 28.5,33 24,30 19.5,33 21,28 17,25 22,25" fill="#facc15" stroke="#ffffff" stroke-width="0.9"/>
        </svg>
    `;
    document.body.appendChild(faithCursor);

    let lastFaithX = window.innerWidth / 2;
    let faithCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        const isFaith = document.body.classList.contains('theme-faithian');
        if (!isFaith) {
            if (faithCursorActive) {
                faithCursor.classList.remove('is-visible');
                faithCursorActive = false;
            }
            return;
        }

        if (!faithCursorActive) {
            faithCursor.classList.add('is-visible');
            faithCursorActive = true;
        }

        const dx = Math.max(-15, Math.min(15, e.clientX - lastFaithX));
        lastFaithX = e.clientX;
        const tilt = dx * 0.7;

        faithCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        faithCursor.classList.remove('is-visible');
        faithCursorActive = false;
    });

    const rallyPhrases = Array.of(
        'GO FAITHIANS!',
        'CALLED FOR A PURPOSE!',
        'GRADE 7 – PSALMS!',
        '★ AFCS 2026',
        'FAITH • EXCELLENCE • SERVICE'
    );

    function triggerFaithianRally(cx, cy, big = false) {
        const palette = Array.of('#ef4444', '#2563eb', '#facc15', '#ffffff');
        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: cx,
            y: cy,
            radius: 8,
            maxRadius: big ? Math.max(window.innerWidth, window.innerHeight) * 0.5 : 42,
            alpha: 1.0,
            color: big ? '#facc15' : '#ef4444'
        });
        spawnBurst(cx, cy, palette, big ? 48 : 20);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

        if (big) {
            const chord = Array.of(261.63, 329.63, 392.00, 523.25, 659.25);
            chord.forEach((f, idx) => {
                setTimeout(() => playBeep(f, 0.22, 'triangle', 0.05), idx * 75);
            });
        } else {
            const notes = Array.of(523.25, 659.25, 783.99);
            playBeep(notes.at(Math.floor(Math.random() * notes.length)), 0.08, 'triangle', 0.032);
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('theme-faithian')) return;

        faithCursor.classList.add('is-cheering');
        setTimeout(() => faithCursor.classList.remove('is-cheering'), 160);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .faithian-context-menu')) return;
        triggerFaithianRally(e.clientX, e.clientY, false);

        if (Math.random() < 0.35) {
            const tag = document.createElement('div');
            tag.className = 'quirk-star-glow';
            tag.textContent = rallyPhrases.at(Math.floor(Math.random() * rallyPhrases.length));
            tag.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;font-size:13px;font-weight:900;letter-spacing:0.6px;color:#ffffff;text-shadow:0 2px 10px #000,0 0 12px #ef4444,0 0 18px #2563eb;`;
            document.body.appendChild(tag);
            setTimeout(() => tag.remove(), 1000);
        }
    }, { passive: true });

    window.triggerFaithianRallyBurst = triggerFaithianRally;
}
function startSolverCursor() {
    const solverCursor = document.createElement('div');
    solverCursor.className = 'solver-hex-cursor';
    solverCursor.innerHTML = `
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g class="solver-cursor-core" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
                <polygon points="25,16 32.5,29 17.5,29" fill="none"/>
                <line x1="25" y1="16" x2="25" y2="5.5"/>
                <polygon points="25,2.5 21.8,7.5 28.2,7.5" fill="currentColor"/>
                <line x1="32.5" y1="29" x2="41.8" y2="34.4"/>
                <polygon points="44.8,36.2 39.2,36.2 42.2,31" fill="currentColor"/>
                <line x1="17.5" y1="29" x2="8.2" y2="34.4"/>
                <polygon points="5.2,36.2 10.8,36.2 7.8,31" fill="currentColor"/>
            </g>
            <circle cx="25" cy="24.5" r="2.6" fill="#ffffff"/>
        </svg>
    `;
    document.body.appendChild(solverCursor);

    let solverCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        const isSolver = document.body.classList.contains('theme-murderdrones');
        if (!isSolver) {
            if (solverCursorActive) {
                solverCursor.classList.remove('is-visible');
                solverCursorActive = false;
            }
            return;
        }

        if (!solverCursorActive) {
            solverCursor.classList.add('is-visible');
            solverCursorActive = true;
        }

        const isUzi = document.body.classList.contains('solver-uzi-mode');
        solverCursor.classList.toggle('is-uzi', isUzi);

        solverCursor.style.transform = `translate3d(${e.clientX - 25}px, ${e.clientY - 25}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        solverCursor.classList.remove('is-visible');
        solverCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('theme-murderdrones')) return;
        solverCursor.classList.add('is-executing');
        setTimeout(() => solverCursor.classList.remove('is-executing'), 180);
    }, { passive: true });
}
function startPartyHackerCursor() {
    const hackCursor = document.createElement('div');
    hackCursor.className = 'party-hacker-cursor';
    hackCursor.innerHTML = `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="4,4 27,13 17,17 13,27" fill="#050814" stroke="#00ff88" stroke-width="1.9" stroke-linejoin="round"/>
            <polygon points="6,6 22,12.5 15.5,15.5" fill="#00f0ff"/>
            <path d="M24 22H34M29 17V27" stroke="#ff0055" stroke-width="1.6" stroke-linecap="round"/>
            <rect x="25.5" y="18.5" width="7" height="7" stroke="#00ff88" stroke-width="1.2"/>
        </svg>
    `;
    document.body.appendChild(hackCursor);

    let lastHackX = window.innerWidth / 2;
    let hackCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        const isParty = document.body.classList.contains('party-mode');
        if (!isParty) {
            if (hackCursorActive) {
                hackCursor.classList.remove('is-visible');
                hackCursorActive = false;
            }
            return;
        }

        if (!hackCursorActive) {
            hackCursor.classList.add('is-visible');
            hackCursorActive = true;
        }

        const dx = Math.max(-16, Math.min(16, e.clientX - lastHackX));
        lastHackX = e.clientX;
        const tilt = dx * 0.7;

        hackCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        hackCursor.classList.remove('is-visible');
        hackCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('party-mode')) return;

        hackCursor.classList.add('is-injecting');
        setTimeout(() => hackCursor.classList.remove('is-injecting'), 170);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .party-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#00ff88', '#00f0ff', '#ff0055', '#ffffff'], 16);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(920, 0.05, 'square', 0.03);
    }, { passive: true });
}
function startGuidingLightCursor() {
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



    const guideCursor = document.createElement('div');
    guideCursor.className = 'guiding-light-cursor';
    guideCursor.innerHTML = `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="4,4 26,13 16,17 12,27" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M29 19C24.5 19 21 22.5 21 27C21 31.5 24.5 35 29 35C31.5 35 33.7 33.9 35.1 32.1C33.8 32.6 32.3 32.8 30.8 32.4C26.9 31.4 24.6 27.4 25.6 23.5C26.1 21.6 27.4 20 29 19Z" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.1"/>
            <path d="M33 17L34.1 20.9L38 22L34.1 23.1L33 27L31.9 23.1L28 22L31.9 20.9L33 17Z" fill="#e0f2fe"/>
        </svg>
    `;
    document.body.appendChild(guideCursor);

    let lastGuideX = window.innerWidth / 2;
    let guideCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        if (!isGuidingLightActive()) {
            if (guideCursorActive) {
                guideCursor.classList.remove('is-visible');
                guideCursorActive = false;
            }
            return;
        }

        if (!guideCursorActive) {
            guideCursor.classList.add('is-visible');
            guideCursorActive = true;
        }

        const dx = Math.max(-14, Math.min(14, e.clientX - lastGuideX));
        lastGuideX = e.clientX;
        const tilt = dx * 0.6;

        guideCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        guideCursor.classList.remove('is-visible');
        guideCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!isGuidingLightActive()) return;

        guideCursor.classList.add('is-guiding');
        setTimeout(() => guideCursor.classList.remove('is-guiding'), 180);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .guiding-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#38bdf8', '#bae6fd', '#ffffff'], 14);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(659.25, 0.08, 'sine', 0.028);
    }, { passive: true });
}
function startDoggieWaveCursor() {
    if (document.getElementById('doggieWaveCursor')) return;

    const trailCanvas = document.createElement('canvas');
    trailCanvas.id = 'doggieWaveTrailCanvas';
    trailCanvas.className = 'doggie-wave-trail-canvas';
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;
    document.body.appendChild(trailCanvas);
    const tCtx = trailCanvas.getContext('2d');

    window.addEventListener('resize', () => {
        trailCanvas.width = window.innerWidth;
        trailCanvas.height = window.innerHeight;
    }, { passive: true });

    const cursorEl = document.createElement('div');
    cursorEl.id = 'doggieWaveCursor';
    cursorEl.className = 'doggie-wave-cursor';
    cursorEl.innerHTML = `<svg viewBox="0 0 56 44" width="44" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="doggieWaveGrad" x1="4" y1="22" x2="50" y2="22" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ff00dd"/>
                    <stop offset="52%" stop-color="#ff4db8"/>
                    <stop offset="78%" stop-color="#ffae42"/>
                    <stop offset="100%" stop-color="#fff04d"/>
                </linearGradient>
            </defs>
            <path d="M51 22 C51 11 40 7 29 8 L17 5 L22 12 L9 11 L18 17 L4 22 L18 27 L9 33 L22 32 L17 39 L29 36 C40 37 51 33 51 22 Z"
                  fill="url(#doggieWaveGrad)" stroke="#09090b" stroke-width="3.2" stroke-linejoin="round"/>
        </svg>`;
    document.body.appendChild(cursorEl);
    if (typeof startGriefContextMenu === 'function') startGriefContextMenu();
    if (typeof startDoggieUfoJumper === 'function') startDoggieUfoJumper();
    if (typeof startDoggieCubeJumper === 'function') startDoggieCubeJumper();
    if (typeof startDoggieSpiderToggle === 'function') startDoggieSpiderToggle();
    if (typeof startDoggieShipScrollRider === 'function') startDoggieShipScrollRider();
    if (typeof startDoggieRobotSpotlight === 'function') startDoggieRobotSpotlight();
    if (typeof startDoggieSwingViewToggle === 'function') startDoggieSwingViewToggle();

    let lastX = null;
    let lastY = null;
    let currentAngle = 0;
    const trailPoints = [];
    let trailLoopActive = false;

    const isGrieferActive = () => document.body.classList.contains('theme-griefer');

    function renderTrail() {
        tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
        const now = performance.now();

        while (trailPoints.length && now - trailPoints[0].t > 380) {
            trailPoints.shift();
        }

        if (trailPoints.length > 1 && isGrieferActive() && !STATE.ldmActive && !isHoldingBall) {
            for (let i = 1; i < trailPoints.length; i++) {
                const p0 = trailPoints[i - 1];
                const p1 = trailPoints[i];
                const life = 1 - (now - p1.t) / 380;
                if (life <= 0) continue;

                tCtx.save();
                tCtx.lineCap = 'round';
                tCtx.lineJoin = 'round';

                tCtx.strokeStyle = `rgba(255, 0, 221, ${life * 0.45})`;
                tCtx.lineWidth = Math.max(2, life * 16);
                tCtx.beginPath();
                tCtx.moveTo(p0.x, p0.y);
                tCtx.lineTo(p1.x, p1.y);
                tCtx.stroke();

                tCtx.strokeStyle = `rgba(255, 240, 77, ${life * 0.92})`;
                tCtx.lineWidth = Math.max(1.5, life * 7);
                tCtx.beginPath();
                tCtx.moveTo(p0.x, p0.y);
                tCtx.lineTo(p1.x, p1.y);
                tCtx.stroke();
                tCtx.restore();
            }
        }

        if (trailPoints.length > 0) {
            requestAnimationFrame(renderTrail);
        } else {
            trailLoopActive = false;
        }
    }

    document.addEventListener('pointermove', (e) => {
        if (!isGrieferActive()) {
            cursorEl.classList.remove('is-visible');
            lastX = null;
            lastY = null;
            return;
        }

        if (lastX !== null && lastY !== null) {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            if (Math.hypot(dx, dy) > 1.5) {
                currentAngle = Math.atan2(dy, dx) * (180 / Math.PI);
            }
        }
        lastX = e.clientX;
        lastY = e.clientY;

        cursorEl.classList.add('is-visible');
        cursorEl.style.transform = `translate3d(${e.clientX - 40}px, ${e.clientY - 18}px, 0) rotate(${currentAngle.toFixed(1)}deg)`;

        trailPoints.push({ x: e.clientX, y: e.clientY, t: performance.now() });
        if (trailPoints.length > 45) trailPoints.shift();
        if (!trailLoopActive) {
            trailLoopActive = true;
            requestAnimationFrame(renderTrail);
        }
    }, { passive: true });

    let isHoldingBall = false;

    document.addEventListener('pointerdown', (e) => {
        if (!isGrieferActive()) return;
        if (e.target && e.target.matches('input[type="range"]')) {
            isHoldingBall = true;
            cursorEl.classList.add('is-holding-ball');
            spawnBurst(e.clientX, e.clientY, ['#ff00dd', '#fff04d', '#ffffff'], 14);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            if (typeof playBeep === 'function') playBeep(523.25, 0.06, 'triangle', 0.04);
        }
    }, true);

    const releaseBallHold = (e) => {
        if (!isHoldingBall) return;
        isHoldingBall = false;
        cursorEl.classList.remove('is-holding-ball');
        if (isGrieferActive() && e && typeof e.clientX === 'number') {
            spawnBurst(e.clientX, e.clientY, ['#ff00dd', '#ffae42', '#fff04d'], 14);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            if (typeof playBeep === 'function') playBeep(659.25, 0.06, 'triangle', 0.04);
        }
    };

    window.addEventListener('pointerup', releaseBallHold, true);
    window.addEventListener('pointercancel', releaseBallHold, true);

    document.addEventListener('pointerleave', () => {
        cursorEl.classList.remove('is-visible');
        lastX = null;
        lastY = null;
    });

    new MutationObserver(() => {
        if (!isGrieferActive()) {
            cursorEl.classList.remove('is-visible');
            trailPoints.length = 0;
            tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
        }
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('input', (e) => {
        if (!isGrieferActive()) return;
        const slider = e.target;
        if (slider && slider.matches('input[type="range"]')) {
            const val = parseFloat(slider.value) || 0;
            slider.style.setProperty('--doggie-ball-rot', `${(val * 7.2).toFixed(1)}deg`);
        }
    }, { passive: true });

}
function startMischievousLightCursor() {
    function isMischievousActive() {
        return document.body.classList.contains('theme-red')
        || document.body.classList.contains('theme-reactor')
        || document.body.classList.contains('theme-mischievous');
    }

    const redCursor = document.createElement('div');
    redCursor.className = 'mischievous-light-cursor';
    redCursor.innerHTML = `
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="mischDiamondGrad" x1="29" y1="17" x2="29" y2="39" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ffe4e6"/>
                    <stop offset="35%" stop-color="#ff8080"/>
                    <stop offset="100%" stop-color="#f43f5e"/>
                </linearGradient>
            </defs>
            <polygon points="4,4 25,12.5 15.5,16.5 11.5,26" fill="#450a0a" stroke="#ff6b6b" stroke-width="1.7" stroke-linejoin="round"/>
            <g class="mischievous-vortex-spin">
                <polygon points="29,17 39,27 31,35 24,28 29,23 32,26 30,28 28.5,26.5 27,28 31,32 36,27 29,20 21,28 30,37 28.5,38.5 18,28" fill="url(#mischDiamondGrad)" stroke="#ff4d4d" stroke-width="0.7" stroke-linejoin="round"/>
            </g>
        </svg>
    `;
    document.body.appendChild(redCursor);

    let lastRedX = window.innerWidth / 2;
    let redCursorActive = false;

    window.addEventListener('pointermove', (e) => {
        if (!isMischievousActive()) {
            if (redCursorActive) {
                redCursor.classList.remove('is-visible');
                redCursorActive = false;
            }
            return;
        }

        if (!redCursorActive) {
            redCursor.classList.add('is-visible');
            redCursorActive = true;
        }

        const dx = Math.max(-15, Math.min(15, e.clientX - lastRedX));
        lastRedX = e.clientX;
        const tilt = dx * 0.7;

        redCursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0) rotate(${tilt}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        redCursor.classList.remove('is-visible');
        redCursorActive = false;
    });

    window.addEventListener('pointerdown', (e) => {
        if (!isMischievousActive()) return;

        redCursor.classList.add('is-mocking');
        setTimeout(() => redCursor.classList.remove('is-mocking'), 180);

        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .mischievous-context-menu')) return;

        spawnBurst(e.clientX, e.clientY, ['#ff6b6b', '#ef4444', '#ffe4e6', '#991b1b'], 18);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        playBeep(146.83, 0.09, 'sawtooth', 0.035);
    }, { passive: true });
}
function startArchivesCursor() {
    const cursorEl = document.createElement('div');
    cursorEl.className = 'archives-custom-cursor';
    cursorEl.style.cssText = 'position:fixed;top:0;left:0;width:34px;height:34px;pointer-events:none;z-index:2147483647;opacity:0;will-change:transform;transition:opacity 0.15s ease;filter:drop-shadow(0 0 8px rgba(250,204,21,0.85));';
    cursorEl.innerHTML = `
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 4L14 27L17.5 18.5L26 15L5 4Z" fill="#0f172a" stroke="#fde047" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="24" cy="24" r="6" stroke="#fde047" stroke-width="1.5" stroke-dasharray="3 2" fill="rgba(250,204,21,0.12)"/>
            <polygon points="24,19.5 25.2,22.8 28.5,24 25.2,25.2 24,28.5 22.8,25.2 19.5,24 22.8,22.8" fill="#fde047"/>
        </svg>
    `;
    document.body.appendChild(cursorEl);

    let active = false;

    window.addEventListener('pointermove', (e) => {
        const inArchives = document.body.classList.contains('is-in-archives');
        if (!inArchives) {
            if (active) {
                cursorEl.style.opacity = '0';
                cursorEl.classList.remove('is-visible');
                active = false;
            }
            return;
        }
        if (!active) {
            cursorEl.style.opacity = '1';
            cursorEl.classList.add('is-visible');
            active = true;
        }
        cursorEl.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        cursorEl.style.opacity = '0';
        cursorEl.classList.remove('is-visible');
        active = false;
    });

    window.addEventListener('pointerdown', () => {
        if (!document.body.classList.contains('is-in-archives')) return;
        cursorEl.classList.add('is-clicking');
        setTimeout(() => cursorEl.classList.remove('is-clicking'), 140);
    }, { passive: true });
}
function startCursorGlow() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const glow = document.createElement('div');
    glow.style.cssText = 'position:fixed;left:0;top:0;width:440px;height:440px;border-radius:50%;pointer-events:none;z-index:2;transform:translate(-50%,-50%);opacity:0;transition:opacity 0.65s ease-out;';
    document.body.appendChild(glow);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let prevTrailX = targetX;
    let prevTrailY = targetY;
    let running = false;
    let touchFadeTimer = null;

    function getThemePalette() {
        const b = document.body.classList;
        if (STATE.lockdownOn) {
            return {
                bg: 'radial-gradient(circle, rgba(225,29,72,0.3) 0%, rgba(225,29,72,0.08) 40%, transparent 70%)',
                sparks: Array.of('#f87171', '#ef4444')
            };
        }
        if (b.contains('theme-murderdrones')) {
            const isUzi = b.contains('solver-uzi-mode');
            return {
                bg: isUzi
                ? 'radial-gradient(circle, rgba(192,132,252,0.3) 0%, rgba(168,85,247,0.09) 40%, transparent 70%)'
                : 'radial-gradient(circle, rgba(250,204,21,0.28) 0%, rgba(168,85,247,0.09) 40%, transparent 70%)',
                sparks: isUzi ? Array.of('#c084fc', '#a855f7', '#ffffff') : Array.of('#facc15', '#c084fc', '#ffffff')
            };
        }
        if (b.contains('theme-epic')) {
            return {
                bg: 'radial-gradient(circle, rgba(56,189,248,0.32) 0%, rgba(250,204,21,0.1) 42%, transparent 70%)',
                sparks: Array.of('#38bdf8', '#facc15', '#bae6fd')
            };
        }
        if (b.contains('theme-hamilton')) {
            return {
                bg: 'radial-gradient(circle, rgba(234,179,8,0.3) 0%, rgba(254,243,199,0.09) 40%, transparent 70%)',
                sparks: Array.of('#eab308', '#fef3c7', '#facc15')
            };
        }
        if (b.contains('theme-faithian')) {
            return {
                bg: 'radial-gradient(circle, rgba(239,68,68,0.26) 0%, rgba(37,99,235,0.14) 42%, transparent 70%)',
                sparks: Array.of('#ef4444', '#3b82f6', '#facc15', '#ffffff')
            };
        }
        if (b.contains('theme-doomsday')) {
            return {
                bg: 'radial-gradient(circle, rgba(16,185,129,0.32) 0%, rgba(52,211,153,0.09) 40%, transparent 70%)',
                sparks: Array.of('#10b981', '#a7f3d0', '#e2e8f0')
            };
        }
        if (b.contains('search-fx-cornerstone')) {
            return {
                bg: 'radial-gradient(circle, rgba(250,204,21,0.3) 0%, rgba(251,146,60,0.09) 40%, transparent 70%)',
                sparks: Array.of('#facc15', '#fef08a', '#fb923c')
            };
        }
        if (b.contains('theme-red')) {
            return {
                bg: 'radial-gradient(circle, rgba(239,68,68,0.3) 0%, rgba(220,38,38,0.09) 40%, transparent 70%)',
                sparks: Array.of('#ef4444', '#f87171', '#fecaca')
            };
        }
        if (STATE.partyModeOn) {
            return {
                bg: 'radial-gradient(circle, rgba(0,255,102,0.28) 0%, rgba(0,188,255,0.09) 40%, transparent 70%)',
                sparks: Array.of('#00ff66', '#00bcff', '#ffffff')
            };
        }
        return {
            bg: 'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(0,153,255,0.08) 40%, transparent 70%)',
            sparks: Array.of('#38bdf8', '#bae6fd', '#facc15')
        };
    }

    function animateGlow() {
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
        glow.style.left = `${currentX}px`;
        glow.style.top = `${currentY}px`;
        glow.style.background = getThemePalette().bg;

        const dist = Math.hypot(targetX - currentX, targetY - currentY);
        if (glow.style.opacity !== '0' || dist > 0.5) {
            requestAnimationFrame(animateGlow);
        } else {
            running = false;
        }
    }

    function moveSpotlight(x, y, isTouch) {
        if (STATE.ldmActive) {
            glow.style.opacity = '0';
            return;
        }
        const speed = Math.hypot(x - prevTrailX, y - prevTrailY);
        if (speed > 26 && Math.random() < 0.45) {
            const palette = getThemePalette();
            spawnBurst(x, y, palette.sparks, 2);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        }
        prevTrailX = x;
        prevTrailY = y;

        targetX = x;
        targetY = y;
        clearTimeout(touchFadeTimer);

        if (glow.style.opacity === '0' && !running) {
            currentX = targetX;
            currentY = targetY;
        }
        glow.style.opacity = '1';

        if (!running) {
            running = true;
            requestAnimationFrame(animateGlow);
        }
        if (isTouch) {
            touchFadeTimer = setTimeout(() => { glow.style.opacity = '0'; }, 950);
        }
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'touch') moveSpotlight(e.clientX, e.clientY, false);
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) moveSpotlight(e.touches.item(0).clientX, e.touches.item(0).clientY, true);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) moveSpotlight(e.touches.item(0).clientX, e.touches.item(0).clientY, true);
    }, { passive: true });

    document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
}

