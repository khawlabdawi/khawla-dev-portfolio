// Edit your products here. The shop and detail pages both read this file.
export type Text = { en: string; ar: string };
export type Product = {
  id: string; // used in the link: /shop/<id>
  name: Text;
  description: Text;
  price: Text;
  image?: string;
  specs: { label: Text; value: Text }[];
};

const soon: Text = { en: "Coming soon", ar: "\u0642\u0631\u064a\u0628\u0627\u064b" };
const specs = [
  { label: { en: "Size", ar: "\u0627\u0644\u0645\u0642\u0627\u0633" }, value: soon },
  { label: { en: "Material", ar: "\u0627\u0644\u062e\u0627\u0645\u0629" }, value: soon },
];

export const products: Product[] = [
  { id: "mousepad", name: { en: "Git Mouse Pad", ar: "\u0645\u0627\u0648\u0633 \u0628\u0627\u062f \u0627\u0644\u0623\u0648\u0627\u0645\u0631" }, description: { en: "Large desk pad with daily Git commands.", ar: "\u0645\u0633\u0627\u062d\u0629 \u0643\u0628\u064a\u0631\u0629 \u0648\u0623\u0648\u0627\u0645\u0631 Git \u062f\u0627\u064a\u0645\u0627\u064b \u0642\u062f\u0627\u0645\u0643." }, price: soon, image: "/products/mousepad.svg", specs },
  { id: "stickers", name: { en: "Developer Stickers", ar: "\u0633\u062a\u064a\u0643\u0631\u0627\u062a \u0627\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646" }, description: { en: "Make your laptop speak your language.", ar: "\u062e\u0644\u064a \u0644\u0627\u0628\u062a\u0648\u0628\u0643 \u064a\u062d\u0643\u064a \u0628\u0644\u063a\u062a\u0643." }, price: soon, image: "/products/stickers.svg", specs },
  { id: "planner", name: { en: "Code Planner", ar: "\u062f\u0641\u062a\u0631 \u062a\u062e\u0637\u064a\u0637 \u0627\u0644\u0643\u0648\u062f" }, description: { en: "Sketch screens and tables before you code.", ar: "\u0627\u0631\u0633\u0645 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0648\u0627\u0644\u062c\u062f\u0627\u0648\u0644 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0643\u062a\u0628 \u0627\u0644\u0643\u0648\u062f." }, price: soon, image: "/products/notebook.svg", specs },
  { id: "backpack", name: { en: "Developer Backpack", ar: "\u0634\u0646\u062a\u0627\u064a\u0629 \u0627\u0644\u0645\u0628\u0631\u0645\u062c" }, description: { en: "A tidy place for your laptop and cables. Pre-launch design.", ar: "\u0645\u0643\u0627\u0646 \u0645\u0631\u062a\u0628 \u0644\u0644\u0627\u0628\u062a\u0648\u0628 \u0648\u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062a. \u062a\u0635\u0645\u064a\u0645 \u0642\u0628\u0644 \u0627\u0644\u0625\u0637\u0644\u0627\u0642." }, price: soon, image: "/products/bag.svg", specs },
];
