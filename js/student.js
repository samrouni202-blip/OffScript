// One student and everything that can be worked out from their scores.
class Student {
    static NEEDS_HELP_BELOW = 55;
    static XP_PER_MODULE = 140;
    static XP_PER_LESSON = 28;

    // scores: how often they caught SCRIPT, one percent per finished module
    // quizzes: { right: [lesson 1, lesson 2, lesson 3], tries }, one per finished module
    constructor({ name, scores, quizzes, lessonsStarted, lastSeen, color }) {
        this.name = name;
        this.scores = scores;
        this.quizzes = quizzes;
        this.lessonsStarted = lessonsStarted;
        this.lastSeen = lastSeen;
        this.color = color;
    }

    static average(numbers) {
        if (numbers.length === 0) {
            return null;
        }
        return numbers.reduce((total, number) => total + number, 0) / numbers.length;
    }

    get modulesDone() {
        return this.scores.length;
    }

    get hasFinishedAll() {
        return this.modulesDone === TeacherData.OPEN_MODULES;
    }

    // null until the first module is done
    get caughtPercent() {
        return this.modulesDone === 0 ? null : Math.round(Student.average(this.scores));
    }

    get needsHelp() {
        return this.modulesDone === 0 || this.caughtPercent < Student.NEEDS_HELP_BELOW;
    }

    get quizAverage() {
        return this.modulesDone === 0 ? null : Math.round(Student.average(this.quizScores) * 10) / 10;
    }

    get quizScores() {
        return this.quizzes.map((quiz) => quiz.right.reduce((total, right) => total + right, 0));
    }

    get xp() {
        return this.modulesDone * Student.XP_PER_MODULE + this.lessonsStarted * Student.XP_PER_LESSON;
    }

    get rankName() {
        return TeacherData.RANKS.filter((rank) => this.xp >= rank.xp).pop().name;
    }

    get bestModule() {
        return this.scores.indexOf(Math.max(...this.scores));
    }

    get lowestModule() {
        return this.scores.indexOf(Math.min(...this.scores));
    }

    // The lesson to practice next, or null if they got every quiz question right
    get weakestLesson() {
        let weakest = null;
        this.quizzes.forEach((quiz, module) => {
            quiz.right.forEach((right, lesson) => {
                const total = TeacherData.QUESTIONS_PER_LESSON[lesson];
                const share = right / total;
                if (share < 1 && (weakest === null || share < weakest.share)) {
                    weakest = { module, lesson, right, total, share };
                }
            });
        });
        return weakest;
    }

    get face() {
        if (this.needsHelp) {
            return "#face-stuck";
        }
        return this.caughtPercent >= 80 ? "#face-great" : "#face-okay";
    }
}
