// What every screen has in common: finding its parts, filling them in and handling clicks.
class BaseScreen {
    static NARROW = 1050;

    constructor(app, name) {
        this.app = app;
        this.name = name;
        this.element = document.querySelector(`[data-name="${name}"]`);
    }

    // Most screens have one button per job, marked with data-action
    start() {
        this.listen("[data-action]", (button) => this.actions[button.dataset.action](button));
    }

    get actions() {
        return {};
    }

    find(selector) {
        return this.element.querySelector(selector);
    }

    setText(selector, text) {
        this.find(selector).textContent = text;
    }

    setShown(selector, isShown) {
        this.element.querySelectorAll(selector).forEach((part) => {
            part.hidden = !isShown;
        });
    }

    // Marks the picked button in a row, for example setPressed("layout", "grades")
    setPressed(key, value) {
        this.element.querySelectorAll(`[data-${key}]`).forEach((button) => {
            button.setAttribute("aria-pressed", button.dataset[key] === String(value));
        });
    }

    listen(selector, action) {
        this.element.addEventListener("click", (event) => {
            const button = event.target.closest(selector);
            if (button) {
                action(button);
            }
        });
    }

    // Redrawing removes the button that was just pressed, so focus goes to the one that took its place
    fill(selector, html) {
        const box = this.find(selector);
        const focused = [...box.querySelectorAll("button")].indexOf(document.activeElement);
        box.innerHTML = html;
        if (focused >= 0) {
            const buttons = box.querySelectorAll("button");
            if (buttons[focused]) {
                buttons[focused].focus({ preventScroll: true });
            }
        }
    }

    focus(selector) {
        const part = this.find(selector);
        if (part) {
            part.focus({ preventScroll: true });
        }
    }

    // On a phone the panel can be far below what was tapped
    scrollToPanel(selector) {
        if (window.innerWidth <= BaseScreen.NARROW) {
            this.find(selector).scrollIntoView({ block: "start" });
        }
    }

    static numberHtml(value, label) {
        return `<div><b>${value}</b><span>${label}</span></div>`;
    }

    static meterHtml(percent) {
        return `<div class="meter"><i style="width: ${percent}%"></i></div>`;
    }
}
