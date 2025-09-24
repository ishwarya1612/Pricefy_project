## Pricify — Price Comparison Website

### Problem
- **In India, people always look for the cheapest price** before buying (Amazon, Flipkart, Snapdeal, Myntra, etc.).
- **Manual comparison is time‑consuming** and error‑prone.

### Solution
Build a website where users search for a product. The backend fetches/scrapes prices from different e‑commerce sites, then displays a clean comparison table with product name, price, site, and a link to buy.

### Basic Flow
1. User enters a product name in the search bar (e.g., “Samsung Galaxy M14”).
2. Backend aggregates data from sources like Amazon and Flipkart.
3. UI shows a comparison table with price and buy links.

| Site     | Product          | Price   | Link to Buy |
|----------|------------------|---------|-------------|
| Amazon   | Galaxy M14       | ₹12,999 | Buy → |
| Flipkart | Galaxy M14       | ₹12,499 | Buy → |


## Tech Stack Details

### Frontend (User Interface)
- **React**: clean UI for search + results table
- **Tailwind CSS / Bootstrap**: fast styling
- Optional: **Charts/React-Vis** to show price comparisons visually

### Backend (Data Processing)
- **Node.js + Express**: handle API requests and routing
- Routes: `/api/search?q=...` → triggers scraping/aggregation and returns results

### Web Scraping Tools
- **Cheerio**: jQuery-like HTML parsing (static pages)
- **Puppeteer/Playwright**: headless browser for dynamic sites (if needed)
- If scraping is blocked → use official APIs when available (e.g., Flipkart Affiliate API, Amazon Product API)

### Database
- **MongoDB (Mongoose)**: flexible schema for product data
- Or **SQLite**/**Postgres** for lightweight/relational needs
- Suggested fields: `site`, `product name`, `price`, `timestamp`, `link`, and optional scraping meta

### Optional Extras
- **Caching layer**: Redis for speed (cache recent searches)
- **Cron jobs**: update prices daily, send alerts when a target price is reached


## Project Roadmap (Beginner‑Friendly)
1. Set up **React + Express + MongoDB** base structure
2. Build frontend **search bar** + results table
3. Build backend **search endpoint**: returns mock JSON first
4. Add **scraping logic** with Cheerio/Puppeteer → fetch prices from Amazon/Flipkart
5. Design **product data model** and **persist** results
6. Add **error handling**, **loading states**, and **empty states** in UI
7. Add **caching** (optional) and **rate limiting**
8. (Optional) Add **alerts**: users save products and get price‑drop notifications



## Current Repository Layout

```
backend/
  src/
    app.js            # Express app, middleware, routes
    server.js         # Env, DB connect, boot server
    routes/searchRoutes.js
    controllers/searchController.js
    services/amazonScraper.js
    services/flipkartScraper.js
    models/productModel.js
    config/db.js
    utils/logger.js
frontend/
  src/
    main.jsx, App.jsx, styles
```


## Getting Started

### Prerequisites
- Node.js LTS and npm
- MongoDB instance (local or hosted). Provide `MONGO_URI`.

### 1) Backend
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```bash
MONGO_URI=mongodb://localhost:27017/pricify
PORT=5000
```

Run the server:
```bash
npm run dev
```

The API will start on `http://localhost:5000`. Primary endpoint:
- `GET /api/search?q=iphone` → returns aggregated product results

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

The app starts via Vite on the URL it prints (usually `http://localhost:5173`).

Tip: for local development, configure a Vite proxy so the frontend can call the backend without CORS issues. Example `vite.config.js` snippet:
```js
server: { proxy: { '/api': 'http://localhost:5000' } }
```


## Extending the Project
- Replace the dummy scrapers in `backend/src/services/amazonScraper.js` and `backend/src/services/flipkartScraper.js` with real logic.
- Add deduplication, input validation, and structured price parsing (store numeric price + currency separately).
- Add UI features: sorting, filtering, pagination, and saved searches.
- Add alerting: email/Telegram when price drops below a target.


## Notes
- Be mindful of each website’s **Terms of Service** and **robots.txt**. Prefer official APIs where possible.
- Implement **rate limiting**, respectful delays, and caching to minimize load on target sites.


