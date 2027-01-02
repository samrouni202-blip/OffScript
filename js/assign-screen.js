// Pick parts of a module, who gets them and when they're due.
class AssignScreen extends BaseScreen {
    static MODULE_LINES = [
        "This is the one about me. Assign it twice.",
        "I would skip this one. No reason.",
        "They ask, I guess. What is there to teach?"
    ];

    static AUDIENCES = { all: "Whole class", unfinished: "Has not finished this module", help: "Needs help" };

    constructor(app) {
        super(app, "assign");
        this.note = this.find(".note-field__input");
        this.reset();
    }

    reset() {
        this.module = 0;
        this.editing = null;
        this.form = Assignment.blankForm();
        this.note.value = "";
        this.setError("");
    }

    start() {
        super.start();
        this.listen("[data-module]", (button) => this.app.openAssign(Number(button.dataset.module), this.keptChoices()));
        this.listen("[data-part]", (button) => this.togglePart(button.dataset.part, Number(button.dataset.lesson)));
        this.listen("[data-reading]", (button) => this.openReading(Number(button.dataset.reading)));
        this.listen("[data-audience]", (button) => this.setAudience(button.dataset.audience));
        this.element.addEventListener("change", (event) => {
            if (event.target.type === "date") {
                this.update({ [event.target.name]: event.target.value });
            }
        });
        this.note.addEventListener("input", () => {
            this.form.note = this.note.value.trim();
        });
    }

    get actions() {
        return {
            plan: () => this.app.openPlan(this.module),
            assign: () => this.submit()
        };
    }

    // choices: parts of the form that are already decided, like who it's for
    open(module, choices = {}) {
        this.module = module;
        this.editing = null;
        this.form = { ...Assignment.blankForm(), ...choices };
        this.note.value = this.form.note;
        this.setError("");
        this.app.say(this.openingLine());
    }

    edit(assignment) {
        this.open(assignment.module, assignment.form);
        this.editing = assignment;
    }

    // Switching modules keeps the names you picked and the note you typed
    keptChoices() {
        const kept = { note: this.form.note };
        return this.form.audience === "pick" ? { ...kept, audience: "pick", picked: this.form.picked } : kept;
    }

    openingLine() {
        if (!this.isOpen) {
            return "I am still making that one up.";
        }
        return this.onlyStudent ? `Homework just for ${this.onlyStudent}? What did I do?` : AssignScreen.MODULE_LINES[this.module];
    }

    get isOpen() {
        return this.module < TeacherData.OPEN_MODULES;
    }

    // The name, when this is for one student
    get onlyStudent() {
        const { audience, picked } = this.form;
        return audience === "pick" && picked.length === 1 ? picked[0] : null;
    }

    update(changes) {
        this.form = { ...this.form, ...changes };
        this.setError("");
        this.render();
    }

    // Readings and lessons are lists, one per lesson. Games and quiz are just on or off.
    togglePart(part, lesson) {
        const value = this.form[part];
        const isList = Array.isArray(value);
        this.update({ [part]: isList ? value.map((isOn, index) => (index === lesson ? !isOn : isOn)) : !value });
    }

    setAudience(audience) {
        if (audience === "pick") {
            this.openPicker();
        } else if (this.studentsFor(audience).length > 0) {
            this.update({ audience });
        }
    }

    studentsFor(audience) {
        const isIncluded = {
            all: () => true,
            unfinished: (student) => student.modulesDone <= this.module,
            help: (student) => student.needsHelp,
            pick: (student) => this.form.picked.includes(student.name)
        };
        return (this.app.students || []).filter(isIncluded[audience]);
    }

    // ---------- assigning

