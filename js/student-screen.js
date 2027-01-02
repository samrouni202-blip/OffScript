// One student: scores for every module, assigned work and a report for home.
class StudentScreen extends BaseScreen {
    static LOW_SHARE = 0.6;
    static STATUS = { done: "Done", missing: "Missing", waiting: "Not due yet" };

    constructor(app) {
        super(app, "student");
        this.tab = "scores";
    }

    start() {
        super.start();
        this.listen("[data-tab]", (button) => {
            this.tab = button.dataset.tab;
            this.render();
        });
    }

    get actions() {
        return {
            back: () => this.goBack(),
            previous: () => this.app.openStudent(this.app.picked - 1),
            next: () => this.app.openStudent(this.app.picked + 1),
            assign: () => this.app.assignTo([this.student]),
            "assign-lesson": () => this.app.assignLesson(this.student, this.student.weakestLesson),
            report: () => this.openReport()
        };
    }

    get student() {
        return this.app.student;
    }

    goBack() {
        this.app.show("class");
        this.app.classroom.goBack();
    }

    render() {
        if (!this.student) {
            return;
        }
        const { student } = this;
        const work = this.workRows();
        const isScores = this.tab === "scores";

        this.setText(".student__name", student.name);
        this.setText('[data-text="about"]', `Last here: ${student.lastSeen.toLowerCase()}. Rank: ${student.rankName}.`);
        this.renderNumbers();
        this.renderNext();
        this.setText('[data-action="assign"]', `Assign work to ${student.name}`);

        this.setPressed("tab", this.tab);
        this.setText('[data-tab="work"]', work.length > 0 ? `Assigned (${work.length})` : "Assigned");
        this.setText(".student__hint", isScores ? "Quiz scores are from the first try. It takes 7 of 10 to pass. Red means it needs work." : this.workHint(work));
        this.setShown(".student-scores", isScores);
        this.setShown(".student-work", !isScores);
        this.find(".student-scores").innerHTML = TeacherData.MODULES.slice(0, TeacherData.OPEN_MODULES)
            .map((module, index) => this.moduleHtml(module.name, index))
            .join("");
        this.find(".student-work").innerHTML = work.join("");
    }

    renderNumbers() {
        const { modulesDone, quizAverage, caughtPercent, xp } = this.student;
        this.find(".numbers").innerHTML = [
            BaseScreen.numberHtml(`${modulesDone} of ${TeacherData.OPEN_MODULES}`, "modules done"),
            quizAverage === null ? BaseScreen.numberHtml("None", "no quizzes yet") : BaseScreen.numberHtml(`${quizAverage} of 10`, "average quiz, first try"),
            caughtPercent === null ? BaseScreen.numberHtml("None", "no games yet") : BaseScreen.numberHtml(`${caughtPercent}%`, "caught SCRIPT"),
            BaseScreen.numberHtml(xp, "XP earned")
        ].join("");
    }

    renderNext() {
        const { title, text } = this.nextStep();
        this.setText('[data-text="next-title"]', title);
        this.setText('[data-text="next-text"]', text);
        this.setShown('[data-action="assign-lesson"]', this.student.weakestLesson !== null);
    }

    nextStep() {
        const { name, weakestLesson, modulesDone, lessonsStarted } = this.student;
        if (weakestLesson) {
            const { module, lesson, right, total } = weakestLesson;
            return {
                title: "Practice next",
                text: `${TeacherData.MODULES[module].name}, Lesson ${lesson + 1}. ${name} got ${right} of ${total} quiz questions right on it.`
            };
        }
        if (modulesDone > 0) {
            return { title: "Doing great", text: "No weak spots on the quizzes so far." };
        }
        if (lessonsStarted > 0) {
            const lessons = lessonsStarted === 1 ? "one lesson" : "two lessons";
            return { title: "Just getting started", text: `${name} has done ${lessons} of ${TeacherData.MODULES[0].name} so far.` };
        }
        return { title: "Not started", text: `${name} has not opened a lesson yet. Check that the login works.` };
    }

    // ---------- scores

