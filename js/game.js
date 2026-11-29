
const LANES = window.LANES || [];
const REDEMPTION = window.REDEMPTION || {};
const MAX_LIVES = 3;
const QUESTIONS_PER_LANE = 2;
let S;
const START_HTML = document.getElementById("screen") ?
    document.getElementById("screen").innerHTML : "";
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

let onStartScreen = true;
let honkTimer = null;

function playSfx(name, options) {
    if (!window.AudioManager) return null;
    try {
        return window.AudioManager.playSFX(name, options);
    } catch (e) {
        return null;
    }
}

function clearHonkTimer() {
    if (honkTimer !== null) {
        clearTimeout(honkTimer);
        honkTimer = null;
    }
}

function syncMuteButton() {
    if (!window.AudioManager) return;
    const muted = window.AudioManager.isMuted();
    const btn = document.getElementById("mute-btn");
    if (btn) {
        btn.textContent = muted ? "Sound: OFF" : "Sound: ON";
        btn.classList.toggle("muted", muted);
    }
}

function unlockMenuAudio(e) {
    if (!onStartScreen) {
        detachMenuUnlock();
        return;
    }
    if (e && e.target && typeof e.target.closest === "function") {
        if (e.target.closest("#start-btn") || e.target.closest("#mute-btn")) return;
    }
    detachMenuUnlock();
    if (window.AudioManager && !window.AudioManager.isMuted() && !window.AudioManager.getCurrentTrack()) {
        window.AudioManager.playMusic("menu");
    }
}

function attachMenuUnlock() {
    document.addEventListener("pointerdown", unlockMenuAudio, { capture: true });
    document.addEventListener("keydown", unlockMenuAudio, { capture: true });
}

function detachMenuUnlock() {
    document.removeEventListener("pointerdown", unlockMenuAudio, { capture: true });
    document.removeEventListener("keydown", unlockMenuAudio, { capture: true });
}

function honkHorn() {
    playSfx("honk");
}

function roarTiger() {
    playSfx("tigerRoar");
}

function startRace() {
    onStartScreen = false;
    detachMenuUnlock();
    clearHonkTimer();
    playSfx("engineStart");
    showQuestion(false);
}

function nextQuestion() {
    playSfx("buttonClick");
    showQuestion(false);
}

function startRedemption() {
    playSfx("buttonClick");
    showQuestion(true);
}

function goGameOver() {
    playSfx("buttonClick");
    showGameOver();
}

function newGame() {
    const count = LANES[0] ? LANES[0].qs.length : 1;
    const firstQ = Math.floor(Math.random() * count);
    S = {
        lane: 0,
        qi: firstQ,
        laneCleared: 0,
        lives: MAX_LIVES,
        usedRedemption: false,
        mistakes: 0,
        correct: 0,
        locked: false,
        solvedInLane: [],
        attemptedInLane: [firstQ]
    };
}

function pickNextInLane(excludeCurrent) {
    const count = LANES[S.lane].qs.length;
    const all = Array.from({ length: count }, (_, i) => i);
    let pool = all.filter(i => !S.attemptedInLane.includes(i) && !S.solvedInLane.includes(i));
    if (!pool.length) {
        S.attemptedInLane = excludeCurrent ? [...S.solvedInLane, S.qi] : [...S.solvedInLane];
        pool = all.filter(i => !S.solvedInLane.includes(i) && (!excludeCurrent || i !== S.qi));
    }
    const next = pool[Math.floor(Math.random() * pool.length)];
    S.attemptedInLane.push(next);
    return next;
}

function gateOutput(g, a, b) {
    if (g === "AND") return a & b;
    if (g === "OR") return a | b;
    if (g === "XNOR") return Number(a === b);
    if (g === "NAND") return Number(!(a & b));
    if (g === "NOR") return Number(!(a | b));
    return 0;
}

