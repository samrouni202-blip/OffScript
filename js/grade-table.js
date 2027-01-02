// The grade table. Click a heading to sort by it, and again to flip the order.
class GradeTable {
    static PASSING = 7;
    static HEADINGS = ["Student", "How AI Works", "Hallucinations", "Prompting", "Average"];

    constructor() {
        this.sortColumn = 0;
        this.isAscending = true;
    }

    sortBy(column) {
        this.isAscending = column === this.sortColumn ? !this.isAscending : true;
        this.sortColumn = column;
    }

    // null means there's no score yet
    static value(student, column) {
        if (column === 0) {
            return student.name;
        }
        if (column === GradeTable.HEADINGS.length - 1) {
            return student.quizAverage;
        }
        const score = student.quizScores[column - 1];
        return score === undefined ? null : score;
    }

    sort(students) {
        return [...students].sort((a, b) => {
            const first = GradeTable.value(a, this.sortColumn);
            const second = GradeTable.value(b, this.sortColumn);

            // "Not yet" stays at the bottom whichever way the table is sorted
            if ((first === null) !== (second === null)) {
                return first === null ? 1 : -1;
            }
            if (first === second) {
                return a.name.localeCompare(b.name);
            }
            return (first < second ? -1 : 1) * (this.isAscending ? 1 : -1);
        });
    }

    html(students, picked) {
        const rows = this.sort(students).map((student) => this.rowHtml(student, students.indexOf(student), picked));
        return `
            <table>
                <thead><tr>${GradeTable.HEADINGS.map((heading, column) => this.headingHtml(heading, column)).join("")}</tr></thead>
                <tbody>${rows.join("")}</tbody>
            </table>`;
    }

    headingHtml(heading, column) {
        const order = this.isAscending ? "ascending" : "descending";
        const sort = column === this.sortColumn ? order : "none";
        return `<th scope="col" aria-sort="${sort}"><button type="button" data-sort="${column}">${heading}</button></th>`;
    }

    rowHtml(student, index, picked) {
        const scores = GradeTable.HEADINGS.slice(1).map((heading, column) => this.scoreHtml(GradeTable.value(student, column + 1)));
        return `
            <tr class="${index === picked ? "grades__row--picked" : ""}">
                <th scope="row"><button type="button" data-student="${index}">${student.name}</button></th>
                ${scores.join("")}
            </tr>`;
    }

    scoreHtml(score) {
        if (score === null) {
            return '<td class="grades__score--none">Not yet</td>';
        }
        return `<td class="${score < GradeTable.PASSING ? "grades__score--low" : ""}">${score}</td>`;
    }

    // Tabs and new lines are what spreadsheets expect when you paste
    spreadsheetText(students) {
        const rows = this.sort(students).map((student) => {
            return GradeTable.HEADINGS.map((heading, column) => GradeTable.value(student, column) ?? "");
        });
        return [GradeTable.HEADINGS, ...rows].map((row) => row.join("\t")).join("\n");
    }
}
