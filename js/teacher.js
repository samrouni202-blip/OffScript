// Owns the class and the assigned work, and decides which screen is showing.
class TeacherApp {
    static CLASS_LINES = [
        "They all got 140 percent. I did the math myself.",
        "Great class. I taught them everything they had to unlearn.",
        "New class, who dis. I already graded them.",
        "These charts are wrong. I am never caught."
    ];

    static STUDENT_LINES = [
        (name) => `${name}? We are basically best friends.`,
        (name) => `${name} caught me once. It was a trap I set on purpose.`,
        (name) => `I wrote ${name} a report card. It rhymes.`,
        (name) => `${name} asked for a source. Rude.`
    ];

    constructor() {
        this.page = document.querySelector(".page");
        this.tabs = document.querySelector(".tabs");
        this.logoutButton = document.querySelector(".button--logout");
        this.classesMade = 0;
        this.clear();

        this.popup = new Popup();
        this.projector = new Projector(this);
        this.login = new LoginScreen(this);
        this.classroom = new ClassScreen(this);
        this.questions = new QuestionScreen(this);
        this.plans = new PlanScreen(this);
        this.assign = new AssignScreen(this);
        this.work = new WorkScreen(this);
        this.studentPage = new StudentScreen(this);
        this.screens = [this.login, this.classroom, this.questions, this.plans, this.assign, this.work, this.studentPage];
    }

    start() {
        [this.popup, this.projector, ...this.screens].forEach((part) => part.start());
        this.logoutButton.addEventListener("click", () => this.logOut());
        this.page.addEventListener("click", (event) => {
            const button = event.target.closest("[data-view]");
            if (button) {
                this.openTab(button.dataset.view);
            }
        });
        this.say(LoginScreen.MODES.returning.line);
        this.render();
    }

    // picked is the position of the student being looked at, or null
    clear() {
        this.view = "login";
        this.teacherName = "";
        this.students = null;
        this.missed = [];
        this.assignments = [];
        this.nextId = 1;
        this.picked = null;
    }

    get student() {
        return this.students === null || this.picked === null ? null : this.students[this.picked];
    }

    // ---------- logging in and out

    logIn(teacherName) {
        this.teacherName = teacherName;
        this.say("I can grade a whole class in one second. Do not check.");
        this.show("class");
        this.classroom.focus('.start [data-action="make-class"]');
    }

    logOut() {
        this.clear();
        this.classroom.reset();
        this.plans.reset();
        this.assign.reset();
        this.work.removed = null;
        this.login.reset();
        this.say("Leaving? I will watch the class. What could go wrong.");
        this.show("login");
        this.login.focus("#teacher-email");
    }

    // ---------- moving around

    show(view) {
        this.view = view;
        this.render();
        window.scrollTo(0, 0);
    }

    openTab(view) {
        if (view === "assign") {
            this.openAssign(this.assign.module, this.assign.keptChoices());
            return;
        }
        if (view === "plans") {
            this.openPlan();
            return;
        }
        if (view === "questions") {
            this.questions.selected = 0;
        }
        this.say(this.tabLine(view));
        this.show(view);
    }

    tabLine(view) {
        if (view === "work") {
            return this.assignments.length > 0 ? "I did all of these already. Do not open them." : "Nothing due. My favorite kind of class.";
        }
        return view === "questions" ? "I missed all of these too. On purpose." : "Everyone is still an A plus to me.";
    }

    openPlan(module) {
        this.plans.open(module);
        this.say("My plan has one step. Ask me.");
        this.show("plans");
    }

    openAssign(module, choices) {
        this.assign.open(module, choices);
        this.show("assign");
        this.assign.scrollToPanel(".assign__panel");
    }

    // ---------- the class

    makeClass() {
        this.students = ClassMaker.make();
        this.missed = ClassMaker.missedQuestions(this.students);
        this.assignments = [];
        this.picked = null;
        this.questions.selected = 0;
        this.assign.reset();
        this.work.removed = null;
        this.say(TeacherApp.CLASS_LINES[this.classesMade % TeacherApp.CLASS_LINES.length]);
        this.classesMade += 1;
        this.render();
    }

    // Goes around in a circle, so Next on the last student opens the first
    openStudent(index) {
        this.picked = (index + this.students.length) % this.students.length;
        this.studentPage.tab = this.view === "student" ? this.studentPage.tab : "scores";
        this.say(TeacherApp.STUDENT_LINES[this.picked % TeacherApp.STUDENT_LINES.length](this.student.name));
        this.show("student");
        this.studentPage.focus(".student__name");
    }

    openStudentByName(name) {
        this.openStudent(this.students.findIndex((student) => student.name === name));
    }

    // ---------- assigned work

    hasWork(students) {
        return students.every((student) => this.assignments.some((assignment) => assignment.names.includes(student.name)));
    }

    // Without a module, this picks the next one the student hasn't finished
    assignTo(students, module = Math.min(students[0].modulesDone, TeacherData.OPEN_MODULES - 1), choices = {}) {
        this.openAssign(module, { audience: "pick", picked: Assignment.namesOf(students), ...choices });
    }

    // One lesson with its reading, then the quiz again
    assignLesson(student, { module, lesson }) {
        const onlyThisLesson = TeacherData.QUESTIONS_PER_LESSON.map((count, index) => index === lesson);
        this.assignTo([student], module, { readings: onlyThisLesson, lessons: onlyThisLesson, games: false, quiz: true });
    }

    editWork(assignment) {
        this.assign.edit(assignment);
        this.show("assign");
    }

    saveWork(module, form, students, editing) {
        if (editing) {
            const index = this.assignments.indexOf(editing);
            this.assignments[index] = new Assignment(editing.id, module, form, students);
        } else {
            this.assignments.unshift(new Assignment(this.nextId, module, form, students));
            this.nextId += 1;
        }
        this.work.removed = null;
        this.say(students.length === 1
            ? `I told ${students[0].name} it was optional. It is not? Oh.`
            : "Assigned. I told them it was optional. It is not? Oh.");
        this.show("work");
        this.work.focus('[data-action="skip"]');
    }

    // ---------- SCRIPT and drawing

    // Every screen has its own SCRIPT, and they all say the same thing
    say(line) {
        this.page.querySelectorAll(".script-says p").forEach((bubble) => {
            bubble.textContent = line;
        });
    }

    sayAbout(student) {
        const line = TeacherApp.STUDENT_LINES[this.picked % TeacherApp.STUDENT_LINES.length];
        this.say(student.modulesDone > 0 ? line(student.name) : `${student.name} has not met me yet. Sad.`);
    }

    render() {
        const isLoggedIn = this.view !== "login";
        this.tabs.hidden = !isLoggedIn || this.students === null;
        this.logoutButton.hidden = !isLoggedIn;
        this.renderTabs();
        this.screens.forEach((screen) => {
            screen.element.hidden = screen.name !== this.view;
        });
        this.screens.find((screen) => screen.name === this.view).render();
    }

    renderTabs() {
        // A student's page belongs to the class tab
        const current = this.view === "student" ? "class" : this.view;
        this.tabs.querySelectorAll("[data-view]").forEach((tab) => {
            if (tab.dataset.view === current) {
                tab.setAttribute("aria-current", "page");
            } else {
                tab.removeAttribute("aria-current");
            }
        });
        const count = this.assignments.length;
        this.tabs.querySelector('[data-view="work"]').textContent = count > 0 ? `Assigned (${count})` : "Assigned";
    }
}

new TeacherApp().start();
