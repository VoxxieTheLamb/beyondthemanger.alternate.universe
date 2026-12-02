function startCornerstoneShimmer() {
    [document.querySelector('.center-text'), document.querySelector('.theme-banner')]
    .filter(Boolean)
    .forEach(el => {
        el.style.cursor = 'pointer';
        el.style.userSelect = 'none';

        el.addEventListener('click', (e) => {
            if (!e._isTripleTap && e.detail !== 3) return;
            const banner = document.querySelector('.theme-banner');
            if (banner) {
                banner.classList.remove('cornerstone-shimmer');
                void banner.offsetWidth;
                banner.classList.add('cornerstone-shimmer');
            }
            playBeep(523.25, 0.14, 'triangle', 0.045);
            setTimeout(() => playBeep(659.25, 0.14, 'triangle', 0.045), 90);
            setTimeout(() => playBeep(783.99, 0.24, 'triangle', 0.05), 180);
            spawnBurst(e.clientX, e.clientY, ['#facc15', '#fef08a'], 24);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        });
    });
}
function unlockDoomsdayTheme() {
    localStorage.setItem('afcs_doomsday_unlocked', 'true');
    if (typeof window.applySecretTheme === 'function') {
        window.applySecretTheme('doomsday');
    } else {
        document.body.classList.remove('search-fx-cornerstone', 'search-fx-dubai', 'party-mode');
        document.body.classList.add('theme-doomsday');
    }

    const banner = document.createElement('div');
    banner.className = 'doomsday-unlock-banner';
    banner.textContent = ' MULTIVERSE INCURSION UNLOCKED // DOOMSDAY EMERALD';
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 2800);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    STATE.particles.push({
        type: 'SHOCKWAVE',
        x: cx,
        y: cy,
        radius: 10,
        maxRadius: Math.max(cx, cy) * 0.85,
        alpha: 1.0,
        color: '#10b981'
    });
    spawnBurst(cx, cy, ['#10b981', '#a7f3d0', '#e2e8f0', '#facc15'], 48);
    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

    const doomChord = [73.42, 110.00, 146.83, 174.61, 293.66];
    doomChord.forEach((freq, idx) => {
        setTimeout(() => playBeep(freq, 0.65, 'sawtooth', 0.045), idx * 95);
    });
}
function unlockFaithianTheme() {
    localStorage.setItem('afcs_faithian_unlocked', 'true');
    if (typeof window.applySecretTheme === 'function') {
        window.applySecretTheme('faithian');
    } else {
        document.body.classList.remove('search-fx-cornerstone', 'search-fx-dubai', 'party-mode', 'theme-doomsday');
        document.body.classList.add('theme-faithian');
    }

    const banner = document.createElement('div');
    banner.className = 'faithian-unlock-banner';
    banner.textContent = ' CALLED FOR A PURPOSE // AFCS FAITHIAN THEME UNLOCKED';
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 2800);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    STATE.particles.push({
        type: 'SHOCKWAVE',
        x: cx,
        y: cy,
        radius: 10,
        maxRadius: Math.max(cx, cy) * 0.85,
        alpha: 1.0,
        color: '#ef4444'
    });
    spawnBurst(cx, cy, ['#ef4444', '#2563eb', '#ffffff', '#facc15'], 48);
    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

    const faithianChord = [261.63, 329.63, 392.00, 523.25, 659.25];
    faithianChord.forEach((freq, idx) => {
        setTimeout(() => playBeep(freq, 0.55, 'triangle', 0.045), idx * 85);
    });
}
function startHiddenBugBSOD() {
    let bsodActive = false;

    function playPowerDownAudio() {
        if (STATE.soundMuted) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;

            const now = ctx.currentTime;
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();

            osc1.type = 'square';
            osc1.frequency.setValueAtTime(90, now);
            osc1.frequency.linearRampToValueAtTime(30, now + 1.8);

            osc2.type = 'sawtooth';
            osc2.frequency.setValueAtTime(93, now);
            osc2.frequency.linearRampToValueAtTime(31, now + 1.8);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(300, now);

            gain.gain.setValueAtTime(0.32, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

            osc1.connect(filter);
            osc2.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + 1.8);
            osc2.stop(now + 1.8);
        } catch (_) { }
    }

    function enterTrueFullscreen(el) {
        try {
            const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
            if (req) {
                const promise = req.call(el);
                if (promise && typeof promise.catch === 'function') {
                    promise.catch(() => { });
                }
            }
        } catch (_) { }
    }

    function exitTrueFullscreen() {
        try {
            if (document.fullscreenElement || document.webkitFullscreenElement) {
                const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
                if (exit) {
                    const promise = exit.call(document);
                    if (promise && typeof promise.catch === 'function') {
                        promise.catch(() => { });
                    }
                }
            }
        } catch (_) { }
    }

    function createQrMatrix(size = 21) {
        const grid = Array.from({ length: size }, () => Array(size).fill(false));
        function placeFinder(ox, oy) {
            for (let y = 0; y < 7; y++) {
                for (let x = 0; x < 7; x++) {
                    const isBorder = x === 0 || x === 6 || y === 0 || y === 6;
                    const isCenter = x >= 2 && x <= 4 && y >= 2 && y <= 4;
                    grid[oy + y][ox + x] = isBorder || isCenter;
                }
            }
        }
        placeFinder(0, 0);
        placeFinder(size - 7, 0);
        placeFinder(0, size - 7);

        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                const inTopLeft = x < 8 && y < 8;
                const inTopRight = x >= size - 8 && y < 8;
                const inBottomLeft = x < 8 && y >= size - 8;
                if (!inTopLeft && !inTopRight && !inBottomLeft) {
                    grid[y][x] = Math.random() < 0.48;
                }
            }
        }
        return grid;
    }

    function drawQrCode(ctx, x, y, boxSize, matrix) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x, y, boxSize, boxSize);

        const pad = boxSize * 0.08;
        const inner = boxSize - pad * 2;
        const cell = inner / matrix.length;

        ctx.fillStyle = '#0078D7';
        for (let r = 0; r < matrix.length; r++) {
            for (let c = 0; c < matrix.length; c++) {
                if (matrix[r][c]) {
                    ctx.fillRect(
                        x + pad + c * cell,
                        y + pad + r * cell,
                        Math.ceil(cell),
                        Math.ceil(cell)
                    );
                }
            }
        }
    }
    function triggerAFCSBsod(rareStopCode = 'BURJ_KHALIFA_MAINFRAME_FAULT', rareFailedWhat = 'BEYOND_THE_MANGER_0x00F155104', forceRare = false) {
        if (bsodActive) return;
        bsodActive = true;
        localStorage.setItem('afcs_codex_bsod', 'true');

        const isRareBurj = forceRare || Math.random() < 0.01;
        const realCodes = [
            { stop: 'CRITICAL_PROCESS_DIED', failed: 'ntoskrnl.exe' },
            { stop: 'SYSTEM_THREAD_EXCEPTION_NOT_HANDLED', failed: 'win32kfull.sys' },
            { stop: 'IRQL_NOT_LESS_OR_EQUAL', failed: 'dxgkrnl.sys' },
            { stop: 'MEMORY_MANAGEMENT', failed: 'ntoskrnl.exe' },
            { stop: 'PAGE_FAULT_IN_NONPAGED_AREA', failed: 'nvlddmkm.sys' }
        ];
        const pickedReal = realCodes[Math.floor(Math.random() * realCodes.length)];

        const headline1 = isRareBurj
        ? 'Your Burj Khalifa showcase ran into a problem and needs to restart. We\'re'
        : 'Your device ran into a problem and needs to restart. We\'re';
        const headline2 = 'just collecting some error info, and then we\'ll restart for you.';
        const infoUrl = isRareBurj
        ? 'For more information about this issue and possible fixes, visit https://afcs.edu.ph'
        : 'For more information about this issue and possible fixes, visit https://windows.com';
        const supportPrompt = isRareBurj
        ? 'If you call Grade 7 – Psalms Tech Team, give them this info:'
        : 'If you call a support person, give them this info:';
        const finalStopCode = isRareBurj ? rareStopCode : pickedReal.stop;
        const finalFailedWhat = isRareBurj ? rareFailedWhat : pickedReal.failed;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        enterTrueFullscreen(document.documentElement);

        triggerScreenGlitch(140);
        const meltdownInterval = setInterval(() => {
            triggerScreenGlitch(70 + Math.random() * 110);
            if (Math.random() < 0.45) {
                document.body.classList.add('quirk-bomb-shake');
                setTimeout(() => document.body.classList.remove('quirk-bomb-shake'), 220);
            }
        }, 240);

        setTimeout(() => {
            clearInterval(meltdownInterval);
            document.body.classList.remove('quirk-bomb-shake');

            const canvas = document.createElement('canvas');
            canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:999999;cursor:none;';
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            document.body.appendChild(canvas);

            const ctx = canvas.getContext('2d');
            const qrMatrix = createQrMatrix(21);
            let bsodCounter = 0;
            let lastTime = performance.now();
            let pauseRemaining = 0;
            let stallCooldown = 1.2;

            playPowerDownAudio();

            function handleResize() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', handleResize);

            function renderBsod(now) {
                const dt = Math.min((now - lastTime) / 1000, 0.1);
                lastTime = now;

                if (pauseRemaining > 0) {
                    pauseRemaining -= dt;
                } else {
                    stallCooldown -= dt;
                    if (bsodCounter > 15 && bsodCounter < 95 && stallCooldown <= 0 && Math.random() < 0.025) {
                        pauseRemaining = 0.35 + Math.random() * 0.45;
                        stallCooldown = 1.6;
                    } else if (bsodCounter < 100) {
                        bsodCounter += 26 * dt;
                    }
                }

                const displayPercent = Math.min(100, Math.floor(bsodCounter));

                ctx.fillStyle = '#0078D7';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';

                const scale = Math.max(canvas.width / 1320, 0.55);
                const marginX = canvas.width * 0.12;
                let currentY = canvas.height * 0.17;

                ctx.fillStyle = '#FFFFFF';
                ctx.font = `${120 * scale}px "Segoe UI", sans-serif`;
                ctx.fillText(':(', marginX, currentY);

                currentY += 150 * scale;
                ctx.font = `${22 * scale}px "Segoe UI", sans-serif`;
                ctx.fillText(headline1, marginX, currentY);

                currentY += 35 * scale;
                ctx.fillText(headline2, marginX, currentY);

                currentY += 55 * scale;
                ctx.fillText(`${displayPercent}% complete`, marginX, currentY);

                currentY += 65 * scale;
                const qrSize = 108 * scale;
                drawQrCode(ctx, marginX, currentY, qrSize, qrMatrix);

                const textX = marginX + qrSize + 22 * scale;
                let detailsY = currentY;

                ctx.fillStyle = '#FFFFFF';
                ctx.font = `${13 * scale}px "Segoe UI", sans-serif`;
                ctx.fillText(infoUrl, textX, detailsY);

                detailsY += 32 * scale;
                ctx.fillText(supportPrompt, textX, detailsY);

                detailsY += 24 * scale;
                ctx.fillText(`Stop code: ${finalStopCode}`, textX, detailsY);

                detailsY += 20 * scale;
                ctx.fillText(`What failed: ${finalFailedWhat}`, textX, detailsY);

                if (displayPercent >= 100) {
                    setTimeout(() => {
                        exitTrueFullscreen();
                        window.removeEventListener('resize', handleResize);
                        canvas.remove();
                        document.body.style.overflow = prevOverflow;
                        bsodActive = false;
                        playBeep(523.25, 0.12, 'sine', 0.05);
                        setTimeout(() => playBeep(659.25, 0.18, 'sine', 0.05), 90);
                    }, 850);
                    return;
                }

                requestAnimationFrame(renderBsod);
            }

            requestAnimationFrame(renderBsod);
        }, 6000);
    }

    if (DOM.searchInput) {
        DOM.searchInput.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            const val = DOM.searchInput.value.toLowerCase().trim();
            if (val === 'bug' || val === 'crash' || val === '0/0') {
                e.preventDefault();
                DOM.searchInput.value = '';
                filterCards();

                try {
                    const reactorCore = null;
                    reactorCore.igniteFissionMania();
                } catch (err) {
                    const code = val === '0/0' ? 'CRITICAL_DIVISION_BY_ZERO' : 'UNCAUGHT_FISSION_EXCEPTION';
                    triggerAFCSBsod(code, `${err.name.toUpperCase()}_0x00F155104`, false);
                }
            }
        });
    }

    const footerCredits = document.querySelector('.footer-credits');
    if (footerCredits) {
        footerCredits.style.cursor = 'pointer';
        footerCredits.addEventListener('click', (e) => {
            if (e.detail === 5) {
                try {
                    JSON.parse('{ broken_stage_cue: true ');
                } catch (err) {
                    triggerAFCSBsod('STAGE_SCRIPT_SYNTAX_OVERFLOW', 'PLAYBILL_PARSER_0x007PSALMS', false);
                }
            }
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'b') {
            e.preventDefault();
            try {
                const burjReactor = null;
                burjReactor.forceEasterEgg();
            } catch (err) {
                triggerAFCSBsod('BURJ_KHALIFA_MAINFRAME_FAULT', 'BEYOND_THE_MANGER_0x00F155104', true);
            }
        }
    });
    window.triggerAFCSBsod = triggerAFCSBsod;
}
function startDoomsdayRift() {
    const crackLayer = document.createElement('div');
    crackLayer.className = 'doomsday-crack-layer stage-0';
    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = document.createElementNS(svgNS, 'svg');
    svgEl.setAttribute('viewBox', '0 0 1000 1000');
    svgEl.setAttribute('preserveAspectRatio', 'none');
    crackLayer.appendChild(svgEl);
    document.body.prepend(crackLayer);

    let crackStage = 0;
    let stageGroups = [];

    function buildProceduralFracture() {
        svgEl.innerHTML = '';
        stageGroups = Array.of();
        for (let i = 0; i < 9; i++) {
            const g = document.createElementNS(svgNS, 'g');
            g.style.display = 'none';
            svgEl.appendChild(g);
            stageGroups.push(g);
        }

        const originX = 180 + Math.random() * 640;
        const originY = 160 + Math.random() * 680;
        const rayCount = 14;
        const ringRadii = Array.of(75, 165, 270, 390, 525, 680, 860, 1080, 1360);
        const rayNodes = Array.of();

        for (let r = 0; r < rayCount; r++) {
            const baseAngle = (r / rayCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
            let curX = originX;
            let curY = originY;
            const nodes = Array.of({ x: originX, y: originY });

            for (let s = 0; s <= 8; s++) {
                const targetDist = ringRadii.at(s) + (Math.random() - 0.5) * 28;
                const jitterAngle = baseAngle + (Math.random() - 0.5) * 0.22;
                const nextX = originX + Math.cos(jitterAngle) * targetDist;
                const nextY = originY + Math.sin(jitterAngle) * targetDist;

                const d = `M ${curX.toFixed(1)} ${curY.toFixed(1)} L ${nextX.toFixed(1)} ${nextY.toFixed(1)}`;
                const outer = document.createElementNS(svgNS, 'path');
                outer.setAttribute('class', 'doomsday-crack-path');
                outer.setAttribute('stroke-width', (2 + s * 0.65).toFixed(1));
                outer.setAttribute('d', d);

                const core = document.createElementNS(svgNS, 'path');
                core.setAttribute('class', 'doomsday-crack-core');
                core.setAttribute('stroke-width', (0.7 + s * 0.25).toFixed(1));
                core.setAttribute('d', d);

                stageGroups.at(s).appendChild(outer);
                stageGroups.at(s).appendChild(core);

                if (s >= 2 && Math.random() < 0.65) {
                    const subAngle = jitterAngle + (Math.random() < 0.5 ? 0.55 : -0.55);
                    const subLen = 45 + s * 18;
                    const subX = nextX + Math.cos(subAngle) * subLen;
                    const subY = nextY + Math.sin(subAngle) * subLen;
                    const subD = `M ${nextX.toFixed(1)} ${nextY.toFixed(1)} L ${subX.toFixed(1)} ${subY.toFixed(1)}`;

                    const subOuter = document.createElementNS(svgNS, 'path');
                    subOuter.setAttribute('class', 'doomsday-crack-path');
                    subOuter.setAttribute('stroke-width', (1.4 + s * 0.35).toFixed(1));
                    subOuter.setAttribute('d', subD);
                    stageGroups.at(s).appendChild(subOuter);
                }

                curX = nextX;
                curY = nextY;
                nodes.push({ x: curX, y: curY });
            }
            rayNodes.push(nodes);
        }

        for (let s = 1; s <= 8; s++) {
            for (let r = 0; r < rayCount; r++) {
                if (s < 7 && Math.random() > 0.72) continue;
                const p1 = rayNodes.at(r).at(s);
                const p2 = rayNodes.at((r + 1) % rayCount).at(s);
                const midX = (p1.x + p2.x) / 2 + (Math.random() - 0.5) * 18;
                const midY = (p1.y + p2.y) / 2 + (Math.random() - 0.5) * 18;
                const webD = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${midX.toFixed(1)} ${midY.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

                const webOuter = document.createElementNS(svgNS, 'path');
                webOuter.setAttribute('class', 'doomsday-crack-path');
                webOuter.setAttribute('stroke-width', (1.2 + s * 0.4).toFixed(1));
                webOuter.setAttribute('d', webD);

                const webCore = document.createElementNS(svgNS, 'path');
                webCore.setAttribute('class', 'doomsday-crack-core');
                webCore.setAttribute('stroke-width', (0.4 + s * 0.16).toFixed(1));
                webCore.setAttribute('d', webD);

                stageGroups.at(s).appendChild(webOuter);
                stageGroups.at(s).appendChild(webCore);
            }
        }

        for (let k = 0; k < 18; k++) {
            const ang = Math.random() * Math.PI * 2;
            const dist = 60 + Math.random() * 520;
            const sx = originX + Math.cos(ang) * dist;
            const sy = originY + Math.sin(ang) * dist;
            const sz = 14 + Math.random() * 26;
            const shard = document.createElementNS(svgNS, 'polygon');
            shard.setAttribute('points', `${sx.toFixed(1)},${(sy - sz).toFixed(1)} ${(sx + sz * 0.85).toFixed(1)},${(sy + sz * 0.6).toFixed(1)} ${(sx - sz * 0.75).toFixed(1)},${(sy + sz * 0.4).toFixed(1)}`);
            shard.setAttribute('fill', 'rgba(167, 243, 208, 0.14)');
            shard.setAttribute('stroke', '#ecfdf5');
            shard.setAttribute('stroke-width', '1.2');
            stageGroups.at(8).appendChild(shard);
        }
    }

    function syncCrackVisuals() {
        crackLayer.className = `doomsday-crack-layer stage-${crackStage}`;
        Array.from(svgEl.children).forEach((g, idx) => {
            if (g && g.style) {
                g.style.display = idx <= crackStage ? 'block' : 'none';
            }
        });
    }

    buildProceduralFracture();
    syncCrackVisuals();

    function escalateCrack() {
        if (!document.body.classList.contains('theme-doomsday')) return;

        if (crackStage < 8) {
            crackStage++;
            syncCrackVisuals();
            triggerScreenGlitch(110 + crackStage * 18);
            playBeep(85 + crackStage * 18, 0.28, 'sawtooth', 0.055);
            spawnBurst(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * (0.25 + Math.random() * 0.5), ['#10b981', '#a7f3d0', '#ffffff'], 18 + crackStage * 3);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        } else {
            crackStage = 0;
            buildProceduralFracture();
            syncCrackVisuals();
            if (typeof window.applyTheme === 'function') {
                window.applyTheme('blue', true);
            } else {
                document.body.classList.remove('theme-doomsday');
            }
            if (typeof window.triggerAFCSBsod === 'function') {
                window.triggerAFCSBsod('MULTIVERSE_INCURSION_COLLAPSE', 'EARTH_616_REALITY_RIFT_0xD00M', true);
            }
        }
    }

    setInterval(() => {
        if (!document.body.classList.contains('theme-doomsday')) {
            if (crackStage !== 0) {
                crackStage = 0;
                buildProceduralFracture();
                syncCrackVisuals();
            }
            return;
        }
        if (Math.random() < 0.05) {
            escalateCrack();
        }
    }, 60000);

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'foot dive' && document.body.classList.contains('theme-doomsday')) {
                DOM.searchInput.value = '';
                filterCards();
                escalateCrack();
            }
        });
    }
}
function startEpicStorm() {
    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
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
        if (e.target.closest('button, input, .PeoplePics')) return;
        strikeLightning(e.clientX, e.clientY, false);
    }, { passive: true });

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (!document.body.classList.contains('theme-epic')) return;

            if (val === 'ruthlessness' || val === 'poseidon') {
                DOM.searchInput.value = '';
                filterCards();
                strikeLightning(window.innerWidth / 2, window.innerHeight * 0.45, true);
                const banner = document.createElement('div');
                banner.className = 'theme-announce-banner is-epic';
                banner.textContent = '🌊 RUTHLESSNESS IS MERCY UPON OURSELVES!';
                document.body.appendChild(banner);
                setTimeout(() => banner.remove(), 2600);
            } else if (val === 'thunder bringer' || val === 'zeus') {
                DOM.searchInput.value = '';
                filterCards();
                strikeLightning(window.innerWidth / 2, window.innerHeight * 0.45, true);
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
function spawnNullSphere(x, y, mega = false) {
    const sphere = document.createElement('div');
    sphere.className = mega ? 'solver-null-sphere is-mega' : 'solver-null-sphere';
    sphere.textContent = '[NULL]';
    sphere.style.left = `${x}px`;
    sphere.style.top = `${y}px`;
    document.body.appendChild(sphere);
    setTimeout(() => sphere.remove(), 750);

    const isUzi = document.body.classList.contains('solver-uzi-mode');
    const colors = isUzi ? ['#c084fc', '#a855f7', '#ffffff'] : ['#facc15', '#c084fc', '#ffffff'];
    spawnBurst(x, y, colors, mega ? 42 : 18);
    if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();

    if (mega) {
        triggerScreenGlitch(180);
        playBeep(110, 0.32, 'sawtooth', 0.065);
        setTimeout(() => playBeep(65, 0.4, 'square', 0.06), 70);
    } else {
        playBeep(622.25, 0.06, 'sawtooth', 0.035);
    }
}
window.spawnNullSphere = spawnNullSphere;
function startSolverCursor() {
    const cursorEl = document.createElement('div');
    cursorEl.className = 'solver-cursor';
    cursorEl.innerHTML = `
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://w3.org/2000/svg">
            <polygon points="15,3 25,9 25,21 15,27 5,21 5,9" stroke="#facc15" stroke-width="1.6" fill="rgba(250,204,21,0.12)"/>
            <circle cx="15" cy="15" r="3" fill="#facc15"/>
            <line x1="15" y1="0" x2="15" y2="5" stroke="#facc15" stroke-width="1.5"/>
            <line x1="15" y1="25" x2="15" y2="30" stroke="#facc15" stroke-width="1.5"/>
            <line x1="0" y1="15" x2="5" y2="15" stroke="#facc15" stroke-width="1.5"/>
            <line x1="25" y1="15" x2="30" y2="15" stroke="#facc15" stroke-width="1.5"/>
        </svg>
    `;
    document.body.appendChild(cursorEl);

    let angle = 0;
    let active = false;

    window.addEventListener('pointermove', (e) => {
        const isMd = document.body.classList.contains('theme-murderdrones');
        if (!isMd) {
            if (active) {
                cursorEl.classList.remove('is-visible');
                active = false;
            }
            return;
        }
        if (!active) {
            cursorEl.classList.add('is-visible');
            active = true;
        }
        angle = (angle + 4) % 360;
        cursorEl.style.transform = `translate3d(${e.clientX - 15}px, ${e.clientY - 15}px, 0) rotate(${angle}deg)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        cursorEl.classList.remove('is-visible');
        active = false;
    });
}

function startSolverOverhaul() {
    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('theme-murderdrones')) return;
        if (e.button !== 0 || e.target.closest('button, input, .PeoplePics, .solver-context-menu')) return;
        spawnNullSphere(e.clientX, e.clientY, false);
    }, { passive: true });

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (!document.body.classList.contains('theme-murderdrones')) return;

            if (val === 'null' || val === '[null]') {
                DOM.searchInput.value = '';
                filterCards();
                spawnNullSphere(window.innerWidth / 2, window.innerHeight * 0.45, true);
            } else if (val === 'bite me') {
                DOM.searchInput.value = '';
                filterCards();
                const isUzi = document.body.classList.toggle('solver-uzi-mode');
                triggerScreenGlitch(130);
                const banner = document.createElement('div');
                banner.className = 'theme-announce-banner is-murderdrones';
                banner.textContent = isUzi ? '💜 BITE ME! // UZI SOLVER CORE ENGAGED' : '💛 GIGGLE. // CYN SOLVER CORE RESTORED';
                document.body.appendChild(banner);
                setTimeout(() => banner.remove(), 2400);
                playBeep(isUzi ? 622.25 : 440, 0.12, 'sawtooth', 0.045);
            } else if (val === 'callback ping') {
                DOM.searchInput.value = '';
                filterCards();
                spawnNullSphere(window.innerWidth / 2, window.innerHeight * 0.45, true);
                localStorage.setItem('afcs_cyn_pet_active', 'true');
                setTimeout(() => {
                    if (DOM.searchInput) {
                        DOM.searchInput.value = 'cyn';
                        DOM.searchInput.dispatchEvent(new Event('input'));
                    }
                }, 120);
            }
        });
    }
}
function startScrollEffects() {
    const revealTargets = document.querySelectorAll('.synopsis-card, .faq-section, .feedback-section, .search-wrapper, .filter-bar, .faction-bar, .PersonWrapper, .teaser-footer');
    if (revealTargets.length) {
        revealTargets.forEach(el => el.classList.add('reveal-on-scroll'));

        const observer = new IntersectionObserver((entries) => {
            const intersectingWrappers = [];

            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('PersonWrapper')) {
                        intersectingWrappers.push(entry.target);
                    } else if (!entry.target.classList.contains('is-visible')) {
                        entry.target.style.setProperty('--reveal-delay', '0ms');
                        entry.target.classList.add('is-visible');
                    }
                } else if (entry.boundingClientRect.top > window.innerHeight * 0.6) {
                    entry.target.style.removeProperty('--reveal-delay');
                    entry.target.classList.remove('is-visible');
                }
            });

            if (intersectingWrappers.length) {
                const rows = new Map();
                intersectingWrappers.forEach(el => {
                    const rowKey = Math.round(el.offsetTop / 24);
                    if (!rows.has(rowKey)) rows.set(rowKey, []);
                    rows.get(rowKey).push(el);
                });

                const sortedRowKeys = Array.from(rows.keys()).sort((a, b) => a - b);
                sortedRowKeys.forEach((key, rowIdx) => {
                    const rowCards = rows.get(key).sort((a, b) => a.offsetLeft - b.offsetLeft);
                    rowCards.forEach((cardEl, colIdx) => {
                        if (cardEl.classList.contains('is-visible')) return;
                        const delay = rowIdx * 150 + colIdx * 55;
                        cardEl.style.setProperty('--reveal-delay', `${delay}ms`);
                        cardEl.classList.add('is-visible');
                    });
                });
            }
        }, { threshold: 0.02, rootMargin: '0px 0px -33% 0px' });

        requestAnimationFrame(() => {
            revealTargets.forEach(el => observer.observe(el));
        });

        window.addEventListener('scroll', () => {
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
                const remaining = Array.from(revealTargets).filter(el => !el.classList.contains('is-visible'));
                remaining.sort((a, b) => (a.offsetTop - b.offsetTop) || (a.offsetLeft - b.offsetLeft));
                remaining.forEach((el, idx) => {
                    el.style.setProperty('--reveal-delay', `${idx * 45}ms`);
                    el.classList.add('is-visible');
                });
            }
        }, { passive: true });
    }

    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);

    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'back-to-top-btn';
    topBtn.textContent = '↑ Top';
    topBtn.title = 'Scroll Back to Top';
    document.body.appendChild(topBtn);

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        playBeep(520, 0.05, 'sine', 0.03);
        setTimeout(() => playBeep(680, 0.07, 'sine', 0.03), 50);
    });

    const hud = document.createElement('div');
    hud.className = 'burj-elevator-hud';
    hud.innerHTML = `<span class="elevator-arrow" id="elevArrow">◆</span><span class="elevator-floor" id="elevFloor">FL 163</span><span class="elevator-zone" id="elevZone">• Spire</span>`;
    document.body.appendChild(hud);

    const arrowEl = hud.querySelector('#elevArrow');
    const floorEl = hud.querySelector('#elevFloor');
    const zoneEl = hud.querySelector('#elevZone');
    let lastScrollY = window.scrollY;
    let hideTimer = null;
    let scrollTicking = false;

    function getZoneName(floor) {
        if (floor >= 148) return 'At The Top SKY';
        if (floor >= 122) return 'Observation Deck';
        if (floor >= 76) return 'Sky Lobby';
        if (floor >= 38) return 'VIP Meet & Greet';
        if (floor >= 10) return 'Security Control';
        return 'Main Lobby';
    }

    function onScrollUpdate() {
        scrollTicking = false;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        let ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

        document.documentElement.style.setProperty('--scroll-dim', (1 - ratio * 0.1).toFixed(3));
        progressBar.style.width = ratio >= 0.99 ? 'calc(100vw + 20px)' : `calc(${ratio * 100}vw)`;
        topBtn.classList.toggle('visible', scrollTop > 520);
        const floor = Math.max(1, Math.round(163 - ratio * 162));
        floorEl.textContent = `FL ${String(floor).padStart(3, '0')}`;
        zoneEl.textContent = `${getZoneName(floor)}`;
        if (scrollTop > lastScrollY + 2) arrowEl.textContent = '▼';
        else if (scrollTop < lastScrollY - 2) arrowEl.textContent = '▲';
        lastScrollY = scrollTop;
        hud.classList.toggle('is-lockdown', STATE.lockdownOn);
        hud.classList.add('is-active');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            arrowEl.textContent = '◆';
            hud.classList.remove('is-active');
        }, 1200);
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(onScrollUpdate);
        }
    }, { passive: true });
    onScrollUpdate();
}
function startNightSkyStars() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'night-sky-canvas';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const stars = [];
    const starCount = 75;
    const hexChars = '0123456789ABCDEF⬡';
    let matrixCols = [];

    function rebuildMatrix() {
        const colWidth = 26;
        const count = Math.ceil(canvas.width / colWidth);
        matrixCols = Array.from({ length: count }, (_, i) => ({
            x: i * colWidth + 8,
            y: Math.random() * canvas.height,
            speed: 1.4 + Math.random() * 2.2,
            char: hexChars[Math.floor(Math.random() * hexChars.length)],
            cyan: Math.random() < 0.25,
            alpha: 0.14 + Math.random() * 0.24
        }));
    }

    function resizeStars() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        rebuildMatrix();
    }
    resizeStars();
    window.addEventListener('resize', resizeStars, { passive: true });

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 0.7 + Math.random() * 1.6,
            phase: Math.random() * Math.PI * 2,
            speed: 0.015 + Math.random() * 0.025,
            gold: Math.random() < 0.2
        });
    }

    let starLoopRunning = false;

    function drawStars() {
        if (STATE.ldmActive) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            starLoopRunning = false;
            return;
        }

        const b = document.body.classList;
        const isReactor = STATE.partyModeOn;
        const isDoomsday = b.contains('theme-doomsday');
        const isHamilton = b.contains('theme-hamilton');
        const isEpic = b.contains('theme-epic');
        const isMurderDrones = b.contains('theme-murderdrones');
        const isFaithian = b.contains('theme-faithian');
        const isCornerstone = b.contains('search-fx-cornerstone');
        const isMischievousRed = b.contains('theme-red');
        const isGuidingBlue = !isCornerstone && !isMischievousRed && !isReactor && !isDoomsday && !isHamilton && !isEpic && !isMurderDrones && !isFaithian;
        const isNight = b.contains('sky-night') && !isCornerstone;

        if (!isReactor && !isDoomsday && !isHamilton && !isEpic && !isMurderDrones && !isFaithian && !isNight && !isCornerstone && !isGuidingBlue && !isMischievousRed) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            starLoopRunning = false;
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (isReactor) {
            ctx.font = 'bold 13px monospace';
            ctx.textAlign = 'center';
            for (const col of matrixCols) {
                col.y += col.speed;
                if (Math.random() < 0.08) {
                    col.char = hexChars[Math.floor(Math.random() * hexChars.length)];
                }
                if (col.y > canvas.height + 24) {
                    col.y = -20;
                }

                ctx.fillStyle = col.cyan
                ? `rgba(0, 188, 255, ${(col.alpha * 0.45).toFixed(3)})`
                : `rgba(0, 255, 102, ${(col.alpha * 0.45).toFixed(3)})`;
                ctx.fillText(col.char, col.x, col.y - 16);

                ctx.fillStyle = col.cyan
                ? `rgba(186, 230, 253, ${col.alpha.toFixed(3)})`
                : `rgba(0, 255, 102, ${col.alpha.toFixed(3)})`;
                ctx.fillText(col.char, col.x, col.y);
            }
            requestAnimationFrame(drawStars);
            return;
        }
        if (isEpic) {
            ctx.lineCap = 'round';
            for (const s of stars) {
                s.x -= 3.6 + s.r * 1.4;
                s.y += 11 + s.r * 3.5;
                if (s.y > canvas.height + 20) {
                    s.y = -20;
                    s.x = Math.random() * (canvas.width + 200);
                }
                if (s.x < -40) {
                    s.x = canvas.width + 20;
                }
                ctx.strokeStyle = s.gold
                ? 'rgba(254, 240, 138, 0.32)'
                : 'rgba(125, 211, 252, 0.34)';
                ctx.lineWidth = s.r * 0.9;
                ctx.beginPath();
                ctx.moveTo(s.x, s.y);
                ctx.lineTo(s.x - 6, s.y + 18);
                ctx.stroke();
            }
            requestAnimationFrame(drawStars);
            return;
        }
        if (isMurderDrones) {
            const isUziPalette = b.contains('solver-uzi-mode');
            const glyphs = Array.of('⬡', '△', '⌖', '✕');
            for (let idx = 0; idx < stars.length; idx++) {
                const s = stars.at(idx);
                s.phase += s.speed;
                s.y -= 0.32 + s.r * 0.14;
                if (s.y < -20) {
                    s.y = canvas.height + 20;
                    s.x = Math.random() * canvas.width;
                }
                const drawX = s.x + Math.sin(s.phase) * 8;
                const alpha = 0.22 + ((Math.sin(s.phase) + 1) / 2) * 0.65;

                if (idx % 5 === 0) {
                    ctx.font = `bold ${Math.round(11 + s.r * 4)}px monospace`;
                    ctx.textAlign = 'center';
                    ctx.fillStyle = (s.gold && !isUziPalette)
                    ? `rgba(250, 204, 21, ${(alpha * 0.85).toFixed(3)})`
                    : `rgba(192, 132, 252, ${(alpha * 0.85).toFixed(3)})`;
                    ctx.fillText(glyphs.at(idx % glyphs.length), drawX, s.y);
                } else {
                    ctx.beginPath();
                    ctx.arc(drawX, s.y, s.r * 1.15, 0, Math.PI * 2);
                    ctx.fillStyle = (s.gold && !isUziPalette)
                    ? `rgba(254, 240, 138, ${(alpha * 0.55).toFixed(3)})`
                    : `rgba(233, 213, 255, ${(alpha * 0.5).toFixed(3)})`;
                    ctx.fill();
                }
            }
            requestAnimationFrame(drawStars);
            return;
        }
        if (isFaithian) {
            const auraCols = Array.of('rgba(239, 68, 68, ', 'rgba(59, 130, 246, ', 'rgba(250, 204, 21, ', 'rgba(255, 255, 255, ');
            const coreCols = Array.of('rgba(254, 202, 202, ', 'rgba(191, 219, 254, ', 'rgba(254, 240, 138, ', 'rgba(255, 255, 255, ');
            for (let idx = 0; idx < stars.length; idx++) {
                const s = stars.at(idx);
                s.phase += s.speed;
                s.y -= 0.34 + s.r * 0.12;
                if (s.y < -12) {
                    s.y = canvas.height + 12;
                    s.x = Math.random() * canvas.width;
                }
                const drawX = s.x + Math.sin(s.phase) * 7;
                const alpha = 0.28 + ((Math.sin(s.phase) + 1) / 2) * 0.68;
                const cIdx = idx % 4;

                ctx.beginPath();
                ctx.arc(drawX, s.y, s.r * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `${auraCols.at(cIdx)}${(alpha * 0.25).toFixed(3)})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(drawX, s.y, s.r * 1.2, 0, Math.PI * 2);
                ctx.fillStyle = `${coreCols.at(cIdx)}${alpha.toFixed(3)})`;
                ctx.fill();
            }
            requestAnimationFrame(drawStars);
            return;
        }
        for (const s of stars) {
            s.phase += s.speed;
            if (isCornerstone || isGuidingBlue || isMischievousRed || isDoomsday || isHamilton || s.gold) {
                s.y -= isDoomsday ? 0.5 : isMischievousRed ? 0.45 : isHamilton ? 0.32 : isCornerstone ? 0.35 : 0.24;
                if (s.y < -5) s.y = canvas.height + 5;
            }
            const swayX = isDoomsday ? Math.sin(s.phase * 1.4) * 10 : isHamilton ? Math.sin(s.phase) * 5 : 0;
            const jitterX = isMischievousRed && Math.random() < 0.04 ? (Math.random() - 0.5) * 14 : 0;
            const drawX = s.x + swayX + jitterX;
            const alpha = 0.25 + ((Math.sin(s.phase) + 1) / 2) * 0.7;

            if (isHamilton && s.gold) {
                ctx.font = `${Math.round(10 + s.r * 4)}px Georgia, serif`;
                ctx.textAlign = 'center';
                ctx.fillStyle = `rgba(250, 204, 21, ${(alpha * 0.95).toFixed(3)})`;
                ctx.fillText('★', drawX, s.y);
                continue;
            }

            ctx.beginPath();
            ctx.arc(drawX, s.y, (isCornerstone || isGuidingBlue || isMischievousRed || isDoomsday || isHamilton ? s.r * 2.5 : s.r * 2.1), 0, Math.PI * 2);
            ctx.fillStyle = isDoomsday
            ? `rgba(16, 185, 129, ${(alpha * 0.28).toFixed(3)})`
            : isMischievousRed
            ? `rgba(239, 68, 68, ${(alpha * 0.26).toFixed(3)})`
            : (isCornerstone || isHamilton)
            ? `rgba(250, 204, 21, ${(alpha * 0.24).toFixed(3)})`
            : `rgba(56, 189, 248, ${(alpha * 0.22).toFixed(3)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(drawX, s.y, isCornerstone || isGuidingBlue || isMischievousRed || isDoomsday || isHamilton ? s.r * 1.2 : s.r, 0, Math.PI * 2);
            ctx.fillStyle = isDoomsday
            ? (s.gold ? `rgba(226, 232, 240, ${alpha.toFixed(3)})` : `rgba(167, 243, 208, ${alpha.toFixed(3)})`)
            : isMischievousRed
            ? `rgba(254, 202, 202, ${alpha.toFixed(3)})`
            : (isCornerstone || isHamilton)
            ? `rgba(254, 249, 195, ${alpha.toFixed(3)})`
            : `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
            ctx.fill();
        }
        if (b.contains('grief-highlights-active') && !b.contains('theme-griefer')) {
            for (let idx = 0; idx < 28; idx++) {
                const s = stars.at(idx);
                if (!s) continue;
                s.phase += s.speed;
                s.y -= 0.55 + s.r * 0.25;
                if (s.y < -12) {
                    s.y = canvas.height + 12;
                    s.x = Math.random() * canvas.width;
                }
                const drawX = s.x + Math.sin(s.phase * 1.4) * 10;
                const alpha = 0.35 + ((Math.sin(s.phase) + 1) / 2) * 0.65;
                const isWhite = idx % 3 === 0;
                ctx.beginPath();
                ctx.arc(drawX, s.y, s.r * 1.4, 0, Math.PI * 2);
                ctx.fillStyle = isWhite
                ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
                : `rgba(204, 0, 0, ${alpha.toFixed(3)})`;
                ctx.fill();
            }
        }
        requestAnimationFrame(drawStars);
    }

    window.wakeStarCanvas = function () {
        if (!starLoopRunning && !STATE.ldmActive) {
            starLoopRunning = true;
            requestAnimationFrame(drawStars);
        }
    };
    window.wakeStarCanvas();
}
