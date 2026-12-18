// Saffron Circuit — game engine. No dependencies; open index.html to play.
"use strict";
const $ = (id) => document.getElementById(id);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clone = (c) => ({ ...c });

const state = {
  rivalIndex: 0, playerHp: 42, playerMax: 42, playerBlock: 0, reflect: 0,
  rivalHp: 0, rivalMax: 0, rivalBlock: 0, burn: 0, energy: 3, coins: 18,
  wager: 0, deck: [], hand: [], discard: [], playedSuits: [], turn: 1, over: false,
};

function starterDeck() {
  const names = ["Ember Pinch","Ember Pinch","Golden Thread","Cool Ledger","Cool Ledger",
    "Mint Scales","Pepper Thrust","Smuggler's Wink","Salt Covenant","Preserved Dawn",
    "Sunset Mortar","Green Abacus","Chili Arbitrage","Cellar Key","Ninth Awning",
    "Harvest Bell","Verdant Contract","Black Market Bell","Brine Mirror","Tea of Second Thoughts"];
  return shuffle(names.map((n) => clone(CARDS.find((c) => c.name === n))));
}

function log(msg) {
  const li = document.createElement("li"); li.textContent = msg;
  const box = $("log"); box.prepend(li);
  while (box.children.length > 5) box.lastChild.remove();
}

function draw(n) {
  for (let i = 0; i < n; i++) {
    if (!state.deck.length) { state.deck = shuffle(state.discard); state.discard = []; }
    if (state.deck.length && state.hand.length < 8) state.hand.push(state.deck.pop());
  }
}

function rivalMove() { const r = RIVALS[state.rivalIndex]; return r.moves[(state.turn - 1) % r.moves.length]; }

function startRival(index, keepDeck) {
  state.rivalIndex = index;
  const r = RIVALS[index];
  state.rivalHp = state.rivalMax = r.hp;
  state.rivalBlock = 0; state.burn = 0; state.playerBlock = 0; state.reflect = 0;
  state.energy = 3; state.turn = 1; state.playedSuits = []; state.over = false; state.wager = 0;
  if (!keepDeck) { state.deck = starterDeck(); state.discard = []; }
  else { state.deck = shuffle([...state.deck, ...state.hand, ...state.discard]); state.discard = []; }
  state.hand = []; draw(5);
  log(`${r.name} opens the stall. Intent is readable — plan around it.`);
  render();
}

function damageRival(amount, pierce) {
  let left = amount;
  if (!pierce && state.rivalBlock > 0) { const absorbed = Math.min(state.rivalBlock, left); state.rivalBlock -= absorbed; left -= absorbed; }
  state.rivalHp = Math.max(0, state.rivalHp - left);
  return left;
}

function flushBonus(suit) {
  if (suit === "Saffron") { state.burn += 4; log("Saffron Flush! +4 Burn."); }
  if (suit === "Mint") { state.playerHp = Math.min(state.playerMax, state.playerHp + 7); state.playerBlock += 6; log("Mint Flush! Heal 7, +6 Block."); }
  if (suit === "Pepper") { damageRival(12, true); log("Pepper Flush! Pierce 12."); }
  if (suit === "Salt") { draw(2); state.energy += 1; log("Salt Flush! Draw 2, +1 Energy."); }
}

function playCard(i) {
  if (state.over) return;
  const card = state.hand[i];
  if (!card || card.cost > state.energy) { log("Not enough energy for that card."); return; }
  state.energy -= card.cost;
  state.hand.splice(i, 1); state.discard.push(card);
  const a = card.amount;
  if (card.kind === "damage") log(`${card.name}: ${damageRival(a + (card.bonusBurn && state.burn >= 4 ? card.bonusBurn : 0))} damage.`);
  else if (card.kind === "pierce") log(`${card.name}: pierces for ${damageRival(a, true)}.`);
  else if (card.kind === "burn") { state.burn += a; log(`${card.name}: Burn is now ${state.burn}.`); }
  else if (card.kind === "block") { state.playerBlock += a; if (card.kind === "block" && card.name === "Brine Mirror") state.reflect = 8; log(`${card.name}: +${a} Block.`); }
  else if (card.kind === "reflect") { state.playerBlock += a; state.reflect = a; log(`${card.name}: +${a} Block, reflect armed.`); }
  else if (card.kind === "heal") { state.playerHp = Math.min(state.playerMax, state.playerHp + a); log(`${card.name}: heal ${a}.`); }
  else if (card.kind === "draw") { draw(a); log(`${card.name}: draw ${a}.`); }
  else if (card.kind === "energy") { state.energy += a; log(`${card.name}: +${a} Energy.`); }
  else if (card.kind === "coins") { state.coins += a; if (card.damage) damageRival(card.damage); log(`${card.name}: +${a} coins.`); }
  if (card.draw) draw(card.draw);
  if (card.block) state.playerBlock += card.block;
  state.playedSuits.push(card.suit);
  const sameSuit = state.playedSuits.filter((s) => s === card.suit).length;
  // Every third card of a suit in one turn re-triggers its Flush Bonus,
  // so a long same-suit chain keeps paying instead of stopping at three.
  if (sameSuit % 3 === 0) flushBonus(card.suit);
  if (state.rivalHp <= 0) return winStall();
  render();
}

