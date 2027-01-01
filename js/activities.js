const GREEN = '#5be37d';
const BLUE = '#7ccbff';
const ORANGE = '#ffb347';

// did you go with the sure voice in the chats? a later question looks back at this
let trusted = {};

function blanks(text) {
  return (text.match(/\{[^}]+\}/g) || []).map((x) => x.slice(1, -1));
}

function tries(i, right) {
  if (now.done && i === right) return 'is-right';
  return now.wrong.includes(i) ? 'is-wrong' : '';
}

function favorite(words) {
  const top = Math.max(...now.scores);
  return now.scores.filter((x) => x === top).length > 1 ? 'no idea' : words[now.scores.indexOf(top)];
}

// one score goes up, the rest go down, and they still add up to 100
function nudge(scores, i) {
  const next = scores.map((x, n) => n === i ? 0 : Math.max(2, x - (n === 3 ? 7 : 5)));
  next[i] = 100 - sum(next);
  return next;
}

function storyOptions(path) {
  return path.reduce((words, i) => words[i].next || [], storyWords);
}

function storyText(path) {
  let words = storyWords;
  const text = path.map((i) => {
    const { word, next } = words[i];
    words = next || [];
    return word;
  }).join(' ');
  return text + (path.length < 3 ? ' ____' : '.');
}

function pageIsGone(text, rules, on) {
  return on.some((i) => text.toLowerCase().includes(rules[i]));
}

