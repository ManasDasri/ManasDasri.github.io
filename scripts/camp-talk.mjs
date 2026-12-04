// Writes lib/campTalk.json, the footer campfire's chat: two AI personas on Groq taking turns,
// each its own model call that sees the chat so far, so the other's lines are what it answers.
// Runs before every build (the site rebuilds hourly, so it's a new chat each hour). Done here so
// the API key stays a CI secret, and once per build rather than once per page. Without a key,
// or if Groq fails, it writes FALLBACK.
import { readFileSync, writeFileSync } from 'node:fs';

// my projects, as the site lists them (name and tagline from lib/data.js), so the chat can be about them
const PROJECTS = [...readFileSync(new URL('../lib/data.js', import.meta.url), 'utf8')
  .matchAll(/name: '([^']+)',(?:(?!name: ')[\s\S]){0,4000}?tagline: '([^']+)'/g)].map(([, name, tagline]) => ({ name, tagline }));

const TURNS = 30; // about two minutes of chat at a line every few seconds
const SHIFT = 10; // every this many lines, a new topic drifts in
const PERSONAS = {
  me: 'Manas, a CS student in India who builds things and runs experiments; laptop on his knees, half closed. Gets quietly philosophical at night (time, growing up, what lasts, the stars), but in plain words. Deadpan, overthinks, sometimes mentions what he is building. His projects: ' + PROJECTS.map((p) => `${p.name} (${p.tagline})`).join('; ') + '.',
  her: 'his close friend, a CS student from Bengaluru who does hackathons and tech quizzes; holding a mug of chai. Never poetic. Grounded and funny, "life isn\'t that deep" energy: when he gets deep she deflates it with a joke, a practical point or a tease. Strong opinions about chai, music, food and people; talks about her own life and plans too.',
};
// what the chat opens on and drifts to: shuffled each build, so every hour's chat goes somewhere new
const TOPICS = [
  'whether the cat by the fire should get a name, and what', 'what song would suit this night', 'who would last longer lost in these woods',
  'whether to swim in the lake tomorrow morning', 'the best thing to cook on a campfire', 'who might have lived in the farmhouse before',
  'a place one of them wants to travel to', 'a dream one of them had last night', 'what they would do with a free year', 'chai versus coffee',
  'the fireflies', 'a movie that is better than the book', 'if the cat could talk, what it would complain about', 'counting shooting stars',
  'what they were like as kids', 'where they will be in ten years', 'their favourite street food', 'a friend they miss',
  'the most embarrassing thing that happened this year', 'whether it is better to be early or late', 'rain versus winter', 'what makes a good day',
];
const SCENE = 'Night. The two of you sit on logs by a small campfire next to a farmhouse at the edge of a lake, mountains and a sky full of stars behind it, a cat asleep by the fire, fireflies over the grass.';
const FALLBACK = [
  'one more commit, then i’m closing this',
  'you said that an hour ago',
  'this time i mean it. the tests just passed',
  'then close it. the stars are out',
  'okay. closing it. wow, that’s a lot of stars',
  'told you. the cat’s been asleep for ages',
  'she has the right idea',
  'want more chai? there’s some left',
  'yes please. is it still warm?',
  'barely. drink it fast',
  'this is nice. why don’t we do this more',
  'because you keep saying one more commit',
];

async function say(who, messages, said, tries = 3) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 1,
      reasoning_effort: 'low',
      messages: [
        {
          role: 'system',
          content: `You are ${PERSONAS[who]} ${SCENE} You're chatting with ${who === 'me' ? 'your friend' : 'Manas'}. Talk like two close friends texting: casual, simple, everyday words, not poetic or flowery, all lowercase. Reply to what they just said and add something new (never repeat or reword their line); have opinions, disagree, joke, ask something back now and then, and wander to whatever comes to mind. A little tech talk is fine now and then (a project, a class, a hackathon, a laptop dying), in plain words, but mostly it's about life. No advice, no pleasantries like 'good luck' or 'enjoy the night'. One short sentence, under 60 characters. Write only your own next line, a complete thought of your own: never continue or finish the other person's sentence, no trailing off, no name labels.`,
        },
        ...messages,
      ],
    }),
  });
  if (res.status === 429 && tries > 1) { // rate limited: wait as asked (or a few seconds) and retry
    await new Promise((r) => setTimeout(r, 1000 * Math.min(20, Number(res.headers.get('retry-after')) || 4)));
    return say(who, messages, said, tries - 1);
  }
  if (!res.ok) throw new Error(`groq ${res.status}`);
  // its first line, without a name label or quotes, first sentence only if it runs on, in lowercase;
  // empty, too long, cut off or an echo of an earlier line (all happen now and then): asked again
  let line = (await res.json()).choices[0].message.content?.trim().split('\n')[0].trim()
    .replace(/^(manas|me|friend|you|her|him|she|he)\s*:\s*/i, '').replace(/^["'“]|["'”]$/g, '');
  if (line && line.length > 70) line = line.split(/(?<=[.!?])\s+/)[0];
  line = line?.toLowerCase();
  const bad = !line || line.length > 80 || /^(…|\.\.\.)|(…|\.\.\.)$/.test(line) || said.includes(line);
  if (bad) { if (tries > 1) return say(who, messages, said, tries - 1); throw new Error('groq: no good line'); }
  return line;
}

async function talk() {
  const topics = [...TOPICS].sort(() => Math.random() - 0.5);
  const project = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
  if (project) topics.splice(1, 0, `how his project ${project.name} is going (she can tease him about it)`); // one stretch is always about a project
  const lines = [];
  for (let i = 0; i < TURNS; i++) {
    const who = i % 2 ? 'her' : 'me';
    const history = lines.map((l, j) => ({ role: (j % 2 ? 'her' : 'me') === who ? 'assistant' : 'user', content: l }));
    if (!history.length) history.push({ role: 'user', content: `(you speak first; bring up ${topics[0]})` });
    else if (i % SHIFT === 0) history.push({ role: 'user', content: `(after a pause, you change the subject to ${topics[i / SHIFT]})` });
    lines.push(await say(who, history, lines));
  }
  return lines;
}

let lines = FALLBACK;
if (process.env.GROQ_API_KEY) {
  try { lines = await talk(); } catch (e) { console.warn('camp-talk: using the fallback chat:', e.message); }
}
writeFileSync(new URL('../lib/campTalk.json', import.meta.url), JSON.stringify(lines, null, 2) + '\n');
console.log(`camp-talk: ${lines === FALLBACK ? 'fallback' : 'fresh'} chat, ${lines.length} lines`);
