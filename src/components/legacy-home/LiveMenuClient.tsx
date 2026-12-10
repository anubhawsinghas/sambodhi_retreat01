'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import {
  LIVE_MENU_GROUPS,
  LIVE_MENU_ITEMS,
  type LiveMenuItem,
} from '@/data/dining/live-menu';
import { useLiveContent } from '@/lib/use-live-content';
import styles from './LiveMenu.module.css';

type DietFilter = 'all' | 'veg' | 'non-veg';

function DietIcon({ diet }: { diet: LiveMenuItem['diet'] }) {
  const isNonVeg = diet === 'non-veg';
  return (
    <span
      className={[styles.dietBox, isNonVeg ? styles.dietNonVeg : styles.dietVeg].join(' ')}
      title={diet === 'both' ? 'Veg / Non-Veg options' : isNonVeg ? 'Non-Veg' : 'Pure Veg'}
      aria-label={diet === 'both' ? 'Veg or Non-Veg' : isNonVeg ? 'Non-Veg' : 'Veg'}
    >
      <span className={isNonVeg ? styles.dietNonVegTri : styles.dietVegDot} />
    </span>
  );
}

export function LiveMenuClient() {
  const liveContent = useLiveContent();
  const activeMenuItems = liveContent?.menuItems ?? LIVE_MENU_ITEMS;
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LIVE_MENU_GROUPS.map((g) => [g.id, true]))
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeMenuItems.filter((item) => {
      if (dietFilter === 'veg' && item.diet === 'non-veg') return false;
      if (dietFilter === 'non-veg' && item.diet === 'veg') return false;
      if (bestsellerOnly && !item.bestseller) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [activeMenuItems, dietFilter, bestsellerOnly, query]);

  const groupedSections = useMemo(() => {
    return LIVE_MENU_GROUPS.map((g) => ({
      ...g,
      items: filteredItems.filter((item) => item.group === g.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToCategory = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: true }));
    setMenuOpen(false);
    const el = document.getElementById(`menu-cat-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className={styles.menuSection}>
      <div className={styles.feedWrap}>
        {/* Restaurant Summary Card */}
        <div className={styles.summaryCard}>
          <div className={styles.summaryTop}>
            <h2 className={styles.summaryTitle}>Sambodhi Retreat Kitchen &amp; Café</h2>
            <span className={styles.summaryBadge}>{LIVE_MENU_ITEMS.length} Dishes</span>
          </div>
          <p className={styles.summaryMeta}>
            Sushi Special · Tandoor · Veg &amp; Non-Veg Indian Delights · Asian · Bit &amp; Bits
            Café · Beverages &amp; Desserts
          </p>
        </div>

        {/* Search Bar */}
        <div className={styles.searchBarWrap}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for dishes, sushi, tandoor, paneer, coffee..."
            aria-label="Search menu items"
            className={styles.searchInput}
          />
        </div>

        {/* Veg / Non-Veg / Bestseller Filter Pills */}
        <div className={styles.filtersRow} role="group" aria-label="Dietary and highlight filters">
          <button
            type="button"
            onClick={() => setDietFilter((prev) => (prev === 'veg' ? 'all' : 'veg'))}
            aria-pressed={dietFilter === 'veg'}
            className={[
              styles.filterPill,
              dietFilter === 'veg' ? styles.filterPillActive : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <DietIcon diet="veg" />
            <span>Pure Veg</span>
          </button>

          <button
            type="button"
            onClick={() => setDietFilter((prev) => (prev === 'non-veg' ? 'all' : 'non-veg'))}
            aria-pressed={dietFilter === 'non-veg'}
            className={[
              styles.filterPill,
              dietFilter === 'non-veg' ? styles.filterPillActive : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <DietIcon diet="non-veg" />
            <span>Non-Veg</span>
          </button>

          <button
            type="button"
            onClick={() => setBestsellerOnly((prev) => !prev)}
            aria-pressed={bestsellerOnly}
            className={[
              styles.filterPill,
              bestsellerOnly ? styles.filterPillActive : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span>★ Bestseller</span>
          </button>
        </div>

        {/* Collapsible Category Accordions */}
        {groupedSections.length === 0 ? (
          <div className={styles.emptyState}>
            No dishes matched your current search or filter. Try clearing filters to view the full
            menu.
          </div>
        ) : (
          groupedSections.map((group) => {
            const isOpen = openGroups[group.id] ?? true;
            return (
              <div
                key={group.id}
                id={`menu-cat-${group.id}`}
                className={styles.accordionBlock}
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className={styles.accordionBtn}
                >
                  <h3 className={styles.accordionTitle}>
                    {group.label} ({group.items.length})
                  </h3>
                  <span
                    className={[
                      styles.accordionChevron,
                      isOpen ? styles.accordionChevronOpen : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-hidden="true"
                  >
                    ▾
                  </span>
                </button>

                {isOpen ? (
                  <div className={styles.dishList}>
                    {group.items.map((item) => (
                      <article key={`${item.category}-${item.name}`} className={styles.dishRow}>
                        <div className={styles.dishInfo}>
                          <div className={styles.dishTopLine}>
                            <DietIcon diet={item.diet} />
                            {item.bestseller ? (
                              <span className={styles.bestsellerTag}>★ Bestseller</span>
                            ) : null}
                          </div>
                          <h4 className={styles.dishName}>{item.name}</h4>
                          <p className={styles.dishPrice}>{item.price}</p>
                          <p className={styles.dishCat}>{item.category}</p>
                        </div>

                        <div className={styles.dishMediaWrap}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="128px"
                            className={styles.dishImg}
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>

      {/* Floating MENU Jump Button */}
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        className={styles.floatingMenuBtn}
        aria-label="Open menu categories"
      >
        <span>MENU</span>
      </button>

      {/* Category Jump Modal */}
      {menuOpen ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu Categories"
          onClick={() => setMenuOpen(false)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHead}>
              <h3 className={styles.modalTitle}>Browse Categories</h3>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className={styles.modalClose}
                aria-label="Close categories"
              >
                &times;
              </button>
            </div>
            <ul className={styles.modalList}>
              {groupedSections.map((g) => (
                <li key={g.id}>
                  <button type="button" onClick={() => jumpToCategory(g.id)}>
                    <span>{g.label}</span>
                    <span>{g.items.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
}
