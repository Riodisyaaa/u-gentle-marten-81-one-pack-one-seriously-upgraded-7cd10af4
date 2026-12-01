import { mkdirSync, writeFileSync } from "node:fs";

// One fixed recipe text: the program is fully deterministic —
// the same input always produces the same /output/entry.txt.
const entry = `One Upgraded Bowl
1 pack instant noodles, seasoning kept. Broth boost: 1 tsp each miso, butter, chilli crisp, lime juice; 1/2 tsp sugar. Protein: 80g chicken thigh, sliced. Veg: 60g cabbage, 40g mushrooms, 1 spring onion. Egg: 1 large. Toppings: 1 tsp sesame seeds, 1 tsp crispy shallots.
1. Boil 500ml water on high; whisk in seasoning, miso, sugar.
2. Add chicken; simmer medium 3 min.
3. Add noodles; cook medium-high 2 min.
4. Add cabbage, mushrooms; cook 1 min.
5. Meanwhile boil egg on medium 6 1/2 min, cool, halve.
6. Off heat, stir in butter, chilli crisp, lime juice; rest 30 sec.
7. Serve in a warm bowl; top with egg, spring onion, sesame, shallots.
Variations: Tofu — 80g firm tofu + 1 tsp peanut butter, not chicken. Corn — 1 tsp rice vinegar + 30g sweetcorn, not lime.
Tips: 1) Cook noodles in the broth so they absorb flavour. 2) Simmer gently once noodles are in; hard boiling makes them soggy. 3) Lime and butter last, off heat, so the broth stays bright and rich.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
