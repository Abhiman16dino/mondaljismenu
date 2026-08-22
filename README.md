# Mondal Ji's Menu

A mobile-first static cafe menu, ready for GitHub Pages. Menu content comes
from one editable YAML file; the site does not use a framework or npm packages.

## Run locally

Install [Node.js 20 or newer](https://nodejs.org/), then run:

```bash
npm run build
npx serve site
```

Open the local address printed by `serve` (usually `http://localhost:3000`).
Stop it with `Ctrl+C`.

To verify the YAML parser and validation rules:

```bash
npm test
```

## Update the menu

Edit [`data/menu.yaml`](data/menu.yaml). Each item needs a `name` and a positive
numeric `price`; categories have a `name`, `icon`, and `items` list. Set
`featured: true` on items that should appear in the rotating banner.

Then run `npm run build` and preview the site. Do not edit
`site/assets/menu.json` directly: it is generated from the YAML file.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the
   build and deployment source.
3. Push to `main`. The **Deploy menu to GitHub Pages** workflow builds and
   publishes the `site` folder.
4. Find the live address in **Actions**, in the completed deployment, or on the
   repository's Pages settings screen.

For later changes, update `data/menu.yaml`, run `npm test`, commit the YAML and
any related changes, then push to `main`. GitHub Pages will deploy the update
automatically.

## Add photographs later

The current featured banner is icon-based. When photos are ready, add an
optional image field to the menu source and extend `site/assets/menu.js` to
render it; category and featured data are already kept together for that
upgrade.
