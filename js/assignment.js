// Work given to some or all of the class, and who has turned it in.
class Assignment {
    static LESSONS = 3;
    static EXTRA_DAYS = 2;

    // How likely a student is to hand it in on time
    static ON_TIME = { readings: 0.88, rest: 0.93, needsHelp: 0.45 };

    // The choices the assign form starts with
    static blankForm() {
        const today = SchoolCalendar.today();
        return {
            readings: [true, true, true],
            lessons: [true, true, true],
            games: true,
            quiz: true,
            audience: "all",
            picked: [],
            readingsDue: SchoolCalendar.addSchoolDays(today, 3),
            restDue: SchoolCalendar.addSchoolDays(today, 5),
            note: ""
        };
    }

    constructor(id, module, form, students) {
        this.id = id;
        this.module = module;
        this.form = { ...form, readings: [...form.readings], lessons: [...form.lessons], picked: [...form.picked] };
        this.names = students.map((student) => student.name);
        this.isPastDue = false;
        this.isReminded = false;

        // Work given to students by name is new practice, so finishing the module earlier doesn't count
        this.finishedEarly = form.audience === "pick" ? [] : Assignment.namesOf(students.filter((student) => student.modulesDone > module));

        // Decided once, so it doesn't change while the teacher is looking at it
        this.lateReadings = Assignment.pickLate(students, Assignment.ON_TIME.readings);
        this.lateRest = Assignment.pickLate(students, Assignment.ON_TIME.rest).filter((name) => !this.finishedEarly.includes(name));
    }

    static namesOf(students) {
        return students.map((student) => student.name);
    }

    static pickLate(students, onTime) {
        const late = students.filter((student) => Math.random() > (student.needsHelp ? Assignment.ON_TIME.needsHelp : onTime));
        return Assignment.namesOf(late);
    }

    // "All readings", "Reading 2" or "Readings 1 and 3"
    static describe(chosen, one, many) {
        const numbers = chosen.map((isChosen, index) => (isChosen ? index + 1 : null)).filter((number) => number !== null);
        if (numbers.length === 0) {
            return "";
        }
        if (numbers.length === chosen.length) {
            return `All ${many.toLowerCase()}`;
        }
        return numbers.length === 1 ? `${one} ${numbers[0]}` : `${many} ${Words.list(numbers)}`;
    }

    static hasReadings(form) {
        return form.readings.includes(true);
    }

    static hasRest(form) {
        return form.lessons.includes(true) || form.games || form.quiz;
    }

    get moduleName() {
        return TeacherData.MODULES[this.module].name;
    }

    get restLabel() {
        const { games } = TeacherData.MODULES[this.module];
        const parts = [
            Assignment.describe(this.form.lessons, "Lesson", "Lessons"),
            this.form.games ? (games.length > 1 ? "games" : "game") : "",
            this.form.quiz ? "quiz" : ""
        ];
        return Words.capitalize(Words.list(parts.filter((part) => part !== "")));
    }

    // Up to two rows: readings are due before everything else
    get rows() {
        const rows = [];
        if (Assignment.hasReadings(this.form)) {
            rows.push({
                label: Assignment.describe(this.form.readings, "Reading", "Readings"),
                due: this.form.readingsDue,
                late: this.lateReadings,
                finishedEarly: []
            });
        }
        if (Assignment.hasRest(this.form)) {
            rows.push({ label: this.restLabel, due: this.form.restDue, late: this.lateRest, finishedEarly: this.finishedEarly });
        }
        return rows;
    }

    doneCount(row) {
        return this.isPastDue ? this.names.length - row.late.length : row.finishedEarly.length;
    }

    get missingNames() {
        return [...new Set(this.rows.flatMap((row) => row.late))];
    }

    get audienceText() {
        const count = this.names.length;
        const texts = {
            all: "the whole class",
            pick: Words.shortList(this.names, 8),
            unfinished: `${Words.students(count)} who had not finished it`,
            help: `${Words.students(count)} who ${count === 1 ? "needs" : "need"} help`
        };
        return texts[this.form.audience];
    }

    remind() {
        this.isReminded = true;
    }

    skipToDueDate() {
        this.isPastDue = true;
    }

    // Some students catch up with the extra time, some don't
    giveMoreTime() {
        const stillLate = (names) => names.filter(() => Math.random() < 0.4);
        this.form.readingsDue = SchoolCalendar.addSchoolDays(this.form.readingsDue, Assignment.EXTRA_DAYS);
        this.form.restDue = SchoolCalendar.addSchoolDays(this.form.restDue, Assignment.EXTRA_DAYS);
        this.lateReadings = stillLate(this.lateReadings);
        this.lateRest = stillLate(this.lateRest);
        this.isPastDue = false;
        this.isReminded = false;
    }

    // "done", "missing" or "waiting" for one student on one row
    statusFor(name, row) {
        if (row.finishedEarly.includes(name) || (this.isPastDue && !row.late.includes(name))) {
            return "done";
        }
        return this.isPastDue ? "missing" : "waiting";
    }
}
