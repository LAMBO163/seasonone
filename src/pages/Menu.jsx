import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Search, SearchX, ShoppingBag, X } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import MenuCard from '../components/MenuCard.jsx'
import MenuQuickView from '../components/MenuQuickView.jsx'
import OrderTray from '../components/OrderTray.jsx'
import { menuAddons, menuData, menuSauces } from '../data/menu.js'
import { findNavItem } from '../data/navigation.js'
import useFavorites from '../hooks/useFavorites.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { formatPrice } from '../lib/contact.js'
import { lineUnitPrice } from '../lib/menu.js'

const BROWSE_KEY = 'seasonone.menu.browse.v2'
const TRAY_KEY = 'seasonone.tray.v1'

const DIET_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'nonveg', label: 'Non-Veg' },
]

const DIET_IDS = new Set(DIET_OPTIONS.map((option) => option.id))

function readBrowse() {
  try {
    const raw = window.sessionStorage.getItem(BROWSE_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return {
      category: typeof parsed?.category === 'string' ? parsed.category : '',
      query: typeof parsed?.query === 'string' ? parsed.query : '',
      diet: DIET_IDS.has(parsed?.diet) ? parsed.diet : 'all',
      scrollTop: typeof parsed?.scrollTop === 'number' ? parsed.scrollTop : 0,
    }
  } catch {
    return { category: '', query: '', diet: 'all', scrollTop: 0 }
  }
}

function writeBrowse(patch) {
  try {
    const current = readBrowse()
    window.sessionStorage.setItem(BROWSE_KEY, JSON.stringify({ ...current, ...patch }))
  } catch {
    // Browsing context is a convenience; the menu still works without storage.
  }
}

function normaliseAddons(addons) {
  if (!Array.isArray(addons)) return []
  return addons
    .filter(
      (addon) =>
        addon &&
        typeof addon.id === 'string' &&
        typeof addon.name === 'string' &&
        Number.isFinite(Number(addon.price)),
    )
    .map((addon) => ({
      id: addon.id,
      name: addon.name,
      price: Math.max(0, Number(addon.price)),
    }))
}

function normaliseSize(size) {
  if (!size || typeof size.id !== 'string' || typeof size.name !== 'string') {
    return { id: 'regular', name: 'Regular Size', label: 'Regular', price: 0 }
  }
  return {
    id: size.id,
    name: size.name,
    label: typeof size.label === 'string' ? size.label : size.name,
    price: Math.max(0, Number(size.price) || 0),
  }
}

function readTray() {
  try {
    const raw = window.sessionStorage.getItem(TRAY_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (line) =>
          line &&
          typeof line.id === 'string' &&
          typeof line.name === 'string' &&
          Number.isFinite(Number(line.price)) &&
          Number.isFinite(Number(line.qty)) &&
          Number(line.qty) >= 1,
      )
      .map((line) => ({
        key: typeof line.key === 'string' ? line.key : `${line.id}::plain`,
        id: line.id,
        name: line.name,
        price: Math.max(0, Number(line.price)),
        veg: Boolean(line.veg),
        image: typeof line.image === 'string' ? line.image : null,
        imageAlt: typeof line.imageAlt === 'string' ? line.imageAlt : '',
        size: normaliseSize(line.size),
        addons: normaliseAddons(line.addons),
        sauces: normaliseAddons(line.sauces),
        qty: Math.min(99, Math.max(1, Math.floor(Number(line.qty)))),
      }))
  } catch {
    return []
  }
}

function writeTray(lines) {
  try {
    window.sessionStorage.setItem(TRAY_KEY, JSON.stringify(lines))
  } catch {
    // The tray still works for this page visit if storage is blocked.
  }
}

export default function Menu() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { isFavourite, toggle } = useFavorites()
  const innerRef = useRef(null)
  const layoutRef = useRef(null)
  const trayBtnRef = useRef(null)

  const categories = menuData.categories
  const allItems = useMemo(
    () => (menuData.items || []).filter((item) => item.available !== false),
    [],
  )
  const categoryLabels = useMemo(
    () => new Map(categories.map((entry) => [entry.id, entry.label])),
    [categories],
  )
  const categoryCounts = useMemo(() => {
    const counts = new Map()
    allItems.forEach((item) => {
      counts.set(item.category, (counts.get(item.category) || 0) + 1)
    })
    return counts
  }, [allItems])

  const [category, setCategory] = useState(() => {
    const valid = (id) => categories.some((entry) => entry.id === id)
    const passed = location.state?.category
    if (typeof passed === 'string' && valid(passed)) return passed
    const saved = readBrowse().category
    return valid(saved) ? saved : categories[0]?.id || ''
  })
  const [query, setQuery] = useState(() => readBrowse().query)
  const [diet, setDiet] = useState(() => readBrowse().diet)
  const [tray, setTray] = useState(readTray)
  const [quickItem, setQuickItem] = useState(null)
  const [trayOpen, setTrayOpen] = useState(false)

  const hasMenu = allItems.length > 0

  // Keep the selected category valid if the menu data changes.
  useEffect(() => {
    if (hasMenu && category !== '' && !categories.some((entry) => entry.id === category)) {
      setCategory(categories[0].id)
    }
  }, [categories, category, hasMenu])

  // Persist browsing context and the tray for this browser tab.
  useEffect(() => {
    writeBrowse({ category, query, diet })
  }, [category, query, diet])

  useEffect(() => {
    writeTray(tray)
  }, [tray])

  // Restore the last scroll position when returning to the menu.
  useEffect(() => {
    if (!hasMenu) return undefined
    const scroller = innerRef.current?.closest('.page')
    if (!scroller) return undefined
    const saved = readBrowse()
    if (saved.scrollTop > 0) scroller.scrollTop = saved.scrollTop
    let frame = null
    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = null
        writeBrowse({ scrollTop: scroller.scrollTop })
      })
    }
    scroller.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', handleScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [hasMenu])

  const originPath = location.state?.from
  const originItem =
    typeof originPath === 'string' && originPath !== location.pathname
      ? findNavItem(originPath)
      : null

  const searchTerm = query.trim()
  const activeCategory = categories.find((entry) => entry.id === category) || categories[0]
  const dietLabel = diet === 'veg' ? 'Veg only' : diet === 'nonveg' ? 'Non-veg only' : ''

  const visibleItems = useMemo(() => {
    const needle = searchTerm.toLowerCase()
    let list
    if (needle) {
      list = allItems.filter((item) => {
        const label = categoryLabels.get(item.category) || ''
        const addonNames = (item.addons || [])
          .map((id) => menuAddons[id]?.name || '')
          .join(' ')
        return [
          item.name,
          item.description || '',
          (item.ingredients || []).join(' '),
          label,
          addonNames,
        ]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      })
    } else {
      list = allItems.filter((item) => item.category === category)
    }
    if (diet === 'veg') list = list.filter((item) => item.veg)
    else if (diet === 'nonveg') list = list.filter((item) => !item.veg)
    return list
  }, [allItems, category, categoryLabels, diet, searchTerm])

  const trayCount = useMemo(
    () => tray.reduce((sum, line) => sum + line.qty, 0),
    [tray],
  )
  const traySubtotal = useMemo(
    () => tray.reduce((sum, line) => sum + lineUnitPrice(line) * line.qty, 0),
    [tray],
  )

  function selectCategory(id) {
    setCategory(id)
    if (query) setQuery('')
    if (typeof window === 'undefined') return
    const scroller = innerRef.current?.closest('.page')
    const target = layoutRef.current
    if (!scroller || !target) return
    const scrollerRect = scroller.getBoundingClientRect()
    const rect = target.getBoundingClientRect()
    const offset = window.innerWidth < 960 ? 60 : 12
    const top = Math.max(0, rect.top - scrollerRect.top + scroller.scrollTop - offset)
    if (scroller.scrollTop > top + 2) {
      try {
        scroller.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
      } catch {
        scroller.scrollTop = top
      }
    }
  }

  // Tray feedback: lift the tray button and fly a crimson dot from the
  // clicked button to the tray. Skipped when reduced motion is requested.
  const animateAdd = useCallback((originEl) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    if (trayBtnRef.current?.animate) {
      trayBtnRef.current.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.07)' },
          { transform: 'scale(1)' },
        ],
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      )
    }

    if (!originEl || typeof originEl.getBoundingClientRect !== 'function') return
    const from = originEl.getBoundingClientRect()
    const target = trayBtnRef.current?.getBoundingClientRect()
    const to = target || {
      left: window.innerWidth - 96,
      top: window.innerHeight - 86,
      width: 64,
      height: 48,
    }
    const size = 18
    const startX = from.left + from.width / 2
    const startY = from.top + from.height / 2
    const endX = to.left + to.width / 2
    const endY = to.top + to.height / 2
    const dot = document.createElement('span')
    dot.className = 'mm-fly'
    dot.setAttribute('aria-hidden', 'true')
    dot.style.left = `${startX - size / 2}px`
    dot.style.top = `${startY - size / 2}px`
    document.body.appendChild(dot)
    if (typeof dot.animate !== 'function') {
      dot.remove()
      return
    }
    const dx = endX - startX
    const dy = endY - startY
    const animation = dot.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
        {
          transform: `translate3d(${dx * 0.55}px, ${dy * 0.35 - 48}px, 0) scale(1.15)`,
          opacity: 1,
          offset: 0.55,
        },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.5)`, opacity: 0.35 },
      ],
      { duration: 560, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
    const remove = () => dot.remove()
    animation.onfinish = remove
    animation.oncancel = remove
    window.setTimeout(remove, 900)
  }, [])

  const addToTray = useCallback(
    (item, selection = {}) => {
      const chosenSize = normaliseSize(selection.size)
      const chosen = Array.isArray(selection.addons) ? selection.addons : []
      const chosenSauces = Array.isArray(selection.sauces) ? selection.sauces : []
      const qty = Math.max(1, Math.min(20, Math.floor(Number(selection.qty) || 1)))
      const addonIds = chosen.map((addon) => addon.id).sort()
      const sauceIds = chosenSauces.map((sauce) => sauce.id).sort()
      const keyParts = [
        `size:${chosenSize.id}`,
        ...addonIds,
        ...sauceIds.map((id) => `sauce:${id}`),
      ]
      const key = `${item.id}::${keyParts.join('+')}`
      setTray((previous) => {
        const existing = previous.find((line) => line.key === key)
        if (existing) {
          return previous.map((line) =>
            line.key === key ? { ...line, qty: Math.min(99, line.qty + qty) } : line,
          )
        }
        return [
          ...previous,
          {
            key,
            id: item.id,
            name: item.name,
            price: Number(item.price),
            veg: Boolean(item.veg),
            image: item.image || null,
            imageAlt: item.imageAlt || '',
            size: chosenSize,
            addons: chosen.map(({ id, name, price }) => ({
              id,
              name,
              price: Number(price),
            })),
            sauces: chosenSauces.map(({ id, name, price }) => ({
              id,
              name,
              price: Number(price),
            })),
            qty,
          },
        ]
      })
      animateAdd(selection.originEl)
    },
    [animateAdd],
  )

  const changeQty = useCallback((key, delta) => {
    setTray((previous) =>
      previous.map((line) =>
        line.key === key
          ? { ...line, qty: Math.min(99, Math.max(1, line.qty + delta)) }
          : line,
      ),
    )
  }, [])

  const removeLine = useCallback((key) => {
    setTray((previous) => previous.filter((line) => line.key !== key))
  }, [])

  const closeQuick = useCallback(() => setQuickItem(null), [])
  const closeTray = useCallback(() => setTrayOpen(false), [])

  const gridKey = searchTerm ? `search-${diet}` : `${category}-${diet}`

  return (
    <PageTransition className="menu-page">
      <div className="page__inner mm" ref={innerRef}>
        <header className="mm-head">
          <div className="mm-head__titles">
            <div className="mm-head__meta" data-reveal>
              <span className="eyebrow">04 · Menu &amp; Ordering</span>
              {originItem ? (
                <Link to={originPath} state={{ from: '/menu' }} className="back-link">
                  <ArrowLeft size={13} aria-hidden="true" />
                  Back to {originItem.label}
                </Link>
              ) : null}
            </div>
            <h1 className="display display--xl mm-head__title" data-reveal data-delay="100">
              Fuel the <span className="text-red">binge.</span>
            </h1>
            <p className="mm-head__sub" data-reveal data-delay="200">
              Order straight to your table, bean-bag, or screening room at SeasonOne, Charni Road.
            </p>
          </div>

          <div className="mm-head__tools" data-reveal data-delay="250">
            <div className="mm-search" role="search">
              <Search className="mm-search__icon" size={18} aria-hidden="true" />
              <input
                id="menu-search"
                className="mm-search__input"
                type="search"
                placeholder="Search dishes or ingredients…"
                aria-label="Search dishes or ingredients"
                autoComplete="off"
                spellCheck="false"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query ? (
                <button
                  type="button"
                  className="mm-search__clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="mm-diet" role="group" aria-label="Filter by food type">
              {DIET_OPTIONS.map((option) => {
                const active = diet === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`mm-diet__pill${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setDiet(option.id)}
                  >
                    {option.id === 'veg' ? (
                      <span className="mm-dot is-veg" aria-hidden="true" />
                    ) : null}
                    {option.id === 'nonveg' ? (
                      <span className="mm-dot is-nonveg" aria-hidden="true" />
                    ) : null}
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        </header>

        {!hasMenu ? (
          <div className="mm-empty" data-reveal data-delay="100">
            <span className="mm-empty__icon">
              <ShoppingBag size={24} aria-hidden="true" />
            </span>
            <h2 className="display display--md">
              The menu is being <span className="text-red">updated.</span>
            </h2>
            <p>Check back soon for the SeasonOne menu at Charni Road.</p>
          </div>
        ) : (
          <>
            <nav className="mm-cats-mobile" aria-label="Menu categories" data-reveal data-delay="150">
              {categories.map((entry) => {
                const active = !searchTerm && category === entry.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    className={`mm-cat-pill${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => selectCategory(entry.id)}
                  >
                    {entry.label}
                    {entry.note ? (
                      <span className="mm-cat-pill__note">{entry.note}</span>
                    ) : null}
                  </button>
                )
              })}
            </nav>

            <div className="mm-layout" ref={layoutRef}>
              <aside className="mm-side" aria-label="Menu categories">
                <p className="mm-side__title">Browse menu</p>
                {categories.map((entry) => {
                  const active = !searchTerm && category === entry.id
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`mm-side__item${active ? ' is-active' : ''}`}
                      aria-current={active ? 'true' : undefined}
                      onClick={() => selectCategory(entry.id)}
                    >
                      <span className="mm-side__label">
                        {entry.label}
                        {entry.note ? <em>{entry.note}</em> : null}
                      </span>
                      <span className="mm-side__count">
                        {categoryCounts.get(entry.id) || 0}
                      </span>
                    </button>
                  )
                })}
              </aside>

              <div className="mm-content">
                <div className="mm-content__head">
                  <div>
                    <span className="eyebrow">
                      {searchTerm ? 'Search results' : activeCategory?.note || 'SeasonOne menu'}
                    </span>
                    <h2 className="display display--lg mm-content__title">
                      {searchTerm ? (
                        <>
                          Results for <span className="text-red">“{query.trim()}”</span>
                        </>
                      ) : (
                        activeCategory?.label
                      )}
                    </h2>
                  </div>
                  <p className="mm-summary" role="status" aria-live="polite">
                    {visibleItems.length} {visibleItems.length === 1 ? 'dish' : 'dishes'}
                    {dietLabel ? ` · ${dietLabel}` : ''}
                  </p>
                </div>

                <div className="mm-grid-anim" key={gridKey}>
                  {visibleItems.length > 0 ? (
                    <div className="mm-grid">
                      {visibleItems.map((item, index) => (
                        <div
                          key={item.id}
                          className="card-reveal"
                          data-reveal={searchTerm ? undefined : ''}
                          data-delay={searchTerm ? undefined : (index % 4) * 100}
                        >
                          <MenuCard
                            item={item}
                            currency={menuData.currency}
                            isFavourite={isFavourite(item.id)}
                            onToggleFavourite={toggle}
                            onAdd={addToTray}
                            onOpen={setQuickItem}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mm-empty" data-reveal={searchTerm ? undefined : ''}>
                      <span className="mm-empty__icon">
                        <SearchX size={24} aria-hidden="true" />
                      </span>
                      <h3 className="display display--md">
                        {searchTerm ? (
                          <>No dishes match “{query.trim()}”.</>
                        ) : diet !== 'all' ? (
                          <>No {diet === 'veg' ? 'veg' : 'non-veg'} dishes in {activeCategory?.label}.</>
                        ) : (
                          <>Nothing here right now.</>
                        )}
                      </h3>
                      <p>
                        {searchTerm
                          ? 'Try another dish name or ingredient, or clear the search.'
                          : diet !== 'all'
                            ? 'Show every dish in this category or pick another category.'
                            : 'Check back soon for new dishes.'}
                      </p>
                      <div className="mm-empty__actions">
                        {searchTerm ? (
                          <button
                            type="button"
                            className="btn btn--surface"
                            onClick={() => setQuery('')}
                          >
                            Clear search
                          </button>
                        ) : null}
                        {!searchTerm && diet !== 'all' ? (
                          <button
                            type="button"
                            className="btn btn--surface"
                            onClick={() => setDiet('all')}
                          >
                            Show all dishes
                          </button>
                        ) : null}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {trayCount > 0 ? (
        <button
          ref={trayBtnRef}
          type="button"
          className="mm-tray-btn"
          onClick={() => setTrayOpen(true)}
          aria-label={`Open tray, ${trayCount} ${trayCount === 1 ? 'item' : 'items'}, subtotal ${formatPrice(traySubtotal, menuData.currency)}`}
        >
          <span className="mm-tray-btn__icon">
            <ShoppingBag size={19} aria-hidden="true" />
            <span className="mm-tray-btn__badge">{trayCount}</span>
          </span>
          <span className="mm-tray-btn__copy">
            <span className="mm-tray-btn__label">View tray</span>
            <span className="mm-tray-btn__total">
              {formatPrice(traySubtotal, menuData.currency)}
            </span>
          </span>
          <ArrowUpRight className="mm-tray-btn__arrow" size={18} aria-hidden="true" />
        </button>
      ) : null}

      {quickItem ? (
        <MenuQuickView
          item={quickItem}
          categoryLabel={categoryLabels.get(quickItem.category) || 'Menu'}
          catalogue={menuAddons}
          sauces={menuSauces}
          currency={menuData.currency}
          onAdd={addToTray}
          onClose={closeQuick}
        />
      ) : null}

      {trayOpen ? (
        <OrderTray
          lines={tray}
          subtotal={traySubtotal}
          count={trayCount}
          currency={menuData.currency}
          onQty={changeQty}
          onRemove={removeLine}
          onClose={closeTray}
        />
      ) : null}
    </PageTransition>
  )
}
