function startDecorativeWaves() {
    function generateWaveSvg(isVertical = false) {
        let path = isVertical ? 'M 10 0 ' : 'M 0 10 ';
        for (let i = 0; i < 20; i++) {
            const height = (i % 2 === 0) ? 10 - (Math.random() * 10) : 10 + (Math.random() * 10);
            const mid = i * 20 + 10;
            const end = (i + 1) * 20;
            path += isVertical ? `Q ${height} ${mid}, 10 ${end} ` : `Q ${mid} ${height}, ${end} 10 `;
        }
        path += isVertical ? 'L 0 400 L 0 0 Z' : 'L 400 20 L 0 20 Z';
        const viewBox = isVertical ? '0 0 20 400' : '0 0 400 20';
        return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><path fill="%230099ff" d="${path}"/></svg>')`;
    }

    document.documentElement.style.setProperty('--wave-img', generateWaveSvg(false));
    document.documentElement.style.setProperty('--wave-do', generateWaveSvg(true));
    document.documentElement.style.setProperty('--wave-dir', Math.random() < 0.5 ? 'reverse' : 'normal');

    const waveBtn = document.createElement('button');
    waveBtn.type = 'button';
    waveBtn.className = 'scripture-btn wave-toggle-btn';
    waveBtn.style.backdropFilter = 'blur(10px)';

    function syncWaveState(mode) {
        document.body.classList.toggle('waves-paused', mode === 1);
        document.body.classList.toggle('waves-hidden', mode === 2);

        if (mode === 0) {
            waveBtn.textContent = ' Stop Wave Motion';
            waveBtn.title = 'Pause background wave motion';
        } else if (mode === 1) {
            waveBtn.textContent = ' Hide Waves';
            waveBtn.title = 'Remove background waves completely';
        } else {
            waveBtn.textContent = ' Show Waves';
            waveBtn.title = 'Restore animated background waves';
        }
    }

    let savedMode = localStorage.getItem('afcs_waves_mode');
    if (savedMode === null) {
        savedMode = localStorage.getItem('afcs_waves_paused') === 'true' ? '1' : '0';
    }
    let waveMode = Number(savedMode) || 0;
    syncWaveState(waveMode);
}
function startParticleCanvas() {
    const hamiltonClickTags = ['★', 'My Shot!', 'Rise Up!', 'Non-Stop!', 'Wait For It!', '★ 1776'];

    window.addEventListener('pointerdown', (e) => {
        const isHamilton = document.body.classList.contains('theme-hamilton');
        const ringColor = isHamilton ? '#eab308' : STATE.partyModeOn ? '#00FF66' : '#38bdf8';
        const colors = isHamilton
        ? ['#eab308', '#fef3c7', '#18181b', '#facc15']
        : STATE.partyModeOn
        ? ['#00FF66', '#00BCFF']
        : ['#38bdf8', '#facc15'];

        STATE.particles.push({
            type: 'SHOCKWAVE',
            x: e.clientX,
            y: e.clientY,
            radius: 4,
            maxRadius: isHamilton ? 36 : 28,
            alpha: 1.0,
            color: ringColor
        });

        spawnBurst(e.clientX, e.clientY, colors, isHamilton ? 22 : 16);
        window.wakeParticleCanvas();

        if (isHamilton && !e.target.closest('button, input, .PeoplePics')) {
            const notes = [293.66, 369.99, 440.00, 587.33];
            playBeep(notes[Math.floor(Math.random() * notes.length)], 0.08, 'triangle', 0.03);

            if (Math.random() < 0.35) {
                const tag = document.createElement('div');
                tag.className = 'quirk-star-glow';
                tag.textContent = hamiltonClickTags[Math.floor(Math.random() * hamiltonClickTags.length)];
                tag.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;font-family:Georgia,serif;font-size:14px;font-weight:900;color:#fef3c7;text-shadow:0 2px 10px #000,0 0 12px #eab308;`;
                document.body.appendChild(tag);
                setTimeout(() => tag.remove(), 950);
            }
        }
    }, { passive: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10000;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let animRunning = false;

    function syncSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });

    function renderLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = STATE.particles.length - 1; i >= 0; i--) {
            const p = STATE.particles.at(i);

            if (p.type === 'SHOCKWAVE') {
                p.radius += 1.8;
                p.alpha -= 0.04;
                if (p.alpha <= 0 || p.radius >= p.maxRadius) {
                    STATE.particles.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.strokeStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            } else {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.08;
                p.alpha -= p.decay;
                if (p.alpha <= 0) {
                    STATE.particles.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        if (STATE.particles.length > 0) {
            requestAnimationFrame(renderLoop);
        } else {
            animRunning = false;
        }
    }

    window.wakeParticleCanvas = function () {
        if (!animRunning) {
            animRunning = true;
            requestAnimationFrame(renderLoop);
        }
    };
}
function startPortraitPhysics() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const motionPaused = document.body.classList.contains('waves-paused');
    const maxGravityDist = 290;
    const isTouchPrimary = window.matchMedia('(pointer: coarse)').matches;
    let pointerX = -9999;
    let pointerY = -9999;
    let lastScrollY = window.scrollY;
    let loopRunning = false;

    let bodies = [];

    function rebuildPhysicsCache() {
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;
        const existingMap = new Map(bodies.map(b => [b.card, b]));

        bodies = getCards().map(card => {
            const wrapper = card.parentElement || card;
            const prevTransform = wrapper.style.transform;
            wrapper.style.transition = 'none';
            wrapper.style.transform = '';

            const rect = wrapper.getBoundingClientRect();
            const radius = rect.width / 2;
            const docHomeX = rect.left + scrollX + radius;
            const docHomeY = rect.top + scrollY + radius;

            wrapper.style.transform = prevTransform;

            const existing = existingMap.get(card);
            if (existing) {
                existing.radius = radius;
                existing.docHomeX = docHomeX;
                existing.docHomeY = docHomeY;
                return existing;
            }

            return {
                card, wrapper, radius, docHomeX, docHomeY,
                x: 0, y: 0, vx: 0, vy: 0,
                rx: 0, ry: 0, vrx: 0, vry: 0,
                scale: 1, vScale: 0, grav: 0, tilting: false
            };
        });
    }

    window.refreshPortraitPhysicsCache = rebuildPhysicsCache;
    rebuildPhysicsCache();

    window.addEventListener('resize', rebuildPhysicsCache, { passive: true });
    STATE.onFilterCards.push(() => requestAnimationFrame(rebuildPhysicsCache));

    function stepPhysics() {
        if (STATE.ldmActive) {
            loopRunning = false;
            return;
        }
        let anyActive = false;
        const stiffness = 0.24;
        const damping = 0.05;
        const viewH = window.innerHeight;
        const focalY = viewH * 0.48;
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;

        bodies.forEach(b => {
            if (b.card.classList.contains('is-filtered-out')) {
                if (b.tilting || b.grav > 0 || Math.abs(b.x) > 0.05 || Math.abs(b.y) > 0.05) {
                    b.tilting = false;
                    b.grav = 0;
                    b.x = b.y = b.vx = b.vy = b.rx = b.ry = 0;
                    b.scale = 1;
                    b.wrapper.classList.remove('is-tilting');
                    b.card.style.setProperty('--grav', '0');
                    b.wrapper.style.transform = '';
                }
                return;
            }

            const radius = b.radius;
            const homeX = b.docHomeX - scrollX;
            const homeY = b.docHomeY - scrollY;
            const dx = pointerX - homeX;
            const dy = pointerY - homeY;
            const dist = Math.hypot(dx, dy);

            b.tilting = !motionPaused && !isTouchPrimary && (b.tilting ? dist <= radius * 1.08 : dist <= radius * 0.95);

            let targetX = 0, targetY = 0, targetRx = 0, targetRy = 0, targetScale = 1, targetGrav = 0;

            if (b.tilting) {
                const normX = Math.min(1, Math.max(0, (dx + radius) / (radius * 2)));
                const normY = Math.min(1, Math.max(0, (dy + radius) / (radius * 2)));
                targetRx = (0.5 - normY) * 30;
                targetRy = (normX - 0.5) * 30;
                targetScale = 1.08;
                targetGrav = 1;

                b.wrapper.classList.add('is-tilting');
                b.card.style.setProperty('--glare-x', `${(normX * 100).toFixed(1)}%`);
                b.card.style.setProperty('--glare-y', `${(normY * 100).toFixed(1)}%`);
            } else {
                b.wrapper.classList.remove('is-tilting');
                if (!isTouchPrimary && dist < maxGravityDist) {
                    const strength = Math.pow(1 - dist / maxGravityDist, 1.05);
                    targetX = dx * strength * 0.24;
                    targetY = dy * strength * 0.24;
                    targetScale = 1 + strength * 0.09;
                    targetGrav = strength;
                } else if (isTouchPrimary && (homeY + radius) > 0 && (homeY - radius) < viewH) {
                    const bandDist = Math.abs(homeY - focalY);
                    if (bandDist < 170) {
                        const bandStrength = Math.pow(1 - bandDist / 170, 1.3);
                        targetScale = 1 + bandStrength * 0.05;
                        targetGrav = bandStrength * 0.85;
                    }
                }
            }

            b.vx = (b.vx + (targetX - b.x) * stiffness) * damping;
            b.vy = (b.vy + (targetY - b.y) * stiffness) * damping;
            b.vrx = (b.vrx + (targetRx - b.rx) * stiffness) * damping;
            b.vry = (b.vry + (targetRy - b.ry) * stiffness) * damping;
            b.vScale = (b.vScale + (targetScale - b.scale) * stiffness) * damping;

            b.x += b.vx;
            b.y += b.vy;
            b.vrx = Math.max(-14, Math.min(14, b.vrx));
            b.vry = Math.max(-14, Math.min(14, b.vry));
            b.rx = Math.max(-60, Math.min(60, b.rx + b.vrx));
            b.ry = Math.max(-60, Math.min(60, b.ry + b.vry));
            b.scale += b.vScale;
            b.grav += (targetGrav - b.grav) * 0.2;

            const isMoving = Math.abs(b.vx) > 0.01 || Math.abs(b.vy) > 0.01 ||
            Math.abs(b.vrx) > 0.01 || Math.abs(b.vry) > 0.01 ||
            Math.abs(targetX - b.x) > 0.05 || Math.abs(targetY - b.y) > 0.05 ||
            Math.abs(targetRx - b.rx) > 0.05 || Math.abs(targetRy - b.ry) > 0.05 ||
            Math.abs(targetScale - b.scale) > 0.002 || b.tilting || b.grav > 0.005;

            if (isMoving) {
                anyActive = true;
                b.card.style.setProperty('--grav', b.grav.toFixed(3));
                b.wrapper.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) perspective(420px) rotateX(${b.rx.toFixed(2)}deg) rotateY(${b.ry.toFixed(2)}deg) scale(${b.scale.toFixed(4)})`;
            } else if (b.wrapper.style.transform !== '') {
                b.card.style.setProperty('--grav', '0');
                b.wrapper.style.transform = '';
            }
        });

        if (anyActive) requestAnimationFrame(stepPhysics);
        else loopRunning = false;
    }

    function wakePhysics() {
        if (!loopRunning) {
            loopRunning = true;
            requestAnimationFrame(stepPhysics);
        }
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        wakePhysics();
    }, { passive: true });

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const deltaY = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;

        if (isTouchPrimary || pointerX === -9999) {
            const viewH = window.innerHeight;
            const impulseY = Math.max(-4.5, Math.min(4.5, -deltaY * 0.045));
            const impulseRx = Math.max(-6, Math.min(6, deltaY * 0.075));

            bodies.forEach(b => {
                if (b.card.classList.contains('is-filtered-out')) return;
                const homeY = b.docHomeY - currentScrollY;
                if ((homeY + b.radius) > -60 && (homeY - b.radius) < viewH + 60) {
                    b.vy = Math.max(-6, Math.min(6, b.vy + impulseY));
                    b.vrx = Math.max(-10, Math.min(10, b.vrx + impulseRx));
                }
            });
            wakePhysics();
        }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        pointerX = -9999;
        pointerY = -9999;
        wakePhysics();
    });
}
function spawnBurst(x, y, colors, count = 20) {
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 5;
        STATE.particles.push({
            type: 'FRAGMENT',
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 2.5 + Math.random() * 3.5,
            alpha: 1.0,
            decay: 0.02 + Math.random() * 0.015,
            color: colors[i % colors.length]
        });
    }
} // mouse click
function updateSplitGridLayout() {
    if (document.body.classList.contains('is-compact-view')) {
    if (DOM.peopleGrid) {
        DOM.peopleGrid.style.removeProperty('grid-template-columns');
        DOM.peopleGrid.style.removeProperty('width');
        DOM.peopleGrid.style.removeProperty('margin-left');
        DOM.peopleGrid.style.removeProperty('margin-right');
    }
    return;
}

    const dock = document.body.dataset.panelDock;
    const wrappers = Array.from(document.querySelectorAll('.People > .PersonWrapper'));
    if (!wrappers.length) return;

    if (!document.body.classList.contains('panel-is-open') || (dock !== 'center' && dock !== 'bottom') || window.innerWidth <= 768) {
        document.body.classList.remove('has-custom-drop');
        document.documentElement.style.removeProperty('--split-cols');
        document.documentElement.style.removeProperty('--split-gap');
        document.documentElement.style.removeProperty('--drop-grid-template');
        wrappers.forEach(w => { w.style.gridColumn = ''; });
        return;
    }

    if (dock === 'center' && DOM.panel && DOM.panel.classList.contains('is-custom-pos')) {
        const rect = DOM.panel.getBoundingClientRect();
        const pad = 20;
        const leftSpace = Math.max(0, rect.left - pad);
        const rightSpace = Math.max(0, window.innerWidth - rect.right - pad);
        const minColWidth = 135;

        const leftCols = Math.floor(leftSpace / minColWidth);
        const rightCols = Math.floor(rightSpace / minColWidth);

        if (leftCols === 0 && rightCols === 0) {
            document.body.classList.remove('has-custom-drop');
            wrappers.forEach(w => { w.style.gridColumn = ''; });
            return;
        }

        const gapWidth = Math.round(rect.width + 32);
        const leftPart = leftCols > 0 ? `repeat(${leftCols}, minmax(115px, 1fr)) ` : '';
        const rightPart = rightCols > 0 ? ` repeat(${rightCols}, minmax(115px, 1fr))` : '';
        const template = `${leftPart}${gapWidth}px${rightPart}`.trim();

        document.body.classList.add('has-custom-drop');
        document.documentElement.style.setProperty('--drop-grid-template', template);

        const totalPerRow = leftCols + rightCols;
        const gapColIndex = leftCols + 1;

        wrappers.forEach((w, idx) => {
            const posInRow = idx % totalPerRow;
            const col = posInRow < leftCols ? posInRow + 1 : posInRow + 2;
            w.style.gridColumn = String(col === gapColIndex ? col + 1 : col);
        });
        return;
    }

    document.body.classList.remove('has-custom-drop');
    document.documentElement.style.removeProperty('--drop-grid-template');

    const panelWidth = dock === 'bottom'
    ? Math.min(560, window.innerWidth - 24)
    : Math.min(520, window.innerWidth - 28);
    const gapWidth = panelWidth + 36;
    const availableSideSpace = Math.max(260, window.innerWidth - gapWidth - 48);
    const colsPerSide = Math.max(1, Math.min(4, Math.floor(availableSideSpace / 2 / 145)));
    const totalPerRow = colsPerSide * 2;

    document.documentElement.style.setProperty('--split-cols', String(colsPerSide));
    document.documentElement.style.setProperty('--split-gap', `${gapWidth}px`);

    wrappers.forEach((w, idx) => {
        const posInRow = idx % totalPerRow;
        const col = posInRow < colsPerSide ? posInRow + 1 : posInRow + 2;
        w.style.gridColumn = String(col);
    });
}
function startDynamicTabPanel() {
    if (!DOM.panel) return;
    const snapPreview = document.createElement('div');
    snapPreview.className = 'dock-snap-preview';
    snapPreview.innerHTML = '<span class="dock-snap-label" id="dockSnapLabel">Hold 2s to Dock</span><div class="dock-snap-fill"></div>';
    document.body.appendChild(snapPreview);
    const snapLabelEl = snapPreview.querySelector('#dockSnapLabel');
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;
    let hoveredEdge = null;
    let edgeHoldTimer = null;
    let edgeLocked = false;

    function clearInlineGeometry() {
        DOM.panel.classList.remove('is-custom-pos', 'is-dragging');
        DOM.panel.style.left = '';
        DOM.panel.style.top = '';
        DOM.panel.style.right = '';
        DOM.panel.style.bottom = '';
        DOM.panel.style.width = '';
        DOM.panel.style.height = '';
    }

    function resetEdgeHold() {
        clearTimeout(edgeHoldTimer);
        edgeHoldTimer = null;
        hoveredEdge = null;
        edgeLocked = false;
        snapPreview.classList.remove('is-visible', 'is-charging', 'is-ready');
        delete snapPreview.dataset.edge;
    }

    function commitEdgeDock(edge) {
        isDragging = false;
        resetEdgeHold();
        clearInlineGeometry();
        DOM.panel.dataset.dock = edge;
        document.body.dataset.panelDock = edge;
        updateSplitGridLayout();
        playBeep(587.33, 0.08, 'triangle', 0.045);
        setTimeout(() => playBeep(880.00, 0.12, 'triangle', 0.045), 75);
    }

    function updateEdgeHover(clientX, clientY) {
        const threshold = 48;
        let detected = null;

        if (clientX <= threshold) detected = 'left';
        else if (clientX >= window.innerWidth - threshold) detected = 'right';
        else if (clientY >= window.innerHeight - threshold) detected = 'bottom';

        if (!detected) {
            if (hoveredEdge) resetEdgeHold();
            return;
        }

        if (detected === hoveredEdge) return;

        resetEdgeHold();
        hoveredEdge = detected;
        snapPreview.dataset.edge = detected;
        snapLabelEl.textContent = `Hold 2s to Snap ${detected.toUpperCase()}...`;
        snapPreview.classList.add('is-visible');
        void snapPreview.offsetWidth;
        snapPreview.classList.add('is-charging');

        playBeep(440, 0.05, 'sine', 0.03);

        edgeHoldTimer = setTimeout(() => {
            if (!isDragging || hoveredEdge !== detected) return;
            edgeLocked = true;
            snapPreview.classList.add('is-ready');
            snapLabelEl.textContent = `✓ Snapping ${detected.toUpperCase()}!`;
            commitEdgeDock(detected);
        }, 2000);
    }

    STATE.onClosePanel.push(() => {
        resetEdgeHold();
        clearInlineGeometry();
    });

    DOM.panel.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 768) return;
        if (e.target.closest('button, a, input, textarea, img, .connection-pill, .cyn-voice-caption')) return;

        const rect = DOM.panel.getBoundingClientRect();
        const floatWidth = Math.min(520, window.innerWidth - 28);
        const floatHeight = Math.min(rect.height, window.innerHeight * 0.84);

        isDragging = true;
        offsetX = Math.min(floatWidth - 40, Math.max(40, e.clientX - rect.left));
        offsetY = Math.min(60, Math.max(16, e.clientY - rect.top));

        DOM.panel.dataset.dock = 'center';
        document.body.dataset.panelDock = 'center';
        DOM.panel.classList.add('is-dragging', 'is-custom-pos');
        DOM.panel.style.left = `${Math.max(8, Math.min(window.innerWidth - floatWidth - 8, e.clientX - offsetX))}px`;
        DOM.panel.style.top = `${Math.max(8, Math.min(window.innerHeight - floatHeight - 8, e.clientY - offsetY))}px`;
        DOM.panel.style.right = 'auto';
        DOM.panel.style.bottom = 'auto';
        DOM.panel.style.width = `${floatWidth}px`;
        DOM.panel.style.height = `${floatHeight}px`;

        DOM.panel.setPointerCapture(e.pointerId);
        updateSplitGridLayout();
    });

    DOM.panel.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const maxLeft = Math.max(8, window.innerWidth - DOM.panel.offsetWidth - 8);
        const maxTop = Math.max(8, window.innerHeight - DOM.panel.offsetHeight - 8);
        const nextLeft = Math.max(8, Math.min(maxLeft, e.clientX - offsetX));
        const nextTop = Math.max(8, Math.min(maxTop, e.clientY - offsetY));

        DOM.panel.style.left = `${nextLeft}px`;
        DOM.panel.style.top = `${nextTop}px`;

        updateEdgeHover(e.clientX, e.clientY);
    });

    function finishDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        DOM.panel.classList.remove('is-dragging');
        if (e && e.pointerId !== undefined && DOM.panel.hasPointerCapture(e.pointerId)) {
            DOM.panel.releasePointerCapture(e.pointerId);
        }

        if (edgeLocked && hoveredEdge) {
            commitEdgeDock(hoveredEdge);
            return;
        }

        resetEdgeHold();
        updateSplitGridLayout();
        playBeep(520, 0.05, 'sine', 0.03);
    }

    DOM.panel.addEventListener('pointerup', finishDrag);
    DOM.panel.addEventListener('pointercancel', finishDrag);
}
