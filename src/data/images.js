// All demo photos live here. Replace any URL with your own photo
// (e.g. '/images/warehouse.jpg' placed in /public/images, or an imported file).
// If a URL fails to load, the component shows a branded woven-texture fallback.
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const images = {
  heroHome: u('1558769132-cb1aea458c5e', 2000),
  introRolls: u('1620799140188-3b2a02fd9a77', 1200),
  sourcingBg: u('1565193566173-7a0ee3dbe261', 1200),
  aboutHero: u('1582582494705-f8ce0b0c24f0', 2000),
  aboutWho: u('1598300042247-d088f8ab3a91', 1200),
  contactHero: u('1604176354204-9268737828e4', 2000),
  galleryKnit: u('1618354691373-d851c5c3a990', 900),
  galleryWoven: u('1530026405186-ed1f139313f8', 900),
  galleryDenim: u('1584184924103-e310d9dc82fc', 900),
  galleryCotton: u('1590735213920-68192a487bc2', 900),
  galleryPrinted: u('1544441893-675973e31985', 900),
  galleryPremium: u('1523381210434-271e8be1f52b', 900),
}
