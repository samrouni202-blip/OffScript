// Builds a lesson plan from four choices. The ideas themselves live in lesson-ideas.js.
class PlanScreen extends BaseScreen {
    static IDEAS = 3;
    static NO_COMPUTERS = 2;
    static SHARED = 1;
    static QUIZ_DAY = 2;
    static LONGEST = 3;

    static LENGTHS = [30, 45, 60, 90];

    // Minutes for each step, by class length. The longest class has a second group activity.
    static MINUTES = [[5, 12, 10, 3], [5, 20, 15, 5], [5, 30, 20, 5], [5, 30, 20, 25, 10]];

    static OPTIONS = {
        module: TeacherData.MODULES.slice(0, TeacherData.OPEN_MODULES).map((module) => module.name),
        length: PlanScreen.LENGTHS,
        goal: ["Start the module", "Finish the module", "Quiz day"],
        computers: ["One each", "Shared", "None"],
        tab: ["The plan", "Extra help"]
    };

    static LINES = {
        module: ["The one about me. Good taste.", "I would plan a nap here.", "Just tell them to say please."],
        length: ["Thirty minutes? I can talk for nine hours.", "A classic.", "A whole hour of me. Lucky them.", "Ninety minutes. Bring snacks."],
        goal: ["Day one. They still trust me.", "Do we have to finish it?", "The answer is always C."],
        computers: ["One of me for everybody.", "Two people watching me at once? Rude.", "No computers? Then where do I go?"],
        swap: ["I liked the old one.", "Fine. That one is about me too.", "This one is worse. I checked nothing."]
    };

    // What "Assign this work" ticks for each goal
    static WORK = [
        { readings: [true, true, false], lessons: [true, true, false], games: false, quiz: false },
        { readings: [false, false, true], lessons: [false, false, true], games: true, quiz: false },
        { readings: [false, false, false], lessons: [false, false, false], games: false, quiz: true }
    ];

    constructor(app) {
        super(app, "plans");
        this.reset();
    }

    // module is null until the teacher opens this screen or picks one
    reset() {
        this.choices = { module: null, length: 1, goal: 0, computers: 0, tab: 0 };
        this.swaps = { warmUp: 0, group: 0, last: 0 };
    }

    start() {
        super.start();
        this.listen("[data-value]", (button) => this.choose(button.parentElement.dataset.option, Number(button.dataset.value)));
        this.listen("[data-swap]", (button) => this.swap(button.dataset.swap));
    }

    get actions() {
        return {
            copy: (button) => CopyButton.copy(this.planText(), button),
            assign: () => this.app.openAssign(this.choices.module, PlanScreen.WORK[this.choices.goal])
        };
    }

    open(module) {
        if (module !== undefined) {
            this.choices.module = module;
        } else if (this.choices.module === null) {
            this.choices.module = this.suggestModule();
        }
    }

    // The first module that less than half the class has finished
    suggestModule() {
        const { students } = this.app;
        if (students === null) {
            return 0;
        }
        const finished = PlanScreen.OPTIONS.module.map((name, module) => students.filter((student) => student.modulesDone > module).length);
        const next = finished.findIndex((count) => count < students.length / 2);
        return next === -1 ? TeacherData.OPEN_MODULES - 1 : next;
    }

    choose(option, value) {
        this.choices[option] = value;
        if (option === "goal") {
            this.swaps = { warmUp: value, group: value, last: value };
        }
        if (PlanScreen.LINES[option]) {
            this.app.say(PlanScreen.LINES[option][value]);
        }
        this.render();
    }

    swap(part) {
        this.app.say(PlanScreen.LINES.swap[this.swaps[part]]);
        this.swaps[part] = (this.swaps[part] + 1) % PlanScreen.IDEAS;
        this.render();
    }

    get ideas() {
        return LessonIdeas.MODULES[this.choices.module];
    }

    get hasComputers() {
        return this.choices.computers !== PlanScreen.NO_COMPUTERS;
    }

