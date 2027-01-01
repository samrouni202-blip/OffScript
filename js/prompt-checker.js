// Looks for the parts of a good prompt in what a student typed.
// It only knows key words, so the pages tell students to read their prompt once more themselves.
class PromptChecker {
    static MIN_WORDS = 6;

    static AMOUNT = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|short|brief|couple|few|several|dozen|single|words?|half|page)\b( [a-z]+)?/i;
    static FORMAT = /\b(lists?|bullets?|bulleted|tables?|chart|steps?|step-by-step|numbered|schedule|checklist|timeline|agenda|per line|sentences?|paragraphs?|outline)\b/i;

    // Numbers that are about the problem, like "$20" or "5 years old", do not say how much the student wants
    static OTHER_NUMBERS = new RegExp([
        /\d{3}[-. )]*\d{3}[-. ]*\d{4}/,
        /\b\d{3}[-. ]\d{4}\b/,
        /\d+ ?\$/,
        /\b[24] (my|me|a|the|u|your)\b/,
        /\$ ?\d+/,
        /\d+ ?(dollars?|bucks?|minutes?|mins?|min)\b/,
        /\d+[- ]?years?[- ]?olds?/,
        /\b(five|ten|twenty)[- ]?(dollars?|bucks?|minutes?|mins?|years?)([- ]?olds?)?/,
        /\bage(d| of)? ?\d+/
    ].map((pattern) => pattern.source).join("|"), "gi");

    // "No peanuts" and "allergic to peanuts" are fine, so they are taken out before looking for "lots of peanuts"
    static NO_PEANUTS = /(\b(no|not|nothing|without|avoid|skip|never|cannot|al+erg[a-z]* to|sick from)|n['’]t)( [a-z]+){0,2}? (with )?(some )?peanuts?( butter)?/gi;

    static PRIVATE = new RegExp([
        /\d{3}[-. )]*\d{3}[-. ]*\d{4}/,
        /\b\d{3}[-. ]\d{4}\b/,
        /\S+@\S+\.\S+/,
        /\bmy pass ?word|pass ?word is/,
        /my (full |last )?name is/,
        /i live (at|on) \d/,
        /\b\d+ (?!min|hour|mile)[a-z]+ (street|st|avenue|ave|road|rd|lane|ln|drive|dr|court|ct)\b(?! (trip|game|food|hockey|race))/,
        /\bssn\b|social security/
    ].map((pattern) => pattern.source).join("|"), "i");

    // Capital letters matter here, which is why this one is separate
    static FULL_NAME = /\b(friend|brother|sister|cousin|teacher|coach|mom|dad|named|classmate) [A-Z][a-z]+ [A-Z][a-z]+/;

    static hasPrivateDetails(text) {
        return PromptChecker.PRIVATE.test(text) || PromptChecker.FULL_NAME.test(text);
    }

    static countWords(text) {
        return text.trim().split(/\s+/).filter(Boolean).length;
    }

    static wordsFor(pattern, text) {
        const match = text.match(pattern);
        return match ? match[0].trim() : "";
    }

    // Returns the four parts in the order they show on screen.
    // "words" is what it found, so the student can see why a box lit up.
    static check(text, job, problem) {
        const withoutOtherNumbers = text.replace(PromptChecker.OTHER_NUMBERS, " ");
        const jobWords = PromptChecker.wordsFor(job.pattern, text);
        const problemWords = PromptChecker.wordsFor(problem.pattern, text);
        const amountWords = PromptChecker.wordsFor(PromptChecker.AMOUNT, withoutOtherNumbers);
        const formatWords = PromptChecker.wordsFor(PromptChecker.FORMAT, text);

        return [
            { words: jobWords, isFound: Boolean(jobWords) && PromptChecker.isRealPrompt(text) },
            { words: problemWords, isFound: Boolean(problemWords) && !PromptChecker.saysOpposite(text, problem) },
            { words: amountWords, isFound: Boolean(amountWords) },
            { words: formatWords, isFound: Boolean(formatWords) }
        ];
    }

    // Stops one-word answers, and prompts that list every job to be safe
    static isRealPrompt(text) {
        const jobsNamed = SpinData.JOBS.filter((job) => job.pattern.test(text)).length;
        return PromptChecker.countWords(text) >= PromptChecker.MIN_WORDS && jobsNamed < 4;
    }

    static saysOpposite(text, problem) {
        if (!problem.opposite) {
            return false;
        }
        return problem.opposite.test(text.replace(PromptChecker.NO_PEANUTS, " "));
    }
}
