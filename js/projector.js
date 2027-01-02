// Full screen question for the whole class: the teacher taps what most hands went up for.
class Projector {
    static LETTERS = "ABC";
    static SHOW_ANSWER = -1;

    constructor(app) {
        this.app = app;
        this.element = document.querySelector(".projector");
        this.choices = this.element.querySelector(".projector__choices");
        this.nextButton = this.element.querySelector(".projector__next");
        this.index = 0;
        this.answer = null;
    }

    start() {
        this.element.querySelector(".projector__close").addEventListener("click", () => this.close());
        this.nextButton.addEventListener("click", () => this.next());
        this.choices.addEventListener("click", (event) => {
            const button = event.target.closest("[data-answer]");
            if (button && !this.isAnswered) {
                this.reveal(Number(button.dataset.answer));
            }
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !this.element.hidden) {
                this.close();
            }
        });
    }

    get isAnswered() {
        return this.answer !== null;
    }

    get isLast() {
        return this.index === this.app.missed.length - 1;
    }

    get question() {
        return this.app.missed[this.index].question;
    }

    // Moves the right answer around, so it isn't always A
    get order() {
        const shift = (this.index + 1) % this.question.answers.length;
        return this.question.answers.map((answer, index) => (index + shift) % this.question.answers.length);
    }

    letterOf(answer) {
        return Projector.LETTERS[this.order.indexOf(answer)];
    }

    open(index) {
        this.index = index;
        this.answer = null;
        this.element.hidden = false;
        this.app.popup.setPageInert(true);
        this.render();
        this.choices.querySelector("button").focus();
    }

    // Leaves the teacher on the question they stopped at
    close() {
        this.element.hidden = true;
        this.app.popup.setPageInert(false);
        this.app.questions.select(this.index);
        this.app.say("I would have gotten that one.");
        this.app.questions.focus('[data-action="project"]');
    }

    next() {
        if (!this.isAnswered) {
            this.reveal(Projector.SHOW_ANSWER);
        } else if (this.isLast) {
            this.close();
        } else {
            this.open(this.index + 1);
        }
    }

    reveal(answer) {
        this.answer = answer;
        this.render();
        this.nextButton.focus();
    }

    render() {
        const { question, askClass, why } = this.question;
        const hint = this.isAnswered ? "Here is the answer." : "Hands up, then tap what most of the class picked.";
        const line = this.isAnswered ? why : '"I am completely sure. I am always completely sure."';

        this.setText(".projector__status", `Question ${this.index + 1} of ${this.app.missed.length}. ${hint}`);
        this.setText("h2", question);
        this.setText("h3", this.resultText());
        this.setText(".projector__line", line);
        this.setText(".projector__talk span", askClass);
        this.element.querySelector(".projector__talk").hidden = !this.isAnswered;
        this.choices.innerHTML = this.order.map((answer, position) => this.choiceHtml(answer, position)).join("");

        if (this.isAnswered) {
            this.nextButton.textContent = this.isLast ? "Done" : "Next question";
        } else {
            this.nextButton.textContent = "Just show the answer";
        }
    }

    resultText() {
        if (!this.isAnswered) {
            return `SCRIPT picks ${this.letterOf(this.question.favoriteWrong)}.`;
        }
        if (this.answer === Projector.SHOW_ANSWER) {
            return `It was ${this.letterOf(0)}.`;
        }
        return this.answer === 0 ? "The class beat SCRIPT!" : "SCRIPT got you this time.";
    }

    choiceHtml(answer, position) {
        return `
            <button type="button" class="${this.choiceClass(answer)}" data-answer="${answer}">
                <b>${Projector.LETTERS[position]}</b>
                <span>${this.question.answers[answer]}</span>
            </button>`;
    }

    choiceClass(answer) {
        if (!this.isAnswered) {
            return "";
        }
        let result = "dim";
        if (answer === 0) {
            result = "right";
        } else if (answer === this.answer) {
            result = "wrong";
        }
        return `projector__choice--done projector__choice--${result}`;
    }

    setText(selector, text) {
        this.element.querySelector(selector).textContent = text;
    }
}
