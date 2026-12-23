/** Helpers shared by the Menu page, dish cards and the order tray. */

/** PhotoSlot photo object for a menu item. Missing images stay labelled. */
export function getDishPhoto(item) {
  const src = typeof item.image === 'string' ? item.image : item.image?.src || null
  if (src) {
    return {
      src,
      alt: item.imageAlt || `${item.name} at SeasonOne`,
      tone: item.tone || 'red',
    }
  }
  return {
    src: null,
    tone: item.tone || 'red',
    label: `${item.name} photograph`,
    hint: 'Dish photo pending',
  }
}

/** Resolve an item's add-on ids into add-on objects from the catalogue. */
export function resolveAddons(item, catalogue = {}) {
  return (item.addons || []).map((id) => catalogue[id]).filter(Boolean)
}

/** Unit price for one tray line: dish price + portion size + add-ons + sauces & dips. */
export function lineUnitPrice(line) {
  const base = Number(line.price) || 0
  const size = Number(line.size?.price) || 0
  const addons = (line.addons || []).reduce((sum, addon) => sum + (Number(addon.price) || 0), 0)
  const sauces = (line.sauces || []).reduce((sum, sauce) => sum + (Number(sauce.price) || 0), 0)
  return base + size + addons + sauces
}
