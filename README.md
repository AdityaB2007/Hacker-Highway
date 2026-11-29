# Hacker Highway

HTML5 digital logic racing game developed for **CSC 3501 (Computer Organization and Design)** at Louisiana State University (LSU).

## Educational Purpose

Hacker Highway turns foundational digital logic design into a five-lane arcade drive from Baton Rouge traffic to LSU. Players progress down escalating lanes by toggling live logic-gate circuit inputs, filling truth-table outputs, simplifying Boolean algebra expressions (including De Morgan's Law), and computing Sum and Carry-out bits for half-adders and full-adders, receiving immediate symbolic and conceptual feedback on every attempt.

## Learning Objective

After completing the game, the player should be able to determine outputs for basic and inverted logic gates (AND, OR, NOT, XOR, XNOR, NAND, NOR), complete and interpret 2-input truth tables, apply Boolean algebra and De Morgan's Law, and compute Sum and Carry-out bits for binary half-adders and full-adders.

## How to Play

1. Click **Start Game** to launch Lane 1 (Very Easy) with 3 lives.
2. Each lane draws 2 questions from its 4-question pool and guarantees at least one interactive circuit or truth-table challenge per lane:
   - **Interactive Logic Circuits:** Toggle inputs `A` and `B` to watch active wires energize, then click **Confirm** to check your Boolean expression and output signal against the target.
   - **Truth Tables:** Click each `?` cell to set `0` or `1`, then click **Submit**.
   - **Multiple Choice:** Click an answer card or press `A`–`D` / `1`–`4` on your keyboard.
3. Answering correctly accelerates your LSU car past rival traffic (`BAMA`, `UF`, `A&M`); wrong answers cost one life and load a fresh question in the same lane.
4. Clear all 5 lanes to reach LSU and unlock your Victory summary. If you lose all 3 lives, you get one **Redemption** challenge per run to earn a life back and keep driving.
5. Use the **Sound** button in the header to mute or unmute music and sound effects (and click the cars or Victory Tiger badge for bonus SFX).

## Topics Covered

- **Lane 1 (Very Easy):** AND/NOT gates, interactive AND circuit, and half-adder Sum/Carry basics
- **Lane 2 (Easy):** Multi-bit XOR, OR truth tables, interactive OR circuit, and half-adder carry behavior
- **Lane 3 (Medium):** Interactive XNOR truth-table completion, full-adder Sum/Carry, Boolean evaluation, and interactive XNOR circuit
- **Lane 4 (Hard):** De Morgan's Law, full-adder saturation (`1 + 1 + 1`), negated Boolean products, and interactive NAND circuit
- **Lane 5 (Very Hard):** Cascaded half/full 2-bit binary addition, combined inverted expressions, interactive NOR circuit, and full-adder Carry-out formula
- **Redemption:** 7-bit binary-to-decimal addition

## Development & Architecture

Built cleanly with pure HTML5, CSS3, vanilla JavaScript, inline SVGs, and HTML5 Web Audio—zero external frameworks, build steps, or third-party runtime packages are required, and all asset paths are relative for direct GitHub Pages deployment inside `/games/hacker-highway/`.

```text
Hacker-Highway/
├── index.html          # Entry point, rules, learning objective, semantic layout
├── style.css           # LSU arcade visual theme, animated lanes, responsive layout
├── thumbnail.png       # 800x450 gallery thumbnail
├── README.md           # Project overview, learning objectives, architecture
├── js/
│   ├── audio.js        # AudioManager: fade clamping, mute state, music & SFX registry
│   ├── cars.js         # Inline SVG LSU Formula car, rival cars, and LSU Tiger emblem
│   ├── questions.js    # 5-lane digital logic question bank (20 questions + Redemption)
│   └── game.js         # Game state machine, interactive SVG circuit renderer, HUD & input
└── assets/audio/
    ├── music/          # Menu, 5 distinct lane tracks, victory, defeat (.mp3)
    └── sfx/            # Engine start, clicks, honk, boing, crash, transition, roar, etc. (.mp3)
```

## Running Locally

Open `index.html` directly in any modern browser, or serve the repository over HTTP:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Team

- Aditya Baisakh
- Logan Allsup
- John Ramirez
- Ryan Negrin
- Bryce Sloan
