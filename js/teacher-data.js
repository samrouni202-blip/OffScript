// Names, modules and quiz questions for the pretend class.
class TeacherData {
    // Modules that are built. The rest show as "Coming soon".
    static OPEN_MODULES = 3;

    static MODULES = [
        {
            name: "How AI Works",
            about: "AI predicts words. It does not know things.",
            games: ["Word Snake", "Be the SCRIPT"]
        },
        {
            name: "Hallucinations",
            about: "Why AI makes things up, and how to check.",
            games: ["Solitaire", "Hallucination Hunter"]
        },
        { name: "Prompting", about: "How to ask clearly and fix a weak answer.", games: ["Spin the SCRIPT"] },
        { name: "Writing and Feedback", about: "Getting feedback without losing their own voice." },
        { name: "Studying with AI", about: "What to hand to AI, and what to do yourself." },
        { name: "Jailbreaking", about: "How AI rules get broken, and why permission matters." },
        { name: "AI and the Law", about: "Evidence, permission and consequences." }
    ];

    // How many quiz questions come from each lesson
    static QUESTIONS_PER_LESSON = [3, 4, 3];

    static RANKS = [
        { name: "Believes Everything", xp: 0 },
        { name: "Mildly Suspicious", xp: 150 },
        { name: "Source Checker", xp: 400 },
        { name: "Lie Detector", xp: 700 },
        { name: "Professional Skeptic", xp: 950 },
        { name: "SCRIPT's Worst Nightmare", xp: 1150 }
    ];

    // "hard" is how often a class misses it. The first answer is the right one.
    static QUESTIONS = [
        {
            module: 0,
            question: "A word gets a score of 80. What does that mean?",
            answers: ["It is likely to come next", "It is 80 percent true", "It was in the pile 80 times"],
            favoriteWrong: 1,
            hard: 0.52,
            why: "The score is about what comes next, not what is true.",
            askClass: "What sentence would sound normal to almost everyone and still be false?"
        },
        {
            module: 0,
            question: "A lot of pages in the pile repeat the same mistake. What can happen?",
            answers: [
                "The mistake becomes a strong pattern",
                "The model marks it as false",
                "The mistake cancels itself out"
            ],
            favoriteWrong: 1,
            hard: 0.36,
            why: "Nobody marks each page true or false.",
            askClass: "What is something lots of people repeat online that is not true?"
        },
        {
            module: 0,
            question: "Why can a true answer and a false one sound the same?",
            answers: [
                "The same steps write both",
                "Both were copied from one page",
                "Both were checked for facts first"
            ],
            favoriteWrong: 1,
            hard: 0.42,
            why: "None of those steps checks a fact.",
            askClass: "How do you decide who to believe when two people both sound sure?"
        },
        {
            module: 1,
            question: "A chatbot writes a quote that nobody ever said. Why is that not called a lie?",
            answers: [
                "It builds likely text. It is not hiding a truth it knows",
                "The chatbot meant it as a joke",
                "It is only a lie if a person gets hurt"
            ],
            favoriteWrong: 1,
            hard: 0.4,
            why: "Lying means knowing the truth and hiding it.",
            askClass: "If it is not lying, is anyone responsible when it is wrong?"
        },
        {
            module: 1,
            question: "A chatbot gives you an article from a journal you have heard of. What do you know so far?",
            answers: [
                "Not much. The article itself still has to be found",
                "It is real, because the journal is real",
                "It is fake, because AI wrote it"
            ],
            favoriteWrong: 1,
            hard: 0.48,
            why: "Many made-up articles name real journals.",
            askClass: "What would you do next to find out if the article exists?"
        },
        {
            module: 1,
            question: "Three websites all copied the same post. How many independent sources is that?",
            answers: ["One", "Three", "Zero, since websites never count"],
            favoriteWrong: 1,
            hard: 0.55,
            why: "Independent means they found out separately.",
            askClass: "How could you tell that three websites copied each other?"
        },
        {
            module: 2,
            question: "\"No more than 100 words.\" Which part of a prompt is that?",
            answers: ["Limits", "Background", "Job"],
            favoriteWrong: 1,
            hard: 0.3,
            why: "It says how much.",
            askClass: "Add a limit to this prompt: \"Tell me about whales.\" What changes?"
        },
        {
            module: 2,
            question: "What does a follow-up build on?",
            answers: ["The whole chat so far", "Only the last word you typed", "Nothing. It starts from zero"],
            favoriteWrong: 1,
            hard: 0.34,
            why: "That is why you do not have to repeat yourself.",
            askClass: "When would you start a new chat and not send a follow-up?"
        },
        {
            module: 2,
            question: "You wrote a great prompt and got a clear, neat answer. What do you know about the facts in it?",
            answers: [
                "They still need a check",
                "They are right, because the prompt was good",
                "They are wrong, because it is AI"
            ],
            favoriteWrong: 1,
            hard: 0.5,
            why: "Clear is not the same as true.",
            askClass: "What is the first fact you would check in a clear, neat answer?"
        }
    ];

    static NAMES = [
        "Ava",
        "Zion",
        "Priya",
        "Mateo",
        "Noor",
        "Kai",
        "Lena",
        "Omar",
        "Jade",
        "Theo",
        "Mina",
        "Diego",
        "Skye",
        "Amir",
        "Ruby",
        "Jonah",
        "Aisha",
        "Finn",
        "Yuki",
        "Marcus",
        "Esme",
        "Tariq",
        "Chloe",
        "Ravi",
        "Imani",
        "Leo",
        "Sofia",
        "Wes",
        "Hana",
        "Dante",
        "Freya",
        "Malik",
        "Nia",
        "Oscar",
        "Talia",
        "Jin",
        "Bea",
        "Andre",
        "Iris",
        "Khalil",
        "Remi",
        "Paige",
        "Luca",
        "Zara",
        "Eli",
        "Camila",
        "Hugo",
        "Safiya"
    ];
}
