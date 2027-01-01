// Due dates. Dates are kept as "2027-01-15", the same way date inputs store them.
class SchoolCalendar {
    // Month and day of the days off that are the same every year
    static DAYS_OFF = ["1-1", "7-4", "12-24", "12-25", "12-31"];

    static today() {
        return SchoolCalendar.toText(new Date());
    }

    static toText(date) {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${date.getFullYear()}-${month}-${day}`;
    }

    // new Date("2027-01-15") would use UTC and can land on the day before
    static toDate(text) {
        const [year, month, day] = text.split("-").map(Number);
        return new Date(year, month - 1, day);
    }

    static isSchoolDay(date) {
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        return !isWeekend && !SchoolCalendar.DAYS_OFF.includes(`${date.getMonth() + 1}-${date.getDate()}`);
    }

    static addSchoolDays(text, count) {
        const date = SchoolCalendar.toDate(text);
        let left = count;
        while (left > 0) {
            date.setDate(date.getDate() + 1);
            if (SchoolCalendar.isSchoolDay(date)) {
                left -= 1;
            }
        }
        return SchoolCalendar.toText(date);
    }

    // "Friday, January 15"
    static format(text) {
        return SchoolCalendar.toDate(text).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    }
}
