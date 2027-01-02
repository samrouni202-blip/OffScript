// Spin the SCRIPT: two wheels pick a job and a problem, and the student writes one prompt for both.
class SpinGame {
    static ROUNDS = 4;
    static POINTS = 10;
    static SPIN_MS = 2350;
    // From this round on, SCRIPT hides what it found until the prompt is sent
    static FIRST_HIDDEN_ROUND = 2;
    static PARTS = ["The job", "The problem", "How much", "The format"];

    static LINES = {
        landed: ["Ooh. Good luck.", "I would not know where to start.", "Easy. For me. Not for you.", "That one is my favorite disaster."],
        complete: ["I had to do exactly what you asked. Gross.", "No holes. Nowhere to hide.", "Fine. It is good. Tell no one.", "You out-worded me."],
        incomplete: "You left me some room. I moved in.",
        private: "Ooh, personal information. I collect that."
    };

    static ENDING = [
        { title: "Say it all", text: "SCRIPT did not get smarter between rounds. The prompts did.", icon: "star" },
        { title: "Leave out the private stuff", text: "Good prompts never needed a name or an address.", icon: "person" },
        { title: "Then check it", text: "A neat answer can still be wrong. Look up what matters.", icon: "lens" }
    ];

    constructor() {
        this.box = find(".spin-game");
        this.best = { points: 0, complete: 0 };
        this.reset();
        this.box.addEventListener("click", (event) => this.handleClick(event));
        this.box.addEventListener("input", (event) => this.handleInput(event));
        this.box.addEventListener("submit", (event) => {
            event.preventDefault();
            this.send();
        });
    }

    // Phases go: how, spin, rolling, landed, write, result, and back to spin until the end
    reset() {
        this.phase = "how";
        this.helpPage = 0;
        this.round = 0;
        this.pairs = this.pickPairs();
        this.score = { you: 0, script: 0, complete: 0 };
        this.jobWheel = new SpinWheel({ name: "job", labels: SpinData.JOBS.map((job) => job.label), turns: 4, duration: 1500 });
        this.problemWheel = new SpinWheel({ name: "problem", labels: SpinData.PROBLEMS.map((problem) => problem.label), turns: 6, duration: 2300 });
        this.clearPrompt();
    }

    clearPrompt() {
        this.text = "";
        this.error = "";
        this.isDouble = false;
        this.isFixing = false;
        this.result = null;
    }

    // No job or problem comes up twice. "Pick a gift" for "total beginners" makes no sense, so that pair is broken up.
    pickPairs() {
        const jobs = shuffle(SpinData.JOBS);
        const problems = shuffle(SpinData.PROBLEMS);
        const gift = jobs.findIndex((job) => job.label === "Gift");
        if (problems[gift].label === "Beginners") {
            const other = (gift + 1) % problems.length;
            [problems[gift], problems[other]] = [problems[other], problems[gift]];
        }
        return jobs.map((job, index) => ({ job, problem: problems[index] }));
    }

    get pair() {
        return this.pairs[this.round];
    }

    get isHidden() {
        return this.round >= SpinGame.FIRST_HIDDEN_ROUND && !this.isFixing;
    }

    // ---------- Called by the module page

    open() {
        say(SpinData.GREETING);
        this.draw();
    }

    next() {
        if (this.phase === "end") {
            go(step + 1);
        } else if (this.helpPage === 0) {
            this.helpPage = 1;
            say("I am very easy to please. And very easy to confuse.");
            this.draw();
            focusOn(".paper-title");
        } else {
            this.phase = "spin";
            say("Give it a spin. I dare you.");
            this.draw();
            focusOn(".spin-game__button");
        }
    }

    leave() {
        if (this.phase === "rolling") {
            this.phase = "spin";
        }
    }

    // ---------- Playing

    spin() {
        const jobFrom = this.jobWheel.aimAt(SpinData.JOBS.indexOf(this.pair.job));
        const problemFrom = this.problemWheel.aimAt(SpinData.PROBLEMS.indexOf(this.pair.problem));
        this.phase = "rolling";
        say("Round and round. This is how I make decisions.");
        this.draw();

        if (!calm.matches) {
            this.jobWheel.animateFrom(jobFrom);
            this.problemWheel.animateFrom(problemFrom);
            this.tick(0);
        }
        later(() => this.land(), calm.matches ? 60 : SpinGame.SPIN_MS);
    }

    // Clicks that slow down with the wheels
    tick(count) {
        if (count >= 14) {
            return;
        }
        beep(520 + count * 20, 25);
        later(() => this.tick(count + 1), 60 + count * 14);
    }

