window.COURSES = window.COURSES || [];
COURSES.push({
  id: 'vibe-coding',
  title: 'Vibe coding: ship real apps with AI',
  short: 'Build and deploy working web apps with AI coding tools, without losing control of your code, your keys or your bill.',
  mark: 'Ship',
  color: '#2D4063',
  level: 'Beginner to intermediate, no coding background required',
  lede: 'AI can write the code. Your job is to know what you’re building, steer it in small steps, keep it secure, and ship it. These five lessons give you the mental models a developer would bring, without making you one.',
  outcomes: [
    'Explain how a web app’s front end, back end, database and hosting fit together',
    'Write a one-page spec and a project instructions file before the first prompt',
    'Work in a tight loop of small change, run, check, commit, so nothing breaks for long',
    'Keep API keys out of your code, put spending limits in place, and spot common security holes',
    'Deploy to a real URL with preview builds, environment variables and a way to roll back',
  ],
  lessons: [
    /* ---------------- 1 ---------------- */
    {
      id: 'how-apps-work',
      title: 'How a web app actually works',
      summary: 'Front end, back end, database, APIs and hosting in plain words',
      minutes: 22,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 1', title: 'How a web app actually works', sub: 'The map you need before you prompt', chapter: 'Intro',
          say: "You can ask AI to build an app without knowing how apps work. But when something breaks, and it will, you will not know where to look. This lesson gives you the map. Five parts, in plain words." },
        { type: 'flow', title: 'The five parts', chapter: 'The parts', steps: ['**Front end:** what you see and tap', '**Back end:** code on a server', '**Database:** what’s remembered', '**APIs:** other services you call', '**Hosting:** where it all lives'],
          say: "Almost every web app has five parts. The front end is what you see and tap, running in the browser. The back end is code that runs on a server, out of sight. The database remembers things between visits. APIs are other services your app calls, like an AI model or a payment provider. And hosting is where all of it lives on the internet." },
        { type: 'points', title: 'The front end runs on the visitor’s device', chapter: 'Front end', items: ['HTML is the structure, CSS the look, JavaScript the behavior', 'Anyone can read front-end code in their browser', 'So secrets never go here'],
          say: "The front end is HTML for structure, CSS for the look, and JavaScript for behavior. It is downloaded to the visitor's device and runs there. That means anyone can open the browser tools and read it. Remember this one: anything secret, like an API key, can never live in front-end code." },
        { type: 'points', title: 'The back end is where trusted work happens', chapter: 'Back end', items: ['Holds secrets like API keys', 'Checks who’s allowed to do what', 'Often “serverless functions”: small bits of code the host runs on demand'],
          say: "The back end is code that runs on a server you control. It holds secrets, talks to the database, and decides who is allowed to do what. On modern hosts like Vercel or Cloudflare, the back end is often a set of serverless functions: small pieces of code that run only when a request comes in. You do not manage a server at all." },
        { type: 'compare', title: 'Where data lives', chapter: 'Data',
          left: { label: 'In the browser', items: ['localStorage on one device', 'Gone if they clear it', 'Fine for preferences and drafts'] },
          right: { label: 'In a database', items: ['Shared across devices and users', 'Needs sign-in and access rules', 'Supabase, Firebase, Postgres, KV stores'] },
          say: "Data can live in two places. In the browser, using local storage, it stays on that one device and disappears if it is cleared. That is fine for preferences and drafts. In a database, it is shared across devices and people, but now you need sign in and rules about who can read what. Supabase, Firebase and key value stores are common choices." },
        { type: 'term', title: 'A request, start to finish', chapter: 'A request', lines: [
          { t: 'You tap “Summarize”' }, { t: '→ front end sends text to [[/api/summarize]]' }, { t: '→ back end adds the secret key, calls the AI API' }, { t: '→ AI returns a summary' }, { t: '→ back end sends it to the front end' }, { t: '→ the page shows it' } ],
          say: "Here is one request from start to finish. You tap summarize. The front end sends your text to your own back end route. The back end adds the secret API key and calls the AI service. The summary comes back, the back end passes it on, and the page shows it. The key never touched the browser. That is the pattern to ask for." },
        { type: 'key', kicker: 'Why it matters', text: 'When something breaks, ask: which of the five parts is failing? That question alone halves your debugging time.', chapter: 'Takeaway',
          say: "When something breaks, ask which of the five parts is failing. Is the page not showing? Front end. Is the request failing? Back end or API. Is the data missing? Database. Is the site down? Hosting. That one question will halve your debugging time." },
      ] },
      notes: `
<h2>The five parts</h2>
<table><tr><th>Part</th><th>What it is</th><th>Examples</th></tr>
<tr><td><b>Front end</b></td><td>What runs in the browser: HTML (structure), CSS (look), JavaScript (behavior)</td><td>React, plain HTML/JS, Tailwind</td></tr>
<tr><td><b>Back end</b></td><td>Code on a server you control. Holds secrets, enforces rules</td><td>Serverless functions on Vercel, Cloudflare Workers, Node</td></tr>
<tr><td><b>Database</b></td><td>Data remembered across visits, devices and users</td><td>Supabase (Postgres), Firebase, Cloudflare KV/D1</td></tr>
<tr><td><b>APIs</b></td><td>Other services your app calls over the internet</td><td>AI models, Stripe, Google Maps, YouTube</td></tr>
<tr><td><b>Hosting</b></td><td>Where your files and functions live, with a URL</td><td>Vercel, Cloudflare, Netlify, GitHub Pages</td></tr></table>

<h2>The rule that prevents most disasters</h2>
<div class="key">Front-end code is public. Anyone can read it in their browser. So API keys, passwords and admin logic go in the back end, stored as environment variables, never in the code you ship to the browser.</div>

<h2>Static vs dynamic</h2>
<ul>
<li><b>Static site:</b> just files (HTML, CSS, JS, images). Cheap or free to host, fast, very little can break. Many tools, calculators and portfolios can be static.</li>
<li><b>Dynamic app:</b> needs a back end, for example to call an AI with a secret key, save data for multiple users, or take payments.</li>
</ul>
<p>Start static when you can. Add a back end only for the parts that need one.</p>

<h2>A typical request</h2>
<ol>
<li>The user acts in the front end.</li>
<li>The front end calls your own route, for example <code>/api/summarize</code>.</li>
<li>Your back end checks the request, adds the secret key and calls the outside API.</li>
<li>The result returns to the front end, which shows it.</li>
</ol>

<h2>Debugging by part</h2>
<table><tr><th>Symptom</th><th>Look at</th></tr>
<tr><td>Page blank or a button does nothing</td><td>Front end: the browser console</td></tr>
<tr><td>Spinner forever, or “500 error”</td><td>Back end: your host’s function logs</td></tr>
<tr><td>“401” or “403”</td><td>Keys or permissions</td></tr>
<tr><td>Data missing or another user’s data showing</td><td>Database rules</td></tr>
<tr><td>Whole site down</td><td>Hosting and deploy status</td></tr></table>`,
      activities: [
        { kind: 'match', title: 'Match the part to the job', ask: 'Tap a job, then the part of the app that does it.',
          pairs: [
            ['Shows the button and the layout', 'Front end'],
            ['Holds the secret AI key and calls the AI', 'Back end'],
            ['Remembers each user’s saved recipes across devices', 'Database'],
            ['Charges a card', 'Payment API (Stripe)'],
            ['Gives the app a public URL', 'Hosting'],
          ] },
        { kind: 'classify', title: 'Front end or back end?', ask: 'Where should each piece live?',
          buckets: ['Front end (public)', 'Back end (private)'],
          items: [
            { text: 'The color and font of the page', bucket: 0, why: 'Visual and harmless.' },
            { text: 'Your OpenAI or Anthropic API key', bucket: 1, why: 'Anyone could copy it from the browser and spend your money.' },
            { text: 'A check that only the account owner can delete their data', bucket: 1, why: 'Front-end checks can be bypassed. Enforce permissions on the server or in database rules.' },
            { text: 'A form that checks an email has an @ before sending', bucket: 0, why: 'Good for a quick hint, but repeat important checks on the back end too.' },
            { text: 'Your Stripe secret key', bucket: 1, why: 'Only publishable keys may be public. Secret keys stay on the server.' },
            { text: 'The code that switches between light and dark mode', bucket: 0, why: 'Display logic, nothing to protect.' },
          ] },
      ],
      quiz: [
        { q: 'Why can’t an API key go in front-end JavaScript?', options: ['It makes the page slow', 'Anyone can read front-end code in their browser and copy the key', 'Browsers block keys', 'Keys only work in Python'], answer: 1, why: 'Front-end code is downloaded to every visitor. Keys there are public.' },
        { q: 'Your app shows a spinner forever after you tap Generate. Where do you look first?', options: ['The CSS file', 'The back end function logs and the browser’s network tab', 'The domain settings', 'The app icon'], answer: 1, why: 'A hanging request points to the back end or the API it calls. Logs show the error.' },
        { q: 'Which app could be fully static, with no back end?', options: ['A tip calculator', 'An app that calls an AI with your paid key', 'A multi-user chat', 'A store that takes payments'], answer: 0, why: 'A calculator needs no secrets or shared data. Everything runs in the browser.' },
      ],
      apply: {
        title: 'Draw the map of an app you want to build',
        why: 'Ten minutes of mapping now prevents the most expensive mistakes: keys in the front end, and data stored in the wrong place.',
        steps: ['Pick one app idea, or one you’ve already built.', 'List what the user sees and does (front end).', 'List anything that needs a secret, shared data or permissions (back end and database).', 'List outside services (APIs) and how each charges.', 'Decide: can this start static?'],
        prompt: "I want to build: [describe your app in 2–3 sentences].\n\nMap it into front end, back end, database, outside APIs and hosting. For each part, say what it does in my app. Flag anything that must stay secret. Tell me whether version 1 can be a static site, and the simplest free or low-cost hosting for it.",
        doneWhen: ['I have the five parts written down for my app', 'I know which parts need secrets', 'I know whether version 1 can be static'],
      },
      watch: [],
    },

    /* ---------------- 2 ---------------- */
    {
      id: 'plan-first',
      title: 'Plan before you prompt',
      summary: 'A one-page spec, a tiny first version, and a project instructions file',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 2', title: 'Plan before you prompt', sub: 'Ten minutes of planning saves ten hours of fixing', chapter: 'Intro',
          say: "The fastest way to get a messy, half-working app is to open an AI coding tool and type: build me an app that does everything. In this lesson, you will plan first. It takes ten minutes, and it changes everything that follows." },
        { type: 'points', title: 'A one-page spec answers five questions', chapter: 'The spec', items: ['Who is it for, and what problem does it solve?', 'What are the 3–5 things a user can do?', 'What data does it keep?', 'What does it look and feel like?', 'What is out of scope for now?'],
          say: "Write a one-page spec. It answers five questions. Who is it for, and what problem does it solve? What are the three to five things a user can do? What data does it keep? What should it look and feel like? And, just as important, what is out of scope for now?" },
        { type: 'compare', title: 'Version one should be small', chapter: 'Scope',
          left: { label: 'Too big', items: ['Accounts, sharing, payments, AI, dark mode, notifications', 'All at once, in one prompt'] },
          right: { label: 'Right size', items: ['One core action that works end to end', 'Saved in the browser', 'Then add one feature at a time'] },
          say: "Keep version one small. Not accounts, sharing, payments, AI and notifications all at once. Pick the one core action, make it work end to end, and save data in the browser if you can. Each extra feature you add later is a small, safe step instead of a tangle." },
        { type: 'points', title: 'Choose boring, well-known tools', chapter: 'Stack', items: ['AI knows popular tools best', 'Plain HTML/JS or React, hosted on Vercel or Cloudflare', 'Supabase for sign-in and data when you need it', 'Free tiers first'],
          say: "Choose boring, popular tools. AI has seen far more examples of popular frameworks, so it makes fewer mistakes with them. Plain HTML and JavaScript, or React, hosted on Vercel or Cloudflare, with Supabase when you need sign in and a database, covers most personal and small business apps, usually on free tiers." },
        { type: 'term', title: 'A project instructions file', chapter: 'Instructions file', lines: [
          { t: '# CLAUDE.md' }, { t: 'What this is: a recipe card app for home cooks.' }, { t: 'Stack: plain HTML/CSS/JS, Vercel functions in /api.' }, { t: '[[Rules]]' }, { t: '- Never put API keys in front-end code.' }, { t: '- Small changes. Explain the plan before editing.' }, { t: '- Run the app and check for console errors.' }, { t: 'Design: warm, minimal, no emoji, mobile first.' } ],
          say: "Then put the essentials in a project instructions file. Claude Code reads a file called CLAUDE dot M D. Other tools use AGENTS dot M D or a rules file. It says what the app is, the stack, the rules, and the design direction. The AI reads it at the start of every session, so you stop repeating yourself, and it stops drifting." },
        { type: 'flow', title: 'Your kickoff prompt', chapter: 'Kickoff', steps: ['Share the spec', 'Ask for a **plan**, not code', 'Review and trim the plan', 'Build step 1 only'],
          say: "Now the kickoff. Share the spec. Ask for a plan first, not code: the files, the steps and the order. Review it, cut anything you do not need, and then ask it to build step one only. You are the product manager. The AI is the engineer." },
        { type: 'key', kicker: 'Rule of thumb', text: 'If you can’t describe the app in two sentences, the AI can’t build it well either.', chapter: 'Takeaway',
          say: "A good rule of thumb: if you cannot describe your app in two sentences, the AI cannot build it well either. Clear thinking first, then code." },
      ] },
      notes: `
<h2>The one-page spec</h2>
<pre>Name: Stovecard
For: home cooks who follow YouTube recipes
Problem: pausing and rewinding videos to catch ingredients

Users can:
1. Paste a YouTube link
2. Get a recipe card (ingredients beside steps)
3. Scale servings
4. Save cards on this device

Data: saved cards in the browser (no accounts in v1)
Look: warm, minimal, readable from across a kitchen
Out of scope for v1: accounts, sharing, meal plans</pre>

<h2>Scope a small first version</h2>
<ul>
<li>One core action, working end to end.</li>
<li>Browser storage before a database. Add accounts only when you need cross-device data.</li>
<li>Write down what’s out of scope so you, and the AI, don’t drift.</li>
</ul>

<h2>Pick a boring stack</h2>
<table><tr><th>Need</th><th>Common free or low-cost choice</th></tr>
<tr><td>Simple pages and tools</td><td>Plain HTML, CSS, JavaScript</td></tr>
<tr><td>Larger interactive app</td><td>React (Vite or Next.js)</td></tr>
<tr><td>Hosting and back-end functions</td><td>Vercel, Cloudflare Workers</td></tr>
<tr><td>Sign-in and database</td><td>Supabase</td></tr>
<tr><td>Code history</td><td>Git and GitHub</td></tr></table>
<p>Free-tier limits and pricing change. Check each provider’s current pricing page, and set spending limits where you can.</p>

<h2>The project instructions file</h2>
<p>Claude Code reads <code>CLAUDE.md</code> in your project. Many other tools read <code>AGENTS.md</code> or a rules file. Keep it short, around 30–60 lines:</p>
<ul>
<li>What the app is and who it’s for</li>
<li>Stack and folder layout</li>
<li>Commands: how to run, test and deploy</li>
<li>Rules: security, small changes, plan first, check for errors</li>
<li>Design direction and things to avoid</li>
</ul>

<h2>The kickoff prompt</h2>
<pre>Here's my spec: [paste]. Don't write code yet.
Propose: the file structure, the build steps in order,
and anything in my spec that's unclear or risky.
Keep v1 as small as possible.</pre>`,
      activities: [
        { kind: 'spot', title: 'What’s wrong with this spec?', ask: 'A friend shared their app spec. Tap each line that will cause trouble.',
          lines: [
            { text: 'App: a budgeting tool for freelancers who get paid irregularly.', note: 'Clear audience and purpose.' },
            { text: 'Features: everything Mint did, plus AI insights, bank syncing, invoicing, taxes and a social feed.', flaw: 'Far too big for version one. Pick the single core action, like logging income and seeing a monthly average.' },
            { text: 'Users can log income and expenses and see what they can safely spend this month.', note: 'A good, focused core action.' },
            { text: 'Put the OpenAI key in app.js so the AI insights work.', flaw: 'A key in front-end code is public. It goes in a back-end function as an environment variable.' },
            { text: 'Data: we’ll figure out storage later.', flaw: 'Storage shapes the whole build. Decide now: browser storage for v1, or a database with sign-in.' },
            { text: 'Look: clean, calm, readable numbers, works on a phone first.', note: 'Specific enough to guide design.' },
            { text: 'Out of scope: (none)', flaw: 'With nothing out of scope, everything is in scope. List what v1 won’t do.' },
          ] },
        { kind: 'build', title: 'Build a kickoff prompt', ask: 'Choose the strongest option for each part of your first prompt to an AI coding tool.',
          slots: [
            { label: 'Opening', options: [
              { text: 'Build me a budgeting app.', score: 0.2, note: 'No spec, so the AI invents one.' },
              { text: 'Here’s my one-page spec for a budgeting app: [spec].', score: 1, note: 'Gives the AI your decisions instead of its guesses.' } ] },
            { label: 'What you ask for', options: [
              { text: 'Write all the code now.', score: 0.2, note: 'You can’t review a plan you never saw.' },
              { text: 'Don’t write code yet. Propose the file structure and build steps in order.', score: 1, note: 'You review the plan before anything is built.' },
              { text: 'Pick the best framework and start.', score: 0.4, note: 'Leaves a big decision to chance.' } ] },
            { label: 'Guardrails', options: [
              { text: 'Keep v1 small. Keys only in back-end functions. Flag anything unclear.', score: 1, note: 'Scope, security and a way to surface gaps.' },
              { text: 'Make it amazing.', score: 0.1, note: 'Not a guardrail.' },
              { text: 'Add as many features as possible.', score: 0, note: 'The opposite of what a first version needs.' } ] },
          ] },
      ],
      quiz: [
        { q: 'Why ask for a plan before code?', options: ['AI is slower at writing code', 'You can catch wrong assumptions and trim scope before anything is built', 'Plans are required by GitHub', 'It uses fewer words'], answer: 1, why: 'A plan is cheap to change. Code built on a wrong assumption is expensive to unwind.' },
        { q: 'What goes in CLAUDE.md or AGENTS.md?', options: ['Your API keys', 'What the app is, the stack, commands and rules the AI should always follow', 'Your full chat history', 'Every line of code'], answer: 1, why: 'It’s standing context the tool reads each session. Never put secrets in it.' },
        { q: 'Why choose a popular stack?', options: ['It’s always the fastest', 'AI tools have seen many more examples, so they make fewer mistakes', 'Popular tools never have bugs', 'It’s required for hosting'], answer: 1, why: 'More training examples means more reliable code and easier answers when you’re stuck.' },
      ],
      apply: {
        title: 'Write your spec and instructions file',
        why: 'These two files are the foundation for every session that follows. You’ll use them in the next three lessons.',
        steps: ['Write a one-page spec for your app using the five questions.', 'Cut version one down to one core action that works end to end.', 'Write a CLAUDE.md or AGENTS.md of 30–60 lines.', 'Run the kickoff prompt and review the plan. Remove anything you don’t need yet.'],
        prompt: "Here is my app idea: [2–3 sentences].\n\nInterview me with up to 6 questions, then write:\n1. A one-page spec (for, problem, 3–5 user actions, data, look and feel, out of scope)\n2. A CLAUDE.md under 60 lines with stack, commands, rules (no keys in front-end code, small changes, plan before editing, check for errors) and design direction.\nKeep version one as small as possible.",
        doneWhen: ['I have a one-page spec with an out-of-scope list', 'I have a CLAUDE.md or AGENTS.md in my project', 'I reviewed and trimmed the AI’s build plan'],
      },
    },

    /* ---------------- 3 ---------------- */
    {
      id: 'build-loop',
      title: 'The build loop',
      summary: 'Small steps, run it, read errors, commit, and keep the AI’s context clean',
      minutes: 26,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 3', title: 'The build loop', sub: 'How to stay in control while AI writes the code', chapter: 'Intro',
          say: "Here is where most vibe coding goes wrong. The AI makes twenty changes at once, something breaks, and nobody knows which change caused it. The fix is a simple loop you repeat for every feature." },
        { type: 'flow', title: 'The loop', chapter: 'The loop', steps: ['Ask for **one** change', 'Run it', 'Check it works', '**Commit** it', 'Next change'],
          say: "The loop has five steps. Ask for one change. Run the app. Check that it works, including on your phone. Commit it with git, which saves a snapshot. Then move to the next change. Small steps mean that when something breaks, you know exactly what did it, and you can go back." },
        { type: 'points', title: 'Git is your undo button', chapter: 'Git', items: ['A commit is a saved snapshot', 'Commit after every working change', 'Branches let you try things safely', 'Push to GitHub to back it all up'],
          say: "Git is your undo button. Each commit is a saved snapshot of the whole project. Commit after every change that works. Try risky changes on a branch, so the main version stays safe. And push to GitHub so it is backed up. Your AI tool can run all of these commands for you. Just ask." },
        { type: 'term', title: 'Report bugs like this', chapter: 'Bug reports', lines: [
          { t: '[[What I did]] Tapped Save on a new card' }, { t: '[[Expected]] Card appears in “Your cards”' }, { t: '[[Actual]] Nothing happens' }, { t: '[[Error]] TypeError: cards.push is not a function' }, { t: '        at save (app.js:142)' }, { t: '[[Where]] iPhone Safari, not on desktop' } ],
          say: "When something breaks, report it like a tester would. What you did. What you expected. What actually happened. The exact error message, copied from the console or the logs. And where it happens, like iPhone Safari only. That gives the AI what it needs to find the cause instead of guessing." },
        { type: 'points', title: 'Keep the context window clean', chapter: 'Context', items: ['Long sessions get slower, costlier and sloppier', 'One session per feature or bug', 'End with a short handoff summary', 'Point it at the files that matter'],
          say: "AI tools have a context window, a limit on how much they can hold in mind. Long sessions get slower, more expensive and sloppier. So start a fresh session for each feature or bug. At the end of a session, ask for a short handoff summary and save it. And point the AI at the specific files that matter, rather than the whole project." },
        { type: 'compare', title: 'When the AI goes in circles', chapter: 'Stuck',
          left: { label: 'Don’t', items: ['Say “still broken” ten times', 'Let it rewrite whole files', 'Keep stacking fixes'] },
          right: { label: 'Do', items: ['Roll back to the last good commit', 'Ask it to explain the cause before fixing', 'Ask it to add logging and test one idea'] },
          say: "Sometimes the AI goes in circles. Do not just say still broken over and over. Roll back to your last good commit. Ask it to explain the likely cause before it changes anything. Or ask it to add logging so you can see what is really happening. Evidence beats guessing." },
        { type: 'key', kicker: 'The habit', text: 'One change. Run it. Commit it. That’s the whole job.', chapter: 'Takeaway',
          say: "If you remember one thing: one change, run it, commit it. That habit is what separates people who ship from people who end up starting over." },
      ] },
      notes: `
<h2>The loop</h2>
<ol>
<li><b>Ask for one change.</b> “Add a button that scales servings.” Not five features at once.</li>
<li><b>Run it.</b> Open the app. Try it on your phone too.</li>
<li><b>Check it.</b> Does it do what you asked? Any red errors in the browser console?</li>
<li><b>Commit it.</b> Save a snapshot with a clear message.</li>
<li><b>Repeat.</b></li>
</ol>

<h2>Git in five commands</h2>
<pre>git status                  # what changed?
git add -A                  # stage everything
git commit -m "Add servings scaler"   # save a snapshot
git checkout -b try-dark-mode         # try something on a branch
git push                    # back up to GitHub</pre>
<p>You can ask your AI tool to run these. To undo uncommitted changes: “Discard my changes since the last commit.” To go back further, ask it to show the recent commits and restore a specific one.</p>

<h2>Writing a good bug report</h2>
<table><tr><th>Part</th><th>Example</th></tr>
<tr><td>What I did</td><td>Tapped Save on a new card</td></tr>
<tr><td>Expected</td><td>The card appears in Your cards</td></tr>
<tr><td>Actual</td><td>Nothing happens</td></tr>
<tr><td>Error (exact)</td><td><code>TypeError: cards.push is not a function at save (app.js:142)</code></td></tr>
<tr><td>Where</td><td>iPhone Safari only</td></tr></table>
<p>Find errors in the browser console (desktop: right-click → Inspect → Console) or in your host’s function logs.</p>

<h2>Managing context and cost</h2>
<ul>
<li>Start a new session for each feature or bug.</li>
<li>End sessions with: “Write a 10-line handoff: what we changed, what’s left, gotchas.” Save it in the repo.</li>
<li>Name the files to look at: “The bug is in <code>save()</code> in <code>app.js</code>.”</li>
<li>Use a faster, cheaper model for simple edits and a stronger one for tricky bugs and planning.</li>
</ul>

<h2>When it’s stuck</h2>
<ul>
<li>Roll back to the last working commit.</li>
<li>“Explain the three most likely causes. Don’t change code yet.”</li>
<li>“Add console logs around this function so we can see the values.”</li>
<li>Start a fresh session with the handoff summary and the exact error.</li>
</ul>`,
      activities: [
        { kind: 'sort', title: 'Put the build loop in order', ask: 'You want to add a dark mode toggle. Order the steps.',
          items: ['Create a branch called dark-mode', 'Ask the AI to add the toggle, and only the toggle', 'Run the app and test it on your phone and desktop', 'Check the browser console for errors', 'Commit with a clear message', 'Merge the branch and push to GitHub'] },
        { kind: 'choice', title: 'Third “still broken”', ask: 'You’ve told the AI the login is still broken three times. Each fix changed more files. What now?',
          options: [
            { text: 'Say “still broken, please fix” again', why: 'You’re feeding it the same lack of evidence. It will keep guessing.' },
            { text: 'Roll back to the last working commit, start a fresh session, paste the exact error, and ask for the likely causes before any code changes', correct: true, why: 'You remove the pile of guesses, clear the cluttered context, give real evidence, and make it diagnose before it edits.' },
            { text: 'Ask it to rewrite the whole app', why: 'A full rewrite trades one bug for many new ones.' },
            { text: 'Switch to a different AI tool and paste the whole project', why: 'Sometimes useful, but without rolling back and gathering the error, the new tool starts from the same mess.' },
          ] },
      ],
      quiz: [
        { q: 'What does a git commit give you?', options: ['A faster app', 'A saved snapshot you can return to', 'A deployed website', 'An API key'], answer: 1, why: 'Commits are snapshots. They’re how you undo safely.' },
        { q: 'Which bug report helps the AI most?', options: ['“It’s broken.”', '“Save doesn’t work on iPhone Safari. Expected the card to appear. Error: TypeError: cards.push is not a function at app.js:142.”', '“Fix everything.”', '“The app is bad.”'], answer: 1, why: 'What happened, what you expected, the exact error and where it occurs.' },
        { q: 'Why start a new AI session for each feature?', options: ['It’s required', 'Long sessions fill the context window and get slower, costlier and less accurate', 'It resets your code', 'Old sessions get deleted'], answer: 1, why: 'Fresh, focused context keeps quality up and cost down.' },
      ],
      apply: {
        title: 'Ship one feature using the loop',
        why: 'Doing the loop once, deliberately, makes it automatic.',
        steps: ['Pick one small feature from your spec.', 'Create a branch.', 'Ask for that single change. Run it, test it on your phone, and check the console.', 'Commit, merge and push.', 'End the session with a handoff summary saved in the repo as HANDOFF.md.'],
        prompt: "We're adding one feature: [feature].\nRead CLAUDE.md first.\n1. Create a branch named [name].\n2. Tell me your plan in 3–5 bullets and wait for my OK.\n3. Make only that change.\n4. Tell me exactly how to test it on desktop and on my phone.\nAfter I confirm it works, commit, merge, push, and write a 10-line HANDOFF.md.",
        doneWhen: ['The feature works on phone and desktop', 'It’s committed and pushed', 'HANDOFF.md is in the repo'],
      },
    },

    /* ---------------- 4 ---------------- */
    {
      id: 'security',
      title: 'Security, secrets and costs',
      summary: 'Protect your keys, your users’ data and your bill',
      minutes: 26,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 4', title: 'Security, secrets and costs', sub: 'The lesson that saves you from a surprise bill', chapter: 'Intro',
          say: "AI coding tools are good at making apps work. They are less careful about making them safe. A leaked key can cost you thousands overnight, and an open database can expose other people's data. This lesson covers the few habits that prevent almost all of it." },
        { type: 'points', title: 'Secrets: four rules', chapter: 'Secrets', items: ['Keys live in **environment variables**, not code', 'Your **.env** file is in **.gitignore**', 'Only back-end code reads secret keys', 'If a key leaks: revoke it, make a new one'],
          say: "Four rules for secrets. Keys live in environment variables, not in your code. Your local dot E N V file is listed in dot git ignore, so it never reaches GitHub. Only back-end code reads secret keys. And if a key ever leaks, do not just delete it from the code. Revoke it at the provider and create a new one, because bots scan public repos within minutes." },
        { type: 'term', title: 'Wrong vs right', chapter: 'Example', lines: [
          { t: '// app.js (runs in the browser)', dim: true }, { t: 'const key = "[[sk-live-abc123...]]"   ✗ public' }, { t: '' }, { t: '// api/summarize.js (runs on the server)', dim: true }, { t: 'const key = process.env.[[ANTHROPIC_API_KEY]]   ✓' } ],
          say: "Here is the difference. A key pasted into app dot J S is public, because that file runs in every visitor's browser. The same key read from an environment variable inside an API function stays on the server. Set the value in your host's dashboard, and mark it as a secret." },
        { type: 'points', title: 'Protect the wallet', chapter: 'Costs', items: ['Set **spending limits** and alerts with every paid API', 'Rate-limit your own endpoints', 'Cache repeat results', 'Require sign-in for expensive features'],
          say: "Next, protect your wallet. Every paid API should have a spending limit and an email alert. Rate limit your own endpoints, so one visitor cannot call your AI route ten thousand times. Cache results you have already paid for. And put expensive features behind sign in, so strangers cannot run up your bill." },
        { type: 'points', title: 'Protect the data', chapter: 'Data', items: ['Turn on database access rules (row-level security)', 'Check permissions on the server, not just in the page', 'Never trust what the browser sends', 'Collect only what you need'],
          say: "Then protect the data. If you use a database like Supabase, turn on row level security, so each user can only read their own rows. Check permissions on the server, not just by hiding a button. Never trust what the browser sends. And collect only the data you actually need." },
        { type: 'points', title: 'AI-specific risks', chapter: 'AI risks', items: ['**Prompt injection:** text that tells your AI to ignore its rules', 'Don’t let AI output run commands or SQL unchecked', 'Packages it suggests might not exist, or be malicious', 'Review what you deploy'],
          say: "AI apps add a few risks of their own. Prompt injection: a web page or document your app feeds to the AI can contain instructions like, ignore your rules. Treat AI output as untrusted, and never let it run commands or database queries unchecked. AI may also suggest packages that do not exist, or that impostors have published. Check before you install." },
        { type: 'key', kicker: 'Before every deploy', text: 'Ask your AI: “Audit this repo for exposed secrets, missing access rules and unprotected paid endpoints.”', chapter: 'Audit',
          say: "Make one habit stick. Before every deploy, ask your AI tool to audit the repo for exposed secrets, missing access rules, and paid endpoints with no limits. It takes a minute, and it catches the mistakes AI made while it was busy making things work." },
      ] },
      notes: `
<h2>Secrets checklist</h2>
<ul>
<li>Keys go in environment variables: a local <code>.env</code> file, and your host’s dashboard (marked secret).</li>
<li><code>.env</code> is listed in <code>.gitignore</code>. Commit a <code>.env.example</code> with blank values instead.</li>
<li>Only server code reads secret keys. Some keys are designed to be public (for example Stripe publishable keys, Supabase anon keys), and they only stay safe if access rules are on.</li>
<li>Leaked a key? Revoke it at the provider immediately and create a new one. Deleting it from code isn’t enough, because it’s still in git history.</li>
</ul>
<pre># .gitignore
.env
.env.local
node_modules/</pre>

<h2>Cost protection</h2>
<table><tr><th>Risk</th><th>Guard</th></tr>
<tr><td>Runaway AI or API bills</td><td>Spending limit and alerts at each provider</td></tr>
<tr><td>Someone hammering your endpoint</td><td>Rate limit per visitor (for example 5 a day), using a KV store or database</td></tr>
<tr><td>Paying twice for the same result</td><td>Cache by input</td></tr>
<tr><td>Strangers using paid features</td><td>Require sign-in, or a shared passcode for personal apps</td></tr>
<tr><td>Hosting overage</td><td>Check usage dashboards monthly; know your plan’s limits</td></tr></table>

<h2>Data protection</h2>
<ul>
<li><b>Row-level security (RLS)</b> in Supabase: a policy like “users can read rows where <code>user_id = auth.uid()</code>”. Without RLS, a public key can read the whole table.</li>
<li>Validate input on the server: type, length, allowed values.</li>
<li>Hiding a button isn’t security. Check permissions where the data changes.</li>
</ul>

<h2>AI-specific risks</h2>
<ul>
<li><b>Prompt injection:</b> content your app passes to a model can contain instructions. Keep system rules separate, limit what the model can do, and require confirmation for any action.</li>
<li><b>Unchecked output:</b> never execute model output as code, shell commands or SQL without validation.</li>
<li><b>Package hallucination:</b> check that a suggested package is real, popular and maintained before installing it.</li>
</ul>

<h2>Pre-deploy audit prompt</h2>
<pre>Audit this repo before deploy. Check for: secrets in code or git history,
.env not ignored, secret keys used in front-end code, database tables
without access rules, API routes with no rate limit or auth that call
paid services, and unvalidated input. List each finding with file and
line, its severity, and the fix. Don't change code until I approve.</pre>`,
      activities: [
        { kind: 'spot', title: 'Spot the security holes', ask: 'Here is part of an AI-generated app. Tap every line that’s a problem.',
          lines: [
            { text: '`// public/app.js`', note: 'Just a label.' },
            { text: '`const OPENAI_KEY = "sk-proj-9f2...";`', flaw: 'A secret key in a public file. Anyone can copy it and spend your money. Move it to a server function and revoke this key.' },
            { text: '`// api/generate.js`', note: 'Server code. Good place for secrets.' },
            { text: '`const key = process.env.ANTHROPIC_API_KEY;`', note: 'Correct: read from an environment variable on the server.' },
            { text: '`export default async (req) => callAI(req.body.prompt)`', flaw: 'No rate limit, sign-in or length check on a paid endpoint. Anyone could call it in a loop.' },
            { text: '`supabase.from("notes").select("*") // RLS disabled`', flaw: 'With row-level security off, every user can read every note.' },
            { text: '`.gitignore: node_modules/`', flaw: '.env isn’t listed, so your local secrets could be committed to GitHub.' },
          ] },
        { kind: 'classify', title: 'Safe to be public?', ask: 'Decide whether each item can be visible in front-end code or a public repo.',
          buckets: ['OK to be public', 'Must stay secret'],
          items: [
            { text: 'Your Anthropic or OpenAI API key', bucket: 1, why: 'Grants paid access to your account.' },
            { text: 'Your Supabase anon key, with row-level security turned on', bucket: 0, why: 'Designed to be public. Your access rules are what protect the data.' },
            { text: 'Your Stripe secret key', bucket: 1, why: 'It can move money. Only the publishable key may be public.' },
            { text: 'Your app’s name and color palette', bucket: 0, why: 'Nothing to protect.' },
            { text: 'Your database service-role key', bucket: 1, why: 'It bypasses all access rules. Server only, ever.' },
            { text: 'A .env.example file with blank values', bucket: 0, why: 'It documents which variables exist without revealing values.' },
          ] },
      ],
      quiz: [
        { q: 'You pushed a key to a public GitHub repo, then deleted it in the next commit. Are you safe?', options: ['Yes, it’s deleted', 'No. It’s still in the git history and bots may have copied it. Revoke it and make a new one', 'Only if the repo is renamed', 'Yes, if you wait a day'], answer: 1, why: 'Git history keeps old versions, and scanners find keys within minutes. Revoke and rotate.' },
        { q: 'What does row-level security do?', options: ['Makes the database faster', 'Limits which rows each user can read or change', 'Encrypts your API key', 'Backs up your data'], answer: 1, why: 'RLS policies enforce per-user access in the database itself.' },
        { q: 'Which guard stops a stranger running up your AI bill?', options: ['A nicer error page', 'A rate limit and sign-in on the paid endpoint, plus a spending limit at the provider', 'A bigger server', 'Minifying the code'], answer: 1, why: 'Limit who can call it and how often, and cap the spend at the source.' },
      ],
      apply: {
        title: 'Run a security and cost audit on your app',
        why: 'Most AI-built apps have at least one of these issues. Finding it now costs a few minutes.',
        steps: ['Run the pre-deploy audit prompt in your AI coding tool on your repo.', 'Fix the high-severity findings first, one at a time, using the build loop.', 'Set a spending limit and alert at every paid API you use.', 'Confirm .env is in .gitignore and no keys are in git history. Rotate any that were.'],
        prompt: "Audit this repo before deploy. Check for: secrets in code or git history, .env not ignored, secret keys used in front-end code, database tables without access rules, API routes with no rate limit or auth that call paid services, and unvalidated input. List each finding with file and line, its severity, and the fix. Don't change code until I approve.",
        doneWhen: ['I ran the audit and fixed every high-severity finding', 'Every paid API has a spending limit or alert', 'No secrets are in my code or git history'],
      },
    },

    /* ---------------- 5 ---------------- */
    {
      id: 'ship-it',
      title: 'Ship it',
      summary: 'Deploy to a real URL, use previews, add a domain, and know how to roll back',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 5', title: 'Ship it', sub: 'From your laptop to a link anyone can open', chapter: 'Intro',
          say: "An app on your laptop is a project. An app at a URL is a product. In this lesson, you will deploy, set up previews so you can test safely, add a domain, make it installable on a phone, and learn how to roll back when something goes wrong." },
        { type: 'flow', title: 'Git-connected deploys', chapter: 'Deploys', steps: ['Push to GitHub', 'Host builds it', 'Preview URL for branches', 'Production URL for main'],
          say: "Modern hosts like Vercel and Cloudflare connect to your GitHub repo. Every push triggers a build. A branch gets its own preview URL, so you can test a change on your phone before anyone else sees it. Merging to main updates production. You never upload files by hand." },
        { type: 'points', title: 'Environment variables on the host', chapter: 'Env vars', items: ['Add the same keys you have in .env', 'Mark them as secret', 'Redeploy after changing them', 'Separate values for preview and production if needed'],
          say: "Your local dot E N V file does not get deployed, by design. So add the same variables in your host's dashboard, marked as secrets. Redeploy after you change one, because builds read them at deploy time. If a deploy works locally but fails online, a missing environment variable is the first suspect." },
        { type: 'points', title: 'Make it feel like an app', chapter: 'PWA', items: ['A web manifest: name, icon, colors', 'A service worker for offline basics', '“Add to Home Screen” on iPhone and Android', 'Test on a real phone'],
          say: "To make it feel like a real app, turn it into a progressive web app. A small manifest file sets the name, icon and colors. A service worker caches the basics so it opens offline. Then visitors can add it to their home screen on iPhone or Android. Always test on a real phone, not just a desktop window." },
        { type: 'points', title: 'Watch it after launch', chapter: 'Monitoring', items: ['Function logs for server errors', 'Analytics for visits (privacy-friendly)', 'Usage dashboards for cost', 'A simple way for users to report bugs'],
          say: "After launch, watch it. Function logs show server errors. Privacy friendly analytics show whether anyone uses it. Usage dashboards show what it costs. And give people an easy way to report a bug, even just a mailto link. Problems you hear about are problems you can fix." },
        { type: 'compare', title: 'Something broke in production', chapter: 'Rollback',
          left: { label: 'Panic mode', items: ['Rush a fix straight to main', 'Change three things at once'] },
          right: { label: 'Calm mode', items: ['Roll back to the last good deploy (one click)', 'Reproduce it on a preview', 'Fix with the build loop, then redeploy'] },
          say: "When production breaks, do not rush a fix straight to main. Roll back to the last good deploy, which is usually one click in your host's dashboard. Your users are fine again. Then reproduce the bug on a preview, fix it with the build loop, and redeploy calmly." },
        { type: 'key', kicker: 'Course wrap-up', text: 'Map it. Plan it. Build in small steps. Lock it down. Ship it, and watch it.', chapter: 'Wrap-up',
          say: "That is the whole craft. Map the parts. Plan before you prompt. Build in small, committed steps. Lock down your keys, data and costs. Then ship it, and keep an eye on it. Finish the assignment to earn your certificate." },
      ] },
      notes: `
<h2>Deploy checklist</h2>
<ol>
<li>Code is on GitHub, with <code>.env</code> ignored.</li>
<li>Connect the repo in your host (Vercel, or Cloudflare Workers with static assets).</li>
<li>Set the build command and output folder, or “none” for a plain static site.</li>
<li>Add environment variables, marked secret.</li>
<li>Deploy, open the URL on your phone, and test the core action.</li>
<li>Check the function logs for errors.</li>
</ol>

<h2>Previews and production</h2>
<ul>
<li>Each branch or pull request gets a preview URL. Test there first.</li>
<li>Merging to <code>main</code> updates production.</li>
<li>Keep production boring: only merge what you’ve tested on a preview.</li>
</ul>

<h2>Custom domains</h2>
<p>Buy a domain from any registrar, add it in your host’s dashboard, and follow its DNS instructions (usually a CNAME or A record). HTTPS is set up automatically. DNS changes can take minutes to hours.</p>

<h2>Make it a PWA</h2>
<pre>// manifest.json
{ "name": "Stovecard", "short_name": "Stovecard",
  "start_url": "/", "display": "standalone",
  "background_color": "#ffffff", "theme_color": "#1b2326",
  "icons": [{ "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
            { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }] }</pre>
<p>Link it in your HTML head, add an apple-touch-icon for iPhone, and register a service worker that caches your core files. When you change cached files, bump the cache version so users get updates.</p>

<h2>After launch</h2>
<table><tr><th>Watch</th><th>Where</th></tr>
<tr><td>Server errors</td><td>Host function logs</td></tr>
<tr><td>Front-end errors</td><td>Browser console; optionally an error tracker</td></tr>
<tr><td>Usage</td><td>Privacy-friendly analytics</td></tr>
<tr><td>Cost</td><td>Host and API usage dashboards</td></tr></table>

<h2>Rolling back</h2>
<p>Both Vercel and Cloudflare keep previous deployments. Promote or roll back to the last good one from the dashboard, then fix the bug on a preview.</p>`,
      activities: [
        { kind: 'sort', title: 'Order the first deploy', ask: 'Put the steps for deploying a new app in order.',
          items: ['Push the project to a GitHub repo with .env ignored', 'Import the repo into your host', 'Add environment variables in the host dashboard, marked secret', 'Deploy and open the URL on your phone', 'Test the core action and check function logs', 'Add a custom domain'] },
        { kind: 'choice', title: 'Works locally, fails online', ask: 'Your AI summarize feature works on your laptop. On the deployed site, it returns “500 Internal Server Error”. What do you check first?',
          options: [
            { text: 'Rewrite the feature with a different AI model', why: 'Nothing suggests the model is the problem.' },
            { text: 'The host’s function logs, and whether the API key environment variable is set in the dashboard', correct: true, why: 'The most common cause: your local .env isn’t deployed, so the server has no key. The logs will confirm it.' },
            { text: 'The CSS', why: 'Styling can’t cause a server error.' },
            { text: 'Buy a custom domain', why: 'Unrelated to a server error.' },
          ] },
      ],
      quiz: [
        { q: 'What is a preview deployment for?', options: ['Showing ads', 'Testing a branch at its own URL before it reaches production', 'Making the app faster', 'Hiding the app from search'], answer: 1, why: 'Previews let you check changes on real devices without touching production.' },
        { q: 'Production broke after a deploy. What’s the calm first move?', options: ['Push a quick fix straight to main', 'Roll back to the last good deployment', 'Delete the project', 'Turn off the domain'], answer: 1, why: 'Rolling back restores users immediately. Then fix properly on a preview.' },
        { q: 'Users still see the old version of your PWA after you deploy. Likely cause?', options: ['The domain expired', 'The service worker is serving cached files. Bump the cache version', 'GitHub is down', 'The manifest name is too long'], answer: 1, why: 'Service workers cache aggressively. A new cache name makes clients fetch fresh files.' },
      ],
      apply: {
        title: 'Deploy your app and share the link',
        why: 'Shipping is the skill. A live link you can open on your phone is the finish line for this course.',
        steps: ['Deploy your app from GitHub to Vercel or Cloudflare.', 'Add your environment variables as secrets.', 'Add a manifest and icon so it installs to your home screen.', 'Test the core action on a real phone, and check the logs.', 'Make one change on a branch, test its preview, then merge.', 'Share the link with one person and ask for one piece of feedback.'],
        prompt: "Help me deploy this app to [Vercel / Cloudflare]. Read CLAUDE.md first.\nGive me numbered, click-by-click steps for: connecting the GitHub repo, build settings, adding environment variables as secrets, and testing on my phone.\nThen add a manifest.json, icons and a simple service worker so it installs as a PWA, and tell me how to bump the cache version on future deploys.",
        doneWhen: ['My app is live at a public URL', 'It installs to my phone’s home screen', 'I tested one change on a preview before merging', 'Someone else has used it'],
      },
    },
  ],
});
