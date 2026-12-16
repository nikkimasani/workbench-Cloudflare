window.COURSES = window.COURSES || [];
COURSES.push({
  id: 'ai-at-work',
  title: 'AI at work: the five skills',
  short: 'How these systems work, how to use Claude well, how to prompt, how to automate repeat work, and where AI pays off in a business.',
  mark: 'Work',
  color: '#2E5A50',
  level: 'Beginner, no technical background',
  lede: 'Five lessons that take you from “I’ve tried ChatGPT” to using AI on real work every week, with output you can trust and a plan for where it saves your team time.',
  outcomes: [
    'Explain what a language model does, and predict where it will get things wrong',
    'Pick the right Claude feature for a job: chat, Projects, files, search, connectors or agents',
    'Write prompts with context, constraints and a format that get usable output on the first or second try',
    'Map a repeat task into an AI-assisted workflow with human checkpoints',
    'Choose, measure and pitch a small AI pilot at work',
  ],
  lessons: [
    /* ---------------- 1 ---------------- */
    {
      id: 'fundamentals',
      title: 'What AI is, and where it fails',
      summary: 'How language models work, what they’re great at, and the five ways they go wrong',
      minutes: 22,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 1', title: 'What AI is, and where it fails', sub: 'A working mental model in four minutes', chapter: 'Intro',
          say: "Before you can use AI well, you need a working model of what it actually is. Not the math. Just enough to predict when it will help you, and when it will quietly get something wrong." },
        { type: 'flow', title: 'A language model predicts the next word', chapter: 'How it works', steps: ['Read your text', 'Score every possible next word', 'Pick one, add it', 'Repeat until done'],
          say: "Tools like Claude and ChatGPT are built on large language models. A model reads your text, scores every possible next word, picks one, adds it, and repeats. That loop, run thousands of times, produces an email, a summary or a block of code. It learned which words tend to follow which by training on a huge amount of text." },
        { type: 'points', title: 'Then it’s tuned to be a helpful assistant', chapter: 'Training', items: ['Pre-training: learn patterns from a huge library of text', 'Fine-tuning: learn to follow instructions and hold a conversation', 'Feedback: people rate answers, the model learns what helps'],
          say: "Training happens in stages. First, pre-training, where the model learns patterns of language and facts from a huge library of text. Then fine-tuning, where it learns to follow instructions and hold a conversation. Then feedback, where people rate answers and the model learns what a helpful, honest reply looks like." },
        { type: 'compare', title: 'What that makes it good and bad at', chapter: 'Strengths and limits',
          left: { label: 'Watch closely', items: ['Exact facts, names, numbers, quotes', 'Anything after its training cutoff', 'Long arithmetic without a tool', 'Sources it says it read'] },
          right: { label: 'Strong', items: ['Drafting and rewriting', 'Summarizing material you give it', 'Changing format, tone or language', 'Brainstorming and critique'] },
          say: "Because it generates plausible text, it is strong at drafting, rewriting, summarizing material you hand it, changing tone or format, and brainstorming. It is weaker at exact facts, names and numbers it has to recall from memory, anything that happened after its training ended, and long arithmetic unless it can run a tool." },
        { type: 'points', title: 'Five failure modes to expect', chapter: 'Failure modes', items: ['**Hallucination:** confident, specific and wrong', '**Stale knowledge:** the world moved on after training', '**Agreeing too easily:** it tells you what you hoped', '**Lost context:** it only knows what’s in the chat', '**Drift:** long chats blur earlier instructions'],
          say: "Expect five failure modes. Hallucination, where it states something specific and wrong with full confidence. Stale knowledge, because the world kept moving after training. Agreeing too easily with your framing. Missing context, since it only knows what is in the conversation. And drift, where long chats blur instructions you gave early on." },
        { type: 'key', kicker: 'The mental model', text: 'Treat it like a brilliant new hire on day one: fast, well read, and missing your context.', chapter: 'Mental model',
          say: "Here is the model to keep. Treat AI like a brilliant new hire on their first day. Fast, widely read, eager to help, and missing all of your context. You would never let a new hire send a client email unchecked. You would brief them well and review their work. Same here." },
        { type: 'points', title: 'Three habits that make output trustworthy', chapter: 'Habits', items: ['Give it the source material instead of asking it to remember', 'Ask it to flag what it’s unsure of', 'Check anything that will leave your hands'],
          say: "Three habits make the output trustworthy. Give it the source material, rather than asking it to remember facts. Ask it to flag what it is unsure about. And check anything that will leave your hands, especially numbers, names and quotes. In the practice section you will spot these failures yourself." },
      ] },
      notes: `
<h2>How a language model works</h2>
<p>A large language model (LLM) generates text one piece at a time. It reads everything in the conversation, predicts which word piece (a <em>token</em>) is most likely to come next, adds it, and repeats. It is not looking answers up in a database. It is producing the most plausible continuation, based on patterns learned in training.</p>
<p>Training happens in stages:</p>
<ol>
<li><b>Pre-training.</b> The model reads a huge amount of text and learns grammar, facts, styles and reasoning patterns by practicing next-word prediction.</li>
<li><b>Fine-tuning.</b> It is trained on examples of instructions and good responses, so it behaves like an assistant rather than an autocomplete.</li>
<li><b>Feedback.</b> People (and other models) rate responses, and the model is nudged toward answers that are helpful, honest and safe.</li>
</ol>
<div class="key"><b>Why this matters:</b> “plausible” and “true” usually line up, but not always. The model has no built-in alarm that goes off when it is guessing.</div>

<h2>What it’s good at</h2>
<table><tr><th>Strong</th><th>Why</th></tr>
<tr><td>Drafting emails, posts, outlines</td><td>Patterns of good writing are everywhere in its training</td></tr>
<tr><td>Summarizing what you give it</td><td>The facts are in front of it, not recalled from memory</td></tr>
<tr><td>Rewriting tone, length, language, format</td><td>Transformation, not invention</td></tr>
<tr><td>Brainstorming and critique</td><td>Volume and variety are cheap for it</td></tr>
<tr><td>Explaining concepts and code</td><td>Widely documented in its training</td></tr></table>

<h2>The five failure modes</h2>
<ul>
<li><b>Hallucination.</b> Invented facts, citations, statistics or quotes, stated confidently. Most common with niche topics, exact numbers and “give me sources”.</li>
<li><b>Stale knowledge.</b> Every model has a training cutoff. Prices, laws, product features and job titles may have changed. Use web search or give it current material.</li>
<li><b>Agreeing too easily.</b> Ask “isn’t this plan great?” and you may get yes. Ask “what are the three biggest weaknesses?” instead.</li>
<li><b>Missing context.</b> It doesn’t know your company, your customer or last week’s decision unless you tell it, attach it, or connect it.</li>
<li><b>Drift.</b> In very long chats, early instructions lose weight. Restate key rules, or start fresh with a summary.</li>
</ul>

<h2>Habits that make output trustworthy</h2>
<ol>
<li><b>Ground it.</b> Paste or attach the document, data or notes, and say “use only this”.</li>
<li><b>Ask for uncertainty.</b> “Mark anything you are not sure of with [check].”</li>
<li><b>Verify what leaves your hands.</b> Numbers, names, dates, quotes, legal or medical claims, and anything a customer will read.</li>
<li><b>Keep sensitive data out</b> unless your company has approved the tool for it.</li>
</ol>`,
      activities: [
        { kind: 'classify', title: 'How much would you trust it with this?', ask: 'Put each task in a group. Think about whether the facts are in front of the model or have to come from its memory.',
          buckets: ['Great fit', 'Use, then check', 'Don’t hand it over'],
          items: [
            { text: 'Turn my messy meeting notes into a clean summary with action items', bucket: 0, why: 'The facts are in your notes, so it is transforming, not inventing.' },
            { text: 'List the current sales tax rate for every US state', bucket: 1, why: 'Rates change and exact numbers are a hallucination risk. Use it with web search and check an official source.' },
            { text: 'Draft five subject lines for a product launch email', bucket: 0, why: 'Creative volume is a strength, and you will pick and edit anyway.' },
            { text: 'Decide whether to fire an employee based on their performance reviews', bucket: 2, why: 'High-stakes judgment about a person. AI can help you organize facts, but the decision and accountability stay with people and HR.' },
            { text: 'Summarize a 40-page contract and list the termination terms', bucket: 1, why: 'A good first pass, but legal terms must be checked against the actual clauses before anyone relies on them.' },
            { text: 'Rewrite this paragraph so a 10-year-old could follow it', bucket: 0, why: 'Pure rewriting of text you supplied.' },
            { text: 'Write a quote from our CEO for the press release', bucket: 1, why: 'It can draft one, but a quote must be approved by the person it is attributed to. Never publish an invented quote.' },
          ],
          why: 'The pattern: when the source material is in front of the model, trust goes up. When it has to recall facts or make a call about a person, your checking has to go up too.' },
        { kind: 'spot', title: 'Find the hallucinations', ask: 'You asked an assistant without web search: “Give me some background on remote work productivity research.” Tap each line you would not trust without checking.',
          lines: [
            { text: 'Research on remote work and productivity is mixed and depends heavily on the type of work and how teams are managed.', note: 'A general, hedged claim that matches the broad picture.' },
            { text: 'A 2023 Stanford study of 16,000 workers found remote employees were exactly 13.4% more productive.', flaw: 'Very specific numbers attached to a named institution and year. This is the classic shape of a hallucinated or garbled statistic. Find the actual paper.' },
            { text: 'Common challenges include communication overhead, onboarding new staff and keeping a shared culture.', note: 'Widely discussed and low-risk.' },
            { text: 'As Harvard professor Dr. Elena Marsh put it, “Offices are for collaboration, homes are for focus.”', flaw: 'A quote attributed to a specific named person. Models often invent quotes and people. Never use a quote you can’t trace to a source.' },
            { text: 'Many companies now use hybrid schedules, such as two or three office days a week.', note: 'General and easy to confirm.' },
            { text: 'Source: Journal of Workplace Studies, Vol. 12, pp. 44–61.', flaw: 'A citation produced from memory. Journal names, volumes and pages are frequently fabricated. Look it up before you cite it.' },
          ],
          why: 'Red flags: precise numbers, named people, direct quotes, and citations. They look the most authoritative and are the most likely to be invented.' },
      ],
      quiz: [
        { q: 'Why can a language model state something false with full confidence?', options: ['It was trained on false information on purpose', 'It generates the most plausible text, and has no built-in signal for when it’s guessing', 'It only lies when it’s tired', 'It is copying a website that was wrong'], answer: 1, why: 'The model predicts plausible continuations. Plausible usually matches true, but there is no internal alarm when it doesn’t.' },
        { q: 'Which request is most likely to be accurate?', options: ['“What was our Q3 revenue?”', '“Summarize the attached Q3 report in five bullets”', '“Who is our biggest competitor’s new CFO?”', '“Quote three experts on our industry”'], answer: 1, why: 'When the facts are in an attached file, the model is summarizing, not recalling. The others depend on memory or current events.' },
        { q: 'You’ve been chatting for two hours and the AI has started ignoring your formatting rule. What’s the best fix?', options: ['Switch to a different AI', 'Type the rule in capital letters', 'Restate the key instructions, or start a new chat with a short summary', 'Give up on the rule'], answer: 2, why: 'Long chats drift. Restating or starting fresh with a summary puts the rule back in focus.' },
      ],
      apply: {
        title: 'Audit one week of your work',
        why: 'The fastest way to get value from AI is to know which of your own tasks fit it. This takes 20 minutes and you will reuse the list in lessons 4 and 5.',
        steps: ['List 10 tasks you did this week, big and small.', 'For each, note whether the facts are in front of you (notes, docs, data) or would have to come from memory.', 'Sort them into the same three groups as the practice activity.', 'Pick one “great fit” task and do it with Claude this week, using the starter prompt.'],
        prompt: "I'm a [your role]. Here are 10 tasks from my week:\n[paste list]\n\nFor each task, tell me:\n1. Whether AI is a great fit, useful with checking, or not appropriate\n2. Why, in one line\n3. What I would need to give you (files, notes, examples) to do it well\n\nThen recommend the one task I should try first and explain why.",
        doneWhen: ['I have a list of 10 real tasks, sorted into three groups', 'I tried one great-fit task with AI', 'I noted what I had to fix in the output'],
      },
      watch: [
        { title: 'Large Language Models explained briefly', by: '3Blue1Brown', length: '8 min', yt: 'LPZh9BOjkQs' },
        { title: 'Intro to Large Language Models', by: 'Andrej Karpathy', length: '1 hr', yt: 'zjkBMFhNj_g' },
      ],
    },

    /* ---------------- 2 ---------------- */
    {
      id: 'claude-tools',
      title: 'Claude and the AI toolset',
      summary: 'Chats, Projects, files, search, connectors and agents, and when to use each',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 2', title: 'Claude and the AI toolset', sub: 'Pick the right tool for the job', chapter: 'Intro',
          say: "Most people use one feature of their AI tool: the chat box. But the biggest gains come from the features around it. In this lesson, you will learn what each one is for, so you can reach for the right one without thinking." },
        { type: 'points', title: 'Chat: the starting point', chapter: 'Chat', items: ['Best for one-off questions and drafts', 'Attach files, images and data', 'Start a new chat for a new topic'],
          say: "Chat is the starting point. It is best for one-off questions, quick drafts and thinking out loud. You can attach files, screenshots and spreadsheets, and it will work from them. A good habit: start a new chat for each new topic, so old context does not leak into new work." },
        { type: 'points', title: 'Projects: a workspace with memory for one stream of work', chapter: 'Projects', items: ['Upload reference docs once', 'Set standing instructions', 'Every chat inside starts with that context'],
          say: "Projects are workspaces for a recurring stream of work, like a client, a product launch or your weekly report. You upload reference documents once and write standing instructions, such as your tone or formatting rules. Every chat you start inside the project already has that context. No more pasting the same brief every Monday." },
        { type: 'points', title: 'Artifacts and documents: output you keep', chapter: 'Artifacts', items: ['Docs, slides, sheets and small apps', 'Edit them directly, or ask for changes', 'Share a link or export'],
          say: "When the output is something you will keep, like a document, a slide deck, a spreadsheet or a small interactive tool, Claude can create it as an artifact. You can edit it yourself, ask for changes, export it or share a link. Think of chat as the conversation, and artifacts as the deliverable." },
        { type: 'points', title: 'Search and connectors: current and company knowledge', chapter: 'Search and connectors', items: ['Web search for anything current', 'Connectors for your email, calendar, drive and work apps', 'Only connect what your company allows'],
          say: "Web search lets Claude look up current information and cite sources, which fixes the stale knowledge problem. Connectors link Claude to your own tools, like email, calendar, cloud drives and work apps, so it can read and act on your real data. Only connect what your company has approved." },
        { type: 'points', title: 'Agents: AI that takes multi-step actions', chapter: 'Agents', items: ['Claude Code for building software', 'Browser and computer use for web tasks', 'Scheduled tasks for repeat work', 'You review the plan and the result'],
          say: "Agents go further. Instead of answering once, an agent plans and takes several steps, like reading files, running code, browsing a site or filling in a spreadsheet. Claude Code builds software this way. Scheduled tasks can run the same job every morning. The rule with agents: review the plan before it starts, and check the result after." },
        { type: 'flow', title: 'Choosing the tool', chapter: 'Choosing', steps: ['One-off? **Chat**', 'Recurring? **Project**', 'Keeping it? **Artifact**', 'Current or company data? **Search or connector**', 'Many steps? **Agent**'],
          say: "So here is the decision path. Is it a one-off? Use chat. Recurring? Set up a project. Something you will keep? Ask for an artifact. Needs current or company information? Turn on search or a connector. Many steps across tools? That is an agent's job. Features change often, so check what your plan includes." },
        { type: 'key', kicker: 'Privacy', text: 'Before you paste: would you be comfortable if this ended up in a shared doc? If not, check policy first.', chapter: 'Privacy',
          say: "One last rule. Before you paste anything, ask whether you would be comfortable seeing it in a shared document. Customer data, passwords, health information and confidential plans need a tool your company has approved. When in doubt, remove the names and numbers first." },
      ] },
      notes: `
<h2>The toolset at a glance</h2>
<table><tr><th>Feature</th><th>Use it for</th><th>Example</th></tr>
<tr><td><b>Chat</b></td><td>One-off questions, drafts, thinking out loud</td><td>“Help me reply to this tricky email”</td></tr>
<tr><td><b>File uploads</b></td><td>Working from your own material</td><td>Attach a PDF report and ask for the five key risks</td></tr>
<tr><td><b>Projects</b></td><td>A recurring stream of work with shared reference docs and instructions</td><td>A “Weekly ops report” project with last month’s reports and your template</td></tr>
<tr><td><b>Artifacts</b></td><td>Deliverables you keep, edit and share</td><td>A one-page brief, a slide deck, a tracker sheet, a calculator</td></tr>
<tr><td><b>Web search</b></td><td>Anything current, with sources</td><td>“What changed in our industry’s regulations this year?”</td></tr>
<tr><td><b>Connectors</b></td><td>Your email, calendar, drive and work apps</td><td>“Find every email from this client last month and list open requests”</td></tr>
<tr><td><b>Agents</b> (Claude Code, browser use, scheduled tasks)</td><td>Multi-step work across files and tools</td><td>“Every Monday, pull last week’s sign-ups and draft the summary”</td></tr></table>
<p>Exact feature names and what each plan includes change often. Check your Claude settings to see what you have.</p>

<h2>Setting up a good Project</h2>
<ol>
<li><b>Name it after the work,</b> not the tool: “Client: Acme”, “Monthly board report”.</li>
<li><b>Add reference files:</b> templates, past examples you liked, style guides, product facts.</li>
<li><b>Write standing instructions:</b> who you are, who the audience is, tone, format rules, and what to do when unsure.</li>
<li><b>Keep it current.</b> Replace outdated files. Old files cause confident, outdated answers.</li>
</ol>
<div class="key"><b>Example instructions:</b> “I’m the marketing lead at a small streaming company. Write for busy executives: lead with the answer, under 200 words unless asked. Use our product names exactly as in the fact sheet. If a figure isn’t in the files, say so instead of estimating.”</div>

<h2>Working with agents safely</h2>
<ul>
<li>Ask for the plan first. Approve it before the agent acts.</li>
<li>Start with read-only tasks (find, summarize, draft) before tasks that send, delete or buy.</li>
<li>Check the result, not just the summary of the result.</li>
</ul>

<h2>Data and privacy basics</h2>
<ul>
<li>Follow your company’s AI policy. Many companies approve specific tools for specific data.</li>
<li>Never paste passwords, API keys or payment details.</li>
<li>Strip names and identifiers when you don’t need them: “Customer A” works fine.</li>
</ul>`,
      activities: [
        { kind: 'match', title: 'Match the job to the feature', ask: 'Tap a job on the left, then the feature that fits it best.',
          pairs: [
            ['Every Friday you write a status update using the same template and project docs', 'Project'],
            ['You want a shareable one-page brief your team can edit', 'Artifact'],
            ['You need this week’s pricing for three competitors', 'Web search'],
            ['Find every open request in a client’s emails from last month', 'Connector'],
            ['Draft a reply to one awkward message', 'Chat'],
            ['Each morning, pull yesterday’s numbers into a summary automatically', 'Scheduled agent task'],
          ] },
        { kind: 'choice', title: 'The vendor contract', ask: 'Your manager asks you to compare three vendor contracts (PDFs) and recommend one. Your company has approved Claude for internal documents. What’s the best approach?',
          options: [
            { text: 'Ask in a new chat: “Which of these three vendors is best?” without attaching anything', why: 'The model doesn’t know these vendors’ terms. It would guess or rely on stale public info.' },
            { text: 'Attach all three PDFs, ask for a side-by-side table of price, term, termination, liability and SLA with clause references, then check the flagged clauses yourself', correct: true, why: 'Grounded in the actual documents, structured for comparison, with clause references so you can verify the parts that matter.' },
            { text: 'Ask an agent to email the vendors and negotiate', why: 'Acting on your behalf with outside parties is premature. You need the analysis first, and any outreach needs your approval.' },
            { text: 'Copy one paragraph from each contract into a chat', why: 'Better than nothing, but you’d miss terms elsewhere in the contracts. Attach the whole documents.' },
          ] },
      ],
      quiz: [
        { q: 'What problem does a Project solve?', options: ['It makes the model smarter', 'It saves you re-explaining context and re-uploading docs for recurring work', 'It lets you use AI offline', 'It hides your chats from your company'], answer: 1, why: 'Projects hold reference files and standing instructions so every chat in them starts with context.' },
        { q: 'Which is the safest first task to give a new agent?', options: ['Send follow-up emails to all clients', 'Delete old files from the shared drive', 'Find and summarize this month’s open support tickets', 'Buy the cheapest flight'], answer: 2, why: 'Start with read-only work. Sending, deleting and buying should come later, with approval steps.' },
        { q: 'You need current information with sources. What do you turn on?', options: ['A longer prompt', 'Web search', 'An artifact', 'A bigger font'], answer: 1, why: 'Web search lets the model look up current pages and cite them, which addresses its training cutoff.' },
      ],
      apply: {
        title: 'Set up a Project for one recurring piece of work',
        why: 'A good Project pays back every week. You’ll stop pasting the same background and start getting consistent output.',
        steps: ['Pick one thing you produce regularly: a report, a newsletter, client updates, social posts.', 'Create a Project named after it.', 'Upload two or three past examples you were happy with, plus any template or fact sheet.', 'Write standing instructions using the starter prompt to draft them.', 'Run this week’s version inside the Project and compare it to doing it from scratch.'],
        prompt: "Help me write standing instructions for a Claude Project.\n\nThe work: [what you produce, how often]\nAudience: [who reads it]\nWhat good looks like: [tone, length, structure]\nRules: [product names, things to avoid, what to do when a fact is missing]\n\nWrite the instructions in under 150 words, in the second person (\"You are...\"). Then list the reference files I should upload.",
        doneWhen: ['The Project exists with at least two reference files', 'It has standing instructions', 'I produced one real piece of work inside it'],
      },
    },

    /* ---------------- 3 ---------------- */
    {
      id: 'prompting',
      title: 'Prompting that gets usable output',
      summary: 'Context, task, constraints, format and examples, and how to iterate',
      minutes: 26,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 3', title: 'Prompting that gets usable output', sub: 'Brief it like you’d brief a sharp colleague', chapter: 'Intro',
          say: "Prompt engineering sounds technical. It isn't. It is the skill of briefing well. The same skill you would use to hand work to a sharp colleague who has never met your customer. In this lesson you will learn a structure you can use every time." },
        { type: 'term', title: 'The prompt most people write', chapter: 'The weak prompt', lines: [{ t: 'Write a post about our new feature.' }],
          say: "Here is the prompt most people write. Write a post about our new feature. The model has to guess everything. Which feature? For which platform? Who reads it? How long? What tone? It will fill every gap with the most generic option. That is why the output sounds like everyone else's." },
        { type: 'points', title: 'Five parts of a strong brief', chapter: 'The five parts', items: ['**Context:** who you are, who it’s for, why it matters', '**Task:** the one thing you want, stated plainly', '**Constraints:** length, tone, must-include, must-avoid', '**Format:** exactly what the output should look like', '**Examples:** one sample of what good looks like'],
          say: "A strong brief has five parts. Context: who you are, who the audience is, and why it matters. Task: the one thing you want, stated plainly. Constraints: length, tone, what must be included and what to avoid. Format: exactly what the output should look like. And examples: one sample of what good looks like. Examples are the most underused, and often the most powerful." },
        { type: 'term', title: 'The same request, briefed', chapter: 'The strong prompt', lines: [
          { t: '[[Context]] I run marketing for a small streaming service.' },
          { t: 'Our audience is film fans aged 25–40 on Instagram.' },
          { t: '[[Task]] Write a caption announcing offline downloads.' },
          { t: '[[Constraints]] Under 60 words. Warm, not salesy. No emoji.' },
          { t: 'Mention it works on flights.' },
          { t: '[[Format]] Three options, each with a different hook.' },
          { t: '[[Example]] Our voice: "Tonight\'s plan: nothing. Perfect."' },
        ], say: "Now the same request, briefed. Context: a small streaming service, film fans aged 25 to 40 on Instagram. Task: a caption announcing offline downloads. Constraints: under sixty words, warm not salesy, no emoji, mention flights. Format: three options with different hooks. And one example line in our voice. It takes thirty seconds longer to write, and saves three rounds of edits." },
        { type: 'points', title: 'Let it ask you first', chapter: 'Questions first', items: ['“Ask me up to 3 questions before you start.”', 'Best when you’re not sure what to include', 'Turns a vague idea into a full brief'],
          say: "When you are not sure what context to give, let it ask you. End your prompt with: ask me up to three questions before you start. It will usually ask exactly the questions a good colleague would, and your answers become the brief." },
        { type: 'flow', title: 'Iterate instead of starting over', chapter: 'Iterating', steps: ['Get a first draft', 'Say what’s **wrong** specifically', 'Ask for a critique of its own draft', 'Lock what works, change one thing'],
          say: "The first answer is a draft, not a verdict. Say specifically what is wrong, like: too formal, the second point is weak, cut it by half. Ask it to critique its own draft against your goal. Keep what works and change one thing at a time. Vague feedback like make it better gets vague changes." },
        { type: 'key', kicker: 'Save your wins', text: 'When a prompt works, save it as a template with blanks. That’s how prompting turns into a system.', chapter: 'Templates',
          say: "Finally, when a prompt works, save it. Replace the specifics with blanks, store it in a project or a notes file, and reuse it. A library of ten good templates will do more for your week than any single clever prompt." },
      ] },
      notes: `
<h2>The five-part brief</h2>
<table><tr><th>Part</th><th>Question it answers</th><th>Example</th></tr>
<tr><td><b>Context</b></td><td>Who are you, who is it for, why does it matter?</td><td>“I’m a team lead writing to senior leadership who have five minutes.”</td></tr>
<tr><td><b>Task</b></td><td>What exactly do you want?</td><td>“Summarize this incident report.”</td></tr>
<tr><td><b>Constraints</b></td><td>What are the limits and must-haves?</td><td>“Under 150 words. Include customer impact and the fix. No jargon.”</td></tr>
<tr><td><b>Format</b></td><td>What should the output look like?</td><td>“Three bullets: what happened, impact, next step.”</td></tr>
<tr><td><b>Example</b></td><td>What does good look like?</td><td>Paste a past summary you liked.</td></tr></table>
<p>You don’t need all five every time. A quick question needs one line. But when output disappoints, the missing piece is almost always one of these.</p>

<h2>Techniques that reliably help</h2>
<ul>
<li><b>Questions first.</b> “Before you start, ask me up to 3 questions.”</li>
<li><b>Give it the material.</b> Paste or attach the source, and say “use only this”.</li>
<li><b>Ask for options.</b> “Give me three versions with different approaches” beats one version you have to fix.</li>
<li><b>Name the reader.</b> “A skeptical CFO” and “a new customer” produce very different writing.</li>
<li><b>Ask it to think it through</b> for analysis: “Work through the trade-offs before you recommend.”</li>
<li><b>Self-critique.</b> “Review your draft against my goal and list three weaknesses, then fix them.”</li>
<li><b>Mark uncertainty.</b> “Flag any claim you aren’t sure of with [check].”</li>
</ul>

<h2>Giving feedback that works</h2>
<table><tr><th>Vague</th><th>Specific</th></tr>
<tr><td>Make it better</td><td>The opening is generic. Start with the customer’s problem.</td></tr>
<tr><td>Too long</td><td>Cut to 80 words. Drop the second paragraph.</td></tr>
<tr><td>Sounds like AI</td><td>Remove “unlock”, “elevate” and “seamless”. Use short, plain sentences.</td></tr></table>

<h2>Build a template library</h2>
<p>When something works, save it with blanks:</p>
<pre>I'm a [role]. Summarize the attached [document type] for [audience].
Under [N] words. Lead with [the decision / the risk / the ask].
Format: [bullets / a table / a short email].
If something isn't in the document, say so instead of guessing.</pre>`,
      activities: [
        { kind: 'build', title: 'Build a status-update prompt', ask: 'You need a weekly update for your director from your rough notes. Pick the strongest option for each part, and read why.',
          slots: [
            { label: 'Context', options: [
              { text: 'You are a helpful assistant.', score: 0.2, note: 'Tells it nothing about you or the reader.' },
              { text: 'I lead a 4-person support team. My director reads updates on her phone between meetings.', score: 1, note: 'Who you are and how the reader reads it. That shapes length and structure.' },
              { text: 'I work in a company.', score: 0.1, note: 'Too vague to change anything.' } ] },
            { label: 'Task', options: [
              { text: 'Turn my notes below into this week’s status update.', score: 1, note: 'One clear job, tied to the material.' },
              { text: 'Write something about my week.', score: 0.3, note: 'Unclear what “something” is.' },
              { text: 'Write a status update, a risk log and a team newsletter.', score: 0.4, note: 'Three jobs at once. Split them.' } ] },
            { label: 'Constraints', options: [
              { text: 'Make it good.', score: 0.1, note: 'Not a constraint.' },
              { text: 'Under 120 words. Lead with anything she needs to decide. Plain language, no blame.', score: 1, note: 'Length, priority and tone, all specific.' },
              { text: 'Be very detailed and thorough.', score: 0.3, note: 'The opposite of what a phone reader needs.' } ] },
            { label: 'Format', options: [
              { text: 'Sections: Decisions needed · Wins · Risks · Next week. Bullets only.', score: 1, note: 'She’ll know exactly where to look.' },
              { text: 'Any format.', score: 0.3, note: 'You’ll get a different shape every week.' },
              { text: 'One long paragraph.', score: 0.2, note: 'Hard to scan on a phone.' } ] },
          ] },
        { kind: 'versus', title: 'Which prompt will get the better result?', ask: 'Both ask for help with the same job. Pick the one you’d send.',
          options: [
            { label: 'Prompt A', text: 'Write a job description for a marketing coordinator. Make it engaging and inclusive.', why: 'Clear task, but “engaging and inclusive” is all it has to go on, so it will produce a generic posting.' },
            { label: 'Prompt B', text: 'I’m hiring a marketing coordinator at a 30-person streaming startup. They’ll run our social calendar and email newsletter, reporting to me. Must-haves: 1–2 years of experience, strong writing. Nice to have: video editing. Salary $55–62k, hybrid in Houston.\n\nWrite a job description under 400 words, warm and specific, no buzzwords like “rockstar”. Ask me up to 3 questions first if anything is missing.', correct: true, why: 'Real context, the actual duties, requirements, pay, location, length and tone limits, and permission to ask questions. The output will be specific to your job.' },
          ], takeaway: 'Specific inputs produce specific output. Every detail you leave out gets filled with the most generic version.' },
      ],
      quiz: [
        { q: 'Which part of a brief is most often missing, and often most powerful?', options: ['A polite greeting', 'An example of what good looks like', 'The word “please”', 'A deadline'], answer: 1, why: 'One real example communicates tone, length and structure better than a paragraph of description.' },
        { q: 'The draft is too formal and too long. What’s the best follow-up?', options: ['“Try again.”', '“Make it better.”', '“Cut it to 80 words and make it sound like a friendly text to a coworker. Keep the second point.”', 'Start a brand-new chat with the same prompt'], answer: 2, why: 'Specific feedback (length, tone, what to keep) gets specific changes.' },
        { q: 'You’re not sure what details to include. What’s a good move?', options: ['Write as little as possible', 'Ask it to ask you up to three questions before it starts', 'Ask for ten versions', 'Use all capitals for important parts'], answer: 1, why: 'Letting it ask questions turns a vague idea into a complete brief.' },
      ],
      apply: {
        title: 'Turn your most common request into a template',
        why: 'You probably ask AI for the same kind of thing every week. A saved template makes it consistent and fast.',
        steps: ['Pick the request you make most often.', 'Write it using all five parts: context, task, constraints, format, example.', 'Run it on this week’s real material and give one round of specific feedback.', 'Save the final version with [blanks] in a Project or notes file.'],
        prompt: "Here is a prompt I use often:\n[paste it]\n\nImprove it using five parts: context, task, constraints, format and an example slot. Keep my intent. Replace anything that changes each time with [blanks]. Then explain in three bullets what you changed and why.",
        doneWhen: ['My template has all five parts', 'I used it on real work this week', 'It is saved where I can find it'],
      },
    },

    /* ---------------- 4 ---------------- */
    {
      id: 'automation',
      title: 'Automation: turning repeat work into workflows',
      summary: 'Find the right tasks, map the steps, add human checkpoints',
      minutes: 25,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 4', title: 'Turning repeat work into workflows', sub: 'From doing it with AI to having it done', chapter: 'Intro',
          say: "So far you have used AI one conversation at a time. Automation is the next step. You take a task you repeat, write the steps down once, and let a workflow run them, with you checking the parts that matter." },
        { type: 'points', title: 'What makes a good candidate', chapter: 'Candidates', items: ['**Frequent:** weekly or more', '**Same shape** every time', '**Clear inputs:** a form, an email, a file', '**Low cost of a mistake,** or easy to review'],
          say: "Good candidates share four traits. They happen often, weekly or more. They have the same shape every time. They start from clear inputs, like a form, an email or a file. And a mistake is cheap, or easy to catch in review. Triage of incoming requests, first drafts of routine replies, and weekly summaries are classic examples." },
        { type: 'flow', title: 'Every workflow has the same skeleton', chapter: 'Skeleton', steps: ['**Trigger:** what starts it', '**Input:** what it reads', '**AI step:** what it decides or drafts', '**Check:** who reviews', '**Output:** where it lands'],
          say: "Every workflow has the same skeleton. A trigger that starts it, like a new email or nine a.m. on Monday. The input it reads. The AI step, where it classifies, extracts or drafts. A check, where a person reviews. And the output, where the result lands, like a spreadsheet, a ticket or a draft reply." },
        { type: 'compare', title: 'Three levels of hand-off', chapter: 'Levels',
          left: { label: 'Keep a person in the loop', items: ['AI drafts, a person sends', 'AI suggests a category, a person confirms', 'Anything customer-facing at first'] },
          right: { label: 'Safe to fully automate', items: ['Sorting and tagging internal items', 'Pulling data into a sheet', 'Reminders and summaries for yourself'] },
          say: "Decide how much to hand off. Keep a person in the loop when the output reaches customers, money or decisions about people: the AI drafts, a person sends. Fully automate the low-risk internal steps, like tagging, moving data into a sheet, or summaries just for you. Most good workflows mix both." },
        { type: 'points', title: 'Tools you can use', chapter: 'Tools', items: ['Saved prompts and Projects: manual but fast', 'Scheduled AI tasks for routine reports', 'Zapier, Make or Power Automate with an AI step', 'Copilot Studio or custom agents for bigger jobs'],
          say: "You can start simply. A saved prompt in a project is a manual workflow, and still saves real time. Scheduled AI tasks can run routine reports. No-code tools like Zapier, Make or Power Automate connect your apps and add an AI step in the middle. For bigger jobs, teams build agents with tools like Copilot Studio or the Claude platform." },
        { type: 'points', title: 'Design for failure', chapter: 'Failure', items: ['What if the input is messy or missing?', 'Tell it: “if unsure, mark it for review”', 'Log what it did', 'Spot-check weekly at first'],
          say: "Design for failure from the start. What happens when the input is messy or missing? Tell the AI step what to do when it is unsure: mark it for review rather than guess. Keep a log of what it did, and spot check the results every week until you trust it." },
        { type: 'key', kicker: 'Start small', text: 'Automate one step of one task. Measure the time saved. Then add the next step.', chapter: 'Start small',
          say: "The most common mistake is trying to automate a whole process at once. Pick one step of one task. Run it for two weeks. Measure the time it saves and how often you correct it. Then add the next step." },
      ] },
      notes: `
<h2>Choosing what to automate</h2>
<p>Score each candidate from your lesson 1 task list:</p>
<table><tr><th>Question</th><th>Good sign</th></tr>
<tr><td>How often?</td><td>Weekly or more</td></tr>
<tr><td>Same shape each time?</td><td>Yes, with a clear pattern</td></tr>
<tr><td>Clear inputs?</td><td>Arrives as an email, form, file or row</td></tr>
<tr><td>Cost of a mistake?</td><td>Low, or easy to review before it matters</td></tr>
<tr><td>Time per run?</td><td>10+ minutes</td></tr></table>
<p>Rough value = minutes saved per run × runs per month. A 15-minute task done 20 times a month is 5 hours.</p>

<h2>The workflow skeleton</h2>
<ol>
<li><b>Trigger:</b> a new email, form, file, row, or a time of day.</li>
<li><b>Input:</b> the specific fields or text the AI step reads.</li>
<li><b>AI step:</b> classify, extract, summarize or draft. Use a tested prompt with a strict output format.</li>
<li><b>Check:</b> who reviews, and when. Skip only for low-risk internal steps.</li>
<li><b>Output:</b> where the result goes: a sheet, a ticket, a draft, a message to you.</li>
</ol>
<div class="key"><b>Example:</b> Trigger: a support form arrives → Input: message text → AI step: tag the category and urgency, draft a reply → Check: an agent approves the reply → Output: the reply is sent and the tag is logged in a sheet.</div>

<h2>Prompts for automated steps</h2>
<p>Automated prompts need to be stricter than chat prompts, because no one is there to clarify:</p>
<pre>Classify this customer message.
Return only JSON: {"category": one of ["billing","bug","feature","other"],
"urgency": one of ["high","normal"], "summary": under 20 words}.
If you can't tell, use "other" and "normal" and start the summary with "REVIEW:".</pre>

<h2>Guardrails</h2>
<ul>
<li>Anything customer-facing, financial or about a person: a human approves.</li>
<li>Tell the AI what to do when unsure, and route those cases to a person.</li>
<li>Keep a log (a sheet is fine) of inputs and outputs for the first month.</li>
<li>Check permissions: automations act with the access of the account that runs them.</li>
</ul>`,
      activities: [
        { kind: 'sort', title: 'Design a workflow in the right order', ask: 'Put the steps for automating weekly report drafts in order, first to last.',
          items: ['Pick one task you repeat weekly and time it', 'Write down the steps, inputs and where the output goes', 'Write and test the AI prompt by hand on three past examples', 'Connect the trigger and the AI step in your automation tool', 'Run it with a person reviewing every output', 'Measure time saved and error rate after two weeks, then decide what to hand off fully'],
          why: 'Test the prompt by hand before you automate. If it can’t do the job in chat, it won’t do it in a workflow.' },
        { kind: 'classify', title: 'How much would you hand off?', ask: 'For each step, choose the safe level of automation.',
          buckets: ['Fully automate', 'AI drafts, person approves', 'Keep it manual'],
          items: [
            { text: 'Tag incoming support emails by topic', bucket: 0, why: 'Internal and low risk. A wrong tag is easy to fix.' },
            { text: 'Reply to a customer asking for a refund', bucket: 1, why: 'Customer-facing and involves money. A draft saves time, but a person approves.' },
            { text: 'Copy form responses into a tracking sheet', bucket: 0, why: 'Mechanical data movement.' },
            { text: 'Decide which job applicants get an interview', bucket: 2, why: 'A decision about people, with legal and fairness risk. AI can summarize, but people decide.' },
            { text: 'Send yourself a Monday summary of last week’s sales', bucket: 0, why: 'Only you read it, so the risk is low.' },
            { text: 'Post on the company’s social accounts', bucket: 1, why: 'Public and on-brand. Draft with AI, approve before posting.' },
          ] },
      ],
      quiz: [
        { q: 'Which task is the best first automation candidate?', options: ['A yearly strategy plan', 'Tagging and summarizing ~50 support emails a week', 'Negotiating a contract', 'A one-time office move'], answer: 1, why: 'Frequent, same shape, clear inputs, and low cost of a mistake.' },
        { q: 'Why should an automated AI step have a strict output format?', options: ['It looks nicer', 'The next step in the workflow needs predictable data, and no one is there to clarify', 'It makes the AI faster', 'It’s required by law'], answer: 1, why: 'Automations pass output to other tools. Predictable formats, like JSON with fixed categories, keep them from breaking.' },
        { q: 'What should an AI step do when it isn’t sure?', options: ['Guess the most likely answer', 'Stop the whole workflow forever', 'Mark the item for human review', 'Delete the item'], answer: 2, why: 'Route uncertain cases to a person. Guessing silently is how automations make costly mistakes.' },
      ],
      apply: {
        title: 'Map one workflow and test its AI step by hand',
        why: 'You don’t need an automation tool yet. A mapped workflow with a tested prompt is 80% of the work, and you can run it manually today.',
        steps: ['Pick the best candidate from your lesson 1 list.', 'Fill in the five-part skeleton: trigger, input, AI step, check, output.', 'Write the AI step’s prompt with a strict output format and an “if unsure” rule.', 'Test it on three real past examples in Claude. Fix the prompt until all three come out right.', 'Estimate monthly time saved.'],
        prompt: "Help me design an AI-assisted workflow.\n\nThe task: [describe it]\nHow often: [frequency]\nWhere it starts: [email / form / file / time]\nWhere the result should go: [sheet / ticket / draft / message]\n\n1. Map it as trigger, input, AI step, human check, output.\n2. Write the prompt for the AI step with a strict output format and a rule for unclear cases.\n3. Tell me which steps are safe to fully automate and which need a person.\n4. List what could go wrong and how to catch it.",
        doneWhen: ['My workflow is mapped in five parts', 'The AI step prompt worked on three real examples', 'I estimated the monthly hours saved'],
      },
    },

    /* ---------------- 5 ---------------- */
    {
      id: 'business',
      title: 'Business applications: where AI saves time',
      summary: 'Find the high-value uses, run a small pilot, and measure it honestly',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 5', title: 'Where AI saves time in a business', sub: 'From personal wins to a team pilot', chapter: 'Intro',
          say: "You have the skills. Now, where should a business actually use them? This lesson shows how to find high-value uses, run a small pilot, and measure it honestly, so you can make the case to your team or your boss." },
        { type: 'points', title: 'Where the time goes', chapter: 'Common wins', items: ['**Sales:** account research, call prep, follow-up drafts', '**Marketing:** briefs, first drafts, repurposing, reporting', '**Support:** triage, reply drafts, knowledge base articles', '**Ops and finance:** summaries, data cleanup, policy Q&A', '**Everyone:** meeting notes, email, documents'],
          say: "Across most businesses, the time savings cluster in the same places. Sales uses AI for account research, call prep and follow ups. Marketing for briefs, first drafts, repurposing and reports. Support for triage, reply drafts and help articles. Operations and finance for summaries, data cleanup and policy questions. And everyone, for meeting notes, email and documents." },
        { type: 'flow', title: 'Pick a pilot with this filter', chapter: 'Choosing a pilot', steps: ['High **volume**', 'Low **risk**', 'Easy to **measure**', 'A team that **wants** it'],
          say: "To choose a pilot, filter for four things. High volume, so the savings add up. Low risk, so mistakes are cheap while you learn. Easy to measure, like minutes per task or tickets per day. And a team that actually wants to try it. Enthusiasm matters more than the perfect use case." },
        { type: 'points', title: 'Measure before you start', chapter: 'Measuring', items: ['Baseline: time per task today', 'Quality: error or rework rate', 'Volume: tasks per week', 'Then compare after two to four weeks'],
          say: "Measure before you start, or you will never prove anything. Record the time per task today, the error or rework rate, and the volume. Run the pilot for two to four weeks, then measure the same things. Real numbers beat enthusiasm in every budget meeting." },
        { type: 'stat', value: '5 × 15 × 4', label: '5 people, saving 15 minutes a day, for 4 weeks is about 25 hours a month back.', chapter: 'Simple math',
          say: "The math is usually simple. Five people saving fifteen minutes a day is about twenty five hours a month. Show that number, plus the quality result, and the conversation changes from should we try AI to where next." },
        { type: 'points', title: 'Risks to manage up front', chapter: 'Risks', items: ['Data: use approved tools only', 'Accuracy: define what must be checked', 'Disclosure: be honest when AI wrote it', 'People: train, don’t just announce'],
          say: "Manage the risks up front. Data: use tools your company approves for the data involved. Accuracy: write down which outputs must be checked, and by whom. Disclosure: be honest with customers when it matters. And people: train your team and share examples. An announcement alone changes nothing." },
        { type: 'key', kicker: 'Course wrap-up', text: 'Understand it. Brief it well. Automate the repeat work. Prove the value. Then do it again.', chapter: 'Wrap-up',
          say: "That is the whole course in one line. Understand how it works and fails. Brief it well. Automate the repeat work with people in the loop. Prove the value with real numbers. Then pick the next use case and do it again. Finish the assignment to earn your certificate." },
      ] },
      notes: `
<h2>High-value uses by team</h2>
<table><tr><th>Team</th><th>Common uses</th><th>What to measure</th></tr>
<tr><td>Sales</td><td>Account research, call prep, follow-up emails, CRM notes</td><td>Prep time per call, follow-ups sent within 24 hours</td></tr>
<tr><td>Marketing</td><td>Briefs, first drafts, repurposing, performance summaries</td><td>Time to first draft, pieces shipped per week</td></tr>
<tr><td>Support</td><td>Triage, reply drafts, knowledge base articles</td><td>First response time, handle time, reopen rate</td></tr>
<tr><td>Operations</td><td>Meeting notes, SOP drafts, status reports</td><td>Hours per report, missed action items</td></tr>
<tr><td>Finance</td><td>Variance commentary, data cleanup, policy Q&amp;A</td><td>Close-time tasks, rework rate</td></tr></table>

<h2>Running a pilot</h2>
<ol>
<li><b>Choose</b> one use case with high volume, low risk, easy measurement and a willing team.</li>
<li><b>Baseline</b> it for a week: time per task, volume, error or rework rate.</li>
<li><b>Set up</b> a shared Project or template prompts so everyone works the same way.</li>
<li><b>Train</b> for 30 minutes with real examples, including what to check.</li>
<li><b>Run</b> for two to four weeks. Collect wins and failures in one shared doc.</li>
<li><b>Measure</b> the same numbers again and write a one-page result.</li>
</ol>

<h2>Writing the result</h2>
<div class="key">Lead with the number: “Support reply drafting with AI cut average handle time from 9 to 6 minutes over 3 weeks (5 agents, ~1,200 tickets), with no change in reopen rate. Recommend rolling out to the full team of 14.”</div>
<p>Then include: what you tested, how you measured it, what went wrong, the cost, and the next step.</p>

<h2>Risks and how to manage them</h2>
<ul>
<li><b>Data:</b> confirm which tool is approved for which data. Remove personal details you don’t need.</li>
<li><b>Accuracy:</b> list the outputs that need human checking and who owns that check.</li>
<li><b>Disclosure:</b> follow your industry’s rules, and be honest when AI wrote something a customer will rely on.</li>
<li><b>Over-reliance:</b> keep people practiced at the core skill, so they can tell when the output is wrong.</li>
</ul>`,
      activities: [
        { kind: 'choice', title: 'Pick the pilot', ask: 'You can run one four-week AI pilot. Which do you choose?',
          options: [
            { text: 'Automate final approval of vendor invoices', why: 'Financial approvals are high risk. A mistake costs real money, so this is a bad place to learn.' },
            { text: 'Draft first replies to the ~300 routine support emails a week, with agents editing before sending', correct: true, why: 'High volume, low risk (a person sends), easy to measure (handle time), and support teams usually welcome help with repetitive replies.' },
            { text: 'Have AI write the annual strategy plan', why: 'It happens once a year, which is hard to measure, and the hard part is decisions, not drafting.' },
            { text: 'Replace interviews with an AI screening chat', why: 'Decisions about people carry fairness and legal risk. It’s a poor first pilot.' },
          ] },
        { kind: 'write', id: 'pilot-pitch', title: 'Write your pilot pitch', ask: 'In 80–150 words, pitch a four-week AI pilot to your manager. Use a real task from your work.', placeholder: 'Start with the problem and the number, then the test, the measure and the ask.', minWords: 40,
          rubric: ['Names one specific task and the team doing it', 'Includes a baseline number (time, volume or errors)', 'Says how success will be measured', 'Names the main risk and how it is handled', 'Ends with a clear ask (time, tool access or people)'],
          model: "Our team spends about 6 hours a week writing first replies to routine billing questions (~120 tickets). I'd like to run a 4-week pilot where agents use a shared Claude Project with our help articles to draft replies, then edit before sending. We'll track handle time and reopen rate against last month's baseline. Customer data stays in our approved workspace, and no reply goes out without an agent's review. I'm asking for Claude access for 3 agents and 30 minutes at our next team meeting to train.",
          tryPrompt: "Here's my pitch for an AI pilot. Critique it as a skeptical manager: what's missing, what's unclear, and what would make you say yes? Then rewrite it under 150 words.\n\n{{answer}}" },
      ],
      quiz: [
        { q: 'Why measure a baseline before the pilot starts?', options: ['It’s required by AI vendors', 'Without it you can’t show what changed', 'It makes the AI work better', 'To slow the pilot down'], answer: 1, why: 'A before-and-after comparison is the only honest way to show impact.' },
        { q: 'Five people each save 15 minutes a day for a 20-day work month. About how many hours is that?', options: ['5 hours', '25 hours', '75 hours', '300 hours'], answer: 1, why: '5 × 15 minutes × 20 days = 1,500 minutes, which is 25 hours.' },
        { q: 'What’s most likely to make a team pilot fail?', options: ['Choosing a low-risk task', 'Announcing the tool without training or examples', 'Measuring results', 'Keeping a person in the loop'], answer: 1, why: 'Adoption depends on people knowing how to use it well. Training with real examples is what changes behavior.' },
      ],
      apply: {
        title: 'Run a two-week personal pilot',
        why: 'Before you pitch a team, prove it on yourself. Two weeks of real numbers makes your case concrete.',
        steps: ['Pick one task from your mapped workflow (lesson 4).', 'Time it three times the old way.', 'Do it with AI for two weeks using your template or Project. Log the time and any fixes needed.', 'Write a three-sentence result: what you did, the numbers, what you’d change.', 'Share it with your manager or a colleague.'],
        prompt: "Here's my two-week AI pilot log:\n[paste times and notes]\n\nCalculate the average time before and after, the hours saved per month at this rate, and the main quality issues. Then write a three-sentence summary for my manager that leads with the number.",
        doneWhen: ['I timed the task before and after', 'I wrote a three-sentence result with real numbers', 'I shared it with someone at work'],
      },
    },
  ],
});
