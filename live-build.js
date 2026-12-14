// Live-build rules for the TechVision / MarketIQ site.
//
// The pricing page and every price stay in the source files (prices will be
// re-done in BDT later), but the deployed site leaves them out:
//   - pricing.html and pages.html are not built
//   - links to the pricing page are removed from every page
//   - USD/AED price mentions on other pages are replaced or removed
//   - the pricing entries are removed from sitemap.xml and llms.txt
//
// To put pricing back on the live site, set SHOW_PRICING to true.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

export const SHOW_PRICING = false
export const HIDDEN_PAGES = SHOW_PRICING ? ['pages.html'] : ['pricing.html', 'pages.html']

const FAQ_OLD = 'Plans start at $149 a month: Basic $149, Professional $499 and Professional Pro $1,199, or two months free with annual billing. Each plan sets how many workspaces, ad accounts, data sources and users you get, and fraud protection is in every plan. Basic and Professional come with a 14-day free trial.'
const FAQ_NEW = 'Plans are priced in Bangladeshi taka and set by how many workspaces, ad accounts, data sources and users you need. Fraud protection is in every plan, and Basic and Professional come with a 14-day free trial. Book a demo and we will send you a quote.'

const REPLACE = [
  // header, mobile and footer links
  [/<div class="nav__item"><a class="nav__top(?: active)?" href="pricing\.html">Pricing<\/a><\/div>/g, ''],
  // agencies page: the whole "Pricing note" section
  [/<section class="section "><div class="wrap"><div class="section__head"><span class="label label--plasma">Pricing note<\/span>[\s\S]*?<\/section>/g, ''],
  // any other link to the pricing page (buttons, "See all plans", "See all plan limits")
  [/<p class="source"><a class="link" href="pricing\.html">[^<]*<\/a><\/p>/g, ''],
  [/\s?<a [^>]*href="(?:\.\.\/)?pricing\.html[^"]*"[^>]*>[\s\S]*?<\/a>\.?/g, ''],
  // price mentions on other pages
  [FAQ_OLD, FAQ_NEW],
  ['Prices in AED, and fraud protection in every plan.', 'Fraud protection in every plan.'],
  ['<option>Basic, $149/mo</option><option>Professional, $499/mo</option>', '<option>Basic</option><option>Professional</option>'],
  ['<span>MarketIQ at this spend</span><span class="num" id="plan">Professional, $499/mo</span>', '<span>Suggested MarketIQ plan</span><span class="num" id="plan">Professional</span>'],
  ["'Basic, $149/mo':s<=150000?'Professional, $499/mo':s<=600000?'Professional Pro, $1,199/mo'", "'Basic':s<=150000?'Professional':s<=600000?'Professional Pro'"],
]

export function liveBuild() {
  let outDir = 'dist'
  return {
    name: 'techvision-live-build',
    apply: 'build',
    configResolved(c) { outDir = c.build.outDir },
    transformIndexHtml(html) {
      if (SHOW_PRICING) return html
      for (const [a, b] of REPLACE) html = typeof a === 'string' ? html.split(a).join(b) : html.replace(a, b)
      return html
    },
    closeBundle() {
      if (SHOW_PRICING) return
      const sm = join(outDir, 'sitemap.xml')
      if (existsSync(sm)) writeFileSync(sm, readFileSync(sm, 'utf8').replace(/\s*<url>\s*<loc>[^<]*\/pricing<\/loc>[\s\S]*?<\/url>/g, ''))
      const ll = join(outDir, 'llms.txt')
      if (existsSync(ll)) writeFileSync(ll, readFileSync(ll, 'utf8').split('\n').filter(l => !/^- (\[Pricing\]|Pricing:)/.test(l)).join('\n'))
    },
  }
}
