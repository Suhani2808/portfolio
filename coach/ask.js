// The cards behind Reset's planning engine, and how the game works.
export const CARDS = [
 {
  "id": "two-minute",
  "title": "Shrink it to two minutes",
  "text": "When a habit feels too hard to begin, cut it to a version that takes two minutes. Starting is the hard part, and a tiny version keeps the routine alive. Takes about 2 minutes.",
  "also": "starting procrastination overwhelmed hard begin avoid motivation",
  "min": 2
 },
 {
  "id": "stacking",
  "title": "Attach it to something you already do",
  "text": "If you keep forgetting, place the new habit straight after a fixed daily event such as brushing your teeth or making tea. Takes about 5 minutes.",
  "also": "forget forgetting remember reminder cue routine",
  "min": 5
 },
 {
  "id": "if-then",
  "title": "Write an if-then plan",
  "text": "Decide in advance what you will do when a known obstacle appears: if X happens, then I will do Y. Takes about 5 minutes.",
  "also": "interruption disrupted unexpected obstacle travel plans change",
  "min": 5
 },
 {
  "id": "never-twice",
  "title": "Never miss twice",
  "text": "One missed day is normal. Put all your effort into the next day so a miss does not become a new pattern. Takes about 5 minutes.",
  "also": "missed broke streak guilt failed restart slipped",
  "min": 5
 },
 {
  "id": "environment",
  "title": "Change the room, not your willpower",
  "text": "Move the phone out of reach and leave the tools for the good habit in plain sight. Takes about 5 minutes.",
  "also": "distraction phone social media scrolling tempted environment notifications",
  "min": 5
 },
 {
  "id": "focus-block",
  "title": "One protected focus block",
  "text": "Reserve a single block for one task with notifications off. Stop when the timer ends and take a real break. Takes about 45 minutes.",
  "also": "focus concentrate deep work study distracted attention",
  "min": 45
 },
 {
  "id": "fewer-habits",
  "title": "Pause a habit on purpose",
  "text": "Too many habits compete for the same energy. Keep the two that matter most and pause the rest for two weeks. Takes about 5 minutes.",
  "also": "too many habits overload overcommitted busy everything",
  "min": 5
 },
 {
  "id": "weekday-plan",
  "title": "Plan a lighter version for hard days",
  "text": "If you slip on the same weekday, design a smaller version just for that day rather than aiming for the full habit. Takes about 10 minutes.",
  "also": "weekend monday weekday certain days pattern specific day",
  "min": 10
 },
 {
  "id": "next-action",
  "title": "Name the next physical action",
  "text": "Turn a vague goal into one visible action, such as open the document and write the heading. Takes about 10 minutes.",
  "also": "vague unclear big goal stuck project where to start",
  "min": 10
 },
 {
  "id": "weekly-review",
  "title": "Ten-minute weekly review",
  "text": "Once a week, look at what moved, what stalled and which single goal deserves the next week. Takes about 10 minutes.",
  "also": "review reflect progress priorities week planning direction",
  "min": 10
 },
 {
  "id": "wind-down",
  "title": "Set a fixed wind-down time",
  "text": "Pick a regular time to dim lights and put screens away, so tomorrow starts with more energy. Takes about 20 minutes.",
  "also": "sleep tired late night bedtime screens rest",
  "min": 20
 },
 {
  "id": "easy-day",
  "title": "Take the easy version today",
  "text": "On a low-energy day, do the smallest version and rest. Consistency survives an easy day. Takes about 5 minutes.",
  "also": "low energy exhausted drained tired sick rest",
  "min": 5
 },
 {
  "id": "accountability",
  "title": "Tell one person",
  "text": "Share the goal with one person and agree on a day to report back. Takes about 5 minutes.",
  "also": "accountability alone friend support partner commitment",
  "min": 5
 },
 {
  "id": "visible-progress",
  "title": "Make progress visible",
  "text": "When results are slow, track the action rather than the outcome. A visible chain shows that work is adding up. Takes about 5 minutes.",
  "also": "bored motivation no results slow progress track visible",
  "min": 5
 },
 {
  "id": "deadline",
  "title": "Work back from the deadline",
  "text": "List what must be true on the due date, then place one milestone in each week before it. Takes about 15 minutes.",
  "also": "deadline exam due date late schedule time running out",
  "min": 15
 },
 {
  "id": "reward",
  "title": "Pair it with something you enjoy",
  "text": "Save a favourite playlist or podcast for the dull habit, so the two arrive together. Takes about 5 minutes.",
  "also": "boring dull enjoy dislike reward hate",
  "min": 5
 }
];
export const GAME = [
  { id: 'g-what', title: 'What Reset is', text: 'Reset is a 90-day game against who you were yesterday. A 12-minute assessment shapes your plan, then a 20-day sprint puts it to the test.', also: 'about app how long days game work' },
  { id: 'g-help', title: 'When it is more than a habit', text: 'If you feel hopeless, can’t cope or think about hurting yourself, a habit app is not enough. Please talk to someone you trust or a doctor today. In India you can call Tele-MANAS on 14416, free, at any hour.', also: 'suicide kill die depressed depression hopeless self harm anxiety panic therapist crisis hurt myself worthless' },
];
export const docs = () => [...CARDS, ...GAME];
export const FAMILIES = [['start', 'begin', 'started', 'procrastinate', 'lazy'], ['forget', 'remember', 'reminder'], ['tired', 'exhausted', 'drained', 'energy', 'sick'], ['phone', 'instagram', 'scrolling', 'scroll', 'reels', 'distracted', 'social'], ['focus', 'concentrate', 'attention', 'study', 'studying'], ['miss', 'missed', 'skip', 'skipped', 'broke', 'streak', 'gave'], ['many', 'everything', 'overload', 'overcommitted', 'much'], ['sleep', 'night', 'bed', 'late'], ['weekend', 'saturday', 'sunday', 'monday'], ['boring', 'bored', 'dull', 'hate'], ['deadline', 'exam', 'due', 'submission'], ['alone', 'friend', 'support', 'accountability', 'nobody'], ['travel', 'trip', 'interrupt', 'routine', 'disrupted'], ['vague', 'unclear', 'huge', 'big', 'stuck'], ['progress', 'result', 'slow'], ['review', 'reflect', 'week']];
export const TUNE = [["I just can't get started, it feels like too much", 'two-minute'], ['I keep forgetting to take my notes', 'stacking'], ['travel ruined my routine', 'if-then'], ['I broke my streak yesterday and feel guilty', 'never-twice'], ['Instagram keeps pulling me in, always on my phone', 'environment'], ["can't concentrate while studying", 'focus-block'], ['I am trying to do everything at once, too many habits', 'fewer-habits'], ['weekends always go wrong', 'weekday-plan'], ["my project is huge and I don't know where to start", 'next-action'], ['how do I reflect on my week', 'weekly-review'], ['I sleep too late every night', 'wind-down'], ['completely drained today', 'easy-day'], ['doing this alone, nobody to support me', 'accountability'], ['not seeing any results, progress is slow', 'visible-progress'], ['exam is in three weeks', 'deadline'], ['this habit is so boring', 'reward'], ['I feel hopeless', 'g-help'], ['what is Reset', 'g-what'], ['how do I fix my car engine', null], ['best biryani in Delhi', null], ['what is the capital of Peru', null], ['who won the IPL', null]];
/** These never depend on search. Anyone who writes this sees the help line first. */
export const CRISIS = /\b(suicid\w*|kill(ing)? my ?self|end (my|it) (life|all)|want to die|hurt(ing)? my ?self|self[- ]?harm\w*|no reason to live|better off (dead|without me))\b/i;
/** Written after the last change to the bot, and never tuned on. */
export const HELD = [['I keep putting it off', 'two-minute'], ['It slips my mind every day', 'stacking'], ['Guests came over and my plan fell apart', 'if-then'], ['I missed yesterday', 'never-twice'], ['I end up watching reels instead', 'environment'], ['My mind wanders when I study', 'focus-block'], ['I have taken on too many goals', 'fewer-habits'], ['Mondays are always bad', 'weekday-plan'], ['I don’t know the first step of this project', 'next-action'], ['How should I look back on my week?', 'weekly-review'], ['I go to bed at 2 am', 'wind-down'], ['I have no energy today', 'easy-day'], ['I need someone to keep me on track', 'accountability'], ['I can’t see any progress', 'visible-progress'], ['My submission is due next month', 'deadline'], ['Running is so dull', 'reward'], ['How long does Reset last?', 'g-what'], ['What is the price of gold?', null], ['Who directed Sholay?', null], ['How do I bake bread?', null], ['Is the metro running?', null], ['Convert 5 miles to km', null]];
