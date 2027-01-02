// The classroom: 24 desks or a grade table on the left, stats on the right.
class ClassScreen extends BaseScreen {
    static DESK_DELAY = 45;

    static CHARTS = {
        finished: "Students out of 24 who finished each module",
        caught: "How often the class caught SCRIPT being wrong, by module",
        quiz: "Average quiz score on the first try, by module"
    };

    constructor(app) {
        super(app, "class");
        this.table = new GradeTable();
        this.reset();
    }

    reset() {
        this.layout = "desks";
        this.chart = "finished";
        this.isArriving = false;
        this.table = new GradeTable();
    }

    start() {
        super.start();
        this.listen("[data-layout]", (button) => this.setLayout(button.dataset.layout));
        this.listen("[data-chart]", (button) => this.setChart(button.dataset.chart));
        this.listen("[data-student]", (button) => this.pickStudent(Number(button.dataset.student)));
        this.listen("[data-sort]", (button) => this.sortBy(Number(button.dataset.sort)));
        this.listen("[data-task]", (button) => this.tasks[Number(button.dataset.task)].action());
    }

    get actions() {
        return {
            "make-class": () => this.makeClass(),
            "make-groups": () => this.openGroups(),
            "copy-grades": (button) => CopyButton.copy(this.table.spreadsheetText(this.app.students), button),
            "full-stats": () => this.app.openStudent(this.app.picked),
            "assign-student": () => this.app.assignTo([this.app.student]),
            back: () => this.goBack()
        };
    }

    makeClass() {
        this.reset();
        this.isArriving = true;
        this.app.makeClass();
        this.isArriving = false;
        this.focus('.class-header [data-action="make-class"]');
        this.scrollToPanel(".panel");
    }

    setLayout(layout) {
        this.layout = layout;
        if (layout === "grades") {
            this.app.say("I rounded everyone up to 100. You are welcome.");
        }
        this.render();
    }

    setChart(chart) {
        this.chart = chart;
        this.render();
    }

    sortBy(column) {
        this.table.sortBy(column);
        this.render();
    }

    pickStudent(index) {
        this.app.picked = index;
        this.app.sayAbout(this.app.student);
        this.render();
        this.focus('[data-action="full-stats"]');
        this.scrollToPanel(".panel");
    }

    goBack() {
        const index = this.app.picked;
        this.app.picked = null;
        this.render();
        const button = this.find(`.${this.layout} [data-student="${index}"]`);
        button.focus({ preventScroll: window.innerWidth > BaseScreen.NARROW });
    }

    render() {
        const { students, student } = this.app;
        const hasClass = students !== null;
        const isGrades = hasClass && this.layout === "grades";

        this.setShown(".start", !hasClass);
        this.setShown('[data-when="class"]', hasClass);
        this.setShown('[data-when="overview"]', hasClass && !student);
        this.setShown('[data-when="student"]', hasClass && Boolean(student));
        this.setShown(".grades", isGrades);
        this.setShown(".desks", !isGrades);
        this.setShown('[data-action="copy-grades"]', isGrades);
        this.setShown('[data-action="make-groups"]', hasClass && !isGrades);
        this.setPressed("layout", this.layout);
        this.setPressed("chart", this.chart);
        this.renderDesks();

        if (!hasClass) {
            return;
        }
        this.fill(".grades__scroll", this.table.html(students, this.app.picked));
        if (student) {
            this.renderStudent(student);
        } else {
            this.renderOverview(students);
        }
    }

    // ---------- desks

    renderDesks() {
        const desks = Array.from({ length: ClassMaker.SIZE }, (item, index) => {
            return this.app.students ? this.deskHtml(this.app.students[index], index) : this.emptyDeskHtml();
        });
        this.fill(".desks", desks.join(""));
    }

    emptyDeskHtml() {
        return `<li><button type="button" class="desk desk--empty" aria-label="Empty desk" disabled>${this.computerHtml("")}<b>&nbsp;</b><small>&nbsp;</small></button></li>`;
    }

