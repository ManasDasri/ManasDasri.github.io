// Writes lib/campTalk.json, the footer campfire's chat: two AI personas, written by one Groq call.
// Runs before every build (the site rebuilds hourly, so it's a new chat each hour). Done here so
// the API key stays a CI secret, and once per build rather than once per page. Without a key,
// or if Groq fails, it writes FALLBACK.
import { readFileSync, writeFileSync } from 'node:fs';

// my projects, as the site lists them (name and tagline from lib/data.js), so the chat can be about them
const PROJECTS = [...readFileSync(new URL('../lib/data.js', import.meta.url), 'utf8')
  .matchAll(/name: '([^']+)',(?:(?!name: ')[\s\S]){0,4000}?tagline: '([^']+)'/g)].map(([, name, tagline]) => ({ name, tagline }));

const TURNS = 40; // about three minutes of chat at a line every few seconds, then it loops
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
  'okay that’s fair',
  'so are you actually done or',
  'wait. one thing is still red',
  'of course it is',
];

// one call writes the whole chat, both voices (it used to be a call per line: 30 a build)
async function talk() {
  const [a, b, c] = [...TOPICS].sort(() => Math.random() - 0.5);
  const project = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 1,
      reasoning_effort: 'low',
      response_format: { type: 'json_object' },
      messages: [{
        role: 'user',
        content: `${SCENE} Write the chat between two friends sitting there.
A: ${PERSONAS.me}
B: ${PERSONAS.her}
It should read like a real conversation between close friends, the way people actually talk: casual, all lowercase, everyday words. Mix line lengths: quick reactions ("wait what", "no way", "lol fair", "hmm"), real questions that the next line actually answers, follow-ups, small stories, disagreeing and teasing, coming back to something said earlier. Each line replies to the one right before it. No metaphors or similes, nothing poetic or deep-sounding, no describing the scenery; never finish each other's sentences or echo a line. A little tech talk in plain words, mostly life. It starts on ${a}, drifts to how his project ${project?.name} is going (she teases him), then to ${b}, then ${c}.
The chat plays on a loop, so the last line (hers) must lead naturally back into the first line (his), as if he is replying to it.
${TURNS} lines, alternating, A first. Each line under 70 characters, no names or labels, no emoji.
Reply as JSON: {"lines": ["...", ...]}`,
      }],
    }),
  });
  if (!res.ok) throw new Error(`groq ${res.status}`);
  const lines = JSON.parse((await res.json()).choices[0].message.content).lines
    ?.map((l) => String(l).trim().replace(/^[ab]\s*:\s*/i, '').toLowerCase())
    .filter((l) => l && l.length <= 80 && !/^(…|\.\.\.)|(…|\.\.\.)$/.test(l));
  if (!lines || lines.length < 16) throw new Error('groq: odd chat');
  return lines.slice(0, lines.length - (lines.length % 2)); // end on her line
}

let lines = FALLBACK;
if (process.env.GROQ_API_KEY) {
  try { lines = await talk(); } catch (e) { console.warn('camp-talk: using the fallback chat:', e.message); }
}
writeFileSync(new URL('../lib/campTalk.json', import.meta.url), JSON.stringify(lines, null, 2) + '\n');
console.log(`camp-talk: ${lines === FALLBACK ? 'fallback' : 'fresh'} chat, ${lines.length} lines`);
