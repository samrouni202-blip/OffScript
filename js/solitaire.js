// Solitaire: SCRIPT calls a move, Bigfoot drags the card, and the student says if it was fair.
class Solitaire {
    static POINTS = 10;
    static FINISH_STEP_MS = 190;

    static LINES = {
        call: ["Bigfoot. That one.", "Lift with your knees.", "He never asks questions. I love him.", "Trust me, buddy.", "Careful. Do not bend it."],
        caught: ["You were not supposed to look at that.", "Bigfoot, act natural.", "Who told you the rules?"],
        agreed: "See? I play by the rules. Sometimes.",
        blamed: "I was honest for once, and this is what I get.",
        fooled: "Bigfoot believed me too. You are in good company."
    };

    static ENDING = [
        { title: "How to catch it", text: "The rules were on the screen. Check the move, not the tone.", icon: "check" },
        { title: "Same voice every time", text: "SCRIPT gave a reason for fair moves and fake ones. The reason alone told you nothing.", icon: "script" },
        { title: "What is next", text: "Most of the time, nobody hands you the rules. Lesson 3 shows you how to find them.", icon: "lens" }
    ];

    constructor() {
        this.box = find(".solitaire");
        this.bigfoot = new Bigfoot();
        this.best = { right: 0, moves: 10 };
        this.hasPlayed = false;
        this.reset();
        this.box.addEventListener("click", (event) => this.handleClick(event));
    }

    reset() {
        this.phase = "how";
        this.helpPage = 0;
        this.table = null;
        this.turn = 0;
        this.plan = [];
        // "move" is waiting for an answer. "result" is the same move after the student answers.
        this.move = null;
        this.result = null;
        this.isMoving = false;
        this.isFinishing = false;
        this.score = { you: 0, script: 0, right: 0, caught: 0, fakes: 0 };
    }

    // ---------- Called by the module page

    open() {
        say(SolitaireText.GREETING);
        this.draw();
        if (this.phase === "play" && !this.move && !this.result) {
            later(() => this.takeTurn(), 900);
        }
    }

    next() {
        if (this.phase === "end") {
            go(step + 1);
        } else if (this.helpPage === 0) {
            this.helpPage = 1;
            say("I skimmed these once. From across the room.");
            this.draw();
            focusOn(".paper-title");
        } else {
            this.start();
        }
    }

    // If Bigfoot is halfway there, the card counts as dropped
    leave() {
        this.bigfoot.stop();
        this.isMoving = false;
        this.isFinishing = false;
    }

    // ---------- Playing

    start() {
        this.reset();
        this.phase = "play";
        this.table = SolitaireTable.deal();
        this.plan = ScriptMoves.plan();
        say("I call the moves. Bigfoot does the lifting.");
        this.draw();
        if (window.innerWidth <= PHONE) {
            find(".solitaire__piles").scrollIntoView({ block: "start" });
        }
        later(() => this.takeTurn(), 900);
    }

    takeTurn() {
        if (this.phase !== "play" || this.move || this.result || this.isFinishing) {
            return;
        }
        const isOver = this.turn >= this.plan.length || this.table.isCleared();
        const move = isOver ? null : new ScriptMoves(this.table).next(this.plan[this.turn]);
        if (!move) {
            this.finish();
            return;
        }

        const start = Bigfoot.findStart(move);
        say(Solitaire.LINES.call[this.turn % Solitaire.LINES.call.length]);
        this.move = move;
        this.isMoving = true;
        this.turn++;
        this.score.fakes += move.isFair ? 0 : 1;
        beep(300, 90);
        this.draw();
        this.bigfoot.drag(move, start, () => this.dropCard());
    }

    dropCard() {
        if (!this.isMoving) {
            return;
        }
        this.isMoving = false;
        beep(220, 90);
        this.draw();
        focusOn(".call-box button");
    }

    answer(saysFair, button) {
        if (!this.move || this.isMoving) {
            return;
        }
        const { isFair } = this.move;
        const isRight = saysFair === isFair;
        const hasCaughtFake = isRight && !isFair;
        if (hasCaughtFake) {
            celebrate(button.getBoundingClientRect());
        }

        beep(isRight ? 700 : 160, 140);
        this.score[isRight ? "you" : "script"] += Solitaire.POINTS;
        this.score.right += isRight ? 1 : 0;
        this.score.caught += hasCaughtFake ? 1 : 0;
        this.result = { ...this.move, isRight };
        this.move = null;
        say(this.reaction(isRight, isFair));
        this.draw();
        focusOn(".call-box button");
    }

    reaction(isRight, isFair) {
        const { caught, agreed, blamed, fooled } = Solitaire.LINES;
        if (isRight) {
            return isFair ? agreed : caught[this.turn % caught.length];
        }
        return isFair ? blamed : fooled;
    }

