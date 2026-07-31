// seed-site-images.mjs
// Run: node seed-site-images.mjs
// Creates the SiteImage table and seeds default image records.

import { createClient } from "@libsql/client";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "dev.db");

const db = createClient({ url: `file:${dbPath}` });

const defaults = [
  // ── Logo ─────────────────────────────────────────────────────────
  { key: "logo",               url: "/rare-aura-logo.png",        label: "Header Logo",                section: "logo" },

  // ── Hero ─────────────────────────────────────────────────────────
  { key: "hero_main",          url: "/kundan-set.png",            label: "Hero Product Image",          section: "hero" },
  { key: "hero_bg",            url: "/hero_silk_background.png",  label: "Hero Background Texture",     section: "hero" },

  // ── Featured Products (homepage marquee) ─────────────────────────
  { key: "featured_1",         url: "/pearl-necklace.png",        label: "Featured #1 — Classic Pearl Necklace",    section: "featured" },
  { key: "featured_2",         url: "/drop-earrings.png",         label: "Featured #2 — Elegant Drop Earrings",     section: "featured" },
  { key: "featured_3",         url: "/pearl-bracelet.png",        label: "Featured #3 — Vintage Pearl Bracelet",    section: "featured" },
  { key: "featured_4",         url: "/kundan-set.png",            label: "Featured #4 — Royal Kundan Set",          section: "featured" },
  { key: "featured_5",         url: "/pearl-necklace.png",        label: "Featured #5 — Dainty Beaded Necklace",   section: "featured" },
  { key: "featured_6",         url: "/pearl-bracelet.png",        label: "Featured #6 — Classic Gold Chain",        section: "featured" },
  { key: "featured_7",         url: "/drop-earrings.png",         label: "Featured #7 — Adjustable Heart Ring",     section: "featured" },
  { key: "featured_8",         url: "/drop-earrings.png",         label: "Featured #8 — Ocean Pearl Drop Earrings", section: "featured" },

  // ── Anti-Tarnish Carousel ────────────────────────────────────────
  { key: "antitarnish_1",      url: "/pearl-necklace.png",        label: "Anti-Tarnish Slide #1 — Dainty 18K Beaded Necklace",  section: "antitarnish" },
  { key: "antitarnish_2",      url: "/kundan-set.png",            label: "Anti-Tarnish Slide #2 — Classic Gold Chain",           section: "antitarnish" },
  { key: "antitarnish_3",      url: "/drop-earrings.png",         label: "Anti-Tarnish Slide #3 — Elegant Pearl Drop",           section: "antitarnish" },

  // ── Shop by Category ─────────────────────────────────────────────
  { key: "category_earrings",       url: "/drop-earrings.png",    label: "Category — Earrings",         section: "category" },
  { key: "category_necklaces",      url: "/pearl-necklace.png",   label: "Category — Necklaces",        section: "category" },
  { key: "category_bracelets",      url: "/pearl-bracelet.png",   label: "Category — Bracelets",        section: "category" },
  { key: "category_rings",          url: "/kundan-set.png",       label: "Category — Rings",            section: "category" },
  { key: "category_watches",        url: "/pearl-bracelet.png",   label: "Category — Vintage Watches",  section: "category" },
  { key: "category_value_sets",     url: "/kundan-set.png",       label: "Category — Value Sets",       section: "category" },
  { key: "category_ocean",          url: "/drop-earrings.png",    label: "Category — Ocean Palette",    section: "category" },
  { key: "category_handmade",       url: "/drop-earrings.png",    label: "Category — Handmade Earrings",section: "category" },

  // ── Watch & Buy (fallback reels) ─────────────────────────────────
  { key: "watchbuy_1",         url: "/pearl-necklace.png",        label: "Watch & Buy Reel #1",         section: "watchbuy" },
  { key: "watchbuy_2",         url: "/drop-earrings.png",         label: "Watch & Buy Reel #2",         section: "watchbuy" },
  { key: "watchbuy_3",         url: "/pearl-bracelet.png",        label: "Watch & Buy Reel #3",         section: "watchbuy" },
  { key: "watchbuy_4",         url: "/kundan-set.png",            label: "Watch & Buy Reel #4",         section: "watchbuy" },
];

async function seed() {
  // Create table if not exists
  await db.execute(`
    CREATE TABLE IF NOT EXISTS SiteImage (
      id        TEXT PRIMARY KEY,
      key       TEXT UNIQUE NOT NULL,
      url       TEXT NOT NULL,
      label     TEXT NOT NULL,
      section   TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);

  console.log("✓ SiteImage table ready");

  // Insert defaults (skip if key already exists)
  for (const img of defaults) {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await db.execute({
      sql: `INSERT OR IGNORE INTO SiteImage (id, key, url, label, section, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args: [id, img.key, img.url, img.label, img.section, now],
    });
  }

  console.log(`✓ Seeded ${defaults.length} image slots`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