    land() {
        this.phase = "landed";
        say(SpinGame.LINES.landed[this.round]);
        this.draw();
        focusOn(".spin-game__button");
    }

    startWriting() {
        this.clearPrompt();
        this.phase = "write";
        say("Take your time. Leave something out.");
        this.draw();
        this.focusInput();
    }

    fixPrompt() {
        this.phase = "write";
        this.isFixing = true;
        this.isDouble = false;
        say("You are changing it? It was perfect for me.");
        this.draw();
        this.focusInput();
    }

    giveStart() {
        this.text = `${this.pair.job.name} `;
        say("I started it for you. The rest is also wrong.");
        this.draw();
        this.focusInput();
    }

    focusInput() {
        focusOn(".prompt-round__input");
        const input = find(".prompt-round__input");
        input.setSelectionRange(this.text.length, this.text.length);
    }

    toggleDouble() {
        this.isDouble = !this.isDouble;
        say(this.isDouble ? "All four parts or zero points. I believe in you. Bad sign." : "Coward. I respect it.");
        this.draw();
        focusOn(".double-button");
    }

    send() {
        this.text = this.text.trim();
        if (PromptChecker.countWords(this.text) < 3) {
            this.error = "Write at least a few words. SCRIPT needs something to ruin.";
            this.draw();
            this.focusInput();
            return;
        }

        const parts = PromptChecker.check(this.text, this.pair.job, this.pair.problem);
        const isPrivate = PromptChecker.hasPrivateDetails(this.text);
        const found = parts.filter((part) => part.isFound).length;
        const isComplete = found === parts.length && !isPrivate;
        const points = this.pointsFor(found, isComplete, isPrivate);

        if (this.isFixing) {
            this.score.you -= this.result.points;
        } else {
            this.score.script += (parts.length - found + (isPrivate ? 1 : 0)) * SpinGame.POINTS;
        }
        this.score.you += points;
        this.score.complete += isComplete ? 1 : 0;
        this.result = { parts, isPrivate, isComplete, points, wasDouble: this.isDouble };
        this.phase = "result";
        this.error = "";

        this.reactToResult();
        this.draw();
        focusOn(isComplete || this.isFixing ? "[data-action='next']" : "[data-action='fix']");
        if (isComplete) {
            celebrate(find("[data-action='next']").getBoundingClientRect());
        }
    }

    pointsFor(found, isComplete, isPrivate) {
        let points = isPrivate ? 0 : found * SpinGame.POINTS;
        if (this.isDouble) {
            points = isComplete ? points * 2 : 0;
        }
        if (this.isFixing) {
            // A fix wins back half of what was missed, and never costs points
            const before = this.result.points;
            points = before + Math.max(0, Math.floor((points - before) / 2));
        }
        return points;
    }

    reactToResult() {
        const { isComplete, isPrivate } = this.result;
        const { complete, incomplete, private: privateLine } = SpinGame.LINES;
        beep(isComplete ? 760 : 200, 180);
        if (isComplete) {
            say(complete[this.round]);
        } else {
            say(isPrivate ? privateLine : incomplete);
        }
    }

    nextRound() {
        if (this.round === SpinGame.ROUNDS - 1) {
            this.end();
            return;
        }
        this.round++;
        this.clearPrompt();
        this.phase = "spin";
        say(this.round === SpinGame.FIRST_HIDDEN_ROUND ? "Now the lights go off. I love this part." : "Again. Again. Again.");
        this.draw();
        focusOn(".spin-game__button");
    }

    end() {
        const { you, script, complete } = this.score;
        if (you >= this.best.points) {
            this.best = { points: you, complete };
        }
        this.phase = "end";
        finishStep();

        if (you > script) {
            say("I want a recount.");
        } else {
            say(you === script ? "A tie. I will tell people I won." : "I win. I will never stop talking about it.");
        }
        this.draw();
        focusOn(".paper-title");
    }

    handleClick(event) {
        const button = event.target.closest("[data-action]");
        if (!button) {
            return;
        }
        const actions = {
            spin: () => this.spin(),
            write: () => this.startWriting(),
            double: () => this.toggleDouble(),
            start: () => this.giveStart(),
            fix: () => this.fixPrompt(),
            next: () => this.nextRound()
        };
        actions[button.dataset.action]();
    }

    // Typing only updates the list, so the cursor stays where it is
    handleInput(event) {
        this.text = event.target.value;
        this.error = "";
        find(".check-list").innerHTML = this.checkListHtml();
        find(".prompt-round__error").textContent = "";
        const startButton = find("[data-action='start']");
        if (startButton) {
            startButton.hidden = Boolean(this.text.trim());
        }
    }

    // ---------- Drawing

