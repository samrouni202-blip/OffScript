// The cards on the table, and the real rules of this short Solitaire.
// Moving a card gives back a new table, so SCRIPT can try a move without changing the real one.
class SolitaireTable {
    static SUITS = ["spades", "hearts", "clubs", "diamonds"];
    static SYMBOLS = ["\u2660", "\u2665", "\u2663", "\u2666"];
    static HIGHEST_RANK = 6;
    static COLUMN_SIZES = [3, 4, 4, 4, 4, 5];

    // Used instead of a column number when a card goes to its pile
    static PILE = -1;

    constructor(columns, piles = [0, 0, 0, 0]) {
        this.columns = columns;
        this.piles = piles;
    }

    static isRed(card) {
        return card.suit % 2 === 1;
    }

    static nameOf(card) {
        const rank = card.rank === 1 ? "ace" : card.rank;
        return `${rank} of ${SolitaireTable.SUITS[card.suit]}`;
    }

    static labelOf(card) {
        return card.rank === 1 ? "A" : String(card.rank);
    }

    // ---------- Dealing

    // Keeps dealing until it finds a table that can be won and is not too short
    static deal() {
        for (let attempt = 0; attempt < 60; attempt++) {
            const table = SolitaireTable.dealRandom();
            const solution = table.solve(700);
            if (solution && solution.length >= 24) {
                return table;
            }
        }
        return SolitaireTable.dealEasy();
    }

    static dealRandom() {
        const deck = shuffle(Array.from({ length: 24 }, (_, index) => ({
            suit: Math.floor(index / SolitaireTable.HIGHEST_RANK),
            rank: index % SolitaireTable.HIGHEST_RANK + 1,
            isUp: false
        })));
        const columns = SolitaireTable.COLUMN_SIZES.map((size) => deck.splice(0, size));
        columns.forEach((column) => {
            column.slice(-2).forEach((card) => {
                card.isUp = true;
            });
        });
        return new SolitaireTable(columns);
    }

    // Four finished columns. Only here in case every random deal fails.
    static dealEasy() {
        const ranks = [6, 5, 4, 3, 2, 1];
        const columns = SolitaireTable.SUITS.map((_, suit) => ranks.map((rank) => ({ suit: (suit + rank % 2) % 4, rank, isUp: true })));
        return new SolitaireTable([...columns, [], []]);
    }

    copy() {
        const columns = this.columns.map((column) => column.map((card) => ({ ...card })));
        return new SolitaireTable(columns, [...this.piles]);
    }

    // ---------- The rules

    topCard(columnIndex) {
        const column = this.columns[columnIndex];
        return column[column.length - 1];
    }

    isCleared() {
        return this.piles.every((rank) => rank === SolitaireTable.HIGHEST_RANK);
    }

    fitsOn(card, columnIndex) {
        const top = this.topCard(columnIndex);
        if (!top) {
            return true;
        }
        return top.rank === card.rank + 1 && SolitaireTable.isRed(top) !== SolitaireTable.isRed(card);
    }

    // Cards that are already in order can move as one group
    canLift(column, cardIndex) {
        if (!column[cardIndex].isUp) {
            return false;
        }
        for (let i = cardIndex; i < column.length - 1; i++) {
            const isInOrder = column[i].rank === column[i + 1].rank + 1;
            const isOtherColor = SolitaireTable.isRed(column[i]) !== SolitaireTable.isRed(column[i + 1]);
            if (!isInOrder || !isOtherColor) {
                return false;
            }
        }
        return true;
    }

    move({ from, cardIndex, to }) {
        const table = this.copy();
        const cards = table.columns[from].splice(cardIndex);
        if (to === SolitaireTable.PILE) {
            table.piles[cards[0].suit]++;
        } else {
            table.columns[to].push(...cards);
        }

        const uncovered = table.topCard(from);
        if (uncovered) {
            uncovered.isUp = true;
        }
        return table;
    }

    legalMoves() {
        const moves = [];
        this.columns.forEach((column, from) => {
            if (!column.length) {
                return;
            }
            const top = this.topCard(from);
            if (this.piles[top.suit] === top.rank - 1) {
                moves.push({ from, cardIndex: column.length - 1, to: SolitaireTable.PILE });
            }
            column.forEach((_, cardIndex) => {
                if (this.canLift(column, cardIndex)) {
                    moves.push(...this.columnMoves(from, cardIndex));
                }
            });
        });
        return moves;
    }

    columnMoves(from, cardIndex) {
        const card = this.columns[from][cardIndex];
        return this.columns
            .map((column, to) => ({ from, cardIndex, to, isEmpty: !column.length }))
            .filter(({ to }) => to !== from && this.fitsOn(card, to))
            // Moving a whole column to an empty spot changes nothing
            .filter(({ isEmpty }) => !isEmpty || cardIndex > 0)
            .map(({ to }) => ({ from, cardIndex, to }));
    }

    // ---------- Finding a way to win

    // Two tables with the same columns in a different order count as the same
    key() {
        const columns = this.columns.map((column) => column.map((card) => card.suit * 10 + card.rank).join(","));
        return columns.sort().join("|");
    }

    // Higher is closer to winning: cards in piles help, hidden and blocked cards hurt
    score() {
        const inPiles = this.piles.reduce((total, rank) => total + rank, 0);
        const trouble = this.columns.reduce((total, column) => {
            const hidden = column.filter((card) => !card.isUp).length;
            const blocking = column.filter((card, index) => column.slice(0, index).some((below) => below.rank < card.rank)).length;
            return total + hidden * 4 + blocking * 2;
        }, 0);
        return inPiles * 10 - trouble;
    }

    // Tries the best looking table first. Returns the winning moves in order, or null.
    solve(limit = 1500) {
        const waiting = [{ table: this, previous: null, move: null, score: this.score(), depth: 0 }];
        const seen = new Set([this.key()]);

        for (let tries = 0; waiting.length && tries < limit; tries++) {
            const current = SolitaireTable.takeBest(waiting);
            if (current.table.isCleared()) {
                return SolitaireTable.movesTo(current);
            }
            current.table.legalMoves().forEach((move) => {
                const table = current.table.move(move);
                const key = table.key();
                if (seen.has(key)) {
                    return;
                }
                seen.add(key);
                // Longer paths score a little lower, which keeps solutions short
                waiting.push({ table, previous: current, move, score: table.score() - current.depth * 0.6, depth: current.depth + 1 });
            });
        }
        return null;
    }

    static takeBest(waiting) {
        let best = 0;
        waiting.forEach((option, index) => {
            if (option.score > waiting[best].score) {
                best = index;
            }
        });
        return waiting.splice(best, 1)[0];
    }

    static movesTo(ending) {
        const moves = [];
        for (let current = ending; current.previous; current = current.previous) {
            moves.unshift(current.move);
        }
        return moves;
    }
}