function endTurn() {
  if (state.over) return;
  const r = RIVALS[state.rivalIndex];
  if (state.burn > 0) { const tick = damageRival(state.burn, true); log(`Burn ticks for ${tick}.`); state.burn = Math.max(0, state.burn - 1); }
  if (state.rivalHp <= 0) return winStall();
  if (state.turn % r.blockEvery === 0) { state.rivalBlock += 9; log(`${r.name} braces behind the counter (+9 Block).`); }
  let hit = rivalMove();
  const absorbed = Math.min(state.playerBlock, hit); state.playerBlock -= absorbed; hit -= absorbed;
  state.playerHp = Math.max(0, state.playerHp - hit);
  log(`${r.name} strikes for ${rivalMove()} (${absorbed} blocked, ${hit} through).`);
  if (state.reflect > 0 && hit > 0) { damageRival(state.reflect, true); log(`Brine Mirror reflects ${state.reflect}.`); state.reflect = 0; }
  if (state.rivalHp <= 0) return winStall();
  if (state.playerHp <= 0) return lose();
  state.turn += 1; state.energy = 3; state.playedSuits = [];
  draw(5 - Math.min(state.hand.length, 2));
  render();
}

function winStall() {
  state.over = true;
  const payout = 10 + state.rivalIndex * 4 + (state.wager ? state.wager * 2 : 0);
  state.coins += payout;
  log(`Stall cleared! +${payout} coins${state.wager ? " (Gambit paid double)" : ""}.`);
  render();
  if (state.rivalIndex === RIVALS.length - 1) return showModal("MARKET CONQUERED", "You own the Saffron Circuit",
    `All five stalls cleared with ${state.coins} coins in the purse. The Regent tips a gilded hat.`, null);
  const picks = shuffle([...CARDS]).slice(0, 3).map(clone);
  showModal("STALL CLEARED", "Draft one card into your deck",
    `Payout ${payout} coins. The next stall is already shouting your name.`, picks);
}

function lose() {
  state.over = true; render();
  showModal("STALL LOST", "The market keeps your deposit",
    `You fell at ${RIVALS[state.rivalIndex].name} with ${state.coins} coins unspent. Read the intent, bank Block early, chase Flushes.`, null);
}

function showModal(eyebrow, title, text, picks) {
  $("modalEyebrow").textContent = eyebrow; $("modalTitle").textContent = title; $("modalText").textContent = text;
  const draft = $("draft"); draft.innerHTML = "";
  $("modalBtn").classList.toggle("hidden", !!picks);
  if (picks) picks.forEach((card) => {
    const el = cardEl(card, true);
    el.addEventListener("click", () => {
      state.deck.push(card); $("modal").classList.add("hidden");
      state.playerHp = Math.min(state.playerMax, state.playerHp + 8);
      startRival(state.rivalIndex + 1, true);
    });
    draft.appendChild(el);
  });
  $("modal").classList.remove("hidden");
}

function cardEl(card, draftMode) {
  const suit = SUITS[card.suit];
  const el = document.createElement("button");
  el.type = "button"; el.className = "card" + (!draftMode && card.cost > state.energy ? " unaffordable" : "");
  el.style.setProperty("--suit", suit.color);
  el.innerHTML = `<span class="cost">${card.cost}</span><span class="glyph">${suit.glyph}</span>
    <span class="icon">${card.icon}</span><strong>${card.name}</strong>
    <small class="suitname">${card.suit.toUpperCase()} · ${suit.bonus}</small><p>${card.text}</p>`;
  return el;
}

