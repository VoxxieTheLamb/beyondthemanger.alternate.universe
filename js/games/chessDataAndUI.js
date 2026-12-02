function startChessBotsData() {
    const CHESS_BOTS = [
        { id: 'martin', name: 'Martin', rating: 250, reward: 10, depth: 0, blunderChance: 0.78, avatar: '🧔', taunt: 'I just learned how the horsey moves!' },
        { id: 'wendy', name: 'Wendy', rating: 1500, reward: 30, depth: 1, blunderChance: 0.35, avatar: '👩', taunt: 'Ready for a solid club match?' },
        { id: 'nora', name: 'Nora', rating: 2200, reward: 50, depth: 2, blunderChance: 0.14, avatar: '👩‍🎓', taunt: 'Every pawn structure tells a story.' },
        { id: 'levy', name: 'GothamChess', rating: 2350, reward: 75, depth: 2, blunderChance: 0.08, avatar: '🎙️', taunt: 'AND HE SACRIFICES... THE ROOOOOOK!!' },
        { id: 'hikaru', name: 'Hikaru Nakamura', rating: 2820, reward: 100, depth: 2, blunderChance: 0.04, avatar: '⚡', taunt: 'Chat, takes, takes, takes—I literally do not care.' },
        { id: 'magnus', name: 'Magnus Carlsen', rating: 2882, reward: 200, depth: 3, blunderChance: 0.02, avatar: '👑', taunt: 'I will squeeze water from a stone in this endgame.' },
        { id: 'deepblue', name: 'IBM Deep Blue', rating: 3000, reward: 250, depth: 3, blunderChance: 0.0, avatar: '🖥️', taunt: 'EVALUATING 200,000,000 POSITIONS PER SECOND...' },
        { id: 'stockfish', name: 'Stockfish v19', rating: 3630, reward: 1000, depth: 15, blunderChance: 0.0, avatar: '🐟', taunt: 'MATE IN 14 DETECTED. RESISTANCE IS SUBOPTIMAL.', note: '// Send a outside recorded video (via phone) of you and your surroundings (at least 3 feet away), playing as Black and beating Stockfish with NO help from any source online or offline, (proof by showing Chrome tabs), and I will personally reward P100 to you. Good luck!' }
    ];

    const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
    const PST = {
        p: [
            [  0,  0,  0,  0,  0,  0,  0,  0],
            [ 50, 50, 50, 50, 50, 50, 50, 50],
            [ 10, 10, 20, 30, 30, 20, 10, 10],
            [  5,  5, 10, 27, 27, 10,  5,  5],
            [  0,  0,  0, 25, 25,  0,  0,  0],
            [  5, -5,-10,  0,  0,-10, -5,  5],
            [  5, 10, 10,-25,-25, 10, 10,  5],
            [  0,  0,  0,  0,  0,  0,  0,  0]
        ],
        n: [
            [-50,-40,-30,-30,-30,-30,-40,-50],
            [-40,-20,  0,  0,  0,  0,-20,-40],
            [-30,  0, 15, 20, 20, 15,  0,-30],
            [-30,  5, 20, 25, 25, 20,  5,-30],
            [-30,  0, 20, 25, 25, 20,  0,-30],
            [-30,  5, 15, 20, 20, 15,  5,-30],
            [-40,-20,  0,  5,  5,  0,-20,-40],
            [-50,-40,-30,-30,-30,-30,-40,-50]
        ],
        b: [
            [-20,-10,-10,-10,-10,-10,-10,-20],
            [-10,  0,  0,  0,  0,  0,  0,-10],
            [-10,  0, 10, 15, 15, 10,  0,-10],
            [-10,  5,  5, 15, 15,  5,  5,-10],
            [-10,  0, 15, 15, 15, 15,  0,-10],
            [-10, 15, 15, 15, 15, 15, 15,-10],
            [-10,  5,  0,  0,  0,  0,  5,-10],
            [-20,-10,-10,-10,-10,-10,-10,-20]
        ],
        r: [
            [  0,  0,  0,  0,  0,  0,  0,  0],
            [  5, 10, 10, 10, 10, 10, 10,  5],
            [ -5,  0,  0,  0,  0,  0,  0, -5],
            [ -5,  0,  0,  0,  0,  0,  0, -5],
            [ -5,  0,  0,  0,  0,  0,  0, -5],
            [ -5,  0,  0,  0,  0,  0,  0, -5],
            [ -5,  0,  0,  0,  0,  0,  0, -5],
            [  0, -5,  0, 10, 10,  5, -5,  0]
        ],
        q: [
            [-20,-10,-10, -5, -5,-10,-10,-20],
            [-10,  0,  0,  0,  0,  0,  0,-10],
            [-10,  0,  5,  5,  5,  5,  0,-10],
            [ -5,  0,  5,  5,  5,  5,  0, -5],
            [  0,  0,  5,  5,  5,  5,  0, -5],
            [-10,  5,  5,  5,  5,  5,  0,-10],
            [-10,  0,  5,  0,  0,  0,  0,-10],
            [-20,-10,-10, -5, -5,-10,-10,-20]
        ],
        k: [
            [-30,-40,-40,-50,-50,-40,-40,-30],
            [-30,-40,-40,-50,-50,-40,-40,-30],
            [-30,-40,-40,-50,-50,-40,-40,-30],
            [-30,-40,-40,-50,-50,-40,-40,-30],
            [-20,-30,-30,-40,-40,-30,-30,-20],
            [-10,-20,-20,-20,-20,-20,-20,-10],
            [ 20, 20, -5, -5, -5, -5, 20, 20],
            [ 20, 30, 10,  0,  0, 10, 30, 20]
        ]
    };

    function evaluateBoard(game) {
        if (game.in_checkmate()) {
            return game.turn() === 'w' ? -99999 : 99999;
        }
        if (game.in_draw() || game.in_stalemate() || game.in_threefold_repetition()) {
            return 0;
        }
        const board = game.board();
        let total = 0;
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const sq = board[r][c];
                if (!sq) continue;
                const val = PIECE_VALUES[sq.type] || 0;
                const tableRow = sq.color === 'w' ? r : (7 - r);
                const pos = (PST[sq.type] && PST[sq.type][tableRow] && PST[sq.type][tableRow][c]) || 0;
                total += sq.color === 'w' ? (val + pos) : -(val + pos);
            }
        }
        return total;
    }

    function orderMoves(moves) {
        return moves.sort((a, b) => {
            const capA = a.captured ? (PIECE_VALUES[a.captured] * 10 - PIECE_VALUES[a.piece]) : 0;
            const capB = b.captured ? (PIECE_VALUES[b.captured] * 10 - PIECE_VALUES[b.piece]) : 0;
            const scoreA = capA + (a.promotion ? 800 : 0) + (a.san.includes('+') ? 60 : 0) + (a.flags.includes('k') || a.flags.includes('q') ? 50 : 0);
            const scoreB = capB + (b.promotion ? 800 : 0) + (b.san.includes('+') ? 60 : 0) + (b.flags.includes('k') || b.flags.includes('q') ? 50 : 0);
            return scoreB - scoreA;
        });
    }

    function minimax(game, depth, alpha, beta, maximizing) {
        if (depth === 0 || game.game_over()) {
            return evaluateBoard(game);
        }
        const moves = orderMoves(game.moves({ verbose: true }));
        if (maximizing) {
            let maxEval = -Infinity;
            for (const m of moves) {
                game.move(m);
                const ev = minimax(game, depth - 1, alpha, beta, false);
                game.undo();
                if (ev > maxEval) maxEval = ev;
                if (ev > alpha) alpha = ev;
                if (beta <= alpha) break;
            }
            return maxEval;
        } else {
            let minEval = Infinity;
            for (const m of moves) {
                game.move(m);
                const ev = minimax(game, depth - 1, alpha, beta, true);
                game.undo();
                if (ev < minEval) minEval = ev;
                if (ev < beta) beta = ev;
                if (beta <= alpha) break;
            }
            return minEval;
        }
    }

    let sfWorker = null;
    let sfReadyPromise = null;

    function getStockfishWorker() {
        if (sfReadyPromise) return sfReadyPromise;
        sfReadyPromise = (async () => {
            try {
                const sfUrl = 'https://u' + 'npkg.com' + '/stock' + 'fish@19.0.1/bin/stockfish-19-asm.js';
                const res = await fetch(sfUrl, { referrerPolicy: 'no-referrer' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const scriptText = await res.text();

                const blob = new Blob([scriptText], { type: 'application/javascript' });
                const worker = new Worker(URL.createObjectURL(blob));

                return await new Promise((resolve) => {
                    const bootTimeout = setTimeout(() => {
                        try { worker.terminate(); } catch (_) {}
                        sfReadyPromise = null;
                        resolve(null);
                    }, 15000);

                    worker.onerror = () => {
                        clearTimeout(bootTimeout);
                        sfReadyPromise = null;
                        resolve(null);
                    };

                    const onBootMsg = (e) => {
                        const msg = typeof e.data === 'string' ? e.data : JSON.stringify(e.data || '');
                        if (msg.includes('uciok') || msg.includes('readyok')) {
                            clearTimeout(bootTimeout);
                            worker.removeEventListener('message', onBootMsg);
                            worker.postMessage('setoption name Skill Level value 20');
                            sfWorker = worker;
                            resolve(worker);
                        }
                    };

                    worker.addEventListener('message', onBootMsg);
                    worker.postMessage('uci');
                    worker.postMessage('isready');
                });
            } catch (e) {
                sfReadyPromise = null;
                return null;
            }
        })();
        return sfReadyPromise;
    }


    async function chooseBotMove(game, bot, onMidTaunt) {
        const moves = orderMoves(game.moves({ verbose: true }));
        if (!moves.length) return null;

        if (bot.depth === 0 || Math.random() < bot.blunderChance) {
            return moves.at(Math.floor(Math.random() * moves.length));
        }

        const isFish = bot.id === 'stockfish';

        if (isFish) {
            const worker = await getStockfishWorker();
            if (!worker) {
                return { offlineError: true };
            }

            const fen = game.fen();
            const uciMove = await new Promise((resolve) => {
                let resolved = false;
                const tauntTimer = setTimeout(() => {
                    if (!resolved && typeof onMidTaunt === 'function') onMidTaunt();
                }, 2500);

                const hardCap = setTimeout(() => {
                    if (!resolved) {
                        resolved = true;
                        worker.postMessage('stop');
                        resolve(null);
                    }
                }, 5500);

                const onMsg = (e) => {
                    const line = String(e.data || '');
                    if (line.startsWith('bestmove')) {
                        clearTimeout(tauntTimer);
                        clearTimeout(hardCap);
                        worker.removeEventListener('message', onMsg);
                        if (!resolved) {
                            resolved = true;
                            const moveStr = line.split(' ').at(1);
                            resolve(moveStr && moveStr !== '(none)' ? moveStr : null);
                        }
                    }
                };

                worker.addEventListener('message', onMsg);
                worker.postMessage('position fen ' + fen);
                worker.postMessage('go movetime 5000');
            });

            if (uciMove && uciMove.length >= 4) {
                const from = uciMove.slice(0, 2);
                const to = uciMove.slice(2, 4);
                const promotion = uciMove.length > 4 ? uciMove.charAt(4) : 'q';
                const matched = moves.find(m => m.from === from && m.to === to && (!m.promotion || m.promotion === promotion));
                if (matched) return matched;
            }
            return { offlineError: true };
        }

        const maxDepth = isFish ? 5 : bot.depth;
        const start = performance.now();
        const tauntMark = start + 2500;
        const deadline = start + (isFish ? 5000 : 400);
        const isBotWhite = game.turn() === 'w';
        let bestMove = moves.at(0);

        for (let d = 1; d <= maxDepth; d++) {
            if (d > 1 && performance.now() > deadline) break;
            let iterBest = moves.at(0);
            let iterVal = isBotWhite ? -Infinity : Infinity;
            let completed = true;

            for (const m of moves) {
                if (d > 1 && performance.now() > deadline) {
                    completed = false;
                    break;
                }

                game.move(m);
                const boardVal = minimax(game, d - 1, -Infinity, Infinity, !isBotWhite);
                game.undo();
                if (isBotWhite ? (boardVal > iterVal) : (boardVal < iterVal)) {
                    iterVal = boardVal;
                    iterBest = m;
                }
            }
            if (completed) bestMove = iterBest;
        }
        return bestMove;
        return bestMove;
    }

    window.AFCS_CHESS_DATA = {
        bots: CHESS_BOTS,
        chooseBotMove
    };
}
function startChessBotsUI() {
    const chessData = window.AFCS_CHESS_DATA;
    if (!chessData) return;

    let selectedBotIdx = 0;
    let game = null;
    let selectedSq = null;
    let legalTargets = [];
    let botThinking = false;
    let playerColor = 'w';

    const UNICODE_PIECES = {
        wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
        bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
    };

    const modal = document.createElement('div');
    modal.className = 'chesscom-modal-overlay';
    modal.innerHTML = `
        <div class="chesscom-card">
            <div class="chesscom-topbar">
                <span class="chesscom-brand">♟️ CHESS.COM // BOT GAUNTLET</span>
                <button type="button" class="chesscom-close" id="ccCloseBtn">&times;</button>
            </div>

            <div class="chesscom-bot-bar" id="ccBotBar">
                ${chessData.bots.map((b, i) => `
                    <button type="button" class="cc-bot-chip ${i === 0 ? 'is-selected' : ''}" data-idx="${i}">
                        <span>${b.avatar} ${b.name.split(' ').at(0)}</span>
                        <small>${b.rating} • +${b.reward}🪙</small>
                    </button>
                `).join('')}
            </div>

            <div class="cc-rival-banner" id="ccRivalBanner"></div>

            <div class="cc-board" id="ccBoard"></div>

            <div class="cc-status-bar" id="ccStatus">Loading Chess Engine...</div>

             <div class="cc-footer">
                <button type="button" class="cc-btn is-active-side" id="ccSideWhiteBtn" style="border-color:#fde047;color:#fde047;">♔ White</button>
                <button type="button" class="cc-btn" id="ccSideBlackBtn">♚ Black</button>
                <button type="button" class="cc-btn" id="ccNewGameBtn">↻ New Match</button>
                <button type="button" class="cc-btn is-danger" id="ccResignBtn">🏳️ Resign</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const botBar = modal.querySelector('#ccBotBar');
    const rivalBanner = modal.querySelector('#ccRivalBanner');
    const boardEl = modal.querySelector('#ccBoard');
    const statusEl = modal.querySelector('#ccStatus');

    function sqName(r, c) {
        return 'abcdefgh'[c] + String(8 - r);
    }

    function syncRivalBanner() {
        const bot = chessData.bots.at(selectedBotIdx);
        const noteHtml = bot.note
        ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(250,204,21,0.35);font-size:0.78rem;color:#fde047;font-style:normal;">${bot.note}</div>`
        : '';
        rivalBanner.innerHTML = `
            <div class="cc-rival-avatar">${bot.avatar}</div>
            <div class="cc-rival-info">
                <div class="cc-rival-name">${bot.name} <span class="cc-elo">(${bot.rating})</span> • Prize: <strong style="color:#fde047;">+${bot.reward} 🪙</strong></div>
                <div class="cc-rival-taunt">"${bot.taunt}"</div>
                ${noteHtml}
            </div>
        `;
    }

    function renderBoard() {
        if (!game) return;
        const b = game.board();
        const inCheck = game.in_check();
        const turnColor = game.turn();
        let html = '';

        for (let viewR = 0; viewR < 8; viewR++) {
            for (let viewC = 0; viewC < 8; viewC++) {
                const r = playerColor === 'w' ? viewR : (7 - viewR);
                const c = playerColor === 'w' ? viewC : (7 - viewC);
                const sq = sqName(r, c);
                const piece = b[r][c];
                const isDark = (r + c) % 2 === 1;
                const isSel = selectedSq === sq;
                const isTarget = legalTargets.includes(sq);
                const isKingCheck = inCheck && piece && piece.type === 'k' && piece.color === turnColor;
                const bg = isKingCheck ? '#ef4444' : isSel ? '#f6f669' : (isDark ? '#b58863' : '#f0d9b5');

                const glyph = piece ? UNICODE_PIECES[piece.color + piece.type.toUpperCase()] : '';
                const pieceCls = piece ? (piece.color === 'w' ? 'cc-w-piece' : 'cc-b-piece') : '';

                html += `
                    <button type="button" class="cc-sq ${isDark ? 'is-dark' : 'is-light'} ${isSel ? 'is-selected' : ''} ${isTarget ? 'is-legal' : ''} ${isKingCheck ? 'is-check' : ''}" data-sq="${sq}" style="background:${bg} !important; aspect-ratio:1/1; line-height:1; border:none; padding:0; display:flex; align-items:center; justify-content:center; font-size:clamp(22px,5vw,34px);">
                        <span class="${pieceCls}">${glyph}</span>
                        ${isTarget && !piece ? '<span class="cc-dot"></span>' : ''}
                    </button>
                `;
            }
        }
        boardEl.innerHTML = html;
        boardEl.querySelectorAll('.cc-sq').forEach(btn => {
            btn.addEventListener('click', () => handleSquareClick(btn.dataset.sq));
        });
    }
    function checkMatchEnd() {
        if (!game || !game.game_over()) return false;
        const bot = chessData.bots.at(selectedBotIdx);

        if (game.in_checkmate()) {
            const playerWon = game.turn() !== playerColor;
            if (playerWon) {
                const prevCoins = Number(localStorage.getItem('afcs_coins') || '0');
                localStorage.setItem('afcs_coins', String(prevCoins + bot.reward));
                statusEl.style.color = '#4ade80';
                statusEl.textContent = `🏆 CHECKMATE! You defeated ${bot.name}! (+${bot.reward} 🪙 AFCS Coins!)`;
                const rect = boardEl.getBoundingClientRect();
                spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#facc15', '#4ade80', '#ffffff'], 46);
                if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => setTimeout(() => playBeep(f, 0.16, 'triangle', 0.05), idx * 75));
            } else {
                statusEl.style.color = '#fca5a5';
                statusEl.textContent = `💀 CHECKMATE! ${bot.name} (${bot.rating}) wins!`;
                playBeep(175, 0.28, 'sawtooth', 0.055);
            }
        } else {
            statusEl.style.color = '#fde047';
            statusEl.textContent = '🤝 Draw! Match ended in a stalemate / repetition.';
            playBeep(440, 0.14, 'sine', 0.04);
        }
        return true;
    }
    function triggerBotTurn() {
        if (!game || game.game_over() || game.turn() === playerColor) return;
        const bot = chessData.bots.at(selectedBotIdx);
        botThinking = true;
        statusEl.style.color = '#bae6fd';
        statusEl.textContent = `${bot.avatar} ${bot.name} is thinking...`;

        setTimeout(async () => {
            if (!game || game.game_over()) {
                botThinking = false;
                return;
            }
            const moveObj = await chessData.chooseBotMove(game, bot, () => {
                const cynLine = 'Giggle. The [FISH] has crashed your CPU. How delightful.';
                statusEl.style.color = '#facc15';
                statusEl.textContent = `⬡ ${cynLine}`;

                const petBubble = document.querySelector('#cyn-pet-bubble, .cyn-speech-bubble, [data-cyn-bubble]');
                if (petBubble) {
                    petBubble.textContent = cynLine;
                    petBubble.style.opacity = '1';
                    petBubble.classList.add('is-visible', 'active');
                }
                if (typeof window.cynSpeak === 'function') {
                    window.cynSpeak(cynLine);
                }
                if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(140);
                playBeep(880, 0.12, 'sawtooth', 0.05);
            });

            if (moveObj && moveObj.offlineError) {
                botThinking = false;
                statusEl.style.color = '#f87171';
                statusEl.textContent = '❌ Stockfish v19 requires an active internet connection! Match voided.';
                game.load('8/8/8/8/8/8/8/8 w - - 0 1');
                renderBoard();
                return;
            }

            if (moveObj) {
                game.move(moveObj);
                playBeep(moveObj.captured ? 320 : 480, 0.06, 'triangle', 0.04);
            }
            botThinking = false;
            renderBoard();
            if (!checkMatchEnd()) {
                const sideLabel = playerColor === 'w' ? 'White' : 'Black';
                statusEl.style.color = game.in_check() ? '#fca5a5' : '#e2e8f0';
                statusEl.textContent = game.in_check() ? '⚠️ CHECK! Defend your King!' : `Your turn (${sideLabel})`;
            }
        }, bot.id === 'stockfish' ? 120 : 180);
    }
    function handleSquareClick(sq) {
        if (!game || botThinking || game.game_over() || game.turn() !== playerColor) return;

        if (selectedSq && legalTargets.includes(sq)) {
            const moveResult = game.move({ from: selectedSq, to: sq, promotion: 'q' });
            selectedSq = null;
            legalTargets = [];
            renderBoard();
            if (moveResult) {
                playBeep(moveResult.captured ? 360 : 540, 0.06, 'triangle', 0.04);
                if (!checkMatchEnd()) {
                    triggerBotTurn();
                }
            }
            return;
        }

        const piece = game.get(sq);
        if (piece && piece.color === playerColor) {
            selectedSq = sq;
            const moves = game.moves({ square: sq, verbose: true });
            legalTargets = moves.map(m => m.to);
            playBeep(620, 0.04, 'sine', 0.03);
        } else {
            selectedSq = null;
            legalTargets = [];
        }
        renderBoard();
    }
    function syncSideButtons() {
        const wBtn = modal.querySelector('#ccSideWhiteBtn');
        const bBtn = modal.querySelector('#ccSideBlackBtn');
        if (wBtn) {
            wBtn.style.borderColor = playerColor === 'w' ? '#fde047' : '';
            wBtn.style.color = playerColor === 'w' ? '#fde047' : '';
        }
        if (bBtn) {
            bBtn.style.borderColor = playerColor === 'b' ? '#fde047' : '';
            bBtn.style.color = playerColor === 'b' ? '#fde047' : '';
        }
    }
    function startNewMatch() {
        ensureChessEngine(() => {
            game = new window.Chess();
            selectedSq = null;
            legalTargets = [];
            botThinking = false;
            syncSideButtons();
            syncRivalBanner();
            renderBoard();
            if (playerColor === 'b') {
                triggerBotTurn();
            } else {
                statusEl.style.color = '#e2e8f0';
                statusEl.textContent = 'Your turn (White) — Click a piece to move!';
            }
        });
    }
    botBar.querySelectorAll('.cc-bot-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            selectedBotIdx = Number(chip.dataset.idx);
            botBar.querySelectorAll('.cc-bot-chip').forEach(c => c.classList.remove('is-selected'));
            chip.classList.add('is-selected');
            startNewMatch();
            playBeep(659.25, 0.07, 'triangle', 0.04);
        });
    });

    modal.querySelector('#ccNewGameBtn').addEventListener('click', () => {
        startNewMatch();
        playBeep(587.33, 0.07, 'triangle', 0.04);
    });

    modal.querySelector('#ccSideWhiteBtn').addEventListener('click', () => {
        if (playerColor === 'w') return;
        playerColor = 'w';
        startNewMatch();
        playBeep(659.25, 0.07, 'triangle', 0.04);
    });

    modal.querySelector('#ccSideBlackBtn').addEventListener('click', () => {
        if (playerColor === 'b') return;
        playerColor = 'b';
        startNewMatch();
        playBeep(523.25, 0.07, 'triangle', 0.04);
    });

    modal.querySelector('#ccResignBtn').addEventListener('click', () => {
        if (!game || game.game_over()) return;
        const bot = chessData.bots.at(selectedBotIdx);
        statusEl.style.color = '#fca5a5';
        statusEl.textContent = `🏳️ You resigned. ${bot.name} wins!`;
        game.load('8/8/8/8/8/8/8/8 w - - 0 1');
        playBeep(180, 0.2, 'sawtooth', 0.045);
    });

    function openChessComModal() {
        if (typeof window.arcadeUnlockGame === 'function') window.arcadeUnlockGame('chess');
        modal.classList.add('active');
        startNewMatch();
    }

    modal.querySelector('#ccCloseBtn').addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });

    window.openChessComBots = openChessComModal;

    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'chess' || val === 'chess.com' || val === 'stockfish' || val === '2823') {
                DOM.searchInput.value = '';
                filterCards();
                openChessComModal();
                return true;
            }
            return false;
        });
    }
}
function ensureChessEngine(cb) {
    if (typeof window.Chess !== 'undefined') {
        cb();
        return;
    }
    const existing = document.getElementById('afcsChessJsLib');
    if (existing) {
        existing.addEventListener('load', cb, { once: true });
        return;
    }
    const s = document.createElement('script');
    s.id = 'afcsChessJsLib';
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js';
    s.onload = () => cb();
    s.onerror = () => {
        statusEl.style.color = '#fca5a5';
        statusEl.textContent = '❌ Failed to load chess.js. Check internet connection.';
    };
    document.head.appendChild(s);
}