function drawCircuit() {
    const q = S.cur, [a, b] = S.inputs, color = "#9dc6ff";
    const isAnd = q.gate === "AND" || q.gate === "NAND";
    const gate = isAnd ? '<path d="M112 35 H147 A45 45 0 0 1 147 125 H112 Z"/>' : '<path d="M112 35 Q143 35 188 80 Q143 125 112 125 Q137 80 112 35 Z"/>';
    const bubble = ["NAND", "NOR", "XNOR"].includes(q.gate) ? '<circle cx="198" cy="80" r="6" fill="#0c142b" stroke="#9dc6ff" stroke-width="3"/>' : '';
    const el = document.getElementById("circuit");
    if (!el) return;
    el.innerHTML = `<div class="note">Click the switches to set inputs A and B. Target output: <b>${q.target}</b>.</div>
    <div class="switches"><button class="switch ${a ? 'on' : ''}" onclick="toggleInput(0)">A = ${a}</button><button class="switch ${b ? 'on' : ''}" onclick="toggleInput(1)">B = ${b}</button></div>
    <svg viewBox="0 0 360 160" role="img" aria-label="${q.gate} logic gate">
    <path d="M48 56 H112 M48 104 H112" fill="none" stroke="#9dc6ff" stroke-width="4"/>
    <g fill="#28466f" stroke="#9dc6ff" stroke-width="3">${gate}</g>${bubble}
    <path d="M${bubble ? 204 : 193} 80 H305" stroke="${color}" stroke-width="5"/>
    <text x="15" y="61" fill="white" font-size="20">${a}</text><text x="15" y="109" fill="white" font-size="20">${b}</text>
    <text x="149" y="86" fill="white" font-size="15" text-anchor="middle">${q.gate}</text>
    <circle cx="315" cy="80" r="20" fill="${color}"/><text x="315" y="87" fill="#071321" font-size="22" font-weight="bold" text-anchor="middle">?</text>
    </svg><div class="output">Press Confirm to check your circuit.</div>`;
}

function toggleInput(i) {
    if (S.locked) return;
    playSfx("buttonClick");
    S.inputs[i] = 1 - S.inputs[i];
    drawCircuit();
    const fb = document.getElementById("fb");
    if (fb) fb.innerHTML = "";
}

function submitCircuit() {
    if (S.locked) return;
    const q = S.cur;
    S.locked = true;
    const sub = document.getElementById("sub");
    if (sub) sub.disabled = true;
    const ok = gateOutput(q.gate, ...S.inputs) === q.target;
    resolve(ok);
}

function cycle(btn) {
    if (S.locked) return;
    playSfx("buttonClick");
    btn.textContent = btn.textContent === "1" ? "0" : "1";
    btn.classList.add("set");
    const sub = document.getElementById("sub");
    if (sub) sub.disabled = ![...document.querySelectorAll(".tog")].every(b => b.textContent !== "?");
}

function submitFill() {
    if (S.locked) return;
    S.locked = true;
    const q = S.cur, togs = [...document.querySelectorAll(".tog")];
    let ok = true;
    togs.forEach((b, i) => {
        const good = Number(b.textContent) === q.ans[i];
        b.classList.add(good ? "right" : "wrong");
        if (!good) ok = false;
    });
    const sub = document.getElementById("sub");
    if (sub) sub.disabled = true;
    resolve(ok);
}

function pick(i) {
    if (S.locked) return;
    S.locked = true;
    const q = S.cur, btns = document.querySelectorAll(".opt");
    const ok = q.order[i].ok;
    btns.forEach((b, j) => {
        b.disabled = true;
        if (q.order[j].ok) b.classList.add("right");
    });
    if (!ok) btns[i].classList.add("wrong");
    resolve(ok);
}

function hud(redeem) {
    const lane = LANES[S.lane];
    const tiers = ["Very Easy", "Easy", "Medium", "Hard", "Very Hard"];
    const steps = LANES.map((item, i) => {
        const cls = i < S.lane ? "done" : i === S.lane ? "active" : "";
        return `<div class="lane-step ${cls}"><span>L${i + 1}</span><small>${tiers[i]}</small></div>`;
    }).join("");
    const carLeft = S.laneCleared === 0 ? 10 : 46;
    const obstacles = [34, 57, 77]
        .map((x, j) => ({ x, j }))
        .filter(o => o.x > carLeft + 10)
        .map(o => `<div class="traffic" style="left:${o.x}%" title="${RIVALS[o.j].name} - Click to honk" onclick="honkHorn()">${rivalCar(RIVALS[o.j])}</div>`)
        .join("");
    const road = `<div class="road active focused lane-${S.lane + 1}"><span class="road-label">Lane ${S.lane + 1} - ${tiers[S.lane]}</span>${obstacles}<div class="car" style="left:${carLeft}%" title="LSU Car - Click to honk" onclick="honkHorn()">${LSU_CAR}</div><span class="flag" aria-label="Finish"></span></div>`;
    return `<div class="panel"><div class="hud"><div>${lane.name}</div><div>Lane ${S.lane + 1}/${LANES.length} · Q ${Math.min(S.laneCleared + 1, QUESTIONS_PER_LANE)}/${QUESTIONS_PER_LANE}</div><div class="traffic-status"><span>Lives: ${S.lives}/3</span><div class="traffic-signal"><span class="bulb red ${S.lives === 1 ? 'on' : ''}"></span><span class="bulb yellow ${S.lives === 2 ? 'on' : ''}"></span><span class="bulb green ${S.lives === 3 ? 'on' : ''}"></span></div></div></div><div class="lane-strip">${steps}</div><div class="highway">${road}</div></div>`;
}

