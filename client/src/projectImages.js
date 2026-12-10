// Picks a picture for a project card.
// 1) If the admin saved an image URL on the project, use it.
// 2) Otherwise match the title to one of the screenshots bundled with the site.
// 3) Otherwise return null and the card shows a paper placeholder.
import fridgeRescue from './assets/projects/fridge-rescue.webp'
import srMacos from './assets/projects/sr-macos.webp'
import crepesWaffles from './assets/projects/crepes-waffles.webp'
import columbusBakery from './assets/projects/columbus-bakery.webp'
import warehouseDb from './assets/projects/warehouse-db.webp'

const bundled = [
  { words: ['fridge'], src: fridgeRescue },
  { words: ['macos', 'servi repuestos', 'truck', 'hino'], src: srMacos },
  { words: ['crepe', 'waffle'], src: crepesWaffles },
  { words: ['columbus', 'bakery'], src: columbusBakery },
  { words: ['warehouse', 'database', 'computer source', 'inventory', 'sql'], src: warehouseDb },
]

export function projectImage(project) {
  if (project?.image) return project.image
  const title = (project?.title || '').toLowerCase()
  const match = bundled.find((b) => b.words.some((w) => title.includes(w)))
  return match ? match.src : null
}

// Folder colours used for project cards, cycling in this order
export const folderColors = ['#e8a9bb', '#f0c27b', '#a9c4e8', '#c9dd8a', '#c9b3e6']
