// Saffron Circuit — card and rival definitions (original design).
// Four suits, each with a job: Saffron burns, Mint shields, Pepper pierces,
// Salt preserves. A card is {name, suit, cost, kind, amount, text, icon}.
const SUITS = {
  Saffron: { color: "#e8a13a", glyph: "❀", bonus: "Flush: +4 Burn" },
  Mint:    { color: "#3fae7a", glyph: "❧", bonus: "Flush: heal 7, gain 6 block" },
  Pepper:  { color: "#d6503c", glyph: "♨", bonus: "Flush: pierce 12, ignore block" },
  Salt:    { color: "#7d9fc4", glyph: "✦", bonus: "Flush: draw 2, gain 1 energy" },
};

const CARDS = [
  { name: "Ember Pinch",      suit: "Saffron", cost: 1, kind: "damage", amount: 6,  icon: "🔥", text: "Deal 6 damage." },
  { name: "Golden Thread",    suit: "Saffron", cost: 1, kind: "burn",   amount: 3,  icon: "🧵", text: "Apply 3 Burn (ticks each turn)." },
  { name: "Sunset Mortar",    suit: "Saffron", cost: 2, kind: "damage", amount: 11, icon: "🌇", text: "Deal 11 damage." },
  { name: "Crocus Verdict",   suit: "Saffron", cost: 2, kind: "burn",   amount: 5,  icon: "⚖️", text: "Apply 5 Burn." },
  { name: "Ninth Awning",     suit: "Saffron", cost: 0, kind: "draw",   amount: 1,  icon: "⛺", text: "Draw 1 card." },
  { name: "Harvest Bell",     suit: "Saffron", cost: 2, kind: "damage", amount: 8,  icon: "🔔", text: "Deal 8. If Burn ≥ 4, deal 6 more.", bonusBurn: 6 },
  { name: "Cool Ledger",      suit: "Mint",    cost: 1, kind: "block",  amount: 8,  icon: "📗", text: "Gain 8 Block." },
  { name: "Mint Scales",      suit: "Mint",    cost: 1, kind: "heal",   amount: 5,  icon: "⚖️", text: "Heal 5." },
  { name: "Green Abacus",     suit: "Mint",    cost: 1, kind: "block",  amount: 5,  icon: "🧮", text: "Gain 5 Block, draw 1.", draw: 1 },
  { name: "Verdant Contract", suit: "Mint",    cost: 2, kind: "block",  amount: 14, icon: "📜", text: "Gain 14 Block." },
  { name: "Tea of Second Thoughts", suit: "Mint", cost: 0, kind: "heal", amount: 3, icon: "🍵", text: "Heal 3." },
  { name: "Garden Escrow",    suit: "Mint",    cost: 2, kind: "heal",   amount: 9,  icon: "🌿", text: "Heal 9." },
  { name: "Pepper Thrust",    suit: "Pepper",  cost: 1, kind: "pierce", amount: 6,  icon: "🗡️", text: "Pierce 6 (ignores Block)." },
  { name: "Smuggler's Wink",  suit: "Pepper",  cost: 0, kind: "damage", amount: 3,  icon: "😉", text: "Deal 3 damage." },
  { name: "Black Market Bell",suit: "Pepper",  cost: 2, kind: "pierce", amount: 11, icon: "🛎️", text: "Pierce 11." },
  { name: "Chili Arbitrage",  suit: "Pepper",  cost: 1, kind: "coins",  amount: 5,  icon: "🌶️", text: "Gain 5 coins, deal 4.", damage: 4 },
  { name: "Scoville Audit",   suit: "Pepper",  cost: 2, kind: "damage", amount: 13, icon: "📋", text: "Deal 13 damage." },
  { name: "Back-Alley Discount", suit: "Pepper", cost: 1, kind: "energy", amount: 1, icon: "🏷️", text: "Gain 1 Energy, draw 1.", draw: 1 },
  { name: "Salt Covenant",    suit: "Salt",    cost: 1, kind: "block",  amount: 6,  icon: "🧂", text: "Gain 6 Block, draw 1.", draw: 1 },
  { name: "Preserved Dawn",   suit: "Salt",    cost: 1, kind: "draw",   amount: 2,  icon: "🌅", text: "Draw 2 cards." },
  { name: "Brine Mirror",     suit: "Salt",    cost: 2, kind: "reflect",amount: 8,  icon: "🪞", text: "Gain 8 Block; reflect next hit for 8." },
  { name: "Cellar Key",       suit: "Salt",    cost: 0, kind: "energy", amount: 1,  icon: "🗝️", text: "Gain 1 Energy." },
  { name: "White Ledger",     suit: "Salt",    cost: 2, kind: "heal",   amount: 6,  icon: "📖", text: "Heal 6, draw 1.", draw: 1 },
  { name: "Tide of Grains",   suit: "Salt",    cost: 2, kind: "damage", amount: 9,  icon: "🌊", text: "Deal 9. Gain 4 Block.", block: 4 },
];

const RIVALS = [
  { name: "Mira of the Mint Scales", stall: "STALL 1 · CARDAMOM ROW", hp: 34, portrait: "♟",
    trait: "Honest scales, dishonest smile.", moves: [8, 6, 10], blockEvery: 3 },
  { name: "Old Fen, Pepper Smuggler", stall: "STALL 2 · THE SMOKE ARCADE", hp: 44, portrait: "♞",
    trait: "Every price is a dare.", moves: [10, 7, 13], blockEvery: 4 },
  { name: "The Salt Widow", stall: "STALL 3 · BRINE COURT", hp: 54, portrait: "♜",
    trait: "Preserves grudges at full strength.", moves: [11, 9, 15], blockEvery: 3 },
  { name: "Captain Coriander", stall: "STALL 4 · HARBOR OF SCALES", hp: 64, portrait: "♝",
    trait: "Weighs anchors and arguments alike.", moves: [13, 10, 17], blockEvery: 4 },
  { name: "The Saffron Regent", stall: "STALL 5 · THE GILDED AWNING", hp: 82, portrait: "♚",
    trait: "Owns the market. Rents you the air.", moves: [15, 12, 20], blockEvery: 3 },
];
