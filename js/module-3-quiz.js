// The quiz looks for a list called "quizBank". The first option is always the right one.
const quizBank = [
    {
        lesson: 0,
        question: "Why does a chatbot sometimes answer a question you did not mean?",
        options: [
            "It works from your words and guesses the rest",
            "It skips words when your prompt is short",
            "It can only answer questions it has seen before"
        ],
        why: "Whatever you leave out gets filled with a guess."
    },
    {
        lesson: 0,
        question: "Which prompt is the most specific?",
        options: ["List 3 reasons the Roman Empire fell", "Tell me about Rome", "Rome, but interesting"],
        why: "It has a job, a topic and how many."
    },
    {
        lesson: 0,
        question: "What does the prompt \"sharks\" need most?",
        options: ["A job, like explain or compare", "The word please", "A stronger word, like amazing sharks"],
        why: "It is a topic with nothing to do."
    },
    {
        lesson: 0,
        question: "Which one should you take to a real person first?",
        options: ["A health problem that worries you", "A name for your fantasy team", "Extra vocabulary practice"],
        why: "When a wrong answer could hurt you, ask a person."
    },
    {
        lesson: 1,
        question: "\"No more than 100 words.\" Which part of a prompt is that?",
        options: ["Limits", "Background", "Job"],
        why: "It says how much."
    },
    {
        lesson: 1,
        question: "\"It is for my grandma, who is new to phones.\" Which part is that?",
        options: ["Background", "Format", "Limits"],
        why: "It says who the answer is for."
    },
    {
        lesson: 1,
        question: "You want to compare three summer camps. Which format fits best?",
        options: ["A table", "One long paragraph", "A list of steps"],
        why: "Tables line things up side by side."
    },
    {
        lesson: 1,
        question: "Which of these should never go in a prompt?",
        options: ["Your password", "Your grade level", "The topic of your essay"],
        why: "Chats can be saved, read or leaked."
    },
    {
        lesson: 1,
        question: "You want advice about a friend's problem. What do you do about their name?",
        options: ["Say \"a friend\" instead", "Use it, since they will not know", "Use only the last name"],
        why: "It was not yours to share, and the advice is the same."
    },
    {
        lesson: 2,
        question: "The answer is too hard to understand. Which follow-up is best?",
        options: ["Too hard. Explain it with a sports example", "Too hard. Try again", "Make it better"],
        why: "It names the problem and the fix."
    },
    {
        lesson: 2,
        question: "What does a follow-up build on?",
        options: ["The whole chat so far", "Only the last word you typed", "Nothing. It starts from zero"],
        why: "That is why you do not have to repeat yourself."
    },
    {
        lesson: 2,
        question: "You wrote a great prompt and got a clear, neat answer. What do you know about the facts in it?",
        options: [
            "They still need a check",
            "They are right, because the prompt was good",
            "They are wrong, because it is AI"
        ],
        why: "Clear is not the same as true."
    },
    {
        lesson: 2,
        question: "A chatbot gives you the title of a study. When can you use it?",
        options: ["After you find it and read it", "Right away, since it has a title", "After you ask if it is real"],
        why: "It might not exist. Look it up outside the chat."
    },
    {
        lesson: 2,
        question: "A chat has gone completely off track. What often helps?",
        options: [
            "A new chat with one clear prompt",
            "The same message in capital letters",
            "Ten more tiny corrections"
        ],
        why: "Start clean and use what you learned."
    },
    {
        lesson: 0,
        question: "Someone types \"help me with this\" and nothing else. What will the chatbot do?",
        options: [
            "Guess what \"this\" is, and answer the guess",
            "Look at the homework on the desk",
            "Wait until you explain"
        ],
        why: "It cannot see what you did not give it."
    },
    {
        lesson: 0,
        question: "Your homework is to write your own opinion of a song. Who should do it?",
        options: [
            "You, because the point is your own opinion",
            "A chatbot, because it knows more songs",
            "A chatbot, if you change a few words"
        ],
        why: "If the point is for you to do it, do it."
    },
    {
        lesson: 1,
        question: "\"Put it in a numbered list.\" Which part of a prompt is that?",
        options: ["Format", "Background", "Job"],
        why: "It says what shape the answer should have."
    },
    {
        lesson: 1,
        question: "You want to send a screenshot of your homework. What should you do first?",
        options: [
            "Crop out names, logins and anything private",
            "Nothing. Pictures are always private",
            "Ask the chatbot to ignore the private parts"
        ],
        why: "Pictures count too. Once it is sent, it may be saved."
    },
    {
        lesson: 2,
        question: "What two things does a good follow-up say?",
        options: [
            "What is wrong, and what you want instead",
            "That it is bad, and that you are upset",
            "Your name, and your question again"
        ],
        why: "Then there is nothing left to guess."
    },
    {
        lesson: 2,
        question: "You add \"only use true facts\" to your prompt. What should you still do?",
        options: ["Check the facts that matter", "Nothing. That line fixes it", "Say it twice to be safe"],
        why: "It may help, but it is not a check."
    }
];
