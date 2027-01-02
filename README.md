# Portfolio

My portfolio website: https://suhani2808.github.io/portfolio/

| Folder | What it is |
|---|---|
| [`os/`](https://suhani2808.github.io/portfolio/os/) | **SquaredUp OS.** One agent that runs an agency's month, with a separate room for every client |
| [`sites/`](https://suhani2808.github.io/portfolio/sites/) | **Awning.** A store for any brand, from a short brief |
| [`roster/`](https://suhani2808.github.io/portfolio/roster/) | **Roster.** Creator marketing that answers for its spend |
| [`coach/`](https://suhani2808.github.io/portfolio/coach/) | **Reset coach.** One small next step when a habit slips |
| [`bot/`](https://suhani2808.github.io/portfolio/bot/lab/) | The question-answering engine used in every product, and its public test |

## SquaredUp OS
- Each tool receives a locked copy of one client and nothing else. Name two clients in one instruction and it asks you to choose
- Every line is checked for other clients' names, claims that need proof, banned words and numbers that aren't in the client's facts
- Nothing can be downloaded until it is approved. The app never posts, pays or messages anyone
- The clients are invented. It follows the four-week process of SquaredUp Media, the agency I co-founded

The public versions of SquaredUp OS and Roster write and plan with rules, so they are free and repeatable. The same checks can sit in front of a language model.

## The bots
They answer from the product's own data, name the source, and say "I don't know" when nothing fits. I wrote the test questions after the bots were finished.

| | Right answer found | Trick questions refused | Wrong source |
|---|---|---|---|
| **Word search** | | | |
| Kept | 7 of 12 | 6 of 6 | 1 |
| Signet | 5 of 11 | 6 of 6 | 2 |
| Zodiary | 8 of 17 | 7 of 7 | 1 |
| Reset coach | 6 of 17 | 5 of 5 | 0 |
| Roster | 10 of 12 | 5 of 6 | 1 |
| SquaredUp OS, three rooms | 15 of 33 | 17 of 18 | 2 |
| Awning | 4 of 12 | 6 of 6 | 1 |
| All | 55 of 114 | 52 of 54 | 8 |
| **With meaning search** | | | |
| All | 74 of 114 | 49 of 54 | 16 |

Meaning search finds more and is wrong more often, so it is off until someone turns it on. The next step is to fix the missed wording and write a fresh set of questions. [Run the test yourself](https://suhani2808.github.io/portfolio/bot/lab/).

## Run it
No install and no build step.
```bash
python3 -m http.server 8000                       # open http://localhost:8000
node --test os/test/*.test.js sites/test/*.test.js bot/*.test.js       # tests
```

Built by Suhani Malhotra.
