// "25 minutes", "1 hour", "1 h 30". Short: "25 min", "1 h".
export function duration(minutes, short = false) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return short ? `${rest} min` : `${rest} ${rest === 1 ? 'minute' : 'minutes'}`;
  if (rest > 0) return `${hours} h ${String(rest).padStart(2, '0')}`;
  return short ? `${hours} h` : `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
}

const WORDS = {
  eggs: /\beggs?\b/i,
  cheese: /\b(?:cheese|cheddar|gruy[eè]re|gouda)\b/i,
  pasta: /\b(?:pasta|spaghetti|macaroni|penne|rigatoni|farfalle|fettuccine|tagliatelle|linguine)\b/i,
};

// The name can be anything the player typed: only its letters go in the pattern.
const wordOf = (kind) => new RegExp(`\\b${kind.replace(/^other:/, '').replace(/[^\p{L}\d]/gu, '.')}`, 'i');
const mentions = (text, kind) => (WORDS[kind] ?? wordOf(kind)).test(text);

// What is on the plate after each step: a food joins it when a step names it, and all are there at the end.
export function plateSteps(steps, kinds) {
  const plate = new Set();
  return steps.map(({ text, uses }, i) => {
    // AI recipes say what each step uses. The others are read.
    const joins = (kind) => (uses ? uses.includes(kind) : mentions(text, kind));
    for (const kind of kinds) if (i === steps.length - 1 || joins(kind)) plate.add(kind);
    return [...plate];
  });
}

// "tomatoes, cooked rice and spinach"
export function listNames(names) {
  const lower = names.map((n) => n.toLowerCase());
  return lower.length < 2 ? lower.join('') : `${lower.slice(0, -1).join(', ')} and ${lower.at(-1)}`;
}

// How the finished dish looks. Gemini says it for its recipes, the others are read.
const LOOK_WORDS = [
  ['omelette', /\b(?:omelett?e|frittata|tortilla de patatas)\b/i],
  ['scramble', /\bscrambled?\b/i],
  ['toast', /\b(?:toasts?|toasties?|sandwich(?:es)?|bruschetta|crostini|pa amb)\b/i],
  ['salad', /\b(?:salads?|slaw|coleslaw)\b/i],
  ['soup', /\b(?:soups?|broth|chowder|bisque|ramen|pho|minestrone|gazpacho|borscht)\b/i],
];
const SCRAMBLED = /\bscrambl|\b(?:beat|beaten|whisk)\b[^.]{0,40}\begg|\beggs?\b[^.]{0,20}\bbeaten\b/i;
const BOILED = /\b(?:hard|soft)[- ]?boil|\bboil(?:ed)?\b[^.]{0,20}\beggs?\b|\beggs?\b[^.]{0,20}\bboil/i;

const EGG_STYLES = ['fried', 'scrambled', 'boiled'];

// `look` and `eggs` for the drawing of the plate.
export function dishLook({ name, uses, steps, look, eggs }) {
  const text = steps.map((s) => `${s.title ?? ''} ${s.text}`).join(' ');
  let style = 'fried';
  if (EGG_STYLES.includes(eggs)) style = eggs;
  else if (BOILED.test(text)) style = 'boiled';
  else if (SCRAMBLED.test(text)) style = 'scrambled';
  const read = LOOK_WORDS.find(([, words]) => words.test(name))?.[0] ?? (uses.includes('pasta') ? 'pasta' : 'skillet');
  // Gemini sometimes files a scramble under skillet, as it is cooked in one.
  const isScramble = look === 'skillet' && style === 'scrambled' && read === 'scramble';
  return { look: isScramble ? read : (look ?? read), eggs: style };
}
