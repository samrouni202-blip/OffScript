const spinGame = new SpinGame();

// What is in Module 3 and in what order. The shared module page reads everything from here.
class PromptingModule {
    constructor() {
        this.steps = [
            ...lessons.map((lesson, index) => this.lessonStep(lesson, index)),
            this.gameStep(),
            { name: "Quiz", title: "Module quiz", xp: 20, open: openQuiz }
        ];
    }

    lessonStep(lesson, index) {
        return { name: `Lesson ${index + 1}`, title: lesson.title, lesson: index, open: openLesson, next: nextScreen };
    }

    // One game here instead of two, so it pays more XP
    gameStep() {
        return {
            name: "Game",
            title: "Spin the SCRIPT",
            xp: 38,
            open: () => spinGame.open(),
            next: () => spinGame.next(),
            leave: () => spinGame.leave(),
            reset: () => spinGame.reset()
        };
    }

    stats() {
        const { points, complete } = spinGame.best;
        return [
            [points, "points in the game"],
            [`${complete} of ${SpinGame.ROUNDS}`, "complete prompts"]
        ];
    }
}

const course = new PromptingModule();