    deskHtml(student, index) {
        const isPicked = index === this.app.picked;
        const classes = ["desk", `desk--color-${student.color}`];
        if (isPicked) {
            classes.push("desk--picked");
        }
        if (this.isArriving) {
            classes.push("desk--arriving");
        }
        const progress = `${student.modulesDone} of ${TeacherData.OPEN_MODULES}`;
        const label = `${student.name}, ${progress} modules done${student.needsHelp ? ", needs help" : ""}`;
        const delay = this.isArriving ? ` style="animation-delay: ${index * ClassScreen.DESK_DELAY}ms"` : "";

        return `
            <li>
                <button type="button" class="${classes.join(" ")}" data-student="${index}" aria-label="${label}" aria-pressed="${isPicked}"${delay}>
                    ${student.needsHelp ? '<span class="desk__flag">!</span>' : ""}
                    ${this.computerHtml(student.face)}
                    <b>${student.name}</b>
                    <small>${progress}</small>
                </button>
            </li>`;
    }

    computerHtml(face) {
        return `
            <svg viewBox="0 0 120 104" aria-hidden="true">
                <path class="desk__case" d="M4 4H116V82H4Z" stroke="#000" stroke-width="5"></path>
                <path d="M44 84H76V94H88V102H32V94H44Z" fill="#a9b0bd" stroke="#000" stroke-width="4"></path>
                <path class="desk__glass" d="M15 14H105V72H15Z"></path>
                ${face ? `<use href="${face}"></use>` : ""}
            </svg>`;
    }

    // ---------- the whole class

    renderOverview(students) {
        const started = students.filter((student) => student.modulesDone > 0);
        const helpCount = students.filter((student) => student.needsHelp).length;
        const modules = Student.average(students.map((student) => student.modulesDone)).toFixed(1);
        const caught = Math.round(Student.average(started.map((student) => student.caughtPercent)));

        this.setText('[data-text="title"]', this.app.teacherName ? `Pretend class for ${this.app.teacherName}` : "Your pretend class");
        this.setText('[data-text="subtitle"]', "Class code: OWL24");
        this.fill(".numbers", [
            BaseScreen.numberHtml(modules, `of ${TeacherData.OPEN_MODULES} modules, on average`),
            BaseScreen.numberHtml(`${caught}%`, "of the time, they caught SCRIPT"),
            BaseScreen.numberHtml(helpCount, `${helpCount === 1 ? "student needs" : "students need"} help, marked !`)
        ].join(""));
        this.renderBars(ClassScreen.CHARTS[this.chart], this.chartRows(students));
        this.fill(".todo ul", this.tasks.map((task, index) => this.taskHtml(task, index)).join(""));
    }

    chartRows(students) {
        return this.openModules.map(({ name }, module) => {
            const finished = students.filter((student) => student.modulesDone > module);
            if (this.chart === "finished") {
                return { name, percent: (finished.length / students.length) * 100, text: `${finished.length} of ${students.length}` };
            }
            if (finished.length === 0) {
                return { name, percent: 0, text: "Not yet" };
            }
            if (this.chart === "caught") {
                const caught = Math.round(Student.average(finished.map((student) => student.scores[module])));
                return { name, percent: caught, text: `${caught}%` };
            }
            const quiz = Math.round(Student.average(finished.map((student) => student.quizScores[module])) * 10) / 10;
            return { name, percent: quiz * 10, text: `${quiz}/10` };
        });
    }

    get openModules() {
        return TeacherData.MODULES.slice(0, TeacherData.OPEN_MODULES);
    }

    renderBars(label, rows) {
        const list = this.find(".bar-list");
        list.setAttribute("aria-label", label);
        list.innerHTML = rows
            .map((row) => `<li><span>${row.name}</span>${BaseScreen.meterHtml(row.percent)}<em>${row.text}</em></li>`)
            .join("");
    }

    // ---------- what to do first

    get tasks() {
        const { students, missed } = this.app;
        const stuck = students.filter((student) => student.needsHelp && student.modulesDone > 0);
        const notStarted = students.filter((student) => student.modulesDone === 0);
        const tasks = [];

        if (stuck.length > 0) {
            tasks.push({
                title: `Help ${this.shortNames(stuck)}`,
                text: `SCRIPT fools ${stuck.length > 1 ? "them" : stuck[0].name} about half the time.`,
                button: "Assign practice",
                isDone: this.app.hasWork(stuck),
                action: () => this.assignPractice(stuck)
            });
        }
        if (notStarted.length > 0) {
            tasks.push({
                title: `Get ${this.shortNames(notStarted)} started`,
                text: "No modules finished yet.",
                button: "Assign Module 1",
                isDone: this.app.hasWork(notStarted),
                action: () => this.app.assignTo(notStarted, 0)
            });
        }
        if (missed.length > 0) {
            tasks.push({
                title: "Go over one question together",
                text: `${missed[0].missed} of ${missed[0].asked} missed it on the quiz.`,
                button: "See it",
                isDone: false,
                action: () => this.app.show("questions")
            });
        }
        return tasks;
    }