    findMistake(students) {
        const { readingsDue, restDue } = this.form;
        const hasReadings = Assignment.hasReadings(this.form);
        const hasRest = Assignment.hasRest(this.form);
        const today = SchoolCalendar.today();

        if (!hasReadings && !hasRest) {
            return "Pick at least one part.";
        }
        if (students.length === 0) {
            return "Nobody is in that group. Pick another one.";
        }
        if ((hasReadings && !readingsDue) || (hasRest && !restDue)) {
            return "Pick a due date.";
        }
        if ((hasReadings && readingsDue < today) || (hasRest && restDue < today)) {
            return "That date already passed.";
        }
        if (hasReadings && hasRest && readingsDue > restDue) {
            return "Readings come before the rest, so they need to be due first.";
        }
        return null;
    }

    submit() {
        const students = this.studentsFor(this.form.audience);
        const mistake = this.findMistake(students);
        if (mistake) {
            this.setError(mistake);
            return;
        }
        const { module, form, editing } = this;
        this.reset();
        this.app.saveWork(module, form, students, editing);
    }

    setError(text) {
        this.setText(".error", text);
    }

    // ---------- popups

    openPicker() {
        this.update({ audience: "pick" });
        this.app.say("Pick me. Pick me.");
        this.app.popup.open({
            title: "Pick students",
            text: this.pickedText(),
            closeLabel: "Done",
            body: `<div class="student-picker">${this.app.students.map((student) => this.pickerHtml(student)).join("")}</div>`,
            returnTo: '[data-audience="pick"]',
            actions: { pick: (button) => this.togglePicked(button) },
            onClose: () => {
                if (this.form.picked.length === 0) {
                    this.update({ audience: "all" });
                }
            }
        });
    }

    pickerHtml(student) {
        const isPicked = this.form.picked.includes(student.name);
        const help = student.needsHelp ? "student-picker__item--help" : "";
        return `<button type="button" class="${help}" data-action="pick" data-student="${student.name}" aria-pressed="${isPicked}">${student.name}</button>`;
    }

    togglePicked(button) {
        const name = button.dataset.student;
        const isPicked = this.form.picked.includes(name);
        this.update({ picked: isPicked ? this.form.picked.filter((other) => other !== name) : [...this.form.picked, name] });
        button.setAttribute("aria-pressed", !isPicked);
        this.app.popup.text.textContent = this.pickedText();
    }

    pickedText() {
        const count = this.form.picked.length;
        return count > 0 ? `${Words.students(count)} picked.` : "Tap one name or as many as you want.";
    }

    openReading(index) {
        const reading = this.readings[index];
        this.app.say("It says I can be wrong. Typo.");
        this.app.popup.open({
            title: reading.title,
            text: `Written for this lesson. About ${reading.minutes} ${reading.minutes === 1 ? "minute" : "minutes"}.`,
            body: `<div class="reading-text">${reading.parts.map((part) => this.readingPartHtml(part)).join("")}</div>`,
            returnTo: `[data-reading="${index}"]`
        });
    }

    readingPartHtml({ title, text, word }) {
        const paragraphs = text.map((paragraph) => `<p>${paragraph}</p>`).join("");
        const meaning = word ? `<p class="reading-text__word"><b>${word.name}:</b> ${word.meaning}</p>` : "";
        return `<div><h3>${title}</h3>${paragraphs}${meaning}</div>`;
    }

    // ---------- drawing

    get readings() {
        return Readings.MODULES[this.module];
    }

    render() {
        const module = TeacherData.MODULES[this.module];
        this.fill(".module-list", TeacherData.MODULES.map((item, index) => this.moduleHtml(item, index)).join(""));
        this.setText('[data-text="module"]', module.name);
        this.setText('[data-text="about"]', module.about);
        this.setShown('[data-when="open"]', this.isOpen);
        this.setShown('[data-when="soon"]', !this.isOpen);
        if (!this.isOpen) {
            return;
        }

        this.find("a.button").href = `module-${this.module + 1}.html`;
        this.fill(".parts__lessons", this.readings.map((reading, lesson) => this.lessonHtml(reading, lesson)).join(""));
        this.fill(".parts__extras", [
            this.extraHtml("games", module.games.length > 1 ? "Games" : "Game", Words.list(module.games)),
            this.extraHtml("quiz", "Quiz", "10 questions, 7 to pass")
        ].join(""));
        this.fill(".choices", this.audienceHtml());
        this.renderDates();
        this.setText('[data-text="note-label"]', this.onlyStudent ? `Note to ${this.onlyStudent}` : "Note to students");
        this.setText(".assign__submit", this.submitLabel());
    }

