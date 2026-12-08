// Writes lib/campTalk.json, the footer campfire's chat: two AI personas, written by one Groq call.
// Runs before every build (the site rebuilds hourly, so the sessions are new each hour). Done here so
// the API key stays a CI secret, and once per build rather than once per page. Without a key,
// or if Groq fails, it writes FALLBACK.
import { readFileSync, writeFileSync } from 'node:fs';

// my projects, as the site lists them (name and tagline from lib/data.js), so the chat can be about them
const PROJECTS = [...readFileSync(new URL('../lib/data.js', import.meta.url), 'utf8')
  .matchAll(/name: '([^']+)',(?:(?!name: ')[\s\S]){0,4000}?tagline: '([^']+)'/g)].map(([, name, tagline]) => ({ name, tagline }));

const SESSIONS = 3; // separate conversations; the footer plays one, they go quiet for a while, then the next
const TURNS = 36; // three or four minutes of chat at a line every few seconds
const PERSONAS = {
  me: 'Manas, a CS student in India who builds things and runs experiments. Curious about everything, asks a lot of "but why" questions, deadpan humour, overthinks, gets philosophical at night in plain words. His projects: ' + PROJECTS.map((p) => `${p.name} (${p.tagline})`).join('; ') + '.',
  her: 'his close friend, a CS student from Bengaluru who does hackathons and tech quizzes. Sharp, funny, teases him, loves gossip and stories about people, has strong opinions, asks him questions back, and pokes holes in his big ideas with jokes or practical points. Talks about her own life, plans and what she is building too.',
};
// what a conversation opens on and drifts to: shuffled each build, so every session goes somewhere new
const TOPICS = [
  'whether free will is real or we just think it is', 'what they would ask a future version of themselves', 'the weirdest bug either of them has fixed',
  'gossip about a classmate who suddenly started a startup', 'whether AI will make programming more fun or less', 'what makes someone actually interesting',
  'a professor with a strange habit', 'whether it is better to be good at one thing or okay at many', 'what they were wrong about last year',
  'who in their friend group is secretly the smartest', 'if they could only keep one app on their phone', 'whether the universe is a simulation',
  'the most overrated thing in tech', 'a rumour going around campus', 'what they would build with unlimited time', 'whether people change or just get better at hiding things',
  'the strangest dream one of them had', 'the hardest decision either of them has made', 'tabs versus spaces, and why people care so much', 'what they want to be known for',
  'a friend who keeps falling for the wrong people', 'whether being busy means being productive', 'what a perfect saturday looks like', 'the cat by the fire, and whether it is judging them',
];
const SCENE = 'Night. The two of you sit on logs by a small campfire next to a farmhouse at the edge of a lake, a cat asleep by the fire, fireflies over the grass.';
const FALLBACK = [
  [
    'do you think we’d still be friends if we met now',
    'depends. would you still explain recursion at parties',
    'that was one time',
    'it was three times. i counted',
    'okay but do you think people change that much',
    'you didn’t. you just got a better laptop',
    'haha fair. what about you though',
    'i got worse at sleeping and better at debugging',
    'same trade honestly',
    'did you hear about arjun',
    'no what happened',
    'he quit the internship to sell keyboards',
    'wait. custom keyboards?',
    'custom keyboards. he’s making more than us',
    'i need to rethink my entire life',
    'start tomorrow. tonight we sit',
    'deal. no laptops, just this',
    'just this. look at the fire',
  ],
  [
    'is it weird that i like bugs more than features',
    'yes. very. explain',
    'a bug is a mystery. a feature is homework',
    'okay that’s actually kind of good',
    'i know, i’ve been saving it',
    'for who, the cat?',
    'the cat gets it. look at her',
    'she’s asleep, she gets nothing',
    'sleep is understanding everything at once',
    'that’s the most you thing you’ve ever said',
    'thank you',
    'it wasn’t a compliment lol',
    'what are you building this week',
    'a tool that tells me when to stop working',
    'does it work',
    'i stopped working on it, so yes',
    'haha. okay, let’s just be quiet for a bit',
    'yeah. it’s a good night for that',
  ],
];

// one call writes a whole conversation, both voices
async function talk([a, b, c]) {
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
Write it like two real people who know each other well: casual, all lowercase, everyday words. They are curious about each other and about life, philosophy, code and other people (some light gossip). They ask real questions and actually answer them, follow up, tell small stories, disagree, make jokes and laugh at them ("haha", "lol", "wait that's so funny"). Mix line lengths, from quick reactions ("wait what", "no way", "hmm") to a couple of sentences. Each line replies to the one right before it. No metaphors, nothing poetic, no describing the scenery. Food and drinks only come up rarely, if at all.
It starts on ${a}, drifts to how his project ${project?.name} is going (she teases him), then to ${b}, then ${c}. In the last four lines they wind down and agree to stop talking and just enjoy the night quietly for a while.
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

const topics = [...TOPICS].sort(() => Math.random() - 0.5);

let sessions = FALLBACK;
if (process.env.GROQ_API_KEY) {
  const got = await Promise.allSettled(Array.from({ length: SESSIONS }, (_, i) => talk(topics.slice(i * 3, i * 3 + 3))));
  const fresh = got.filter((g) => g.status === 'fulfilled').map((g) => g.value);
  got.filter((g) => g.status === 'rejected').forEach((g) => console.warn('camp-talk: a session failed:', g.reason?.message));
  if (fresh.length) sessions = fresh;
}
writeFileSync(new URL('../lib/campTalk.json', import.meta.url), JSON.stringify({ sessions }, null, 2) + '\n');
console.log(`camp-talk: ${sessions === FALLBACK ? 'fallback' : 'fresh'} chat, ${sessions.length} sessions`);