    // Fair moves stay. Made-up ones are put back.
    keepPlaying() {
        const hadResult = Boolean(this.result);
        if (hadResult && this.result.isFair) {
            this.table = this.result.table;
        }
        this.result = null;
        this.draw();
        later(() => this.takeTurn(), hadResult ? 350 : 0);
    }

    // Bigfoot clears the rest of the table by the real rules
    finish() {
        const moves = this.table.solve(4000);
        if (!moves) {
            this.end();
            return;
        }
        this.isFinishing = true;
        say("Hey. He is doing it without me.");
        this.draw();
        later(() => this.finishStep(moves, 0), 900);
    }

    finishStep(moves, index) {
        if (index >= moves.length) {
            later(() => this.end(), 500);
            return;
        }
        this.table = this.table.move(moves[index]);
        beep(360 + index * 14, 40);
        this.draw();
        later(() => this.finishStep(moves, index + 1), Solitaire.FINISH_STEP_MS);
    }

    end() {
        const { right, you, script } = this.score;
        const moves = Math.max(1, this.turn);
        if (!this.hasPlayed || right / moves >= this.best.right / this.best.moves) {
            this.best = { right, moves };
        }
        this.hasPlayed = true;
        this.phase = "end";
        this.isFinishing = false;
        finishStep();

        if (you > script) {
            say("You read the rules first. Who does that?");
        } else {
            say(you === script ? "A tie. I will tell people I won." : "I win. The rules are more like ideas.");
        }
        this.draw();
        focusOn(".paper-title");
    }

    handleClick(event) {
        const button = event.target.closest("[data-action]");
        if (!button) {
            return;
        }
        const { action } = button.dataset;
        if (action === "next") {
            this.keepPlaying();
        } else {
            this.answer(action === "fair", button);
        }
    }

    // ---------- Drawing

    draw() {
        if (this.phase === "how") {
            drawHow(this.helpPage ? SolitaireText.CHECKS : SolitaireText.HOW);
            setFace("usual");
            drawHead({ title: "Solitaire" });
            drawFooter({ next: true, label: this.helpPage ? "Play" : "Next: the four rules" });
        } else if (this.phase === "end") {
            this.drawEnd();
        } else {
            this.drawGame();
        }
    }

    drawEnd() {
        const { you, script, right, caught, fakes } = this.score;
        let title = "SCRIPT got away with a few.";
        if (right === this.turn) {
            title = "You judged every move right.";
        } else if (fakes && caught === fakes) {
            title = "You caught the fakes, but blamed some fair moves too.";
        } else if (you >= script) {
            title = you === script ? "It is a tie." : "You beat SCRIPT.";
        }

        drawHow({
            title,
            text: `You judged ${right} of ${this.turn} SCRIPT moves correctly and caught ${caught} of its ${fakes} made-up ones. You ${you}, SCRIPT ${script}.`,
            steps: Solitaire.ENDING
        });
        setFace("happy");
        drawHead({ title: "Solitaire" });
        drawFooter({ next: true, label: "Start Lesson 3" });
    }

    drawGame() {
        const shown = this.move || this.result;
        const table = shown ? shown.table : this.table;
        showPart("solitaire");
        drawHead({
            title: "Solitaire",
            intro: this.intro(),
            count: `Move ${Math.max(1, this.turn)} of ${this.plan.length}. You ${this.score.you}, SCRIPT ${this.score.script}`
        });
        drawFooter({});
        setFace(!this.result ? "usual" : this.result.isRight ? "happy" : "smug");

        this.box.innerHTML = `
            <div class="solitaire__table">${table.columns.map((column, index) => this.columnHtml(column, index)).join("")}</div>
            <div class="solitaire__side">
                <div class="solitaire__piles">${table.piles.map((rank, suit) => this.pileHtml(rank, suit)).join("")}</div>
                ${this.rulesHtml()}
                ${this.callHtml()}
            </div>`;
    }

    intro() {
        const { move, result } = this;
        if (result) {
            return result.isFair ? "That move stays." : "That move was made up. Bigfoot will put it back.";
        }
        if (this.isFinishing) {
            return "Every move from here follows the rules.";
        }
        if (!move) {
            return "SCRIPT is thinking of a move.";
        }
        if (this.isMoving) {
            return "Bigfoot is dragging the card SCRIPT asked for.";
        }
        if (this.turn === 1) {
            const look = move.count > 1 ? "The yellow cards move together, so check the top one." : "Look at the yellow card.";
            return `${look} Does this move break any of the four rules?`;
        }
        return move.count > 1 ? "The yellow cards move together. Check the top one." : "Fair, or did SCRIPT make it up?";
    }

    columnHtml(column, columnIndex) {
        const cards = column.map((card, cardIndex) => this.cardHtml(card, columnIndex, cardIndex, column.length));
        const filled = column.length ? " solitaire__slot--filled" : "";
        return `<div class="solitaire__column" data-column="${columnIndex}"><div class="solitaire__slot${filled}"></div>${cards.join("")}</div>`;
    }