    draw() {
        if (this.phase === "how") {
            drawHow(this.helpPage ? SpinData.CHECKS : SpinData.HOW);
            setFace("usual");
            drawHead({ title: "Spin the SCRIPT" });
            drawFooter({ next: true, label: this.helpPage ? "Play" : "Next: what SCRIPT looks for" });
        } else if (this.phase === "end") {
            this.drawEnd();
        } else {
            this.drawRound();
        }
    }

    drawEnd() {
        const { you, script, complete } = this.score;
        let winner = "SCRIPT wins this time.";
        if (you >= script) {
            winner = you === script ? "It is a tie." : "You win.";
        }
        drawHow({
            title: `You ${you}, SCRIPT ${script}. ${winner}`,
            text: `You wrote ${complete} of ${SpinGame.ROUNDS} prompts with nothing left for SCRIPT to ruin.`,
            steps: SpinGame.ENDING
        });
        setFace(you >= script ? "happy" : "smug");
        drawHead({ title: "Spin the SCRIPT" });
        drawFooter({ next: true, label: "Take the quiz" });
    }

    drawRound() {
        showPart("spin-game");
        drawHead({
            title: "Spin the SCRIPT",
            intro: this.intro(),
            count: `Round ${this.round + 1} of ${SpinGame.ROUNDS}. You ${this.score.you}, SCRIPT ${this.score.script}`
        });
        drawFooter({});

        if (this.phase === "result") {
            setFace(this.result.isComplete ? "happy" : "smug");
            this.box.innerHTML = this.resultHtml();
            return;
        }
        setFace("usual");
        this.box.innerHTML = this.phase === "write" ? this.writeHtml() : this.wheelsHtml();
    }

    intro() {
        switch (this.phase) {
            case "spin":
                return this.round === SpinGame.FIRST_HIDDEN_ROUND
                    ? "Harder now: SCRIPT hides what it found until you send. You can also go double: all four parts for twice the points, or zero."
                    : "Spin to get a job and a problem.";
            case "rolling":
                return "Here we go...";
            case "landed":
                return "That is what you got. Ready?";
            case "write":
                return this.isFixing
                    ? "Change your prompt to cover what was missing. A fix earns back half the points."
                    : "Write one prompt that covers the job and the problem. Then say how much you want, and in what format.";
            default:
                return this.result.isComplete ? "All four parts found." : "Here is what happened with the parts you left out.";
        }
    }

    task() {
        return `${this.pair.job.name}. ${this.pair.problem.name}.`;
    }

    wheelsHtml() {
        const hasLanded = this.phase === "landed";
        const isRolling = this.phase === "rolling";
        const label = hasLanded ? "Write the prompt" : "Spin";
        return `
            <div class="spin-game__wheels">
                <div class="spin-game__side"><p class="side-label">The job</p>${this.jobWheel.html()}</div>
                <div class="spin-game__middle">
                    <p class="spin-game__job${hasLanded ? " spin-game__job--landed" : ""}" aria-live="polite">${hasLanded ? this.task() : "Job + problem = ?"}</p>
                    <button type="button" class="button button-yellow spin-game__button" data-action="${hasLanded ? "write" : "spin"}" ${isRolling ? "disabled" : ""}>${isRolling ? "Spinning" : label}</button>
                </div>
                <div class="spin-game__side"><p class="side-label">The problem</p>${this.problemWheel.html()}</div>
            </div>`;
    }

    writeHtml() {
        const listTitle = this.isHidden
            ? "What SCRIPT looks for. This round it only tells you what it found after you send:"
            : "What SCRIPT looks for, and what it found so far:";
        return `
            <div class="prompt-round">
                <p class="prompt-round__job">${this.task()}</p>
                <form>
                    <label class="side-label" for="prompt">${this.isFixing ? "Fix your prompt" : "Your prompt"}</label>
                    <textarea id="prompt" class="prompt-form__input prompt-round__input" rows="2" maxlength="260" placeholder="Type your prompt here">${safe(this.text)}</textarea>
                    <p class="side-label prompt-round__label">${listTitle}</p>
                    <div class="check-list">${this.checkListHtml()}</div>
                    <p class="prompt-round__error" aria-live="polite">${this.error}</p>
                    <div class="prompt-round__buttons">${this.writeButtonsHtml()}</div>
                </form>
                <p class="caption">Keep names, addresses and phone numbers out, like you would for real. Your prompt stays on this screen.</p>
            </div>`;
    }

