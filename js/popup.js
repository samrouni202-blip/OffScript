// One popup, reused for picking students, readings, groups and reports.
class Popup {
    constructor() {
        this.overlay = document.querySelector(".overlay");
        this.panel = this.overlay.querySelector(".overlay__panel");
        this.title = this.overlay.querySelector("h2");
        this.text = this.overlay.querySelector(".overlay__text");
        this.body = this.overlay.querySelector(".overlay__body");
        this.closeButton = this.overlay.querySelector(".overlay__close");
        this.options = null;
    }

    start() {
        this.closeButton.addEventListener("click", () => this.close());
        this.body.addEventListener("click", (event) => this.handleClick(event));
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && this.isOpen) {
                this.close();
            }
        });
    }

    get isOpen() {
        return !this.overlay.hidden;
    }

    // actions: what each data-action button in the body does
    // returnTo: selector for the button that gets focus back when this closes
    open({ title, text, body, closeLabel = "Close", actions = {}, returnTo = null, onClose = null }) {
        this.options = { actions, returnTo, onClose };
        this.title.textContent = title;
        this.text.textContent = text;
        this.body.innerHTML = body;
        this.closeButton.textContent = closeLabel;
        this.panel.setAttribute("aria-label", title);
        this.overlay.hidden = false;
        this.panel.scrollTop = 0;
        this.setPageInert(true);
        this.closeButton.focus();
    }

    close() {
        const { returnTo, onClose } = this.options;
        this.overlay.hidden = true;
        this.setPageInert(false);
        if (onClose) {
            onClose();
        }
        const button = returnTo && document.querySelector(returnTo);
        if (button) {
            button.focus({ preventScroll: true });
        }
    }

    handleClick(event) {
        const button = event.target.closest("[data-action]");
        if (button) {
            this.options.actions[button.dataset.action](button);
        }
    }

    // Keeps Tab inside the popup
    setPageInert(isInert) {
        document.querySelectorAll(".header, main").forEach((part) => {
            part.inert = isInert;
        });
    }
}