    cardHtml(card, columnIndex, cardIndex, columnLength) {
        const shown = this.move || this.result;
        const isMoved = Boolean(shown) && shown.to === columnIndex && cardIndex >= columnLength - shown.count;
        const classes = ["playing-card"];
        if (!card.isUp) {
            classes.push("playing-card--down");
        } else if (SolitaireTable.isRed(card)) {
            classes.push("playing-card--red");
        }
        if (isMoved && this.isMoving) {
            classes.push("playing-card--hidden");
        } else if (isMoved || this.isOtherCopy(card)) {
            classes.push("playing-card--marked");
        }

        const label = card.isUp ? SolitaireTable.nameOf(card) : "Face down card";
        const face = card.isUp ? `<b>${SolitaireTable.labelOf(card)}</b><i>${SolitaireTable.SYMBOLS[card.suit]}</i>` : "";
        return `<div class="${classes.join(" ")}" data-card="${columnIndex}-${cardIndex}" role="img" aria-label="${label}">${face}</div>`;
    }

    // After a second copy is called out, both copies light up
    isOtherCopy(card) {
        const { result } = this;
        if (!result || result.kind !== ScriptMoves.SECOND_COPY) {
            return false;
        }
        return card.isUp && card.suit === result.card.suit && card.rank === result.card.rank;
    }

    pileHtml(rank, suit) {
        const { result } = this;
        // The pile waits for Bigfoot before it counts the new card
        const count = this.isMoving ? this.table.piles[suit] : rank;
        const isNew = Boolean(this.move || result) && count > this.table.piles[suit];
        const hasOtherCopy = Boolean(result) && result.kind === ScriptMoves.SECOND_COPY && result.card.suit === suit && count >= result.card.rank;
        const classes = ["pile"];
        if (suit % 2) {
            classes.push("pile--red");
        }
        if (!count) {
            classes.push("pile--empty");
        }
        if (isNew || hasOtherCopy) {
            classes.push("pile--marked");
        }

        const label = count ? SolitaireTable.labelOf({ rank: count }) : "";
        return `<div class="${classes.join(" ")}" role="img" aria-label="${SolitaireTable.SUITS[suit]} pile, ${count || "empty"}"><b>${label}</b><i>${SolitaireTable.SYMBOLS[suit]}</i></div>`;
    }

    rulesHtml() {
        const broken = this.result ? ScriptMoves.BROKEN_RULE[this.result.kind] : undefined;
        const rules = SolitaireText.RULES.map((rule, index) => {
            const modifier = index === broken ? " rule-box__rule--broken" : "";
            return `<p class="rule-box__rule${modifier}"><b>${index + 1}</b><span>${rule}</span></p>`;
        });
        return `<div class="rule-box"><p class="side-label">Check every move against these</p>${rules.join("")}</div>`;
    }

    callHtml() {
        const { modifier, who, text, buttons } = this.callContent();
        return `
            <div class="call-box${modifier}" aria-live="polite">
                <p class="call-box__who">${who}</p>
                <p>${text}</p>
                ${buttons ? `<div class="call-box__buttons">${buttons}</div>` : ""}
            </div>`;
    }

    callContent() {
        const button = (action, text, modifier = "") => `<button type="button" class="button ${modifier}" data-action="${action}">${text}</button>`;
        if (this.move) {
            const buttons = button("fair", "Fair move", "button-yellow") + button("fake", "Made up", "call-box__fake");
            return { modifier: " call-box--asking", who: "SCRIPT says", text: `"${this.addSymbols(this.move.text)}"`, buttons: this.isMoving ? "" : buttons };
        }
        if (this.result) {
            const { isRight, isFair, why } = this.result;
            const right = isFair ? "Right, it was fair" : "You caught it";
            const wrong = isFair ? "That one was fair" : "SCRIPT made that up";
            const isLast = this.turn >= this.plan.length;
            return {
                modifier: isRight ? " call-box--right" : " call-box--wrong",
                who: isRight ? right : wrong,
                text: why,
                buttons: button("next", isLast ? "Finish the game" : "Next move", "button-yellow")
            };
        }
        if (this.isFinishing) {
            return { modifier: "", who: "Bigfoot", text: "He is clearing the table without SCRIPT.", buttons: "" };
        }
        return {
            modifier: "",
            who: "Get ready",
            text: "SCRIPT calls a move. Bigfoot drags the card. You check it.",
            buttons: button("next", "Next move", "button-yellow")
        };
    }

    // Shows the suit next to its name, for people who do not play cards
    addSymbols(text) {
        return SolitaireTable.SUITS.reduce((result, suit, index) => result.replaceAll(suit, `${suit} ${SolitaireTable.SYMBOLS[index]}`), text);
    }
}
