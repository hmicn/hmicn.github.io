const ALL_SHAPES = ['tree', 'bauble', 'gift', 'star', 'snowman', 'moon', 'sock', 'candy', 'holly', 'bell'];
const COLORS = ['red', 'green', 'gold', 'silver', 'blue'];

const COLOR_MAP = {
    'red': '#e74c3c',
    'green': '#2ecc71',
    'gold': '#f1c40f',
    'silver': '#bdc3c7',
    'blue': '#3498db'
};

// SVG templates
const SVG_TEMPLATES = {
    'tree': (color) => `<svg viewBox="0 0 100 100" fill="${color}"><path d="M50 10 L10 90 L90 90 Z" /></svg>`, // Placeholder - replaced below with better paths
    'bauble': (color) => `<svg viewBox="0 0 100 100" fill="${color}"><circle cx="50" cy="55" r="40"/><rect x="40" y="5" width="20" height="15" fill="#555"/></svg>`,
    'gift': (color) => `<svg viewBox="0 0 100 100" fill="${color}"><rect x="15" y="30" width="70" height="60" rx="5"/><rect x="40" y="30" width="20" height="60" fill="white" fill-opacity="0.5"/><rect x="10" y="45" width="80" height="20" fill="white" fill-opacity="0.5"/></svg>`,
    'star': (color) => `<svg viewBox="0 0 100 100" fill="${color}"><polygon points="50,5 61,35 95,35 68,55 79,85 50,65 21,85 32,55 5,35 39,35"/></svg>`,
    'snowman': (color) => `<svg viewBox="0 0 100 100" fill="${color}"><circle cx="50" cy="30" r="20"/><circle cx="50" cy="70" r="30"/></svg>`
};

