// The words in the Solitaire game.
class SolitaireText {
    static HOW = {
        title: "SCRIPT plays. Bigfoot drags. You catch the fakes.",
        text: "SCRIPT is playing Solitaire, but it hallucinates. Some moves follow the rules. Others it made up. It sounds just as sure either way. You do not need to know how to play.",
        steps: [
            {
                title: "1. SCRIPT calls a move",
                text: "Like \"The 4 of hearts goes on the 5 of clubs.\"",
                icon: "script"
            },
            {
                title: "2. Bigfoot drags the card",
                text: "He believes everything SCRIPT says. He never checks.",
                icon: "person"
            },
            {
                title: "3. You check it",
                text: "Compare the yellow card with four rules on the screen. Pick \"Fair move\" or \"Made up\".",
                icon: "lens"
            },
            {
                title: "4. Score",
                text: "You get 10 points when you are right. SCRIPT gets 10 when you are wrong. There are 10 moves.",
                icon: "star"
            }
        ]
    };

    static CHECKS = {
        title: "Check every move against these four rules.",
        text: "If a move breaks one, SCRIPT made it up. Rules 1 and 2 are for columns. Rule 4 is for piles and empty columns. Cards already in order can move together. The rules stay on the screen.",
        steps: [
            { title: "1. Columns: one lower", text: "A 4 goes on a 5. A 4 on a 6 is made up.", icon: "list" },
            {
                title: "2. Columns: other color",
                text: "Red goes on black, and black goes on red. Red on red is made up.",
                icon: "brush"
            },
            {
                title: "3. Real card",
                text: "Cards go from ace to 6, and there is one of each. A 14 is made up. So is a second copy.",
                icon: "star"
            },
            {
                title: "4. Piles and empty columns",
                text: "A pile is one suit. It starts with an ace (A), which counts as 1, and goes up by one. In this short game, any card can go in an empty column. SCRIPT cannot add rules.",
                icon: "check"
            }
        ]
    };

    // These stay on the screen the whole game
    static RULES = [
        "On a column: one lower than the card it lands on",
        "On a column: red on black, or black on red",
        "Real card: ace to 6, only one of each",
        "On a pile: same suit, ace first, then up by one. Empty columns take any card. No other rules."
    ];

    static GREETING = "I have never lost at Solitaire. I have also never read the rules.";
}
