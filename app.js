// Meeting Phrase Generator — client logic (Space v4).
// One full-screen button. Every tap shows a new meaningless corporate
// meeting phrase: a short shuffle through other phrases, then the new one
// lands. No counter, no history, no copy/share button, no sound.
'use strict';

const CURATED = [
  "Let's take this offline and align on next steps once we've socialised it with the wider group.",
  "I think there's a real opportunity here to unlock value if we sequence the workstreams correctly.",
  "We should pressure-test the assumptions before we commit to a timeline.",
  "Let's park that for now and revisit once we have more signal.",
  "The key thing is making sure we're all rowing in the same direction on this.",
  "We need to be thoughtful about how we land this with stakeholders.",
  "I'd love to double-click on that in a follow-up session.",
  "Let's not boil the ocean — focus on the quick wins first.",
  "We should socialise this more broadly before we lock anything in.",
  "There's a lot of moving parts here, so let's be intentional about sequencing.",
  "Let's agree the principles first, then work through the detail.",
  "I think we need to be clear on what success looks like before we go further.",
  "Let's make sure we're solving the right problem before we jump to solutions.",
  "We should bring the right people into the conversation before deciding.",
  "Let's keep this at the right level for today and pick up the detail offline.",
  "There's a sequencing question here that we should work through carefully.",
  "I'd suggest we test this with a few stakeholders before taking it wider.",
  "Let's be deliberate about the trade-offs we're making here.",
  "We need to create some headroom before we take on anything else.",
  "I think the priority is getting alignment on the approach first.",
  "Let's revisit this once we've had a chance to reflect on the feedback.",
  "We should avoid locking ourselves into a timeline until the scope is clear.",
  "There's a real opportunity to simplify this if we step back for a moment.",
  "Let's focus on outcomes rather than getting into the mechanics today.",
  "I want to make sure we're not creating work for the sake of it.",
  "We should be intentional about who needs to be involved and when.",
  "Let's land the direction of travel today and refine the detail later.",
  "I think we need more signal before we can make a confident call on this.",
  "Let's align on the priorities, then talk about resourcing.",
  "We should keep momentum here without rushing the decision.",
  "There's a broader conversation to have about how this fits together.",
  "Let's take a step back and look at this in the context of the wider plan.",
  "I'd rather we get this right than get it done quickly.",
  "We need to be thoughtful about the sequencing and the dependencies.",
  "Let's socialise the proposal and come back with a clearer recommendation.",
  "I think there's value in exploring a couple of options before we decide.",
  "We should pressure-test this with the teams who'll actually deliver it.",
  "Let's be clear about what we're deciding today and what can wait.",
  "There's an opportunity here, but we need to land it carefully.",
  "We need to make sure the right conversations are happening in the right order.",
  "Let's not get into the weeds today — the direction matters more.",
  "I think we should align internally before we take this any further.",
  "Let's revisit the timeline once the dependencies are clearer.",
  "We should give ourselves room to iterate as we learn more.",
  "The key question is how this lands with the wider organisation.",
  "Let's keep the focus on the outcomes we're trying to drive.",
  "I think we need to sequence this properly rather than do everything at once.",
  "We should come back to this with a clearer view of the trade-offs.",
  "Let's make sure we're using this time to align, not to solve everything.",
  "I'd love to understand the constraints better before we commit to an approach.",
];

const OPENERS = [
  "Let's",
  "We should",
  "I think we should",
  "For now, let's",
  "I'd suggest we",
];

const ACTIONS = [
  "align on next steps",
  "revisit the timeline",
  "pressure-test the assumptions",
  "socialise this with the wider group",
  "sequence the workstreams carefully",
  "get clear on the priorities",
  "agree the principles first",
  "test this with a few stakeholders",
  "clarify what success looks like",
  "bring the right people into the conversation",
  "focus on the quick wins first",
  "keep this at the right level",
  "look at the bigger picture",
  "understand the trade-offs properly",
];

const TIMINGS = [
  "for now",
  "in the follow-up session",
  "once we have more signal",
  "before we commit to a timeline",
  "ahead of the next steering group",
  "once we've reflected on the feedback",
];

const OPPORTUNITIES = [
  "unlock value",
  "move faster",
  "simplify the approach",
  "improve alignment",
  "reduce complexity",
  "create more headroom",
  "get ahead of this",
];