function render() {
  const r = RIVALS[state.rivalIndex];
  $("campaign").innerHTML = RIVALS.map((x, i) =>
    `<span class="${i < state.rivalIndex ? "done" : i === state.rivalIndex ? "now" : ""}">${i + 1}. ${x.name.split(",")[0]}</span>`).join("<b>→</b>");
  $("rivalPortrait").textContent = r.portrait;
  $("rivalStall").textContent = r.stall; $("rivalName").textContent = r.name; $("rivalTrait").textContent = r.trait;
  $("rivalHp").textContent = `${state.rivalHp} / ${state.rivalMax}`;
  $("rivalHpBar").style.width = `${(state.rivalHp / state.rivalMax) * 100}%`;
  $("playerHp").textContent = `${state.playerHp} / ${state.playerMax}`;
  $("playerHpBar").style.width = `${(state.playerHp / state.playerMax) * 100}%`;
  $("intent").textContent = `⚔ Intent: strikes for ${rivalMove()}${state.turn % r.blockEvery === 0 ? " + braces" : ""}`;
  $("rivalBlock").textContent = `🛡 Block ${state.rivalBlock}`;
  $("rivalStatus").textContent = state.burn ? `🔥 Burn ${state.burn}` : "No status";
  $("energy").textContent = `${"●".repeat(Math.max(0, state.energy))}${"○".repeat(Math.max(0, 3 - state.energy))} Energy ${state.energy}`;
  $("playerBlock").textContent = `🛡 Block ${state.playerBlock}${state.reflect ? ` · reflect ${state.reflect}` : ""}`;
  $("deckCount").textContent = `Deck ${state.deck.length}`;
  $("discardCount").textContent = `Discard ${state.discard.length}`;
  $("coins").textContent = state.coins;
  $("gambit").textContent = state.wager ? `${state.wager} → ${state.wager * 2}` : "×2";
  const counts = {};
  state.playedSuits.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  $("comboText").innerHTML = best
    ? `<b>${best[0]}</b> Flush progress: ${Math.min(best[1], 3)}/3 — ${SUITS[best[0]].bonus}.`
    : "Play 3 cards of one suit in a turn for a <b>Flush Bonus</b>.";
  $("comboPips").innerHTML = [0, 1, 2].map((i) =>
    `<i class="${best && i < best[1] ? "on" : ""}" style="${best && i < best[1] ? `background:${SUITS[best[0]].color}` : ""}"></i>`).join("");
  $("rivalHand").innerHTML = "<i></i>".repeat(5);
  const hand = $("hand"); hand.innerHTML = "";
  state.hand.forEach((card, i) => { const el = cardEl(card, false); el.addEventListener("click", () => playCard(i)); hand.appendChild(el); });
}

$("endTurn").addEventListener("click", endTurn);
$("startBtn").addEventListener("click", () => $("titleScreen").classList.add("hidden"));
document.addEventListener("keydown", (event) => {
  if (!$("titleScreen").classList.contains("hidden")) {
    if (event.key === "Enter" || event.key === " ") $("titleScreen").classList.add("hidden");
    return;
  }
  if (event.key >= "1" && event.key <= "8") playCard(Number(event.key) - 1);
  else if (event.key === "Enter") endTurn();
});
$("wagerBtn").addEventListener("click", () => {
  if (state.over || state.wager || state.coins < 6) { log(state.wager ? "Gambit already placed." : "Need 6 coins to wager."); return; }
  state.coins -= 6; state.wager = 6; log("Gambit placed: 6 coins, pays 12 on a win."); render();
});
$("modalBtn").addEventListener("click", () => {
  $("modal").classList.add("hidden");
  Object.assign(state, { playerHp: 42, coins: 18, deck: [], hand: [], discard: [] });
  startRival(0, false);
});

// Deterministic showcase state for screenshots: ?demo=1
if (new URLSearchParams(location.search).has("demo")) {
  startRival(1, false);
  state.playerHp = 31; state.rivalHp = 27; state.rivalBlock = 4; state.burn = 3;
  state.playerBlock = 6; state.coins = 24; state.wager = 6; state.energy = 2; state.turn = 3;
  state.playedSuits = ["Saffron", "Saffron"];
  const demo = ["Sunset Mortar", "Golden Thread", "Cool Ledger", "Pepper Thrust", "Preserved Dawn"];
  state.hand = demo.map((n) => clone(CARDS.find((c) => c.name === n)));
  log("Saffron Flush is one card away.");
  log("Old Fen braces next turn — pierce now.");
  render();
  const demoMode = new URLSearchParams(location.search).get("demo");
  if (demoMode === "draft") {
    const picks = ["Crocus Verdict", "Garden Escrow", "Scoville Audit"]
      .map((n) => clone(CARDS.find((c) => c.name === n)));
    showModal("STALL CLEARED", "Draft one card into your deck",
      "Payout 14 coins. The next stall is already shouting your name.", picks);
  } else if (demoMode === "win") {
    showModal("MARKET CONQUERED", "You own the Saffron Circuit",
      "All five stalls cleared with 86 coins in the purse. The Regent tips a gilded hat.", null);
  } else if (demoMode === "lose") {
    state.playerHp = 0; render();
    showModal("STALL LOST", "The market keeps your deposit",
      "You fell at Old Fen, Pepper Smuggler with 24 coins unspent. Read the intent, bank Block early, chase Flushes.", null);
  } else if (demoMode === "title") {
    $("titleScreen").classList.remove("hidden");
  }
} else {
  startRival(0, false);
  $("titleScreen").classList.remove("hidden");
}
