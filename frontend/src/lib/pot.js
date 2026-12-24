const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const inWords = (n) => WORDS[n] ?? String(n);

// What the screen says while the pot fills up. `waiting` holds the names still in the tray.
export function potMessage(inPot, waiting) {
  if (waiting.length === 0) {
    return { title: 'That smells like dinner', text: 'Everything is in. Time to cook!' };
  }
  if (inPot === 0) {
    return { title: 'Drop it all in', text: 'Drag your ingredients into the pot, or tap them.' };
  }
  const soFar = `${inWords(inPot)} in the pot.`;
  if (waiting.length === 1) {
    return { title: 'One more and it’s dinner', text: `${soFar} Drop the ${waiting[0].toLowerCase()} in to finish it off.` };
  }
  return { title: 'Keep them coming', text: `${soFar} ${inWords(waiting.length)} to go.` };
}

// Stand-in until feat/mealdb-recipes finds real recipes. Names the two foods to eat first.
export function guessDish(foods) {
  const [first, second] = [...foods].sort((a, b) => a.daysLeft - b.daysLeft).map((f) => f.name.toLowerCase());
  if (!first) return null;
  const name = second && second !== first ? `${first} and ${second} surprise` : `${first} surprise`;
  return name[0].toUpperCase() + name.slice(1);
}
