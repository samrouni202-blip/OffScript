// Bigfoot walks in, grabs the card SCRIPT asked for and drags it over.
// He uses copies of the cards, because the real ones are already in their new spot and hidden.
class Bigfoot {
    static WIDTH = 44;
    static HEIGHT = 56;
    static WALK_IN_MS = 650;
    static DRAG_MS = 1050;
    static WALK_OUT_SPEED = 0.9;

    constructor() {
        this.layer = null;
        this.timer = null;
    }

    static boxOf(element) {
        const edge = page.getBoundingClientRect();
        const box = element.getBoundingClientRect();
        return { x: box.left - edge.left, y: box.top - edge.top, width: box.width, height: box.height };
    }

    // Has to run before the table is redrawn, while the card is still in its old spot
    static findStart(move) {
        const card = move.from === null ? null : find(`[data-card="${move.from}-${move.cardIndex}"]`);
        if (card) {
            return { ...Bigfoot.boxOf(card), card: card.cloneNode(true) };
        }
        // Made-up cards come from off the left side
        const table = Bigfoot.boxOf(find(".solitaire__table"));
        return { x: table.x - 120, y: table.y + table.height * 0.4, card: null };
    }

    drag(move, start, onDrop) {
        const moved = move.to === SolitaireTable.PILE ? [] : [...page.querySelectorAll(`[data-column="${move.to}"] .playing-card`)].slice(-move.count);
        const target = moved[0] || page.querySelectorAll(".pile")[move.card.suit];
        const end = Bigfoot.boxOf(target);

        this.stop();
        this.layer = addLayer("sparkles drag-layer");
        this.cards = this.copyCards(moved.length ? moved : [start.card], end);
        this.canvas = this.makeCanvas();
        this.layer.append(this.cards, this.canvas);

        if (calm.matches) {
            this.standStill(end, onDrop);
        } else {
            this.walk(start, end, onDrop);
        }
    }

    stop() {
        clearInterval(this.timer);
        if (this.layer) {
            this.layer.remove();
        }
        this.layer = null;
    }

    copyCards(cards, end) {
        const group = document.createElement("div");
        group.className = "drag-layer__cards";
        const lastHeight = Bigfoot.boxOf(find(".playing-card:last-child")).height;

        cards.forEach((card, index) => {
            const isOnPage = card.isConnected;
            const box = isOnPage ? Bigfoot.boxOf(card) : null;
            const isLast = index === cards.length - 1;
            const copy = card.cloneNode(true);
            copy.classList.remove("playing-card--hidden", "playing-card--marked");
            copy.style.position = "absolute";
            copy.style.left = "0";
            copy.style.top = `${isOnPage ? box.y - end.y : 0}px`;
            copy.style.width = `${end.width}px`;
            copy.style.height = `${isLast || !isOnPage ? lastHeight : box.height}px`;
            group.append(copy);
        });
        return group;
    }

    makeCanvas() {
        const scale = page.offsetWidth < 700 ? 1.7 : 2.6;
        const canvas = document.createElement("canvas");
        canvas.width = Bigfoot.WIDTH;
        canvas.height = Bigfoot.HEIGHT;
        this.width = Bigfoot.WIDTH * scale;
        this.height = Bigfoot.HEIGHT * scale;
        canvas.style.cssText = `position: absolute; left: 0; top: 0; image-rendering: pixelated; width: ${this.width}px; height: ${this.height}px`;
        return canvas;
    }

    place(element, x, y, isFlipped = false) {
        element.style.transform = `translate(${x}px, ${y}px)${isFlipped ? " scaleX(-1)" : ""}`;
    }

    draw(seconds) {
        const context = this.canvas.getContext("2d");
        context.clearRect(0, 0, Bigfoot.WIDTH, Bigfoot.HEIGHT);
        drawBigfoot(context, seconds);
    }

    // For people who turned motion off: he just stands there holding the card
    standStill(end, onDrop) {
        this.place(this.cards, end.x, end.y);
        this.place(this.canvas, end.x + end.width * 0.55, end.y - this.height * 0.35);
        this.draw(1.5);
        later(() => {
            this.stop();
            onDrop();
        }, 1300);
    }

    walk(start, end, onDrop) {
        const isGoingRight = end.x >= start.x;
        const walkIn = start.card ? Bigfoot.WALK_IN_MS : 0;
        const dropAt = walkIn + Bigfoot.DRAG_MS;
        const handOffset = isGoingRight ? end.width * 0.55 : end.width * 0.45 - this.width;
        const startTime = Date.now();
        let hasDropped = false;

        const step = () => {
            const time = Date.now() - startTime;
            const part = this.ease((time - walkIn) / Bigfoot.DRAG_MS);
            const cardX = start.x + (end.x - start.x) * part;
            const cardY = start.y + (end.y - start.y) * part;
            let x = cardX + handOffset;
            let isFlipped = !isGoingRight;

            if (time < walkIn) {
                x = -this.width + (start.x + handOffset + this.width) * (time / walkIn);
                isFlipped = false;
            }
            if (time > dropAt) {
                x = end.x + handOffset + (time - dropAt) * Bigfoot.WALK_OUT_SPEED;
                isFlipped = false;
            }

            this.place(this.cards, cardX, cardY);
            this.place(this.canvas, x, cardY - this.height * 0.35, isFlipped);
            this.draw(time / 1000);

            if (time > dropAt && !hasDropped) {
                hasDropped = true;
                this.cards.remove();
                onDrop();
            }
            if (x > page.offsetWidth) {
                this.stop();
            }
        };
        this.timer = setInterval(step, 25);
        step();
    }

    ease(amount) {
        const part = Math.max(0, Math.min(1, amount));
        return part * part * (3 - 2 * part);
    }
}
