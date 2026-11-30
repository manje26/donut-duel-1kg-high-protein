// 1 kg High-Protein Donut recipe generator.
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. The recipe is built from measured parts so every
// amount, time and temperature is exact and the text stays in the
// 1-1000 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const title = "1 kg High-Protein Donuts (24 rings)";

const ingredients = [
  "1000 g high-protein flour",
  "14 g instant yeast",
  "120 g caster sugar",
  "2 large eggs",
  "480 ml whole milk at 35\u00B0C",
  "80 g butter",
  "18 g salt",
  "oil for frying",
].join(", ");

const steps = [
  "1. Mix flour, yeast, sugar; add eggs and warm milk. Stir to a shaggy dough; rest 20 min.",
  "2. Knead in salt and butter 10-12 min until smooth and elastic (windowpane test).",
  "3. First proof: cover, 60-75 min at 24-26\u00B0C until doubled.",
  "4. Roll 1.5 cm thick; cut 8 cm rings, 3 cm holes.",
  "5. Second proof 30-40 min until puffy; a poke springs back slowly.",
  "6. Fry at 175-180\u00B0C, 60-75 sec per side until golden. Drain on a rack.",
];

const toppings = [
  "Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm donuts.",
  "Cinnamon sugar: 150 g sugar + 2 tsp cinnamon; toss hot donuts.",
];

const tips = [
  "Oil at 175-180\u00B0C: cooler oil makes greasy donuts.",
  "Don't skip proof 2: under-proofed donuts stay dense and never rise fully.",
  "Fry small batches; store sealed with a bread slice to stay soft.",
];

const recipe = [
  title,
  "",
  "Ingredients: " + ingredients + ".",
  "",
  ...steps,
  "",
  "Toppings: " + toppings.join(" "),
  "",
  "Three fail-proof tips:",
  ...tips.map((t, i) => `${i + 1}. ${t}`),
].join("\n");

// The gate only accepts 1-1000 characters of non-whitespace text: fail
// loudly here instead of shipping an entry the scorer would refuse.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`Recipe is ${recipe.length} characters; must be 1-1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
