# Ceylon Basket – React e-commerce (Vite)

Online supermarket storefront for Sri Lanka: catalog, search, filters, cart, promo code (CEYLON10), checkout, mobile responsive, SEO meta + JSON-LD.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/

## Structure
- index.html – SEO meta tags, Open Graph, JSON-LD
- src/main.js – components and product data (uses htm, no JSX build step)
- src/styles.css – design tokens, light/dark theme, responsive rules
- public/robots.txt, public/sitemap.xml

## Next steps
Replace the sample product array with an API, add real images, accounts, order history, and a payment gateway (e.g. PayHere). For per-product SEO, move to Next.js or add react-router with prerendering.