const CONDITIONS = [
  "sequence the workstreams correctly",
  "get stakeholders aligned early",
  "are clear on the priorities",
  "land this carefully",
  "bring the right people in",
  "keep the focus on outcomes",
];

const STANCES = [
  "thoughtful",
  "intentional",
  "deliberate",
  "clear",
];

const TOPICS = [
  "how we land this with stakeholders",
  "the sequencing",
  "the trade-offs",
  "what success looks like",
  "the level of detail we get into",
  "how this lands with the wider team",
];

const STAGES = [
  "before we move forward",
  "at this stage",
  "going into the next phase",
];

const KEY_THINGS = [
  "making sure we're all rowing in the same direction",
  "keeping momentum without rushing the decision",
  "getting alignment before we get into the detail",
  "being clear on the outcomes we want",
  "landing this well with stakeholders",
  "sequencing the work in the right order",
  "not losing sight of the bigger picture",
  "making sure the right people are in the conversation",
];

const AVOIDS = [
  "boil the ocean",
  "get into the weeds today",
  "lock ourselves in prematurely",
  "try to solve every edge case now",
  "rush to a solution",
];

const FOCUSES = [
  "focus on the quick wins first",
  "keep this at the right level",
  "agree the principles first",
  "start with what matters most",
  "land the direction of travel first",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function generated() {
  const pattern = Math.floor(Math.random() * 5);
  switch (pattern) {
    case 0:
      return `${pick(OPENERS)} ${pick(ACTIONS)} ${pick(TIMINGS)}.`;
    case 1:
      return `I think there's a real opportunity to ${pick(OPPORTUNITIES)} if we ${pick(CONDITIONS)}.`;
    case 2:
      return `We need to be ${pick(STANCES)} about ${pick(TOPICS)} ${pick(STAGES)}.`;
    case 3:
      return `The key thing is ${pick(KEY_THINGS)}.`;
    default:
      return `Let's not ${pick(AVOIDS)} — ${pick(FOCUSES)}.`;
  }
}

// 45% curated, 55% generated. Re-rolls up to 12 times if the pick equals
// the phrase currently on screen, so there are no immediate repeats.
function fresh(current) {
  for (let i = 0; i < 12; i++) {
    const phrase = Math.random() < 0.45 ? pick(CURATED) : generated();
    if (phrase !== current) return phrase;
  }
  return Math.random() < 0.45 ? pick(CURATED) : generated();
}

// Phrase size by length — shorter phrases get bigger type.
function sizeFor(phrase) {
  const len = phrase.length;
  if (len <= 45) return 54;
  if (len <= 58) return 47;
  if (len <= 72) return 42;
  return 38;
}

const stage = document.getElementById('stage');
const phraseEl = document.getElementById('phrase');

let current = '';
let busy = false;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(phrase, animate) {
  phraseEl.textContent = phrase;
  phraseEl.style.fontSize = sizeFor(phrase) + 'px';
  phraseEl.classList.remove('shuffling');
  phraseEl.classList.remove('land');
  if (animate) {
    // Restart the land animation.
    void phraseEl.offsetWidth;
    phraseEl.classList.add('land');
  }
  current = phrase;
}

function onTap() {
  if (busy) return;
  const finalPhrase = fresh(current);
  if (reduceMotion) {
    show(finalPhrase, false);
    return;
  }
  busy = true;
  // 4 steps at 65ms: 3 shuffling phrases in muted grey, then the final
  // phrase lands in white. Tap-to-settled is ~260ms.
  let step = 0;
  const tick = () => {
    step += 1;
    if (step < 4) {
      const interim = fresh(current);
      phraseEl.textContent = interim;
      phraseEl.style.fontSize = sizeFor(interim) + 'px';
      phraseEl.classList.add('shuffling');
      setTimeout(tick, 65);
    } else {
      show(finalPhrase, true);
      busy = false;
    }
  };
  setTimeout(tick, 65);
}

stage.addEventListener('click', onTap);
stage.addEventListener('contextmenu', (e) => e.preventDefault());

// Scale the fixed 480x480 stage to fit the viewport (Charm or desktop).
function fit() {
  const scale = Math.min(window.innerWidth, window.innerHeight) / 480;
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

window.addEventListener('resize', fit);
fit();

// First phrase on load — no animation, just there.
show(fresh(''), false);
