"use strict";
const MIN_ITEMS = 3;
const MAX_ITEMS = 6;
const PLAN_COUNT = 3;
const shopsById = new Map(CATALOG.map(store => [store.shop, store]));
const MEALS = CATALOG.flatMap(store => store.meals.map(recipe => {
  // Keep the original three and the old key order so existing reports still match.
  const legacySlots = [...recipe.items, ...recipe.additions];
  const base = legacySlots.slice(0, MIN_ITEMS);
  const extras = [...new Set([...legacySlots.slice(MIN_ITEMS), ...store.extraPool])].filter(key => !base.includes(key));
  return {...recipe, legacy: recipe.id, id: store.shop + "." + recipe.id, shop: store.shop, legacySlots, base, extras};
}));
const byId = new Map(MEALS.map(meal => [meal.id, meal]));
const reportSets = new Map();
function reportId(meal, chosen) {
  const suffix = [...meal.base.slice(meal.items.length), ...meal.extras.filter(key => chosen.includes(key))];
  return suffix.length ? meal.id + "~" + suffix.join("+") : meal.id;
}
function makeSet(meal, keys, id) {
  const products = shopsById.get(meal.shop).products;
  return {...meal, reportId:id, size:keys.length, keys, products:keys.map(key => products[key])};
}
for (const meal of MEALS) {
  if (meal.items.length < MIN_ITEMS) reportSets.set(meal.id, makeSet(meal, meal.items, meal.id));
  function register(chosen, start) {
    const id = reportId(meal, chosen);
    reportSets.set(id, makeSet(meal, [...meal.base, ...chosen], id));
    if (meal.base.length + chosen.length === MAX_ITEMS) return;
    for (let i=start; i<meal.extras.length; i++) register([...chosen, meal.extras[i]], i+1);
  }
  register([], 0);
}
// Shuffle only the remaining products. With enough choices, change both the next
// item and the group that would fill the remaining spaces.
function shuffleRemaining(meal, draft) {
  const before = draft.queue;
  const deck = meal.extras.filter(key => !draft.chosen.includes(key));
  for (let i=deck.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]] = [deck[j],deck[i]];
  }
  if (deck.length>1 && deck[0]===before[0]) {
    const other = 1+Math.floor(Math.random()*(deck.length-1));
    [deck[0],deck[other]] = [deck[other],deck[0]];
  }
  const slots = MAX_ITEMS - MIN_ITEMS - draft.chosen.length;
  if (slots>1 && deck.length>slots && before.length>=slots) {
    const previous = new Set(before.slice(0,slots));
    if (deck.slice(0,slots).every(key => previous.has(key))) {
      const other = slots+Math.floor(Math.random()*(deck.length-slots));
      [deck[slots-1],deck[other]] = [deck[other],deck[slots-1]];
    }
  }
  draft.queue = deck;
}
function pool(shop, includeHeat) {
  return MEALS.filter(m => (shop === "any" || m.shop === shop) && (includeHeat || m.prep === "cold"));
}
function hash(text) {
  let result = 2166136261;
  for (const c of text) result = Math.imul(result ^ c.charCodeAt(0), 16777619);
  return result >>> 0;
}
function suggest(s, keepId) {
  const choices = pool(s.shop, s.includeHeat);
  const favs = new Set(s.favorites.map(id => reportSets.get(id)?.id));
  const groups = new Set([...favs].map(id => byId.get(id)?.group));
  const seed = [s.day, s.profile.age, s.profile.sex, s.shop].join("|");
  function score(m) {
    let weight = hash(seed + "|" + m.id) / 4294967296;
    if (favs.has(m.id)) weight += 0.43;
    else if (groups.has(m.group)) weight += 0.22;
    if (s.history.slice(-2).includes(m.id)) weight -= 1;
    return weight;
  }
  const ranked = choices.slice().sort((a, b) => score(b) - score(a));
  const picked = [];
  const keep = choices.find(m => m.id === keepId);
  if (keep) picked.push(keep);
  for (const unseen of [true, false]) {
    const candidates = ranked.filter(m => !unseen || !s.seen.includes(m.id));
    // When any store is allowed, show different stores where the remaining pool permits it.
    for (const diversify of [true, false]) {
      for (const m of candidates) {
        if (picked.length >= PLAN_COUNT) break;
        if (picked.includes(m) || (diversify && picked.some(other => other.shop === m.shop))) continue;
        picked.push(m);
      }
    }
  }
  s.plans = picked.map(m => m.id);
  s.choice = s.plans[0];
  if (choices.every(m => s.seen.includes(m.id) || s.plans.includes(m.id))) s.seen = [];
  s.seen = [...new Set([...s.seen, ...s.plans])];
}
