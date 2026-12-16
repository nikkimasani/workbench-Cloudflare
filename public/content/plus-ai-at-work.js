window.COURSE_PLUS = window.COURSE_PLUS || {};
COURSE_PLUS['ai-at-work'] = {
  subtitle: 'Understand how AI works, use Claude well, write prompts that land, automate repeat work, and prove the value at your job.',
  hours: 6,
  about: `<p>Most people have tried an AI chatbot. Far fewer use one every week on real work and trust what comes back. This course closes that gap.</p>
<p>Over five modules you’ll build a practical mental model of how language models work and fail, learn which Claude features fit which jobs, write prompts that produce usable output, turn a recurring task into a workflow with human checkpoints, and run a small pilot you can show your manager.</p>
<p>You’ll follow one company through the whole course, and every module ends with an assignment you complete with your own work. By the final project, you’ll have a measured AI pilot and a one-page proposal to expand it.</p>`,
  skills: ['AI literacy', 'Claude', 'Prompt writing', 'Workflow design', 'Process improvement', 'Change management', 'Measuring ROI'],
  prereqs: 'None. You need a free Claude account and a few recurring tasks from your own job.',
  case: {
    name: 'Brightline Home Services',
    person: 'Marisol Reyes, operations manager',
    html: `<p><b>Brightline Home Services</b> is a 60-person heating, cooling and plumbing company in Houston. <b>Marisol Reyes</b> runs operations: dispatch, customer follow-ups, the weekly leadership report and a steady stream of technician notes that someone has to turn into invoices.</p>
<p>Her owner has asked her to “figure out AI” without spending much money or putting customer data at risk. Marisol has tried ChatGPT twice. Both times the output sounded fine and turned out to be partly wrong.</p>
<p>In each module you’ll see how Marisol applies the lesson, including the mistakes she makes, and then you’ll do the same with your own work.</p>
<p class="fine">Brightline and Marisol are fictional, based on situations common to small service businesses.</p>`,
  },
  welcome: {
    id: 'welcome', title: 'Welcome to AI at work',
    scenes: [
      { type: 'title', kicker: 'Course introduction', title: 'AI at work: the five skills', sub: 'Workbench', chapter: 'Welcome',
        say: "Welcome to AI at work. Over the next five modules, you're going to go from trying AI now and then, to using it on real work every week, with output you can actually trust." },
      { type: 'case', name: 'Marisol Reyes', role: 'Operations manager, Brightline Home Services', bullets: ['60 people, Houston', 'Dispatch, follow-ups, weekly reports', 'Asked to “figure out AI”'], chapter: 'Meet Marisol',
        say: "You'll follow one person through the course. Marisol Reyes runs operations at Brightline Home Services, a sixty-person heating and plumbing company in Houston. Her owner asked her to figure out AI, without spending much and without risking customer data. She's tried it twice. Both times, the answer sounded great, and turned out to be partly wrong. You've probably been there too." },
      { type: 'modules', title: 'Five modules, five skills', items: ['How AI works and fails', 'Claude and the AI toolset', 'Prompting for usable output', 'Automating repeat work', 'Proving the value'], chapter: 'The modules',
        say: "Each module teaches one skill. First, how these systems work, and where they fail. Then, the tools, and which one to reach for. Then prompting, which is really the skill of briefing well. Then automation, turning repeat work into a workflow. And finally, proving the value, so your team can actually adopt what you've learned." },
      { type: 'flow', title: 'How each module works', steps: ['Watch two short videos', 'Read the notes', 'Practice with feedback', 'Pass the quiz', 'Apply it to your work'], chapter: 'How it works',
        say: "Every module follows the same rhythm. Two short videos, a reading you can come back to, practice activities with instant feedback, a five question quiz, and an assignment you complete with your own work. The assignments build on each other, and they all feed into the final project." },
      { type: 'key', kicker: 'Before you start', text: 'Write down three tasks that ate your time last week. You’ll use them all the way through.', chapter: 'Before you start',
        say: "One thing before you start. Grab a notebook, or a note on your phone, and write down three tasks that ate your time last week. Be specific. You'll use them in almost every assignment, and by the end, at least one of them should take you half the time. Let's get started." },
    ],
  },
  modules: {
    fundamentals: {
      title: 'How AI works, and where it fails',
      objectives: ['Describe in plain words how a language model produces text', 'Predict which tasks AI will handle well and which need checking', 'Recognize the five common failure modes', 'Apply three habits that make AI output trustworthy'],
      videos: [
        { id: 'how-it-works', title: 'How language models actually work', scenes: [
          { type: 'title', kicker: 'Module 1', title: 'How language models actually work', sub: 'A working mental model, no math required', chapter: 'Intro',
            say: "Let's start with what's actually happening when you type into Claude or ChatGPT. You don't need the math. You need a mental model that's good enough to predict when it'll help you, and when it'll let you down." },
          { type: 'flow', title: 'It writes one piece at a time', steps: ['Read everything so far', 'Score every possible next word', 'Choose one', 'Repeat'], chapter: 'Next-word prediction',
            say: "Under the hood is a large language model. It reads everything in the conversation so far, and scores every possible next word, or piece of a word. It picks one, adds it, and then does the whole thing again. Thousands of times. That loop is what produces an email, a summary, or a block of code." },
          { type: 'points', title: 'How it learned', items: ['**Pre-training:** reads a huge library of text and learns its patterns', '**Fine-tuning:** learns to follow instructions and hold a conversation', '**Feedback:** people rate answers; it learns what helps'], chapter: 'Training',
            say: "It learned to do that in three stages. First, pre-training, where it reads an enormous amount of text and absorbs patterns of language and facts. Then fine-tuning, where it learns to follow instructions, so it behaves like an assistant instead of an autocomplete. And finally feedback, where people rate its answers, and it's nudged toward responses that are helpful and honest." },
          { type: 'case', name: 'Marisol’s first try', role: 'What happened', bullets: ['Asked: “What’s Texas law on HVAC warranty disclosures?”', 'Got a confident answer with a statute number', 'The statute number didn’t exist'], chapter: 'Marisol’s first try',
            say: "Here's where that matters. Marisol's first experiment was asking an AI about Texas rules for warranty disclosures. She got a confident, well written answer, complete with a statute number. When her owner's attorney checked, the statute number didn't exist. The model wasn't lying. It was producing the most plausible looking answer, and plausible isn't the same as true." },
          { type: 'key', kicker: 'The takeaway', text: 'Plausible usually matches true. When it doesn’t, nothing inside the model raises a flag.', chapter: 'Takeaway',
            say: "So here's the core idea to carry through this course. Most of the time, plausible and true line up, which is why these tools are so useful. But when they don't, there is nothing inside the model that raises a flag. That's your job. In the next video, we'll look at exactly where it tends to go wrong." },
        ] },
        { id: 'failure-modes', title: 'Where AI goes wrong, and how to catch it', scenes: [
          { type: 'compare', title: 'Strong ground and shaky ground', left: { label: 'Check closely', items: ['Exact facts, names, numbers', 'Anything recent', 'Long arithmetic', 'Sources and quotes'] }, right: { label: 'Strong', items: ['Drafting and rewriting', 'Summarizing what you give it', 'Changing tone or format', 'Brainstorming and critique'] }, chapter: 'Strengths',
            say: "Because it generates plausible text, some jobs are solid ground, and some are shaky. It's strong at drafting, rewriting, summarizing material you hand it, and changing tone or format. It's shaky on exact facts it has to recall, anything that happened recently, long calculations, and sources or quotes. Notice the pattern: when the facts are in front of it, it does well." },
          { type: 'points', title: 'Five failure modes', items: ['**Hallucination:** specific, confident, wrong', '**Stale knowledge:** the world moved on', '**Agreeing too easily** with your framing', '**Missing context** about your business', '**Drift** in long conversations'], chapter: 'Failure modes',
            say: "There are five failure modes worth knowing by name. Hallucination, like Marisol's made up statute. Stale knowledge, because training stops at a certain date. Agreeing too easily, so if you ask, isn't my plan great, you'll often hear yes. Missing context, because it knows nothing about Brightline unless someone tells it. And drift, where instructions from early in a long chat start to fade." },
          { type: 'key', kicker: 'A useful frame', text: 'Treat it like a brilliant new hire on day one: fast, well read, and missing all of your context.', chapter: 'New-hire frame',
            say: "Here's a frame that makes all five easy to remember. Treat AI like a brilliant new hire on their first day. Fast, widely read, eager to help, and missing all of your context. You wouldn't let a new hire send a customer email unchecked. You'd brief them well, and you'd review the work." },
          { type: 'points', title: 'Three habits that make output trustworthy', items: ['**Ground it:** give it the source and say “use only this”', '**Ask for uncertainty:** “mark anything you’re unsure of”', '**Verify what leaves your hands:** numbers, names, quotes'], chapter: 'Habits',
            say: "Three habits fix most of the risk. Ground it: paste or attach the actual document, and say use only this. Ask for uncertainty: tell it to mark anything it isn't sure of. And verify what leaves your hands, especially numbers, names, dates and quotes." },
          { type: 'case', name: 'Marisol’s second try', role: 'Same question, grounded', bullets: ['Attached the actual warranty policy and the state guidance PDF', '“Use only these. Cite the section for every point.”', 'Every claim traced to a page she could check'], chapter: 'Marisol’s second try',
            say: "When Marisol tried again, she attached Brightline's warranty policy and the official state guidance, and asked for a summary that cited the section behind every point. This time, every claim pointed to a page she could check, and her attorney signed off in ten minutes. Same tool. Different habits. In the practice activities, you'll spot these failures yourself." },
        ] },
      ],
      caseNote: `<h2>Case study: Marisol’s two tries</h2>
<p>Marisol’s first prompt was a question from memory: “What are Texas rules for HVAC warranty disclosures?” The answer was fluent, organized and cited a statute number. The number was invented.</p>
<p>Her second prompt attached two documents and set a rule: “Using only the attached policy and state guidance, list what we must disclose to customers. Cite the section and page for each point. If something isn’t covered, say so.” The answer was shorter, less polished, and entirely checkable.</p>
<div class="key"><b>The lesson:</b> the second answer was less impressive and far more useful. Grounded, checkable output beats confident output.</div>`,
      quizExtra: [
        { q: 'Marisol attaches Brightline’s pricing sheet and asks for a summary of service plan prices. Which part should she still check most carefully?', options: ['The tone of the summary', 'The specific prices and plan names', 'Whether it used bullet points', 'The length'], answer: 1, why: 'Even when grounded, exact figures are where a copying or reasoning slip does the most damage. Spot-check numbers against the source.' },
        { q: 'Which question is most likely to get a falsely agreeable answer?', options: ['“What are the three biggest weaknesses in this plan?”', '“Isn’t this a great plan?”', '“Summarize this plan in five bullets.”', '“List the assumptions this plan makes.”'], answer: 1, why: 'Leading questions invite agreement. Ask for weaknesses or assumptions instead.' },
      ],
    },

    'claude-tools': {
      title: 'Claude and the AI toolset',
      objectives: ['Choose between chat, Projects, artifacts, search, connectors and agents for a given job', 'Set up a Project with reference files and standing instructions', 'Use agents safely, starting with read-only tasks', 'Decide what data is safe to share with an AI tool'],
      videos: [
        { id: 'chat-projects', title: 'Chat, files and Projects', scenes: [
          { type: 'title', kicker: 'Module 2', title: 'Chat, files and Projects', sub: 'The features most people skip', chapter: 'Intro',
            say: "Most people use one feature of their AI tool: the chat box. That's a bit like using a spreadsheet only as a calculator. In this module, you'll learn what the other features are for, so you can reach for the right one without thinking." },
          { type: 'points', title: 'Chat is for one-off work', items: ['Questions, drafts, thinking out loud', 'Attach files, screenshots and spreadsheets', 'New topic, new chat'], chapter: 'Chat',
            say: "Chat is for one off work. A question, a draft, thinking something through. You can attach files, screenshots and spreadsheets, and it'll work from them, which, as you saw in module one, is the single biggest accuracy boost you've got. And a good habit: start a new chat for each new topic, so old context doesn't leak into new work." },
          { type: 'points', title: 'Projects are for recurring work', items: ['Upload reference files once', 'Write standing instructions once', 'Every chat inside starts with that context'], chapter: 'Projects',
            say: "Projects are for work you do again and again. You upload your reference files once, like templates, policies or past examples, and you write standing instructions once, like your tone and formatting rules. Then every chat you start inside the project already knows all of that. No more pasting the same background every Monday." },
          { type: 'case', name: 'Marisol’s weekly report', role: 'Before and after a Project', bullets: ['Before: 90 minutes every Friday, pasting the same context', 'Project: last 6 reports, the template, the KPI definitions', 'After: 25 minutes, mostly checking numbers'], chapter: 'Marisol’s report',
            say: "Here's Marisol's first big win. Every Friday she spent about ninety minutes on the leadership report, and every week she pasted the same background into a chat. She set up a project with the last six reports, the template, and the definitions of each metric. Now she drops in the week's numbers, and spends twenty five minutes, mostly checking figures." },
          { type: 'points', title: 'Artifacts are the deliverables', items: ['Documents, slides, sheets, small tools', 'Edit them yourself or ask for changes', 'Share a link or export'], chapter: 'Artifacts',
            say: "When the output is something you'll keep, like a document, a slide deck, a spreadsheet or a small calculator, Claude can make it as an artifact. You can edit it yourself, ask for changes, export it, or share a link. Think of the chat as the conversation, and the artifact as the deliverable that comes out of it." },
        ] },
        { id: 'search-agents', title: 'Search, connectors, agents, and staying safe', scenes: [
          { type: 'points', title: 'Search fixes stale knowledge', items: ['Looks up current pages', 'Cites its sources', 'Open the sources that matter'], chapter: 'Search',
            say: "Now the features that reach outside the chat. Web search lets Claude look up current information and cite where it found it. That fixes the stale knowledge problem. But treat the citations as a starting point: open the source for anything that matters, and check it says what the summary claims." },
          { type: 'points', title: 'Connectors bring in your own data', items: ['Email, calendar, drive, work apps', 'Read, and sometimes act', 'Only what your company approves'], chapter: 'Connectors',
            say: "Connectors link Claude to your own tools, like email, calendar, cloud drives and other work apps. That's how it can answer, what did this customer ask for last month, from your real data. Some connectors can also take actions. The rule is simple: only connect what your company has approved." },
          { type: 'flow', title: 'Agents take several steps', steps: ['You describe the goal', 'It proposes a plan', 'You approve', 'It works across tools', 'You check the result'], chapter: 'Agents',
            say: "Agents go a step further. Instead of answering once, an agent plans and carries out several steps, like reading files, filling in a spreadsheet, or browsing a site. Claude Code builds software this way, and scheduled tasks can run the same job every morning. The safe pattern: you describe the goal, it proposes a plan, you approve, it works, and you check the result, not just its summary." },
          { type: 'flow', title: 'Picking the right tool', steps: ['One-off: **chat**', 'Recurring: **Project**', 'Keeping it: **artifact**', 'Current or company data: **search or connector**', 'Many steps: **agent**'], chapter: 'Choosing',
            say: "So, which one? One off question: chat. Something you do every week: a project. Something you'll keep and share: an artifact. Needs current or company information: search or a connector. Many steps across tools: an agent. Features and plans change often, so check what your account includes." },
          { type: 'key', kicker: 'Before you paste', text: 'Would you be comfortable seeing this in a shared document? If not, check your policy, or strip the names first.', chapter: 'Data safety',
            say: "Last, a quick gut check before you paste anything. Would you be comfortable seeing it in a shared document? Customer details, passwords, health information and confidential plans need a tool your company has approved. Marisol's rule at Brightline is simple: customer names become Customer A and Customer B, unless she's in the company's approved workspace." },
        ] },
      ],
      caseNote: `<h2>Case study: Marisol’s Friday report Project</h2>
<p>Marisol’s Project instructions read: “You help me write Brightline’s weekly leadership report. Readers are the owner and two department heads, on their phones. Lead with anything that needs a decision. Use the template exactly. Use KPI names from the definitions file. If a number isn’t in what I paste, write [missing] instead of estimating.”</p>
<p>Reference files: the last six reports, the template, a one-page KPI definitions sheet.</p>
<p>The <code>[missing]</code> rule turned out to matter most: it caught two weeks where a dispatch export was incomplete, which a fluent estimate would have hidden.</p>`,
      quizExtra: [
        { q: 'Marisol wants every Monday’s dispatch summary drafted before she arrives. Which feature fits best?', options: ['A new chat each Monday', 'A scheduled agent task, reviewed when she gets in', 'An artifact', 'Web search'], answer: 1, why: 'Recurring, multi-step and time-based work is what scheduled tasks are for, with her review before anything is used.' },
        { q: 'Why did the “[missing]” rule in Marisol’s Project matter?', options: ['It made the report shorter', 'It stopped the model from filling gaps with plausible estimates', 'It changed the font', 'It hid errors'], answer: 1, why: 'Telling the model what to do when data is absent prevents confident invented numbers.' },
      ],
    },

    prompting: {
      title: 'Prompting for usable output',
      objectives: ['Write a brief with context, task, constraints, format and an example', 'Use “ask me questions first” for vague requests', 'Give specific feedback that improves a draft', 'Save working prompts as reusable templates'],
      videos: [
        { id: 'brief-it', title: 'Brief it like a colleague', scenes: [
          { type: 'title', kicker: 'Module 3', title: 'Brief it like a colleague', sub: 'Prompting is briefing', chapter: 'Intro',
            say: "Prompt engineering sounds technical. It isn't. It's the skill of briefing well, the same thing you'd do if you handed a task to a sharp colleague who'd never met your customers. Let's look at what a good brief contains." },
          { type: 'term', title: 'Marisol’s first prompt', lines: [{ t: 'Write an email to a customer about their delayed repair.' }], chapter: 'The weak prompt',
            say: "Here's the prompt Marisol wrote when a part delay pushed back a customer's AC repair. Write an email to a customer about their delayed repair. The model has to guess everything. Who's the customer? How late is it? Whose fault? What happens next? It fills every gap with the most generic option, and that's why the email sounded like a form letter." },
          { type: 'points', title: 'Five parts of a strong brief', items: ['**Context:** who you are, who it’s for, why it matters', '**Task:** the one thing you want', '**Constraints:** length, tone, must-include, must-avoid', '**Format:** what the output should look like', '**Example:** what good looks like'], chapter: 'The five parts',
            say: "A strong brief has five parts. Context: who you are, who it's for, and why it matters. Task: the one thing you want. Constraints: length, tone, what must be included, and what to avoid. Format: exactly what the output should look like. And an example of what good looks like. That last one is the most underused, and often the most powerful." },
          { type: 'term', title: 'The same request, briefed', lines: [
            { t: '[[Context]] I run operations at a Houston HVAC company.' },
            { t: 'Mrs. Patel’s AC repair slips from Tuesday to Friday:' },
            { t: 'the compressor part is back-ordered. It’s 98°F.' },
            { t: '[[Task]] Write the apology email.' },
            { t: '[[Constraints]] Under 120 words. Warm, direct, no excuses.' },
            { t: 'Offer a free portable unit until Friday.' },
            { t: '[[Format]] Subject line, then the email.' },
            { t: '[[Example]] Our voice: “We know this isn’t what you need.”' } ], chapter: 'The strong prompt',
            say: "Now the same request, briefed. Context: an HVAC company, Mrs. Patel's repair slipping from Tuesday to Friday because a part is back ordered, and it's ninety eight degrees out. Task: the apology email. Constraints: under a hundred and twenty words, warm, no excuses, and offer a free portable unit. Format: subject line, then the email. And one line in Brightline's voice. Thirty extra seconds of typing, and the first draft was nearly ready to send." },
          { type: 'points', title: 'When you’re not sure what to include', items: ['End with: “Ask me up to 3 questions before you start.”', 'It asks what a good colleague would', 'Your answers become the brief'], chapter: 'Questions first',
            say: "And when you're not sure what context to give, let it ask. End your prompt with: ask me up to three questions before you start. It'll usually ask exactly what a thoughtful colleague would ask, and your answers become the brief. It's the fastest way to turn a vague idea into a complete request." },
        ] },
        { id: 'iterate', title: 'Iterating, and building a template library', scenes: [
          { type: 'compare', title: 'Feedback that works', left: { label: 'Vague', items: ['“Make it better”', '“Too long”', '“Sounds like AI”'] }, right: { label: 'Specific', items: ['“Open with the new date, not the apology”', '“Cut to 80 words; drop paragraph two”', '“Remove ‘seamless’ and ‘rest assured’”'] }, chapter: 'Feedback',
            say: "The first answer is a draft, not a verdict. How you respond to it matters as much as the original prompt. Vague feedback, like make it better, gets vague changes. Specific feedback gets specific changes. Open with the new date, not the apology. Cut it to eighty words. Remove the phrases that sound canned." },
          { type: 'points', title: 'Make it critique itself', items: ['“Review your draft against my goal”', '“List three weaknesses, then fix them”', 'Works for emails, plans, analysis'], chapter: 'Self-critique',
            say: "A useful trick: ask it to critique its own work. Review your draft against my goal, list three weaknesses, then fix them. It often catches the same things you would, and it saves a round of back and forth. This works just as well for plans and analysis as it does for emails." },
          { type: 'flow', title: 'From one good prompt to a template', steps: ['A prompt works', 'Replace specifics with [blanks]', 'Save it in a Project', 'Reuse and refine'], chapter: 'Templates',
            say: "When a prompt works, don't let it disappear into your chat history. Replace the specifics with blanks, like customer name, new date, and what we're offering. Save it in a project or a notes file. Then reuse it, and refine it each time something comes out wrong." },
          { type: 'case', name: 'Marisol’s template library', role: 'Six weeks in', bullets: ['Delay apology email', 'Technician notes → invoice line items', 'Friday leadership report', 'Job posting from a hiring manager’s notes'], chapter: 'Marisol’s library',
            say: "Six weeks in, Marisol had a small library. A delay apology email. Technician notes turned into invoice line items. The Friday report. A job posting from a hiring manager's rough notes. Four templates, used dozens of times a month. That's where the real time savings came from, not from any single clever prompt." },
          { type: 'key', kicker: 'The takeaway', text: 'Ten good templates will do more for your week than any single clever prompt.', chapter: 'Takeaway',
            say: "So the takeaway for this module. Brief it like a colleague, give specific feedback, and save what works. Ten good templates will do more for your week than any clever prompt you'll ever write. In the practice section, you'll build one." },
        ] },
      ],
      caseNote: `<h2>Case study: the delay email, before and after</h2>
<table><tr><th>Version</th><th>What came back</th></tr>
<tr><td>“Write an email to a customer about their delayed repair.”</td><td>A 220-word form letter with “we apologize for any inconvenience”, no date and no offer.</td></tr>
<tr><td>The five-part brief</td><td>A 104-word email with the new date in the first line, the reason in one sentence, and the portable-unit offer. Marisol changed two words and sent it.</td></tr></table>
<p>Her saved template: <code>I run operations at [company]. [Customer]'s [service] moves from [old date] to [new date] because [reason]. Write the apology email. Under 120 words, warm, no excuses. Offer [make-good]. Subject line, then email. Our voice: "[example line]".</code></p>`,
      quizExtra: [
        { q: 'Which addition would most improve “Write a job posting for a dispatcher”?', options: ['“Make it really good”', 'The actual duties, schedule, pay range, location and one example posting you liked', '“Use professional language”', 'Asking for it in capital letters'], answer: 1, why: 'Real details and an example remove the guesswork the model would otherwise fill with generic text.' },
        { q: 'A prompt worked well. What should you do next?', options: ['Nothing, it’s in your chat history', 'Save it with [blanks] in a Project or notes file', 'Delete the chat', 'Post it publicly'], answer: 1, why: 'Templates turn a one-time win into a repeatable one.' },
      ],
    },

    automation: {
      title: 'Automating repeat work',
      objectives: ['Score tasks for automation value and risk', 'Map a workflow as trigger, input, AI step, check and output', 'Decide which steps to fully automate and which need a person', 'Write strict prompts for automated steps, with a rule for unclear cases'],
      videos: [
        { id: 'find-work', title: 'Finding work worth automating', scenes: [
          { type: 'title', kicker: 'Module 4', title: 'Finding work worth automating', sub: 'From doing it with AI, to having it done', chapter: 'Intro',
            say: "So far, you've used AI one conversation at a time. Automation is the next step: you take something you repeat, write down the steps once, and let a workflow run them, with you checking the parts that matter. The first skill is picking the right task." },
          { type: 'points', title: 'Good candidates share four traits', items: ['**Frequent:** weekly or more', '**Same shape** every time', '**Clear inputs:** an email, a form, a file', '**Cheap mistakes,** or easy to review'], chapter: 'Four traits',
            say: "Good candidates share four traits. They happen often, weekly or more. They have the same shape every time. They start from a clear input, like an email, a form, or a file. And a mistake is cheap, or easy to catch before it matters." },
          { type: 'stat', value: '15 × 20', label: 'A 15-minute task done 20 times a month is 5 hours back.', chapter: 'The math',
            say: "Then do the math. Minutes saved per run, times runs per month. A fifteen minute task done twenty times a month is five hours. A two hour task you do once a quarter barely registers. Frequency matters more than size." },
          { type: 'case', name: 'Marisol’s shortlist', role: 'Scored on the four traits', bullets: ['Technician notes → invoice lines: 40/week, same shape. Top pick.', 'Weekly report: done with a Project already', 'Hiring decisions: about people. Keep manual.'], chapter: 'Marisol’s shortlist',
            say: "Marisol scored her list. At the top: turning technician notes into invoice line items. About forty a week, always the same shape, and a person already reviews every invoice. The weekly report was already handled with a project. And screening job applicants? That's a decision about people, so it stays with people." },
          { type: 'key', kicker: 'Start small', text: 'Automate one step of one task. Measure it. Then add the next step.', chapter: 'Start small',
            say: "The most common mistake is trying to automate a whole process at once. Pick one step of one task, run it for two weeks, measure the time it saves and how often you correct it, and only then add the next step. In the next video, we'll design that first workflow." },
        ] },
        { id: 'design-workflow', title: 'Designing a workflow with people in the loop', scenes: [
          { type: 'flow', title: 'Every workflow has the same skeleton', steps: ['**Trigger**', '**Input**', '**AI step**', '**Check**', '**Output**'], chapter: 'Skeleton',
            say: "Every workflow has the same skeleton. A trigger that starts it. The input it reads. The AI step, where it classifies, extracts or drafts. A check, where a person reviews. And the output, where the result lands." },
          { type: 'flow', title: 'Marisol’s invoice workflow', steps: ['Tech submits job notes', 'Notes text', 'AI drafts line items + flags', 'Billing clerk approves', 'Invoice in QuickBooks'], chapter: 'Example',
            say: "Here's Marisol's version. A technician submits job notes from the field app. That's the trigger. The notes text is the input. The AI step drafts invoice line items using Brightline's price book, and flags anything it can't match. The billing clerk approves. And the output is a draft invoice in their accounting system." },
          { type: 'compare', title: 'How much to hand off', left: { label: 'Keep a person in the loop', items: ['Anything a customer sees', 'Anything involving money', 'Decisions about people'] }, right: { label: 'Safe to fully automate', items: ['Tagging and sorting', 'Moving data into a sheet', 'Summaries just for you'] }, chapter: 'Hand-off levels',
            say: "Decide how much to hand off at each step. Keep a person in the loop for anything a customer sees, anything involving money, and decisions about people. Fully automate low risk internal steps, like tagging, moving data into a sheet, or summaries only you will read. Most good workflows mix both." },
          { type: 'term', title: 'Automated prompts must be strict', lines: [
            { t: 'Convert these job notes into invoice line items.' },
            { t: 'Use ONLY codes from the attached price book.' },
            { t: '[[Return JSON:]] [{"code","description","qty"}]' },
            { t: '[[If unsure]] about any item, add it with code "REVIEW"' },
            { t: 'and explain why in the description.' } ], chapter: 'Strict prompts',
            say: "Prompts inside a workflow have to be stricter than chat prompts, because nobody's there to clarify. Marisol's says: use only codes from the price book, return a fixed format, and if you're unsure about any item, mark it review and explain why. That last rule is the most important line in the whole workflow." },
          { type: 'case', name: 'Two weeks later', role: 'Marisol’s results', bullets: ['Invoice prep: 6 minutes → 2 minutes each', '1 in 12 items flagged REVIEW, mostly correct flags', 'One wrong price caught by the clerk, so the prompt was fixed'], chapter: 'Results',
            say: "After two weeks, invoice prep dropped from about six minutes to two. About one in twelve items got flagged for review, and most of those flags were right to be raised. The clerk caught one wrong price, and Marisol fixed the prompt. That's what a healthy workflow looks like: faster, with a person catching what matters." },
        ] },
      ],
      caseNote: `<h2>Case study: Brightline’s invoice workflow</h2>
<table><tr><th>Part</th><th>Brightline’s version</th></tr>
<tr><td>Trigger</td><td>A technician submits job notes in the field app</td></tr>
<tr><td>Input</td><td>The notes text, plus the price book file</td></tr>
<tr><td>AI step</td><td>Draft line items as JSON using only price book codes; flag unclear items as REVIEW</td></tr>
<tr><td>Check</td><td>The billing clerk approves every invoice</td></tr>
<tr><td>Output</td><td>A draft invoice in the accounting system</td></tr></table>
<p>Marisol tested the prompt by hand on 10 past jobs before connecting anything. It got 8 right on the first pass. Two fixes to the prompt (how to handle after-hours fees, and parts the customer supplied) got it to 10 of 10.</p>`,
      quizExtra: [
        { q: 'Before connecting an automation tool, what should you do with the AI step’s prompt?', options: ['Nothing, test it live', 'Test it by hand on several real past examples until it gets them right', 'Make it as short as possible', 'Ask the AI to write it without examples'], answer: 1, why: 'If it can’t do the job reliably in chat on real examples, it won’t do it reliably in a workflow.' },
        { q: 'Which step in Marisol’s workflow should never be fully automated?', options: ['Tagging the job type', 'Sending the final invoice to the customer without review', 'Saving notes to a sheet', 'Sending Marisol a daily count'], answer: 1, why: 'It’s customer-facing and involves money, so a person approves.' },
      ],
    },

    business: {
      title: 'Proving the value',
      objectives: ['Choose a pilot with high volume, low risk, easy measurement and a willing team', 'Measure a baseline and a result honestly', 'Write a one-page result that leads with the number', 'Plan training and guardrails for adoption'],
      videos: [
        { id: 'pilot', title: 'Picking and measuring a pilot', scenes: [
          { type: 'title', kicker: 'Module 5', title: 'Picking and measuring a pilot', sub: 'From personal wins to a team result', chapter: 'Intro',
            say: "You've got the skills. Now let's turn personal wins into something a team can adopt. That means a pilot: a small, measured test with a clear before and after." },
          { type: 'points', title: 'Where businesses find time', items: ['**Sales:** research, call prep, follow-ups', '**Marketing:** briefs, drafts, reporting', '**Support:** triage, reply drafts, help articles', '**Ops and finance:** summaries, data cleanup', '**Everyone:** notes, email, documents'], chapter: 'Common wins',
            say: "Across most businesses, the savings show up in the same places. Sales uses AI for research, call prep and follow ups. Marketing for briefs, drafts and reporting. Support for triage and reply drafts. Operations and finance for summaries and data cleanup. And everyone, for meeting notes, email and documents." },
          { type: 'flow', title: 'A good pilot is', steps: ['High **volume**', 'Low **risk**', 'Easy to **measure**', 'Wanted by the **team**'], chapter: 'Choosing',
            say: "A good pilot is high volume, so savings add up. Low risk, so mistakes are cheap while people learn. Easy to measure, like minutes per task. And wanted by the team doing it. A willing team on a decent use case beats a reluctant team on a perfect one." },
          { type: 'points', title: 'Measure before you start', items: ['Time per task today', 'Error or rework rate', 'Volume per week', 'Same measures after 2–4 weeks'], chapter: 'Baseline',
            say: "And measure before you start, or you'll never prove anything. Time per task, error or rework rate, and volume. Then run the pilot for two to four weeks, and measure the same things again." },
          { type: 'case', name: 'Brightline’s pilot', role: 'Customer follow-ups, 3 dispatchers, 4 weeks', bullets: ['Baseline: 7 min per follow-up, 210 a week', 'After: 3 min, same complaint rate', '≈ 14 hours a week back across the team'], chapter: 'Brightline’s pilot',
            say: "Marisol's team pilot was customer follow up messages after each visit. Three dispatchers, four weeks. The baseline was seven minutes per follow up, about two hundred and ten a week. With a shared project and two templates, it dropped to three minutes, with no change in customer complaints. That's roughly fourteen hours a week back." },
        ] },
        { id: 'make-the-case', title: 'Making the case, and what comes next', scenes: [
          { type: 'term', title: 'Lead with the number', lines: [
            { t: '[[Result]] Follow-ups: 7 min → 3 min each (4 weeks,' }, { t: '3 dispatchers, ~840 messages). Complaints unchanged.' }, { t: '[[Ask]] Roll out to all 6 dispatchers; 1 hr training.' }, { t: '[[Risk]] Customer data stays in our approved workspace;' }, { t: 'every message is read before it’s sent.' } ], chapter: 'The one-pager',
            say: "When you write it up, lead with the number. Marisol's first line: follow ups went from seven minutes to three over four weeks, with three dispatchers and about eight hundred and forty messages, and complaints didn't change. Then the ask: roll out to all six dispatchers, with one hour of training. Then the risk, and how it's handled." },
          { type: 'points', title: 'Manage the risks up front', items: ['**Data:** approved tools for each kind of data', '**Accuracy:** who checks what', '**Disclosure:** honesty where customers rely on it', '**Skills:** keep people practiced at the core work'], chapter: 'Risks',
            say: "Manage the risks before anyone asks. Data: which tool is approved for which data. Accuracy: which outputs get checked, and by whom. Disclosure: be honest when customers rely on something AI wrote. And skills: keep people practiced at the core work, so they can tell when the output's wrong." },
          { type: 'points', title: 'Adoption takes more than access', items: ['Train with real examples from their work', 'Share the templates, not just the tool', 'Collect wins and failures in one place', 'Name an owner for each workflow'], chapter: 'Adoption',
            say: "And remember that access isn't adoption. Train people with real examples from their own work. Share the templates, not just the login. Keep one place where people post what worked and what didn't. And give each workflow an owner, so it keeps improving after the pilot ends." },
          { type: 'flow', title: 'The whole course in one line', steps: ['Understand it', 'Brief it well', 'Automate the repeat work', 'Prove the value', 'Do it again'], chapter: 'Recap',
            say: "That's the whole course in one line. Understand how it works and fails. Brief it well. Automate the repeat work, with people in the loop. Prove the value with real numbers. And then pick the next task, and do it again." },
          { type: 'key', kicker: 'Final project', text: 'Run your own pilot, measure it, and write the one-page result.', chapter: 'Final project',
            say: "Your final project puts all of it together. You'll run your own small pilot, measure it honestly, and write the one page result, the same document Marisol took to her owner. Complete it, and you've earned your certificate. Good luck, and thanks for learning with us." },
        ] },
      ],
      caseNote: `<h2>Case study: Marisol’s one-page result</h2>
<pre>Result: Post-visit follow-ups dropped from 7 to 3 minutes each over 4 weeks
(3 dispatchers, ~840 messages). Customer complaints: 4 vs 5 the month before.

Ask: Roll out to all 6 dispatchers. 1-hour training using our templates.
Cost: existing Claude Team seats; no new spend.

How it works: shared Project with our tone guide, service list and 2 templates.
Dispatchers read and edit every message before sending.

Risks: customer data stays in our approved workspace. Templates reviewed monthly.
Owner: Marisol. Next pilot: invoice line items (already tested, 6 → 2 min).</pre>
<p>Her owner approved the rollout in one reply. The number, the ask and the risk all fit on a phone screen.</p>`,
      quizExtra: [
        { q: 'Marisol’s pilot cut follow-ups from 7 to 3 minutes. Why does she also report complaint numbers?', options: ['To make the report longer', 'To show quality didn’t drop while speed improved', 'Because AI requires it', 'To blame dispatchers'], answer: 1, why: 'Speed gains only count if quality holds. A quality measure makes the result credible.' },
        { q: 'What most helps a successful pilot spread to the rest of a team?', options: ['Sending everyone a login', 'Training with real examples, shared templates and a named owner', 'A company-wide announcement', 'Banning other tools'], answer: 1, why: 'People adopt what they’ve seen work on their own tasks, with templates and support.' },
      ],
    },
  },
  project: {
    title: 'Final project: run and report an AI pilot',
    minutes: 120,
    brief: 'Run a two-week pilot on one recurring task from your own work, measure it against a baseline, and write the one-page result you would send to your manager.',
    steps: ['Pick one task from your module 4 workflow map.', 'Time it at least three times the usual way. Note volume per week and any rework.', 'Run it with AI for two weeks using your template or Project. Log the time per run and what you had to fix.', 'Calculate the average time before and after, and the hours saved per month.', 'Write a one-page result: result (with the number), ask, how it works, risks and the owner, next step.', 'Share it with your manager or a colleague and note their response.'],
    rubric: ['Names one specific, recurring task and who does it', 'Includes a measured baseline and a measured result over at least two weeks', 'Includes a quality measure, not just speed', 'States the main risk and how it is handled', 'Opens with the result and makes a clear ask', 'Was shared with at least one person at work'],
    prompt: "Here's my two-week AI pilot log:\n[paste baseline times, pilot times and notes]\n\n1. Calculate average time before and after, and hours saved per month at this volume.\n2. Summarize the quality issues I logged.\n3. Draft a one-page result: Result (lead with the number), Ask, How it works, Risks and owner, Next step. Under 200 words.\n4. Critique it as a skeptical manager and tell me what's missing.",
  },
};
