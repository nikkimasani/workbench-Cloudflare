window.COURSE_PLUS = window.COURSE_PLUS || {};
COURSE_PLUS['ai-marketing'] = {
  subtitle: 'Use AI for customer research, on-brand content, creative, testing and reporting, without sounding generic or making claims you can’t back up.',
  hours: 6,
  about: `<p>AI has made marketing content almost free to produce, which is exactly why so much of it now sounds the same. The marketers who stand out use AI for the work that makes marketing better: real customer insight, a recognizable voice, sharper creative, honest tests and clear reporting.</p>
<p>In this course you’ll mine real customer language into positioning, build a voice guide AI can follow, design a repeatable visual system for social, run one-variable campaign tests, and turn exports into a one-page report that leads with a decision.</p>
<p>You’ll follow a small marketing team through a full quarter, and finish with a campaign plan and results report built on your own brand.</p>`,
  skills: ['Customer research', 'Positioning', 'Brand voice', 'Content strategy', 'Social creative', 'A/B testing', 'Marketing analytics'],
  prereqs: 'Basic marketing experience helps. You need a Claude account and access to some of your own customer feedback or campaign data.',
  case: {
    name: 'Reel House',
    person: 'Dana Brooks, head of marketing',
    html: `<p><b>Reel House</b> is a 12-person streaming startup with about 400 hand-picked independent films and a new pick every Friday. <b>Dana Brooks</b> is the entire marketing department, plus one part-time designer.</p>
<p>Trial sign-ups have stalled. The big platforms outspend Reel House a thousand to one, and Dana’s AI-written posts have started to sound like everyone else’s.</p>
<p>Over one quarter, you’ll watch her rebuild Reel House’s marketing around customer language, a real voice, a visual system and honest tests, and you’ll do the same for your brand.</p>
<p class="fine">Reel House and Dana are fictional, based on situations common to small subscription brands.</p>`,
  },
  welcome: {
    id: 'welcome', title: 'Welcome to AI for marketing',
    scenes: [
      { type: 'title', kicker: 'Course introduction', title: 'AI for marketing', sub: 'Workbench', chapter: 'Welcome',
        say: "Welcome to AI for marketing. This course isn't about producing more content. It's about using AI to produce better marketing, grounded in what your customers actually say." },
      { type: 'case', name: 'Dana Brooks', role: 'Head of marketing, Reel House', bullets: ['Indie film streaming, 12 people', 'A team of one, plus a part-time designer', 'Trials stalled; posts sound generic'], chapter: 'Meet Dana',
        say: "You'll follow Dana Brooks. She's the whole marketing team at Reel House, a small streaming service for independent films. Trial sign ups have stalled. The big platforms outspend her a thousand to one. And lately, her AI written posts sound like everybody else's. Over one quarter, you'll watch her turn that around." },
      { type: 'modules', title: 'Five modules', items: ['Research and positioning', 'A content engine with a real voice', 'Visuals, carousels and video', 'Campaigns and testing', 'Analytics and reporting'], chapter: 'The modules',
        say: "Five modules. Research and positioning, where AI listens to your customers at scale. A content engine that sounds like you. Visuals, carousels and short video, with a system that makes you recognizable. Campaigns and testing, so you learn what actually works. And analytics and reporting, so your work gets funded." },
      { type: 'key', kicker: 'The principle', text: 'Use AI where it makes the marketing better, not just faster.', chapter: 'The principle',
        say: "One principle runs through everything. Use AI where it makes the marketing better, not just faster. Speed is easy now. Insight, voice, and honesty are what still set brands apart." },
      { type: 'key', kicker: 'Before you start', text: 'Collect 50 pieces of real customer feedback: reviews, tickets, survey answers.', chapter: 'Before you start',
        say: "Before module one, gather at least fifty pieces of real customer feedback. Reviews, support tickets, survey answers, sales call notes. Remove names and personal details. You'll use them in the very first assignment, and they'll shape everything after it." },
    ],
  },
  modules: {
    research: {
      title: 'Research and positioning',
      objectives: ['Ground AI research in real customer material instead of invented personas', 'Run a review-mining analysis with counts and traceable quotes', 'Draft positioning that passes the competitor test', 'Spot unsourced statistics and claims before they reach a deck'],
      videos: [
        { id: 'listening', title: 'Listening to customers at scale', scenes: [
          { type: 'title', kicker: 'Module 1', title: 'Listening to customers at scale', sub: 'Start from what customers actually say', chapter: 'Intro',
            say: "The most valuable thing AI can do for a marketer isn't writing. It's listening. It can read hundreds of reviews, survey answers and support tickets in a minute, and tell you what customers really care about, in their own words." },
          { type: 'compare', title: 'Two ways to research with AI', left: { label: 'Invented', items: ['“Describe our ideal customer”', 'A persona from nowhere', 'Stats nobody can source'] }, right: { label: 'Grounded', items: ['“Here are 200 reviews; find the themes”', 'Counts per theme', 'Quotes you can trace'] }, chapter: 'Two ways',
            say: "There are two ways to research with AI. The invented way: describe our ideal customer. You get a persona that sounds right and came from nowhere. The grounded way: here are two hundred reviews, find the themes, count them, and quote them. One is a guess. The other is evidence." },
          { type: 'points', title: 'Where to find raw material', items: ['Your reviews and app store comments', 'Competitors’ reviews: their gaps are your openings', 'Support tickets and sales notes', 'Surveys and interview transcripts', 'Forums and Reddit threads'], chapter: 'Sources',
            say: "Raw material is everywhere. Your own reviews. Your competitors' reviews, especially the complaints, because their gaps are your openings. Support tickets and sales notes. Survey answers and interviews. And forums, where customers talk to each other without you in the room. Strip out names and personal details before you paste anything." },
          { type: 'term', title: 'Dana’s review-mining prompt', lines: [
            { t: 'Here are 180 numbered reviews: Reel House and 2 rivals.' }, { t: '[[Group]] why people love or leave each service.' }, { t: '[[Count]] reviews per theme.' }, { t: '[[Quote]] 2 exact phrases per theme, with review numbers.' }, { t: '[[Only]] use these reviews. Flag thin themes.' } ], chapter: 'The prompt',
            say: "Here's the prompt Dana used, with a hundred and eighty numbered reviews of Reel House and two competitors. Group the reasons people love or leave each service. Count the reviews in each theme. Quote two exact phrases per theme, with the review number, so she could check them. Use only these reviews, and flag any theme that's thin." },
          { type: 'case', name: 'What Dana found', role: 'Top themes', bullets: ['41 reviews: “no ads” was the reason they subscribed', '33: big platforms are “huge but nothing to watch”', 'Her own posts led with the catalog size: 400 films'], chapter: 'What Dana found',
            say: "The results surprised her. Forty one reviews said no ads was the reason they subscribed. Thirty three described the big platforms as huge, but nothing to watch. Meanwhile, Dana's own posts had been leading with catalog size, four hundred films, which almost nobody mentioned. Her customers were telling her what to say, and she hadn't been listening." },
        ] },
        { id: 'positioning', title: 'From insight to positioning', scenes: [
          { type: 'flow', title: 'Positioning in five parts', steps: ['**Who** it’s for', 'The **problem** they feel', 'Their current **alternative**', 'What you do **differently**', '**Proof**'], chapter: 'Five parts',
            say: "Insight becomes positioning in five parts. Who it's for. The problem they feel, in their own words. The alternative they use today. What you do differently. And the proof that you actually do." },
          { type: 'compare', title: 'The competitor test', left: { label: 'Fails', items: ['“The ultimate streaming experience for movie lovers”', 'Any rival could say it'] }, right: { label: 'Passes', items: ['“For film fans tired of scrolling past the same blockbusters”', 'Specific, provable, theirs alone'] }, chapter: 'Competitor test',
            say: "Then run the competitor test. Could a rival sign the same sentence? The ultimate streaming experience for movie lovers fails instantly. Every service could say it. For film fans tired of scrolling past the same blockbusters passes, because it's specific, it's in customers' words, and the big platforms can't claim it." },
          { type: 'term', title: 'Reel House, repositioned', lines: [
            { t: 'For film fans [[tired of scrolling past the same blockbusters]],' }, { t: 'Reel House is the streaming service that' }, { t: '[[hand-picks one great independent film every Friday]].' }, { t: 'Unlike the big platforms, [[there are no ads, ever]],' }, { t: 'and every film is chosen by a person, not an algorithm.' } ], chapter: 'Dana’s statement',
            say: "Here's where Dana landed. For film fans tired of scrolling past the same blockbusters, Reel House is the streaming service that hand picks one great independent film every Friday. Unlike the big platforms, there are no ads, ever, and every film is chosen by a person, not an algorithm. Nearly every phrase came from a real review." },
          { type: 'points', title: 'Check every claim', items: ['Market sizes and growth rates: open the original source', 'Quotes: trace each to a real person', 'Competitor prices and features: check on publish day'], chapter: 'Claims',
            say: "One warning before you take positioning into a deck. Any statistic, market size or quote AI gives you without a source is a draft, not a fact. Dana's first AI summary included a market size and a Gen Z survey statistic. Neither existed. Open the source for every number, or leave it out." },
          { type: 'key', kicker: 'The takeaway', text: 'Your customers have already written your best copy. Your job is to find it.', chapter: 'Takeaway',
            say: "So here's the takeaway. Your customers have already written your best copy, scattered across reviews, tickets and threads. AI is the fastest way to find it. Your assignment is to mine fifty real pieces of feedback, and draft positioning that passes the competitor test." },
        ] },
      ],
      caseNote: `<h2>Case study: Reel House’s research</h2>
<table><tr><th>Theme</th><th>Reviews</th><th>Example phrase (review #)</th></tr>
<tr><td>No ads</td><td>41</td><td>“the only service that doesn’t interrupt the movie” (#57)</td></tr>
<tr><td>Rivals: huge but nothing to watch</td><td>33</td><td>“40 minutes scrolling, then I give up” (#12)</td></tr>
<tr><td>Friday pick ritual</td><td>19</td><td>“Friday night is Reel House night now” (#140)</td></tr>
<tr><td>Wants more documentaries</td><td>6 (thin)</td><td>“more docs please” (#88)</td></tr></table>
<p>Dana spot-checked ten quotes against the source reviews before using any of them. Two needed small corrections to match the original wording exactly.</p>`,
      quizExtra: [
        { q: 'Dana’s posts led with “400 films”, but only a few reviews mentioned catalog size. What should she do?', options: ['Keep leading with catalog size', 'Lead with what customers actually value, like “no ads” and the curated Friday pick', 'Add more films', 'Stop posting'], answer: 1, why: 'Messaging should follow what customers say matters, not what the company assumes.' },
        { q: 'Which theme from Dana’s analysis should she treat cautiously?', options: ['No ads (41 reviews)', 'Huge but nothing to watch (33)', 'Wants more documentaries (6, flagged thin)', 'All of them equally'], answer: 2, why: 'Thin themes are early signals worth watching, not a basis for big decisions yet.' },
      ],
    },

    voice: {
      title: 'A content engine with a real voice',
      objectives: ['Recognize the patterns that make content read as AI-generated', 'Write a voice guide with traits, never-say words and real examples', 'Run a weekly repurposing engine from one core piece', 'Do a fast human edit pass before publishing'],
      videos: [
        { id: 'voice-guide', title: 'Why AI content sounds the same, and the fix', scenes: [
          { type: 'title', kicker: 'Module 2', title: 'Why AI content sounds the same', sub: 'And how a voice guide fixes it', chapter: 'Intro',
            say: "AI made content cheap. That's the problem. When anyone can publish ten posts a day, generic writing becomes invisible. In this module, you'll get the volume without losing your voice." },
          { type: 'points', title: 'Readers can hear it', items: ['Stock words: unlock, elevate, seamless, delve', 'Everything in threes', '“It’s not just X, it’s Y”', 'Big promises, no specifics', 'Every post ends with a question'], chapter: 'AI tells',
            say: "Readers can hear AI writing now. Stock words like unlock, elevate, seamless, and delve. Everything arranged in threes. The it's not just this, it's that move. Big promises with nothing specific behind them. And every post ending with a question. None of these are wrong alone. Together, they say nobody really wrote this." },
          { type: 'case', name: 'Dana’s old caption', role: 'Generated, published, ignored', bullets: ['“Unlock a seamless cinematic journey that elevates your movie nights.”', '0.4% engagement', 'Not one comment'], chapter: 'Dana’s old caption',
            say: "Here's one of Dana's old captions. Unlock a seamless cinematic journey that elevates your movie nights. It took ten seconds to generate, and it sank without a trace. Zero comments. The problem wasn't the AI. It was that the AI had nothing specific to work with." },
          { type: 'points', title: 'A voice guide AI can follow', items: ['3 traits, each as “this, not that”', 'Words you use, and words you never use', '5 real examples of your best writing', 'Format rules for each channel'], chapter: 'The voice guide',
            say: "The fix is a voice guide written for AI to follow. Three traits, each as this, not that, like warm, not gushing. Words you use, and words you never use. Five real examples of your best writing. And format rules for each channel. Put it in a project, and every draft starts on brand." },
          { type: 'term', title: 'Reel House’s voice guide (excerpt)', lines: [
            { t: '[[We are]] warm, not gushing · direct, not blunt' }, { t: '        film-nerdy, not snobby' }, { t: '[[We say]] films, picks, Friday night, hand-picked' }, { t: '[[Never]] content, unlock, elevate, binge-worthy, seamless' }, { t: '[[Style]] short sentences, one idea, real titles and details' } ], chapter: 'Dana’s guide',
            say: "Here's part of Dana's. Warm, not gushing. Direct, not blunt. Film nerdy, not snobby. Words they use: films, picks, Friday night. Words they never use: content, unlock, elevate, binge worthy, seamless. Short sentences, one idea per post, and always a real film title or detail." },
        ] },
        { id: 'engine', title: 'The content engine: briefs, repurposing and the edit pass', scenes: [
          { type: 'flow', title: 'One idea, a week of content', steps: ['One **core piece**', 'Pull 5 **angles**', 'Adapt per **channel**', 'Human **edit**', 'Schedule'], chapter: 'The engine',
            say: "Now the engine. Start with one strong core piece each week, an article, a video, an interview. Ask AI to pull five distinct angles from it. Adapt each angle to its channel, a carousel, a short video script, an email. Do a human edit pass. Then schedule. One idea becomes a week of connected content." },
          { type: 'term', title: 'Every piece starts with a brief', lines: [
            { t: '[[Goal]] trial sign-ups' }, { t: '[[Reader]] film fans tired of algorithm picks' }, { t: '[[One idea]] a person picks every film' }, { t: '[[Proof]] “finally, a good Friday night” (review 140)' }, { t: '[[Channel]] Instagram carousel, 7 slides' }, { t: '[[CTA]] start the free week' } ], chapter: 'The brief',
            say: "Every piece starts with a two minute brief. The goal. The reader. The one idea it carries, and only one. The proof. The channel and format. And the call to action. With a brief and the voice guide, the first draft is usually most of the way there." },
          { type: 'points', title: 'The five-minute edit pass', items: ['Cut the first sentence. It’s usually throat-clearing', 'Swap one vague claim for a specific fact', 'Read it aloud: would you say it?', 'Delete anything on the never list'], chapter: 'Edit pass',
            say: "Never publish the first draft. Do a five minute edit pass. Cut the first sentence, which is usually throat clearing. Swap one vague claim for a specific fact. Read it out loud, and change anything you'd never actually say. And delete anything on your never list." },
          { type: 'case', name: 'Dana’s new caption', role: 'Same week, with the guide and an edit', bullets: ['“Friday’s pick runs 94 minutes, has three lines of dialogue, and will ruin every other heist movie for you.”', '3.1% engagement, 46 comments', 'Most asked for the title'], chapter: 'Dana’s new caption',
            say: "Here's Dana's caption the week after. Friday's pick runs ninety four minutes, has three lines of dialogue, and will ruin every other heist movie for you. Same AI tool. But now it had a voice guide, a brief, and a five minute human edit. Engagement went from under half a percent to three percent, and most of the comments asked for the title." },
          { type: 'key', kicker: 'The rule', text: 'AI drafts. You decide what’s true, what’s interesting and what sounds like you.', chapter: 'Takeaway',
            say: "So here's the rule for this module. AI drafts. You decide what's true, what's interesting, and what sounds like you. Those three calls are the job. Your assignment is to write your own voice guide, and run one full cycle of the engine." },
        ] },
      ],
      caseNote: `<h2>Case study: one week of Reel House content</h2>
<p><b>Core piece:</b> a 6-minute video of Reel House’s curator explaining why she chose that Friday’s heist film.</p>
<p><b>Five angles the AI proposed:</b> the three-lines-of-dialogue hook · how a person picks every film · “the heist movie you haven’t seen” · behind the scenes with the curator · “if you liked [famous heist film], try this”.</p>
<p><b>What Dana shipped:</b> a 7-slide carousel (angle 2), a 30-second Reel (angle 1), and the Friday email (angle 3). She cut the fourth angle because it repeated the video, and the fifth because naming another studio’s film in ads needed a rights check.</p>`,
      quizExtra: [
        { q: 'What made Dana’s second caption work when the first didn’t?', options: ['A newer AI model', 'A voice guide, a specific brief and a human edit with a real detail', 'More hashtags', 'Posting at midnight'], answer: 1, why: 'Specific inputs and a human edit produced a caption only Reel House could have written.' },
        { q: 'Which belongs on a “never say” list?', options: ['Your product name', 'Specific film titles', 'Generic stock words like “unlock” and “seamless”', 'Your call to action'], answer: 2, why: 'Never-say lists remove the filler that makes content read as generic.' },
      ],
    },

    creative: {
      title: 'Visuals, carousels and short video',
      objectives: ['Define a five-rule visual system for a brand', 'Structure carousels with the hook-to-CTA arc', 'Use AI image tools for the right jobs', 'Apply rights, likeness and disclosure rules to AI creative'],
      videos: [
        { id: 'system', title: 'A visual system and the carousel arc', scenes: [
          { type: 'title', kicker: 'Module 3', title: 'A visual system and the carousel arc', sub: 'Make creative that looks like one brand', chapter: 'Intro',
            say: "Visual content is where AI can save the most time, and where it can make a brand look the most generic. The difference is a system. Let's build one, and then use it on the format that rewards it most: the carousel." },
          { type: 'points', title: 'Five rules make a system', items: ['A fixed frame: margins, logo spot, footer', '2–3 background colors, rotated', 'One accent color, one job', 'Two typefaces', 'One idea per slide'], chapter: 'The system',
            say: "A visual system is just five rules. A fixed frame, the same margins, logo spot and footer on every slide. Two or three background colors that rotate, so each swipe feels fresh. One accent color, with one job. Two typefaces. And one idea per slide. Rules like these are what make a feed recognizable at a glance." },
          { type: 'flow', title: 'The carousel arc', steps: ['**Hook**', '**Problem**', '**Turn**', '**Value**', '**Proof**', '**CTA**'], chapter: 'The arc',
            say: "Carousels that get swiped to the end tend to follow one arc. A hook that stops the scroll. The problem, in the reader's words. The turn, where your idea comes in. The value, the useful part they came for. Proof. And one clear call to action, at the end, after you've given something." },
          { type: 'case', name: 'Reel House’s carousel', role: '7 slides', bullets: ['1 Hook: “You spent 40 minutes choosing a movie last night.”', '2 Problem: “Huge catalogs. Nothing to watch.”', '3 Turn → 4–5 Value → 6 Proof → 7 CTA'], chapter: 'Dana’s carousel',
            say: "Dana's first carousel opened with: you spent forty minutes choosing a movie last night. The problem slide used a customer's exact words: huge catalogs, nothing to watch. Then the turn, a person picks one great film every Friday. Two slides on how the curator chooses. A real review as proof. And the free week offer, last." },
          { type: 'key', kicker: 'A pro move', text: 'Bring back an early visual later, changed, to show the payoff.', chapter: 'Callback',
            say: "One professional touch: bring back an early visual later, changed, to show the payoff. Dana's problem slide showed an endless grid of tiny posters. Her proof slide showed the same grid, faded, with one film lit up. Nobody needs it explained." },
        ] },
        { id: 'ai-images', title: 'AI images, short video, rights and disclosure', scenes: [
          { type: 'compare', title: 'Where AI image tools fit', left: { label: 'Check carefully', items: ['Text inside images', 'Your real product', 'Hands and faces'] }, right: { label: 'Good uses', items: ['Mood boards and concepts', 'Backgrounds and textures', 'Resizing for each platform', 'Quick mockups'] }, chapter: 'Good uses',
            say: "AI image tools are great for mood boards before a shoot, backgrounds and textures, abstract visuals, resizing for each platform, and quick mockups. They're weaker at text inside images, at showing your real product accurately, and at hands and faces. Always check those closely." },
          { type: 'compare', title: 'Rights and likeness', left: { label: 'Avoid', items: ['Real people without permission', 'Other brands’ logos or characters', '“In the style of” a living artist', 'Fake customers or reviews'] }, right: { label: 'Do', items: ['Use your own photos and products', 'Check each tool’s commercial terms', 'Label realistic AI imagery where required', 'Keep a record of what you made'] }, chapter: 'Rights',
            say: "Then the rules. Avoid real people's likeness without permission, other brands' logos and characters, copying a living artist's style, and anything that fakes a customer or a review. Use your own photos and products, check each tool's commercial use terms, label realistic AI imagery wherever platforms or laws require it, and keep a record of what you made." },
          { type: 'case', name: 'The request Dana turned down', role: 'From the CEO', bullets: ['“Make an AI image of a famous director holding a phone with our app.”', 'Implied endorsement + likeness without permission', 'Instead: the real curator, photographed, plus an AI-made backdrop'], chapter: 'Dana’s judgment call',
            say: "Dana's CEO once asked for an AI image of a famous director holding a phone with the Reel House app. It would have taken a minute to make, and it implied an endorsement that didn't exist, using a real person's likeness without permission. Dana proposed a photo of their actual curator, with an AI made backdrop. It performed better, too." },
          { type: 'points', title: 'Short video with AI', items: ['Hook in the first 2 seconds, said and shown', 'Captions on, always', 'AI for scripts, captions, b-roll ideas, cutdowns', 'Real faces and voices build the most trust'], chapter: 'Short video',
            say: "For short video, AI helps most with scripts, captions, b roll ideas and cutting long videos down. Put the hook in the first two seconds, said out loud and shown on screen. Always caption, because most people watch on mute. And remember that real faces and real voices still build the most trust." },
          { type: 'key', kicker: 'The rule', text: 'Borrow structure from what works. Never borrow someone else’s look.', chapter: 'Takeaway',
            say: "The rule for creative: borrow structure from what works, like the frame and the arc. Never borrow someone else's look, name, face or characters. Your assignment is to write your five visual rules and design a seven slide carousel with them." },
        ] },
      ],
      caseNote: `<h2>Case study: Reel House’s visual system</h2>
<table><tr><th>Rule</th><th>Reel House</th></tr>
<tr><td>Frame</td><td>Logo top left, slide count top right, footer with @reelhouse</td></tr>
<tr><td>Grounds</td><td>Projector black, screen white, curtain red; never two reds in a row</td></tr>
<tr><td>Accent</td><td>Marquee yellow, used only for the film title</td></tr>
<tr><td>Type</td><td>A condensed display face for headlines, a plain sans for body</td></tr>
<tr><td>One idea</td><td>One headline plus one still, list or quote per slide</td></tr></table>
<p>Her part-time designer built one template from these rules. Weekly carousels went from four hours to about one.</p>`,
      quizExtra: [
        { q: 'Why did Dana decline the AI image of a famous director with the app?', options: ['AI images look bad', 'It implied an endorsement and used a real person’s likeness without permission', 'It was too expensive', 'Directors don’t use phones'], answer: 1, why: 'False endorsement and likeness without consent create legal and trust risk, regardless of the tool.' },
        { q: 'What is the “callback” technique in a carousel?', options: ['Asking people to call you', 'Bringing back an early visual later, changed, to show the payoff', 'Reposting old content', 'Ending with a question'], answer: 1, why: 'A changed repeat shows the transformation without extra words.' },
      ],
    },

    campaigns: {
      title: 'Campaigns and testing',
      objectives: ['Write a testable hypothesis grounded in research', 'Design fair one-variable tests with a pre-chosen metric', 'Use AI to generate variants that differ in one way', 'Keep ad claims honest and matched to landing pages'],
      videos: [
        { id: 'fair-tests', title: 'Hypotheses and fair tests', scenes: [
          { type: 'title', kicker: 'Module 4', title: 'Hypotheses and fair tests', sub: 'Turn AI’s volume into real learning', chapter: 'Intro',
            say: "AI can write twenty ad variations in a minute. That's only useful if you test them in a way that actually teaches you something. This module is about turning volume into learning." },
          { type: 'term', title: 'Start with a hypothesis', lines: [
            { t: '[[If]] we lead with “no ads, ever”' }, { t: '[[instead of]] “400 hand-picked films”,' }, { t: '[[then]] trial sign-ups per click will rise,' }, { t: '[[because]] 41 reviewers named “no ads” as their reason.' } ], chapter: 'Hypothesis',
            say: "Every test starts with a hypothesis. Dana's: if we lead with no ads, ever, instead of four hundred hand picked films, then trial sign ups per click will rise, because forty one reviewers named no ads as their reason. One change, one measure, and a reason from real research." },
          { type: 'points', title: 'Four rules for a fair test', items: ['Change **one** thing', 'Choose the metric **before** you start', 'Run long enough for real numbers', 'Same audience, budget and timing'], chapter: 'Fair tests',
            say: "Four rules keep a test fair. Change one thing at a time. Choose your success metric before you start, so you can't cherry pick afterwards. Run it long enough to get real volume, at least a full week. And keep the audience, budget and timing the same for every version." },
          { type: 'compare', title: 'Reading results', left: { label: 'Noise', items: ['A: 3 sign-ups · B: 5', 'After one day', '“B wins by 67%!”'] }, right: { label: 'Signal', items: ['A: 60 of 2,000 clicks', 'B: 96 of 2,000 clicks', 'Held for a full week'] }, chapter: 'Results',
            say: "Then read results carefully. Three sign ups against five, after one day, isn't a sixty seven percent win. It's noise. Sixty against ninety six, out of two thousand clicks each, holding steady over a full week, is a real difference. If you're not sure, ask AI to check whether it's likely to be real, and to show its working." },
          { type: 'case', name: 'Dana’s result', role: 'One week, same budget', bullets: ['“400 hand-picked films”: 3.0% of clicks started a trial', '“No ads, ever”: 4.8%', 'Decision: lead with “no ads” across paid social'], chapter: 'Dana’s result',
            say: "Dana's test ran for a week with identical budgets. Four hundred hand picked films converted three percent of clicks into trials. No ads, ever, converted four point eight. With two thousand clicks each, that's a real difference. So the decision was easy: lead with no ads across paid social, and test the next idea." },
        ] },
        { id: 'variants', title: 'Variants, landing pages and honest claims', scenes: [
          { type: 'flow', title: 'Where AI fits in a campaign', steps: ['Generate 12+ hooks', 'Pick 2–3 truly different ones', 'Write variants that differ in **one** way', 'Match the landing page', 'Summarize and plan the next test'], chapter: 'AI in campaigns',
            say: "Here's where AI fits in a campaign. Generate a dozen or more hooks. You pick the two or three that are truly different. Ask for full ads where only the hook changes. Write landing page copy that matches each ad's promise. And afterwards, summarize the results and suggest the next test." },
          { type: 'points', title: 'Match the landing page', items: ['The page headline repeats the ad’s promise', '“No ads, ever” ad → page opens with “No ads, ever”', 'A mismatch loses people in seconds'], chapter: 'Landing pages',
            say: "Match the landing page to the ad. If the ad promises no ads, ever, the page should open with exactly that, not a generic welcome to Reel House. People decide in seconds whether they're in the right place, and a mismatch loses them." },
          { type: 'points', title: 'Keep claims honest', items: ['Every claim on a proof list, with a source', 'Prices and “free” match the real terms', 'Ad policies apply to AI copy too', 'No fake urgency, no fake reviews'], chapter: 'Honest claims',
            say: "And keep every claim honest. Each one goes on a proof list, with its source. Prices and the word free must match the actual terms. Ad platform policies apply to AI written copy just the same. And no fake urgency or invented reviews. They erode trust, and in many places they break consumer protection rules." },
          { type: 'case', name: 'The claim Dana cut', role: 'From an AI draft', bullets: ['“Rated #1 by film critics”', 'No such ranking existed', 'Replaced with a real review: “finally, a good Friday night”'], chapter: 'The claim Dana cut',
            say: "One of Dana's AI drafts included the line: rated number one by film critics. It sounded great, and there was no such ranking. She cut it, and used a real subscriber's words instead: finally, a good Friday night. Real proof, and it tested better too." },
          { type: 'key', kicker: 'The takeaway', text: 'AI gives you more ideas. Tests tell you which one is true.', chapter: 'Takeaway',
            say: "The takeaway. AI gives you more ideas than ever before. Disciplined tests tell you which one is actually true for your customers. Your assignment is to plan and launch one clean, one variable test, and log what you learn." },
        ] },
      ],
      caseNote: `<h2>Case study: Reel House’s test log</h2>
<table><tr><th>Test</th><th>Variable</th><th>Result</th><th>Decision</th></tr>
<tr><td>Hook A vs B</td><td>“400 hand-picked films” vs “No ads, ever”</td><td>3.0% vs 4.8% trial rate, 2,000 clicks each, 7 days</td><td>Lead with “No ads, ever”</td></tr>
<tr><td>Landing headline</td><td>Generic welcome vs matched to the ad</td><td>Trial starts up 22% with the matched page</td><td>Match every page to its ad</td></tr>
<tr><td>Next</td><td>Image: film still vs curator photo</td><td>Running</td><td>—</td></tr></table>`,
      quizExtra: [
        { q: 'Dana’s hypothesis cites “41 reviewers named no ads”. Why include the “because”?', options: ['It’s required by ad platforms', 'It ties the test to evidence, so the result teaches something about customers', 'It makes the ad longer', 'It isn’t useful'], answer: 1, why: 'A reason grounded in research turns a test into learning about your customers.' },
        { q: 'An AI draft says “Rated #1 by critics” and you have no ranking. What do you do?', options: ['Keep it, it’s persuasive', 'Cut it and use a claim from your proof list', 'Change it to #2', 'Put it in small print'], answer: 1, why: 'Unproven claims risk policy violations and customer trust.' },
      ],
    },

    analytics: {
      title: 'Analytics and reporting',
      objectives: ['Ask specific, time-bound questions of exported data', 'Make AI calculate with code and show its method', 'Separate correlation from cause', 'Write a one-page report that leads with a decision'],
      videos: [
        { id: 'export-answer', title: 'From export to answer', scenes: [
          { type: 'title', kicker: 'Module 5', title: 'From export to answer', sub: 'Analysis you can trust', chapter: 'Intro',
            say: "Reporting is where marketers lose hours every month. Exporting, building charts, writing summaries that nobody reads. AI can do most of it. Your job is asking the right question, checking the math, and leading with the decision." },
          { type: 'flow', title: 'The workflow', steps: ['Export a **CSV**', 'Ask a **specific** question', 'Make it **show its method**', '**Check** key numbers', 'Write the **decision**'], chapter: 'Workflow',
            say: "Here's the workflow. Export the data as a CSV, with personal details removed. Ask a specific question with a time frame. Have it calculate with code and show its method, rather than estimate. Spot check two or three numbers against the platform dashboard. Then write down the decision." },
          { type: 'compare', title: 'Better questions', left: { label: 'Vague', items: ['“Analyze this data”', '“What are the insights?”'] }, right: { label: 'Specific', items: ['“Cost per trial by channel, last 30 days vs prior 30”', '“Which 3 posts drove the most trials, and what do they share?”'] }, chapter: 'Questions',
            say: "Better questions get better answers. Analyze this data gets you a list of obvious observations. Cost per trial by channel, last thirty days versus the thirty before, gets you an answer you can act on. So does: which three posts drove the most trials, and what do they have in common?" },
          { type: 'points', title: 'Traps to avoid', items: ['Estimated numbers: ask for code and formulas', 'Wrong date range: ask it to state rows and dates used', 'Correlation read as cause', 'Vanity metrics instead of trials or revenue'], chapter: 'Traps',
            say: "Watch for four traps. Estimated numbers, so always ask for code and formulas. The wrong date range or filter, so ask it to state the rows and dates it used. Reading correlation as cause. And reporting vanity metrics, like likes, when the goal was trials or revenue." },
          { type: 'case', name: 'Dana’s Friday finding', role: 'Looked like a pattern', bullets: ['AI: “Friday posts get 2.3× more trials. Post only on Fridays.”', 'Only 4 Friday posts; 2 announced the free week', 'Treated as a hypothesis, tested Friday vs Tuesday'], chapter: 'Dana’s Friday finding',
            say: "Dana's AI analysis once said Friday posts drove two point three times more trials, and recommended posting only on Fridays. But there were only four Friday posts, and two of them announced a free week promotion. So she treated it as a hypothesis, and tested the same kind of post on a Friday and a Tuesday. The promotion, not the day, had driven most of the lift." },
        ] },
        { id: 'report', title: 'Reports that lead with the decision', scenes: [
          { type: 'term', title: 'A one-page report', lines: [
            { t: '[[Decision]] Move 900 dollars a month from Facebook to Reels.' }, { t: '[[Why]] Reels: $4.14 per trial (290). Facebook: $11.84 (152).' }, { t: '[[Learned]] “No ads” hook beat “400 films”: 4.8% vs 3.0%.' }, { t: '[[Risk]] One month of Reels data; review in 2 weeks.' }, { t: '[[Next]] Test the hook in email subject lines.' } ], chapter: 'The one-pager',
            say: "When you report, lead with the decision. Dana's monthly report opens: move nine hundred dollars a month from Facebook to Instagram Reels. Then the why: Reels cost about four dollars per trial, Facebook nearly twelve. Then what she learned, the risk, and what's next. Her CEO reads the first line, and that line is the one that matters." },
          { type: 'points', title: 'Make it repeatable', items: ['Save the analysis prompt in a Project', 'Same export, same questions each month', 'A reusable chart or dashboard', 'Automate once you trust it, and keep reviewing'], chapter: 'Repeatable',
            say: "Then make it repeatable. Save your analysis prompt in a project. Use the same export and the same questions every month, so numbers compare. Ask for a chart or dashboard you can reuse. And once you trust the process, automate the monthly draft, with you reviewing before it goes out." },
          { type: 'case', name: 'Reel House, one quarter later', role: 'Results', bullets: ['Trial sign-ups up 38% on the same budget', 'Engagement 0.4% → 2.9% average', 'Monthly reporting: 6 hours → 1.5'], chapter: 'One quarter later',
            say: "By the end of the quarter, Reel House's trial sign ups were up thirty eight percent, on the same budget. Average engagement went from under half a percent to nearly three. And Dana's monthly reporting dropped from six hours to an hour and a half. Not because AI made more content, but because it helped her listen, sound like herself, test honestly, and report clearly." },
          { type: 'flow', title: 'The course in one line', steps: ['Listen to customers', 'Sound like yourself', 'Show it clearly', 'Test honestly', 'Report the decision'], chapter: 'Recap',
            say: "That's the whole course. Listen to real customers. Sound like yourself. Show it with a clear visual system. Test honestly. And report the decision, not just the data." },
          { type: 'key', kicker: 'Final project', text: 'Plan a campaign from real research, test one variable, and report the result.', chapter: 'Final project',
            say: "Your final project brings it together. Build a small campaign from your own customer research and voice guide, run one clean test, and write the one page report that leads with your decision. Finish it, and you've earned your certificate. Thanks for learning with us." },
        ] },
      ],
      caseNote: `<h2>Case study: Reel House’s monthly report</h2>
<pre>Decision: Move $900/mo from Facebook to Instagram Reels.
Keep email as our main free channel.

Why (last 30 days): Reels $1,200 → 290 trials ($4.14 each).
Facebook $1,800 → 152 trials ($11.84). Email $0 → 210 trials.

Learned: "No ads, ever" beat "400 hand-picked films" (4.8% vs 3.0%).
Matched landing pages lifted trial starts 22%.

Risk: one month of Reels data; keep $900 on Facebook and review in 2 weeks.
Next: test the "no ads" hook in email subject lines.</pre>`,
      quizExtra: [
        { q: 'What did Dana learn from testing Friday vs Tuesday?', options: ['Fridays are always better', 'The free-week promotion, not the day, drove most of the lift', 'Tuesdays are better', 'Testing was a waste of time'], answer: 1, why: 'A controlled test separated the day from the offer.' },
        { q: 'Reels cost $1,200 for 290 trials. What’s the cost per trial?', options: ['About $0.24', 'About $4.14', 'About $11.84', 'About $41.40'], answer: 1, why: '$1,200 ÷ 290 ≈ $4.14.' },
      ],
    },
  },
  project: {
    title: 'Final project: a research-backed campaign and report',
    minutes: 180,
    brief: 'Build a small campaign for your own brand from real customer research, run one clean test, and write a one-page report that leads with the decision.',
    steps: ['Mine at least 50 pieces of real customer feedback and write a positioning statement that passes the competitor test.', 'Finish your voice guide and five visual rules.', 'Create two pieces of content from one core idea using the engine and the edit pass.', 'Write a hypothesis and run a one-variable test for at least a week (organic posts, emails or ads).', 'Analyze the results with AI, checking two numbers against the source.', 'Write a one-page report: decision, why, what you learned, risk, next test.'],
    rubric: ['Positioning cites real customer language and passes the competitor test', 'Content follows a written voice guide and visual system', 'Every claim used is on a proof list with a source', 'The test changed one variable with a metric chosen in advance', 'Numbers were checked against the source', 'The report opens with a specific decision'],
    prompt: "Here's my campaign material:\n- Positioning: [paste]\n- Test: [hypothesis, variants, dates, metric]\n- Results export: [attach CSV]\n\n1. Calculate results with code and show formulas and row counts.\n2. Tell me whether the difference is likely real, in plain words.\n3. Draft a one-page report: Decision, Why, Learned, Risk, Next. Under 180 words.\n4. Critique it as a skeptical CEO.",
  },
};
