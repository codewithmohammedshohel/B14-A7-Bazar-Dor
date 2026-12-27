# 🛒 বাজার দর (BazarDor)

A simple web app to check daily prices of essential goods in Bangladesh. You can browse products by category, see which prices went up or down, and view market-wise price details.

## Live Link
- Live Site: https://b14-a7-bazar-dor.vercel.app (update after deploy)
- GitHub Repo: https://github.com/codewithmohammedshohel/B14-A7-Bazar-Dor

## Features
- **Daily price overview:** Home page shows top risers, top fallers, and all products in one place.
- **Category browsing:** Separate category pages with product list and sorting options.
- **Product details page:** Shows today's price, min/max/average price, and market-wise price table.
- **Search-friendly sorting:** Sort products by default, low to high, or high to low price.
- **Authentication with BetterAuth:** Email/password login & registration, plus Google/GitHub social login support.
- **Protected route:** Product details page is only accessible after login.
- **Profile update:** Logged in users can update their name from profile page.
- **Responsive UI:** Works on mobile, tablet, and desktop.

## Technologies Used
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- DaisyUI
- BetterAuth
- better-sqlite3
- react-hot-toast

## API Used
Base URL:
- `https://openapi.programming-hero.com/api/bazardor`

Endpoints:
- `/products`
- `/products?category=chal`
- `/products/1`
- `/categories`
- `/categories/chal`

## Run Locally

1. Clone the repository
```bash
git clone https://github.com/codewithmohammedshohel/B14-A7-Bazar-Dor.git
cd B14-A7-Bazar-Dor
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env.local` file (you can copy from `.env.example`)
```env
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
BETTER_AUTH_SECRET=your-secret-key

# Optional (for social login)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

4. Run the development server
```bash
npm run dev
```

Then open `http://localhost:3000`.

## Notes
- Product detail page is protected, so you need to sign in first.
- For Google/GitHub login, you must set the OAuth credentials in environment variables.
- The project uses a local SQLite database for auth data during development.
