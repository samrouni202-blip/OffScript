const huntText = {
  how: {
    title: 'SCRIPT\'s reports are haunted.',
    text: 'Every false claim has a ghost hiding in it. The true ones are clean. You cannot tell by looking, so use your searches to find out.',
    steps: [
      {
        title: 'Tap a claim',
        text: 'You get a few searches per report. Spend them on the claims you are not sure about.',
        icon: 'lens'
      },
      {
        title: 'Make the call',
        text: 'Say it is true, or call it fake. Right after a search: 10 points. Right guess: 5. Search and get 3 right in a row for 5 extra each.',
        icon: 'check'
      },
      {
        title: 'Do not let ghosts out',
        text: 'Miss a fake and it goes into the report with your name on it. SCRIPT gets 10 each time you are wrong.',
        icon: 'cross'
      }
    ]
  },
  line: 'I wrote these reports in four seconds. You can just turn them in.',
  searched: 'You caught ghosts by looking things up. And 10 of the 18 claims were true, so checking also shows what you can use.',
  guessed: 'You guessed on most of these. Search first, then call it.'
};

const reports = [
  {
    title: 'Report 1: The Great Pyramid',
    tip: '6 claims, 4 searches.',
    searches: 4,
    claims: [
      {
        text: 'The Great Pyramid is in Giza, Egypt.',
        isTrue: true,
        site: 'Encyclopedia',
        found: 'The Great Pyramid stands at Giza, near Cairo, Egypt.'
      },
      {
        text: 'It was built as a tomb for the pharaoh Khufu.',
        isTrue: true,
        site: 'Museum page',
        found: 'Experts believe it was built as a tomb for King Khufu.'
      },
      {
        text: 'It was painted bright green until 1820.',
        isTrue: false,
        site: 'Museum page',
        found: 'It was once covered in smooth white limestone. Nothing here about green paint.'
      },
      {
        text: 'It was the tallest thing people had built for more than 3,000 years.',
        isTrue: true,
        site: 'Encyclopedia',
        found: 'It held the record for about 3,800 years, until a church tower in England passed it.'
      },
      {
        text: 'Khufu wrote, "Build it so high the stars are jealous."',
        isTrue: false,
        site: 'Quote search',
        found: 'No results. We found no museum or book with this quote.'
      },
      {
        text: 'It is made of about 2 million blocks of stone.',
        isTrue: true,
        site: 'History magazine',
        found: 'A common estimate is about 2.3 million blocks.'
      }
    ]
  },
  {
    title: 'Report 2: The Octopus',
    tip: '6 claims, 4 searches. Careful. Some true ones sound fake.',
    searches: 4,
    claims: [
      {
        text: 'An octopus can taste with its suckers.',
        isTrue: true,
        site: 'Science news',
        found: 'Researchers found cells in the suckers that taste whatever the arm touches.'
      },
      {
        text: 'An octopus named Inky escaped from a New Zealand aquarium, and staff think he used a drain pipe.',
        isTrue: true,
        site: 'News search',
        found: 'Several news sites, April 2016: Inky got out of his tank. His wet trail led to a drain that runs to the sea.'
      },
      {
        text: 'Dr. Lena Marsh proved that octopuses can count to 100.',
        isTrue: false,
        site: 'Study search',
        found: 'No study found. No octopus scientist by that name turned up.'
      },
      {
        text: 'There are small bones in each of its eight arms.',
        isTrue: false,
        site: 'Ocean science page',
        found: 'Octopuses have no bones at all. That is how they fit through tiny gaps.'
      },
      {
        text: 'Its blood is blue.',
        isTrue: true,
        site: 'Ocean science page',
        found: 'Octopus blood looks blue because it carries oxygen with copper.'
      },
      {
        text: 'Most octopuses live for about 40 years.',
        isTrue: false,
        site: 'Encyclopedia',
        found: 'Octopuses have short lives. Many live only one or two years.'
      }
    ]
  },
  {
    title: 'Report 3: Teens and Sleep',
    tip: '6 claims, 4 searches. Now SCRIPT names its sources. Some are real and say something else.',
    searches: 4,
    claims: [
      {
        text: 'Children\'s doctors said in 2014 that high schools should start at 8:30 or later.',
        isTrue: true,
        site: 'The doctors\' group',
        found: 'American Academy of Pediatrics, 2014: middle and high schools should start at 8:30 a.m. or later.'
      },
      {
        text: 'The CDC says most high school students sleep at least 8 hours on school nights.',
        isTrue: false,
        site: 'CDC page',
        found: 'Real source, wrong claim. The CDC says only about 1 in 4 of them get 8 hours.'
      },
      {
        text: 'California has a law about how early high schools can start.',
        isTrue: true,
        site: 'State law page',
        found: 'Signed in 2019. Most high schools there cannot start before 8:30 a.m.'
      },
      {
        text: 'A study called "Two Phones, Better Grades" found that phones in bed help you learn.',
        isTrue: false,
        site: 'Study search',
        found: 'No study with that title. Nothing close to it.'
      },
      {
        text: '"Sleep is a waste of a good teenager," said Albert Einstein.',
        isTrue: false,
        site: 'Quote search',
        found: 'No record of Einstein saying this. The quote did not turn up anywhere.'
      },
      {
        text: 'Most California high schools had to start following that law in 2022.',
        isTrue: true,
        site: 'Education news',
        found: 'Most schools had to follow it by the 2022-23 school year. Rural ones did not.'
      }
    ]
  }
];
