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
