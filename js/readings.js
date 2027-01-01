// The reading that goes with each lesson. Every one was written for OffScript.
class Readings {
    // One list per module, one reading per lesson
    static MODULES = [
        [
            {
                title: "What AI is, and how a chatbot builds an answer",
                minutes: 1,
                parts: [
                    {
                        title: "AI does different jobs",
                        text: [
                            "Artificial intelligence (AI) means computer systems that do jobs we usually link with human thinking.",
                            "Think of recognizing a face, predicting the weather or using language. Chatbots are just one kind. Here are four jobs AI can do."
                        ]
                    },
                    {
                        title: "Rules or examples?",
                        text: [
                            "How does a computer spot junk email? Some computers follow rules people wrote. Others learn from examples.",
                            "A rule could be: \"Block emails that say FREE MONEY.\" Learning is different. The computer studies thousands of emails people marked as junk, finds patterns in them, then sorts new ones."
                        ],
                        word: {
                            name: "machine learning",
                            meaning: "A way to build AI where the computer finds patterns in examples people give it."
                        }
                    },
                    {
                        title: "What is inside a chatbot?",
                        text: [
                            "The part of a chatbot that writes is called a language model.",
                            "What you type is called a prompt. The model writes by predicting what comes next, like you did in the warm-up."
                        ],
                        word: {
                            name: "language model",
                            meaning: "A computer system that predicts what comes next in a text."
                        }
                    },
                    {
                        title: "Likely is not the same as true",
                        text: [
                            "A high score means a token is likely to come next. Likely sentences are often true, but not always.",
                            "Try \"Chocolate milk comes from brown cows.\" Each word fits the words around it. The sentence is still false."
                        ],
                        word: {
                            name: "probability",
                            meaning: "A number for how likely something is. These scores are probabilities."
                        }
                    }
                ]
            },
            {
                title: "Where it learned all that",
                minutes: 2,
                parts: [
                    {
                        title: "Training is practice",
                        text: [
                            "A new model starts with no idea. It gets better by guessing, checking and adjusting.",
                            "The computer guesses the next piece of a real text, then looks at the piece that was really there. It adjusts its numbers, so that piece scores higher next time. After a huge number of rounds, those numbers are good at scoring what comes next."
                        ],
                        word: {
                            name: "training",
                            meaning: "Practice that sets a model's numbers: guess, check, adjust, repeat."
                        }
                    },
                    {
                        title: "What is in the pile?",
                        text: [
                            "You used a few sentences. A real model practices on a huge pile of text, called its training data.",
                            "The model keeps mostly patterns from the pile, not a library of pages. Nobody marks each page true or false. So a mistake that gets repeated a lot can become a strong pattern too."
                        ],
                        word: {
                            name: "training data",
                            meaning: "The examples an AI learns from. For a chatbot, mostly text. We also call it the pile."
                        }
                    },
                    {
                        title: "People shape it",
                        text: [
                            "You fed SCRIPT. For a real AI, people choose what goes in the pile and what comes out.",
                            "Taking pages out is called filtering. After the first training, a model mostly just continues text. So people train it more, on examples of good answers. That helps it answer you."
                        ],
                        word: {
                            name: "filter",
                            meaning: "To remove pages using a rule, such as \"delete pages with this word.\""
                        }
                    },
                    {
                        title: "A real filter misfired",
                        text: [
                            "A real banned-word list also hit good pages. It hit some ways of writing English much harder than others.",
                            "The builders of C4, a big set of web pages, used the list to remove offensive pages. But those ways of writing are not offensive. An unfair lean like this is called bias. Nobody has to plan it. It can also happen when a pile just leaves things out."
                        ],
                        word: { name: "bias", meaning: "An unfair lean toward or against some people or things." }
                    },
                    {
                        title: "The pile stops growing",
                        text: [
                            "Some news is too new for the pile. Training data stops at a cutoff date.",
                            "Some chatbots can search the web to catch up. Your chat does not change the model right then. But the app may save your chats, and the company may train on them later."
                        ],
                        word: {
                            name: "cutoff date",
                            meaning: "Roughly, the date when a model's training data stops."
                        }
                    }
                ]
            },
            {
                title: "Why it sounds so sure",
                minutes: 1,
                parts: [
                    {
                        title: "That really happened",
                        text: [
                            "ChatGPT made up court cases, and two New York lawyers gave them to a judge.",
                            "In June 2023 the lawyers and their law firm were ordered to pay $5,000. Using AI was not the problem. Handing in fakes and defending them was. So why did it sound so sure?"
                        ]
                    },
                    {
                        title: "Smooth does not mean checked",
                        text: [
                            "Nobody checked that bridge. A sentence can sound perfect and still be false.",
                            "In its first training, a model practices guessing what comes next. No step there checks if a sentence is true. Later training helps, but mistakes still get through, and they sound just as smooth."
                        ],
                        word: {
                            name: "hallucination",
                            meaning: "An AI answer that sounds believable but is false or made up."
                        }
                    },
                    {
                        title: "Tone is a small clue",
                        text: [
                            "Words like \"I promise\" and \"definitely\" make an answer sound surer, but they add no proof.",
                            "How something sounds is called its tone. Does a sure tone tell you anything? A little. In one study, sure AI answers were wrong less often than unsure ones, but still almost half the time."
                        ]
                    },
                    {
                        title: "It says \"I,\" but who?",
                        text: [
                            "There is no person behind that sure voice. When a chatbot writes \"I think\" or \"I am sure,\" that is more text.",
                            "In 1966, a chatbot called ELIZA often answered people with questions. Some people still told it private feelings. Do today's chatbots understand us? Experts still argue about that."
                        ]
                    }
                ]
            }
        ],
        [
            {
                title: "What a hallucination is",
                minutes: 2,
                parts: [
                    {
                        title: "What is a hallucination?",
                        text: [
                            "A hallucination is an AI answer that sounds believable but is false or made up.",
                            "Plenty of AI answers are fine. But one can be a whole fake story, or have one small wrong detail, like a date, a name or a quote. That is why it is easy to miss."
                        ],
                        word: {
                            name: "hallucination",
                            meaning: "An AI answer that sounds believable but is false or made up."
                        }
                    },
                    {
                        title: "It is not lying",
                        text: [
                            "A lie means someone knows the truth and hides it. A chatbot is not doing that.",
                            "It builds text that is likely to come next. Nothing in that step checks if the text is true. So the true parts and the made-up parts come out the same way, in the same voice."
                        ]
                    },
                    {
                        title: "Three ways to be wrong",
                        text: [
                            "Not every bad answer is a hallucination. An answer can also be out of date or one-sided.",
                            "Knowing which kind you have tells you how to fix it. A made-up part has to go. An old answer needs newer facts. A one-sided answer needs the rest of the story."
                        ],
                        word: {
                            name: "one-sided",
                            meaning: "True as far as it goes, but it leaves out something important."
                        }
                    },
                    {
                        title: "An answer is a stack of claims",
                        text: [
                            "A claim is one statement that can be true or false. Most answers have several.",
                            "If you ask \"is this answer right?\" you get stuck. If you ask \"is this one claim right?\" you can go look. So the first move is to pull the answer apart."
                        ],
                        word: {
                            name: "claim",
                            meaning: "One statement that can be checked and found true or false."
                        }
                    },
                    {
                        title: "That really happened",
                        text: [
                            "In May 2025, big newspapers printed a summer reading list. Only 5 of the 15 books were real.",
                            "A writer had used AI for part of the list and did not check it. The made-up books were credited to real authors, with believable descriptions. The Chicago Sun-Times was one of the papers that ran it."
                        ]
                    }
                ]
            },
            {
                title: "Why AI invents facts and sources",
                minutes: 2,
                parts: [
                    {
                        title: "Sources have a pattern",
                        text: [
                            "A source tells you where a fact came from. A citation is the short note that names it.",
                            "Citations almost always look the same: who wrote it, what it is called, where it was published, and the year. That is helpful for people. It also means the shape is very easy to copy."
                        ],
                        word: {
                            name: "citation",
                            meaning: "A short note that says where a fact came from: author, title, publisher, year."
                        }
                    },
                    {
                        title: "AI copies the shape too",
                        text: [
                            "A chatbot has seen a huge number of citations. So it is very good at writing text that looks like one.",
                            "It picks a likely name, then a likely title, then a likely journal, which is a magazine where researchers publish studies. Unless it searches, it does not open a library to see if the thing is there. The pieces can even be real while the whole is fake."
                        ]
                    },
                    {
                        title: "Better is not the same as fixed",
                        text: [
                            "The newer version in that study, GPT-4, did better. But 18 of every 100 sources were still made up.",
                            "Even some of the real sources had wrong details, like the year or page. Almost all of the fake articles named a real journal. So \"I know that journal\" is not enough. You have to find the article itself."
                        ]
                    },
                    {
                        title: "Real source, wrong claim",
                        text: [
                            "Here is the twist. Sometimes the source is real, and it does not say what the AI told you.",
                            "So finding it is only half the job. You also have to open it and see if it backs up the claim. A real link next to a false sentence is still a false sentence."
                        ],
                        word: { name: "evidence", meaning: "Facts that help show whether a claim is true." }
                    },
                    {
                        title: "That really happened",
                        text: [
                            "Air Canada's chatbot gave a customer the wrong rule. In 2024 the airline was ordered to pay about $812 Canadian.",
                            "The airline said the chatbot was responsible for its own words. The tribunal disagreed: a company is responsible for what is on its website. Wrong answers cost real people real money, so the ones that matter are worth a check."
                        ]
                    }
                ]
            },
            {
                title: "How to check before you trust it",
                minutes: 1,
                parts: [
                    {
                        title: "Read sideways",
                        text: [
                            "Lateral reading means leaving the page to see what other sources say about it. Lateral means sideways.",
                            "Researchers compared professional fact checkers with students. Students stayed on the page and judged how it looked. Fact checkers quickly opened new tabs. They were faster, and right more often."
                        ],
                        word: {
                            name: "lateral reading",
                            meaning: "Leaving a page or an answer to see what other sources say about it."
                        }
                    },
                    {
                        title: "Check what matters first",
                        text: [
                            "You will never check every sentence. Start with the ones that would hurt if they were wrong.",
                            "Names, numbers, dates, quotes and sources go first. So does anything about health, money or safety. An exact detail is not a sign of a fake. True facts are exact too. It is just worth a look."
                        ]
                    },
                    {
                        title: "Who would know?",
                        text: [
                            "The best place to check is as close to the original as you can get.",
                            "For a school rule, that is the school. For a law, the government. For a study, the study itself. A second website that copied the first one does not count as a second opinion. Look for sources that found out on their own."
                        ],
                        word: {
                            name: "independent sources",
                            meaning: "Sources that found something out separately, not by copying each other."
                        }
                    },
                    {
                        title: "Keep it, fix it or toss it",
                        text: [
                            "A check ends with a decision. You have three choices.",
                            "If it is true, keep it and note where you found it. If one part is wrong, fix that part. If you cannot find it anywhere, toss it. \"I could not find it\" is a real answer, not a failure."
                        ]
                    }
                ]
            }
        ],
        [
            {
                title: "How to say what you really want",
                minutes: 1,
                parts: [
                    {
                        title: "It only knows what it is given",
                        text: [
                            "A chatbot works from what it is given. That is mostly your words. Some also save notes from old chats. It cannot see your face, your plan, or a homework sheet you did not share.",
                            "A friend might know what \"help me with this\" means, because your friend was there. A chatbot was not. If something matters and you left it out, the chatbot has to fill the hole with something likely."
                        ],
                        word: { name: "prompt", meaning: "What you type to a chatbot to tell it what you want." }
                    },
                    {
                        title: "Give it a job and a topic",
                        text: [
                            "Start with a job word: explain, list, compare, quiz, plan. Then say what it is about.",
                            "\"Volcanoes\" is only a topic. \"Explain why volcanoes erupt\" has a job and a topic, so there is less to guess. If a prompt leaves out what matters, it is vague. If it includes what matters, it is specific."
                        ],
                        word: {
                            name: "vague",
                            meaning: "Not clear about what is wanted. The opposite is specific."
                        }
                    },
                    {
                        title: "Is this a job for AI?",
                        text: [
                            "Before you ask how to prompt, ask if you should. AI is good for some jobs and bad for others.",
                            "It can help you brainstorm, practice, or see something explained another way. It is a bad pick when you need to learn by doing it yourself, when only a real person can answer, or when a wrong answer could hurt someone."
                        ]
                    }
                ]
            },
            {
                title: "What details to give it",
                minutes: 1,
                parts: [
                    {
                        title: "The four parts",
                        text: [
                            "A strong prompt can have four parts: the job, the background, the limits and the format.",
                            "You already know the job. Background is who it is for and why. Limits are how much, or what to leave out. Format is the shape: a list, a table, steps. You do not always need all four."
                        ],
                        word: {
                            name: "format",
                            meaning: "The shape of the answer, like a list, a table or steps."
                        }
                    },
                    {
                        title: "Who is it for?",
                        text: [
                            "Saying who the answer is for changes the words, the length and the examples.",
                            "\"Explain gravity\" could be for a five-year-old or a rocket scientist. \"Explain gravity to a 9th grader who plays soccer\" gives it something to aim at. You can also give an example of what you like, so it has something to copy."
                        ],
                        word: { name: "audience", meaning: "The people something is made for." }
                    },
                    {
                        title: "What never goes in",
                        text: [
                            "Do not type anything you would not want a stranger to have.",
                            "Chats can be saved. Some are read by people, or used to train new models. They can also leak if a company gets hacked. So leave out passwords, your full name, address, birth date, ID numbers, bank details and health records."
                        ],
                        word: {
                            name: "private information",
                            meaning: "Details that could be used to find you, pretend to be you or hurt you."
                        }
                    },
                    {
                        title: "Other people count too",
                        text: [
                            "Your friends did not agree to be in your chat. Neither did the people in your photos.",
                            "Swap the details instead: \"a friend,\" \"my coach,\" \"a kid in my class.\" You still get useful advice. Do not upload other people's messages, or photos of other kids."
                        ]
                    }
                ]
            },
            {
                title: "How to fix a bad answer",
                minutes: 1,
                parts: [
                    {
                        title: "It is a back and forth",
                        text: [
                            "Your first prompt is a first try. You can keep going in the same chat.",
                            "The next message you send is called a follow-up. The chatbot works from the whole chat so far, so you do not have to repeat everything. You only have to say what should change."
                        ],
                        word: {
                            name: "follow-up",
                            meaning: "Another message in the same chat that builds on the last answer."
                        }
                    },
                    {
                        title: "Name it, then say what you want",
                        text: [
                            "\"Make it better\" does not work because it hides the problem. Better how?",
                            "Use two parts: what is wrong, and what you want instead. \"This is too hard. Explain it again with a kitchen as the example.\" Now there is nothing left to guess."
                        ]
                    },
                    {
                        title: "Better is not the same as true",
                        text: [
                            "A good prompt gets you a clearer answer. It does not make the facts right.",
                            "You can type \"only use true facts.\" It may help, but the chatbot can still get things wrong and sound just as sure. So when a fact matters, do what you learned in Module 2: leave the chat and look it up."
                        ]
                    }
                ]
            }
        ]
    ];
}
