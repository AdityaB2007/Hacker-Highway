window.LANES = [
    {
        name: "Lane 1 - Very Easy",
        sub: "Basic logic gates and simple outputs",
        qs: [
            { t: "circuit", gate: "AND", initial: [0, 0], target: 1, q: "Set inputs A and B so the AND gate outputs 1.", why: "An AND gate outputs 1 only when A = 1 and B = 1." },
            { t: "mc", q: "An AND gate receives two inputs: A = 1 and B = 0. What is the output?", o: ["1", "0", "2"], a: 1, why: "An AND gate outputs 1 only when both inputs are 1, so 1 · 0 = 0." },
            { t: "mc", q: "A NOT gate receives an input of 1. What is its output?", o: ["0", "1", "2"], a: 0, why: "A NOT gate inverts its input, so NOT 1 = 0." },
            { t: "mc", q: "A half-adder receives A = 0 and B = 1. What are its Sum and Carry-out outputs?", o: ["Sum = 0, Carry-out = 1", "Sum = 1, Carry-out = 1", "Sum = 1, Carry-out = 0"], a: 2, why: "Sum = A ⊕ B = 1, and Carry-out = A · B = 0." }
        ]
    },
    {
        name: "Lane 2 - Easy",
        sub: "Binary numbers and 2-input truth tables",
        qs: [
            { t: "mc", q: "A 6-bit XOR gate receives A = 101001 and B = 100101. What is the output?", o: ["101001", "001100", "110010", "001110"], a: 1, why: "Applying XOR bit by bit gives 101001 ⊕ 100101 = 001100." },
            { t: "mc", q: "Which logic gate is represented by the following truth table?", table: { h: ["A", "B", "Output"], r: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]] }, o: ["AND", "XOR", "OR", "XNOR"], a: 2, why: "An OR gate outputs 1 whenever at least one input is 1 (only 0, 0 produces 0)." },
            { t: "circuit", gate: "OR", initial: [0, 0], target: 1, q: "Set inputs A and B so the OR gate outputs 1.", why: "An OR gate outputs 1 when at least one input is 1." },
            { t: "mc", q: "A half-adder receives inputs A = 1 and B = 1. What are its Sum and Carry-out outputs?", o: ["Sum = 0, Carry-out = 1", "Sum = 1, Carry-out = 0", "Sum = 1, Carry-out = 1", "Sum = 0, Carry-out = 0"], a: 0, why: "In binary, 1 + 1 = 10, so Sum = 0 and Carry-out = 1." }
        ]
    },
    {
        name: "Lane 3 - Medium",
        sub: "Multi-gate circuits and adders",
        qs: [
            { t: "fill", q: "Complete the truth table below for an XNOR gate. Click each blank to set it to 0 or 1.", table: { h: ["A", "B", "Output"], r: [[0, 0, "?"], [0, "?", 0], [1, 0, "?"], ["?", 1, 1]] }, ans: [1, 1, 0, 1], why: "An XNOR gate outputs 1 when both inputs match." },
            { t: "mc", q: "A full-adder receives inputs A = 1, B = 0, and Carry-in = 1. What are its Sum and Carry-out outputs?", o: ["Sum = 0, Carry-out = 1", "Sum = 1, Carry-out = 0", "Sum = 1, Carry-out = 1"], a: 0, why: "In binary, 1 + 0 + 1 = 10, so Sum = 0 and Carry-out = 1." },
            { t: "mc", q: "Evaluate the Boolean expression (A · B) + C when A = 1, B = 0, and C = 1.", o: ["0", "2", "1"], a: 2, why: "(1 · 0) + 1 = 0 + 1 = 1." },
            { t: "circuit", gate: "XNOR", initial: [0, 1], target: 1, q: "Set inputs A and B so the XNOR gate outputs 1.", why: "An XNOR gate outputs 1 when both inputs are equal." }
        ]
    },
    {
        name: "Lane 4 - Hard",
        sub: "Full adders and Boolean expressions",
        qs: [
            { t: "mc", q: "According to De Morgan's Law, which Boolean expression is equivalent to (A + B)'?", o: ["A' + B'", "A' · B'", "A · B'", "A' · B"], a: 1, why: "By De Morgan's Law, (A + B)' = A' · B'." },
            { t: "mc", q: "A full-adder receives A = 1, B = 1, and Carry-in = 1. What are its Sum and Carry-out outputs?", o: ["Sum = 0, Carry-out = 1", "Sum = 1, Carry-out = 0", "Sum = 1, Carry-out = 1", "Sum = 1, Carry-out = 2"], a: 2, why: "In binary, 1 + 1 + 1 = 11, so Sum = 1 and Carry-out = 1." },
            { t: "mc", q: "Evaluate the Boolean expression (A + B') · (B + C) when A = 0, B = 1, and C = 1.", o: ["0", "1", "2"], a: 0, why: "(0 + 0) · (1 + 1) = 0 · 1 = 0." },
            { t: "circuit", gate: "NAND", initial: [1, 1], target: 1, q: "Set inputs A and B so the NAND gate outputs 1.", why: "A NAND gate outputs 0 only when both inputs are 1." }
        ]
    },
    {
        name: "Lane 5 - Very Hard",
        sub: "Multi-step circuit analysis and combined adders",
        qs: [
            { t: "mc", q: "Two 2-bit binary numbers, 11 and 11, are added using a half-adder and a full-adder. What is the final 3-bit result?", o: ["101", "110", "100"], a: 1, why: "In decimal, 3 + 3 = 6, which is 110 in binary." },
            { t: "mc", q: "Evaluate the Boolean expression (A + B)' + (A · C) when A = 0, B = 0, and C = 1.", o: ["0", "1", "2"], a: 1, why: "(0 + 0)' + (0 · 1) = 1 + 0 = 1." },
            { t: "circuit", gate: "NOR", initial: [1, 1], target: 1, q: "Set inputs A and B so the NOR gate outputs 1.", why: "A NOR gate outputs 1 only when both inputs are 0." },
            { t: "mc", q: "A full-adder has inputs A, B, and Carry-in (Cin). Which Boolean expression represents its Carry-out (Cout)?", o: ["A ⊕ B ⊕ Cin", "A · B · Cin", "(A · B) + (Cin · (A ⊕ B))"], a: 2, why: "A full-adder produces a carry-out when Cout = (A · B) + (Cin · (A ⊕ B))." }
        ]
    }
];

window.REDEMPTION = {
    t: "mc",
    q: "REDEMPTION: Let A = 1000000 and B = 0000011 in binary. What is the sum of A and B in base 10?",
    o: ["6006", "69", "67", "3501"],
    a: 2,
    why: "In base 10, 1000000 = 64 and 0000011 = 3, so 64 + 3 = 67."
};