function showQuestion(redeem = false) {
    if (!S) newGame();
    onStartScreen = false;
    detachMenuUnlock();
    clearHonkTimer();
    S.locked = false;
    const lane = LANES[S.lane];
    const q = redeem ? REDEMPTION : lane.qs[S.qi];
    S.cur = q; S.redeem = redeem;
    let body = `<div class="diff">${redeem ? "REDEMPTION" : lane.sub}</div><div class="q">${q.q}</div>`;
    if (q.table) {
        body += `<table class="tt"><tr>${q.table.h.map(h => `<th>${h}</th>`).join("")}</tr>` +
            q.table.r.map((row, ri) => `<tr>${row.map((c, ci) => c === "?" ? `<td><button class="tog" data-r="${ri}" data-c="${ci}" onclick="cycle(this)">?</button></td>` : `<td>${c}</td>`).join("")}</tr>`).join("") + `</table>`;
    }
    if (q.t === "circuit") {
        S.inputs = q.initial.slice();
        body += `<div class="circuit" id="circuit"></div><div class="center"><button class="btn" id="sub" onclick="submitCircuit()">Confirm</button></div>`;
    } else if (q.t === "mc") {
        q.order = shuffle(q.o.map((txt, i) => ({ txt, ok: i === q.a })));
        body += q.order.map((o, i) => `<button class="opt" onclick="pick(${i})"><b>${"ABCD"[i]}.</b> ${o.txt}</button>`).join("");
    } else {
        body += `<div class="center"><button class="btn" id="sub" onclick="submitFill()" disabled>Submit</button></div>`;
    }
    const screen = document.getElementById("screen");
    if (screen) screen.innerHTML = `<div id="hud-wrap">${hud(redeem)}</div><div class="panel ${redeem ? 'redeem' : ''}">${body}<div id="fb" aria-live="polite"></div></div>`;
    if (q.t === "circuit") drawCircuit();
    if (window.AudioManager) {
        if (redeem) {
            window.AudioManager.stopMusic(150);
            window.AudioManager.stopAllSFX();
        } else {
            window.AudioManager.playMusic("lane" + (S.lane + 1));
        }
    }
    if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
}

function resolve(ok) {
    const q = S.cur, fb = document.getElementById("fb");
    if (ok) {
        S.correct++;
        if (S.redeem) {
            playSfx("redemption");
            if (fb) fb.innerHTML = `<div class="fb good"><b>Redemption passed!</b> ${q.why}</div><div class="center" style="margin-top:12px"><button class="btn" onclick="advance()">Return to Lane</button></div>`;
            return;
        }
        playSfx("correct");
        S.laneCleared++;
        S.solvedInLane.push(S.qi);
        const doneLane = S.laneCleared >= QUESTIONS_PER_LANE;
        const car = document.querySelector(".road.active .car");
        if (car) car.style.left = doneLane ? "82%" : "46%";
        const nextLabel = !doneLane ? "Next Question" : S.lane + 1 >= LANES.length ? "Finish Race" : "Next Lane";
        if (fb) fb.innerHTML = `<div class="fb good"><b>Correct!</b> ${q.why}</div><div class="center" style="margin-top:12px"><button class="btn" onclick="advance()">${nextLabel}</button></div>`;
        return;
    }
    S.mistakes++;
    if (S.redeem) {
        playSfx("lifeLost");
        if (fb) fb.innerHTML = `<div class="fb bad"><b>Redemption failed.</b> ${q.why}</div><div class="center" style="margin-top:12px"><button class="btn" onclick="goGameOver()">Continue</button></div>`;
        return;
    }
    playSfx(q.t === "circuit" ? "collision" : q.t === "fill" ? "boing" : "incorrect");
    S.lives--;
    const hw = document.getElementById("hud-wrap");
    if (hw) hw.innerHTML = hud(false);
    const car = document.querySelector(".road.active .car");
    if (car) car.classList.add("hit");
    S.qi = pickNextInLane(true);
    if (S.lives <= 0) {
        if (S.usedRedemption) {
            honkTimer = setTimeout(() => playSfx("lifeLost"), 260);
        }
        if (fb) fb.innerHTML = `<div class="fb bad"><b>Out of lives!</b> ${q.why}</div><div class="center" style="margin-top:12px"><button class="btn" onclick="afterZero()">Continue</button></div>`;
    } else {
        if (S.lives === 1) {
            honkTimer = setTimeout(() => playSfx("honk"), 320);
        }
        if (fb) fb.innerHTML = `<div class="fb bad"><b>Incorrect (-1 life).</b> ${q.why}</div><div class="center" style="margin-top:12px"><button class="btn" onclick="nextQuestion()">Next Question</button></div>`;
    }
}