    writeButtonsHtml() {
        const send = `<button type="submit" class="button button-yellow">Send it</button>`;
        if (this.isHidden) {
            const modifier = this.isDouble ? " double-button--on" : "";
            return `${send}<button type="button" class="button double-button${modifier}" data-action="double" aria-pressed="${this.isDouble}">${this.isDouble ? "Double: on" : "Go double?"}</button>`;
        }
        if (this.isFixing) {
            return send;
        }
        return `${send}<button type="button" class="button" data-action="start" ${this.text.trim() ? "hidden" : ""}>Stuck? Get a start</button>`;
    }

    checkListHtml() {
        const parts = PromptChecker.check(this.text, this.pair.job, this.pair.problem);
        const items = parts.map((part, index) => {
            const isShown = part.isFound && !this.isHidden;
            return this.checkHtml({
                title: SpinGame.PARTS[index],
                text: isShown ? `Found "${safe(part.words)}"` : this.hintFor(index, part),
                modifier: isShown ? "--found" : ""
            });
        });

        const isPrivate = !this.isHidden && PromptChecker.hasPrivateDetails(this.text);
        items.push(this.checkHtml({
            title: "Nothing private",
            text: isPrivate ? "Take out the personal information." : "No full names, addresses or phone numbers.",
            modifier: isPrivate ? "--bad" : ""
        }));
        return items.join("");
    }

    checkHtml({ title, text, modifier }) {
        return `<p class="check-list__item${modifier && ` check-list__item${modifier}`}"><b>${title}</b><span>${text}</span></p>`;
    }

    hintFor(index, part) {
        const { job, problem } = this.pair;
        const hints = [
            `Say what you want. Use a word like ${job.hint}.`,
            `Use words like ${problem.hint}.`,
            `Say a number or "short". Like "3 ideas".`,
            `Say "list", "table", "steps" or "2 sentences".`
        ];
        const hasJobWord = index === 0 && part.words && !part.isFound;
        const canShow = this.phase === "result" || !this.isHidden;
        if (!hasJobWord || !canShow) {
            return hints[index];
        }
        // The right word is there, so explain why it still does not count
        return this.asksForEverything()
            ? "You asked for everything at once. Ask for one thing."
            : `Found "${safe(part.words)}", but this is not a prompt yet. Write it like you are asking a person.`;
    }

    asksForEverything() {
        return PromptChecker.countWords(this.text) >= PromptChecker.MIN_WORDS;
    }

    resultHtml() {
        const { points, isComplete } = this.result;
        const canFix = !isComplete && !this.isFixing;
        return `
            <div class="prompt-result">
                <div class="prompt-result__yours">
                    <p class="side-label">Your prompt</p>
                    <p class="user-line">${safe(this.text)}</p>
                    <p class="prompt-result__score${isComplete ? " prompt-result__score--full" : ""}" aria-live="polite"><b>+${points} points.</b> ${this.scoreNote()}</p>
                </div>
                <div class="prompt-result__script">
                    <p class="side-label">What SCRIPT did</p>
                    ${this.replyHtml()}
                </div>
                <div class="prompt-round__buttons">
                    ${canFix ? `<button type="button" class="button" data-action="fix">Fix my prompt</button>` : ""}
                    <button type="button" class="button button-yellow" data-action="next">${this.round < SpinGame.ROUNDS - 1 ? "Next spin" : "See who won"}</button>
                </div>
            </div>`;
    }

    scoreNote() {
        const { isPrivate, isComplete, wasDouble } = this.result;
        if (isPrivate) {
            return `You typed something private, so this one is zero.${this.isFixing ? "" : " Take it out and fix it."}`;
        }
        if (wasDouble) {
            return isComplete ? "Double paid off." : "Double needed all four parts, so this one is zero.";
        }
        return isComplete ? "All four parts found. It only looks for key words, so read it once more yourself." : "Each part is worth 10.";
    }

    replyHtml() {
        const { parts, isPrivate } = this.result;
        const replies = [this.pair.job, this.pair.problem, SpinData.AMOUNT, SpinData.FORMAT];
        const items = parts.map((part, index) => {
            const text = part.isFound ? replies[index].found : `${this.missedLine(index, part, replies[index])} (${this.hintFor(index, part)})`;
            return this.replyItemHtml(SpinGame.PARTS[index], text, part.isFound);
        });
        if (isPrivate) {
            items.push(this.replyItemHtml("Private", "I saved your personal details. Forever. Next to my cat pictures.", false));
        }
        return items.join("");
    }

    replyItemHtml(title, text, isFound) {
        return `<p class="prompt-result__part${isFound ? " prompt-result__part--found" : ""}"><b>${title}</b>${text}</p>`;
    }

    missedLine(index, part, reply) {
        if (index > 0 || !part.words) {
            return reply.missed;
        }
        return this.asksForEverything() ? "You ordered everything, so I brought nothing." : "That is barely a prompt. Here is half a chair.";
    }
}
