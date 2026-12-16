# Workbench — practical AI courses

Static PWA, no build step, no back end. Plain HTML/CSS/JS.

## Layout
- index.html, styles.css, manifest.json, sw.js (bump CACHE in sw.js on every deploy that changes cached files)
- js/store.js — progress in localStorage (export/import code for moving devices)
- js/player.js — narrated animated "video": scenes rendered as HTML, narrated with the browser's speechSynthesis, captions, measuring-tape progress bar
- js/activities.js — practice types: choice, versus, sort, match, classify, spot, build, write
- js/app.js — hash router (#/, #/c/:course, #/l/:course/:lesson/:step, #/progress, #/cert/:course)
- content/*.js — one file per course. Each lesson: video.scenes[], notes (HTML), activities[], quiz[], apply{}, watch[] (verified YouTube ids only)
- media/clips.json — optional AI clips by course or lesson id; scripts/make-clips.mjs generates them with fal.ai (costs money; run only on purpose)

## Scene types
title, points, flow, compare, term (code/prompt lines, [[highlight]]), stat, key. Every scene needs `say` (narration) and ideally `chapter`.

## Rules
- Keep it static and free to host. No API keys anywhere.
- Design: cutting-mat green, paper, tape yellow; Archivo + Atkinson Hyperlegible. No emoji, no all-caps labels, no generic AI copy.
- Only add YouTube videos whose id you have verified.
- Test on a 390px phone viewport: every scene must fit the stage.
