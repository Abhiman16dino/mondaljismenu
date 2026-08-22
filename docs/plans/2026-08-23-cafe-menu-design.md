# Mondal Ji's Cafe Menu Site Design

## Goal

Build a mobile-first, GitHub Pages-compatible cafe menu that derives menu
content from a YAML source and includes a rotating featured-items banner.

## Chosen approach

Use a dependency-free static site with a small Node.js build script. The build
script validates and converts `data/menu.yaml` into `assets/menu.json`, which
the browser loads at runtime. This preserves YAML as the editing source while
avoiding YAML parsing dependencies in the browser.

## Experience

- The page has a warm dark cafe theme with gold accents inspired by the menu
  board.
- A top featured carousel rotates menu highlights. It supports previous/next
  buttons, touch swipes, keyboard control, and a reduced-motion preference.
- Category cards use simple inline SVG icons and show only item name and price.
- The layout is one column on mobile and expands into an adaptive grid on wider
  screens.

## Data flow

`data/menu.yaml` is the source of truth. Running the build script validates
required fields (`name`, `category`, and positive numeric `price`) and writes a
safe JSON data file. The browser renders both the featured banner and grouped
menu from that file.

## Operations

GitHub Actions rebuilds the JSON and deploys the static `site` directory to
GitHub Pages whenever changes land on `main`. The README documents local
preview, menu editing, validation, and the one-time Pages setup.

## Future extension

An optional image field can be added to the YAML later. The current carousel
is intentionally designed to work without photographs.
