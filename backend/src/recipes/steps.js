// TheMealDB gives the instructions as free text, with no duration. This cuts the text into steps,
// reads the times written in it, and estimates the others.

const LONG = 220;
const COMFORTABLE = 170;

const LABEL = /^(?:step\s*\d+\s*[:.)-]?|\d+\s*[.)](?=\s|$)|\d+$|[▢•*–-])\s*/i;

// Cuts a long paragraph between sentences.
function cut(paragraph) {
  if (paragraph.length <= LONG) return [paragraph];
  const parts = [];
  for (const sentence of paragraph.split(/(?<=[.!?][)"”]?)\s+(?=["“(]?\p{Lu})/u)) {
    const last = parts.at(-1);
    if (last && last.length + sentence.length < COMFORTABLE) parts[parts.length - 1] = `${last} ${sentence}`;
    else parts.push(sentence);
  }
  return parts;
}

export function splitSteps(text) {
  const steps = [];
  let heading = '';
  for (const line of (text ?? '').split(/[\r\n]+/)) {
    const content = line.trim().replace(LABEL, '').trim();
    if (!/\p{L}/u.test(content)) continue;
    // "For the sauce:" goes with the step that follows.
    if (content.endsWith(':') && content.length < 60) {
      heading = `${content} `;
      continue;
    }
    steps.push(...cut(heading + content));
    heading = '';
  }
  return steps;
}

const WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, eight: 8, ten: 10, fifteen: 15, twenty: 20, thirty: 30, 'half an': 0.5, 'half a': 0.5, 'a few': 3, 'a couple of': 2, 'a couple': 2 };
const FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75 };
const NUMBER = `(?:\\d+\\s+\\d/\\d|\\d/\\d|\\d+(?:[.,]\\d+)?\\s?[½¼¾]?|[½¼¾]|${Object.keys(WORDS).sort((a, b) => b.length - a.length).join('|')})`;
const TIME = new RegExp(
  `(?<![\\p{L}\\d./])(${NUMBER})(?:\\s*(?:-|–|—|to|or)\\s*(${NUMBER}))?\\s*-?\\s*(hours?|hrs?|minutes?|mins?|seconds|secs)(?!\\p{L})(\\s*(?:on\\s+)?(?:each|per)\\s+side)?`,
  'giu',
);

function toNumber(text) {
  const value = text.toLowerCase().replace(',', '.');
  if (value in WORDS) return WORDS[value];
  return value
    .replace(/[½¼¾]/g, (f) => ` ${FRACTIONS[f]}`)
    .trim()
    .split(/\s+/)
    .reduce((sum, part) => {
      const [top, bottom] = part.split('/').map(Number);
      return sum + (bottom ? top / bottom : top);
    }, 0);
}

// Times that do not add to the cooking: "stir every 5 minutes", "keeps for 2 hours in the fridge".
const REPEATED = /\b(?:every|last|first|final|up to)\s+(?:about\s+)?$/i;
const STORAGE = /\b(?:freez\w*|frozen|store[ds]?|leftovers?|ahead|in advance|keeps?\s+for)\b/i;

// Minutes written in the text, or null. A range counts for its longest time.
export function statedMinutes(text) {
  let minutes = 0;
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (STORAGE.test(sentence)) continue;
    let last = null;
    for (const match of sentence.matchAll(TIME)) {
      if (REPEATED.test(sentence.slice(0, match.index))) continue;
      const unit = match[3][0].toLowerCase();
      const each = unit === 'h' ? 60 : unit === 's' ? 1 / 60 : 1;
      const time = toNumber(match[2] ?? match[1]) * each * (match[4] ? 2 : 1);
      // "12 hours, or ideally 24 hours" is one wait, not two.
      const choice = last && /^[\s,]*(?:or\b|-|–)[^.]{0,20}$/i.test(sentence.slice(last.end, match.index));
      minutes += choice ? Math.max(0, time - last.time) : time;
      last = { time, end: match.index + match[0].length };
    }
    if (!last && /\bovernight\b/i.test(sentence)) minutes += 8 * 60;
  }
  return minutes > 0 ? Math.max(1, Math.round(minutes)) : null;
}

// Rough guess for a step without a time, from what there is to do.
function guessMinutes(text) {
  if (/\b(?:bake|roast|simmer|braise|stew)\b/i.test(text)) return 15;
  if (/\bboil\b/i.test(text)) return 10;
  if (/\b(?:fry|sauté|saute|soften|brown|cook|grill|melt)\b/i.test(text)) return 5;
  return Math.min(4, Math.max(1, Math.round(text.split(/\s+/).length / 12)));
}

// Steps with their minutes. `estimated` marks a time that TheMealDB does not give.
export function readSteps(text) {
  return splitSteps(text).map((step) => {
    const minutes = statedMinutes(step);
    return { text: step, minutes: minutes ?? guessMinutes(step), estimated: minutes === null };
  });
}
