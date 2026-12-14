# Pangasinan Heritage Digital Showcase

**Student Name:** YOUR NAME
**Selected Framework:** Next.js 14 (App Router), Static Site Generation

**Live Website:** https://YOUR-USERNAME.github.io/pangasinan-heritage/

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in ./out

## Structure (Atomic Design)
    components/atoms       Button, Typography, ColorTokens, Icon, Image
    components/molecules   HeritageCard, SearchForm, NavigationItem
    components/organisms   HeritageGrid, HeaderNavigation
    components/templates   PageLayout
    app/                   pages
    data/sites.json        all site content

## Deploy
Push to `main`. In the repository choose Settings > Pages > Source: **GitHub Actions**.
