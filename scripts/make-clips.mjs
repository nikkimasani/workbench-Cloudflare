// Optional: generate short AI video clips with fal.ai and register them in media/clips.json.
// This costs money on your fal.ai account, so it only runs when you run it yourself.
//
//   FAL_KEY=your_key node scripts/make-clips.mjs              # course trailers only
//   FAL_KEY=your_key node scripts/make-clips.mjs ai-at-work    # one course or lesson id
//
// FAL_MODEL picks the text-to-video model. Check fal.ai for current models and prices first.
import fs from 'node:fs/promises';

const KEY = process.env.FAL_KEY;
const MODEL = process.env.FAL_MODEL || 'fal-ai/kling-video/v2.1/standard/text-to-video';
if (!KEY) { console.error('Set FAL_KEY first. Nothing was generated.'); process.exit(1); }

// One short, wordless shot per course. No people's likeness, no logos, no text in frame.
const SHOTS = {
  'ai-at-work': 'Slow overhead shot of a green self-healing cutting mat on a wooden workbench, a yellow tape measure unrolls across it, soft morning light, calm, 16:9, no text, no people',
  'vibe-coding': 'Close-up of a laptop on a workbench at dusk, code softly scrolling on screen, warm desk lamp, shallow depth of field, calm, 16:9, no readable text, no people',
  'ai-marketing': 'Hands arranging printed photos and color swatches into a grid on a green cutting mat, overhead shot, natural light, calm, 16:9, no faces, no logos, no text',
};

const only = process.argv[2];
const jobs = Object.entries(SHOTS).filter(([id]) => !only || id === only);
const manifestPath = new URL('../public/media/clips.json', import.meta.url);
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8').catch(() => '{}'));
const H = { Authorization: `Key ${KEY}`, 'Content-Type': 'application/json' };

for (const [id, prompt] of jobs) {
  console.log(`Generating ${id}…`);
  const sub = await fetch(`https://queue.fal.run/${MODEL}`, { method: 'POST', headers: H, body: JSON.stringify({ prompt, duration: '5', aspect_ratio: '16:9' }) }).then((r) => r.json());
  if (!sub.request_id) { console.error('Request failed:', sub); continue; }
  let status;
  do {
    await new Promise((r) => setTimeout(r, 5000));
    status = await fetch(sub.status_url, { headers: H }).then((r) => r.json());
    process.stdout.write('.');
  } while (status.status !== 'COMPLETED' && status.status !== 'FAILED' && status.status !== 'ERROR');
  if (status.status !== 'COMPLETED') { console.error(`\n${id} failed:`, status); continue; }
  const result = await fetch(sub.response_url, { headers: H }).then((r) => r.json());
  const url = result?.video?.url;
  if (!url) { console.error(`\n${id}: no video in result`, result); continue; }
  const buf = Buffer.from(await fetch(url).then((r) => r.arrayBuffer()));
  await fs.writeFile(new URL(`../public/media/${id}.mp4`, import.meta.url), buf);
  manifest[id] = `media/${id}.mp4`;
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nSaved media/${id}.mp4`);
}
console.log('Done. Commit the media folder to publish the clips.');