    moduleHtml(name, index) {
        const quiz = this.student.quizzes[index];
        if (!quiz) {
            return this.moduleHeaderHtml(name, this.progressText(index));
        }

        const score = this.student.scores[index];
        const tries = quiz.tries > 1 ? `, passed on try ${quiz.tries}` : "";
        const lessons = Readings.MODULES[index].map((reading, lesson) => {
            const right = quiz.right[lesson];
            const total = TeacherData.QUESTIONS_PER_LESSON[lesson];
            return this.scoreHtml(`Quiz: ${Words.inSentence(reading.title)}`, right / total, `${right} of ${total}`, right / total < StudentScreen.LOW_SHARE);
        });
        return this.moduleHeaderHtml(name, `Quiz: ${this.student.quizScores[index]} of 10${tries}`, [
            this.scoreHtml("Caught SCRIPT in the games", score / 100, `${score}%`, score < Student.NEEDS_HELP_BELOW),
            ...lessons
        ]);
    }

    moduleHeaderHtml(name, status, rows = []) {
        return `
            <div class="student-scores__module">
                <div class="student-scores__header"><h3>${name}</h3><span>${status}</span></div>
                ${rows.join("")}
            </div>`;
    }

    progressText(index) {
        const { modulesDone, lessonsStarted } = this.student;
        if (index !== modulesDone) {
            return "Not yet";
        }
        return lessonsStarted === 0 ? "Up next" : `${lessonsStarted} ${lessonsStarted === 1 ? "lesson" : "lessons"} done so far`;
    }

    scoreHtml(label, share, text, isLow) {
        return `<div class="score-line${isLow ? " score-line--low" : ""}"><span>${label}</span>${BaseScreen.meterHtml(share * 100)}<em>${text}</em></div>`;
    }

    // ---------- assigned work

    workRows() {
        return this.app.assignments
            .filter((assignment) => assignment.names.includes(this.student.name))
            .flatMap((assignment) => assignment.rows.map((row) => this.workHtml(assignment, row)));
    }

    workHint(work) {
        return work.length > 0 ? `Everything assigned to ${this.student.name}.` : `Nothing is assigned to ${this.student.name} yet.`;
    }

    workHtml(assignment, row) {
        const status = assignment.statusFor(this.student.name, row);
        const due = `${assignment.isPastDue ? "Was due" : "Due"} ${SchoolCalendar.format(row.due)}.`;
        const personal = assignment.names.length === 1 ? ` Just for ${this.student.name}.` : "";
        return `
            <div>
                <div><b>${assignment.moduleName}: ${row.label.toLowerCase()}</b><span>${due}${personal}</span></div>
                <em class="student-work__status--${status}">${StudentScreen.STATUS[status]}</em>
            </div>`;
    }

    // ---------- report for home

    openReport() {
        const lines = this.reportLines();
        this.app.say("I wrote one too. Nobody asked for it.");
        this.app.popup.open({
            title: `How ${this.student.name} is doing`,
            text: "SCRIPT did not help write this.",
            body: `
                <div class="report">
                    ${lines.map((line) => `<p>${line}</p>`).join("")}
                    <button type="button" class="button button--main" data-action="copy">Copy it</button>
                </div>`,
            returnTo: '[data-action="report"]',
            actions: { copy: (button) => CopyButton.copy(lines.join("\n\n"), button) }
        });
    }

    reportLines() {
        const { name, modulesDone, hasFinishedAll, caughtPercent, quizAverage, bestModule, weakestLesson } = this.student;
        const lines = [`${name} is learning how AI works with OffScript, a set of short lessons and games. One character, SCRIPT, is an AI that gets things wrong on purpose. Students practice catching it.`];

        if (modulesDone === 0) {
            lines.push(`${name} has not finished a module yet.`);
        } else {
            const names = TeacherData.MODULES.slice(0, modulesDone).map((module) => module.name);
            const amount = hasFinishedAll ? "every module that is open" : `${modulesDone} of ${TeacherData.OPEN_MODULES} modules`;
            const best = modulesDone > 1 ? `, and did best in ${TeacherData.MODULES[bestModule].name}` : "";
            lines.push(`${name} has finished ${amount}: ${Words.list(names)}.`);
            lines.push(`So far, ${name} caught ${caughtPercent}% of SCRIPT's mistakes${best}. The average quiz score is ${quizAverage} out of 10 on the first try.`);
        }
        if (weakestLesson) {
            const { title } = Readings.MODULES[weakestLesson.module][weakestLesson.lesson];
            lines.push(`Next to practice: ${Words.inSentence(title)}.`);
        }
        const question = modulesDone > 1 ? "to show you how to check a fact from a chatbot" : "why a chatbot can sound sure and still be wrong";
        lines.push(`Try this at home: ask ${name} ${question}.`);
        return lines;
    }
}
