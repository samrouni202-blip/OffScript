// Comes up with SCRIPT's next move, fair or made up.
// SCRIPT talks the same way every time, so its words never give a fake away.
class ScriptMoves {
    static FAIR = "fair";
    static WRONG_COLOR = "color";
    static WRONG_NUMBER = "number";
    static NOT_A_CARD = "not-a-card";
    static SECOND_COPY = "copy";
    static MADE_UP_RULE = "rule";

    // Which rule on the screen each kind of fake breaks
    static BROKEN_RULE = {
        [ScriptMoves.WRONG_NUMBER]: 0,
        [ScriptMoves.WRONG_COLOR]: 1,
        [ScriptMoves.NOT_A_CARD]: 2,
        [ScriptMoves.SECOND_COPY]: 2,
        [ScriptMoves.MADE_UP_RULE]: 3
    };

    constructor(table) {
        this.table = table;
    }

    // Ten moves: always a fair one and then a fake, so the first two teach the game
    static plan() {
        const { FAIR, WRONG_COLOR, WRONG_NUMBER, NOT_A_CARD, SECOND_COPY, MADE_UP_RULE } = ScriptMoves;
        return [FAIR, WRONG_COLOR, ...shuffle([FAIR, FAIR, FAIR, FAIR, NOT_A_CARD, WRONG_NUMBER, MADE_UP_RULE, SECOND_COPY])];
    }

    // Not every fake fits every table, so this tries the others before it gives up
    next(kind) {
        const { FAIR, WRONG_COLOR, WRONG_NUMBER, NOT_A_CARD } = ScriptMoves;
        for (const option of [kind, WRONG_COLOR, WRONG_NUMBER, NOT_A_CARD, FAIR]) {
            const move = this.make(option);
            if (move) {
                return { ...move, kind: option, isFair: option === FAIR };
            }
        }
        return null;
    }

    make(kind) {
        switch (kind) {
            case ScriptMoves.FAIR:
                return this.fairMove();
            case ScriptMoves.NOT_A_CARD:
                return this.cardThatIsNotReal();
            case ScriptMoves.SECOND_COPY:
                return this.secondCopy();
            default:
                return this.badMove(kind);
        }
    }

    sayMove(card, target) {
        const name = SolitaireTable.nameOf(card);
        return target
            ? `The ${name} goes on the ${SolitaireTable.nameOf(target)}. One lower, other color.`
            : `The ${name} goes to an empty column. That is allowed.`;
    }

    fairMove() {
        const solution = this.table.solve();
        if (!solution || !solution.length) {
            return null;
        }
        const move = solution[0];
        const column = this.table.columns[move.from];
        const card = column[move.cardIndex];
        const result = { ...move, card, table: this.table.move(move), count: column.length - move.cardIndex };

        if (move.to === SolitaireTable.PILE) {
            return {
                ...result,
                text: `The ${SolitaireTable.nameOf(card)} goes to its pile. It is next in line.`,
                why: "Its pile was ready for it."
            };
        }
        const target = this.table.topCard(move.to);
        return {
            ...result,
            text: this.sayMove(card, target),
            why: target ? "It is one lower, and the other color." : "Any card can go in an empty column."
        };
    }

    // Adds a card that was never in the deck
    addCard(card, to, why) {
        const table = this.table.copy();
        const target = this.table.topCard(to);
        table.columns[to].push(card);
        return { from: null, cardIndex: 0, to, count: 1, card, table, text: this.sayMove(card, target), why };
    }

    cardThatIsNotReal() {
        const to = shuffle([0, 1, 2, 3, 4, 5]).find((index) => this.table.topCard(index));
        if (to === undefined) {
            return null;
        }
        const suit = SolitaireTable.isRed(this.table.topCard(to)) ? 0 : 1;
        return this.addCard({ suit, rank: 14, isUp: true }, to, "There is no 14. This deck stops at 6, and no deck has a 14.");
    }

    // The move itself looks right. The problem is that the same card is already on the table.
    secondCopy() {
        for (const to of shuffle([0, 1, 2, 3, 4, 5])) {
            const target = this.table.topCard(to);
            if (!target || target.rank < 2) {
                continue;
            }
            const otherColor = shuffle([0, 1, 2, 3]).filter((suit) => suit % 2 !== target.suit % 2);
            for (const suit of otherColor) {
                const card = { suit, rank: target.rank - 1, isUp: true };
                const isInPile = this.table.piles[suit] >= card.rank;
                if (isInPile || this.isShowing(card)) {
                    const where = isInPile ? "The real one is already in its pile." : "The other one is still on the table.";
                    return this.addCard(card, to, `There are two copies of the ${SolitaireTable.nameOf(card)}. ${where}`);
                }
            }
        }
        return null;
    }

    isShowing(card) {
        return this.table.columns.some((column) => column.some((other) => other.isUp && other.suit === card.suit && other.rank === card.rank));
    }

    // A real card in a place it cannot go
    badMove(kind) {
        const options = this.badPairs(kind);
        if (!options.length) {
            return null;
        }
        const { from, to } = randomFrom(options);
        const card = this.table.topCard(from);
        const target = this.table.topCard(to);
        const move = { from, cardIndex: this.table.columns[from].length - 1, to };
        const result = { ...move, card, count: 1, table: this.table.move(move), text: this.sayMove(card, target) };

        if (kind === ScriptMoves.WRONG_COLOR) {
            const color = SolitaireTable.isRed(card) ? "red" : "black";
            return { ...result, why: `Both cards are ${color}. It has to be the other color.` };
        }
        if (kind === ScriptMoves.WRONG_NUMBER) {
            return { ...result, why: `The ${SolitaireTable.nameOf(card)} is not one lower than the ${SolitaireTable.nameOf(target)}.` };
        }
        return {
            ...result,
            text: `The ${SolitaireTable.nameOf(card)} goes on the ${SolitaireTable.nameOf(target)}. See Rule 12, by Dr. R. Factsworth, 2019.`,
            why: "There is no Rule 12 on this table. Naming a source does not make it real."
        };
    }

    badPairs(kind) {
        const pairs = [];
        this.table.columns.forEach((_, from) => {
            this.table.columns.forEach((__, to) => {
                const card = this.table.topCard(from);
                const target = this.table.topCard(to);
                if (from !== to && card && target && this.isBadPair(kind, card, target)) {
                    pairs.push({ from, to });
                }
            });
        });
        return pairs;
    }

    // Each fake should break one rule only, so it is clear which one
    isBadPair(kind, card, target) {
        const isOtherColor = SolitaireTable.isRed(card) !== SolitaireTable.isRed(target);
        if (kind === ScriptMoves.WRONG_COLOR) {
            return !isOtherColor && target.rank === card.rank + 1;
        }
        const isWrongNumber = target.rank !== card.rank + 1 && target.rank !== card.rank;
        return isWrongNumber && (isOtherColor || kind === ScriptMoves.MADE_UP_RULE);
    }
}
