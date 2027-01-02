// The quiz questions this class missed most, and what fooled them.
class QuestionScreen extends BaseScreen {
    constructor(app) {
        super(app, "questions");
        this.selected = 0;
    }

    start() {
        super.start();
        this.listen("[data-question]", (button) => this.select(Number(button.dataset.question)));
    }

    get actions() {
        return {
            project: () => this.app.projector.open(this.selected),
            "assign-module": () => this.app.openAssign(this.result.question.module)
        };
    }

    get result() {
        return this.app.missed[this.selected];
    }

    select(index) {
        this.selected = index;
        this.render();
        this.scrollToPanel(".question");
    }

    render() {
        const hasQuestions = this.app.missed.length > 0;
        this.setShown(".empty-state", !hasQuestions);
        this.setShown(".questions", hasQuestions);
        if (!hasQuestions) {
            return;
        }

        const { question, asked, missed } = this.result;
        const rows = this.app.missed.map((result, index) => this.rowHtml(result, index));
        this.fill(".question-list", `<h2>Most missed</h2>${rows.join("")}`);
        this.setText('[data-text="question"]', question.question);
        this.setText('[data-text="summary"]', `${missed} of the ${Words.students(asked)} who got this question missed it.`);
        this.setText('[data-text="why"]', question.why);
        this.setText('[data-text="ask"]', question.askClass);
        this.setText('[data-action="assign-module"]', `Assign ${TeacherData.MODULES[question.module].name}`);
        this.fill(".answer-stats", this.answerOrder(question).map((answer) => this.answerHtml(answer)).join(""));
    }

    rowHtml({ question, asked, missed }, index) {
        return `
            <button type="button" data-question="${index}" aria-pressed="${index === this.selected}">
                <b>${Math.round((missed / asked) * 100)}%</b>
                <span>${question.question}</span>
                <em>${TeacherData.MODULES[question.module].name}</em>
            </button>`;
    }

    // The right answer first, then the one that fooled the most people
    answerOrder(question) {
        const others = question.answers.map((answer, index) => index).filter((index) => index !== 0 && index !== question.favoriteWrong);
        return [0, question.favoriteWrong, ...others];
    }

    answerHtml(index) {
        const { question, asked, counts } = this.result;
        const isRight = index === 0;
        let note = "Also wrong";
        if (isRight) {
            note = "Right answer";
        } else if (index === question.favoriteWrong) {
            note = "What fooled most of them";
        }

        return `
            <li class="answer-stats__item--${isRight ? "right" : "wrong"}">
                <div class="answer-stats__text"><b>${question.answers[index]}</b><em>${Words.students(counts[index])}</em></div>
                ${BaseScreen.meterHtml((counts[index] / asked) * 100)}
                <small>${note}</small>
            </li>`;
    }
}
