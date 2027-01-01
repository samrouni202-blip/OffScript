// Invents a class of 24 students, so anyone can try the teacher side without real names or grades.
class ClassMaker {
    static SIZE = 24;
    static STRUGGLING = 3;
    static COLORS = 6;
    static GROUPS = 6;

    // Two desks that never start, so there is always someone to follow up with
    static NEVER_STARTED = [5, 16];

    static RECENT = ["Today", "Yesterday", "2 days ago"];
    static A_WHILE_AGO = ["2 days ago", "3 days ago", "Last week"];

    static make() {
        const names = ClassMaker.shuffle(TeacherData.NAMES).slice(0, ClassMaker.SIZE);
        const struggling = ClassMaker.shuffle(names).slice(0, ClassMaker.STRUGGLING);
        const pace = ClassMaker.between(1.5, 2.1);
        const difficulty = Array.from({ length: TeacherData.OPEN_MODULES }, () => ClassMaker.between(-8, 18));

        return names.map((name, index) => {
            const isStruggling = struggling.includes(name);
            const skill = isStruggling ? ClassMaker.between(38, 50) : ClassMaker.between(66, 92);
            const modulesDone = ClassMaker.NEVER_STARTED.includes(index) ? 0 : ClassMaker.modulesDone(pace, isStruggling);
            return ClassMaker.makeStudent(name, skill, modulesDone, difficulty);
        });
    }

    static makeStudent(name, skill, modulesDone, difficulty) {
        const scores = difficulty.slice(0, modulesDone).map((hard) => {
            const score = skill - hard + ClassMaker.between(-8, 8);
            return ClassMaker.clamp(Math.round(score / 5) * 5, 15, 100);
        });
        const student = new Student({
            name,
            scores,
            quizzes: scores.map((score) => ClassMaker.makeQuiz(score)),
            lessonsStarted: modulesDone < TeacherData.OPEN_MODULES ? Math.floor(Math.random() * 3) : 0,
            lastSeen: null,
            color: Math.floor(Math.random() * ClassMaker.COLORS) + 1
        });
        student.lastSeen = ClassMaker.pick(student.needsHelp ? ClassMaker.A_WHILE_AGO : ClassMaker.RECENT);
        return student;
    }

    static modulesDone(pace, isStruggling) {
        const luck = (Math.random() + Math.random() - 1) * 2.1;
        const modules = Math.round(pace + luck - (isStruggling ? 0.4 : 0));
        return ClassMaker.clamp(modules, isStruggling ? 1 : 0, TeacherData.OPEN_MODULES);
    }

    // Quiz scores follow the game score, with some luck either way
    static makeQuiz(score) {
        const right = TeacherData.QUESTIONS_PER_LESSON.map((count) => {
            const chance = ClassMaker.clamp((score + ClassMaker.between(0, 24)) / 100, 0.2, 0.97);
            return Array.from({ length: count }).filter(() => Math.random() < chance).length;
        });
        const total = right.reduce((sum, count) => sum + count, 0);
        if (total >= 7) {
            return { right, tries: 1 };
        }
        return { right, tries: total >= 5 ? 2 : ClassMaker.pick([2, 3]) };
    }

    // The five quiz questions this class missed most, worst first
    static missedQuestions(students) {
        return TeacherData.QUESTIONS
            .map((question) => ClassMaker.countAnswers(question, students))
            .filter((result) => result.asked >= 4)
            .sort((a, b) => b.missed / b.asked - a.missed / a.asked)
            .slice(0, 5);
    }

    // counts lines up with question.answers, and the first answer is the right one
    static countAnswers(question, students) {
        // A quiz shows 10 of its 14 questions, so not everyone gets this one
        const asked = Math.round((students.filter((student) => student.modulesDone > question.module).length * 10) / 14);
        const missShare = question.hard + ClassMaker.between(-0.12, 0.12);
        const missed = Math.max(1, Math.min(asked - 1, Math.round(asked * missShare)));
        const fooled = Math.ceil(missed * 0.75);
        const counts = [asked - missed, missed - fooled, missed - fooled];
        counts[question.favoriteWrong] = fooled;
        return { question, asked, missed, counts };
    }

    // Deals students out from highest to lowest score, so every group gets a mix
    static makeGroups(students) {
        const sorted = [...students].sort((a, b) => (b.caughtPercent || 0) - (a.caughtPercent || 0));
        const groups = Array.from({ length: ClassMaker.GROUPS }, () => []);
        for (let start = 0; start < sorted.length; start += ClassMaker.GROUPS) {
            const row = ClassMaker.shuffle(sorted.slice(start, start + ClassMaker.GROUPS));
            row.forEach((student, index) => groups[index].push(student.name));
        }
        return groups;
    }

    static shuffle(items) {
        const shuffled = [...items];
        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const other = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
        }
        return shuffled;
    }

    static pick(items) {
        return items[Math.floor(Math.random() * items.length)];
    }

    static between(low, high) {
        return low + Math.random() * (high - low);
    }

    static clamp(number, low, high) {
        return Math.max(low, Math.min(high, number));
    }
}
