// One wheel with six slices. The pointer is at the top, and slice 0 starts under it.
class SpinWheel {
    static COLORS = ["#ff6b5c", "#ffb347", "#ffe600", "#5be37d", "#7ccbff", "#c3a1ff"];
    static SLICE = 60;
    static RADIUS = 94;
    static CENTER = 100;

    // "turns" is how many times it goes around before it stops
    constructor({ name, labels, turns, duration }) {
        this.name = name;
        this.labels = labels;
        this.turns = turns;
        this.duration = duration;
        this.angle = 0;
    }

    static pointAt(degrees) {
        const radians = (degrees - 90) * Math.PI / 180;
        const x = SpinWheel.CENTER + SpinWheel.RADIUS * Math.cos(radians);
        const y = SpinWheel.CENTER + SpinWheel.RADIUS * Math.sin(radians);
        return `${x.toFixed(1)} ${y.toFixed(1)}`;
    }

    sliceHtml(label, index) {
        const middle = index * SpinWheel.SLICE;
        const from = SpinWheel.pointAt(middle - SpinWheel.SLICE / 2);
        const to = SpinWheel.pointAt(middle + SpinWheel.SLICE / 2);
        return `
            <path d="M100 100L${from}A94 94 0 0 1 ${to}Z" fill="${SpinWheel.COLORS[index]}" stroke="#000" stroke-width="3"></path>
            <text x="100" y="34" text-anchor="middle" font-size="13" font-weight="700" transform="rotate(${middle} 100 100)">${label}</text>`;
    }

    html() {
        return `
            <div class="spin-wheel">
                <svg viewBox="0 0 200 200" data-wheel="${this.name}" style="transform: rotate(${this.angle}deg)" aria-hidden="true">
                    ${this.labels.map((label, index) => this.sliceHtml(label, index)).join("")}
                    <circle cx="100" cy="100" r="13" fill="#fff" stroke="#000" stroke-width="4"></circle>
                </svg>
            </div>`;
    }

    // Moves the wheel to where it will stop, and returns where it was.
    // It lands a little off center each time so it does not look fixed.
    aimAt(index) {
        const before = this.angle;
        const wobble = Math.random() * 36 - 18;
        const fullTurns = before - before % 360 + 360 * this.turns;
        this.angle = fullTurns + 360 - index * SpinWheel.SLICE + wobble;
        return before;
    }

    animateFrom(before) {
        find(`[data-wheel="${this.name}"]`).animate(
            [{ transform: `rotate(${before}deg)` }, { transform: `rotate(${this.angle}deg)` }],
            { duration: this.duration, easing: "cubic-bezier(.12, .7, .15, 1)" }
        );
    }
}
