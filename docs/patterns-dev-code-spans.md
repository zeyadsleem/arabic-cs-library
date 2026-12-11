# The empty code spans in patterns.dev

Measured on 2026-12-11 against `main` at `6ee055cc`. This file records what every
empty inline code span on the course's pages should contain, so the list survives
even if the fix is ever reverted.

## What was wrong

The importer decoded HTML entities inside a `<code>` span and then stripped tags
from the whole paragraph. A span holding an element name, `<div id="root">` for
instance, was decoded to real angle brackets first, so the tag strip removed it
and left an empty pair of backticks. Every page that named an element in prose
carried the hole: `يحتوي قسم `` على ترميز المكوّن` where the reader should have
seen `<template>`.

Counts, before and after, by the only measure that matters to a reader (empty
spans in the rendered text, not in the source):

| | before | after |
| --- | --- | --- |
| English sources (`content-src/patterns-dev/markdown`) | 150 | 0 |
| Arabic pages (`content/patterns-dev`) | 147 | 0 |
| rendered pages (`src/lib/generated/sections/patterns-dev__*`) | 147 | 0 |

The fix holds the code spans aside until the tag strip has run
(`scripts/lib/patterns-dev-html.mjs`), and `tests/patterns-dev-inline.test.mjs`
pins the case so a future importer change cannot quietly reintroduce it. The
pages were rebuilt from the saved HTML in `content-src/patterns-dev`, not fetched
again, because the importer needs the network and the saved snapshots carry the
same content.

Nine spans could not be placed by alignment and were read by hand against the
English sentence:

| where | span | the sentence that settles it |
| --- | --- | --- |
| react--render-props-pattern | `<Mutation>`, `<Query>` | "Two `<Mutation>` components inside a `<Query>` quickly become the callback pyramid" |
| vanilla--prefetch | `<link rel="prefetch">` | "Prefetch (`<link rel="prefetch">`) is a browser optimization" |
| vanilla--view-transitions | `<img>` | "the `<img>` element on each page is given the same unique `view-transition-name`" |
| vanilla--virtual-lists | `<ul>` | "a small container DOM element (e.g `<ul>`) with relative positioning" |
| vanilla--prototype-pattern | `<template>` | "[HTML `<template>` element](…/Element/template)" |
| vue--render-functions | `<div>` | "applying a `.render-card` CSS class to the parent `<div>` element" |
| vue--script-setup | `<script setup>` ×2 | "declared directly within the `<script setup>` block by using `defineProps()`" |

## What each page lost

One row per file, listing the spans that were empty and are now named. Arabic
pages and their English sources carry the same spans, so the two rows for a page
should agree.

