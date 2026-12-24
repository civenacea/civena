import fs from 'node:fs'
import path from 'node:path'
import { articles, getRelatedArticles } from '../lib/content/articles'
import { businessAreas } from '../lib/content/business'
import { regionalMarkets } from '../lib/content/markets'

const root = path.join(process.cwd(), 'public')
const errors: string[] = []

function checkImage(imagePath: string) {
  if (!fs.existsSync(path.join(root, imagePath))) errors.push(`missing image: ${imagePath}`)
}

console.log(`articles: ${articles.length} | business areas: ${businessAreas.length} | markets: ${regionalMarkets.length}`)

const articleSlugs = new Set(articles.map((article) => article.slug))
const marketSlugs = new Set(regionalMarkets.map((market) => market.slug))

if (articleSlugs.size !== articles.length) errors.push('duplicate article slugs')
if (articles.length !== 20) errors.push(`expected 20 articles, found ${articles.length}`)

for (const article of articles) {
  checkImage(article.image)
  for (const related of article.related) {
    if (!articleSlugs.has(related)) errors.push(`article "${article.slug}" has invalid related slug "${related}"`)
  }
  if (getRelatedArticles(article, 3).length < 3) errors.push(`article "${article.slug}" resolves fewer than 3 related articles`)
  for (const reference of article.references) {
    if (!reference.href.startsWith('https://')) errors.push(`article "${article.slug}" has invalid reference ${reference.href}`)
  }
}

for (const area of businessAreas) {
  checkImage(area.image)
  for (const related of area.related) {
    if (!businessAreas.some((item) => item.slug === related)) {
      errors.push(`business area "${area.slug}" has invalid related slug "${related}"`)
    }
  }
}

for (const market of regionalMarkets) {
  checkImage(market.image)
  for (const related of market.related) {
    if (!marketSlugs.has(related)) errors.push(`market "${market.slug}" has invalid related slug "${related}"`)
  }
  for (const pin of market.map.pins) {
    if (Math.abs(pin.lat) > 90 || Math.abs(pin.lng) > 180) errors.push(`market "${market.slug}" has invalid pin ${pin.label}`)
  }
}

console.log('categories:', [...new Set(articles.map((article) => article.category))].join(', '))
console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'ALL CONTENT CHECKS PASSED')
process.exit(errors.length ? 1 : 0)
