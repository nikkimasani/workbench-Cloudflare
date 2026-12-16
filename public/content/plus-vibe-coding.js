window.COURSE_PLUS = window.COURSE_PLUS || {};
COURSE_PLUS['vibe-coding'] = {
  subtitle: 'Build and deploy a real web app with AI coding tools, without losing control of your code, your keys or your bill.',
  hours: 7,
  about: `<p>AI coding tools can write an app in an afternoon. What they don’t do is decide what to build, notice when they’ve made a security mistake, or keep a project from turning into a tangle. That part is your job, and it’s learnable without becoming a programmer.</p>
<p>In this course you’ll learn the mental models a developer brings: how the parts of a web app fit together, how to plan before you prompt, how to work in small safe steps with git, how to protect secrets and data, and how to ship to a real URL with a way to roll back.</p>
<p>You’ll follow one first-time builder from idea to launch, and by the final project you’ll have shipped and audited an app of your own.</p>`,
  skills: ['Web app architecture', 'Claude Code', 'Git and GitHub', 'Writing specs', 'Debugging', 'App security', 'Deployment (Vercel, Cloudflare)'],
  prereqs: 'No coding background. A GitHub account and access to an AI coding tool (Claude Code, Cursor, Copilot or similar).',
  case: {
    name: 'Shiftboard at Gulf Coast Food Bank',
    person: 'Priya Nair, volunteer coordinator',
    html: `<p><b>Priya Nair</b> coordinates about 300 volunteers at a regional food bank. Shift sign-ups run on a shared spreadsheet that breaks every Saturday: double bookings, deleted rows, and phone numbers visible to anyone with the link.</p>
<p>She has no budget for software and no developers, so she decides to build <b>Shiftboard</b>, a simple volunteer sign-up app, with an AI coding tool.</p>
<p>Across the course you’ll see her plan it, build it in small steps, make (and fix) a real security mistake, and launch it to volunteers.</p>
<p class="fine">Priya, Shiftboard and the food bank are fictional, based on common first-app projects.</p>`,
  },
  welcome: {
    id: 'welcome', title: 'Welcome to vibe coding',
    scenes: [
      { type: 'title', kicker: 'Course introduction', title: 'Vibe coding: ship real apps with AI', sub: 'Workbench', chapter: 'Welcome',
        say: "Welcome. In this course, you're going to build and ship a real web app with AI tools, and more importantly, stay in control of it while you do." },
      { type: 'case', name: 'Priya Nair', role: 'Volunteer coordinator, Gulf Coast Food Bank', bullets: ['300 volunteers, one fragile spreadsheet', 'No budget, no developers', 'Building “Shiftboard” with AI'], chapter: 'Meet Priya',
        say: "You'll follow Priya Nair. She coordinates about three hundred volunteers at a food bank, and shift sign ups run on a shared spreadsheet that breaks every Saturday. Double bookings, deleted rows, and phone numbers visible to anyone with the link. She has no budget and no developers. So she's going to build an app called Shiftboard, with AI doing the typing." },
      { type: 'modules', title: 'Five modules', items: ['How a web app works', 'Plan before you prompt', 'The build loop', 'Security, secrets and costs', 'Ship it'], chapter: 'The modules',
        say: "Here's the path. First, how a web app actually works, so you know where to look when something breaks. Then planning, because the plan decides how messy the build gets. Then the build loop, the habit that keeps you in control. Then security and costs, the lesson that saves you from a surprise bill. And finally, shipping it to a real link." },
      { type: 'key', kicker: 'The mindset', text: 'The AI is the engineer. You’re the product manager, the tester and the security reviewer.', chapter: 'The mindset',
        say: "One mindset shift before we start. The AI is the engineer. You are the product manager, the tester, and the security reviewer. You decide what to build, you check that it works, and you make sure it's safe. Everything in this course is about doing those three jobs well." },
      { type: 'key', kicker: 'Before you start', text: 'Pick one small app you actually want. You’ll build it as you go.', chapter: 'Before you start',
        say: "Before the first module, pick one small app you actually want to exist. A tracker, a sign up page, a tool for your team. Keep it small. You'll plan it in module two, build it in module three, lock it down in module four, and ship it in module five." },
    ],
  },
  modules: {
    'how-apps-work': {
      title: 'How a web app works',
      objectives: ['Name the five parts of a web app and what each does', 'Explain why secrets can never live in front-end code', 'Choose between browser storage and a database', 'Use symptoms to find which part is failing'],
      videos: [
        { id: 'five-parts', title: 'The five parts of a web app', scenes: [
          { type: 'title', kicker: 'Module 1', title: 'The five parts of a web app', sub: 'The map you need before you prompt', chapter: 'Intro',
            say: "You can ask an AI to build an app without knowing how apps work. But when something breaks, and it will, you won't know where to look. So let's draw the map first. There are five parts." },
          { type: 'flow', title: 'Five parts', steps: ['**Front end:** what you see', '**Back end:** trusted code', '**Database:** memory', '**APIs:** outside services', '**Hosting:** where it lives'], chapter: 'The parts',
            say: "The front end is what people see and tap, running in their browser. The back end is code on a server you control. The database remembers things between visits. APIs are outside services your app calls, like an AI model, a map, or a payment provider. And hosting is where it all lives, with a web address." },
          { type: 'points', title: 'The front end is public', items: ['HTML, CSS and JavaScript', 'Downloaded to every visitor’s device', 'Anyone can read it, so no secrets here'], chapter: 'Front end',
            say: "The front end is HTML for structure, CSS for the look, and JavaScript for behavior. It gets downloaded to every visitor's device and runs there. That means anyone can open their browser's tools and read it. Remember that, because it's the root of the most common and most expensive mistake in this course." },
          { type: 'points', title: 'The back end is where trust lives', items: ['Holds secret keys', 'Checks who’s allowed to do what', 'Often serverless functions on Vercel or Cloudflare'], chapter: 'Back end',
            say: "The back end is where trusted work happens. It holds secret keys, talks to the database, and decides who's allowed to do what. On hosts like Vercel or Cloudflare, it's usually a handful of serverless functions, small pieces of code that run only when a request comes in. You never manage a server yourself." },
          { type: 'compare', title: 'Where Shiftboard’s data lives', left: { label: 'Browser storage', items: ['One device only', 'Fine for “remember my name”', 'No good for shared sign-ups'] }, right: { label: 'Database', items: ['Every volunteer sees open shifts', 'Needs sign-in and access rules', 'Priya picks Supabase (free tier)'] }, chapter: 'Data',
            say: "Data can live in the browser, or in a database. Browser storage stays on one device, which is fine for remembering someone's name, but useless for shift sign ups, where everyone needs to see the same open shifts. So Priya needs a database, which also means sign in and access rules. She picks Supabase, which has a free tier." },
        ] },
        { id: 'request', title: 'Following a request, and debugging by part', scenes: [
          { type: 'term', title: 'One sign-up, start to finish', lines: [
            { t: 'Volunteer taps “Take this shift”' }, { t: '→ front end sends the shift id to [[Supabase]]' }, { t: '→ access rules check: signed in? shift open?' }, { t: '→ database saves the sign-up' }, { t: '→ page shows “You’re on Saturday 9–12”' } ], chapter: 'A request',
            say: "Let's follow one request through Shiftboard. A volunteer taps take this shift. The front end sends the shift's ID to the database. The database's access rules check: are they signed in, and is the shift still open? If so, it saves the sign up, and the page confirms it. Every app you build will have dozens of little journeys like this one." },
          { type: 'points', title: 'If an AI call is involved', items: ['Front end calls your own route, like /api/summary', 'Your back end adds the secret key', 'The key never touches the browser'], chapter: 'Calling an AI',
            say: "If your app calls an AI service, there's one extra hop. The front end calls your own back end route. The back end adds the secret API key and calls the AI. The result comes back the same way. The key never touches the browser. When you prompt your coding tool, ask for exactly this pattern by name." },
          { type: 'compare', title: 'Symptom → where to look', left: { label: 'Symptom', items: ['Button does nothing', 'Spinner forever, “500 error”', '“401” or “403”', 'Someone else’s data shows'] }, right: { label: 'Look at', items: ['Browser console (front end)', 'Function logs (back end)', 'Keys or permissions', 'Database access rules'] }, chapter: 'Debugging',
            say: "Now, the payoff for knowing the map. When something breaks, the symptom tells you where to look. A button that does nothing: check the browser console. A spinner that never ends, or a five hundred error: check your host's function logs. A four oh one or four oh three: it's keys or permissions. And if someone sees another person's data, it's your database access rules." },
          { type: 'case', name: 'Priya’s first bug', role: 'Shifts wouldn’t save', bullets: ['Tapped “Take this shift”: nothing happened', 'Console: “new row violates row-level security policy”', 'Fix: a rule letting signed-in volunteers insert their own sign-ups'], chapter: 'Priya’s first bug',
            say: "Priya's first real bug: tapping take this shift did nothing. Instead of telling the AI it's broken, she opened the browser console and found the error: new row violates row level security policy. That pointed straight at the database rules. One new rule, letting signed in volunteers add their own sign ups, and it worked." },
          { type: 'key', kicker: 'The takeaway', text: 'When it breaks, first ask: which of the five parts is failing?', chapter: 'Takeaway',
            say: "So the habit to build: when something breaks, first ask which of the five parts is failing. That one question, plus the exact error message, will halve your debugging time, and make your AI tool dramatically more useful." },
        ] },
      ],
      caseNote: `<h2>Case study: Shiftboard’s map</h2>
<table><tr><th>Part</th><th>Shiftboard</th></tr>
<tr><td>Front end</td><td>Shift list, “Take this shift” button, “My shifts” page</td></tr>
<tr><td>Back end</td><td>One function that emails a reminder the day before a shift</td></tr>
<tr><td>Database</td><td>Supabase: <code>shifts</code>, <code>signups</code>, <code>volunteers</code> tables</td></tr>
<tr><td>APIs</td><td>Supabase Auth (email links), an email service for reminders</td></tr>
<tr><td>Hosting</td><td>Vercel, free tier</td></tr></table>
<p>Priya wrote this table before her first prompt. It took ten minutes and answered half the questions her AI tool would otherwise have guessed at.</p>`,
      quizExtra: [
        { q: 'Shiftboard volunteers report seeing other volunteers’ phone numbers. Where’s the problem most likely?', options: ['The CSS', 'The database access rules', 'The domain', 'The app icon'], answer: 1, why: 'Data showing to the wrong person is an access-rule problem in the database (or a back end that skips checks).' },
        { q: 'Why does Priya need a database instead of browser storage?', options: ['Databases are faster', 'Every volunteer must see the same shared list of open shifts', 'Browser storage is illegal', 'Vercel requires one'], answer: 1, why: 'Shared data across people and devices needs a database. Browser storage stays on one device.' },
      ],
    },

    'plan-first': {
      title: 'Plan before you prompt',
      objectives: ['Write a one-page spec with an out-of-scope list', 'Cut version one to a single core action', 'Choose a well-known, low-cost stack', 'Write a CLAUDE.md or AGENTS.md and a plan-first kickoff prompt'],
      videos: [
        { id: 'spec', title: 'Writing a one-page spec', scenes: [
          { type: 'title', kicker: 'Module 2', title: 'Writing a one-page spec', sub: 'Ten minutes that save ten hours', chapter: 'Intro',
            say: "The fastest way to get a messy, half working app is to open a coding tool and type: build me an app that does everything. Planning first takes ten minutes, and it changes everything that comes after." },
          { type: 'points', title: 'Five questions', items: ['Who is it for, and what problem does it solve?', 'What are the 3–5 things a user can do?', 'What data does it keep?', 'What should it look and feel like?', 'What’s out of scope for now?'], chapter: 'The spec',
            say: "A one page spec answers five questions. Who is it for, and what problem does it solve? What are the three to five things a user can actually do? What data does it keep? What should it look and feel like? And the one people skip: what's out of scope, for now?" },
          { type: 'case', name: 'Priya’s first draft', role: 'Version 1 wishlist', bullets: ['Sign-ups, reminders, hours tracking', 'Waivers, team chat, a donor portal', 'Reports for the board'], chapter: 'Priya’s wishlist',
            say: "Priya's first draft listed everything she'd ever wanted. Sign ups, reminders, volunteer hours, waivers, a team chat, a donor portal, and board reports. Every one of those is reasonable. All of them at once is how projects stall." },
          { type: 'compare', title: 'Cut to one core action', left: { label: 'Later', items: ['Hours tracking', 'Waivers', 'Team chat', 'Donor portal', 'Board reports'] }, right: { label: 'Version 1', items: ['See open shifts', 'Take a shift', 'See my shifts', 'Cancel a shift', 'Coordinator adds shifts'] }, chapter: 'Scope',
            say: "So she cut. Version one: see open shifts, take one, see my shifts, cancel one, and let the coordinator add new shifts. That's it. Everything else moved to a later list, which went in the spec under out of scope. Now the AI, and Priya, both know where the edges are." },
          { type: 'points', title: 'Choose boring tools', items: ['AI has seen popular tools most', 'Plain HTML/JS or React', 'Vercel or Cloudflare for hosting', 'Supabase for sign-in and data', 'Free tiers first'], chapter: 'Stack',
            say: "Then pick boring, popular tools. AI has seen far more examples of popular frameworks, so it makes fewer mistakes with them. Plain HTML and JavaScript, or React, hosted on Vercel or Cloudflare, with Supabase for sign in and data, covers most first apps, usually on free tiers. Check each provider's current pricing, and set spending limits where you can." },
        ] },
        { id: 'kickoff', title: 'Instructions files and the kickoff prompt', scenes: [
          { type: 'term', title: 'A project instructions file', lines: [
            { t: '# CLAUDE.md' }, { t: 'Shiftboard: volunteer shift sign-ups for a food bank.' }, { t: 'Stack: React + Vite, Supabase, deployed on Vercel.' }, { t: '[[Rules]]' }, { t: '- Never put secret keys in front-end code.' }, { t: '- Every table has row-level security.' }, { t: '- Plan first, then small changes. Check the console.' }, { t: 'Design: large tap targets; many volunteers are 60+.' } ], chapter: 'CLAUDE.md',
            say: "Next, put the essentials in a project instructions file. Claude Code reads a file called Claude dot M D, and many other tools read agents dot M D. Priya's says what the app is, the stack, the rules, and one design note: large tap targets, because many volunteers are over sixty. The tool reads it at the start of every session, so it stops drifting, and she stops repeating herself." },
          { type: 'points', title: 'What goes in it', items: ['What the app is, and for whom', 'Stack and folder layout', 'How to run, test and deploy', 'Rules: security, small steps, plan first', 'Design direction'], chapter: 'What goes in',
            say: "Keep it short, thirty to sixty lines. What the app is, and who it's for. The stack and folder layout. The commands to run, test and deploy. Your rules, especially about secrets and small steps. And the design direction. Never put actual keys in it." },
          { type: 'flow', title: 'The kickoff', steps: ['Share the spec', 'Ask for a **plan**, not code', 'Trim the plan', 'Build step 1 only'], chapter: 'Kickoff',
            say: "Now the kickoff prompt. Share the spec, and ask for a plan, not code. The files, the steps, and the order. Review it, and cut anything you don't need yet. Then ask it to build step one, and only step one." },
          { type: 'case', name: 'What the plan caught', role: 'Priya’s kickoff', bullets: ['AI proposed 9 build steps', 'It asked: can two people take the last spot at once?', 'Priya added a rule: a shift can’t go over capacity'], chapter: 'What the plan caught',
            say: "When Priya asked for a plan, the AI proposed nine steps, and asked a question she hadn't considered: what happens if two people take the last spot at the same moment? That became a database rule before a single line of code existed. That's the value of plan first. Problems are cheap to fix on paper." },
          { type: 'key', kicker: 'Rule of thumb', text: 'If you can’t describe the app in two sentences, the AI can’t build it well either.', chapter: 'Takeaway',
            say: "One rule of thumb to end on. If you can't describe your app in two sentences, the AI can't build it well either. Clear thinking first, then code. Your assignment is to write your spec and your instructions file." },
        ] },
      ],
      caseNote: `<h2>Case study: Shiftboard’s spec</h2>
<pre>Shiftboard
For: food bank volunteers (many 60+) and one coordinator
Problem: the shared sign-up sheet double-books, loses rows and exposes phone numbers

Volunteers can: see open shifts · take a shift · see my shifts · cancel
Coordinator can: add and edit shifts · see who's signed up

Data: volunteers (name, email, phone), shifts (date, time, role, capacity), signups
Look: calm, high contrast, large tap targets, works on any phone
Out of scope for v1: hours tracking, waivers, chat, donor portal, board reports</pre>
<p>The capacity rule (“a shift can’t go over capacity, even if two people tap at once”) was added after the AI’s planning question, before any code was written.</p>`,
      quizExtra: [
        { q: 'Why did Priya put “many volunteers are 60+” in her instructions file?', options: ['It’s required', 'It’s a design constraint the AI should apply to every screen', 'To set the database size', 'For security'], answer: 1, why: 'Standing context like the audience shapes every design decision without repeating it in each prompt.' },
        { q: 'The AI’s plan asked what happens if two people take the last spot at once. Why is catching this in planning valuable?', options: ['It isn’t, fix it later', 'A rule added before coding is far cheaper than untangling double-bookings after launch', 'It makes the plan longer', 'It speeds up hosting'], answer: 1, why: 'Design problems are cheapest to fix before code exists.' },
      ],
    },

    'build-loop': {
      title: 'The build loop',
      objectives: ['Work in a loop of one change, run, check, commit', 'Use git commits and branches as save points', 'Write bug reports with the exact error', 'Keep AI sessions focused and recover when the AI goes in circles'],
      videos: [
        { id: 'loop', title: 'One change, run it, commit it', scenes: [
          { type: 'title', kicker: 'Module 3', title: 'One change, run it, commit it', sub: 'How to stay in control while AI writes the code', chapter: 'Intro',
            say: "Here's where most vibe coding goes wrong. The AI makes twenty changes at once, something breaks, and nobody knows which change did it. The fix is a simple loop you repeat for every feature." },
          { type: 'flow', title: 'The loop', steps: ['Ask for **one** change', 'Run it', 'Check it, on your phone too', '**Commit**', 'Next'], chapter: 'The loop',
            say: "Ask for one change. Run the app. Check that it works, on your phone too, not just your laptop. Commit it with git, which saves a snapshot. Then move to the next change. When every step is small, a break is easy to find, and easy to undo." },
          { type: 'points', title: 'Git is your undo button', items: ['A commit is a saved snapshot', 'Commit after every working change', 'Try risky things on a branch', 'Push to GitHub as a backup'], chapter: 'Git',
            say: "Git is your undo button. Every commit is a saved snapshot of the whole project. Commit after every change that works. Try risky ideas on a branch, so the main version stays safe. And push to GitHub, so it's all backed up. You don't have to memorize commands. Your AI tool can run them. Just ask." },
          { type: 'case', name: 'Priya’s week one', role: 'One feature a night', bullets: ['Mon: shift list · Tue: sign-in · Wed: take a shift', 'Thu: my shifts · Fri: cancel', '23 commits, nothing ever broken for more than an hour'], chapter: 'Priya’s week',
            say: "Priya built one feature a night. Monday the shift list, Tuesday sign in, Wednesday taking a shift, Thursday my shifts, Friday cancel. Twenty three commits that week. When Thursday's change broke the shift list, she rolled back one commit and tried again. Nothing was ever broken for more than an hour." },
          { type: 'key', kicker: 'The habit', text: 'One change. Run it. Commit it. That’s the whole job.', chapter: 'Takeaway',
            say: "If you remember one thing from this module, make it this. One change. Run it. Commit it. That habit is what separates people who ship from people who end up starting over." },
        ] },
        { id: 'unstuck', title: 'Bug reports, context, and getting unstuck', scenes: [
          { type: 'term', title: 'Report bugs like a tester', lines: [
            { t: '[[Did]] Tapped Cancel on a Saturday shift' }, { t: '[[Expected]] Shift disappears from My shifts' }, { t: '[[Actual]] It stays; refresh shows it gone' }, { t: '[[Error]] none in console' }, { t: '[[Where]] iPhone Safari and Chrome desktop' } ], chapter: 'Bug reports',
            say: "When something breaks, report it the way a tester would. What you did. What you expected. What actually happened. The exact error, copied from the console or logs, or none if there isn't one. And where it happens. Priya's report on her cancel bug was five lines, and the AI found the cause in one try: the page wasn't refreshing its list after the change." },
          { type: 'points', title: 'Keep the context clean', items: ['Long sessions get slower, costlier and sloppier', 'One session per feature or bug', 'End with a 10-line handoff note', 'Point it at the files that matter'], chapter: 'Context',
            say: "AI tools have a context window, a limit on how much they can hold in mind at once. Long sessions get slower, more expensive and sloppier. So start a fresh session for each feature or bug. End each session by asking for a ten line handoff note, and save it in the project. And point the AI at the specific files that matter." },
          { type: 'compare', title: 'When the AI goes in circles', left: { label: 'Don’t', items: ['Say “still broken” again', 'Let it rewrite whole files', 'Stack fix on fix'] }, right: { label: 'Do', items: ['Roll back to the last good commit', 'Ask for likely causes, no code yet', 'Add logging and test one idea'] }, chapter: 'Getting unstuck',
            say: "Sometimes it goes in circles. Don't say still broken for the fifth time. Roll back to your last good commit. Start a fresh session. Ask for the three most likely causes, without changing code yet. Or ask it to add logging, so you can see what's actually happening. Evidence beats guessing." },
          { type: 'points', title: 'Pick the model for the job', items: ['Fast, cheaper model: small edits, copy changes', 'Strongest model: planning, tricky bugs, security review', 'Watch your usage page weekly'], chapter: 'Models and cost',
            say: "And choose the model for the job. A faster, cheaper model is fine for small edits and copy changes. Save the strongest model for planning, tricky bugs, and security reviews. Check your usage page weekly, so the bill never surprises you." },
          { type: 'key', kicker: 'Assignment', text: 'Ship one feature using the loop, and end with a handoff note.', chapter: 'Assignment',
            say: "For your assignment, ship one feature from your spec using the full loop, on a branch, tested on your phone, committed and pushed, and finish the session with a handoff note. It'll feel slow the first time. By the third feature, it'll feel like the only sane way to work." },
        ] },
      ],
      caseNote: `<h2>Case study: Priya’s handoff note</h2>
<pre>HANDOFF — Thu
Done: "My shifts" page lists the volunteer's upcoming signups (MyShifts.jsx).
Fixed: shift list broke after adding a join; rolled back, redid with a view.
Left: cancel button (Fri). Needs RLS delete policy: own signups only.
Gotchas: Supabase dates are UTC; display in America/Chicago.
Test: sign in as test volunteer, take Sat 9–12, check My shifts on phone.</pre>
<p>Friday’s session started with “Read HANDOFF.md and CLAUDE.md, then plan the cancel feature.” It needed no other background.</p>`,
      quizExtra: [
        { q: 'Priya’s Thursday change broke the shift list. What was the fastest safe fix?', options: ['Ask the AI to rewrite the app', 'Roll back one commit, then redo the change differently', 'Delete the database', 'Ignore it until launch'], answer: 1, why: 'Small commits mean you can return to the last working state in seconds.' },
        { q: 'What belongs in a handoff note?', options: ['Your API keys', 'What changed, what’s left, gotchas and how to test', 'The entire chat history', 'Only the date'], answer: 1, why: 'A short note lets the next session start focused without dragging old context along.' },
      ],
    },

    security: {
      title: 'Security, secrets and costs',
      objectives: ['Keep keys in environment variables and out of git', 'Know which keys may be public and which never can', 'Turn on and test database access rules', 'Protect paid endpoints with limits, and audit before deploy'],
      videos: [
        { id: 'private-keys', title: 'Keeping secrets secret', scenes: [
          { type: 'title', kicker: 'Module 4', title: 'Keeping secrets secret', sub: 'The lesson that saves you from a surprise bill', chapter: 'Intro',
            say: "AI tools are very good at making apps work. They're much less careful about making them safe. A leaked key can cost thousands overnight. An open database can expose people's personal information. The good news: a handful of habits prevents almost all of it." },
          { type: 'points', title: 'Four rules for secrets', items: ['Keys live in **environment variables**', 'Your **.env** file is in **.gitignore**', 'Only back-end code reads secret keys', 'Leaked? **Revoke and replace** it'], chapter: 'Four rules',
            say: "Four rules. Keys live in environment variables, never typed into code. Your local dot env file is listed in dot git ignore, so it never reaches GitHub. Only back end code reads secret keys. And if a key ever leaks, deleting it from the code isn't enough. Revoke it at the provider and make a new one, because bots scan public code within minutes." },
          { type: 'term', title: 'Wrong vs right', lines: [
            { t: '// src/App.jsx (runs in the browser)', dim: true }, { t: 'const key = "[[sk-live-...]]"   ✗ public' }, { t: '' }, { t: '// api/remind.js (runs on the server)', dim: true }, { t: 'const key = process.env.[[EMAIL_API_KEY]]   ✓' } ], chapter: 'Example',
            say: "Here's the difference. A key pasted into a front end file is public, because that file runs in every visitor's browser. The same key read from an environment variable inside a server function stays private. You set the value in your host's dashboard, and mark it as a secret." },
          { type: 'compare', title: 'Public by design vs never public', left: { label: 'Never public', items: ['AI API keys', 'Stripe secret key', 'Database service-role key', 'Email service key'] }, right: { label: 'Public by design', items: ['Supabase anon key (with RLS on)', 'Stripe publishable key', 'Map keys locked to your domain'] }, chapter: 'Which keys',
            say: "Some keys are designed to be public, which confuses people. Supabase's anon key, Stripe's publishable key, and map keys locked to your domain can safely sit in front end code, but only because the real protection is elsewhere, like database rules. AI keys, Stripe secret keys, database service role keys and email keys must never be public." },
          { type: 'case', name: 'Priya’s close call', role: 'Day 9', bullets: ['AI put the email-service key in a front-end file “to test reminders”', 'Her pre-commit audit flagged it', 'She moved it to a server function and rotated the key'], chapter: 'Priya’s close call',
            say: "Priya had a close call on day nine. While adding reminder emails, the AI put the email service key straight into a front end file, quote, just for testing. Her habit of running a security audit before every commit caught it. She moved the call into a server function and rotated the key anyway, just in case. Five minutes, instead of a very bad week." },
        ] },
        { id: 'data-bill', title: 'Protecting your data and your bill', scenes: [
          { type: 'points', title: 'Protect the data', items: ['Turn on **row-level security** for every table', 'Each user reads and writes only their rows', 'Check permissions on the server, not by hiding buttons', 'Collect only what you need'], chapter: 'Data',
            say: "Next, protect the data. If you use Supabase, turn on row level security for every table, and write rules so each user can only read and change their own rows. Hiding a button is not security. Check permissions where the data actually changes. And collect only what you need. Priya dropped home addresses from her spec entirely." },
          { type: 'term', title: 'Test it like an attacker would', lines: [
            { t: 'Sign in as Test Volunteer A' }, { t: 'Try to read Volunteer B’s sign-ups   → [[should fail]]' }, { t: 'Try to cancel B’s shift              → [[should fail]]' }, { t: 'Sign out, try to list volunteers      → [[should fail]]' } ], chapter: 'Testing rules',
            say: "Then test your rules the way an attacker would. Make two test accounts. Signed in as one, try to read the other's data, and try to change it. Signed out, try to list everyone. Every one of those should fail. Ask your AI tool to write these checks for you, and run them before every launch." },
          { type: 'points', title: 'Protect your wallet', items: ['Spending limits and alerts on every paid API', 'Rate-limit your own endpoints', 'Require sign-in for anything that costs money', 'Cache results you’ve already paid for'], chapter: 'Costs',
            say: "Now your wallet. Every paid service gets a spending limit and an alert. Rate limit your own endpoints, so one visitor can't call them ten thousand times. Put anything that costs money behind sign in. And cache results you've already paid for." },
          { type: 'points', title: 'AI-specific risks', items: ['Prompt injection: text that tells your AI to ignore its rules', 'Never run AI output as code or SQL unchecked', 'Check that suggested packages are real and maintained'], chapter: 'AI risks',
            say: "If your app uses AI, add three more checks. Prompt injection: text your app passes to a model can contain instructions, so limit what the model is allowed to do. Never run AI output as code or database queries without checking it. And before installing a package the AI suggests, make sure it's real, popular and maintained." },
          { type: 'key', kicker: 'Before every deploy', text: 'Ask: “Audit this repo for exposed secrets, missing access rules and unprotected paid endpoints.”', chapter: 'Audit habit',
            say: "Make one habit stick. Before every deploy, ask your AI tool to audit the repo for exposed secrets, missing access rules, and paid endpoints without limits, and to list each finding before changing anything. It takes a minute. It caught Priya's mistake. It'll catch yours." },
        ] },
      ],
      caseNote: `<h2>Case study: Shiftboard’s security checklist</h2>
<ul>
<li><code>.env</code> and <code>.env.local</code> in <code>.gitignore</code>; a <code>.env.example</code> with blank values committed instead.</li>
<li>Email service key only in <code>api/remind.js</code>, read from an environment variable. The leaked test key was rotated.</li>
<li>RLS on <code>volunteers</code>, <code>shifts</code> and <code>signups</code>. Volunteers read their own profile and signups; everyone signed in can read open shifts; only the coordinator role can insert shifts.</li>
<li>Phone numbers visible only to the coordinator.</li>
<li>Reminder endpoint protected by a secret header that only the scheduled job sends.</li>
<li>Email service: spending cap and alert at 80%.</li>
</ul>`,
      quizExtra: [
        { q: 'The Supabase anon key is in Priya’s front-end code. Is that a problem?', options: ['Yes, always revoke it', 'No, it’s designed to be public, as long as row-level security protects every table', 'Only on weekends', 'Only if the repo is private'], answer: 1, why: 'The anon key is meant for browsers. RLS policies are what keep data safe.' },
        { q: 'What’s the best way to check your database rules work?', options: ['Read the code and hope', 'Sign in as one test user and try to read and change another user’s data; it should fail', 'Ask the AI if it’s secure', 'Hide the admin page'], answer: 1, why: 'Test access rules the way an attacker would, with real attempts that should be refused.' },
      ],
    },

    'ship-it': {
      title: 'Ship it',
      objectives: ['Deploy from GitHub to Vercel or Cloudflare', 'Use preview deployments to test before production', 'Set environment variables on the host', 'Add a manifest so the app installs on phones, and roll back calmly when needed'],
      videos: [
        { id: 'deploy', title: 'Deploys, previews and environment variables', scenes: [
          { type: 'title', kicker: 'Module 5', title: 'Deploys, previews and environment variables', sub: 'From your laptop to a link anyone can open', chapter: 'Intro',
            say: "An app on your laptop is a project. An app at a link is a product. In this module, you'll deploy, test changes safely before anyone sees them, and learn the one mistake that breaks almost every first deploy." },
          { type: 'flow', title: 'Git-connected deploys', steps: ['Push to GitHub', 'Host builds it', 'Branch → preview URL', 'Main → production'], chapter: 'How deploys work',
            say: "Modern hosts like Vercel and Cloudflare connect to your GitHub repo. Every push triggers a build. A branch gets its own preview link, so you can test a change on your phone before it goes live. Merging into main updates production. You never upload files by hand." },
          { type: 'points', title: 'Environment variables on the host', items: ['Your .env file is not deployed (by design)', 'Add each variable in the host dashboard', 'Mark secrets as secret', 'Redeploy after changing them'], chapter: 'Env vars',
            say: "Here's the classic first deploy mistake. Your local dot env file isn't deployed. That's on purpose. So every variable you use has to be added again in your host's dashboard, marked as a secret, and you need to redeploy after changing one. If something works on your laptop and fails online, check this first." },
          { type: 'case', name: 'Priya’s launch day', role: 'Reminders failed online', bullets: ['Worked locally, failed on Vercel with a 500 error', 'Function logs: “EMAIL_API_KEY is undefined”', 'Added it in the dashboard, redeployed: fixed in 4 minutes'], chapter: 'Priya’s launch',
            say: "On launch day, Priya's reminder emails worked perfectly on her laptop, and failed online with a five hundred error. She opened the function logs, which said the email key was undefined. She'd never added it to Vercel. Four minutes later, it was fixed. Knowing where to look made a scary moment boring." },
          { type: 'points', title: 'Custom domain', items: ['Buy from any registrar', 'Add it in your host’s dashboard', 'Follow the DNS instructions', 'HTTPS is automatic'], chapter: 'Domains',
            say: "A custom domain is optional, but easy. Buy one from any registrar, add it in your host's dashboard, and follow the DNS instructions it gives you. HTTPS is set up automatically. Changes can take anywhere from minutes to a few hours to spread." },
        ] },
        { id: 'healthy', title: 'Making it an app, and keeping it healthy', scenes: [
          { type: 'points', title: 'Make it installable', items: ['A manifest: name, icon, colors', 'An apple-touch-icon for iPhone', 'A service worker for offline basics', 'Bump the cache version on updates'], chapter: 'PWA',
            say: "To make it feel like a real app, make it a progressive web app. A small manifest file gives it a name, an icon and colors. An apple touch icon covers iPhones. A service worker caches the basics so it opens fast, even offline. Just remember to bump the cache version when you ship updates, or people will keep seeing the old one." },
          { type: 'points', title: 'Watch it after launch', items: ['Function logs for server errors', 'Privacy-friendly analytics for usage', 'Usage dashboards for cost', 'An easy way to report a bug'], chapter: 'Monitoring',
            say: "After launch, keep an eye on it. Function logs show server errors. Privacy friendly analytics show whether people use it. Usage dashboards show what it costs. And give people an easy way to tell you something's wrong. Priya added a report a problem link to the footer." },
          { type: 'compare', title: 'When production breaks', left: { label: 'Panic mode', items: ['Rush a fix to main', 'Change three things at once'] }, right: { label: 'Calm mode', items: ['Roll back to the last good deploy', 'Reproduce on a preview', 'Fix with the loop, then redeploy'] }, chapter: 'Rollback',
            say: "When production breaks, don't rush a fix straight to main. Roll back to the last good deploy, which is usually one click in the dashboard. Your users are fine again within seconds. Then reproduce the bug on a preview, fix it with the build loop, and redeploy calmly." },
          { type: 'case', name: 'Shiftboard, one month in', role: 'Results', bullets: ['212 volunteers signed up; zero double-bookings', 'Saturday no-shows down, thanks to reminders', 'Cost: $0 hosting, about $3/month in email'], chapter: 'Results',
            say: "A month after launch, two hundred and twelve volunteers had signed up through Shiftboard, with zero double bookings. Saturday no shows dropped, thanks to the reminders. Total cost: free hosting, and about three dollars a month for email. And the phone numbers are finally private." },
          { type: 'key', kicker: 'Final project', text: 'Ship your app, audit it, and write the launch note.', chapter: 'Final project',
            say: "Your final project brings it all together. Ship your own app to a public link, run the security audit and fix what it finds, test your access rules, and write a short launch note. Complete it, and you've earned your certificate. Go build something people use." },
        ] },
      ],
      caseNote: `<h2>Case study: Shiftboard’s launch checklist</h2>
<ol>
<li>Security audit run; all high findings fixed.</li>
<li>RLS tests pass with two test accounts.</li>
<li>All environment variables added on Vercel as secrets; redeployed.</li>
<li>Tested on a preview: sign in, take a shift, cancel, reminder email.</li>
<li>Manifest and icons added; installed on an iPhone and an Android phone.</li>
<li>“Report a problem” link in the footer.</li>
<li>Coordinator walkthrough recorded; old spreadsheet archived (read-only).</li>
</ol>`,
      quizExtra: [
        { q: 'Priya’s reminder emails work locally but fail on Vercel with “EMAIL_API_KEY is undefined”. What’s the fix?', options: ['Rewrite the email code', 'Add the variable in Vercel’s dashboard as a secret and redeploy', 'Commit the .env file', 'Switch hosts'], answer: 1, why: 'Local .env files aren’t deployed. Host environment variables must be set separately.' },
        { q: 'Why test on a preview deployment first?', options: ['It’s faster', 'You see the change on real devices without affecting live users', 'Previews are free and production isn’t', 'It skips the build'], answer: 1, why: 'Previews let you catch problems before they reach production.' },
      ],
    },
  },
  project: {
    title: 'Final project: ship and audit your app',
    minutes: 180,
    brief: 'Ship the small app you planned in module 2 to a public URL, secure it, and write a short launch note.',
    steps: ['Finish your version 1 features using the build loop, with every change committed.', 'Run the pre-deploy security audit and fix every high-severity finding.', 'If you have a database, test access rules with two test accounts.', 'Deploy from GitHub to Vercel or Cloudflare with environment variables set as secrets.', 'Add a manifest and icons so it installs on a phone; test on a real device.', 'Write a launch note: what it does, who it’s for, the link, what’s next, and how to report a problem.'],
    rubric: ['The app is live at a public URL and its core action works on a phone', 'No secret keys in front-end code or git history', 'Access rules tested (or the app holds no shared personal data)', 'Spending limits set on every paid service', 'Installable as a PWA', 'Launch note written and shared with at least one user'],
    prompt: "Read CLAUDE.md and HANDOFF.md. We're preparing to launch.\n1. Audit the repo for exposed secrets (including git history), front-end use of secret keys, tables without access rules, unprotected paid endpoints and unvalidated input. List findings by severity with file and line. Don't change code yet.\n2. Write a test plan for our access rules using two test accounts.\n3. Give me click-by-click steps to deploy on [Vercel/Cloudflare] with environment variables as secrets.\n4. Draft a 120-word launch note for users.",
  },
};