    // ---------- the plan

    get title() {
        return `${PlanScreen.OPTIONS.module[this.choices.module]}, ${PlanScreen.LENGTHS[this.choices.length]} minutes`;
    }

    get goalText() {
        return `By the end, students can ${this.ideas.goals[this.choices.goal]}.`;
    }

    // swap is the part the Swap button changes. The computer time has no other version.
    get steps() {
        const { length } = this.choices;
        const warmUp = this.ideas.warmUps[this.swaps.warmUp];
        const steps = [
            { ...warmUp, swap: "warmUp" },
            this.computerStep(),
            { ...this.groupStep(0), swap: "group" }
        ];
        if (length === PlanScreen.LONGEST) {
            steps.push({ ...this.groupStep(1), swap: "group" });
        }
        steps.push({ title: "Before they go", text: this.ideas.lastQuestions[this.swaps.last], swap: "last" });
        return steps.map((step, index) => ({ ...step, minutes: PlanScreen.MINUTES[length][index] }));
    }

    groupStep(offset) {
        const idea = this.ideas.groupWork[(this.swaps.group + offset) % PlanScreen.IDEAS];
        const text = !this.hasComputers && idea.textWithoutComputers ? idea.textWithoutComputers : idea.text;
        return { title: idea.title, text };
    }

    computerStep() {
        const { module, length, goal, computers } = this.choices;
        if (!this.hasComputers) {
            return goal === PlanScreen.QUIZ_DAY ? this.quizOutLoudStep() : this.readTogetherStep();
        }

        const work = LessonIdeas.COMPUTER_WORK[module][goal][Math.min(length, 2)];
        if (computers !== PlanScreen.SHARED) {
            return { title: "On their own", text: `${work} Walk around and ask people why they picked an answer.` };
        }
        const quizNote = work.includes("quiz") ? " Everyone takes the quiz alone, so leave time for two turns." : "";
        return {
            title: "Two to a screen",
            text: `${work} One person taps, and the other has to say why first. Trade places halfway through.${quizNote}`
        };
    }

    quizOutLoudStep() {
        return {
            title: "Quiz out loud",
            text: "Read each question under Extra help and its choices. Students hold up one, two or three fingers, then someone says why. Do the real quiz the next time you have computers."
        };
    }

    readTogetherStep() {
        let reading = "Lesson 1 reading";
        if (this.choices.goal > 0) {
            reading = "Lesson 3 reading";
        } else if (this.choices.length > 0) {
            reading = "Lesson 1 and Lesson 2 readings";
        }
        return {
            title: "Read it together",
            text: `Read the ${reading} out loud. Stop after each part and have someone say it back in their own words. You can open the readings under Assign.`
        };
    }

    // ---------- extra help

    get help() {
        const { ifStuck, ifEarly, hardQuestion } = this.ideas;
        const early = this.hasComputers ? ifEarly : "Write one true fact and one made-up fact that sounds real. Use them to open the next class.";
        const late = this.hasComputers ? "Whatever they did not finish can be homework." : "It shows you who got it.";

        return [
            { title: "If someone is stuck", lines: [{ text: ifStuck }] },
            { title: "If someone finishes early", lines: [{ text: early }] },
            { title: "If you run out of time", lines: [{ text: `Skip the group activity, not the last question. ${late}` }] },
            { title: `If they ask "${hardQuestion.question}"`, lines: [{ text: hardQuestion.answer }] },
            { title: "Questions to ask", lines: this.moduleQuestions().map((question, index) => this.questionLine(question, index)) },
            { title: "Words to know", lines: this.wordLines() }
        ];
    }

    moduleQuestions() {
        return TeacherData.QUESTIONS.filter((question) => question.module === this.choices.module);
    }

