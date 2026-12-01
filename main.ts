// One Pack, One Seriously Upgraded Bowl
// make.fun competition: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Writes the winning recipe — a Dan-Dan Peanut Bowl — to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only whitespace. Only a valid entry goes
// before the judge, so this program enforces the same gate on its own
// output before writing anything, and reads the file back to prove
// the bytes on disk match the gated recipe exactly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "One pack instant noodles, any flavour. Broth boost: 1 tbsp smooth peanut butter, 1 tsp tahini, 1 tsp soy sauce, 1 tsp black vinegar, 1 tsp chilli crisp with its oil. Protein: 80g minced pork, 1 egg. Veg: 60g bok choy, 2 spring onions. Toppings: crushed peanuts, extra chilli crisp. Cook: fry mince in a dry pan on medium-high, 3 min, breaking it up until browned. Boil noodles in 400ml water, 2 min. Whisk peanut butter, tahini, soy, vinegar and chilli crisp with 3 tbsp hot noodle water into a sauce. Drain noodles, toss in sauce, top with mince, bok choy (blanched 30 sec), soft egg (boiled 6.5 min), peanuts and spring onions. Variations: swap pork for crumbled firm tofu fried the same way; swap peanut butter for 1 tbsp sesame paste plus 1 tsp honey. Tips: loosen the sauce with noodle water a spoon at a time, it should coat not drown; fry the mince until properly brown or it tastes steamed; eat at once, peanut sauce thickens as it cools.";

function main(): void {
  // Gate, mirroring the sealed scorer: 1..1000 characters (code points),
  // not only whitespace, valid UTF-8, and no control characters that
  // would corrupt a plain-text recipe. No trailing newline: the file
  // must hold exactly the recipe text, nothing more.
  const chars = [...RECIPE];
  if (chars.length < 1 || chars.length > 1000) {
    throw new Error(`entry length ${chars.length} outside 1..1000 chars`);
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(RECIPE)) {
    throw new Error("entry contains control characters");
  }
  // The entry is one text, not a multi-line document: a stray newline
  // would be part of the judged text, so fail loudly if one creeps in.
  if (/[\r\n\u2028\u2029]/.test(RECIPE)) {
    throw new Error("entry must be a single text without line breaks");
  }
  if (RECIPE !== RECIPE.trim()) {
    throw new Error("entry has leading/trailing whitespace");
  }
  // UTF-8 round-trip: encoding then decoding must reproduce the recipe,
  // so no character can silently change on its way to disk.
  const encoded = new TextEncoder().encode(RECIPE);
  if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== RECIPE) {
    throw new Error("entry is not valid UTF-8 text");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");

  // Read back what was written and re-check it: the file the grader
  // reads must be byte-identical to the gated recipe, not just what we
  // intended to write.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== RECIPE) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the gated recipe");
  }
  console.log(`wrote /output/entry.txt (${chars.length} chars)`);
}

main();
