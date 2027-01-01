// What is on the two wheels, and what SCRIPT does with each part of a prompt.
class SpinData {
    static HOW = {
        title: "The wheels pick. You write the prompt.",
        text: "One wheel picks a job. The other picks a problem. You write one prompt that covers both, and SCRIPT ruins anything you leave out. There are four rounds.",
        steps: [
            {
                title: "1. Spin",
                text: "You might get \"Plan a birthday party\" and \"It is raining all day.\"",
                icon: "dice"
            },
            {
                title: "2. Write",
                text: "Type one prompt. A list next to it shows what SCRIPT looks for and what it found.",
                icon: "brush"
            },
            {
                title: "3. Send",
                text: "You get 10 points for each part SCRIPT finds. SCRIPT gets 10 for each part it does not.",
                icon: "star"
            },
            {
                title: "4. Fix it",
                text: "Missed something? Edit your prompt once and win back half.",
                icon: "gear"
            }
        ]
    };

    static CHECKS = {
        title: "SCRIPT looks for these four parts.",
        text: "Here is a prompt with all four: \"Plan a birthday party for a rainy day. Give me 3 ideas in a list.\" It looks for certain words, so say things plainly. Leave out full names, addresses and phone numbers. SCRIPT takes your points if it spots them, and it does not spot them all.",
        steps: [
            { title: "The job", text: "\"Plan a birthday party\" says what you want.", icon: "star" },
            {
                title: "The problem",
                text: "\"for a rainy day\" says what makes it tricky. That is background or a limit.",
                icon: "cloud"
            },
            { title: "How much", text: "\"3 ideas\" says when to stop. That is a limit too.", icon: "dice" },
            { title: "The format", text: "\"in a list\" says what shape it comes in.", icon: "list" }
        ]
    };

    static GREETING = "Step right up. Nobody has ever lost. Nobody has ever checked.";

    // "pattern" finds the job in what the student typed
    static JOBS = [
        {
            name: "Plan a birthday party",
            label: "Party",
            pattern: /party|birthday|bday|celebrat|b-?day|\bbash\b/i,
            missed: "I was not sure what you wanted, so I planned a dentist visit.",
            found: "Party plan, coming up.",
            hint: "party or birthday"
        },
        {
            name: "Suggest a snack to make",
            label: "Snack",
            pattern: /\b(snack|food|recipe|eat|cook|bak(e|ing)|treat|dessert|meal)/i,
            missed: "I did not see a food in there. Here is a chair.",
            found: "Snack ideas, coming up.",
            hint: "snack or food"
        },
        {
            name: "Think up a game to play",
            label: "Game",
            pattern: /\b(game|play|activit)/i,
            missed: "No game mentioned. I wrote you a tax form.",
            found: "Game ideas, coming up.",
            hint: "game or play"
        },
        {
            name: "Suggest a science project",
            label: "Project",
            pattern: /science|project|experiment/i,
            missed: "You did not say what it was for. I built a dam.",
            found: "Science project ideas, coming up.",
            hint: "science or project"
        },
        {
            name: "Pick a gift",
            label: "Gift",
            pattern: /\b(gift|presents?\b)/i,
            missed: "You never said gift. I returned something for you instead.",
            found: "Gift ideas, coming up.",
            hint: "gift or present"
        },
        {
            name: "Plan a club meeting",
            label: "Meeting",
            pattern: /\b(club|meeting)/i,
            missed: "What meeting? I invited 300 geese.",
            found: "Meeting plan, coming up.",
            hint: "club or meeting"
        }
    ];

    // "opposite" catches prompts that say the reverse, like "lots of peanuts"
    static PROBLEMS = [
        {
            name: "You only have $20",
            label: "$20",
            pattern: /\$ ?20\b|\b20 ?(\$|dollar|buck|bux)|(under|below|than|only|most|spend|have|got) 20\b|twenty|budget|cheap|afford|\bbroke\b/i,
            missed: "Total cost: $4,000. I rounded down.",
            found: "Everything here is under $20.",
            hint: "$20 or cheap"
        },
        {
            name: "It has to work for a 5-year-old",
            label: "Age 5",
            pattern: /\b(5|five)[- ]?(years?|yrs?|yo\b|y\/o|and up|or under)|\bage[sd]?( of)? ?(5|five)\b|(is|turning|turns) (5|five)\b|(little|small|young) ?(kid|one|child|brother|sister|cousin)|young|kinder|pre-?(school|k\b)|toddler|\b5 ?(yo|yr)|\btiny\b/i,
            missed: "Recommended for ages 45 and up.",
            found: "Safe and fun for a 5-year-old.",
            hint: "5-year-old or little kid"
        },
        {
            name: "You only have 10 minutes",
            label: "10 min",
            pattern: /\b(10|ten)\b.{0,12}\bmin|few minutes|\bquick|\bfast\b|hurry|\b10 ?-?min/i,
            missed: "This will take about six weeks.",
            found: "Done in 10 minutes.",
            hint: "10 minutes or quick"
        },
        {
            name: "It is raining all day",
            label: "Rain",
            pattern: /\brain(y|ing|s|ed)?\b|indoor|inside|\bwet\b|\b(thunder)?storm|bad weather|in the house|(n['’]?t|not) (go|be|play) (outside|outdoors)|pouring/i,
            missed: "Step 1: go outside and lie in the grass.",
            found: "All of it works indoors.",
            hint: "rain or indoors"
        },
        {
            name: "Someone is allergic to peanuts",
            label: "Peanuts",
            pattern: /al+erg|nut[- ]?free|sick (from|of) (pea)?nuts?|\b(no|not|nothing|cannot|without|avoid|skip|zero|free of|n['’]?t)\b.{0,25}nuts?\b|n['’]?t .{0,20}nuts?\b/i,
            missed: "Prizes for everyone: a jar of peanut butter.",
            found: "No peanuts on the list. A person still has to read every label.",
            hint: "no peanuts or allergy",
            opposite: /(lots of|full of|extra|more|love|loves|with|with some) peanuts?\b(?! ?-?(al+erg|free))|peanut butter(?! al+erg)/i
        },
        {
            name: "The people are total beginners",
            label: "Beginners",
            pattern: /beg+in+er|newcomer|\bnever\b|first[- ]time|new to|no experience|newbie|\beasy|simple|novice|just (start|learn)|starting out|(n['’]?t|not) know how|noob/i,
            missed: "For experts only. Bring your license.",
            found: "No experience needed.",
            hint: "beginners or first time"
        }
    ];

    static AMOUNT = {
        missed: "You did not say how much. This is page 1 of 212.",
        found: "The amount you asked for. It hurt."
    };

    static FORMAT = { missed: "It is one long sentence with no spaces.", found: "And in the shape you asked for." };
}
