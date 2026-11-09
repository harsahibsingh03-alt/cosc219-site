/* COSC 219 — Lab 6, Part A: predictions before running */
const original = { name: 'Knox', km: 2.8 };
const alias = original;
const copy = { ...original };
alias.km = 99; // Prediction: original.km becomes 99, because alias refers to original.
copy.km = 1;  // Prediction: original.km stays 99; copy is a different object.

const outer = { name: 'X', meta: { tags: ['steep'] } };
const shallow = { ...outer };
shallow.meta.tags.push('rocky'); // Prediction: outer.meta.tags becomes ['steep', 'rocky'].

// Prediction: false; two distinct objects are not strictly equal.
console.log(({ x: 1 } === { x: 1 }));
console.log({ original, copy, outer, shallow });
