"use strict";
const MIN_ITEMS = 3;
const MAX_ITEMS = 6;
const PLAN_COUNT = 3;
const shopsById = new Map(CATALOG.map(store => [store.shop, store]));
const MEALS = CATALOG.flatMap(store => store.meals.map(recipe => ({
  ...recipe, legacy: recipe.id, id: store.shop + "." + recipe.id, shop: store.shop,
  slots: [...recipe.items, ...recipe.additions]
})));
const byId = new Map(MEALS.map(meal => [meal.id, meal]));
const reportSets = new Map();
function reportId(meal, size) {
  const extras = meal.slots.slice(meal.items.length, size);
  return extras.length ? meal.id + "~" + extras.join("+") : meal.id;
}
for (const meal of MEALS) {
  const catalog = shopsById.get(meal.shop).products;
  for (let size = meal.items.length; size <= MAX_ITEMS; size++) {
    const keys = meal.slots.slice(0, size);
    const id = reportId(meal, size);
    reportSets.set(id, {...meal, reportId: id, size, keys, products: keys.map(key => catalog[key])});
  }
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
