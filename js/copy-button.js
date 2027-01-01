// Copies text, then says so on the button that was pressed.
class CopyButton {
    static RESET_TIME = 2500;

    static async copy(text, button) {
        const label = button.dataset.label || button.textContent;
        button.dataset.label = label;
        button.textContent = (await CopyButton.write(text)) ? "Copied" : "Could not copy";

        window.clearTimeout(Number(button.dataset.timer));
        button.dataset.timer = window.setTimeout(() => {
            button.textContent = label;
        }, CopyButton.RESET_TIME);
    }

    static async write(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (error) {
            return CopyButton.writeTheOldWay(text);
        }
    }

    // navigator.clipboard is missing when the page isn't on https
    static writeTheOldWay(text) {
        const box = document.createElement("textarea");
        box.value = text;
        box.style.position = "fixed";
        box.style.opacity = "0";
        document.body.append(box);
        box.select();
        const isCopied = document.execCommand("copy");
        box.remove();
        return isCopied;
    }
}
