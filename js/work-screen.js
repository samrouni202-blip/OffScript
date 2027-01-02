// Everything that's been assigned, who turned it in and who still owes it.
class WorkScreen extends BaseScreen {
    constructor(app) {
        super(app, "work");
        this.removed = null;
    }

    start() {
        super.start();
        this.listen("[data-student]", (button) => this.app.openStudentByName(button.dataset.student));
    }

    get actions() {
        return {
            undo: () => this.undo(),
            skip: () => this.skipToDueDates(),
            change: (button) => this.app.editWork(this.assignmentFor(button)),
            remove: (button) => this.remove(this.assignmentFor(button)),
            remind: (button) => this.remind(this.assignmentFor(button)),
            "more-time": (button) => this.giveMoreTime(this.assignmentFor(button))
        };
    }

    assignmentFor(button) {
        const id = Number(button.closest("[data-id]").dataset.id);
        return this.app.assignments.find((assignment) => assignment.id === id);
    }

    remove(assignment) {
        this.removed = { assignment, index: this.app.assignments.indexOf(assignment) };
        this.app.assignments.splice(this.removed.index, 1);
        this.app.say("Gone. You did not hear it from me.");
        this.app.render();
        this.focus('[data-action="undo"]');
    }

    undo() {
        this.app.assignments.splice(this.removed.index, 0, this.removed.assignment);
        this.removed = null;
        this.app.say("Oh. It is back.");
        this.app.render();
    }

    remind(assignment) {
        if (assignment.isReminded) {
            return;
        }
        assignment.remind();
        this.app.say("I reminded them. I said it was due in June.");
        this.render();
    }

    giveMoreTime(assignment) {
        assignment.giveMoreTime();
        this.app.say("More time? In computer years that is forever.");
        this.render();
    }

    skipToDueDates() {
        this.app.assignments.forEach((assignment) => assignment.skipToDueDate());
        this.removed = null;
        this.app.say("Everyone did it! I did not look, but I can feel it.");
        this.render();
    }

    render() {
        const { assignments } = this.app;
        this.setShown(".undo-bar", this.removed !== null);
        if (this.removed) {
            this.setText(".undo-bar span", `Removed ${this.removed.assignment.moduleName}.`);
        }
        this.setShown(".empty-state", assignments.length === 0);
        this.setShown(".work-list", assignments.length > 0);
        this.setShown(".skip-bar", assignments.some((assignment) => !assignment.isPastDue));
        this.fill(".work-list", assignments.map((assignment) => this.assignmentHtml(assignment)).join(""));
    }

    assignmentHtml(assignment) {
        const { id, moduleName, audienceText, form } = assignment;
        return `
            <section class="panel work" data-id="${id}">
                <div class="work__header">
                    <div>
                        <h2>${moduleName}</h2>
                        <p>For ${audienceText}.</p>
                    </div>
                    <div class="button-row">
                        <button type="button" class="button" data-action="change" aria-label="Change ${moduleName}">Change</button>
                        <button type="button" class="button" data-action="remove" aria-label="Remove ${moduleName}">Remove</button>
                    </div>
                </div>
                ${assignment.rows.map((row) => this.rowHtml(assignment, row)).join("")}
                ${form.note ? `<p class="work__note">Your note: ${Words.escape(form.note)}</p>` : ""}
                ${this.remindersHtml(assignment)}
            </section>`;
    }

    rowHtml(assignment, row) {
        const total = assignment.names.length;
        const done = assignment.doneCount(row);
        return `
            <div class="work__row">
                <div><b>${row.label}</b><span>${assignment.isPastDue ? "Was due" : "Due"} ${SchoolCalendar.format(row.due)}</span></div>
                ${BaseScreen.meterHtml((done / total) * 100)}
                <em>${total === 1 ? this.oneStudentStatus(assignment, done) : `${done} of ${total} done`}</em>
                ${total > 1 && assignment.isPastDue ? this.missingHtml(row.late) : ""}
            </div>`;
    }

    oneStudentStatus(assignment, done) {
        if (done === 1) {
            return "Turned in";
        }
        return assignment.isPastDue ? "Missing" : "Not yet";
    }

    missingHtml(names) {
        if (names.length === 0) {
            return "<p>Everyone turned it in.</p>";
        }
        const buttons = names.map((name) => `<button type="button" data-student="${name}">${name}</button>`);
        return `<div class="missing"><span>Still missing</span>${buttons.join("")}</div>`;
    }

    remindersHtml(assignment) {
        const names = assignment.missingNames;
        if (!assignment.isPastDue || names.length === 0) {
            return "";
        }
        const remindLabel = names.length === 1 ? `Remind ${names[0]}` : `Remind all ${names.length}`;
        return `
            <div class="button-row work__reminders">
                <button type="button" class="button ${assignment.isReminded ? "button--sent" : "button--main"}" data-action="remind">${assignment.isReminded ? "Reminder sent" : remindLabel}</button>
                <button type="button" class="button" data-action="more-time">Give ${Assignment.EXTRA_DAYS} more school days</button>
            </div>`;
    }
}
