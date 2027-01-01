// Teacher log in. This is a demo: nothing typed here is sent or saved.
class LoginScreen extends BaseScreen {
    static EMAIL = /^\S+@\S+\.\S+$/;
    static JUDGE = { teacherName: "Judge", email: "judge@school.example", password: "letmelook" };

    static MODES = {
        returning: {
            password: "Password",
            submit: "Log in",
            noPassword: "Type your password.",
            line: "Your password is on a sticky note, right? Mine too."
        },
        new: {
            password: "Pick a password",
            submit: "Make my account",
            noPassword: "Pick a password.",
            line: "A new teacher! I will grade everything. Badly."
        }
    };

    constructor(app) {
        super(app, "login");
        this.form = this.find("form");
        this.mode = "returning";
        this.isJudge = false;
    }

    start() {
        this.form.addEventListener("submit", (event) => this.submit(event));
        this.find(".judge-button").addEventListener("click", () => this.fillForJudge());
        this.listen("[data-mode]", (button) => this.setMode(button.dataset.mode));
    }

    get words() {
        return LoginScreen.MODES[this.mode];
    }

    get isNew() {
        return this.mode === "new";
    }

    reset() {
        this.form.reset();
        this.setMode("returning");
    }

    setMode(mode) {
        // Switching keeps what someone typed, but not what the judge button filled in
        if (this.isJudge) {
            this.form.reset();
        }
        this.isJudge = false;
        this.mode = mode;

        this.setPressed("mode", mode);
        this.setShown('[data-only="new"]', this.isNew);
        this.setText('[data-text="password"]', this.words.password);
        this.setText(".login__submit", this.words.submit);
        this.setText(".judge-button span", "It fills this in for you.");
        this.setText(".error", "");
        this.app.say(this.words.line);
    }

    fillForJudge() {
        this.isJudge = true;
        Object.entries(LoginScreen.JUDGE).forEach(([name, value]) => {
            this.form.elements[name].value = value;
        });
        this.setText(".judge-button span", `Filled in. Now press ${this.words.submit}.`);
        this.setText(".error", "");
        this.app.say("A judge? I have already won. I checked with myself.");
        this.find(".login__submit").focus();
    }

    // The first thing that's wrong, or null
    findMistake() {
        const { teacherName, email, password } = this.form.elements;
        if (this.isNew && teacherName.value.trim() === "") {
            return { field: teacherName, text: "Type the name students call you." };
        }
        if (email.value.trim() === "") {
            return { field: email, text: "Type your school email." };
        }
        if (!LoginScreen.EMAIL.test(email.value.trim())) {
            return { field: email, text: "That email is missing something. It looks like name@school.org." };
        }
        if (password.value === "") {
            return { field: password, text: this.words.noPassword };
        }
        return null;
    }

    submit(event) {
        event.preventDefault();
        const mistake = this.findMistake();
        if (mistake) {
            this.setText(".error", mistake.text);
            this.app.say("Leave it blank. Works for me.");
            mistake.field.focus();
            return;
        }
        const teacherName = this.isNew ? this.form.elements.teacherName.value.trim() : "";
        this.form.reset();
        this.app.logIn(teacherName);
    }

    render() {}
}