| page | spans restored |
| --- | --- |
| react--client-side-rendering.md | `<div id="root">`, `<Suspense fallback={...}>`, `<link rel="modulepreload">`, `<link rel="preload" as="fetch">` |
| react--hooks-pattern.md | `<form action={...}>` |
| react--progressive-hydration.md | `<Suspense>` ×3, `<LazyHydrate>` |
| react--react-2026.md | `<Suspense>` ×2, `<Outlet>`, `<Route>` |
| react--react-server-components.md | `<Suspense>` ×2, `<li>` |
| react--render-props-pattern.md | `<Mutation>` ×2, `<Query>` ×2, `<FormValidator>`, `<FlatList>`, `<Droppable>`, `<Draggable>`, `<AnimatePresence>`, `<Route render={...}>`, `<Outlet />` |
| react--server-side-rendering.md | `<Suspense>` ×4 |
| react--static-rendering.md | `<Suspense>` |
| react--streaming-ssr.md | `<Suspense>` ×6, `<head>` |
| vanilla--import-on-interaction.md | `<MessageInput>` ×2, `<MessageList>`, `<EmojiPicker>` |
| vanilla--loading-sequence.md | `<link rel=preload>` ×2 |
| vanilla--module-pattern.md | `<script type="module">`, `<link rel="modulepreload">` |
| vanilla--prefetch.md | `<link rel="prefetch">` |
| vanilla--preload.md | `<link rel="preload">` ×2, `<script defer>`, `<head>`, `<body>` |
| vanilla--prototype-pattern.md | `<template>` ×5 |
| vanilla--prpl.md | `<link rel="preload">` ×2, `<link rel="prefetch">` ×2, `<link rel="modulepreload">`, `<link rel="preconnect">`, `<Suspense>`, `<img loading="lazy">`, `<iframe loading="lazy">` |
| vanilla--third-party.md | `<script>` ×2, `<head>` |
| vanilla--view-transitions.md | `<body>` ×2, `<details>`, `<img>`, `<html>` |
| vanilla--virtual-lists.md | `<ul>` |
| vue--components.md | `<h1>`, `<script setup>` |
| vue--composables.md | `<template>` ×2, `<Count>` ×2, `<script>` ×2, `<div>`, `<Width>` |
| vue--data-provider.md | `<DataProvider>` ×3, `<script>` ×2, `<slot>`, `<template>`, `<details>`, `<summary>` |
| vue--dynamic-components.md | `<component>` ×4, `<KeepAlive>` ×3, `<button />` ×2, `<component />` |
| vue--provide-inject.md | `<ChildComponent5 />` ×2, `<ChildComponent />`, `<ChildComponent2 />`, `<ChildComponent3 />`, `<ChildComponent4 />`, `<App />` |
| vue--render-functions.md | `<div>` ×4, `<header>` ×3, `<template></template>` |
| vue--renderless-components.md | `<template>` ×2, `<script>` ×2, `<slot>`, `<slot></slot>`, `<ToggleComponent>`, `<slot :checkbox="checkbox" :toggleCheckbox="toggleCheckbox"></slot>` |
| vue--script-setup.md | `<script setup>` ×17, `<template>`, `<script>`, `<style>`, `<script />` |
| vue--state-management.md | `<template>` |
| react--client-side-rendering.md | `<div id="root">`, `<Suspense fallback={...}>`, `<link rel="modulepreload">`, `<link rel="preload" as="fetch">` |
| react--hooks-pattern.md | `this` |
| react--progressive-hydration.md | `<Suspense>` ×3, `<LazyHydrate>` |
| react--react-2026.md | `<Outlet>`, `'use server'` |
| react--react-server-components.md | `<Suspense>` ×2, `<li>` |
| react--render-props-pattern.md | `<Mutation>` ×2, `<Query>` ×2, `GeolocationProvider`, `<FlatList>`, `<Droppable>`, `<Draggable>`, `<AnimatePresence>`, `<Route render={...}>`, `<Outlet />` |
| react--server-side-rendering.md | `<Suspense>` ×3, `renderToPipeableStream` |
| react--static-rendering.md | `getStaticProps` |
| react--streaming-ssr.md | `<Suspense>` ×6 |
| vanilla--import-on-interaction.md | `<MessageList>`, `<MessageInput>`, `<EmojiPicker>`, `${length} scripts loaded!` |
| vanilla--loading-sequence.md | `<link rel=preload>` ×2 |
| vanilla--module-pattern.md | `export default Foo`, `<link rel="modulepreload">` |
| vanilla--prefetch.md | `<link rel="prefetch">` |
| vanilla--preload.md | `<link rel="preload">` ×2, `<script defer>`, `<head>`, `<body>` |
| vanilla--prototype-pattern.md | `<template>` ×2, `<div class="${this.theme}">${this.label}</div>` ×2, `cloneNode(true)`, `innerHTML = "..."` |
| vanilla--prpl.md | `<link rel="preload">` ×3, `<link rel="modulepreload">`, `<link rel="prefetch">`, `<link rel="preconnect">`, `<Suspense>`, `<img loading="lazy">`, `<iframe loading="lazy">` |
| vanilla--third-party.md | `<script>` ×3 |
| vanilla--view-transitions.md | `<details>`, `<img>`, `document.startViewTransition(callback)`, `callback`, `<html>` |
| vanilla--virtual-lists.md | `<ul>` |
| vue--components.md | `<h1>`, `<h1>Hello, my name is {{ name }}</h1>` |
| vue--composables.md | `<template>` ×2, `<script>` ×2, `<div>`, `<Count>`, `<Width>`, `App` |
| vue--data-provider.md | `<script>` ×2, `fetchJoke()` ×2, `<slot>`, `<template>`, `<DataProvider>`, `<details>`, `<summary>` |
| vue--dynamic-components.md | `<component>` ×4, `tabs` ×3, `<button />` ×2, `is` |
| vue--provide-inject.md | `<ChildComponent />`, `<ChildComponent2 />`, `<ChildComponent3 />`, `<ChildComponent4 />`, `<ChildComponent5 />`, `provide()`, `inject()` |
| vue--render-functions.md | `<div>` ×4, `<header>` ×3, `<template></template>` |
| vue--renderless-components.md | `checked` ×2, `checked = !checked` ×2, `<script>`, `<slot></slot>`, `ToggleComponent`, `<slot :checkbox="checkbox" :toggleCheckbox="toggleCheckbox"></slot>` |
| vue--script-setup.md | `<script setup>` ×17, `<template>`, `<script>`, `<style>`, `<script />` |
