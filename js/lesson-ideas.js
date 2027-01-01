// Everything a lesson plan is made from, one entry per module.
class LessonIdeas {
    static MODULES = [
        {
            goals: [
                "explain how a chatbot picks its words, and where it learned them",
                "say why a chatbot can sound sure and still be wrong",
                "show what they know about how AI works"
            ],
            warmUps: [
                {
                    title: "Guess the next word",
                    text: "Write \"I brush my ____\" on the board. Everyone writes the next word in secret, then you count how many match. A chatbot works a lot like that: it picks a likely next word, over and over."
                },
                {
                    title: "Is it AI?",
                    text: "Name four things: a light switch, a junk mail filter, a calculator, a chatbot. Hands up for AI, and ask someone why. The filter and the chatbot count. The other two just follow fixed steps."
                },
                {
                    title: "Finish my sentence",
                    text: "Say \"Once upon a...\" and stop. Everyone will say \"time.\" Nobody looked it up. They have just heard it a lot, and that is close to how a chatbot does it."
                }
            ],
            groupWork: [
                {
                    title: "Be the SCRIPT, out loud",
                    text: "Ask a question nobody knows. Each group makes up an answer that sounds real. Read them all with the true one mixed in, and vote."
                },
                {
                    title: "One word each",
                    text: "Groups write a story one word at a time, going around the circle, with no planning. Read a few out loud. They sound like stories, but nobody checked if any of it is true. Ask what a chatbot does the same way."
                },
                {
                    title: "Only what is in the pile",
                    text: "Each group writes five sentences about pets, but only good things about cats. Groups trade piles and answer \"What is the best pet?\" using nothing else. Then ask what the pile left out."
                }
            ],
            lastQuestions: [
                "Everyone finishes this sentence: \"A chatbot can sound sure and still be wrong because...\"",
                "Everyone writes one job AI can do that is not chatting.",
                "Everyone explains to a younger kid, in two sentences, how a chatbot writes an answer."
            ],
            ifStuck: "Go back to one sentence with a blank in it, like \"Peanut butter and ____.\" Ask what comes next and how they knew. Then tell them the chatbot is doing that step again and again.",
            ifEarly: "Play Word Snake again and pick the unlikely word on purpose. What happens to the sentence?",
            hardQuestion: {
                question: "So it is lying to us?",
                answer: "Lying means knowing the truth and hiding it. A chatbot picks likely words. Nothing in that step checks if they are true."
            }
        },
        {
            goals: [
                "spot a made-up answer and pull it apart into claims",
                "check a claim somewhere else before they trust it",
                "show they can catch a hallucination"
            ],
            warmUps: [
                {
                    title: "Two truths and a hallucination",
                    text: "Say three things about yourself in the same calm voice, one of them made up. The class guesses. Your voice did not help them, and SCRIPT's voice will not either."
                },
                {
                    title: "Which one is fake?",
                    text: "Read these out: wombat poop is shaped like cubes, the first phone call was made from the Eiffel Tower, sharks are older than trees. The phone call is the fake one. The weird ones are true, so \"that sounds normal\" is not a good test."
                },
                {
                    title: "Say it like you mean it",
                    text: "Ask how many stairs are in this building. One student answers in their most certain voice. Did sounding sure make it right? How would you find out?"
                }
            ],
            groupWork: [
                {
                    title: "Keep it, fix it or toss it",
                    text: "Give each pair one surprising claim. They look for two sources that found it out separately, then decide: keep it, fix it or toss it.",
                    textWithoutComputers: "Give each pair one surprising claim. They write the exact words they would search and two places they would trust to answer it. Pairs trade papers and look for a better place to check."
                },
                {
                    title: "Pull it apart",
                    text: "Write this on the board: \"The Eiffel Tower, built in Paris for the 1889 World's Fair, was moved to Lyon in 1925.\" Groups list every claim in it and how they would check each one. There are four, and the last one is false."
                },
                {
                    title: "Source lineup",
                    text: "Each group writes down one real book from the room and one book they made up. The class guesses which is which, then says what they would look up to be sure."
                }
            ],
            lastQuestions: [
                "Everyone writes one thing they would check before turning in AI help, and where they would check it.",
                "Everyone finishes this sentence: \"A source only helps me if I...\"",
                "Everyone writes one fact about our town that a chatbot might get wrong."
            ],
            ifStuck: "Hand them one claim, not a whole answer. Ask \"What would you type to look this up?\" Checking one small thing feels a lot easier.",
            ifEarly: "Play Hallucination Hunter again and try to beat your last score.",
            hardQuestion: {
                question: "Can I just ask it if it is sure?",
                answer: "You can, but it answers that the same way it answers everything else. It can say yes and be wrong. Look somewhere that is not the chatbot."
            }
        },
        {
            goals: [
                "write a prompt with a clear job and useful details",
                "fix a weak answer by saying what is wrong with it",
                "show they can write a strong prompt"
            ],
            warmUps: [
                {
                    title: "Draw an animal",
                    text: "Say \"Draw an animal\" and nothing else. Hold up a few drawings. Now say \"Draw a cat asleep on a skateboard, no color.\" What changed? Your words did."
                },
                {
                    title: "Get me to the door",
                    text: "Ask a student to tell you how to walk to the door. Do exactly what they say and nothing more. When you bump into a desk, ask the class what was missing."
                },
                {
                    title: "Can you do the thing?",
                    text: "Write \"can you do the thing\" on the board. The class lists every question they would have to ask before they could help. Those answers are what a good prompt puts in from the start."
                }
            ],
            groupWork: [
                {
                    title: "As wrong as possible",
                    text: "Pairs take turns. One writes a prompt. The other plays SCRIPT and answers as wrongly as the words allow. Fix the prompt until there is no room left to be silly."
                },
                {
                    title: "Prompt relay",
                    text: "Groups of four pass one paper around. The first person writes the job. The next adds background, then limits, then format. Read them out and ask what SCRIPT could still get wrong."
                },
                {
                    title: "Fix it, do not start over",
                    text: "Read this answer out loud: \"For the party, have a party. Get food. Invite people.\" Each group writes one reply that says what is wrong and what they want instead. Vote for the clearest one."
                }
            ],
            lastQuestions: [
                "Everyone names the four parts of a strong prompt: the job, the background, the limits and the format.",
                "Everyone writes one prompt they would really use this week, with nothing private in it.",
                "Everyone writes one thing they should never type into a chatbot, and why."
            ],
            ifStuck: "Have them say what they want out loud, as if they were asking a friend. Then they write down exactly what they said and add one detail.",
            ifEarly: "Play Spin the SCRIPT again and go for all four parts every round.",
            hardQuestion: {
                question: "So a perfect prompt gets a perfect answer?",
                answer: "A clear prompt gets you closer to what you want. The facts can still be wrong, so you still check them."
            }
        }
    ];