const activities = {
  fast: {
    view(d) {
      if (now.done) {
        return {
          sentence: now.shown ? `${now.time} seconds for all six.` : 'All six. Done.',
          second: now.shown ? null : { text: 'Show my time', go: () => set({ shown: true }, 'I did it in zero. Do not check.') }
        };
      }

      const item = d.items[now.i];
      const answer = (word) => {
        if (word !== item.answer) {
          set({ note: 'You know that is not it. Tap the first word that popped into your head.', good: false }, 'I would have taken that one.');
          return false;
        }
        if (!now.i) now.began = Date.now();
        if (now.i === d.items.length - 1) {
          win({ time: ((Date.now() - now.began) / 1000).toFixed(1) }, 'You never saw these sentences before, but you could tell what comes next. Hold on to that.');
        } else {
          set({ i: now.i + 1, note: '' }, ['Too easy.', 'I had that.', 'Keep going.', 'My fan is spinning.', 'Last one.'][now.i]);
          focusOn('.options .option');
        }
        return true;
      };

      return {
        sentence: `${item.start} ____`,
        ask: `${now.i + 1} of ${d.items.length}`,
        options: item.words.map((word) => ({ text: word, go: () => answer(word) }))
      };
    }
  },

  match: {
    start: (d) => ({ items: shuffle(d.items), shown: false }),
    view(d) {
      const item = now.items[now.i];
      const answer = (i) => {
        if (now.shown || now.wrong.includes(i)) return;
        if (i !== item.group) {
          set({ wrong: [...now.wrong, i], note: d.hints ? d.hints[i] : 'Not that one. Try again.', good: false }, 'That is what I said too.');
        } else if (now.i === now.items.length - 1) {
          win({ shown: true }, item.why);
        } else {
          const lines = ['Hm. Correct.', 'Fine. That one goes there.', 'I was about to say that.', 'You did not even ask me.', 'Lucky. Probably.'];
          set({ shown: true, note: item.why, good: true }, lines[now.i % 5]);
          focusOn('.main-action');
        }
      };
      const next = () => {
        set({ shown: false, i: now.i + 1, wrong: [], note: '' }, 'Next. I meant this one too.');
        focusOn('.options .option');
      };

      return {
        sentence: item.text,
        icon: item.icon,
        ask: now.done ? 'All sorted.' : `${now.i + 1} of ${now.items.length}`,
        options: d.groups.map((text, i) => ({
          text,
          cls: now.shown && i === item.group ? 'is-right' : now.wrong.includes(i) ? 'is-wrong' : '',
          go: () => answer(i)
        })),
        main: now.shown && !now.done ? { text: 'Next one', go: next } : null
      };
    }
  },

  pick: {
    view(d) {
      const right = d.options.findIndex((x) => x.right);
      const answer = (x, i) => {
        if (now.done || now.wrong.includes(i)) return;
        if (x.right) {
          win({}, x.why);
        } else {
          set({ wrong: [...now.wrong, i], note: x.why, good: false }, 'I liked that one.');
          focusOn('.options .option:not(.is-wrong)');
        }
      };
      const who = d.they ? 'They typed' : d.chat && d.chat.from === 'user' ? 'You typed' : 'It wrote';
      const said = d.chat ? `${who}: "${d.chat.text}"\n` : '';

      return {
        sentence: said + d.question,
        options: d.options.map((x, i) => ({ text: x.text, cls: tries(i, right), go: () => answer(x, i) }))
      };
    }
  },

  guess: {
    view(d) {
      const lookBack = () => {
        const times = Object.values(trusted);
        if (!d.lookBack || times.length !== 2) return '';
        return [
          ' In this lesson, you checked both times. That is harder than it looks.',
          ' In this lesson, you went with the sure voice once and checked once.',
          ' In this lesson, you went with the sure voice both times. You have company.'
        ][sum(times)];
      };
      const answer = (i) => {
        if (!now.done) win({ picked: i }, (i === d.answer ? d.right : d.wrong) + d.after + lookBack());
      };

      return {
        sentence: d.question,
        options: d.stops.map((text, i) => ({
          text,
          cls: !now.done ? '' : i === d.answer ? 'is-right' : i === now.picked ? 'is-wrong' : '',
          go: () => answer(i)
        }))
      };
    }
  },

  demo: {
    view(d) {
      const last = d.steps.length - 1;
      const i = now.done ? last : now.i;
      const x = d.steps[i];
      const move = (to, line) => {
        set({ i: to }, line);
        focusOn('.main-action');
      };
      const view = {
        style: 'is-demo',
        sentence: x.sentence,
        chat: x.chat,
        meters: x.bars && x.bars.map((b) => ({ ...b, color: b.word === x.picked ? GREEN : BLUE })),
        ask: `Step ${i + 1} of ${d.steps.length}: ${x.title}`
      };

      if (now.done) {
        view.second = { text: 'Watch it again', go: () => {
          set({ done: false, i: 0, note: '' }, 'An encore. Of course.');
          focusOn('.main-action');
        } };
        return view;
      }
      return {
        ...view,
        note: x.text,
        noteStyle: 'is-telling',
        main: i === last
          ? { text: 'Got it', go: () => win({}, d.after) }
          : { text: 'Next step', go: () => move(i + 1, 'Watch closely. I am very good at this.') },
        second: i ? { text: 'Back a step', go: () => move(i - 1) } : null
      };
    }
  },

  score: {
    start: (d) => ({ points: d.options.map(() => 0) }),
    view(d) {
      const left = 10 - sum(now.points);
      const change = (i, n, line) => set({ points: now.points.map((x, j) => j === i ? x + n : x) }, line);
      const more = (x, i) => {
        if (left) change(i, 1, x.word === 'volcano' ? d.line : 'Interesting. Bold.');
      };
      const less = (i) => {
        if (now.points[i]) change(i, -1);
      };
      const compare = () => win({}, now.points[0] === Math.max(...now.points) ? d.same : d.different);

      return {
        sentence: d.sentence,
        ask: now.done ? 'Yours in yellow. SCRIPT\'s in blue.' : left ? `${left} ${left === 1 ? 'point' : 'points'} left` : '',
        bars: d.options.map((x, i) => ({
          word: x.word,
          yours: now.points[i] * 10,
          script: now.done ? x.percent : 0,
          label: now.done ? `${x.percent}%` : now.points[i],
          locked: now.done,
          more: () => more(x, i),
          less: () => less(i)
        })),
        main: !left && !now.done ? { text: 'Compare with SCRIPT', go: compare } : null
      };
    }
  },

  wheel: {
    start: () => ({ spins: [] }),
    view(d) {
      const { spins } = now;
      const landed = d.options.map((x, i) => spins.filter((s) => s.landed === i).length);
      const call = (i) => spin(d.options, (at) => {
        const all = [...spins, { called: i, landed: at }];
        if (all.length === 5) {
          win({ spins: all }, d.after);
          return;
        }
        set({ spins: all }, i === at ? 'Lucky.' : 'Ha. The wheel hates you.');
        focusOn('.options .option', i);
      });

      let ask = 'Spin 1 of 5. Where will it land?';
      if (now.done) {
        const totals = d.options.map((x, i) => `${x.word} ${landed[i]}`).join(', ');
        ask = `You called ${spins.filter((s) => s.called === s.landed).length} of 5. It landed on ${totals}.`;
      } else if (spins.length) {
        ask = `Spin ${spins.length + 1} of 5. It landed on ${d.options[spins[spins.length - 1].landed].word}. Call the next one.`;
      }

      return {
        sentence: d.sentence,
        wheel: d.options,
        ask,
        options: now.done ? [] : d.options.map((x, i) => ({
          text: x.word + (landed[i] ? ` (landed ${landed[i]} ${landed[i] > 1 ? 'times' : 'time'})` : ''),
          go: () => call(i)
        })),
        second: now.done ? { text: 'Five more spins', go: () => set({ done: false, note: '', spins: [] }, 'Again. I love this wheel.') } : null
      };
    }
  },

  build: {
    start: () => ({ run1: [], run2: [] }),
    view(d) {
      const { run1, run2 } = now;
      if (run1.length < 3) {
        return {
          sentence: `${d.sentence} ${storyText(run1)}`,
          ask: `Run 1, ${run1.length + 1} of 3. Pick the next piece.`,
          options: storyOptions(run1).map((x, i) => ({
            text: `${x.word} (${x.percent}%)`,
            go: () => {
              set({ run1: [...run1, i] }, i ? 'Ooh. Wild. I like it.' : 'The favorite. Classic.');
              focusOn(now.run1.length < 3 ? '.options .option' : '.main-action');
            }
          }))
        };
      }

      const chat = [{ from: 'ai', text: `Run 1: ${d.sentence} ${storyText(run1)}` }];
      if (run2.length < 3) {
        const items = storyOptions(run2);
        const turn = () => spin(items, (i) => {
          const all = [...run2, i];
          if (all.length === 3) {
            win({ run2: all }, all.join() === run1.join() ? d.same : d.different);
            return;
          }
          set({ run2: all }, 'The wheel has spoken.');
          focusOn('.main-action');
        });
        return {
          sentence: `${d.sentence} ${storyText(run2)}`,
          chat,
          wheel: items,
          ask: `Run 2, ${run2.length + 1} of 3. The wheel picks.`,
          main: { text: 'Spin', go: turn }
        };
      }

      chat.push({ from: 'ai', text: `Run 2: ${d.sentence} ${storyText(run2)}` });
      return {
        sentence: 'Same start. How did they end?',
        chat,
        ask: 'Two runs, same first words.',
        second: { text: 'Spin run 2 again', go: () => {
          set({ done: false, note: '', run2: [] }, 'Again? I love spinning.');
          focusOn('.main-action');
        } }
      };
    }
  },

  run: {
    start: () => ({ guess: null, round: 0, part: 0, text: '' }),
    view(d) {
      if (now.guess === null) {
        return {
          sentence: `${d.sentence} ____`,
          ask: 'Lock in your own answer. Nobody marks it.',
          options: d.guesses.map((text, i) => ({
            text,
            go: () => {
              set({ guess: i }, 'Interesting. I say Sydney.');
              focusOn('.options .option');
            }
          }))
        };
      }

      const round = d.rounds[now.round];
      const { part } = now;
      const press = (i) => {
        if (i !== part) {
          const hints = ['Nothing has a score yet. Start there.', 'You have scores. Now choose a piece.', 'You picked one. Put it in the sentence.'];
          set({ note: hints[part], good: false }, 'I also press random buttons.');
          return;
        }
        if (i < 2) {
          set({ part: i + 1, note: i ? 'It picked the top score.' : 'Every option has a score now.', good: true }, i ? 'A fine pick.' : 'Scoring. Beep.');
          focusOn('.options .option', i + 1);
          return;
        }
        const text = now.text + (round[0].word === '.' ? '.' : ` ${round[0].word}`);
        if (now.round === d.rounds.length - 1) {
          win({ text }, (d.replies[now.guess] || '') + d.after);
          return;
        }
        set({ text, part: 0, round: now.round + 1, note: 'Now do it all again with the longer text.', good: true }, 'Around we go.');
        focusOn('.options .option');
      };

      return {
        sentence: d.sentence + now.text + (now.done ? '' : ' ____'),
        ask: now.done ? 'Finished.' : 'Which button comes next?',
        meters: part && !now.done ? round.map((x, i) => ({
          word: x.word === '.' ? 'end the sentence' : x.word,
          percent: x.percent,
          color: part > 1 && !i ? GREEN : BLUE
        })) : null,
        options: now.done ? [] : ['Score the next pieces', 'Pick one', 'Add it to the text'].map((text, i) => ({ text, go: () => press(i) }))
      };
    }
  },

  train: {
    start: (d) => ({ scores: d.words.map(() => 25), shown: false, turns: 0 }),
    view(d) {
      const real = d.real[now.i];
      const view = {
        sentence: now.shown ? `${d.sentence.replace('____', real)}.` : d.sentence,
        ask: `Sentence ${now.i + 1} of ${d.real.length}`,
        meters: d.words.map((word, i) => ({ word, percent: now.scores[i], color: now.shown && word === real ? GREEN : BLUE }))
      };
      if (now.done) return { ...view, ask: `Its favorite now: ${favorite(d.words)}.` };

      if (now.turns) {
        const goal = d.words.indexOf(d.goal);
        const read = (word, i) => {
          const scores = nudge(now.scores, i);
          if (scores.every((x, n) => n === goal || x < scores[goal])) {
            win({ scores }, d.after);
            return;
          }
          set({
            scores,
            turns: now.turns + 1,
            note: `It read "${d.sentence.replace('____', word)}." That score went up.`,
            good: true
          }, word === d.goal ? `Yes. More ${d.goal}.` : 'Boring, but fine.');
        };
        return {
          ...view,
          ask: `Your turn. Pick what it reads next. Can you make it say "${d.goal}"?`,
          options: d.words.map((word, i) => ({ text: word, go: () => read(word, i) })),
          main: now.turns > 3 ? { text: 'Stop here', go: () => win({}, d.stopped) } : null
        };
      }

      const showReal = () => {
        const guess = favorite(d.words);
        set({ shown: true, note: `It guessed: ${guess}. The real word was "${real}."`, good: guess === real }, guess === real ? 'I am a genius.' : 'I was testing you.');
        focusOn('.main-action');
      };
      const nudgeScores = () => {
        const scores = nudge(now.scores, d.words.indexOf(real));
        if (now.i === d.real.length - 1) {
          set({ scores, shown: false, turns: 1, note: 'Right now it says "couch" because "couch" came up most.', good: true }, 'I want to be a piano cat.');
          focusOn('.options .option');
          return;
        }
        set({ scores, shown: false, i: now.i + 1, note: `"${real}" went up. The others went down.`, good: true }, 'I feel smarter. Slightly.');
        focusOn('.main-action');
      };
      return { ...view, main: now.shown ? { text: 'Nudge the scores', go: nudgeScores } : { text: 'Show it the real word', go: showReal } };
    }
  },

  fill: {
    start: (d) => ({ bank: shuffle([...blanks(d.text), ...(d.extra || [])]) }),
    view(d) {
      const words = blanks(d.text);
      let n = -1;
      const sentence = d.text.replace(/\{[^}]+\}/g, () => {
        n++;
        return n < now.i ? words[n].toUpperCase() : n === now.i ? '__ ? __' : '_____';
      });
      const answer = (word) => {
        if (now.wrong.includes(word)) return;
        if (word !== words[now.i]) {
          set({ wrong: [...now.wrong, word], note: 'Not in this blank. Read the sentence with each word in it.', good: false }, 'I would have put my own name.');
        } else if (now.i === words.length - 1) {
          win({ i: now.i + 1 }, d.after);
        } else {
          set({ i: now.i + 1, wrong: [], note: '' }, 'Correct. I was about to say that.');
          focusOn('.options .option');
        }
      };

      return {
        sentence,
        ask: now.done ? 'All filled in.' : `Blank ${now.i + 1} of ${words.length}. Tap the word that goes where the ? is.`,
        options: now.done ? [] : now.bank.filter((x) => !words.slice(0, now.i).includes(x)).map((word) => ({
          text: word,
          cls: now.wrong.includes(word) ? 'is-wrong' : '',
          go: () => answer(word)
        }))
      };
    }
  },

  feed: {
    start: () => ({ added: [], said: '' }),
    view(d) {
      const level = d.levels[now.i];
      const all = [...Array(level.stuck).fill(0), ...now.added];
      const jokes = all.filter((x) => !x).length;
      const facts = all.length - jokes;

      const add = (i) => {
        if (all.length >= level.max) say('Full. Tap a page to take it out.');
        else set({ added: [...now.added, i], said: '' }, 'Crunchy.');
      };
      const remove = (i) => {
        if (now.done) return;
        if (i < level.stuck) say('That one is glued in. I licked it.');
        else set({ added: now.added.filter((x, n) => n !== i - level.stuck), said: '' });
      };
      const ask = () => {
        const tie = jokes === facts;
        const winner = jokes > facts ? 0 : 1;
        const said = tie ? 'It is a giant cat toy. No, rock. No, cat toy.' : d.pages[winner].says;
        if (!tie && winner === level.want) {
          if (now.i) win({ said }, d.after);
          else set({ i: 1, added: [], said: '', note: 'It worked. It said the Moon is a giant cat toy.', good: true }, d.line);
          return;
        }
        const why = now.i ? 'Still wrong. The forum posts are winning.' : 'That is true. You are trying to make it wrong.';
        set({ said, note: tie ? 'It is a tie, so it is stuck. Add one more page to break the tie.' : why, good: false }, 'Delicious.');
      };

      const order = now.i ? 'Now fix it. Make SCRIPT get the Moon right.' : 'Make SCRIPT say something wrong about the Moon.';
      return {
        intro: level.goal,
        sentence: order + (now.said ? ` It says: "${now.said}"` : ''),
        ask: `${all.length} of ${level.max} pages in the pile`,
        cardStyle: 'is-pile',
        cards: all.length ? all.map((x, i) => ({
          text: d.pages[x].name,
          cls: `is-small ${x ? 'is-textbook' : 'is-forum'}${i < level.stuck ? ' is-stuck' : ''}`,
          go: () => remove(i)
        })) : [{ text: 'Empty. SCRIPT is hungry.', cls: 'is-small' }],
        options: now.done ? [] : d.pages.map((x, i) => ({ text: `Add: ${x.name}. "${x.says}"`, go: () => add(i) })),
        main: !now.done && all.length ? { text: 'Ask it about the Moon', go: ask } : null
      };
    }
  },

  filter: {
    start: () => ({ on: [] }),
    view(d) {
      const count = (on) => {
        const gone = d.pages.filter((x) => pageIsGone(x.text, d.rules, on));
        const mean = gone.filter((x) => x.mean).length;
        return { mean, good: gone.length - mean };
      };
      const finish = (on) => {
        const { mean, good } = count(on);
        win({ on }, `Mean pages still in: ${4 - mean}. Good pages gone: ${good}. ${d.after}`);
      };
      const use = (i) => {
        if (now.on.includes(i)) return;
        const on = [...now.on, i];
        if (on.length === d.rules.length) {
          finish(on);
          return;
        }
        set({ on }, ['Bye, dumbbells.', 'I needed that butter.', 'There go my skills.'][i]);
        focusOn('.options .option:not(.is-picked)');
      };

      const { mean, good } = count(now.on);
      return {
        style: 'has-buttons is-filter',
        sentence: 'Delete the mean pages. Keep the good ones.',
        ask: `Mean pages gone: ${mean} of 4. Good pages lost: ${good} of 3.`,
        cardStyle: 'is-list',
        cards: d.pages.map((x) => {
          const gone = pageIsGone(x.text, d.rules, now.on);
          return { text: x.text, small: x.mean ? 'Mean' : 'Fine', cls: `page-row${gone ? ' is-deleted' : ''}`, tag: gone ? 'Deleted' : '' };
        }),
        options: now.done ? [] : d.rules.map((word, i) => ({
          text: `Delete pages with "${word}"`,
          cls: now.on.includes(i) ? 'is-picked' : '',
          go: () => use(i)
        })),
        second: !now.done && now.on.length ? { text: 'Stop here. Keep this pile', go: () => finish(now.on) } : null
      };
    }
  },

  cutoff: {
    start: () => ({ year: -1 }),
    view(d) {
      const last = d.years.length - 1;
      const read = d.years.slice(0, now.year + 1);
      const herons = sum(read.map((x) => x.herons));
      const otters = sum(read.map((x) => x.otters));
      const answer = (i) => {
        if (now.done) return;
        if (i === last) {
          win({ year: i }, d.after, 'Go Herons! I knew it the whole time.');
          return;
        }
        const note = i === last - 1 ? 'The change is in there, on 1 page. The Otters have 10.' : 'The switch has not happened yet in this pile.';
        set({ year: i, note, good: false }, 'Go Otters!');
        focusOn('.options .option', i);
      };

      return {
        sentence: d.question,
        ask: now.year < 0 ? 'Pick one.' : `SCRIPT says: ${herons > otters ? 'Go Herons.' : 'Go Otters!'}`,
        meters: d.years.map((x, i) => ({
          word: x.year,
          percent: (x.otters + x.herons) / 12 * 100,
          label: `${x.otters + x.herons} ${x.herons ? 'Herons' : 'Otters'}`,
          color: x.herons ? BLUE : ORANGE,
          fade: i > now.year
        })),
        options: d.years.map((x, i) => ({
          text: x.year,
          cls: i !== now.year ? '' : now.done ? 'is-right' : 'is-picked',
          go: () => answer(i)
        }))
      };
    }
  },

  chat: {
    start: (d) => ({ at: d.start, lines: d.scenes[d.start].add }),
    view(d) {
      const scene = d.scenes[now.at];
      const answer = (x) => {
        const next = d.scenes[x.next];
        const said = next.add[0].from === 'user' ? [] : [{ from: 'user', text: x.text }];
        const lines = [...now.lines, ...said, ...next.add].slice(-3);
        if (next.ending) {
          if (trusted[pos] === undefined) trusted[pos] = next.trusted ? 1 : 0;
          win({ at: x.next, lines }, next.ending);
          return;
        }
        set({ at: x.next, lines }, 'Trust me. I am a computer.');
        focusOn('.options .option');
      };
      const rewind = () => {
        startScreen();
        say('Oh, now you want to be careful?');
        drawLesson();
        focusOn('.options .option');
      };

      return {
        sentence: scene.question || 'Here is how it went.',
        chat: now.lines,
        options: (scene.options || []).map((x) => ({ text: x.text, go: () => answer(x) })),
        second: scene.ending ? { text: 'Rewind and try another way', go: rewind } : null
      };
    }
  },

  knob: {
    start: () => ({ seen: [0] }),
    view(d) {
      const turn = (i) => {
        const seen = [...new Set([...now.seen, i])];
        if (seen.length === d.stops.length && !now.done) {
          win({ i, seen }, d.after);
          return;
        }
        set({ i, seen }, 'Ooh. Keep turning.');
        focusOn('.knob-stop', i);
      };

      return {
        chat: [{ from: 'ai', text: d.texts[now.i] }],
        meters: [
          { word: 'Sounds sure', percent: (now.i + 1) * 20, label: '' },
          { word: 'Proof that it is true', percent: 0, label: 'None' }
        ],
        knob: {
          label: d.label,
          stops: d.stops.map((text, i) => ({
            text,
            cls: i === now.i ? 'is-picked' : now.seen.includes(i) ? 'is-seen' : '',
            go: () => turn(i)
          }))
        }
      };
    }
  },

  words: {
    start: () => ({ cut: [] }),
    view(d) {
      const words = d.text.split(' ');
      const total = words.filter((x) => x.includes('*')).length;
      const cross = (word, i) => {
        if (now.done || now.cut.includes(i)) return;
        if (!word.includes('*')) {
          set({ note: d.hint || 'That word carries information. Look for the ones that only add attitude.', good: false }, 'Careful. That tickles.');
          return;
        }
        const cut = [...now.cut, i];
        if (cut.length === total) win({ cut }, d.after);
        else set({ cut, note: '' }, ['Ow.', 'Rude.', 'I needed that one.'][cut.length - 1]);
      };

      return {
        ask: `${now.cut.length} of ${total} crossed out`,
        words: words.map((word, i) => ({
          text: word.replace(/\*/g, ''),
          cls: now.cut.includes(i) ? 'is-cut' : '',
          go: () => cross(word, i)
        }))
      };
    }
  },

  boss: {
    start: (d) => ({
      line: d.questions.map((x, i) => i),
      order: d.questions.map((x) => x.options ? shuffle(x.options.map((y, i) => i)) : []),
      hits: 0,
      shown: false,
      hit: false
    }),
    view(d) {
      const total = d.questions.length;
      const boss = {
        size: total,
        left: total - now.hits,
        cls: `is-hurt-${now.hits}${now.done || (now.shown && now.hit) ? ' is-hit' : now.shown ? ' is-laughing' : ''}`
      };
      if (now.done) return { boss, sentence: 'SCRIPT is out of battery.', ask: 'You win this one.' };

      const id = now.line[0];
      const x = d.questions[id];
      const taunts = ['Ha. I felt nothing.', 'Was that a tickle?', 'My shields are made of confidence.', 'Missed. I would brag, but I always brag.'];
      const taunt = taunts[(now.hits + now.wrong.length) % 4];
      const number = `${now.hits + (now.shown && now.hit ? 0 : 1)} of ${total}`;

      const hit = (changes) => {
        const hits = now.hits + 1;
        const ouch = d.hurt || ['Lucky shot.', 'Ow. My circuits.', 'Who turned the lights down?', 'Okay. Stop.'];
        if (hits === total) {
          win({ hits, ...changes }, `You beat SCRIPT. About that last one: ${x.why}`, d.lastWords || 'Low bat... tery... I still... won.');
          return;
        }
        set({ hits, hit: true, shown: true, wrong: [], note: `Hit. ${x.why}`, good: true, ...changes }, ouch[now.hits]);
        focusOn('.main-action');
      };
      const next = () => {
        const rest = now.line.slice(1);
        set({ shown: false, note: '', line: now.hit ? rest : [...rest, id] }, 'Come on, then.');
        focusOn('.word-button, .options .option');
      };

      if (x.lie) {
        const tap = (word, i) => {
          if (now.shown || now.wrong.includes(i)) return;
          if (word.includes('*')) hit();
          else set({ wrong: [...now.wrong, i], note: 'Not that one. Look for the word that makes the whole sentence false.', good: false }, taunt);
        };
        return {
          boss,
          ask: number + (now.shown ? '. That was the lie.' : '. Tap the word that makes it false.'),
          words: x.lie.split(' ').map((word, i) => ({
            text: word.replace(/\*/g, ''),
            cls: now.shown && word.includes('*') ? 'is-cut' : now.wrong.includes(i) ? 'is-used' : '',
            go: () => tap(word, i)
          })),
          main: now.shown ? { text: 'Next one', go: next } : null
        };
      }

      const answer = (i) => {
        if (now.shown) return;
        if (!i) {
          hit({ picked: 0 });
          return;
        }
        set({ shown: true, hit: false, picked: i, note: `Missed. ${x.why} This one will be back.`, good: false }, taunt);
        focusOn('.main-action');
      };
      return {
        boss,
        sentence: x.question,
        ask: number,
        options: now.order[id].map((i) => ({
          text: x.options[i],
          cls: !now.shown ? '' : !i ? 'is-right' : i === now.picked ? 'is-wrong' : '',
          go: () => answer(i)
        })),
        main: now.shown ? { text: 'Next question', go: next } : null
      };
    }
  }
};
