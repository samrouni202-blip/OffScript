Object.assign(activities, {
  // guess which one is fake, then open every card to find out
  spot: {
    start: () => ({ guess: null, opened: [] }),
    view(d) {
      const tap = (i) => {
        if (now.guess === null) {
          set({ guess: i }, 'They all look perfect to me.');
          focusOn('.choice-card', i);
          return;
        }
        if (now.opened.includes(i)) return;
        const opened = [...now.opened, i];
        if (opened.length === d.cards.length) {
          win({ opened }, d.after);
          return;
        }
        set({ opened }, d.cards[i].fake ? 'Oh no. Close it.' : 'See? Correct. Stop there.');
        focusOn('.choice-card', i);
      };

      let ask = 'Tap the one you think is fake.';
      if (now.done) ask = d.cards[now.guess].fake ? 'Your guess was right.' : 'Your guess was a different one.';
      else if (now.guess !== null) ask = 'Guess locked. Now tap each card to see if it is true.';

      return {
        sentence: 'Which one is false?',
        ask,
        cardStyle: 'is-two-wide is-spot',
        cards: d.cards.map((x, i) => {
          const open = now.opened.includes(i);
          const mine = now.guess === i;
          return {
            text: x.text,
            small: open ? x.why : '',
            cls: open ? (x.fake ? 'is-wrong' : 'is-right') : mine ? 'is-picked' : '',
            tag: mine ? 'Your guess' : '',
            go: () => tap(i)
          };
        })
      };
    }
  },

  // right or wrong, as fast as you can
  gut: {
    start: () => ({ shown: false, picked: null, score: 0 }),
    view(d) {
      const item = d.items[now.i];
      const answer = (i) => {
        if (now.shown) return;
        const right = (i === 0) === item.isTrue;
        const changes = { shown: true, picked: i, score: now.score + (right ? 1 : 0), good: right };
        const note = `${right ? 'You got it.' : 'Got you.'} ${item.why}`;
        if (now.i === d.items.length - 1) {
          win(changes, note);
          return;
        }
        set({ ...changes, note }, right ? 'Lucky.' : 'That is why they pay me.');
        focusOn('.main-action');
      };
      const next = () => {
        set({ shown: false, i: now.i + 1, note: '' }, 'Trust this one. I do.');
        focusOn('.options .option');
      };
      const mark = (i) => {
        if (!now.shown) return '';
        if ((i === 0) === item.isTrue) return 'is-right';
        return i === now.picked ? 'is-wrong' : '';
      };

      return {
        sentence: item.text,
        ask: now.done ? `Your first guess got ${now.score} of ${d.items.length}.` : `Card ${now.i + 1} of ${d.items.length}`,
        options: ['Right', 'Wrong'].map((text, i) => ({ text, cls: mark(i), go: () => answer(i) })),
        main: now.shown && !now.done ? { text: 'Next card', go: next } : null
      };
    }
  },

  // put a fake source together, one piece from each column
  cite: {
    start: (d) => ({ picked: d.columns.map(() => null) }),
    view(d) {
      const pick = (col, row, n) => {
        const picked = now.picked.map((x, i) => i === col ? row : x);
        if (!picked.includes(null)) {
          win({ picked }, d.after);
          return;
        }
        set({ picked }, 'Beautiful. Very official.');
        focusOn('.choice-card', n);
      };
      const rows = d.columns[0].options.map((x, i) => i);
      const cards = rows.flatMap((row) => d.columns.map((column, col) => ({
        text: column.options[row],
        small: column.name,
        cls: now.picked[col] === row ? 'is-picked' : '',
        go: () => pick(col, row, row * d.columns.length + col)
      })));

      return {
        sentence: `${now.picked.map((row, col) => row === null ? '____' : d.columns[col].options[row]).join(', ')}.`,
        ask: now.done ? 'Looks real, right?' : 'Pick one from each column.',
        cardStyle: 'is-three-wide is-source',
        cards: now.done ? null : cards
      };
    }
  },

  order: {
    start: () => ({ mix: [2, 0, 3, 1], put: 0 }),
    view(d) {
      const tap = (i) => {
        if (i < now.put) return;
        if (i !== now.put) {
          set({ note: d.hints[now.put], good: false }, 'I also do things out of order.');
          return;
        }
        if (i === d.steps.length - 1) {
          win({ put: i + 1 }, d.after);
          return;
        }
        set({ put: i + 1, note: '' }, 'Correct. I allowed it.');
        focusOn('.choice-card:not(.is-right)');
      };

      return {
        sentence: now.done ? 'All four in order.' : now.put ? 'What comes next?' : 'What comes first?',
        cardStyle: 'is-two-wide',
        cards: now.mix.map((i) => ({
          text: d.steps[i],
          cls: i < now.put ? 'is-right' : '',
          tag: i < now.put ? i + 1 : '',
          go: () => tap(i)
        }))
      };
    }
  },

  // you only have time for three checks
  triage: {
    start: () => ({ picked: [] }),
    view(d) {
      const tap = (i) => {
        if (now.done) return;
        const on = now.picked.includes(i);
        if (!on && now.picked.length === 3) {
          say('Only three. Tap one to put it back.');
          return;
        }
        set({ picked: on ? now.picked.filter((x) => x !== i) : [...now.picked, i], note: '' }, 'Or check nothing. Just an idea.');
        focusOn('.choice-card', i);
      };
      const check = () => {
        if (now.picked.every((i) => d.claims[i].risky)) win({}, d.right);
        else set({ note: d.wrong, good: false }, 'Perfect. Mondays are dangerous.');
      };

      return {
        sentence: 'Which three do you check?',
        ask: now.done ? 'Checked.' : `${now.picked.length} of 3 picked`,
        cardStyle: 'is-three-wide is-triage',
        cards: d.claims.map((x, i) => {
          const on = now.picked.includes(i);
          return { text: x.text, cls: !on ? '' : now.done ? 'is-right' : 'is-picked', tag: on ? 'Check' : '', go: () => tap(i) };
        }),
        main: now.picked.length === 3 && !now.done ? { text: 'Check these 3', go: check } : null
      };
    }
  },

  // a real search, in a real tab
  lookup: {
    start: () => ({ searched: false }),
    view(d) {
      const right = d.options.findIndex((x) => x.right);
      const answer = (x, i) => {
        if (now.done || now.wrong.includes(i)) return;
        if (x.right) win({}, (now.searched ? 'You found it. ' : 'Right, but you did not open the search, so that was a guess. ') + x.why);
        else set({ wrong: [...now.wrong, i], note: x.why, good: false }, 'That is what I said. Three days.');
      };
      const search = () => {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(d.search)}`, '_blank', 'noopener');
        set({ searched: true }, 'Leaving? Fine. I will be here. Being right.');
      };

      return {
        sentence: d.question,
        ask: !now.done ? `Search for: ${d.search}` : now.searched ? 'Checked, by you.' : 'Answered.',
        options: d.options.map((x, i) => ({ text: x.text, cls: tries(i, right), go: () => answer(x, i) })),
        main: now.done ? null : { text: 'Open a search in a new tab', go: search }
      };
    }
  }
});
