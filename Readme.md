# Photosia — A Small Accessible Photo Library

<img src="./public/placeholder.png" alt="photosia" />

## Table of Contents
- [What it is](#what-it-is)
- [How React Aria is used here](#how-react-aria-is-used-here)
- [Code principles & patterns](#code-principles--patterns)
- [What you can learn](#what-you-can-learn)
- [How to extend / creative ideas](#how-to-extend--creative-ideas)
- [Getting started](#getting-started)
- [References & further reading](#references--further-reading)

---

## What it is

Photosia is a compact demo app for browsing, searching and organizing a small photo library. It demonstrates an accessible UI built with component primitives from React Aria and some lightweight helper libraries. The app includes:

- a sidebar with albums (draggable targets),
- a responsive, virtualized photo grid with drag-and-drop support,
- a photo detail view with smooth transitions,
- small utilities for filtering and layout sizing.

The codebase is intentionally small so you can explore accessibility-first UI patterns without getting lost in app plumbing.

## How React Aria is used here

This app uses `react-aria` / `react-aria-components` primitives to provide robust, accessible behavior without reinventing low-level interactions. Notable usages:

- `Autocomplete`, `SearchField`, `Input`: accessible search and filtering with keyboard focus management.
- `Tree` and `TreeItem`: the sidebar folder list with proper tree semantics and keyboard navigation.
- `GridList`, `GridListItem`, `Virtualizer`, `WaterfallLayout`: accessible, virtualized grid layout for performant photo lists.
- `useDragAndDrop` hooks: consistent drag preview and drop-target behavior across input types.

Why React Aria makes this app nicer:

- Accessibility-first: built-in ARIA roles, keyboard handling, and focus management reduce the chance of accessibility regressions.
- Composable primitives: you pick the behaviors you need and compose them with your markup and styles.
- Predictable patterns: components follow WAI-ARIA authoring patterns so keyboard + screen reader experiences are consistent.

If you want the libraries used here, see:

- React Aria: https://react-spectrum.adobe.com/react-aria/
- React Aria Components: https://react-spectrum.adobe.com/react-aria-components/

## Code principles & patterns

This project follows small, clear principles intended for maintainability and discoverability:

- Small focused components: UI is split into focused components such as `Sidebar`, `PhotoGrid`, and `PhotoDetail` so each file stays easy to read and reason about.
- Composition over inheritance: UI behaviors come from composing `react-aria` primitives and small utilities instead of monolithic components.
- Localized styles per component: each component has a matching CSS file (e.g. `src/components/Sidebar.css`) and uses nested rules to scope styles to the component.
- Minimal utilities: helper hooks (for example, `useFilter`) are used for single responsibilities (filtering, sizing, responsive behavior).
- Progressive enhancement: semantic markup and ARIA patterns work even when JavaScript is limited; features like drag previews enhance UX but do not break core interactions.
- UX-first accessibility: use of `aria-*` attributes, keyboard handlers, focus outlines, and visual indicators for selected/focused states.

Notes on styling: the project uses nested CSS rules inside component CSS files (a preprocessor/postcss nesting setup is assumed). This keeps related rules close to the component implementation and improves readability.

## What you can learn

- How to use React Aria primitives to build accessible widgets (lists, grids, autocompletes).
- How to wire virtualized lists and waterfall layouts for large collections without sacrificing accessibility.
- How to implement drag-and-drop with accessible drop targets and a custom drag preview.
- How to structure a small React app into composable, testable parts.
- Practical responsive techniques (media queries to change behavior on small screens).
- Applying view transitions and simple animation to improve perceived performance.

## How to extend / creative ideas

Here are some ways to extend Photosia and what you might learn from each:

- **A Photo Library using Unsplash, pexel & pixabay apis** with a backend (API abstraction, caching, pagination, rate-limit handling, search, filters, image metadata, favorites, collections, user libraries) and frontend (Semantic search, Auto tags, Favorites, Collections, Color search, Orientation/filter)
- Add persistent storage: persist album assignments in `localStorage` or a simple backend to learn serialization and syncing.
- Keyboard-first workflows: add keyboard shortcuts (e.g., `?` to open help, `n`/`p` to navigate) and accessible announcement feedback.
- Theming: add a theme system with CSS variables and a toggle for dark/light mode.
- Upload flow: add a photo upload pipeline with client-side resizing and optimistic UI updates.
- Bulk actions: selection mode with bulk move, delete, or export — practice state management and undo patterns.
- Performance: add image placeholders, progressive image loading, or remote pagination to handle larger data sets.
- Storybook + tests: document components with Storybook and add accessibility tests (axe) and unit tests for logic.

## Getting started

Install and run (pick one depending on your environment):

```bash
# npm
npm install
npm run start

# or bun
bun install
bun run start
```

Open the app in your browser. Click the menu icon to toggle the sidebar on small screens, use the slider to resize the grid, drag photos onto albums, and click the info/help icon to read a short description of the app.

## References & further reading

- React Aria docs — https://react-spectrum.adobe.com/react-aria/
- React Aria Components — https://react-spectrum.adobe.com/react-aria-components/
- WAI-ARIA Authoring Practices — https://www.w3.org/WAI/ARIA/apg/
- Accessibility fundamentals (MDN) — https://developer.mozilla.org/en-US/docs/Web/Accessibility
- Virtualization guidance — https://developer.mozilla.org/en-US/docs/Web/Performance/Virtualization
- Drag and Drop accessibility — https://www.w3.org/TR/wai-aria-practices-1.2/#drag_drop
- Lucide icons — https://lucide.dev/

