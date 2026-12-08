import {
  SiPytorch,
  SiHuggingface,
  SiPython,
  SiJavascript,
  SiC,
  SiExpress,
  SiSupabase,
  SiPostgresql,
  SiReact,
  SiGit,
  SiLinux,
  SiDocker,
  SiNumpy,
  SiPandas,
  SiCloudflare,
  SiFastapi,
  SiDotnet,
  SiGo,
  SiVite,
  SiRust,
  SiTypescript,
  SiScikitlearn,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { THEMES } from './themes';

// The status pill under the hero's intro line. Empty hides it.
export const status = 'open to AI/ML and research internships, and freelance work';

// canonical host; the bare domain 301s here
export const SITE = 'https://www.nyxenn.xyz';

// a 15 minute call, booked on cal.com
export const bookCall = 'https://cal.com/manas-d-dnlwan/15min';

//socials
export const socials = [
  { label: 'GitHub', href: 'https://github.com/ManasDasri', type: 'github', username: 'ManasDasri' },
  {
    label: 'X',
    href: 'https://x.com/ManasDmg9',
    type: 'static',
    name: 'Manas D',
    handle: '@ManasDmg9',
    note: 'CS undergrad, Building Systems',
    avatar: '/berserk-pfp.jpg',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manas-dasari-2a52163a5/',
    type: 'static',
    name: 'Manas',
    handle: 'CS undergrad · Amrita School of Engineering',
    note: 'Connect for work, internships, or collabs.',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/ManasDasari/',
    type: 'static', 
    name: 'Manas',
    handle: '@ManasDasari',
    note: 'Sharpening DSA fundamentals daily in Python.',
    avatar: '/img.jpeg',
  },
  {
    label: 'Reddit',
    href: 'https://reddit.com/u/KenX049',
    type: 'static',
    name: 'Manas',
    handle: 'u/KenX049',
    note: 'Lurking in Linux and fintech subreddits.',
    avatar: '/pcii.jpg',
  },
];

// "Now" section. `href` is optional; `note` renders dimmer after the text.
export const now = [
  {
    label: 'Shipping',
    items: [
      { text: 'Sprout', note: 'codebase maps for developers and AI agents', href: 'https://github.com/Sprout-DevLabs/sprout' },
      { text: 'Flow', note: 'virtual study rooms', href: 'https://flow-study.me' },
      { text: 'Atmos', note: 'air quality sensor placement', href: 'https://github.com/ManasDasri/Atmos' },
      { text: 'Gradient Works', note: 'my applied AI studio, taking projects', href: 'https://gradientworksai.in/' },
      { text: 'Forme', note: 'motion components for React, free', href: 'https://forme-amber.vercel.app' },
    ],
  },
  {
    label: 'Exploring',
    items: [
      { text: 'Velora', note: 'Monte Carlo market forecasting', href: '/projects/velora/' },
      { text: 'A live 3D physics engine' },
      { text: 'An ML life simulator', note: 'simple survival rules' },
    ],
  },
  {
    label: 'Contributing',
    items: [
      { text: 'Exercism/vbnet', href: 'https://github.com/exercism/vbnet' },
      { text: 'DSA daily on LeetCode', note: 'in Python', href: 'https://leetcode.com/u/ManasDasari/' },
    ],
  },
  {
    label: 'Events',
    items: [
      { text: 'IndiaFOSS 2026, Bengaluru', note: 'attended' },
      { text: 'Bangalore Tech Summit 2025', note: 'attended' },
    ],
  },
  {
    label: 'Off the keyboard',
    items: [
      { text: 'Animal welfare outreach with Barket', note: 'weekend events' },
      { text: 'KDE Plasma ricing on Linux' },
      { text: 'Following markets and trading systems' },
    ],
  },
];

// Reading. kind: 'book' (in progress, progress 0-100), 'read' (finished this year)
// or 'paper' (href to read it). The section and its dock item only appear while
// this list has entries.
export const reading = [
  { kind: 'read', title: 'The Alchemist', author: 'Paulo Coelho' },
  { kind: 'read', title: 'Butter', author: 'Asako Yuzuki' },
  { kind: 'read', title: 'Zen: The Art of Simple Living', author: 'Shunmyo Masuno' },
  { kind: 'read', title: 'The Fifth Hour', author: 'Rahul Jain' },
  { kind: 'read', title: 'The Silent Patient', author: 'Alex Michaelides' },
  { kind: 'read', title: 'Meditations', author: 'Marcus Aurelius' },
  { kind: 'read', title: 'The Stoic Path to Wealth', author: 'Darius Foroux' },
  { kind: 'read', title: 'The Art of Thinking Clearly', author: 'Rolf Dobelli' },
  { kind: 'paper', title: 'Attention Is All You Need', author: 'Vaswani et al., 2017', href: 'https://arxiv.org/abs/1706.03762' },
  { kind: 'paper', title: 'Deep Residual Learning for Image Recognition', author: 'He et al., 2015', href: 'https://arxiv.org/abs/1512.03385' },
  { kind: 'paper', title: 'Adam: A Method for Stochastic Optimization', author: 'Kingma and Ba, 2014', href: 'https://arxiv.org/abs/1412.6980' },
  { kind: 'paper', title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', author: 'Devlin et al., 2018', href: 'https://arxiv.org/abs/1810.04805' },
  { kind: 'paper', title: 'Language Models are Few-Shot Learners', author: 'Brown et al., 2020', href: 'https://arxiv.org/abs/2005.14165' },
  { kind: 'paper', title: 'Bitcoin: A Peer-to-Peer Electronic Cash System', author: 'Satoshi Nakamoto, 2008', href: 'https://bitcoin.org/bitcoin.pdf' },
];

// Now playing, from ListenBrainz (Spotify connected at listenbrainz.org/settings/music-services).
// Its API is public and needs no key. Since Dec 2026 Last.fm's API needs Pro, so it's no longer used.
// An empty user hides the line under the name.
export const listenbrainz = { user: 'KenX049' };

export const projects = [
  {
    name: 'Clause Risk Review',
    status: 'results published',
    badge: 'research',
    active: true,
    featured: 1,
    tagline: 'Does legal pretraining help a model find risky contract clauses?',
    description:
      'Multi-label classification of commercial contract clauses into six risk types on CUAD v1, 510 contracts annotated by lawyers. A TextCNN baseline, BERT, Legal-BERT and Longformer train on the same per-contract splits, three runs each (Longformer two), and are scored per window and per contract on 76 held-out contracts, with every threshold tuned on validation data only.',
    problem: 'Contracts are long (97% exceed BERT’s 512-token window) and each label appears in only 1.5–4.2% of windows, so a model that flags nothing would score above 95% accuracy.',
    built: 'A leakage-safe pipeline: splits per contract, identical windows for every model, per-label thresholds from validation, noisy-OR pooling up to the contract, and 90 tests that pin each of those decisions.',
    tags: [
      { label: 'Python', icon: SiPython },
      { label: 'PyTorch', icon: SiPytorch },
      { label: 'Transformers', icon: SiHuggingface },
      { label: 'NLP', icon: null },
    ],
    link: 'https://nndl.nyxenn.xyz/',
    linkLabel: 'results and demo',
    statusUrl: 'https://nndl.nyxenn.xyz/',
    repoUrl: 'https://github.com/ManasDasri/NNDL',
    slug: 'clause-risk-review',
    proof: 'Legal-BERT: 0.883 contract F1 on 76 held-out contracts · legal pretraining helped, longer context didn’t',
    screenshots: [
      { src: '/projects/clause-risk-review-demo.jpg', alt: 'The in-browser demo on a held-out sponsorship agreement: it flags Cap on Liability, License Grant and Insurance, the three clause types lawyers marked, each against its own cut-off' },
      { src: '/projects/clause-risk-review-results.jpg', alt: 'The results table: contract F1, contract AP and window F1 for TextCNN, BERT, Legal-BERT and Longformer on the 76 test contracts' },
    ],
    started: '2026-08',
    kind: 'NLP research',
    evidence: [
      'Legal-BERT beat BERT by 0.047 window F1 over three runs each (0.744 against 0.697); its worst run beat BERT’s best',
      'Longformer reads 2,600 words per window against BERT’s 300 and scored 0.831 contract F1, below every BERT run',
      'Leakage-safe: splits per contract, thresholds tuned on validation only, 90 tests',
    ],
    features: [
      'Six labels: Cap on Liability, Non-Compete, License Grant, Audit Rights, Termination for Convenience, Insurance',
      'Splits assigned per contract and saved to disk, so overlapping windows never straddle train and test, and every model is scored on the same 76 contracts',
      'Windows counted in words, not tokens, so all models see identical boundaries and a score gap is a gap between models',
      'A yes/no cut-off per clause type, tuned on validation contracts, never on test',
      'Noisy-OR pooling from windows to contracts, chosen after measuring seven pooling rules and a learned aggregator',
      'An in-browser demo of the CNN that flags passages and the phrases behind each flag; nothing you paste leaves the page',
      'Every model trained with several random seeds, since one retrain moves F1 by up to about ±0.03',
      '90 tests that run as plain scripts, including one showing accuracy would rate an all-negative model above 95%',
    ],
    layers: [
      { label: 'Data', nodes: ['CUAD v1: 510 contracts', 'spans by category', 'splits per contract, saved'] },
      { label: 'Model', nodes: ['overlapping word windows', 'TextCNN · BERT · Legal-BERT · Longformer', 'one shared training loop'] },
      { label: 'Evaluate', nodes: ['thresholds from validation', 'noisy-OR pooling to the contract', 'window and document scores'] },
    ],
    study: {
      question:
        'BERT and Legal-BERT share an architecture, a parameter count (109,486,854), a context window and a chunk width; they differ only in pretraining corpus. So any gap between them measures domain adaptation. The prediction: the gain should concentrate in labels carried by legal vocabulary. A second question pairs BERT with Longformer, which reads 2,600 words at once against 300: does more context help?',
      data: [
        'CUAD v1 (The Atticus Project): 510 commercial contracts, clause spans annotated by lawyers',
        'Median contract 5,039 words, longest 47,733; 85% of windows carry no label',
        'Contracts split 358 / 76 / 76 for training, tuning and the final test; the test contracts were never seen in training or tuning',
      ],
      results: {
        caption: 'The 76 test contracts, averaged over runs with different seeds. Contract scores pool each contract’s windows with noisy-OR. AP is average precision. *Longformer’s windows are nine times larger, so its window score is not comparable.',
        columns: ['Model', 'Contract F1', 'Contract AP', 'Window F1', 'Runs'],
        rows: [
          ['TextCNN', '0.834', '0.898', '0.658', '3'],
          ['BERT', '0.861', '0.917', '0.697', '3'],
          ['Legal-BERT', '0.883', '0.928', '0.744', '3'],
          ['Longformer', '0.831', '0.886', '0.743*', '2'],
        ],
      },
      findings: [
        { verdict: 'supported', text: 'Legal pretraining helps. Over three runs each, Legal-BERT beat BERT by 0.047 window F1 (0.744 against 0.697), its worst run beat BERT’s best, and it ranked real clauses better (window AP 0.805 against 0.750). At contract level the gap is smaller (0.883 against 0.861) and the runs overlap.' },
        { verdict: 'supported', text: 'The gain sits where the wording is legal: +0.107 window F1 on Termination for Convenience, +0.077 on Cap on Liability, and none on Insurance (−0.007), whose wording (“shall maintain insurance”) is ordinary English.' },
        { verdict: 'not supported', text: 'Reading more at once did not help. Longformer scored 0.831 contract F1, below every BERT and Legal-BERT run and level with the CNN; both its runs stopped improving by pass 7 of 10, so training was not cut short.' },
        { verdict: 'measured', text: 'The first comparison, one run per model, found no difference: one unusually low Legal-BERT run decided it, which is why every model was retrained with three seeds.' },
        { verdict: 'measured', text: 'Noisy-OR pooling (0.846 F1) and keeping only the highest window (0.840) are within noise, so noisy-OR is not claimed as a win; it is kept because it counts all the evidence. Plain averaging scores 0.511.' },
      ],
      limitations: [
        'Trained on 358 contracts; the rarest clause types are the weakest.',
        'Longformer ran twice, on a free T4 GPU one window at a time; a larger GPU, or a long-context model pretrained on legal text, would be a fairer test of long context.',
        'CUAD is US commercial contracts; other kinds of contract are untested.',
        'The CNN’s attributions show it flags Cap on Liability on the word “liability” in insurance clauses, not on capping language.',
      ],
      reproduce: [
        'pip install -e ".[analysis]"',
        'legal-risk-prepare',
        'legal-risk-train-cnn --epochs 12',
        'legal-risk-train-transformer',
        'legal-risk-evaluate --run_dir outputs/cnn --split test',
      ],
      sources: [
        { label: 'README and results', href: 'https://github.com/ManasDasri/NNDL#results' },
        { label: 'Why BERT and Legal-BERT', href: 'https://github.com/ManasDasri/NNDL/blob/main/docs/model-selection.md' },
        { label: 'Pooling rules compared', href: 'https://github.com/ManasDasri/NNDL/blob/main/docs/pooling.md' },
        { label: 'Results chapter of the handbook', href: 'https://github.com/ManasDasri/NNDL/blob/main/handbook/12-results.md' },
        { label: 'Results page and demo', href: 'https://nndl.nyxenn.xyz/' },
      ],
      reviewed: '2026-12-02',
    },
  },
  {
    name: 'NERV',
    status: 'results published',
    badge: 'research',
    active: true,
    featured: 2,
    tagline: 'Can your brain tell you it’s drifting?',
    description:
      'Re-testing a meditation EEG study, one voice probe at a time. During meditation a recorded voice interrupts every 30–90 s and asks people how focused they were; NERV asks whether gamma and theta track that focus, as an earlier study claimed, and whether the brain’s reaction to the voice gives the answer away before the person replies. The main tests were frozen in git before any real label was seen.',
    problem: 'An earlier study reported gamma and theta biomarkers of focus, but its labels were misaligned: the dataset’s events file drops every zero rating and shifts the answers after it.',
    built: 'A staged MNE pipeline that recovers the true labels from the behavioural logs, frozen pre-registered tests with 1,000 permutations, a replication in a second lab, EEGNet on a Kaggle T4, a public Kaggle dataset, and a demo that replays any session through a mind-wandering meter.',
    tags: [
      { label: 'Python', icon: SiPython },
      { label: 'MNE', icon: null },
      { label: 'scikit-learn', icon: null },
      { label: 'EEGNet', icon: null },
    ],
    link: 'https://aeivrix.github.io/NERV/',
    linkLabel: 'Demo',
    statusUrl: 'https://aeivrix.github.io/NERV/',
    repoUrl: 'https://github.com/aeivrix/NERV',
    slug: 'nerv',
    proof: 'Gamma tracks focus the other way round (Holm p = 0.008) · not confirmed in a second lab · the earlier biomarker claims don’t hold',
    screenshots: [
      { src: '/projects/nerv-demo.jpg', alt: 'The NERV demo page: “Can your brain tell you it’s drifting?”, with sections from the voice probe to the summary' },
    ],
    started: '2026-11',
    kind: 'EEG research',
    evidence: [
      'Frozen pre-registered tests in git before any real label was seen; later work marked exploratory',
      'Gamma/theta vs concentration: β = −0.077 per SD, Holm p = 0.008, and muscle controls don’t move it',
      'Replicated on a second lab’s data (ds008836): same sign, not significant (p = 0.24)',
    ],
    features: [
      'True ratings recovered from the behavioural logs, aligned to each recording (99.5% trigger agreement), because events.tsv drops every zero rating',
      'When the voice reaches the ear, measured from the N1 (0.59 s after the trigger), so every reaction feature is timed from there',
      'Band power before the probe, the reaction to it, and both, with shrinkage LDA, leave-one-subject-out and within-person AUC',
      'The earlier gamma/theta claims re-tested under a second freeze, on both the corrected and the original misaligned labels',
      'Muscle controls: a temporal 65–95 Hz meter, muscle ICA removed, and high gamma',
      'EEGNet with and without gamma on a Kaggle T4, plus a public Kaggle dataset and starter notebooks',
      'A demo that sweeps the model across a session and replays it through a mind-wandering meter',
    ],
    layers: [
      { label: 'Raw', nodes: ['OpenNeuro ds001787, 64-channel EEG', 'behavioural logs with the true ratings'] },
      { label: 'Clean', nodes: ['labels realigned to the EEG', 'filter, ICA, probe-locked epochs'] },
      { label: 'Test', nodes: ['frozen tests, 1,000 permutations', 'replication on ds008836', 'EEGNet, muscle controls'] },
    ],
    study: {
      question:
        'Do gamma and theta track how focused a meditator is, as an earlier study claimed, once the labels are right and the pipeline keeps gamma? And does the brain’s reaction to the voice probe give away the answer in the second before the person replies?',
      data: [
        'OpenNeuro ds001787 (Brandmeyer & Delorme 2018): 24 meditators, 64-channel EEG, 938 probes rated for depth, mind wandering and drowsiness',
        'Ratings taken from the behavioural logs, since events.tsv in ds001787 drops every zero rating and shifts the answers after it',
        'Replication on OpenNeuro ds008836 (Cannard, Reggente et al.): 37 Vipassana meditators, spoken prompts, depth rated 1–5',
      ],
      results: {
        caption: 'Gamma/theta ratio against concentration, within a person (β per SD). Holm-corrected across the four frozen gamma tests.',
        columns: ['Test', 'ds001787', 'ds008836', 'Verdict'],
        rows: [
          ['Ratio tracks concentration', '−0.077, Holm p = 0.008', '−0.049, p = 0.24', 'the other way round; not replicated'],
          ['Same test on the misaligned labels', '−0.019, p = 0.42', '', 'the label bug hid it'],
          ['EEGNet without / with gamma (AUC)', '0.49 / 0.47', '', 'chance'],
        ],
      },
      findings: [
        { verdict: 'supported', text: 'Gamma tracks concentration, the other way round: within a person, more gamma in the 10 s before a probe means less concentration (β = −0.077 per SD, Holm p = 0.008). Muscle controls don’t move it.' },
        { verdict: 'not replicated', text: 'In a second lab (ds008836) the slope has the same sign but isn’t significant (−0.049, p = 0.24). A lead, not a biomarker.' },
        { verdict: 'not supported', text: 'The earlier study’s other claims don’t hold: theta doesn’t rise with mind wandering, the expert difference is gone (p = 0.32), and adding gamma to a decoder adds nothing (AUC 0.599 vs 0.597).' },
        { verdict: 'not supported', text: 'The reaction to the voice gives nothing away, in two labs, with window means, Riemannian geometry and EEGNet (AUC 0.49 in both).' },
        { verdict: 'weak', text: 'The 10 s before the probe carry a weak clue (AUC 0.60, p = 0.021), which doesn’t reach significance in the second lab on its own (0.54, p = 0.26).' },
      ],
      limitations: [
        'The gamma result doesn’t replicate in the second lab, so it’s a lead, not a biomarker.',
        'Scalp gamma can’t be fully separated from muscle activity, though the controls don’t move it.',
        '“Expert” decoders here mostly read sex (sex AUC 0.92, expertise 0.69).',
        'Ratings in ds008836 cover the time since the last report (~3 min), so they match a 10 s window more loosely.',
      ],
      reproduce: [
        'make setup',
        'make data',
        'make labels preprocess models',
        'make gamma biomarker replicate',
        'make test',
      ],
      sources: [
        { label: 'README and findings', href: 'https://github.com/aeivrix/NERV#what-it-found' },
        { label: 'Report', href: 'https://github.com/aeivrix/NERV/blob/main/docs/REPORT.md' },
        { label: 'Frozen plans (PREREG, GAMMA_PLAN)', href: 'https://github.com/aeivrix/NERV/blob/main/docs/PREREG.md' },
        { label: 'Gamma results', href: 'https://github.com/aeivrix/NERV/blob/main/docs/GAMMA_RESULTS.md' },
        { label: 'Replication', href: 'https://github.com/aeivrix/NERV/blob/main/docs/REPLICATION.md' },
        { label: 'The events.tsv bug', href: 'https://github.com/aeivrix/NERV/blob/main/docs/DATA_NOTE.md' },
        { label: 'Kaggle dataset', href: 'https://www.kaggle.com/datasets/algorithmicbit/nerv-mind-before-the-bell' },
        { label: 'Demo', href: 'https://aeivrix.github.io/NERV/' },
      ],
      reviewed: '2026-12-09',
    },
  },
  {
    name: 'Forme',
    status: 'live',
    badge: 'free',
    active: true,
    featured: 4,
    tagline: 'Components for interfaces that glow.',
    description:
      'A motion component library for React: 52 free components (shaders, ASCII scenes, HUD instruments, buttons, inputs, loaders and more) that you install as source you own, with one command. Each component’s accessibility badges are tests: CI fails if a claimed behaviour has no evidence in its code.',
    problem: 'Distinctive motion pieces like shaders and ASCII scenes usually come as demos you can’t install, and it’s hard to tell whether a library’s accessibility claims hold.',
    built: 'A library of 52 React components you install as source with one shadcn command, whose accessibility badges are tests that fail when the code doesn’t back them up.',
    tags: [
      { label: 'React', icon: SiReact },
      { label: 'TypeScript', icon: SiTypescript },
      { label: 'WebGL', icon: null },
      { label: 'shadcn registry', icon: null },
    ],
    link: 'https://forme-amber.vercel.app',
    statusUrl: 'https://forme-amber.vercel.app/',
    repoUrl: 'https://github.com/ManasDasri/forme',
    slug: 'forme',
    proof: '52 free components · install as source with one command · accessibility badges are tests',
    screenshots: [
      { src: '/projects/forme-home.jpg', alt: 'Forme’s homepage: “Components for interfaces that glow.” over a starfield, with a planet’s glowing horizon below' },
      { src: '/projects/forme-components.jpg', alt: 'The components page: 52 components for React in ten categories, each card showing a live preview and its gzipped size' },
      { src: '/projects/forme-doc.jpg', alt: 'The ASCII black hole’s page: a black hole drawn in dense characters, with its checked badges (reduced motion, pauses offscreen, pause control, zero deps) and size' },
    ],
    started: '2026-11',
    kind: 'Component library',
    features: [
      'Signal, the first drop: 52 components in ten categories (buttons, shaders, ASCII, HUD, surfaces, inputs, loaders, navigation, feedback, text), all free',
      'Each installs as source with one command: npx shadcn@latest add https://forme-amber.vercel.app/r/<name>.json',
      'WebGL shaders such as Horizon, Aurora and Caustic glass, sharing one small canvas helper',
      'ASCII pieces: a banner, a tide, a reveal, a black hole and a planet',
      'Trait badges (reduced motion, keyboard, pauses offscreen, pause control, WebGL fallback, zero deps) that tests check against each component’s source',
      'Measured sizes: every file the CLI would copy is gzipped at build, and the site shows the number',
      'An install smoke test on every pull request: fresh Next.js and Vite apps install every component, build in strict TypeScript and render each one in Chromium',
    ],
    layers: [
      { label: 'Source', nodes: ['src/registry/: the components', 'src/catalog.ts: metadata and traits'] },
      { label: 'Build', nodes: ['registry JSON for the shadcn CLI', 'gzipped sizes', 'trait tests against the source'] },
      { label: 'Ship', nodes: ['Vercel: the site and the /r/ registry', 'CI: install smoke test in Next.js and Vite'] },
    ],
  },
  {
    name: 'Sprout',
    status: 'shipped',
    active: true,
    featured: 3,
    tagline: 'Map your codebase, for you and your AI agent.',
    problem: 'Opening an unfamiliar codebase means guessing which files matter, and AI agents burn their context window reading the wrong ones.',
    built: 'A single Go binary that draws gitignore-aware trees with git history, suggests a reading order, and hands agents a token-budgeted project map over MCP.',
    description:
      'A fast, single-binary directory explorer in Go, built around how developers actually read projects. Trees that respect .gitignore, pull requests rendered as trees, commit hotspots, a suggested reading order, token-budgeted project maps for LLMs, and an MCP server so coding agents can use it directly.',
    tags: [
      { label: 'Go', icon: SiGo },
      { label: 'CLI', icon: null },
      { label: 'MCP', icon: null },
      { label: 'LLM tooling', icon: null },
    ],
    link: 'https://sprout-devlabs.github.io/sprout-web/',
    statusUrl: 'https://sprout-devlabs.github.io/sprout-web/',
    repo: 'Sprout-DevLabs/sprout',
    version: 'v0.2.0', // fallback; the card fetches the latest release
    slug: 'sprout',
    proof: 'A single Go binary with an MCP server · Homebrew, Scoop and Linux packages',
    screenshots: [
      { src: '/projects/sprout-site.jpg', alt: 'Sprout’s site: “Stop your coding agent grepping around. One call gives it the map.” with the Homebrew install command' },
    ],
    started: '2026-09',
    kind: 'Developer tool',
    evidence: [
      'A single Go binary: gitignore-aware trees, git hotspots, PRs as trees, a suggested reading order',
      'Token-budgeted project maps for LLMs, and an MCP server coding agents call directly',
      'Released through a Homebrew tap, a Scoop bucket and Linux packages',
    ],
    features: [
      'Trees that respect .gitignore (it asks git itself, so nested ignores and negations work) and say how much they hid',
      'Git changes, 90-day commit hotspots and true folder sizes shown in the tree',
      'Pull requests rendered as trees: sprout --diff main...HEAD',
      'A suggested reading order for an unfamiliar project: sprout --entry',
      '--ai: a structure-first project map for LLMs, sized to a token budget, with the most-used files and their signatures',
      'Runs as an MCP server so coding agents can call it directly',
      'Works on repos you have not cloned: sprout github.com/owner/repo',
    ],
    layers: [
      { label: 'Input', nodes: ['your project, or a GitHub URL', 'git: ignores, changes, 90-day history'] },
      { label: 'Analysis', nodes: ['gitignore-aware walk', 'hotspots and sizes', 'usage graph: key files and signatures'] },
      { label: 'Output', nodes: ['terminal tree', '--ai project map', 'MCP server for agents'] },
    ],
  },
  {
    name: 'Gradient Works',
    status: 'taking projects',
    badge: 'services',
    active: true,
    tagline: 'Applied AI research and model engineering.',
    problem: 'Startups, labs and small teams need custom models but rarely have the research depth to build them and evaluate them honestly.',
    built: 'A studio with a fixed-scope, four-week process: a scoping call, a baseline to beat, tracked experiments, held-out testing and a full handover of code and weights.',
    description:
      'An applied AI studio I founded. It designs, trains and tests custom machine learning models for startups, research labs and small teams: every engagement has a defined metric, a baseline to beat, held-out testing and a written result, and the client keeps all the code and weights.',
    tags: [
      { label: 'PyTorch', icon: SiPytorch },
      { label: 'Hugging Face', icon: SiHuggingface },
      { label: 'FastAPI', icon: SiFastapi },
    ],
    link: 'https://gradientworksai.in/',
    statusUrl: 'https://gradientworksai.in/',
    repoUrl: 'https://github.com/gradient-works-ai',
    slug: 'gradient-works',
    screenshots: [
      { src: '/projects/gradient-works-home.jpg', alt: "Gradient Works' homepage: an applied AI studio for teams that want research depth and honest evaluation, with a live confusion matrix and ROC curve" },
      { src: '/projects/gradient-works-services.jpg', alt: 'The four services: custom model builds, testing and evaluation, research and prototyping, AI-native features' },
    ],
    started: '2026-10',
    kind: 'Applied AI studio',
    features: [
      'Custom model builds: tabular prediction, computer vision, time series and biosignals, small LLM fine-tuning',
      'Testing and evaluation: benchmark design, bias and robustness checks, LLM evals and red-teaming, audit reports',
      'Research and prototyping: literature reviews, paper reproduction, baselines and feasibility studies',
      'AI-native features: RAG over your documents, agents and automation, model APIs, data pipelines',
      'A four-week sprint from a free scoping call to handover, with tracked experiments shared every week',
      'Fixed scope and price; the client owns the code, weights, notebooks and report, with nothing hosted on our side',
      'A lab that ships open models between client projects, starting with NeuroDial for EEG classification',
    ],
    layers: [
      { label: 'Scope', nodes: ['free 30-minute call', 'problem statement and success metric', 'data audit'] },
      { label: 'Build', nodes: ['baseline model and reference score', 'tracked experiments, weekly updates'] },
      { label: 'Ship', nodes: ['held-out testing and failure analysis', 'code, weights and evaluation report', 'handover call'] },
    ],
  },
  {
    name: 'Flow',
    status: 'live in dev',
    active: true,
    description:
      'A virtual study room web app for focused, shared work sessions — task tracking, live presence, and cross-network video calling built on Express.js, vanilla JS, Supabase, and WebRTC (with Cloudflare Realtime TURN for reliable connections across networks).',
    tags: [
      {label: 'Express.js', icon: SiExpress},
      {label: 'Supabase', icon: SiSupabase},
      {label: 'WebRTC', icon: null},
      {label: 'Cloudflare', icon: SiCloudflare}
    ],
    link: 'https://flow-study.me',
    statusUrl: 'https://flow-study.me/',
    repoUrl: 'https://github.com/ManasDasri/Flow-study',
    slug: 'flow',
    screenshots: [
      { src: '/projects/flow-room.jpg', alt: 'A Flow study room: one sun for everyone, the focus timer, video tiles and shared tasks' },
      { src: '/projects/flow-home.jpg', alt: "Flow's homepage: “Study until the sun sets.”, with a 25-minute focus block you can preview" },
      { src: '/projects/flow-login.jpg', alt: "Flow's login: GitHub, Google or email, beside “A room, a goal, and a little momentum.”" },
    ],
    started: '2026-06',
    kind: 'Real-time web app',
    tagline: 'Study better, together.',
    problem: 'Studying remotely with friends means juggling a video call, a timer, a to-do list and music across separate apps.',
    built: 'One room, joined with a 6-character code, with peer-to-peer video, a synced pomodoro timer, shared tasks, synced music and an AI in the chat.',
    features: [
      'Rooms you join with a 6-character code; state syncs through Supabase Realtime instead of a WebSocket server',
      'Peer-to-peer WebRTC video, relayed through Cloudflare Realtime TURN when networks block direct connections',
      'A synchronised pomodoro timer: if one person pauses, everyone pauses',
      'Shared tasks with a live progress bar, stored in Postgres',
      'Type /ai in the room chat and a Groq-hosted Llama 3 model answers for the whole room',
      'Lo-fi music through YouTube: paste a link and it plays in sync for the whole room',
    ],
    layers: [
      { label: 'Browser', nodes: ['vanilla JS app (ES modules)', 'WebRTC video, peer to peer'] },
      { label: 'Realtime', nodes: ['Supabase Realtime: room state, chat, signalling', 'Cloudflare Realtime TURN relay'] },
      { label: 'Server and data', nodes: ['Express: static files and the /ai endpoint', 'Groq: Llama 3', 'Supabase Postgres: rooms, tasks, sessions (row-level security)'] },
    ],
  },

  {
    name: 'Atmos',
    status: 'live in dev',
    active: true,
    description: 'Atmos is a Python + FastAPI project that simulates and optimizes air quality sensor placement across the city. The system combines real-time WAQI data, traffic-weighted zone analysis, and optimization algorithms to propose an efficient sensor network that is cheaper and more effective than the existing CAAQMS stations.',
    tags: [
      {label: 'Python', icon: SiPython},
      {label: 'FastAPI',  icon: SiFastapi},
      {label: 'JavaScript', icon: SiJavascript},
    ],
    link: 'https://github.com/ManasDasri/Atmos',
    slug: 'atmos',
    started: '2025-12',
    kind: 'Optimisation model',
    tagline: 'A cheaper, denser air quality network for Bengaluru.',
    problem: 'Bengaluru\'s 14 CAAQMS stations are expensive and sparse, leaving much of the city without a nearby air quality reading.',
    built: 'A FastAPI model that combines live WAQI data, traffic-weighted zones and an optimiser to place a cheaper, denser sensor network, compared side by side with the existing stations.',
    features: [
      'Live PM2.5 and AQI readings for Bengaluru from the WAQI API, with realistic fallback data if the API is down',
      'Traffic-weighted zones, so sensors go where people and pollution actually are',
      'A hybrid optimiser using the Bounding Phase method and Golden Ratio search',
      'An interactive map of sensor coverage and PM2.5 per zone',
      'A side-by-side comparison against the 14 existing CAAQMS stations',
      'AQI lookup per neighbourhood, zone statistics, and a guide to PM2.5 safety',
    ],
    layers: [
      { label: 'Data', nodes: ['WAQI live PM2.5 / AQI', 'fallback data generator'] },
      { label: 'Model', nodes: ['traffic-weighted zones', 'Bounding Phase + Golden Ratio search', 'proportional sensor allocation'] },
      { label: 'App', nodes: ['FastAPI JSON API: /api/model, /api/optimize, /api/stats', 'Jinja2 pages: map, compare, zone lookup'] },
    ],
  },

  {
    name: 'Velora',
    status: 'live',
    active: true,
    description:
      'A stochastic market forecasting platform. It models a stock’s terminal price distribution with Monte Carlo simulation (up to 1,000 paths), Geometric Brownian Motion and a 3-state Markov chain, then adjusts its risk assumptions using LLaMA 3.3 sentiment on live headlines.',
    tags: [
      { label: 'React', icon: SiReact },
      { label: 'Vite', icon: SiVite },
      { label: 'Monte Carlo', icon: null },
    ],
    link: 'https://velora-one-lake.vercel.app',
    statusUrl: 'https://velora-one-lake.vercel.app/',
    repoUrl: 'https://github.com/ManasDasri/Velora',
    slug: 'velora',
    screenshots: [
      { src: '/projects/velora-forecast.jpg', alt: "Velora's forecast for AAPL: the share of 2,000 simulated paths ending above today's price, with the median, the 80% range and the tail risk" },
      { src: '/projects/velora-chart.jpg', alt: "Velora's fan chart: 120 days of history, then the simulated paths fanning out over 30 days, with horizon and scenario controls" },
    ],
    started: '2026-08',
    kind: 'Quant platform',
    tagline: 'Probability cones for stock prices.',
    problem: 'Most stock tools show a single price target, which hides how wide the range of outcomes really is.',
    built: 'A forecasting platform that simulates price paths with regime switching and headline sentiment, then reports the spread as fan charts, upside probability, VaR and CVaR.',
    features: [
      'Live OHLCV prices from Twelve Data, plus quotes and headlines from Finnhub',
      'Monte Carlo engine with regime-switching volatility and jump-shock stress events',
      'Groq LLaMA 3.3-70B reads recent headlines and shifts the drift and volatility assumptions',
      'Fan chart and histogram drawn on a plain HTML canvas, no charting library',
      'Risk numbers: expected terminal price, upside probability, VaR and CVaR at 95%',
      'Scenario presets (Base, Risk-On, Risk-Off, Black Swan) and a regime heatmap with the Markov transition matrix',
      'Runs in demo mode on synthetic data when API keys are missing',
    ],
    layers: [
      { label: 'Data', nodes: ['Twelve Data: OHLCV', 'Finnhub: quotes and headlines'] },
      { label: 'Model', nodes: ['GBM Monte Carlo, up to 1,000 paths', '3-state Markov regimes + jump shocks', 'LLaMA 3.3 sentiment → drift and volatility'] },
      { label: 'Output', nodes: ['canvas fan chart and histogram', 'VaR / CVaR (95%), upside probability', 'scenario presets'] },
    ],
  },

  {
    name: 'Kairon',
    status: 'in research',
    badge: 'for publication',
    active: true,
    description:
      'Regime-conditioned analogue forecasting of market risk, with self-exciting tail-risk gating. A Rust + Python rebuild of a kNN, Poisson-gated trading model, re-tested under a pre-registered out-of-sample protocol across 15 new assets and redirected from forecasting direction to forecasting risk, which is where the data shows predictability.',
    problem: 'My earlier TradingView strategy (1DStoch) matched today’s chart to similar days in the past and traded on what came next. This rebuild puts that idea through a strict, pre-registered out-of-sample test.',
    tags: [
      { label: 'Python', icon: SiPython },
      { label: 'Rust', icon: SiRust },
      { label: 'Quant research', icon: null },
    ],
    link: 'https://kairon.nyxenn.xyz/demo.html',
    repoUrl: 'https://github.com/ManasDasri/analogue-risk',
    slug: 'kairon',
    proof: 'Pre-registered on 15 new assets: all 8 hypotheses came out as in development · direction isn’t predictable (p = 0.60) · volatility targeting cut drawdowns on 15/15',
    screenshots: [
      { src: '/projects/kairon-demo.jpg', alt: 'The Kairon demo: realised S&P 500 volatility since 1927 in grey, the out-of-sample Analogue+HAR forecast in blue' },
    ],
    started: '2026-09',
    kind: 'Research',
    tagline: 'Forecasting market risk from historical analogues.',
    evidence: [
      'Eight hypotheses, the models, 15 new assets and the analysis code tagged prereg-v1 before any of those assets’ data was downloaded; no deviations',
      'Direction: mean IC +0.003 (p = 0.60) on the new assets, best deflated Sharpe 0.46',
      'Volatility targeting lowered drawdowns on 15 of 15 new assets (median −5.6 pp)',
    ],
    features: [
      'A Rust analogue engine (PyO3): for each bar, the k nearest past windows per volatility regime, with an exclusion zone so their outcome windows never overlap',
      'Direction and volatility models on the same engine, with the trade label produced by the same simulator as the backtest',
      'Benchmarks: EWMA, GARCH(1,1), HAR, gradient-boosted trees, static Poisson, Hawkes, and for VaR/ES historical simulation, GARCH-N/t and FHS',
      'Walk-forward: first 30% of each series for calibration, then 5 folds; every fitted quantity sees only the past',
      'Diebold–Mariano, Hansen’s Model Confidence Set, deflated Sharpe and bootstrap Sharpe tests',
      'A line-by-line Rust port of the original Pine strategy, checked against TradingView’s own trade list',
      'Pinned data snapshots (SHA-256 per series), so every published number reproduces',
      'An in-browser demo that runs the engine on the S&P 500 since 1927',
    ],
    layers: [
      { label: 'Data', nodes: ['Binance hourly crypto', 'Yahoo daily indices, ETFs, FX', 'pinned, hashed snapshots'] },
      { label: 'Engine', nodes: ['Rust kNN / kernel analogues', 'Markov volatility regimes', 'Hawkes tail-risk gate'] },
      { label: 'Test', nodes: ['walk-forward folds', 'DM tests and Model Confidence Sets', 'pre-registered H1–H8, Holm-corrected'] },
    ],
    study: {
      question:
        'Do historical analogues (past windows that look like today) predict where a market goes next? And if not its direction, do they predict its risk: volatility, crashes and value at risk?',
      data: [
        'Development set, 9 series: BTC, ETH, PAXG (Binance hourly); S&P 500 from 1927, QQQ, GLD, TLT, EUR/USD, NIFTY 50 (Yahoo daily)',
        'Confirmatory set, 15 series never used in development: SOL, BNB, XRP, ADA, LTC hourly; DAX, Nikkei 225, FTSE 100, Hang Seng, IWM, EEM, SLV, USO, GBP/USD, USD/JPY daily',
        'The confirmatory plan, assets and code were frozen and tagged before any of that data was downloaded (archived on Zenodo)',
      ],
      results: {
        caption: 'Pre-registered hypotheses on the 15 confirmatory assets. QLIKE ratios below 1 favour the first model.',
        columns: ['Question', 'Development (9)', 'Confirmatory (15)', 'Verdict'],
        rows: [
          ['Analogues predict direction (H1)', 'IC −0.004', 'IC +0.003, p = 0.60', 'no'],
          ['Analogue+HAR vs HAR, volatility (H2)', 'QLIKE 1.012', 'QLIKE 1.001', 'no significant difference'],
          ['Gaussian kernel vs kNN (H4)', '0.967', '0.953, Holm p < 10⁻⁶', 'kernel better'],
          ['Hawkes vs static Poisson crash gate (H6)', 'log-loss 0.93', 'log-loss 0.85', 'Hawkes better'],
          ['Volatility targeting vs buy & hold (H8)', 'drawdown lower 9/9', 'lower 15/15, −5.6 pp', 'lower drawdown'],
        ],
      },
      findings: [
        { verdict: 'not supported', text: 'Analogue matching doesn’t predict direction: mean IC +0.003 (p = 0.60) on the new assets, and no strategy in the grid reaches a convincing deflated Sharpe (best 0.46).' },
        { verdict: 'supported', text: 'For volatility, Analogue+HAR is as good as HAR, the standard benchmark (QLIKE ratio 1.001), and stays in the 90% Model Confidence Set for 23 of 25 series. On its own the analogue is worse (1.087, Holm p < 0.001).' },
        { verdict: 'supported', text: 'A Gaussian kernel beats plain kNN for picking analogues (0.953, Holm p < 10⁻⁶), so it’s the recommended setting for new work.' },
        { verdict: 'supported', text: 'For crash risk, a self-exciting Hawkes gate beats the original static Poisson one (log-loss ratio 0.85); the Poisson gate is worse than a constant on 20 of 25 series, and a logistic on EWMA volatility beats both.' },
        { verdict: 'supported', text: 'Volatility targeting lowers drawdowns on all 15 new assets (median −5.6 pp), at a slightly lower Sharpe (median −0.015).' },
        { verdict: 'weak', text: 'For one-day VaR/ES, analogue-conditioned FHS is as well calibrated as FHS but no better; GARCH-t and FHS are the most accurate.' },
      ],
      limitations: [
        'Direction results cover price-only analogue features at 20-bar horizons; other information might still predict direction.',
        'H1, H2 and H7 are non-rejections, not tests of equivalence.',
        'Some development-set out-of-sample numbers were seen during development, so only the confirmatory results are confirmatory.',
        'Daily S&P 500 data before 1962 has closes only; the overlay ignores financing and cash yield.',
      ],
      reproduce: [
        '.venv/bin/maturin develop --release',
        '.venv/bin/python -m pytest tests',
        '.venv/bin/python -m analogue_risk.experiments',
        '.venv/bin/python -m analogue_risk.experiments --universe confirmatory --only e1 e2 e3 e4 e5 e8',
        '.venv/bin/python -m analogue_risk.hypotheses results/confirmatory',
      ],
      sources: [
        { label: 'README and results summary', href: 'https://github.com/ManasDasri/analogue-risk#results-summary' },
        { label: 'Pre-registration (prereg-v1)', href: 'https://github.com/ManasDasri/analogue-risk/blob/main/PREREGISTRATION.md' },
        { label: 'Confirmatory hypotheses', href: 'https://github.com/ManasDasri/analogue-risk/blob/main/results/confirmatory/hypotheses.md' },
        { label: 'Deviations (none)', href: 'https://github.com/ManasDasri/analogue-risk/blob/main/results/confirmatory/DEVIATIONS.md' },
        { label: 'Software on Zenodo', href: 'https://doi.org/10.5281/zenodo.24795155' },
        { label: 'Demo', href: 'https://kairon.nyxenn.xyz/demo.html' },
      ],
      reviewed: '2026-12-09',
    },
  },
  {
    name: 'unclaimed',
    status: 'live',
    active: true,
    description:
      'An index of open GitHub issues that nobody has claimed: no assignee, no linked pull request, nobody calling dibs in the recent comments, in active repos with 300+ stars. A crawler rebuilds it from the GitHub API every six hours; the site has no build step and no dependencies.',
    tags: [
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'GitHub API', icon: null },
    ],
    link: 'https://unclaimed.nyxenn.xyz/',
    repoUrl: 'https://github.com/ManasDasri/unclaimed',
    screenshots: [
      { src: '/projects/unclaimed.jpg', alt: 'The unclaimed explore page: a search bar, a grid of languages with issue counts, and the feed of unclaimed issues' },
    ],
    started: '2026-11',
    kind: 'Developer tool',
    tagline: 'Open source issues nobody has claimed yet.',
  },
  {
    name: 'LinkLab',
    status: 'shipping in phases',
    active: true,
    description:
      'A fast URL shortener, written entirely in Rust and built from scratch without AI. It ships in phases: read-only redirects, short-code lookups and a health endpoint work now (Axum on Tokio, links in a shared map behind an Arc); link creation, URL validation, persistent storage and benchmarks are next.',
    tags: [
      { label: 'Rust', icon: SiRust },
      { label: 'Axum', icon: null },
      { label: 'Tokio', icon: null },
    ],
    link: 'https://github.com/ManasDasri/linklab',
    repo: 'ManasDasri/linklab',
    slug: 'linklab',
    started: '2026-11',
    kind: 'Backend',
    tagline: 'Short links and fast redirects, all Rust, written by hand.',
    problem: 'A long URL is clumsy to share, and I wanted to know how a fast web service works underneath by writing one in Rust myself, line by line, without AI.',
    built: 'An Axum service on Tokio that looks a short code up in a shared map and answers with a real 307 redirect, or a 404. It ships one phase at a time.',
    proof: 'All Rust · Axum on Tokio · written by hand, no AI',
    evidence: [
      'Phase 1 shipped: read-only redirects, short-code lookups and a health endpoint',
      'Built-in links to try: /abc123, /rust and /github',
      'MIT licensed; runs locally with cargo run --locked',
    ],
    features: [
      'Listens for HTTP requests on port 3000, with more than one route',
      'Pulls the short code out of the path with Axum’s Path extractor',
      'Keeps links in a HashMap shared across requests through State and an Arc',
      'Answers with a real HTTP redirect, or a 404 when the code is unknown',
      'A /health endpoint to check the server is up',
      'Next, phase by phase: creating links with URL validation, storage that survives restarts, then benchmarks and tuning',
    ],
    layers: [
      { label: 'Request', nodes: ['GET /:code', 'GET /health'] },
      { label: 'Service', nodes: ['Axum router on Tokio', 'Path: the short code', 'State: links in a HashMap behind an Arc'] },
      { label: 'Response', nodes: ['307 redirect to the destination', '404 for an unknown code'] },
    ],
  },
];

// Featured projects first, in their `featured` order, then the rest newest first.
export const byRank = (a, b) => (a.featured ?? 99) - (b.featured ?? 99) || (b.started ?? '').localeCompare(a.started ?? '');

// Only what the projects show; each skill links to where it's used.
export const skills = [
  {
    group: 'languages',
    items: [
      { label: 'Python', icon: SiPython, href: '/projects/clause-risk-review/' },
      { label: 'Go', icon: SiGo, href: '/projects/sprout/' },
      { label: 'TypeScript', icon: SiTypescript, href: '/projects/forme/' },
      { label: 'JavaScript', icon: SiJavascript, href: '/projects/flow/' },
      { label: 'VB.NET', icon: SiDotnet, href: 'https://github.com/exercism/vbnet/pulls?q=is%3Apr+is%3Amerged+author%3AManasDasri' },
      { label: 'Java', icon: FaJava },
      { label: 'C', icon: SiC },
    ],
  },
  {
    group: 'ai / ml',
    items: [
      { label: 'PyTorch', icon: SiPytorch, href: '/projects/clause-risk-review/' },
      { label: 'Transformers', icon: SiHuggingface, href: '/projects/clause-risk-review/' },
      { label: 'scikit-learn', icon: SiScikitlearn, href: '/projects/nerv/' },
      { label: 'MNE (EEG)', icon: null, href: '/projects/nerv/' },
      { label: 'statsmodels', icon: null, href: '/projects/nerv/' },
      { label: 'NumPy', icon: SiNumpy, href: '/projects/nerv/' },
      { label: 'Pandas', icon: SiPandas, href: '/projects/nerv/' },
      { label: 'Optimisation', icon: null, href: '/projects/atmos/' },
    ],
  },
  {
    group: 'web & data',
    items: [
      { label: 'React', icon: SiReact, href: '/projects/forme/' },
      { label: 'Express.js', icon: SiExpress, href: '/projects/flow/' },
      { label: 'FastAPI', icon: SiFastapi, href: '/projects/atmos/' },
      { label: 'Supabase', icon: SiSupabase, href: '/projects/flow/' },
      { label: 'PostgreSQL', icon: SiPostgresql, href: '/projects/flow/' },
      { label: 'WebRTC', icon: null, href: '/projects/flow/' },
    ],
  },
  {
    group: 'tools',
    items: [
      { label: 'Git', icon: SiGit },
      { label: 'Linux', icon: SiLinux },
      { label: 'Docker', icon: SiDocker },
      { label: 'MCP', icon: null, href: '/projects/sprout/' },
    ],
  },
];


export const commands = [
  ...[['about', 'About'], ['work', 'Work'], ['open-source', 'Notable contributions'], ['socials', 'Socials'], ['certificates', 'Certificates'], ['stack', 'Stack'], ['activity', 'Activity']]
    .map(([section, label]) => ({ group: 'Jump to', label, section, icon: 'hash' })),
  { group: 'Pages', label: 'Projects', hint: 'everything I’ve built', href: '/projects/', icon: 'folder' },
  { group: 'Pages', label: 'Writing', hint: 'every post', href: '/writing/', icon: 'pen' },
  { group: 'Pages', label: 'Reading', hint: 'books and papers', href: '/reading/', icon: 'book' },
  { group: 'Pages', label: 'Resources', hint: 'links worth keeping', href: '/resources/', icon: 'bookmark' },
  { group: 'Pages', label: 'Recruiter view', hint: 'the one-page summary', href: '/recruiter/', icon: 'briefcase' },
  { group: 'Pages', label: 'Résumé', hint: 'PDF', doc: 'resume', icon: 'receipt' },
  ...projects.filter((p) => p.slug).map((p) => ({ group: 'Projects', label: p.name, href: `/projects/${p.slug}/`, project: p.slug })),
  { group: 'Sprout terminal', label: 'sprout tour', hint: 'run it in the terminal', terminal: 'sprout tour', icon: 'prompt' },
  { group: 'Sprout terminal', label: 'help', hint: 'every command', terminal: 'help', icon: 'prompt' },
  { group: 'Sprout terminal', label: 'Install Sprout', hint: 'brew, scoop, apt', href: 'https://sprout-devlabs.github.io/sprout-web/', icon: 'download' },
  ...Object.entries(THEMES).map(([key, t]) => ({ group: 'Settings', label: `${t.name} theme`, theme: key, icon: key === 'dark' ? 'moon' : 'bulb' })),
  { group: 'Settings', label: 'Pause or play the animations', motion: true, icon: 'toggle' },
  { group: 'Elsewhere', label: 'Send an email', hint: 'dasarimanas049@gmail.com', href: 'mailto:dasarimanas049@gmail.com', icon: 'mail' },
  { group: 'Elsewhere', label: 'Book a call', hint: '15 min, cal.com', href: bookCall, icon: 'calendar' },
  { group: 'Elsewhere', label: 'GitHub', hint: '@ManasDasri', href: 'https://github.com/ManasDasri', icon: 'github' },
];

// Dated milestones, newest first. Dates for projects are when the repo was created.
export const log = [
  { date: '2026-10', title: 'IndiaFOSS 2026, Bengaluru', note: 'attended' },
  { date: '2026-09', title: 'Shipped Sprout v0.1.0 and v0.2.0', note: 'Homebrew tap, Scoop bucket and Linux packages', href: 'https://github.com/Sprout-DevLabs/sprout/releases' },
  { date: '2026-09', title: 'Smart India Hackathon: FieldLensAI', note: 'problem statement SIH26122', href: 'https://github.com/ManasDasri/FieldLensAI' },
  { date: '2026-08', title: 'Kaggle: kaggriculture', note: 'learning ML fundamentals from scratch through a real competition', href: '/writing/starting-ai-ml-from-zero-again/' },
  { date: '2026-08', title: 'Started contributing to Exercism’s VB.NET track', href: 'https://github.com/exercism/vbnet' },
  { date: '2026-08', title: 'Built Velora', note: 'Monte Carlo market forecasting', href: '/projects/velora/' },
  { date: '2026-06', title: 'Started Flow', note: 'virtual study rooms', href: '/projects/flow/' },
  { date: '2026-03', title: 'Guidewire DEVTrails 2026: GigShield', note: 'phase 1 submission, parametric income protection for delivery riders', href: 'https://github.com/ManasDasri/GigShield' },
  { date: '2025-12', title: 'Started Atmos', note: 'air quality sensor placement', href: '/projects/atmos/' },
  { date: '2025-11', title: 'Attended Bangalore Tech Summit 2025' },
];


// Notable merged contributions to other people's projects (the home page and the recruiter view).
// Stars are the repo's count on 2026-12-02, rounded down; each entry links to the merged PR.
export const oss = [
  { repo: 'zed-industries/zed', name: 'Zed', pr: '2 PRs', prs: 2, stars: '96k', area: 'code editor · Rust', href: 'https://github.com/zed-industries/zed/pulls?q=is%3Apr+is%3Amerged+author%3AManasDasri', about: 'Language servers reopen their buffers when a worktree\u2019s root folder moves, and a subagent card no longer stays failed after a successful retry', merged: '2026-12' },
  { repo: 'heygen-com/hyperframes', name: 'HyperFrames', pr: '#9285', stars: '96k', area: 'AI video editor · TypeScript', href: 'https://github.com/heygen-com/hyperframes/pull/9285', about: 'The layout check skips occlusion hit tests where nothing could cover the text, so it no longer slows down with the square of on-screen text', merged: '2026-12' },
  { repo: 'gleam-lang/gleam', name: 'Gleam', pr: '2 PRs', prs: 2, stars: '22k', area: 'compiler & build tool · Rust', href: 'https://github.com/gleam-lang/gleam/pulls?q=is%3Apr+is%3Amerged+author%3AManasDasri', about: 'Updating dependencies links to the Hex diff for each changed package, and unsupported attributes on imports are now a clear syntax error', merged: '2026-12' },
  { repo: 'longbridge/gpui-kit', name: 'GPUI Kit', pr: '#4018', stars: '21k', area: 'UI toolkit · Rust', href: 'https://github.com/longbridge/gpui-kit/pull/4018', about: 'The titlebar follows the Linux desktop\u2019s window button layout', merged: '2026-11' },
  { repo: 'bazel-contrib/rules_go', name: 'rules_go', pr: '#4791', stars: '1.4k', area: 'build infra · Go, Bazel', href: 'https://github.com/bazel-contrib/rules_go/pull/4791', about: 'nogo, the Go analysis runner in Bazel builds, supports golang.org/x/tools v0.53.0', merged: '2026-11' },
  { repo: 'longbridge/gpui-fast', name: 'GPUI Fast', pr: '#161', stars: '700', area: 'rendering · Rust, Metal', href: 'https://github.com/longbridge/gpui-fast/pull/161', about: 'On macOS, Metal display links are reused across window occlusion instead of being rebuilt', merged: '2026-11' },
  { repo: 'binaricat/Netcatty', name: 'Netcatty', pr: '#4202', stars: '7.7k', area: 'SSH client', href: 'https://github.com/binaricat/Netcatty/pull/4202', about: 'A tab can move to its own window without reconnecting', merged: '2026-11' },
  { repo: 'exercism/vbnet', name: 'Exercism', pr: '12 PRs', prs: 12, area: 'learning platform · VB.NET', href: 'https://github.com/exercism/vbnet/pulls?q=is%3Apr+is%3Amerged+author%3AManasDasri', about: 'Synced 12 exercises and their tests with the canonical problem specifications', merged: '2026-08' },
];

// Certificates, newest first, each linking to the issuer's page where it can be checked.
export const certificates = [
  { title: 'Neural Networks and Deep Learning', issuer: 'Coursera', domain: 'coursera.org', issued: 'Nov 2026', id: 'LBS07OCWQR0E', href: 'https://www.coursera.org/account/accomplishments/verify/LBS07OCWQR0E' },
  { title: 'AI Engineer for Developers Associate', issuer: 'DataCamp', domain: 'datacamp.com', issued: 'Feb 2026', expires: 'Feb 2028', id: 'AIEDA0011579443258', href: 'https://www.datacamp.com/certificate/AIEDA0011579443258' },
  { title: 'Generative AI in Action', issuer: 'IBM', domain: 'credly.com', issued: 'Feb 2026', expires: 'Feb 2029', href: 'https://www.credly.com/badges/749b906c-c287-4379-a312-d21c5b4b49f3' },
];