function advance() {
    clearHonkTimer();
    if (S.redeem) {
        if (window.AudioManager) window.AudioManager.stopAllSFX();
        playSfx("buttonClick");
        S.lives = 1;
        S.redeem = false;
        showQuestion();
        return;
    }
    if (S.laneCleared < QUESTIONS_PER_LANE) {
        playSfx("buttonClick");
        S.qi = pickNextInLane(true);
        showQuestion();
        return;
    }
    const clearedLane = S.lane + 1;
    S.lane++;
    if (S.lane >= LANES.length) {
        playSfx("buttonClick");
        showWin();
        return;
    }
    S.laneCleared = 0;
    S.solvedInLane = [];
    const nextQ = Math.floor(Math.random() * LANES[S.lane].qs.length);
    S.qi = nextQ;
    S.attemptedInLane = [nextQ];
    playSfx("transition");
    const screen = document.getElementById("screen");
    if (screen) screen.innerHTML = hud() + `<div class="panel center"><h2>Lane ${clearedLane} Cleared!</h2><p>Next up: <b>${LANES[S.lane].name}</b></p><button class="btn" onclick="nextQuestion()">Continue</button></div>`;
}

function afterZero() {
    clearHonkTimer();
    playSfx("buttonClick");
    if (S.usedRedemption) { showGameOver(); return; }
    S.usedRedemption = true;
    if (window.AudioManager) window.AudioManager.stopMusic(200);
    playSfx("lifeLost");
    const screen = document.getElementById("screen");
    if (screen) screen.innerHTML = hud(true) + `<div class="panel redeem center"><h2>No Lives Remaining</h2><p>Answer the redemption question correctly to earn one life back.</p><button class="btn" onclick="startRedemption()">Take Redemption Question</button></div>`;
}

function showWin() {
    onStartScreen = false;
    detachMenuUnlock();
    clearHonkTimer();
    S.lane = LANES.length - 1;
    const screen = document.getElementById("screen");
    if (!screen) return;
    screen.innerHTML = `<div class="panel center"><div class="win-badge" id="win-graphic" title="Click to roar" onclick="roarTiger()">${LSU_TIGER}</div><h2>You Made It!</h2><p class="win-msg">Congratulations, you survived Baton Rouge traffic and made it to LSU!</p><p class="stats-line">Correct: ${S.correct} | Incorrect: ${S.mistakes}${S.usedRedemption ? " | Redemption Used" : ""}</p><button class="btn" onclick="showStart()">Play Again</button></div>`;
    if (window.AudioManager) {
        window.AudioManager.stopAllSFX();
        window.AudioManager.playMusic("victory", { loop: false });
    }
    playSfx("tigerRoar", { volume: 0.9 });
}

function showGameOver() {
    onStartScreen = false;
    detachMenuUnlock();
    clearHonkTimer();
    const screen = document.getElementById("screen");
    if (!screen) return;
    screen.innerHTML = `<div class="panel center"><h2>Game Over</h2><p>You ran out of lives on <b>${LANES[Math.min(S.lane, LANES.length - 1)].name}</b>.</p><p class="stats-line">Correct: ${S.correct} | Incorrect: ${S.mistakes}</p><button class="btn" onclick="showStart()">Play Again</button></div>`;
    if (window.AudioManager) {
        window.AudioManager.stopAllSFX();
        window.AudioManager.playMusic("defeat", { loop: false });
    }
}

function showStart() {
    clearHonkTimer();
    if (window.AudioManager) window.AudioManager.stopAllSFX();
    playSfx("buttonClick");
    newGame();
    onStartScreen = true;
    const screen = document.getElementById("screen");
    if (screen && START_HTML) {
        screen.innerHTML = START_HTML;
    } else {
        showQuestion();
    }
    if (window.AudioManager) window.AudioManager.playMusic("menu");
}

function toggleSound() {
    if (!window.AudioManager) return;
    const muted = window.AudioManager.toggleMute();
    syncMuteButton();
    if (!muted) {
        playSfx("buttonClick");
        if (onStartScreen && !window.AudioManager.getCurrentTrack()) {
            window.AudioManager.playMusic("menu");
        }
    }
}

window.toggleSound = toggleSound;
window.showQuestion = showQuestion;
window.startGame = showStart;
window.startRace = startRace;
window.nextQuestion = nextQuestion;
window.startRedemption = startRedemption;
window.goGameOver = goGameOver;
window.honkHorn = honkHorn;
window.roarTiger = roarTiger;
newGame();
syncMuteButton();
attachMenuUnlock();
