# TechVision website: MarketIQ by TechVision

All pages and content from the Nexora Labs (Advision) site, rebranded to TechVision and MarketIQ,
in TechVision's design (signal blue, navy, paper, Geist) with a light/dark toggle in the header.
Light mode is the default; the visitor's choice is remembered in the browser.

Logo: 01 Keystone (from "TechVision Logo Options — Futuristic").

## Run it locally
Double-click `start-local.bat`, or in a terminal in this folder:

    npm install
    npm run dev        # http://localhost:5190

## Production build
    npm run build      # writes dist/
    npm run preview    # http://localhost:4190

## Pricing on the live site
The pricing page and all prices stay in the source, but the live build leaves them out until BDT prices are ready:
`pricing.html` is not built, links to it are removed, price mentions on other pages are replaced, and the pricing
entries are dropped from `sitemap.xml` and `llms.txt`. See `live-build.js`; set `SHOW_PRICING = true` to bring it back.

## Deploying
Vercel project `techvision-site` (team TechVision) builds every push: other branches get a preview URL,
`main` goes to production.

## Before going live
- Forms: set a Web3Forms access key for hello@techvision.com.bd (replace NX_FORM_KEY in the pages).
  Until then the visitor's email app opens, addressed to hello@techvision.com.bd.
- Domain assumed: www.techvision.com.bd (canonical links, sitemap, robots, llms.txt).
- No TechVision LinkedIn link yet; the Nexora one was removed.
- Figures in product screens are illustrative.
- The original Nexora site in D:\TechVision\nexora website is untouched.
