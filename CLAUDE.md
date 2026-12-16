# Workbench — practical AI courses

Static PWA, no build step, no back end. Plain HTML/CSS/JS. Clean academic course-platform layout (catalog → course page → learning view).

## Layout
- index.html, styles.css, manifest.json, sw.js (bump CACHE on every deploy that changes cached files)
- content/course-*.js — base lessons per course: notes (HTML), activities, quiz, apply (assignment), watch (verified YouTube ids)
- content/plus-*.js — deeper material per course: subtitle, about, skills, case study, welcome video, per-module objectives, 2 videos, caseNote (added to the reading), quizExtra, final project
- js/catalog.js — merges both into course → modules → items (video, reading, practice, quiz, assignment, project)
- js/player.js — slide video synced to narration audio in media/audio/<course>--<video>.mp3 with sentence timings in .json; captions + clickable transcript. Falls back to silent captions if audio is missing.
- js/activities.js — practice types: choice, versus, sort, match, classify, spot, build, write
- js/store.js — progress, notes, bookmarks and review deck in localStorage (key workbench.v2); merge() combines devices without losing work
- js/app.js — hash router: #/, #/course/:id, #/learn/:course/:itemId, #/learning, #/cert/:id, #/listen/:course, #/prompts, #/review, #/notes, #/account
- js/features.js — listen mode (audio playlist, lock-screen controls via Media Session, sleep timer), prompt library (collected from assignments, projects, reading templates), spaced review (quiz questions resurface at 1/3/7/16/35 days), notes (timestamped on videos, quotes on readings) and bookmarks, account page
- js/sync.js — optional email sign-in (Supabase Auth, magic link) and progress sync to table public.wb_progress (one jsonb row per user, RLS: own row only) in the shared "Nikki's Ventures" Supabase project. Publishable key only; never put the service-role key here.

## Narration audio
Generated offline with the free Kokoro TTS model (voice af_heart). Change a video's `say` text → regenerate that video's mp3 + json, or the player falls back to silent captions (scene counts must match).

## Rules
- Free to host, no API keys anywhere.
- Case studies are fictional and labeled as such. No fake reviews, ratings or enrollment numbers.
- Only add YouTube links whose id you have verified.
- Test on a 390px phone viewport: every slide must fit the stage.
