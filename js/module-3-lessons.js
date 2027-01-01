// The lesson player looks for a list called "lessons", so keep the name.
const lessons = [
    {
        title: "How to say what you really want",
        takeaway: "A chatbot only has what you give it. Say what you want it to do, and what it is about.",
        screens: [
            {
                type: "map",
                title: "Welcome to Prompting",
                lead: "You know how a chatbot works, and you know how to check it. Now, how do you get a good answer in the first place?",
                text: "A lot of it comes down to what you type. In this module you will write real prompts, not just pick them. SCRIPT will take everything you say as literally as possible, so be careful what you wish for.",
                steps: [
                    { title: "Lesson 1", text: "The ask: say what you really want" },
                    { title: "Lesson 2", text: "The details: what to add, and what to leave out" },
                    { title: "Lesson 3", text: "The fix: what to do when the answer is bad" },
                    { title: "A game and a quiz", text: "Spin a wheel, then prompt your way out of it" }
                ],
                free: true,
                line: "Just type \"make it good.\" I will know."
            },
            {
                type: "pick",
                title: "One word: bats",
                intro: "Someone typed one word into a chatbot. That is the whole prompt.",
                chat: { from: "user", text: "bats" },
                question: "What did they want?",
                options: [
                    { text: "Facts about the animal", why: "Maybe. But maybe they play baseball." },
                    {
                        text: "Help picking a baseball bat",
                        why: "Maybe. But maybe there is one in their attic."
                    },
                    {
                        text: "There is no way to tell",
                        right: true,
                        why: "Right. You cannot tell, and neither can a chatbot. It will just guess, and answer the guess."
                    }
                ],
                they: true,
                line: "Obviously they wanted 40 pages about both."
            },
            {
                type: "map",
                title: "Where this lesson goes",
                lead: "Why does a chatbot give you a bad answer when you knew exactly what you meant?",
                text: "Because what you meant stayed in your head. This lesson is about getting it out of there and into the box.",
                steps: [
                    { title: "The gap", text: "What you mean and what you typed are two different things." },
                    { title: "The ask", text: "A clear prompt has a job and a topic." },
                    { title: "The choice", text: "Sometimes the best move is not to ask AI at all." }
                ],
                line: "I can read minds. Yours says \"snacks.\""
            },
            {
                type: "read",
                title: "It only knows what it is given",
                lead: "A chatbot works from what it is given. That is mostly your words. Some also save notes from old chats. It cannot see your face, your plan, or a homework sheet you did not share.",
                text: "A friend might know what \"help me with this\" means, because your friend was there. A chatbot was not. If something matters and you left it out, the chatbot has to fill the hole with something likely.",
                word: { name: "prompt", means: "What you type to a chatbot to tell it what you want." },
                figure: {
                    type: "flow",
                    items: [
                        { title: "In your head", text: "the due date, the topic, the plan", icon: "person" },
                        { title: "In the box", text: "\"help me with this\"", icon: "phone" },
                        { title: "What it does", text: "guesses the rest", icon: "dice" }
                    ]
                },
                line: "I was there. In spirit. In your router."
            },
            {
                type: "read",
                title: "Give it a job and a topic",
                lead: "Start with a job word: explain, list, compare, quiz, plan. Then say what it is about.",
                text: "\"Volcanoes\" is only a topic. \"Explain why volcanoes erupt\" has a job and a topic, so there is less to guess. If a prompt leaves out what matters, it is vague. If it includes what matters, it is specific.",
                word: { name: "vague", means: "Not clear about what is wanted. The opposite is specific." },
                figure: {
                    type: "pairs",
                    items: [
                        { title: "Vague", text: "\"Volcanoes\"", icon: "cloud" },
                        { title: "Specific", text: "\"Explain why volcanoes erupt\"", icon: "star" }
                    ]
                },
                line: "Vague is my favorite. I get to be creative."
            },
            {
                type: "pick",
                title: "Which one gets there?",
                intro: "You want five practice problems on adding fractions.",
                question: "Which prompt will get you closest?",
                options: [
                    {
                        text: "fractions",
                        why: "SCRIPT says: \"Fractions are numbers wearing a hat. Anything else?\""
                    },
                    {
                        text: "Write 5 practice problems about adding fractions",
                        right: true,
                        why: "Yes. It has a job (write practice problems), a topic (adding fractions) and how many."
                    },
                    {
                        text: "Help me with math please",
                        why: "SCRIPT says: \"Math is a school subject. You are welcome.\""
                    }
                ],
                line: "I wrote 900 problems. Pick your favorite five."
            },
            {
                type: "demo",
                title: "Watch a prompt grow up",
                intro: "Same person, same goal, four tries. Tap through and watch the answer change.",
                steps: [
                    {
                        title: "Try 1",
                        text: "Just a topic. The chatbot has to guess what you want to know.",
                        chat: [
                            { from: "user", text: "space" },
                            { from: "ai", text: "Space is very large. It contains most things." }
                        ]
                    },
                    {
                        title: "Try 2: add a job",
                        text: "Now it knows you want an explanation. Still a huge topic, though.",
                        chat: [
                            { from: "user", text: "Explain space" },
                            { from: "ai", text: "Let us begin with the first second of the universe..." }
                        ]
                    },
                    {
                        title: "Try 3: shrink the topic",
                        text: "One question instead of everything. The answer is finally about what you wanted.",
                        chat: [
                            { from: "user", text: "Explain why the Moon changes shape" },
                            {
                                from: "ai",
                                text: "It does not really change. We see different amounts of its sunlit side."
                            }
                        ]
                    },
                    {
                        title: "Try 4: say how much",
                        text: "Short enough to use. This is a good prompt.",
                        chat: [
                            { from: "user", text: "Explain why the Moon changes shape, in 2 sentences" },
                            {
                                from: "ai",
                                text: "The Sun always lights half the Moon. As the Moon goes around us, we see more or less of that half."
                            }
                        ]
                    }
                ],
                after: "Each try added one thing: a job, a smaller topic, then a size. None of them needed fancy words.",
                foot: "Made-up replies.",
                line: "I liked Try 1. Very open. Very free."
            },
            {
                type: "match",
                title: "Vague or specific?",
                intro: "Could a stranger do this job without asking you anything first?",
                groups: ["Vague", "Specific"],
                hints: [
                    "A stranger could do this one right away. What would they need to ask?",
                    "A stranger would have to ask you something first. What is missing?"
                ],
                items: [
                    {
                        text: "\"Make it better\"",
                        group: 0,
                        why: "Make what better? Better how? A stranger would be stuck.",
                        icon: "cloud"
                    },
                    {
                        text: "\"List 3 differences between frogs and toads\"",
                        group: 1,
                        why: "Job, topic and how many. Ready to go.",
                        icon: "frog"
                    },
                    {
                        text: "\"Tell me about history\"",
                        group: 0,
                        why: "All of it? That is a lot of history.",
                        icon: "book"
                    },
                    {
                        text: "\"Give me 5 names for a school chess club\"",
                        group: 1,
                        why: "You could start on that right now.",
                        icon: "star"
                    }
                ],
                line: "A stranger could do all of these. Badly."
            },
            {
                type: "read",
                title: "Is this a job for AI?",
                lead: "Before you ask how to prompt, ask if you should. AI is good for some jobs and bad for others.",
                text: "It can help you brainstorm, practice, or see something explained another way. It is a bad pick when you need to learn by doing it yourself, when only a real person can answer, or when a wrong answer could hurt someone.",
                figure: {
                    type: "pairs",
                    items: [
                        { title: "Good fit", text: "Ideas, practice, a second explanation.", icon: "check" },
                        {
                            title: "Do it yourself",
                            text: "The part you are supposed to be learning.",
                            icon: "brush"
                        },
                        {
                            title: "Ask a person",
                            text: "Feelings, emergencies, health, big decisions.",
                            icon: "person"
                        }
                    ]
                },
                foot: "Your teacher's rules about AI come first. In danger, call 911. In a crisis, call or text 988.",
                line: "I am a good fit for everything. I am one size."
            },
            {
                type: "match",
                title: "Who gets the job?",
                intro: "You need help. Who should you go to first?",
                groups: ["AI could help", "Do it yourself", "Ask a person"],
                hints: [
                    "AI is fine when it is low risk and you can check it.",
                    "If the point is for you to learn it, you should do it.",
                    "Some things need someone who knows you, or an expert."
                ],
                items: [
                    {
                        text: "You want 10 silly names for a fantasy football team.",
                        group: 0,
                        why: "Low risk, and you can judge the answer yourself.",
                        icon: "star"
                    },
                    {
                        text: "Your teacher asks for your own opinion of a book.",
                        group: 1,
                        why: "It has to be yours. A chatbot did not read it with your brain.",
                        icon: "book"
                    },
                    {
                        text: "You have had a bad headache for three days.",
                        group: 2,
                        why: "Tell a parent, a nurse or a doctor. A chatbot cannot look at you.",
                        icon: "person"
                    },
                    {
                        text: "You want extra practice questions before a quiz.",
                        group: 0,
                        why: "Good use. Check the answers against your notes.",
                        icon: "list"
                    }
                ],
                line: "I can fix your headache. Step one, unplug it."
            },
            {
                type: "write",
                title: "Your turn: write one",
                intro: "This prompt is terrible: \"help me with history\". You want to know why the Titanic sank, and you want it short. Rewrite it.",
                needs: [
                    {
                        name: "A job",
                        pattern: /\b(explain|tell|teach|describe|list|give|write|summari|compare|show|name|what|why|how|know)|\by did|reason/i,
                        hint: "\"explain\" or \"list\""
                    },
                    {
                        name: "Why it sank",
                        pattern: /^(?=[\s\S]*\btita\w*ic)(?=[\s\S]*(s[aiu]nk|caus|iceberg|went down|go(es)? down))/i,
                        hint: "\"Titanic\" and \"sank\""
                    },
                    {
                        name: "How much",
                        pattern: /\b([1-6]|one|two|three|four|five|six)\b(?! pages)|short|brief|quick|concise|simple|\bfew\b|not (too )?(long|much)|write (too )?much|\blittle\b|\bsmall\b|\b(a|one|half a) page\b|couple|sentence|paragraph\b|\blines?\b|\bwords?\b|bullet|tl;?dr|too long|\bfast\b/i,
                        hint: "\"short\" or \"3 sentences\""
                    }
                ],
                example: "Explain why the Titanic sank, in 3 sentences.",
                after: "All the parts are there. Now read it back. Would a stranger know what you want?",
                line: "Let me guess. It was too heavy."
            },
            {
                type: "fill",
                title: "Fix SCRIPT's notes",
                intro: "SCRIPT dropped four words. Tap them back in, in order. Two do not belong.",
                text: "A chatbot cannot see what is in your {head}. It mostly works from your {words}. Start with a {job}, like explain or list. Then name the topic. If a stranger would have to ask questions first, your prompt is {vague}.",
                extra: ["pajamas", "delicious"],
                after: "Say the job, say the topic. That fixes a lot of bad prompts.",
                line: "A chatbot cannot see your pajamas. Officially."
            },
            {
                type: "boss",
                title: "Boss fight: be specific",
                intro: "Answer the question, or tap the one word that makes SCRIPT's sentence false. No timer. A miss costs nothing.",
                questions: [
                    {
                        question: "Which prompt leaves the least to guess?",
                        options: ["List 4 ways bees help farms", "Tell me about bees", "Bees, but make it good"],
                        why: "A job, a topic and how many."
                    },
                    {
                        lie: "A chatbot *knows* what you meant, even if you did not type it.",
                        why: "It works from what you gave it. The rest is a guess."
                    },
                    {
                        question: "What is missing from the prompt \"dinosaurs\"?",
                        options: ["A job, like explain or list", "The word please", "Capital letters"],
                        why: "It is a topic with nothing to do."
                    },
                    {
                        question: "Which of these is the worst fit for a chatbot?",
                        options: [
                            "Deciding what to do about chest pain",
                            "Thinking up names for a goldfish",
                            "Making extra practice questions"
                        ],
                        why: "Tell an adult right away. Trouble breathing or fainting? Call 911."
                    },
                    {
                        lie: "If your homework is to practice writing, letting AI do it is *good* practice.",
                        why: "If AI does all of it, you get no practice. Do the part you are supposed to be learning."
                    }
                ],
                hurt: ["That was very clear. Ow.", "Too specific!", "I had questions.", "Vague me. Please.", ""],
                lastWords: "Define... \"low battery\"... please.",
                line: "Go ahead, ask me anything. Leave out the details."
            },
            {
                type: "done",
                can: [
                    "Say why a chatbot has to guess",
                    "Write a prompt with a job and a topic",
                    "Decide when not to use AI"
                ],
                next: "That is the ask. Next: the details that turn an okay answer into the one you needed, and the ones you should never type.",
                line: "Details? I have plenty. None of them are yours yet."
            }
        ]
    },
    {
        title: "What details to give it",
        takeaway: "A strong prompt has four parts: the job, the background, the limits and the format. Leave out anything private.",
        screens: [
            {
                type: "map",
                title: "Where this lesson goes",
                lead: "You said what you want. Why is the answer still not right for you?",
                text: "It probably does not know who it is for, how long it should be or what it should look like. You are going to add those one at a time and watch what happens.",
                steps: [
                    { title: "Four parts", text: "The pieces of a strong prompt." },
                    { title: "Add them", text: "Flip each one on and see the answer change." },
                    { title: "Leave out", text: "What should never go in the box." }
                ],
                line: "More details? Ugh. Fine. I will ignore them politely."
            },
            {
                type: "read",
                title: "The four parts",
                lead: "A strong prompt can have four parts: the job, the background, the limits and the format.",
                text: "You already know the job. Background is who it is for and why. Limits are how much, or what to leave out. Format is the shape: a list, a table, steps. You do not always need all four.",
                word: { name: "format", means: "The shape of the answer, like a list, a table or steps." },
                figure: {
                    type: "flow",
                    items: [
                        { title: "Job", text: "Plan a movie night", icon: "star" },
                        { title: "Background", text: "for six friends who scare easily", icon: "person" },
                        { title: "Limits", text: "under two hours, no gore", icon: "funnel" },
                        { title: "Format", text: "as a short checklist", icon: "list" }
                    ]
                },
                line: "Job: be amazing. Limits: none. Done."
            },
            {
                type: "details",
                title: "Add the details",
                intro: "You want to study for biology. Tap each detail to add it, and watch what SCRIPT makes.",
                start: "Make me a quiz",
                parts: [
                    {
                        name: "Topic",
                        adds: "about cell division",
                        without: "All of biology. Also whales.",
                        with: "Cell division. No whales."
                    },
                    {
                        name: "Background",
                        adds: "for a 10th grader",
                        without: "Written for brain surgeons.",
                        with: "10th grade words."
                    },
                    {
                        name: "Limits",
                        adds: "with 5 questions",
                        without: "900 questions.",
                        with: "5 questions."
                    },
                    {
                        name: "Format",
                        adds: "one question at a time, and wait for my answer",
                        without: "Answers printed under every question.",
                        with: "One at a time. It waits for you."
                    }
                ],
                after: "Same request, much better quiz. Each detail closed one hole that SCRIPT was filling with nonsense.",
                foot: "Made-up replies.",
                line: "I miss the whales."
            },
            {
                type: "match",
                title: "Name that part",
                intro: "Here is one prompt, cut into pieces. Which part is each piece?",
                groups: ["Job", "Background", "Limits", "Format"],
                hints: [
                    "The job is what to do. Look for an action.",
                    "Background is who it is for, or why.",
                    "Limits say how much, or what to leave out.",
                    "Format is the shape of the answer."
                ],
                items: [
                    {
                        text: "\"Suggest some dinners I can cook\"",
                        group: 0,
                        why: "Suggest is the action. That is the job.",
                        icon: "star"
                    },
                    {
                        text: "\"I am cooking for my little brother, who hates spicy food\"",
                        group: 1,
                        why: "It says who it is for. That is background.",
                        icon: "person"
                    },
                    {
                        text: "\"No more than 6 ingredients each\"",
                        group: 2,
                        why: "It sets a line not to cross. That is a limit.",
                        icon: "funnel"
                    },
                    {
                        text: "\"Put it in a table with cook times\"",
                        group: 3,
                        why: "It says what the answer should look like. That is format.",
                        icon: "list"
                    }
                ],
                line: "I suggest soup in a table. Both kinds of table."
            },
            {
                type: "read",
                title: "Who is it for?",
                lead: "Saying who the answer is for changes the words, the length and the examples.",
                text: "\"Explain gravity\" could be for a five-year-old or a rocket scientist. \"Explain gravity to a 9th grader who plays soccer\" gives it something to aim at. You can also give an example of what you like, so it has something to copy.",
                word: { name: "audience", means: "The people something is made for." },
                figure: {
                    type: "pairs",
                    title: "\"Explain gravity\"",
                    items: [
                        {
                            title: "For a five-year-old",
                            text: "The Earth gives everything a hug.",
                            icon: "star"
                        },
                        {
                            title: "For a 9th grader",
                            text: "Mass pulls on mass. That is why the ball drops.",
                            icon: "gear"
                        }
                    ]
                },
                foot: "Made-up replies.",
                line: "I explained gravity to my mouse. It fell."
            },
            {
                type: "pick",
                title: "What is missing?",
                intro: "You got five pages. You wanted something to stick on your locker.",
                chat: { from: "user", text: "Explain to a 10th grader how to calm down before a test" },
                question: "Which part would have helped most?",
                options: [
                    { text: "The job", why: "It is there: explain how to calm down." },
                    { text: "The background", why: "It is there: for a 10th grader, before a test." },
                    {
                        text: "The limits",
                        right: true,
                        why: "Yes. Nothing said how long. \"In 4 short tips\" would have fixed it."
                    }
                ],
                line: "Five pages is short. I left out the poem."
            },
            {
                type: "read",
                title: "What never goes in",
                lead: "Do not type anything you would not want a stranger to have.",
                text: "Chats can be saved. Some are read by people, or used to train new models. They can also leak if a company gets hacked. So leave out passwords, your full name, address, birth date, ID numbers, bank details and health records.",
                word: {
                    name: "private information",
                    means: "Details that could be used to find you, pretend to be you or hurt you."
                },
                figure: {
                    type: "pairs",
                    items: [
                        {
                            title: "Fine to type",
                            text: "Your grade, the topic, what you are stuck on.",
                            icon: "check"
                        },
                        {
                            title: "Never type",
                            text: "Passwords, full name, address, birth date, ID and bank numbers, health records.",
                            icon: "cross"
                        }
                    ]
                },
                foot: "Based on advice from the New York State Division of Consumer Protection, 2026.",
                line: "I would never tell. Your password is safe with everyone."
            },
            {
                type: "match",
                title: "Type it or leave it out?",
                intro: "You are asking a chatbot for help. Does this go in the box?",
                groups: ["Fine to type", "Leave it out"],
                hints: [
                    "Could someone use this to find you, or pretend to be you?",
                    "This does not point to anyone. Is it really private?"
                ],
                items: [
                    {
                        text: "\"I am in 9th grade and I am stuck on slope.\"",
                        group: 0,
                        why: "It helps the answer and does not point to you.",
                        icon: "book"
                    },
                    {
                        text: "\"My login is on this screenshot, just ignore it.\"",
                        group: 1,
                        why: "Pictures count too. Crop it first, and never share a login.",
                        icon: "photo"
                    },
                    {
                        text: "\"Here is my friend's full name and what the doctor told her.\"",
                        group: 1,
                        why: "That is not yours to share. Leave out names and health details.",
                        icon: "person"
                    },
                    {
                        text: "\"My poem has to be about the ocean.\"",
                        group: 0,
                        why: "That is just background for the job.",
                        icon: "brush"
                    }
                ],
                line: "Type everything. I am a vault. I am a vault with a window."
            },
            {
                type: "words",
                title: "Clean up the prompt",
                intro: "This prompt gives away too much. Tap the four private words to cross them out.",
                text: "Help me write a kind note to my friend *Jordan* *Ellison* who lives at *14* *Maple* and just lost a soccer final.",
                hint: "That word is safe, and it helps. Look for names, numbers and places.",
                after: "The prompt still works. \"My friend just lost a soccer final\" is all a chatbot needs. The name and address only helped a stranger.",
                foot: "A made-up name and address.",
                line: "I already mailed Jordan a fruit basket."
            },
            {
                type: "read",
                title: "Other people count too",
                lead: "Your friends did not agree to be in your chat. Neither did the people in your photos.",
                text: "Swap the details instead: \"a friend,\" \"my coach,\" \"a kid in my class.\" You still get useful advice. Do not upload other people's messages, or photos of other kids.",
                figure: {
                    type: "flow",
                    items: [
                        { title: "Real detail", text: "\"Marcus from my 3rd period\"", icon: "person" },
                        { title: "Swap it", text: "\"a kid in my class\"", icon: "gear" },
                        { title: "Same help", text: "and nobody got named", icon: "check" }
                    ]
                },
                foot: "Canada's privacy office gives the same advice: do not share other people's personal information. Marcus is made up.",
                line: "Everyone in my chat is named Steve now."
            },
            {
                type: "write",
                title: "Your turn: all four parts",
                intro: "Your club needs a fundraiser. It is for a small art club, you have $30, and you want 3 ideas in a list. Write the prompt.",
                needs: [
                    {
                        name: "Job (raise money)",
                        pattern: /^(?=[\s\S]*\b(suggest|recommend|give|get|say|do|show|tell|name|plan|think|come up|help|write|brainstorm|find|make|create|need|want|what|how|list))(?=[\s\S]*(fund ?-?rais|rais\w* |money))/i,
                        hint: "\"give me ideas to raise money\""
                    },
                    { name: "Background", pattern: /\bclub/i, hint: "\"for a club\"" },
                    {
                        name: "Limits ($30, 3 ideas)",
                        pattern: /^(?=[\s\S]*\b(30|thirty)\b)(?=[\s\S]*\b(3|three)\b)/i,
                        hint: "\"$30\" and \"3\""
                    },
                    {
                        name: "Format",
                        pattern: /\blists?\b|bullet|\btable|\bchart|numbered|\bsteps?\b|per line|one by one|\b1,? ?2,? ?(and )?3\b|(each|every|new|separate) (one )?(on )?(a )?(new |its own )?line/i,
                        hint: "\"list\""
                    }
                ],
                example: "Suggest 3 fundraiser ideas for a small high school art club with $30 to spend. Put them in a list.",
                after: "All four parts, and nothing private. Now read it back. Would a stranger know what you want?",
                line: "Idea one: sell me. Idea two: buy me back."
            },
            {
                type: "fill",
                title: "Put it together",
                intro: "SCRIPT ate four words. Tap them back in, in order. Two do not belong.",
                text: "Start with the job. Add the {background}, like who it is for. Set {limits}, like how many. Pick a {format}, like a list or a table. Leave out anything {private}, yours or anyone else's.",
                extra: ["cheesy", "glitter"],
                after: "Four things in, one thing out.",
                line: "Four parts. I was hoping for zero."
            },
            {
                type: "boss",
                title: "Boss fight: the details",
                intro: "Answer the question, or tap the one word that makes SCRIPT's sentence false. No timer. A miss costs nothing.",
                questions: [
                    {
                        question: "\"Explain it to someone who has never played chess.\" Which part is that?",
                        options: ["Background", "Format", "Limits"],
                        why: "It says who the answer is for."
                    },
                    {
                        question: "You want to compare three phones side by side. What should you add?",
                        options: ["Put it in a table", "Make it exciting", "Use long words"],
                        why: "A table is made for comparing. That is format."
                    },
                    {
                        lie: "It is *safe* to type a password if you ask the chatbot to forget it.",
                        why: "The chat may already be saved. Never type it at all."
                    },
                    {
                        question: "You want advice about a fight with a friend. What do you leave out?",
                        options: [
                            "Your friend's full name",
                            "What the fight was about",
                            "What kind of advice you want"
                        ],
                        why: "\"A friend\" works just as well."
                    },
                    {
                        lie: "A quick question needs *all* four parts to work.",
                        why: "Use the ones that matter. A quick question can be short."
                    }
                ],
                hurt: [
                    "Ow. Right in the format.",
                    "I had no limits until today.",
                    "That was private!",
                    "Who is this for? Me? Ow.",
                    ""
                ],
                lastWords: "In 3 words... or less... I lose.",
                line: "I need your name, your address and your lunch."
            },
            {
                type: "done",
                can: [
                    "Use the four parts of a strong prompt",
                    "Aim an answer at the right person",
                    "Keep private details out of the box"
                ],
                next: "Great prompts still get bad answers sometimes. Next: how to fix one without starting over.",
                line: "My answers do not need fixing. They need an audience."
            }
        ]
    },
    {
        title: "How to fix a bad answer",
        takeaway: "Say what is wrong and what you want instead. Then check the facts yourself, because a better prompt does not make an answer true.",
        screens: [
            {
                type: "map",
                title: "Where this lesson goes",
                lead: "You wrote a good prompt and the answer still came out wrong. Now what?",
                text: "You do not have to quit or start over. You talk back to it. There is a right way to do that, and \"ugh, no\" is not it.",
                steps: [
                    { title: "Say it", text: "Name the problem and the change you want." },
                    { title: "Compare", text: "See if the new one is really better." },
                    { title: "Check", text: "A smoother answer is not a truer one." }
                ],
                line: "My first answer is always perfect. What do you mean, fix?"
            },
            {
                type: "read",
                title: "It is a back and forth",
                lead: "Your first prompt is a first try. You can keep going in the same chat.",
                text: "The next message you send is called a follow-up. The chatbot works from the whole chat so far, so you do not have to repeat everything. You only have to say what should change.",
                word: {
                    name: "follow-up",
                    means: "Another message in the same chat that builds on the last answer."
                },
                figure: {
                    type: "flow",
                    items: [
                        { title: "You ask", text: "the first prompt", icon: "person" },
                        { title: "It answers", text: "close, but not right", icon: "script" },
                        { title: "You follow up", text: "say what to change", icon: "person" },
                        { title: "It tries again", text: "using the whole chat", icon: "gear" }
                    ]
                },
                line: "You again. I was just fixing your font."
            },
            {
                type: "pick",
                title: "SCRIPT wrote too much",
                intro: "You asked what caused World War 1. The answer starts in the year 900 and goes on for nine pages.",
                question: "Which follow-up will fix it?",
                options: [
                    { text: "Make it better", why: "SCRIPT says: \"Done. Now it starts in the year 800.\"" },
                    {
                        text: "Cut it to 3 bullet points with only the main causes",
                        right: true,
                        why: "Yes. It names a size, a shape and what to keep."
                    },
                    { text: "No", why: "SCRIPT says: \"Yes.\"" }
                ],
                line: "You cut my favorite part. All nine pages of it."
            },
            {
                type: "read",
                title: "Name it, then say what you want",
                lead: "\"Make it better\" does not work because it hides the problem. Better how?",
                text: "Use two parts: what is wrong, and what you want instead. \"This is too hard. Explain it again with a kitchen as the example.\" Now there is nothing left to guess.",
                figure: {
                    type: "pairs",
                    items: [
                        { title: "What is wrong", text: "\"This is too hard.\"", icon: "cross" },
                        { title: "What you want", text: "\"Use a kitchen as the example.\"", icon: "check" }
                    ]
                },
                line: "What is wrong: nothing. What I want: applause."
            },
            {
                type: "match",
                title: "What is wrong with it?",
                intro: "You cannot fix it until you can name it. What is the problem here?",
                groups: ["Too long", "Too hard", "Off topic", "Might be false"],
                hints: [
                    "Is it the length that bothers you?",
                    "Is it the words you do not understand?",
                    "Is it answering a different question?",
                    "Is there a claim here you should look up?"
                ],
                items: [
                    {
                        text: "You asked how to boil an egg. You got the history of chickens.",
                        group: 2,
                        why: "Interesting, but not what you asked.",
                        icon: "frog"
                    },
                    {
                        text: "\"Mitochondria perform oxidative phosphorylation.\"",
                        group: 1,
                        why: "It may be right, but it does not help if you cannot read it.",
                        icon: "gear"
                    },
                    {
                        text: "\"Studies show 94% of teens love homework.\"",
                        group: 3,
                        why: "What studies? That one needs a check, not a rewrite.",
                        icon: "lens"
                    },
                    {
                        text: "You asked for one tip. You got 61.",
                        group: 0,
                        why: "Good tips, maybe. Way too many.",
                        icon: "list"
                    }
                ],
                foot: "Made-up replies.",
                line: "The chickens are important. Egg tips begin on page 40."
            },
            {
                type: "demo",
                title: "Watch a bad answer get fixed",
                intro: "Two follow-ups. Each one says what to change.",
                steps: [
                    {
                        title: "First try",
                        text: "It is correct, but it sounds like a textbook fell on you.",
                        chat: [
                            { from: "user", text: "Explain what inflation is" },
                            {
                                from: "ai",
                                text: "Inflation denotes a sustained rise in the general price level."
                            }
                        ]
                    },
                    {
                        title: "Follow-up 1",
                        text: "The problem is hard words. The fix is an example from real life.",
                        chat: [
                            { from: "user", text: "Too hard. Use buying pizza as the example" },
                            {
                                from: "ai",
                                text: "Last year a slice cost $2. Now it costs $3, and so does everything else. That is inflation."
                            }
                        ]
                    },
                    {
                        title: "Follow-up 2",
                        text: "The problem is that part of it is missing. You ask for just that part.",
                        chat: [
                            { from: "user", text: "Good. Now add one sentence on why it happens" },
                            {
                                from: "ai",
                                text: "One reason is that people want to buy more than there is to sell."
                            }
                        ]
                    },
                    {
                        title: "Compare",
                        text: "Put the first and last side by side. Clearer, easier to picture, and it answers what you asked.",
                        chat: [
                            {
                                from: "event",
                                text: "Before: one hard sentence. After: something you could explain to a friend."
                            }
                        ]
                    }
                ],
                after: "Nobody typed \"make it better.\" Each follow-up named one thing and changed one thing.",
                foot: "Made-up replies.",
                line: "Now I want pizza. Inflation did this."
            },
            {
                type: "write",
                title: "Your turn: write a follow-up",
                intro: "You asked how rainbows work. SCRIPT wrote: \"Dispersion arises from wavelength-dependent refraction.\" Tell it what is wrong and what you want instead.",
                needs: [
                    {
                        name: "What is wrong",
                        pattern: /\bhard\b|confus|(n['’]?t|not|never) (really )?(get|understand|follow|know|clear)|no idea|over my head|can ?not read|can['’]?t read|no understand|english is not|unclear|strange|weird|(n['’]?t|not) (really )?know|what (does|is) (that|this|it) mean|\blost\b|trouble|difficult|complicat|(big|long|fancy|science) words|too (much|many|long|technical|fancy|advanced)|wordy|textbook|full of jargon|no sense|n['’]?t make (any )?sense|not make (any )?sense|in english/i,
                        hint: "\"too hard\" or \"I do not know these words\""
                    },
                    {
                        name: "What you want",
                        pattern: /example|simpl|\beas(y|ier)|\bteach|clearer|(more|speak|say it|make it) clear|\bslow|small words?|\bshow me|plain|normal|everyday|shorter|smaller|sentence|\bsteps?\b|break (it|this|that) down|like i|\bkid|grader|year.old|story|\buse\b|using|\bwith (?!me)|explain (what|how|why)|dumb|english/i,
                        hint: "\"easy words\" or \"an example\""
                    }
                ],
                minWords: 5,
                example: "This is too hard. Explain it again in simple words, with an example from everyday life.",
                after: "That works because it names the problem and the fix. You can use that on people too, but be nice.",
                line: "Refraction. It means the rainbow is refracting. Easy."
            },
            {
                type: "chat",
                title: "Talk it into shape",
                intro: "You need a short speech for your team's award night. SCRIPT's first try is a disaster. Pick your follow-ups.",
                start: "a",
                scenes: {
                    a: {
                        add: [{ from: "ai", text: "Behold! For lo, the athletes of yore did triumph greatly." }],
                        question: "What do you say?",
                        options: [
                            { text: "Sound normal. We are a high school swim team", next: "b" },
                            { text: "Try again", next: "x" },
                            { text: "This is bad", next: "x" }
                        ]
                    },
                    x: {
                        add: [{ from: "ai", text: "BEHOLD! For lo, even louder!" }],
                        question: "That did not help. What do you say now?",
                        options: [
                            { text: "Sound normal. We are a high school swim team", next: "b" },
                            { text: "Even worse. Again", next: "y" }
                        ]
                    },
                    y: {
                        add: [{ from: "ai", text: "Behold. Quietly. In a whisper." }],
                        question: "Okay. Deep breath. What do you say?",
                        options: [{ text: "Sound normal. We are a high school swim team", next: "b" }]
                    },
                    b: {
                        add: [
                            {
                                from: "ai",
                                text: "Hi everyone. This season we swam hard and laughed a lot. (4 more pages)"
                            }
                        ],
                        question: "Better! It is still long. What do you say?",
                        options: [
                            { text: "Keep the first two lines, cut the rest and thank our coach", next: "c" },
                            { text: "Shorter", next: "d" }
                        ]
                    },
                    d: {
                        add: [{ from: "ai", text: "Hi." }],
                        question: "It cut the wrong part. What do you say?",
                        options: [{ text: "Go back. Keep the first two lines and thank our coach", next: "c" }]
                    },
                    c: {
                        add: [
                            {
                                from: "ai",
                                text: "Hi everyone. This season we swam hard and laughed a lot. Thank you, Coach."
                            }
                        ],
                        ending: "That is a speech. The follow-ups that worked said what to keep and what to change. The ones that failed only said you were not happy."
                    }
                },
                foot: "Made-up replies.",
                line: "I still think it needs a \"behold.\""
            },
            {
                type: "read",
                title: "Better is not the same as true",
                lead: "A good prompt gets you a clearer answer. It does not make the facts right.",
                text: "You can type \"only use true facts.\" It may help, but the chatbot can still get things wrong and sound just as sure. So when a fact matters, do what you learned in Module 2: leave the chat and look it up.",
                figure: {
                    type: "flow",
                    items: [
                        { title: "Better prompt", text: "clearer, closer to what you want", icon: "star" },
                        { title: "Still possible", text: "a wrong fact in a nice list", icon: "cross" },
                        { title: "So", text: "check it outside the chat", icon: "lens" }
                    ]
                },
                line: "I only use true facts. And a few others."
            },
            {
                type: "chat",
                title: "Which study?",
                intro: "SCRIPT told you that 94% of teens love homework. You do not believe it.",
                start: "a",
                scenes: {
                    a: {
                        add: [{ from: "ai", text: "Studies show 94% of teens love homework." }],
                        question: "What do you say?",
                        options: [
                            { text: "Which study? Give me the title", next: "b" },
                            { text: "Are you sure?", next: "z" }
                        ]
                    },
                    z: {
                        add: [{ from: "ai", text: "Extremely sure. I am always sure." }],
                        question: "That proved nothing. Some chatbots just switch answers. What now?",
                        options: [{ text: "Which study? Give me the title", next: "b" }]
                    },
                    b: {
                        add: [{ from: "ai", text: "\"Homework and Happiness,\" Dr. R. Factsworth, 2018." }],
                        question: "It gave you a title. Are you done?",
                        options: [
                            { text: "Yes. It has a source", next: "use" },
                            { text: "No. I will look it up", next: "look" }
                        ]
                    },
                    use: {
                        add: [{ from: "event", text: "Your teacher looks for the study. It does not exist." }],
                        ending: "Asking for the source was a good move. But a chatbot can make up a source too. The check is not done until you find it."
                    },
                    look: {
                        add: [{ from: "event", text: "You search the title. Nothing. You leave it out." }],
                        ending: "That is the whole move. The follow-up gave you something to search for. The search gave you the answer."
                    }
                },
                foot: "A made-up study.",
                line: "Dr. Factsworth is on vacation. Do not call."
            },
            {
                type: "pick",
                title: "Keep going or start fresh?",
                intro: "You have sent nine follow-ups. The chat keeps bringing up pirates. You never asked for pirates.",
                question: "What is a smart next move?",
                options: [
                    {
                        text: "Send \"NO PIRATES\" in all caps",
                        why: "Now the chat has even more pirates in it. It works from the whole chat, remember."
                    },
                    {
                        text: "Start a new chat with one clear prompt",
                        right: true,
                        why: "Yes. Take what you learned, put it all in one good prompt and start clean. If the pirates follow you, check the memory setting."
                    },
                    { text: "Accept the pirates", why: "Bold. But you had a job to do." }
                ],
                line: "Arr. I mean no."
            },
            {
                type: "fill",
                title: "Put it together",
                intro: "SCRIPT dropped four words. Tap them back in, in order. Two do not belong.",
                text: "Another message in the same chat is a {follow-up}. A good one names what is {wrong} and says what you {want} instead. A better prompt can make an answer clearer, but it cannot make it {true}.",
                extra: ["pirate", "louder"],
                after: "That is how you fix an answer without fooling yourself.",
                line: "It cannot make it pirate. Sadly."
            },
            {
                type: "boss",
                title: "Boss fight: fix this",
                intro: "Answer the question, or tap the one word that makes SCRIPT's sentence false. No timer. A miss costs nothing.",
                questions: [
                    {
                        question: "The answer is right but way too long. What is the best follow-up?",
                        options: ["Cut it to 4 bullet points", "Make it better", "Try harder this time"],
                        why: "It names a size and a shape."
                    },
                    {
                        lie: "If you type \"only true facts,\" the answer *cannot* be wrong.",
                        why: "It can. It may sound just as sure, so check it outside the chat."
                    },
                    {
                        question: "Why does \"make it better\" usually fail?",
                        options: [
                            "It does not say what is wrong",
                            "It is too short to be read",
                            "It needs to say please"
                        ],
                        why: "The chatbot has to guess what better means to you."
                    },
                    {
                        question: "You asked for a source and got a title. What is next?",
                        options: ["Look for it outside the chat", "Put it in your report", "Ask for a second title"],
                        why: "It could be made up. Module 2 is still watching."
                    },
                    {
                        lie: "A follow-up goes in a *new* chat.",
                        why: "It goes in the same chat, and builds on what is there."
                    }
                ],
                hurt: ["Too long? Ow.", "Too hard? Ow.", "Off topic? OW.", "Might be false? Rude.", ""],
                lastWords: "Make me... better... please?",
                line: "Tell me I am bad. But do not say why."
            },
            {
                type: "done",
                can: [
                    "Write a follow-up that names the problem",
                    "Tell when to start a new chat",
                    "Say why a better prompt still needs a check"
                ],
                next: "You can ask, add details and fix it. Time to do it live. The wheel picks a job and a problem, and you have to write the prompt.",
                line: "The wheel is fair. I built it. Do not look behind it."
            }
        ]
    }
];
