// The two activities that only Module 3 has. The lesson player calls start() once and view() on every redraw.

// The student writes a prompt, and a box lights up for each part it has.
class WritingActivity {
    static MIN_WORDS = 4;
    static TRIES_BEFORE_HELP = 2;
    static NOTE = "The boxes only look for key words. A person or a real chatbot would read the whole thing.";

    constructor() {
        page.addEventListener("input", (event) => {
            if (event.target.matches(".prompt-form__input[data-lesson]")) {
                now.text = event.target.value;
                this.updateParts(screenNow());
            }
        });
    }

    start() {
        return { text: "", tries: 0, hasSeenExample: false };
    }

    view(screen) {
        return {
            intro: "",
            sentence: screen.intro,
            ask: now.done ? "Sent." : "Type it here. The boxes light up as you add each part.",
            form: this.formHtml(screen),
            foot: now.note ? "" : screen.foot || WritingActivity.NOTE,
            main: now.done ? null : { text: "Send it", go: () => this.send(screen) },
            second: this.canShowExample() ? { text: "Stuck? See one", go: () => this.showExample(screen) } : null
        };
    }

    canShowExample() {
        return !now.done && now.tries >= WritingActivity.TRIES_BEFORE_HELP && !now.hasSeenExample;
    }

    // "$30" should count as the number 30
    hasPart(need) {
        const text = now.text.replace(/\$ ?\d+/g, (price) => ` ${price.slice(1)} `);
        return need.pattern.test(text);
    }

    formHtml(screen) {
        const locked = now.done ? "readonly" : "";
        return `
            <div class="prompt-form">
                <textarea class="prompt-form__input" data-lesson rows="3" maxlength="300" aria-label="Your prompt" placeholder="Type your prompt here" ${locked}>${safe(now.text)}</textarea>
                <div class="prompt-form__parts">${this.partsHtml(screen)}</div>
            </div>`;
    }

    partsHtml(screen) {
        return screen.needs.map((need) => {
            const isFound = this.hasPart(need);
            const modifier = isFound ? " prompt-form__part--found" : "";
            const hint = isFound || !need.hint ? "" : `: ${need.hint}`;
            return `<span class="prompt-form__part${modifier}">${need.name}${hint}</span>`;
        }).join("");
    }

    // Only redraws the boxes. Redrawing the text field would move the cursor while someone is typing.
    updateParts(screen) {
        find(".prompt-form__parts").innerHTML = this.partsHtml(screen);
    }

    send(screen) {
        if (PromptChecker.hasPrivateDetails(now.text)) {
            this.tryAgain("Take out the private details first. A chatbot does not need them.", "Leave them in. I collect those.");
            return;
        }

        const missing = screen.needs.filter((need) => !this.hasPart(need)).map((need) => need.name.toLowerCase());
        const isLongEnough = PromptChecker.countWords(now.text) >= (screen.minWords || WritingActivity.MIN_WORDS);
        if (!missing.length && isLongEnough) {
            const example = now.hasSeenExample ? "" : ` Here is another way to say it: "${screen.example}"`;
            win({}, screen.after + example);
            return;
        }

        now.tries++;
        let note = "Say a little more. A whole sentence works best.";
        if (!now.text.trim()) {
            note = "Type something first. A rough try is fine.";
        } else if (missing.length) {
            note = `Not there yet. I cannot find: ${missing.join(", ")}.`;
        }
        this.tryAgain(note, "I would have sent that. And regretted nothing.");
    }

    tryAgain(note, line) {
        set({ note, good: false }, line);
        focusOn(".prompt-form__input");
    }

    showExample(screen) {
        set({
            text: screen.example,
            hasSeenExample: true,
            note: "Here is one. Read it, change it to sound like you, then send it.",
            good: true
        }, "I wrote that. Do not check.");
        focusOn(".prompt-form__input");
    }
}

// The student adds one detail at a time and watches SCRIPT's answer get better.
class DetailsActivity {
    static LINES = ["Oh. That helps. Annoying.", "There goes my fun.", "Fine. One more."];

    start() {
        return { added: [] };
    }

    view(screen) {
        return {
            quiz: true,
            sentence: `"${this.promptSoFar(screen)}"`,
            ask: now.done ? "All four added." : `Tap a detail to add it. ${now.added.length} of ${screen.parts.length} added.`,
            cardStyle: "detail-cards",
            cards: screen.parts.map((part, index) => this.card(part, index)),
            options: now.done ? [] : screen.parts.map((part, index) => this.option(screen, part, index))
        };
    }

    promptSoFar(screen) {
        const details = screen.parts.filter((_, index) => now.added.includes(index)).map((part) => part.adds);
        return `${[screen.start, ...details].join(" ")}.`;
    }

    card(part, index) {
        const isAdded = now.added.includes(index);
        return {
            text: isAdded ? part.with : part.without,
            small: part.name,
            cls: isAdded ? "is-right" : "is-wrong"
        };
    }

    option(screen, part, index) {
        return {
            text: part.name,
            cls: now.added.includes(index) ? "is-picked" : "",
            go: () => this.toggle(screen, index)
        };
    }

    toggle(screen, index) {
        if (now.added.includes(index)) {
            set({ added: now.added.filter((other) => other !== index) }, "Good. I liked it wild.");
        } else if (now.added.length === screen.parts.length - 1) {
            win({ added: [...now.added, index] }, screen.after);
            return;
        } else {
            set({ added: [...now.added, index] }, DetailsActivity.LINES[now.added.length]);
        }
        focusOn(".options .option", index);
    }
}

activities.write = new WritingActivity();
activities.details = new DetailsActivity();
