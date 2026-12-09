# Exported Wix site

Your site lives in `src/`:

- `pages/` holds pages. `(home)` opens at `/`, nested folders such as `about-us/team` open at `/about-us/team`, and `error404` is the page shown when a URL is not found.
- `global/components/` holds shared components, `global/menus/` holds menus, and `global/themes/` holds the theme styles used across pages.
- Each page has `structure.jsx` for its content, `style.css` and `layout.css` for its appearance, `unmapped.json` for preserved Wix data, and `version` for importing changes back into Wix.
- Pages and global components each have a `_generated/` folder that connects their content, styles and services. `src/site/` connects authentication. `src/site/_generated/client.jsx` starts the site. These files are generated; edit the page or component source instead.

If the site has popups, they are in `popups/`. A click on a link to a popup opens it over the current page without changing the URL (a link to another page loads that page first), `?popup=` followed by its folder name opens it when the page loads, and a page's `autoOpenPopup` opens one after its delay, once per visit (`global/pagesContext/` holds the one that opens on every page). Router pages (`[name]` folders, `route.json`) aren't supported yet.

## Run the site

Install dependencies with `yarn install`. Use `yarn dev` to preview changes, `yarn build` to prepare the production site, and `yarn start` to run it.

## Environment variables

Set `VITE_WIX_CLIENT_ID` and `VITE_WIX_METASITE_ID` in `.env` at the project root to enable Wix visitor authentication. Both are needed. Without them the pages still render, but Wix API calls have no visitor authentication. Restart development or rebuild production after changing them. Do not put secrets in `VITE_` variables: they are exposed to the browser.

## Adapter setup

<!-- origami:adapter-readme -->
### Run the site
- `yarn dev`: local server on http://localhost:3000 with hot reload.
- `yarn build`: builds into `dist/`.
- `yarn start`: serves the build. Set `PORT` to change the port.

### Settings
`VITE_WIX_CLIENT_ID` and `VITE_WIX_METASITE_ID` in `.env` are used by both the browser and the server.