    shortNames(students) {
        return Words.shortList(Assignment.namesOf(students), 3, 2);
    }

    // One student gets the exact lesson they missed. A group gets the module most of them are stuck on.
    assignPractice(students) {
        const weakest = students.map((student) => student.weakestLesson).filter((lesson) => lesson !== null);
        if (students.length === 1 && weakest.length === 1) {
            this.app.assignLesson(students[0], weakest[0]);
            return;
        }
        const counts = this.openModules.map((item, module) => weakest.filter((lesson) => lesson.module === module).length);
        this.app.assignTo(students, counts.indexOf(Math.max(...counts)));
    }

    taskHtml(task, index) {
        const action = task.isDone
            ? "<em>Assigned</em>"
            : `<button type="button" class="button" data-task="${index}" aria-label="${task.button}: ${task.title}">${task.button}</button>`;
        return `<li><div><b>${task.title}</b><span>${task.text}</span></div>${action}</li>`;
    }

    // ---------- one student, in the side panel

    renderStudent(student) {
        const caught = student.caughtPercent;
        const subtitle = `How often ${student.name} caught SCRIPT being wrong in each module.`;

        this.setText('[data-text="title"]', student.name);
        this.setText('[data-text="subtitle"]', subtitle);
        this.fill(".numbers", [
            BaseScreen.numberHtml(`${student.modulesDone} of ${TeacherData.OPEN_MODULES}`, "modules done"),
            BaseScreen.numberHtml(caught === null ? "None" : `${caught}%`, caught === null ? "no scores yet" : "caught SCRIPT"),
            BaseScreen.numberHtml(student.needsHelp ? "Yes" : "No", "needs help")
        ].join(""));
        this.renderBars(subtitle, this.openModules.map(({ name }, module) => {
            const score = student.scores[module];
            return { name, percent: score || 0, text: score === undefined ? "Not yet" : `${score}%` };
        }));
        this.setText(".tip", this.studentTip(student));
    }

    studentTip(student) {
        const { MODULES } = TeacherData;
        if (student.modulesDone === 0) {
            return student.lessonsStarted > 0
                ? `${student.name} started ${MODULES[0].name} but has not finished it.`
                : `${student.name} has not opened a lesson yet. Check that the login works.`;
        }
        if (student.needsHelp) {
            return `Start with ${MODULES[student.lowestModule].name}. That is the lowest score so far.`;
        }
        if (student.hasFinishedAll) {
            return `${student.name} finished every open module.`;
        }
        return `On track. Next up: ${MODULES[student.modulesDone].name}.`;
    }

    // ---------- groups

    openGroups() {
        let groups = ClassMaker.makeGroups(this.app.students);
        this.app.say("Put me in every group. I will do all the talking.");
        this.app.popup.open({
            title: "Groups",
            text: "Every group has a mix of scores.",
            body: `
                <div class="groups">${this.groupsHtml(groups)}</div>
                <div class="button-row overlay__actions">
                    <button type="button" class="button button--main" data-action="mix">Mix them again</button>
                    <button type="button" class="button" data-action="copy">Copy it</button>
                </div>`,
            returnTo: '[data-action="make-groups"]',
            actions: {
                mix: () => {
                    groups = ClassMaker.makeGroups(this.app.students);
                    this.app.popup.body.querySelector(".groups").innerHTML = this.groupsHtml(groups);
                },
                copy: (button) => CopyButton.copy(groups.map((names, index) => `Group ${index + 1}: ${names.join(", ")}`).join("\n"), button)
            }
        });
    }

    groupsHtml(groups) {
        return groups.map((names, index) => `<div><h3>Group ${index + 1}</h3><p>${names.join("\n")}</p></div>`).join("");
    }
}
