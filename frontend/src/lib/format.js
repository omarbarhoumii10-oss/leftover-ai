// Amounts are rounded down, so that nothing looks better than it is.
const floor = (value, digits) => (Math.floor(value * 10 ** digits + 1e-6) / 10 ** digits).toFixed(digits);

export const weight = (grams) => (grams < 1000 ? `${floor(grams, 0)} g` : `${floor(grams / 1000, 1)} kg`);

export const euros = (amount) => `€${floor(amount, 2)}`;