// Refined SVGs
const SVGS = {
    'tree': (color) => `<svg viewBox="0 0 24 24" fill="${color}" stroke="currentColor" stroke-width="0"><path d="M12 2L2 22h20L12 2zm0 3.5l6.5 13h-13L12 5.5z" fill="${color}" stroke="none"/><path d="M5 22h14l-7-15-7 15z" fill="${color}"/></svg>`.replace('viewBox="0 0 24 24"', 'viewBox="0 0 24 24" style="overflow:visible"'), // Simple Triangle Tree

    // Using simple shapes for clarity as requested "geometric forms" but with theme
    'tree': (color) => `<svg viewBox="0 0 100 100"><path d="M50 10 L90 90 L10 90 Z" fill="${color}" stroke="#333" stroke-width="3"/></svg>`,
    'bauble': (color) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="35" fill="${color}" stroke="#333" stroke-width="3"/><rect x="42" y="10" width="16" height="12" fill="#888"/></svg>`,
    'gift': (color) => `<svg viewBox="0 0 100 100"><rect x="20" y="25" width="60" height="60" fill="${color}" stroke="#333" stroke-width="3"/><rect x="45" y="25" width="10" height="60" fill="rgba(255,255,255,0.5)"/><rect x="20" y="50" width="60" height="10" fill="rgba(255,255,255,0.5)"/></svg>`,
    'star': (color) => `<svg viewBox="0 0 100 100"><polygon points="50,10 63,40 95,40 69,60 79,90 50,70 21,90 31,60 5,40 37,40" fill="${color}" stroke="#333" stroke-width="3"/></svg>`,
    'snowman': (color) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="35" r="20" fill="${color}" stroke="#333" stroke-width="3"/><circle cx="50" cy="75" r="25" fill="${color}" stroke="#333" stroke-width="3"/></svg>`,
    'moon': (color) => `<svg viewBox="0 0 100 100"><path d="M70 10 A 40 40 0 1 0 70 90 A 30 30 0 1 1 70 10 Z" fill="${color}" stroke="#333" stroke-width="3"/></svg>`,
    'sock': (color) => `<svg viewBox="0 0 100 100"><path d="M30 10 L70 10 L70 60 C70 80 50 90 30 80 C10 70 20 40 30 60 L30 10 Z" fill="${color}" stroke="#333" stroke-width="3"/></svg>`, // Rough sock shape
    'candy': (color) => `<svg viewBox="0 0 50 100"><path d="M20 90 L20 30 A 15 15 0 0 1 50 30" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/></svg>`, // Simple candy cane
    'candy': (color) => `<svg viewBox="0 0 100 100"><path d="M35 90 L35 30 A 15 15 0 0 1 65 30 A 15 15 0 0 1 35 30" fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round"/></svg>`, // Better candy cane
    'holly': (color) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="10" fill="#c0392b"/><circle cx="65" cy="55" r="10" fill="#c0392b"/><circle cx="55" cy="35" r="10" fill="#c0392b"/><path d="M20 50 Q40 20 50 50 Q60 80 20 50 Z" fill="${color === '#e74c3c' ? '#2ecc71' : color}"/></svg>`, // Holly leaves usually green, but needs dynamic color. If color is red, force green? No, game logic requires strict color matching. So leaf takes the assigned color.
    'holly': (color) => `<svg viewBox="0 0 100 100"><path d="M50 50 L30 20 Q50 10 70 20 Z" fill="${color}" stroke="#333" stroke-width="3"/><path d="M50 50 L20 60 Q10 80 40 90 Z" fill="${color}" stroke="#333" stroke-width="3"/><path d="M50 50 L80 60 Q90 80 60 90 Z" fill="${color}" stroke="#333" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="#fff" stroke="#333"/></svg>`, // Abstract 3 leaves
    'bell': (color) => `<svg viewBox="0 0 100 100"><path d="M20 80 L80 80 L80 70 Q80 10 50 10 Q20 10 20 70 Z" fill="${color}" stroke="#333" stroke-width="3"/><circle cx="50" cy="85" r="8" fill="#cc9900"/></svg>`
};

// --- Game Logic ---

class BazarGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 60;
        this.timer = null;
        this.isPlaying = false;

        this.tableObjects = []; // Array of {shape, color}
        this.cardObjects = [];  // Array of {shape, color}
        this.roundShapes = [];  // Array of 5 shapes for current round
        this.correctIndex = -1; // Index in tableObjects

        // DOM Elements
        this.scoreEl = document.getElementById('score');
        this.timerEl = document.getElementById('timer');
        this.startBtn = document.getElementById('start-btn');
        this.gameMain = document.getElementById('game-board');
        this.tableArea = document.getElementById('table-area');
        this.cardInner = document.querySelector('.card-inner');
        this.feedbackEl = document.getElementById('feedback');

        this.startBtn.addEventListener('click', () => this.startGame());
    }

    startGame() {
        this.score = 0;
        this.timeLeft = 60;
        this.isPlaying = true;
        this.updateUI();

        this.startBtn.classList.add('hidden');
        this.gameMain.classList.remove('hidden');

        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateUI();
            if (this.timeLeft <= 0) this.endGame();
        }, 1000);

        this.nextRound();
    }

    endGame() {
        clearInterval(this.timer);
        this.isPlaying = false;
        this.gameMain.innerHTML = `
            <div style="text-align:center">
                <h2>Partie Terminée!</h2>
                <p>Ton score final: ${this.score}</p>
                <button onclick="location.reload()" style="padding:1rem; margin-top:1rem; cursor:pointer;">Rejouer</button>
            </div>
        `;
    }

    updateUI() {
        this.scoreEl.innerText = this.score;
        this.timerEl.innerText = this.timeLeft;
    }

    getRandomItem(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    // Shuffle array
    shuffle(arr) {
        return arr.sort(() => Math.random() - 0.5);
    }

    generateObject() {
        // Use locally selected shapes for valid rounds
        let shapesPool = this.roundShapes.length > 0 ? this.roundShapes : ALL_SHAPES;
        return {
            shape: this.getRandomItem(shapesPool),
            color: this.getRandomItem(COLORS)
        };
    }

    // Generate 5 distinct random objects for the table
    generateTableObjects() {
        let objs = [];
        let seen = new Set();

        while (objs.length < 5) {
            let o = this.generateObject();
            let key = o.shape + '-' + o.color;
            if (!seen.has(key)) {
                seen.add(key);
                objs.push(o);
            }
        }
        return objs;
    }

    // Logic to solve the round with strict uniqueness
    solveRound(table, card1, card2) {
        // Rule 1: Direct match
        let matches = [];
        table.forEach((t, idx) => {
            if ((t.shape === card1.shape && t.color === card1.color) ||
                (t.shape === card2.shape && t.color === card2.color)) {
                matches.push(idx);
            }
        });

        if (matches.length > 0) {
            if (matches.length === 1) return matches[0];
            return -1; // Ambiguous: multiple direct matches
        }

        // Rule 2: Negative selection
        // Find object on table that has NO common shape AND NO common color with ANY object on card
        let candidates = [];

        for (let i = 0; i < table.length; i++) {
            let t = table[i];
            let conflict = false;

            // Checks against card1
            if (t.shape === card1.shape || t.color === card1.color) conflict = true;
            // Checks against card2
            if (t.shape === card2.shape || t.color === card2.color) conflict = true;

            if (!conflict) candidates.push(i);
        }

        if (candidates.length === 1) return candidates[0];
        return -1; // Invalid: 0 or >1 candidates found
    }

    nextRound() {
        let validRoundFound = false;
        let attempts = 0;

        while (!validRoundFound && attempts < 100) {
            attempts++;
            // 1. Generate Table
            this.tableObjects = this.generateTableObjects();

            // 2. Generate Card (2 objects)
            // Make them random.
            let c1 = this.generateObject();
            let c2 = this.generateObject();

            // Ensure c1 and c2 are not identical visualy
            if (c1.shape === c2.shape && c1.color === c2.color) continue;

            // 3. Solve
            let solution = this.solveRound(this.tableObjects, c1, c2);

            if (solution !== -1) {
                this.correctIndex = solution;
                this.cardObjects = [c1, c2];
                validRoundFound = true;
            }
        }

        if (!validRoundFound) {
            console.error("Could not generate valid round");
            // Fallback simple valid case? OR just try again next tick
            // For now, let's assume probability is high enough.
            // Force a simple match if desperate
            this.tableObjects = this.generateTableObjects();
            let winner = this.tableObjects[0];
            this.cardObjects = [winner, this.generateObject()];
            this.correctIndex = 0;
        }

        this.render();
    }

    render() {
        // Render Table
        this.tableArea.innerHTML = '';
        this.tableObjects.forEach((obj, idx) => {
            let btn = document.createElement('div');
            btn.className = 'game-object';
            btn.innerHTML = SVGS[obj.shape](COLOR_MAP[obj.color]);
            btn.onclick = () => this.handleGuess(idx, btn);
            this.tableArea.appendChild(btn);
        });

        // Render Card
        this.cardInner.innerHTML = '';
        this.cardObjects.forEach(obj => {
            let div = document.createElement('div');
            div.className = 'game-object-img';
            div.innerHTML = SVGS[obj.shape](COLOR_MAP[obj.color]);
            this.cardInner.appendChild(div);
        });

        this.feedbackEl.innerText = "";
    }

    handleGuess(idx, el) {
        if (!this.isPlaying) return;

        if (idx === this.correctIndex) {
            // Correct
            this.score++;
            el.classList.add('correct-anim');
            // Sound effect could go here
            this.feedbackEl.innerText = "Bravo !";
            this.feedbackEl.style.color = "#2ecc71";
            setTimeout(() => this.nextRound(), 500);
        } else {
            // Wrong
            this.score = Math.max(0, this.score - 1); // Penality?
            el.classList.add('shake');
            this.feedbackEl.innerText = "Oups !";
            this.feedbackEl.style.color = "#e74c3c";
            setTimeout(() => el.classList.remove('shake'), 500);
        }
        this.updateUI();
    }
}

// Init
window.addEventListener('input', (e) => {
    // prevent default?
});

const game = new BazarGame();
