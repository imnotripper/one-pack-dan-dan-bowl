[![make.fun · u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/imnotripper/one-pack-dan-dan-bowl/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/imnotripper/one-pack-dan-dan-bowl/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

# One Pack, One Seriously Upgraded Bowl — Dan-Dan Peanut Bowl

Entry for the [make.fun bounty "One Pack, One Seriously Upgraded Bowl"](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4): one pack of instant noodles, upgraded into a dan-dan-style peanut bowl — a savoury, acidic, hot, rich sauce built from pantry staples, browned minced pork, blanched bok choy and a soft 6.5-minute egg.

## The recipe

One pack instant noodles, any flavour. Broth boost: 1 tbsp smooth peanut butter, 1 tsp tahini, 1 tsp soy sauce, 1 tsp black vinegar, 1 tsp chilli crisp with its oil. Protein: 80g minced pork, 1 egg. Veg: 60g bok choy, 2 spring onions. Toppings: crushed peanuts, extra chilli crisp. Cook: fry mince in a dry pan on medium-high, 3 min, breaking it up until browned. Boil noodles in 400ml water, 2 min. Whisk peanut butter, tahini, soy, vinegar and chilli crisp with 3 tbsp hot noodle water into a sauce. Drain noodles, toss in sauce, top with mince, bok choy (blanched 30 sec), soft egg (boiled 6.5 min), peanuts and spring onions. Variations: swap pork for crumbled firm tofu fried the same way; swap peanut butter for 1 tbsp sesame paste plus 1 tsp honey. Tips: loosen the sauce with noodle water a spoon at a time, it should coat not drown; fry the mince until properly brown or it tastes steamed; eat at once, peanut sauce thickens as it cools.

## Why this bowl

The recipe was built against the judge brief, in its priority order: a genuine one-pack upgrade with exact amounts for the broth boost, protein, veg, egg and toppings plus timed steps; layered flavour (savoury peanut/tahini/soy, acid from black vinegar, heat from chilli crisp, richness from the sauce); an inventive dan-dan angle beyond the usual soy-sauce-and-egg upgrade; beginner-clear measures, order, times and heat; two concrete variations and three concrete tips, including the anti-soggy advice to eat at once before the peanut sauce thickens.

## How to run

Requires Node 22 or later (it runs TypeScript as-is, no install step):

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt`.

## The gate

The competition's sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1–1000 characters, not only whitespace. `main.ts` enforces that gate itself before writing: it checks the length (946 characters), rejects whitespace-only or control-character content, verifies a UTF-8 round-trip, and reads the file back to confirm the bytes on disk are identical to the recipe.
