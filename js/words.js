// Small jobs with words that more than one screen needs.
class Words {
    // ["Ava", "Kai", "Noor"] becomes "Ava, Kai and Noor"
    static list(items) {
        if (items.length < 2) {
            return items.join("");
        }
        return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
    }

    // Names up to a limit, then "and 5 more"
    static shortList(items, limit, shown = limit) {
        if (items.length <= limit) {
            return Words.list(items);
        }
        return `${items.slice(0, shown).join(", ")} and ${items.length - shown} more`;
    }

    static students(count) {
        return `${count} ${count === 1 ? "student" : "students"}`;
    }

    static capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    // Lesson titles in the middle of a sentence. "AI" stays in capitals.
    static inSentence(title) {
        return title.toLowerCase().replace(/\bai\b/g, "AI");
    }

    // Anything a teacher typed has to go through here before it's used as HTML
    static escape(text) {
        const holder = document.createElement("div");
        holder.textContent = text;
        return holder.innerHTML;
    }
}
