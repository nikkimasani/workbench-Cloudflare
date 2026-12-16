window.COURSES = window.COURSES || [];
COURSES.push({
  id: 'ai-marketing',
  title: 'AI for marketing',
  short: 'Research, content, creative, campaigns and reporting with AI, while keeping your brand’s voice and your claims honest.',
  mark: 'Grow',
  color: '#8C3B22',
  level: 'For marketers, founders and creators',
  lede: 'AI can make a lot of marketing very fast. Most of it sounds the same. These five lessons show you how to use it for the parts that make marketing better: real customer insight, a recognizable voice, sharper creative, honest tests and clear reporting.',
  outcomes: [
    'Turn reviews, interviews and support tickets into positioning you can defend',
    'Write a voice guide and use it to get on-brand drafts, not generic ones',
    'Plan carousels, images and short video with a repeatable visual system, and respect rights and disclosure',
    'Design campaign tests with one variable and a real success measure',
    'Analyze campaign data with AI and write a one-page report that leads with the decision',
  ],
  lessons: [
    /* ---------------- 1 ---------------- */
    {
      id: 'research',
      title: 'Research and positioning',
      summary: 'Mine real customer language, then sharpen what makes you different',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 1', title: 'Research and positioning', sub: 'Start from what customers actually say', chapter: 'Intro',
          say: "The most useful thing AI can do for marketing is not writing. It is listening. It can read hundreds of reviews, survey answers and support tickets in a minute and tell you what customers actually care about, in their own words. That is where good positioning starts." },
        { type: 'compare', title: 'Two ways to research with AI', chapter: 'Two ways',
          left: { label: 'Invented', items: ['“Describe our ideal customer”', 'Personas from thin air', 'Stats it can’t source'] },
          right: { label: 'Grounded', items: ['“Here are 200 reviews. What do people praise and complain about?”', 'Quotes you can trace', 'Patterns with counts'] },
          say: "There are two ways to do research with AI. The invented way: describe our ideal customer. You get a plausible persona that came from nowhere, and statistics nobody can source. The grounded way: here are two hundred reviews, what do people praise and complain about? You get patterns, counts, and quotes you can trace back to a real person." },
        { type: 'points', title: 'Good raw material', chapter: 'Sources', items: ['Your reviews and app store comments', 'Competitors’ reviews: their gaps are your openings', 'Support tickets and sales call notes', 'Survey answers and interview transcripts', 'Reddit and forum threads in your category'],
          say: "Good raw material is everywhere. Your own reviews and app store comments. Your competitors' reviews, especially the complaints, because their gaps are your openings. Support tickets and sales call notes. Survey answers and interview transcripts. And forum threads where your customers talk to each other. Remove names and personal details before you paste." },
        { type: 'term', title: 'A review-mining prompt', chapter: 'Prompt', lines: [
          { t: 'Here are 180 app reviews for us and two competitors.' }, { t: '[[Group]] the reasons people love or leave each app.' }, { t: '[[Count]] how many reviews mention each theme.' }, { t: '[[Quote]] 2 exact phrases per theme, with the review number.' }, { t: '[[Only]] use these reviews. Say if a theme is thin.' } ],
          say: "Here is a prompt that works. Give it the reviews. Ask it to group the reasons people love or leave each product, count how many reviews mention each theme, and pull two exact phrases per theme with the review number, so you can check them. And tell it to use only these reviews, and to say when a theme is thin." },
        { type: 'flow', title: 'From insight to positioning', chapter: 'Positioning', steps: ['**Who** it’s for', 'The **problem** they feel', 'The **alternative** they use now', 'What you do **differently**', '**Proof**'],
          say: "Then turn insight into positioning. Who it is for. The problem they feel, in their words. The alternative they use today. What you do differently. And the proof. Ask AI to draft three versions, then pressure test each one: would a competitor say the same thing? If yes, it is not positioning yet." },
        { type: 'key', kicker: 'Watch for', text: 'Any statistic, market size or quote AI gives you without a source is a draft, not a fact.', chapter: 'Watch for',
          say: "One warning. Any statistic, market size or customer quote that AI produces without a source is a draft, not a fact. Use web search with citations, open the source, and check the number before it goes in a deck or an ad." },
      ] },
      notes: `
<h2>Grounded research beats invented research</h2>
<p>Ask AI to analyze material you give it, not to imagine your customer. Invented personas feel useful and are often wrong.</p>
<table><tr><th>Source</th><th>What it tells you</th></tr>
<tr><td>Your reviews</td><td>What people value, in their words; what disappoints them</td></tr>
<tr><td>Competitor reviews</td><td>Unmet needs you could own</td></tr>
<tr><td>Support tickets</td><td>Confusion and friction to fix, or to address in messaging</td></tr>
<tr><td>Sales calls and demos</td><td>Objections and the words that win</td></tr>
<tr><td>Surveys and interviews</td><td>Motivations and the alternatives they considered</td></tr>
<tr><td>Forums and Reddit</td><td>Unfiltered language and comparisons</td></tr></table>
<p>Remove names, emails and personal details before pasting, and follow your company’s data policy.</p>

<h2>Review-mining prompt</h2>
<pre>Here are [N] reviews of us and [competitors], numbered.
1. Group the reasons people love or leave each product into themes.
2. Count the reviews in each theme.
3. Quote 2 exact phrases per theme with review numbers.
4. List needs no one serves well.
Use only these reviews. Flag themes with fewer than 5 mentions as thin.</pre>

<h2>A positioning statement</h2>
<div class="key">For <b>[who]</b> who <b>[problem, in their words]</b>, <b>[product]</b> is the <b>[category]</b> that <b>[key difference]</b>. Unlike <b>[current alternative]</b>, we <b>[proof]</b>.</div>
<p>Test it: could a competitor sign the same sentence? Does the proof hold up? Would a customer recognize their own words?</p>

<h2>Checking claims</h2>
<ul>
<li>Market sizes, growth rates and survey stats: find and open the original source.</li>
<li>Quotes: trace each one to a real review, interview or post.</li>
<li>Competitor features and prices change: check their site on the day you publish.</li>
</ul>`,
      activities: [
        { kind: 'spot', title: 'Which claims need checking?', ask: 'An AI research summary for a streaming startup’s pitch deck. Tap each line you would not use without verifying.',
          lines: [
            { text: 'Across the 180 reviews you shared, 41 mention “no ads” as the main reason they subscribed.', note: 'Counted from material you provided. Spot-check a few, but it’s grounded.' },
            { text: 'The global independent film streaming market is worth $8.7 billion and growing 23% a year.', flaw: 'A specific market size and growth rate with no source. Find a real report and cite it, or leave it out.' },
            { text: 'Reviewers often describe competitors’ catalogs as “huge but nothing to watch”, for example reviews 12, 57 and 140.', note: 'Traceable to specific reviews.' },
            { text: '78% of Gen Z viewers prefer niche streaming services over major platforms.', flaw: 'A survey-style statistic with no survey named. Very likely invented or misremembered.' },
            { text: 'Competitor B raised its price last month.', flaw: 'Current events after the model’s training, or a guess. Check their pricing page.' },
            { text: 'Complaint themes were thin for Competitor A (only 6 reviews), so treat them as early signals.', note: 'Good: it flags its own uncertainty.' },
          ] },
        { kind: 'versus', title: 'Which positioning line is stronger?', ask: 'Both came from AI. Which would you test?',
          options: [
            { label: 'Line A', text: 'The ultimate streaming experience for movie lovers, with an amazing selection and seamless viewing on every device.', why: 'Every streaming service could say this. “Ultimate”, “amazing” and “seamless” are claims, not differences.' },
            { label: 'Line B', text: 'For film fans tired of scrolling past the same blockbusters: 400 hand-picked indie films, a new one every Friday, no ads.', correct: true, why: 'Specific audience, a problem in customers’ own words (from reviews), concrete proof points, and a difference a big competitor can’t claim.' },
          ], takeaway: 'Specific beats superlative. If a competitor could say it, it isn’t positioning.' },
      ],
      quiz: [
        { q: 'What makes AI customer research trustworthy?', options: ['Asking it to imagine your ideal customer', 'Giving it real customer material and asking for themes, counts and traceable quotes', 'Using a longer prompt', 'Asking for more personas'], answer: 1, why: 'Grounded analysis of real material can be checked. Invented personas can’t.' },
        { q: 'AI gives you a market size with no source. What do you do?', options: ['Use it, since AI is usually right', 'Round it to a nicer number', 'Find and open a real source, or leave it out', 'Put it in small print'], answer: 2, why: 'Unsourced statistics are a top hallucination risk and can damage credibility with investors and customers.' },
        { q: 'A quick test for positioning is:', options: ['Is it under 10 words?', 'Could a competitor say the same thing?', 'Does it use the word “innovative”?', 'Does AI like it?'], answer: 1, why: 'If a competitor could sign it, it doesn’t differentiate you.' },
      ],
      apply: {
        title: 'Mine 50+ real reviews and draft your positioning',
        why: 'An hour with real customer language will improve every piece of marketing you make after it.',
        steps: ['Collect at least 50 reviews, tickets or survey answers (yours and a competitor’s). Remove personal details.', 'Run the review-mining prompt.', 'Spot-check five quotes against the originals.', 'Draft three positioning statements from the themes, and run the competitor test on each.'],
        prompt: "Here are [N] numbered reviews of [us] and [competitor]:\n[paste]\n\n1. Group reasons people love or leave each product into themes, with counts.\n2. Quote 2 exact phrases per theme, with review numbers.\n3. List needs nobody serves well.\n4. Draft 3 positioning statements using: For [who] who [problem], [product] is the [category] that [difference]. Unlike [alternative], we [proof].\nUse only these reviews and flag thin themes.",
        doneWhen: ['I analyzed at least 50 real pieces of customer feedback', 'I checked five quotes against the originals', 'I have one positioning statement that passes the competitor test'],
      },
    },

    /* ---------------- 2 ---------------- */
    {
      id: 'voice',
      title: 'A content engine with a real voice',
      summary: 'A voice guide, briefs, repurposing, and editing out the AI tells',
      minutes: 25,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 2', title: 'A content engine with a real voice', sub: 'More output without sounding like everyone else', chapter: 'Intro',
          say: "AI makes content cheap. That is the problem. When everyone can publish ten posts a day, generic writing becomes invisible. This lesson shows you how to get volume and still sound like you." },
        { type: 'points', title: 'You can hear AI writing', chapter: 'AI tells', items: ['Stock words: unlock, elevate, seamless, delve', 'Rule-of-three lists everywhere', '“It’s not just X, it’s Y”', 'Big promises, no specifics', 'Every post ends with a question'],
          say: "Readers can hear AI writing now. Stock words like unlock, elevate, seamless and delve. Everything in lists of three. The it's not just this, it's that move. Big promises with nothing specific. And every post ending with a question. None of these are wrong on their own. Together, they say nobody really wrote this." },
        { type: 'points', title: 'A voice guide fixes it', chapter: 'Voice guide', items: ['3 traits, each with “this, not that”', 'Words you use and words you never use', '5 real examples you love', 'Rules for format and length by channel'],
          say: "The fix is a voice guide that AI can follow. Three traits, each written as this, not that, like warm, not gushing. Words you use, and words you never use. Five real examples of your best writing. And format rules for each channel. Put it in a project, and every draft starts on brand." },
        { type: 'flow', title: 'One idea, many pieces', chapter: 'Repurposing', steps: ['One **core piece**: a post, video or talk', 'Pull 5 **angles**', 'Adapt to each **channel**', 'Human **edit** pass', 'Schedule'],
          say: "Then build an engine. Start with one strong core piece, like a blog post, a video or a talk. Ask AI to pull five distinct angles from it. Adapt each to its channel: a carousel, a short video script, an email, a thread. Then a human edit pass, and schedule. One idea becomes a week of content that all connects." },
        { type: 'term', title: 'A content brief', chapter: 'Brief', lines: [
          { t: '[[Goal]] Get trial sign-ups from film fans' }, { t: '[[Reader]] Tired of big-platform algorithms' }, { t: '[[One idea]] A curator picks every film. That’s the difference.' }, { t: '[[Proof]] 400 films; “finally, a good Friday night” (review 57)' }, { t: '[[Channel]] Instagram carousel, 7 slides' }, { t: '[[CTA]] Start the free week' } ],
          say: "Every piece starts with a short brief. The goal. The reader. The one idea it carries, and only one. The proof. The channel and format. And the call to action. A brief like this takes two minutes and makes the AI's first draft far closer to finished." },
        { type: 'points', title: 'The edit pass', chapter: 'Editing', items: ['Cut the first sentence. It’s usually throat-clearing', 'Replace one claim with a specific fact', 'Read it aloud. Would you say it?', 'Remove words on your never list'],
          say: "Never publish the first draft. Do a fast edit pass. Cut the first sentence, which is usually throat clearing. Replace one vague claim with a specific fact or number. Read it out loud, and change anything you would never say. And remove the words on your never list. Five minutes, and it sounds like a person again." },
        { type: 'key', kicker: 'Rule', text: 'AI drafts. You decide what’s true, what’s interesting and what sounds like you.', chapter: 'Takeaway',
          say: "Here is the rule for this lesson. AI drafts. You decide what is true, what is interesting, and what sounds like you. Those three calls are the job, and they are why your content will stand out." },
      ] },
      notes: `
<h2>Common AI tells</h2>
<ul>
<li>Stock words: unlock, elevate, seamless, delve, game-changer, landscape, journey, empower.</li>
<li>Structures: “It’s not just X, it’s Y”; everything in threes; a question at the end of every post.</li>
<li>Vague praise and big promises with no specific detail.</li>
<li>Emoji bullets and a hashtag wall, unless that’s genuinely your brand.</li>
</ul>

<h2>Voice guide template</h2>
<pre>We are: warm, not gushing · direct, not blunt · film-nerdy, not snobby
We say: films, picks, Friday night, hand-picked
We never say: content, unlock, elevate, binge-worthy, seamless
Sentences: short. One idea per post. Specific titles and details.
Examples: [paste 5 of your best real posts]
Instagram: 1–3 short lines, no hashtag wall
Email: subject under 45 characters, one link</pre>

<h2>The brief</h2>
<table><tr><th>Field</th><th>Example</th></tr>
<tr><td>Goal</td><td>Trial sign-ups</td></tr>
<tr><td>Reader</td><td>Film fans tired of algorithm picks</td></tr>
<tr><td>One idea</td><td>A curator picks every film</td></tr>
<tr><td>Proof</td><td>400 films; a real review quote</td></tr>
<tr><td>Channel and format</td><td>Instagram carousel, 7 slides</td></tr>
<tr><td>Call to action</td><td>Start the free week</td></tr></table>

<h2>The repurposing engine</h2>
<ol>
<li>One core piece per week (article, video, talk, case study).</li>
<li>Ask for 5 distinct angles, each with a hook.</li>
<li>Adapt each angle to a channel, using the voice guide.</li>
<li>Edit pass: cut the opener, add a specific, read aloud, remove never-words.</li>
<li>Schedule and track which angles perform.</li>
</ol>

<h2>Disclosure and originality</h2>
<p>Follow platform rules and any laws in your market for AI-generated or AI-altered content, especially realistic images, video and endorsements. Don’t publish AI writing that copies another creator’s distinctive work.</p>`,
      activities: [
        { kind: 'classify', title: 'AI tell or fine?', ask: 'For each line from a draft post, decide whether it reads as generic AI writing.',
          buckets: ['Sounds like AI', 'Sounds human'],
          items: [
            { text: 'Unlock a seamless viewing journey that elevates your movie nights.', bucket: 0, why: 'Three stock words in one sentence, and no specifics.' },
            { text: 'Friday’s pick: a 1970s Senegalese road movie you’ve never heard of. Trust us.', bucket: 1, why: 'Specific, a little playful, sounds like a person with taste.' },
            { text: 'It’s not just streaming, it’s a revolution in how you watch.', bucket: 0, why: 'The “not just X, it’s Y” move plus an inflated claim.' },
            { text: 'We picked 400 films so you don’t have to scroll past 40,000.', bucket: 1, why: 'Concrete numbers and a clear benefit.' },
            { text: 'In today’s fast-paced digital landscape, finding great films can be challenging.', bucket: 0, why: 'Throat-clearing opener built from clichés.' },
            { text: 'No ads. No autoplay trailers screaming at you. Just the film.', bucket: 1, why: 'Short, specific and in a recognizable voice.' },
          ] },
        { kind: 'write', id: 'voice-guide', title: 'Write the start of your voice guide', ask: 'Write your three “we are this, not that” traits, a never-say list and one sample sentence in your voice.', placeholder: 'We are: … not …\nWe never say: …\nSample: …', minWords: 25,
          rubric: ['Three traits, each with a “not that” to show the boundary', 'At least five never-say words or phrases', 'A sample sentence that is specific to your brand', 'Someone at a competitor couldn’t paste this and use it unchanged'],
          model: "We are: warm, not gushing · direct, not blunt · film-nerdy, not snobby\nWe never say: content, unlock, elevate, binge-worthy, seamless, game-changer\nSample: Friday's pick runs 94 minutes, has three lines of dialogue, and will ruin every other heist movie for you.",
          tryPrompt: "Here's the start of my brand voice guide:\n{{answer}}\n\nTurn it into a complete one-page voice guide AI tools can follow: traits with examples of each, words to use and avoid, sentence style, and format rules for Instagram, email and our website. Then write 3 sample Instagram captions that follow it, and point out where my guide is still too vague." },
      ],
      quiz: [
        { q: 'Which is the strongest fix for generic AI drafts?', options: ['Ask it to “sound human”', 'A voice guide with traits, never-say words and real examples, stored in a Project', 'Add more emoji', 'Use a longer prompt every time'], answer: 1, why: 'Concrete rules and real examples give the model something specific to match, every time.' },
        { q: 'What should every content brief include?', options: ['As many ideas as possible', 'One idea, the reader, the proof, the channel and the call to action', 'Only the word count', 'A list of hashtags'], answer: 1, why: 'One idea per piece, written for a specific reader with proof, is what makes it land.' },
        { q: 'In the edit pass, what’s usually worth cutting first?', options: ['The call to action', 'The specific details', 'The first sentence, which is often throat-clearing', 'The brand name'], answer: 2, why: 'AI openers often warm up before saying anything. Starting at sentence two is usually stronger.' },
      ],
      apply: {
        title: 'Build your voice guide and run one repurposing cycle',
        why: 'With a voice guide in a Project, every future draft starts closer to done.',
        steps: ['Finish your voice guide using the prompt, then edit it until it sounds right to you.', 'Create a Project with the voice guide and five of your best real posts.', 'Pick one core piece and ask for five angles.', 'Turn two angles into finished posts for different channels. Do the edit pass on each.', 'Publish or schedule them.'],
        prompt: "Using my voice guide in this Project, here is this week's core piece:\n[paste or attach]\n\n1. Pull 5 distinct angles, each with a one-line hook.\n2. For the 2 strongest, write: an Instagram carousel outline (7 slides) and an email (subject under 45 characters, under 150 words).\nAvoid every word on my never list. Use specific details from the piece.",
        doneWhen: ['My voice guide is saved in a Project', 'I created two pieces from one core idea', 'I did the edit pass on both before publishing'],
      },
    },

    /* ---------------- 3 ---------------- */
    {
      id: 'creative',
      title: 'Visuals, carousels and short video',
      summary: 'A visual system, a carousel story arc, AI images, and rights and disclosure',
      minutes: 25,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 3', title: 'Visuals, carousels and short video', sub: 'Make creative that looks like one brand', chapter: 'Intro',
          say: "Visual content is where AI can save the most time, and where it can make a brand look the most generic. The difference is a system. In this lesson you will build a simple visual system, learn the story arc of a carousel that people swipe through, and use AI images responsibly." },
        { type: 'points', title: 'A visual system is a few fixed rules', chapter: 'System', items: ['A fixed frame: same margins, logo spot and footer on every slide', '2–3 background colors, rotated', 'One accent color, used for one thing', 'Two typefaces: one for headlines, one for small text', 'One visual idea per slide'],
          say: "A visual system is just a few fixed rules. A fixed frame, with the same margins, logo spot and footer on every slide. Two or three background colors that rotate, so each swipe feels fresh. One accent color, used for one job. Two typefaces. And one visual idea per slide. Rules like these are what make a feed look like one brand." },
        { type: 'flow', title: 'The carousel story arc', chapter: 'Carousel arc', steps: ['**Hook**', '**Problem**', '**Turn**', '**Value**', '**Proof**', '**CTA**'],
          say: "Most carousels that get swiped to the end follow the same arc. A hook that stops the scroll. The problem, named in the reader's words. The turn, where you introduce your idea. The value, the useful part they came for. Proof. And one clear call to action. Give the reader something useful before you ask for anything." },
        { type: 'points', title: 'Where AI image tools help', chapter: 'AI images', items: ['Mood boards and concepts before a shoot', 'Backgrounds, textures and abstract visuals', 'Variations and resizes for each platform', 'Mockups to test ideas fast'],
          say: "AI image tools are great for mood boards and concepts before a shoot, backgrounds and textures, abstract visuals, resizing for each platform, and quick mockups to test an idea. They are weaker at exact text, product accuracy and hands. Always check your actual product is shown correctly." },
        { type: 'compare', title: 'Rights and disclosure', chapter: 'Rights',
          left: { label: 'Avoid', items: ['Real people’s likeness without permission', 'Other brands’ logos and characters', '“In the style of” a living artist', 'Fake customers or fake reviews'] },
          right: { label: 'Do', items: ['Use your own photos and products', 'Label realistic AI imagery where rules require it', 'Check each tool’s commercial-use terms', 'Keep a record of prompts and sources'] },
          say: "Now the rules. Avoid real people's likeness without permission, other brands' logos and characters, copying a living artist's style, and anything that fakes customers or reviews. Do use your own photos and products, label realistic AI imagery where platforms or laws require it, check each tool's commercial use terms, and keep a record of what you made and how." },
        { type: 'points', title: 'Short video with AI', chapter: 'Video', items: ['Script with a hook in the first 2 seconds', 'Captions on, always', 'AI for edits, captions, b-roll ideas and cutdowns', 'Real faces and voices build the most trust'],
          say: "For short video, AI helps most with scripts, captions, b roll ideas and cutting long videos into short ones. Put the hook in the first two seconds, and always add captions, because most people watch on mute. Real faces and real voices still build the most trust, so use AI to support them, not replace them." },
        { type: 'key', kicker: 'Rule', text: 'Borrow structure from what works. Never borrow someone else’s look.', chapter: 'Takeaway',
          say: "The rule: borrow structure from what works, like the arc and the frame. Never borrow someone else's look, name or characters. Your system should be recognizably yours." },
      ] },
      notes: `
<h2>A five-rule visual system</h2>
<table><tr><th>Rule</th><th>Example</th></tr>
<tr><td>Fixed frame</td><td>Logo top left, a small label, footer with your handle, same margins</td></tr>
<tr><td>Rotating grounds</td><td>Deep green, paper white, yellow, never more than two in a row</td></tr>
<tr><td>One accent</td><td>Yellow marks the one phrase that matters on each slide</td></tr>
<tr><td>Two typefaces</td><td>A bold grotesk for headlines, a readable sans for body</td></tr>
<tr><td>One idea per slide</td><td>A single headline plus one diagram, list or quote</td></tr></table>

<h2>The carousel arc (7–9 slides)</h2>
<ol>
<li><b>Hook:</b> a claim or question that stops the scroll.</li>
<li><b>Problem:</b> named in your customer’s words.</li>
<li><b>Turn:</b> your idea or your brand.</li>
<li><b>Value:</b> two or three slides of the useful part: steps, a template, a before-and-after.</li>
<li><b>Proof:</b> a result, a quote, a number.</li>
<li><b>CTA:</b> one action. Follow, save, sign up.</li>
</ol>
<p>Tip: repeat a visual from an early slide later, changed, to show the payoff (for example, a gap that’s open on slide 2 and closed on slide 6).</p>

<h2>AI images: good uses and limits</h2>
<ul>
<li><b>Good:</b> concepts, mood boards, backgrounds, abstract visuals, resizes, quick mockups.</li>
<li><b>Check carefully:</b> any text in the image, your product’s real appearance, hands and faces.</li>
<li><b>Write image prompts like a brief:</b> subject, setting, lighting, composition, color palette, aspect ratio, and what to avoid.</li>
</ul>

<h2>Rights and disclosure</h2>
<ul>
<li>No real people’s likeness without written permission. No other brands’ logos, products or characters.</li>
<li>Read each tool’s terms for commercial use and ownership.</li>
<li>Platforms such as Meta, TikTok and YouTube have labels for realistic AI-generated content, and some ad rules and laws require disclosure. Check the current rules for where you post.</li>
<li>Never fabricate testimonials, reviews or customer photos.</li>
</ul>

<h2>Short video checklist</h2>
<ul>
<li>Hook in the first 2 seconds, said and shown on screen.</li>
<li>Captions burned in or turned on.</li>
<li>One idea, under 45 seconds unless the format calls for more.</li>
<li>End on the CTA, not a fade-out.</li>
</ul>`,
      activities: [
        { kind: 'sort', title: 'Order the carousel', ask: 'These are the slides for a streaming brand’s carousel. Put them in story order.',
          items: ['“You spent 40 minutes choosing a movie last night.” (hook)', '“Big catalogs, nothing to watch.” (problem, from reviews)', '“What if someone just picked one great film a night?” (turn)', '“How our curators choose: 3 rules.” (value)', '“Friday Night Pick, example: what it is and why it’s worth it.” (value)', '“Finally, a good Friday night.” A real subscriber review. (proof)', '“Start your free week, link in bio.” (CTA)'] },
        { kind: 'choice', title: 'The image request', ask: 'Your boss asks for a campaign image of a famous actor holding your app on a phone, “made with AI so we don’t have to pay for a shoot”. What do you do?',
          options: [
            { text: 'Generate it. AI images are fine to use', why: 'Using a real person’s likeness to imply an endorsement without permission creates legal and reputational risk, whatever tool made it.' },
            { text: 'Explain the likeness and endorsement risk, and propose an AI concept with an unidentifiable person or your own team, plus a real shoot if the campaign needs a face', correct: true, why: 'You keep the speed and cost benefits while avoiding a false endorsement and right-of-publicity problems.' },
            { text: 'Use the actor but add a small “AI” label', why: 'A label doesn’t create permission to use someone’s likeness or imply they endorse you.' },
            { text: 'Copy a photo of the actor from the web and edit it', why: 'That adds copyright infringement to the likeness problem.' },
          ] },
      ],
      quiz: [
        { q: 'What makes a set of social posts look like one brand?', options: ['Using the same filter', 'A fixed frame, a small rotating palette, one accent and two typefaces', 'Posting every day', 'Using AI for every image'], answer: 1, why: 'Consistent structural rules create recognition, even as content changes.' },
        { q: 'Where should the call to action go in a carousel?', options: ['On the first slide', 'On every slide', 'At the end, after you’ve delivered value and proof', 'Nowhere'], answer: 2, why: 'Give value first. Readers who reach the end are the most likely to act.' },
        { q: 'Which AI image use carries the most risk?', options: ['A textured background', 'A mood board for a shoot', 'A realistic image of a real celebrity using your product', 'Resizing your own photo for Stories'], answer: 2, why: 'It implies an endorsement and uses a likeness without permission.' },
      ],
      apply: {
        title: 'Design a 7-slide carousel with your own visual system',
        why: 'A system you set once makes every future post faster and more recognizable.',
        steps: ['Write your five visual rules: frame, grounds, accent, typefaces, one idea per slide.', 'Pick one angle from lesson 2 and write a 7-slide outline using the arc.', 'Build it in Canva, Figma or with Claude as a designed artifact.', 'Check every image for rights, and every claim for proof.', 'Post it and note the saves and shares after 48 hours.'],
        prompt: "Help me design an Instagram carousel (1080×1350, 7 slides).\nMy visual rules: [frame, colors, accent, typefaces].\nMy voice guide: [paste or reference]\nThe angle: [one idea]\n\nWrite each slide: its role in the arc (hook, problem, turn, value, proof, CTA), the headline (under 10 words), any small supporting text, and the visual idea. Make slide 2's visual come back changed later to show the payoff. No stock phrases.",
        doneWhen: ['My five visual rules are written down', 'My carousel follows the arc with value before the CTA', 'Every image and claim passed my rights and proof check'],
      },
    },

    /* ---------------- 4 ---------------- */
    {
      id: 'campaigns',
      title: 'Campaigns and testing',
      summary: 'Hypotheses, one-variable tests, ad copy variants and landing pages',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 4', title: 'Campaigns and testing', sub: 'Use AI to test more ideas, honestly', chapter: 'Intro',
          say: "AI makes it easy to write twenty ad variations in a minute. That is only useful if you test them in a way that tells you something. This lesson covers how to turn AI's volume into real learning." },
        { type: 'term', title: 'Start with a hypothesis', chapter: 'Hypothesis', lines: [
          { t: '[[If]] we lead with “no ads”' }, { t: '[[instead of]] “400 hand-picked films”,' }, { t: '[[then]] trial sign-ups per click will rise,' }, { t: '[[because]] reviewers mention ads most.' } ],
          say: "Every test starts with a hypothesis. If we lead with no ads, instead of four hundred hand picked films, then trial sign ups per click will rise, because reviewers mention ads more than anything else. Notice it names one change, one measure, and a reason grounded in research." },
        { type: 'points', title: 'Rules for a fair test', chapter: 'Fair tests', items: ['Change **one** thing', 'Pick the success measure **before** you start', 'Run long enough for real numbers', 'Same audience, same timing'],
          say: "Four rules for a fair test. Change one thing at a time: the hook, or the image, not both. Pick your success measure before you start, so you are not tempted to choose whichever number looks best. Run it long enough to get real volume. And keep the audience and timing the same for every version." },
        { type: 'points', title: 'Where AI fits in a campaign', chapter: 'AI in campaigns', items: ['Generate many hooks, then pick 2–3 to test', 'Write variants that differ in one way only', 'Draft landing page copy that matches the ad', 'Summarize results and suggest the next test'],
          say: "Here is where AI fits. Generate many hooks, then you pick the two or three most different to test. Ask for variants that differ in exactly one way. Draft landing page copy that matches the ad's promise, because a mismatch kills conversions. And afterwards, summarize the results and suggest the next test." },
        { type: 'compare', title: 'Reading results', chapter: 'Results',
          left: { label: 'Not enough', items: ['A: 3 sign-ups, B: 5 sign-ups', '“B wins by 67%!”'] },
          right: { label: 'Worth acting on', items: ['A: 60 of 2,000 clicks. B: 96 of 2,000', 'Clear, consistent gap over a full week'] },
          say: "Be careful reading results. Three sign ups against five is not a sixty seven percent win. It is noise. Sixty versus ninety six, out of two thousand clicks each, held over a full week, is worth acting on. If you are unsure, ask AI to check whether the difference is likely to be real, and show its working." },
        { type: 'points', title: 'Keep claims honest', chapter: 'Honest claims', items: ['Every claim needs proof you can show', 'Prices, offers and “free” must match the terms', 'Platform ad policies apply to AI copy too', 'No fake urgency or fake reviews'],
          say: "Keep every claim honest. Each one needs proof you can show. Prices, offers and the word free must match the real terms. Ad platform policies apply to AI written copy just the same. And no fake urgency or fake reviews. They erode trust, and in many places they break consumer protection rules." },
        { type: 'key', kicker: 'Rule', text: 'AI gives you more ideas. Tests tell you which one is true.', chapter: 'Takeaway',
          say: "The takeaway. AI gives you more ideas than ever. Disciplined tests tell you which one is actually true for your customers. Write down what you learn, and let it shape the next brief." },
      ] },
      notes: `
<h2>Hypothesis template</h2>
<div class="key">If we <b>[one change]</b> instead of <b>[current version]</b>, then <b>[measure]</b> will <b>[rise / fall]</b>, because <b>[evidence]</b>.</div>

<h2>Test rules</h2>
<ul>
<li>One variable per test: hook, image, offer, audience, or landing page. Not several at once.</li>
<li>Choose the primary measure first: for example, sign-ups per click, not likes.</li>
<li>Same audience, budget and timing for every variant.</li>
<li>Run for at least a full week to cover weekday and weekend behavior, and until each variant has meaningful volume.</li>
<li>Log every test: hypothesis, variants, dates, result, decision.</li>
</ul>

<h2>Prompt: one-variable ad variants</h2>
<pre>Product: [what], audience: [who], offer: [terms].
Write 12 hooks for a [platform] ad, each under 12 words,
across different angles (pain, outcome, proof, curiosity).
Then pick the 3 most different and write full ads where
ONLY the hook differs. Body and CTA stay identical.
Every claim must come from this proof list: [list].</pre>

<h2>Reading results</h2>
<table><tr><th>Variant</th><th>Clicks</th><th>Sign-ups</th><th>Rate</th></tr>
<tr><td>A: 400 hand-picked films</td><td>2,000</td><td>60</td><td>3.0%</td></tr>
<tr><td>B: No ads, ever</td><td>2,000</td><td>96</td><td>4.8%</td></tr></table>
<p>With this volume, a gap this size is very unlikely to be chance. With 3 versus 5 sign-ups, it could easily be. Ask AI to run a significance check on your numbers and explain it in plain words, or use a free A/B test calculator.</p>

<h2>Landing page match</h2>
<p>The landing page headline should repeat the ad’s promise. If the ad says “No ads, ever”, the page should open with it, not a generic welcome.</p>

<h2>Honest claims</h2>
<ul>
<li>Keep a proof list: each claim, its source, and the date checked.</li>
<li>Check ad platform policies on claims, before-and-after content and AI disclosure.</li>
<li>No fake scarcity, countdowns that reset, or invented reviews.</li>
</ul>`,
      activities: [
        { kind: 'spot', title: 'What’s wrong with this test plan?', ask: 'Tap each line that would make the results unreliable or the campaign risky.',
          lines: [
            { text: 'Goal: more trial sign-ups from the Instagram ad.', note: 'A clear goal.' },
            { text: 'Version A: current ad. Version B: new hook, new image, new offer and a new audience.', flaw: 'Four changes at once. If B wins, you won’t know why. Change one thing.' },
            { text: 'We’ll decide which metric matters after we see the results.', flaw: 'Picking the measure afterwards lets you call any version a winner. Decide first.' },
            { text: 'Each version gets the same budget and runs at the same time.', note: 'Good: a fair comparison.' },
            { text: 'We’ll stop as soon as one version is ahead, probably after a day.', flaw: 'Early leads often reverse. Run a full week and wait for real volume.' },
            { text: 'Version B says “Rated #1 by film critics”, which ChatGPT suggested.', flaw: 'An unproven claim. Every claim needs a real source you can show.' },
          ] },
        { kind: 'build', title: 'Build an ad-variant prompt', ask: 'Choose the strongest option for each part.',
          slots: [
            { label: 'Inputs', options: [
              { text: 'Write some ads for my app.', score: 0.2, note: 'No product, audience, offer or proof.' },
              { text: 'Product: indie film streaming. Audience: film fans 25–40. Offer: free 7-day trial. Proof: 400 films, no ads, review quotes [list].', score: 1, note: 'Everything it needs, including the only claims it may use.' } ] },
            { label: 'What to generate', options: [
              { text: '12 hooks across different angles, then the 3 most different as full ads where only the hook changes.', score: 1, note: 'Volume for ideas, discipline for the test.' },
              { text: '50 completely different ads.', score: 0.3, note: 'Too many variables to learn anything from a test.' },
              { text: 'One perfect ad.', score: 0.4, note: 'Nothing to compare against.' } ] },
            { label: 'Guardrails', options: [
              { text: 'Use only claims from my proof list. Under 12 words per hook. No “best” or “#1”.', score: 1, note: 'Keeps the copy honest and on-format.' },
              { text: 'Make it as persuasive as possible.', score: 0.3, note: 'Invites exaggerated claims.' },
              { text: 'Add urgency, like “only 3 spots left”.', score: 0, note: 'Fake scarcity damages trust and may break ad rules.' } ] },
          ] },
      ],
      quiz: [
        { q: 'Why change only one thing in a test?', options: ['It’s cheaper', 'So you know what caused the difference', 'Platforms require it', 'It makes ads shorter'], answer: 1, why: 'With one variable, the result tells you what worked.' },
        { q: 'Version A got 3 sign-ups and B got 5 after one day. What should you conclude?', options: ['B is 67% better, so switch everything', 'Too little data. Keep running for a full week and more volume', 'A is better', 'Stop advertising'], answer: 1, why: 'Tiny numbers swing by chance. Wait for meaningful volume.' },
        { q: 'AI suggests the claim “The #1 streaming app for film lovers”. You have no ranking. What do you do?', options: ['Use it', 'Use it in small text', 'Remove it, and use a claim from your proof list instead', 'Change it to #2'], answer: 2, why: 'Unproven superlatives can break ad policies and consumer protection rules.' },
      ],
      apply: {
        title: 'Plan and launch a one-variable test',
        why: 'One clean test teaches you more than a dozen messy campaigns.',
        steps: ['Write a hypothesis using the template, based on your research from lesson 1.', 'Generate hooks with the ad-variant prompt and pick 2–3 that are truly different.', 'Make sure the landing page repeats the ad’s promise.', 'Run it for at least a week with the same budget and audience.', 'Log the result and your decision.'],
        prompt: "Help me plan an A/B test.\nProduct and offer: [details]\nAudience: [who]\nWhat I believe from research: [insight]\nProof I can use: [list]\n\n1. Write a hypothesis (If... instead of... then... because...).\n2. Write 12 hooks under 12 words, then 3 full ads where only the hook differs.\n3. Write a landing page headline and subhead that match each ad.\n4. Tell me the primary metric, minimum run time, and how to tell if the result is real.",
        doneWhen: ['My test has one variable and a metric chosen in advance', 'Every claim is on my proof list', 'The test ran at least a week and I logged the decision'],
      },
    },

    /* ---------------- 5 ---------------- */
    {
      id: 'analytics',
      title: 'Analytics and reporting',
      summary: 'Analyze campaign data with AI, check the math, and write a report that leads with the decision',
      minutes: 24,
      video: { scenes: [
        { type: 'title', kicker: 'Lesson 5', title: 'Analytics and reporting', sub: 'From exported spreadsheet to a decision', chapter: 'Intro',
          say: "Reporting is where marketers lose hours every month: exporting data, building charts, writing summaries nobody reads. AI can do most of that work. Your job is to ask the right question, check the math, and lead with the decision." },
        { type: 'flow', title: 'The analysis workflow', chapter: 'Workflow', steps: ['Export a **CSV**', 'Ask a **specific** question', 'Have it **show its method**', '**Check** key numbers', 'Write the **decision**'],
          say: "Here is the workflow. Export the data as a CSV. Ask a specific question, like which channel brought the cheapest trial sign ups last month. Ask it to show its method and run the numbers with code, not estimate them. Spot check the key numbers against the source. Then write down the decision." },
        { type: 'compare', title: 'Better questions get better analysis', chapter: 'Questions',
          left: { label: 'Vague', items: ['“Analyze this data”', '“What are the insights?”'] },
          right: { label: 'Specific', items: ['“Cost per trial by channel, last 30 days vs previous 30”', '“Which 3 posts drove the most sign-ups, and what do they share?”'] },
          say: "Better questions get better analysis. Analyze this data produces a list of obvious observations. Cost per trial by channel, last thirty days versus the previous thirty, produces an answer. So does: which three posts drove the most sign ups, and what do they have in common?" },
        { type: 'points', title: 'Check before you share', chapter: 'Checking', items: ['Totals match the platform dashboard', 'Dates and filters are what you asked for', 'Correlation is not cause', 'Attribution is an estimate, not truth'],
          say: "Before you share anything, check it. Do the totals match the platform dashboard? Are the dates and filters what you asked for? Remember that correlation is not cause: posts on Fridays doing well does not prove Friday is the reason. And attribution, which channel gets credit for a sale, is always an estimate." },
        { type: 'term', title: 'A one-page report', chapter: 'Report', lines: [
          { t: '[[Decision]] Move $1,500/mo from Facebook to Instagram Reels' }, { t: '[[Why]] Reels: $4.10 per trial. Facebook: $11.80 (30 days)' }, { t: '[[What we tested]] “No ads” hook beat “400 films” (4.8% vs 3.0%)' }, { t: '[[Watch]] Reels volume is small; review again in 2 weeks' }, { t: '[[Next]] Test the hook on email subject lines' } ],
          say: "Then write a one page report that leads with the decision. For example: move fifteen hundred dollars a month from Facebook to Instagram Reels. Why, with the numbers. What you tested and learned. What to watch. And what is next. Executives read the first line. Make it the one that matters." },
        { type: 'points', title: 'Make it repeatable', chapter: 'Repeatable', items: ['Save the analysis prompt in a Project', 'Same export, same questions each month', 'Ask for a chart or dashboard you can reuse', 'Automate the summary once you trust it'],
          say: "Finally, make it repeatable. Save your analysis prompt in a project. Use the same export and the same questions every month, so the numbers compare. Ask for a chart or a dashboard you can reuse. And once you trust the process, automate the monthly summary, with you reviewing before it goes out." },
        { type: 'key', kicker: 'Course wrap-up', text: 'Listen to customers. Sound like yourself. Show it clearly. Test honestly. Report the decision.', chapter: 'Wrap-up',
          say: "That is the course. Listen to real customers. Sound like yourself. Show it with a clear visual system. Test honestly. And report the decision, not just the data. Finish the assignment to earn your certificate." },
      ] },
      notes: `
<h2>The analysis workflow</h2>
<ol>
<li><b>Export</b> a CSV from your ad platform, analytics tool or email tool.</li>
<li><b>Ask a specific question</b> with a time frame and a measure.</li>
<li><b>Ask for the method</b>: “Calculate this with code, show the formula, and list any rows you excluded.”</li>
<li><b>Check</b> two or three key numbers against the platform dashboard.</li>
<li><b>Decide</b> and write it down.</li>
</ol>
<p>Remove personal data (names, emails) from exports before uploading, unless your company has approved the tool for it.</p>

<h2>Strong analysis questions</h2>
<ul>
<li>What was cost per trial by channel in the last 30 days vs the previous 30?</li>
<li>Which five posts drove the most sign-ups, and what do they have in common (format, hook, length, time)?</li>
<li>Where in the funnel do we lose the most people: click, landing page, sign-up form, first watch?</li>
<li>Which email subject lines had the highest click rate, not just open rate?</li>
</ul>

<h2>Traps</h2>
<table><tr><th>Trap</th><th>Guard</th></tr>
<tr><td>Made-up or estimated numbers</td><td>Ask it to compute with code and show the formula</td></tr>
<tr><td>Wrong date range or filter</td><td>Ask it to state the range and row count it used</td></tr>
<tr><td>Correlation read as cause</td><td>Treat patterns as hypotheses to test</td></tr>
<tr><td>Vanity metrics</td><td>Report the metric tied to the goal: trials, revenue, retention</td></tr>
<tr><td>Attribution certainty</td><td>Say which model you used, and treat channel credit as an estimate</td></tr></table>

<h2>One-page report template</h2>
<pre>Decision: [the one action, with the amount]
Why: [2–3 numbers that justify it, with the time frame]
What we tested and learned: [result]
Risks and what to watch: [caveats]
Next: [the next test or step]
Appendix: [chart, method, data source]</pre>`,
      activities: [
        { kind: 'choice', title: 'Read the result', ask: 'Your AI analysis says: “Posts published on Friday got 2.3× more sign-ups than other days. Recommendation: post only on Fridays.” Over the period there were 4 Friday posts and 26 other posts, and two Friday posts announced a free-week promotion. What’s the right read?',
          options: [
            { text: 'Switch to Friday-only posting', why: 'Four posts is a tiny sample, and the promotion is a second explanation. You’d be acting on noise.' },
            { text: 'Treat it as a hypothesis: the promotion likely drove the lift. Test Friday vs Tuesday with the same kind of post before changing the schedule', correct: true, why: 'You separate the day from the offer and get a real answer with a controlled test.' },
            { text: 'Ignore AI analysis entirely', why: 'The pattern is worth testing. The issue is the conclusion, not the tool.' },
            { text: 'Post more on Fridays and stop measuring', why: 'Without measuring, you won’t learn whether it worked.' },
          ] },
        { kind: 'write', id: 'exec-summary', title: 'Write the first three lines of a report', ask: 'Use these numbers. Last 30 days: Instagram Reels spend $1,200, 290 trials. Facebook spend $1,800, 152 trials. Email: $0 spend, 210 trials. Write the decision, the why, and one risk.', placeholder: 'Decision: …\nWhy: …\nRisk: …', minWords: 25,
          rubric: ['The first line is a specific decision, with an amount or action', 'It uses cost per trial: Reels about $4.14, Facebook about $11.84', 'It names the time frame', 'It includes one honest risk or caveat (for example, small volume, or attribution)', 'A busy executive could act on it in 20 seconds'],
          model: "Decision: Move $900/mo from Facebook to Instagram Reels, and keep email as our main free channel.\nWhy: Last 30 days, Reels cost $4.14 per trial (290 trials) vs Facebook's $11.84 (152). Email brought 210 trials at no ad cost.\nRisk: Reels results come from one month; we'll review in 2 weeks and keep $900 on Facebook while we confirm.",
          tryPrompt: "Here's the opening of my marketing report:\n{{answer}}\n\nCheck my math against these numbers: Reels $1,200 spend, 290 trials; Facebook $1,800, 152 trials; Email $0, 210 trials. Then critique the summary as a CFO: is the decision clear, is the evidence enough, what's missing? Rewrite it in 3 lines." },
      ],
      quiz: [
        { q: 'How do you make sure AI analysis numbers are real?', options: ['Trust them if they look reasonable', 'Ask it to calculate with code and show its method, then check key totals against the source', 'Round everything', 'Use a bigger spreadsheet'], answer: 1, why: 'Code-based calculation plus spot checks catches estimation and filter errors.' },
        { q: 'What should the first line of a marketing report be?', options: ['A list of all metrics', 'The decision or recommendation', 'A thank-you to the team', 'The date range'], answer: 1, why: 'Lead with what you want people to do. The evidence follows.' },
        { q: 'Posts with faces got more engagement last month. What can you conclude?', options: ['Faces cause engagement', 'It’s a pattern worth testing; other differences could explain it', 'Remove all posts without faces', 'Nothing useful'], answer: 1, why: 'Correlation suggests a hypothesis. A controlled test tells you if it’s the cause.' },
      ],
      apply: {
        title: 'Turn last month’s data into a one-page report',
        why: 'This is the deliverable that gets marketing budget approved. Doing it with AI should take under an hour.',
        steps: ['Export last month’s data from one or two channels as CSV. Remove personal data.', 'Ask two or three specific questions using the analysis prompt.', 'Check two key numbers against the platform dashboard.', 'Write the one-page report using the template, leading with the decision.', 'Save the prompt in a Project to reuse next month.'],
        prompt: "Attached: [channel] data for [dates] as CSV.\n\nCalculate with code, and show the formula and the row count you used:\n1. [specific question 1]\n2. [specific question 2]\n3. Which items performed best, and what do they share?\nThen draft a one-page report: Decision, Why (2–3 numbers with time frame), What we learned, Risks to watch, Next step. Flag anything that's correlation rather than cause.",
        doneWhen: ['I checked at least two numbers against the source dashboard', 'My report leads with a specific decision', 'The prompt is saved for next month'],
      },
    },
  ],
});
