# Pickora • Submission 4

**Dynamic Angular catalogue with individual product pages**

NeST Digital Industry Immersion Program • Front-End Application Development using Angular

Pickora is a fictional Pune-based style and technology guide. This standalone Angular project features themed editorial shortlists, a live catalogue and a personal saved list. Each card opens a separate page with its own product ID and URL. The website is a front-end demonstration with no purchases, account creation or payments.

## Run in VS Code

1. Install [VS Code](https://code.visualstudio.com/) and [Node.js](https://nodejs.org/en/download). Use Node.js 24.15 or later in the 24.x series. Node includes npm.
2. Extract the ZIP. Choose **File → Open Folder** in VS Code. Open **pickora**, the folder containing `package.json`, `public`, `src` and `docs`.
3. Choose **Terminal → New Terminal**. Run these commands one at a time.

```sh
npm ci
npm start
```

4. Wait for the local address to appear. Visit [http://localhost:4200/](http://localhost:4200/).
5. Press **Ctrl+C** to stop the server. On subsequent visits, you only need `npm start`.

No global Angular CLI, API key or separate backend is required. If PowerShell blocks npm, open a Command Prompt terminal in VS Code on Windows.

## Demo walkthrough

1. Use the carousel controls on **Home**. The jewellery and menswear slides open the relevant category. Switch between Editor’s picks, Campus days, Studio setup and After hours. Each theme shows four products with individual detail pages.
2. Open **Products**. Search for “monitor”, choose Electronics and sort by highest price. Open a product and refresh the browser. **Back to products** restores the selection.
3. Use the heart on any card or **Save product** on a detail page. **Saved** keeps a shortlist in this browser. Removing an item updates the counter immediately.
4. Open **About Us** to see Pickora’s story. On **Contact Us**, try an empty form and a valid example. The form validates locally. It never sends or stores messages. The map shows Koregaon Park, Pune. The business and contact details are fictional.
5. To check the fallback, use browser developer tools to block requests to `fakestoreapi.com` and refresh Products. The site identifies the bundled sample and offers a live retry. Unblock the requests before retrying.

## Project guide

| Location | Role |
| --- | --- |
| `src/main.ts` and `src/app/app.config.ts` | Bootstrap the app and provide Angular Router and HttpClient. |
| `src/app/app.routes.ts` | Maps the home route, `products`, `products/:id`, `about_us`, `contact_us` and `saved`. |
| `src/app/product.ts` | Defines the typed product structure, display labels and image fallback. |
| `src/app/services/api.ts` | Retrieves all products or one product by ID and handles sample data. |
| `src/app/services/favourites.ts` | Keeps saved product IDs in localStorage where available. |
| `src/app/components/` | Shared navigation, footer, carousel, product card and loading/error messages. |
| `src/app/pages/` | Standalone page components, each with separate TypeScript, HTML and CSS. |
| `public/` | Local photographs, SVG artwork, font licence and saved API data. |
| `docs/` | Compiled production site ready for GitHub Pages. |

### How a product opens

1. The service uses HttpClient to request [all products](https://fakestoreapi.com/products).
2. The Products page uses signals to track the filters and a computed list to apply them. Angular’s `@for` renders one reusable card per matching product.
3. A card links to `/products/:id`. For example, the first product opens at `#/products/1`.
4. The SinglePage component reads the ID from ActivatedRoute and requests [that product](https://fakestoreapi.com/products/1). The page shows its image, title, category, full description, USD price, rating and review count. The query string carries the list filters.
5. A missing ID displays a recovery link. If the live request fails, the page looks for a previously loaded item or a bundled copy. The website still needs a web server to serve the local files.

## Publish on GitHub Pages

The compiled site is included. If you edit the source, stop the development server and regenerate it before uploading.

```sh
npm run build:pages
```

1. Install [Git](https://git-scm.com/downloads). Sign in to GitHub in VS Code.
2. Open the Command Palette with **Ctrl+Shift+P** or **Cmd+Shift+P** on Mac. Run **Publish to GitHub**. Choose a new repository name such as **pickora-submission-4**. Choose public visibility if the submission should be publicly accessible.
3. Include the extracted source, configuration files, `public` and `docs` in the repository. The supplied `.gitignore` excludes dependencies and caches. Copy the repository address from GitHub.
4. In the repository, go to **Settings → Pages**. Choose **Deploy from a branch**, select your published branch (usually **main**) and the **/docs** folder, then save.
5. After deployment, use **Visit site**. Copy the published address, open a product and refresh to check the deep link. The repository address and the published site address are your two separate submission links.

A relative base path of `./` lets the browser find assets under the repository name. Hash routing keeps page refreshes on the same HTML file. For future changes, rebuild and commit both source and updated `docs` files.

## Technology and credits

Angular 22, TypeScript, HTML, CSS, Bootstrap 5, Angular Router, HttpClient, reactive forms and RxJS. Bootstrap and the DM Sans and Space Grotesk fonts are installed locally through npm. The original SVG brand mark and interface icons belong to this project. The campaign and studio photos are AI-generated illustrations. [Fake Store API](https://fakestoreapi.com/) supplies the demonstration product data and pictures, including the 20-item local snapshot. Google Maps supplies the embedded map.