    // What students do on the computer: by module, then goal, then how long the class is
    static COMPUTER_WORK = [
        [
            ["Lesson 1.", "Lessons 1 and 2.", "Lessons 1 and 2, then Word Snake."],
            ["Lesson 3.", "Lesson 3, then Be the SCRIPT.", "Lesson 3, Be the SCRIPT, then the quiz."],
            [
                "The quiz.",
                "One round of Be the SCRIPT, then the quiz.",
                "Be the SCRIPT, the quiz, then back to the lesson that gave them trouble."
            ]
        ],
        [
            ["Lesson 1.", "Lessons 1 and 2.", "Lessons 1 and 2, then Solitaire."],
            [
                "Lesson 3.",
                "Lesson 3, then Hallucination Hunter.",
                "Lesson 3, Hallucination Hunter, then the quiz."
            ],
            [
                "The quiz.",
                "One round of Hallucination Hunter, then the quiz.",
                "Hallucination Hunter, the quiz, then back to the lesson that gave them trouble."
            ]
        ],
        [
            ["Lesson 1.", "Lessons 1 and 2.", "Lessons 1 and 2, then a start on Lesson 3."],
            ["Lesson 3.", "Lesson 3, then Spin the SCRIPT.", "Lesson 3, Spin the SCRIPT, then the quiz."],
            [
                "The quiz.",
                "One round of Spin the SCRIPT, then the quiz.",
                "Spin the SCRIPT, the quiz, then back to the lesson that gave them trouble."
            ]
        ]
    ];
}