    submitLabel() {
        if (this.editing) {
            return "Save changes";
        }
        return this.onlyStudent ? `Assign to ${this.onlyStudent}` : "Assign it";
    }

    renderDates() {
        const hasReadings = Assignment.hasReadings(this.form);
        this.setShown('[data-due="readings"]', hasReadings);
        this.setShown('[data-due="rest"]', Assignment.hasRest(this.form));
        this.setText('[data-text="rest-label"]', hasReadings ? "The rest due" : "Due");
        ["readingsDue", "restDue"].forEach((name) => {
            const input = this.find(`[name="${name}"]`);
            input.min = SchoolCalendar.today();
            input.value = this.form[name];
        });
    }

    moduleHtml(module, index) {
        const count = this.app.assignments.filter((assignment) => assignment.module === index).length;
        const classes = [];
        let status = "";

        if (index >= TeacherData.OPEN_MODULES) {
            classes.push("module-list__item--soon");
            status = "Coming soon";
        } else if (count > 0) {
            classes.push("module-list__item--assigned");
            status = count > 1 ? `Assigned ${count} times` : "Assigned";
        } else if (this.app.students) {
            const finished = this.app.students.filter((student) => student.modulesDone > index).length;
            status = `${finished} of ${this.app.students.length} finished it`;
        }
        return `
            <button type="button" class="${classes.join(" ")}" data-module="${index}" aria-pressed="${index === this.module}">
                <b>${index + 1}</b>
                <span>${module.name}</span>
                <em>${status}</em>
            </button>`;
    }

    lessonHtml(reading, lesson) {
        return `
            <div class="parts__row">
                <div>
                    <b>${lesson + 1}. ${reading.title}</b>
                    <button type="button" class="text-link" data-reading="${lesson}" aria-label="Read the Lesson ${lesson + 1} reading">Read it, ${reading.minutes} min</button>
                </div>
                ${this.checkboxHtml("readings", "Reading", lesson)}
                ${this.checkboxHtml("lessons", "Lesson", lesson)}
            </div>`;
    }

    checkboxHtml(part, label, lesson) {
        const isOn = this.form[part][lesson];
        return `<button type="button" class="checkbox" role="checkbox" aria-checked="${isOn}" aria-label="${label} ${lesson + 1}" data-part="${part}" data-lesson="${lesson}">${this.checkHtml(isOn)}</button>`;
    }

    extraHtml(part, title, text) {
        const isOn = this.form[part];
        return `
            <button type="button" class="extra-part" role="checkbox" aria-checked="${isOn}" data-part="${part}">
                <i>${this.checkHtml(isOn)}</i>
                <span><b>${title}</b>${text}</span>
            </button>`;
    }

    checkHtml(isOn) {
        return isOn ? '<svg viewBox="0 0 12 12" aria-hidden="true"><use href="#check"></use></svg>' : "";
    }

    audienceHtml() {
        const { audience, picked } = this.form;
        const buttons = Object.entries(AssignScreen.AUDIENCES).map(([name, label]) => {
            const count = this.studentsFor(name).length;
            return `<button type="button" data-audience="${name}" aria-pressed="${audience === name}" aria-disabled="${count === 0}">${label} (${count})</button>`;
        });
        const hasPicked = audience === "pick" && picked.length > 0;
        const label = hasPicked ? `${Words.shortList(picked, 3, 2)} (change)` : "Pick students";
        return `${buttons.join("")}<button type="button" data-audience="pick" aria-pressed="${audience === "pick"}">${label}</button>`;
    }
}