    // Turns the answers by one each time, so the right one isn't always first
    questionLine(question, index) {
        const order = question.answers.map((answer, position) => (position + index) % question.answers.length);
        const choices = order.map((answer, position) => {
            const text = question.answers[answer];
            return `${position + 1}) ${/[.?!]$/.test(text) ? text : `${text}.`}`;
        });
        return { label: question.question, text: `${choices.join(" ")} Answer: ${order.indexOf(0) + 1}. ${question.why}` };
    }

    wordLines() {
        const words = new Map();
        Readings.MODULES[this.choices.module]
            .flatMap((reading) => reading.parts)
            .filter((part) => part.word)
            .forEach(({ word }) => words.set(word.name, word.meaning));
        return [...words].slice(0, 5).map(([name, meaning]) => ({ label: `${Words.capitalize(name)}:`, text: meaning }));
    }

    // What this class needs from this module
    get classNote() {
        const { students, missed } = this.app;
        const finished = students.filter((student) => student.modulesDone > this.choices.module).length;
        const stuck = students.filter((student) => student.needsHelp && student.modulesDone > 0);
        const hardest = missed.find((result) => result.question.module === this.choices.module);

        const notes = [finished > 0 ? `${finished} of ${students.length} already finished this module.` : "Nobody has finished this module yet."];
        if (hardest) {
            notes.push(`The question they miss most is "${hardest.question.question}"`);
        }
        if (stuck.length > 0) {
            notes.push(`Check on ${Words.shortList(Assignment.namesOf(stuck), 4, 3)} first.`);
        }
        return `For your class: ${notes.join(" ")}`;
    }

    // ---------- drawing

    render() {
        // The app draws every screen, and this one has no module until it's opened
        if (this.choices.module === null) {
            return;
        }
        const hasClass = this.app.students !== null;
        const isPlan = this.choices.tab === 0;

        Object.entries(PlanScreen.OPTIONS).forEach(([option, labels]) => this.renderOption(option, labels));
        this.setText('[data-text="title"]', this.title);
        this.setText('[data-text="goal"]', this.goalText);
        this.setShown('[data-action="assign"]', hasClass);
        this.setShown(".plan__class-note", hasClass && isPlan);
        this.setText(".plan__class-note", hasClass ? this.classNote : "");
        this.setShown('[data-tab="plan"]', isPlan);
        this.setShown('[data-tab="help"]', !isPlan);
        this.fill('[data-tab="plan"]', this.steps.map((step) => this.stepHtml(step)).join(""));
        this.fill('[data-tab="help"]', this.help.map((help) => this.helpHtml(help)).join(""));
    }

    renderOption(option, labels) {
        const buttons = labels.map((label, value) => {
            return `<button type="button" data-value="${value}" aria-pressed="${value === this.choices[option]}">${label}</button>`;
        });
        this.fill(`[data-option="${option}"]`, buttons.join(""));
    }

    stepHtml({ title, text, minutes, swap }) {
        const button = swap
            ? `<button type="button" class="button" data-swap="${swap}" aria-label="Swap ${title} for another idea">Swap</button>`
            : "";
        return `<div class="plan-step"><b>${minutes} min</b><div><h3>${title}</h3><p>${text}</p></div>${button}</div>`;
    }

    helpHtml({ title, lines }) {
        const rows = lines.map(({ label, text }) => `<p>${label ? `<b>${label}</b> ` : ""}${text}</p>`);
        return `<div class="plan-help"><h3>${title}</h3>${rows.join("")}</div>`;
    }

    // Plain text, ready to paste into a document
    planText() {
        const steps = this.steps.map(({ title, text, minutes }) => `${minutes} min. ${title}\n${text}`);
        const help = this.help.map(({ title, lines }) => {
            return [title, ...lines.map(({ label, text }) => (label ? `${label} ${text}` : text))].join("\n");
        });
        const note = this.app.students === null ? [] : [this.classNote];
        return [this.title, this.goalText, ...note, ...steps, "EXTRA HELP", ...help].join("\n\n");
    }
}
