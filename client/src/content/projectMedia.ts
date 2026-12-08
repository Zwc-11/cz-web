export type ProjectImage = {
  src: string
  thumb?: string
  alt: string
  caption: string
  source: string
  sourceLabel: string
  fit?: 'cover' | 'contain'
}

const devpost = (slug: string) => `https://devpost.com/software/${slug}`
const github = (repo: string) => `https://github.com/Zwc-11/${repo}`
const screenshot = (src: string, alt: string, source: string, caption = 'Screenshot from the project archive.'): ProjectImage => ({ src: `projects/${src}`, alt, caption, source, sourceLabel: 'Project source', fit: 'contain' })

// Real project media only. Source and acquisition notes: docs/project-image-sources.md.
export const projectMedia: Record<string, ProjectImage[]> = {
  kairos: [
    {src:'projects/media/kairos-research.jpg',alt:'Kairos canvas after reading keenable.ai: company card, Keenable findings, three monitors and the live log of Keenable calls',caption:'Keenable reads the site and its market: findings, monitors and every call in the live log. Sample replay.',source:'https://github.com/subodh-thallada/arctic-express-hackathon',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/kairos-hot.jpg',alt:'Kairos trending panel with the Google Custom Search API trend at 87, over the 80 line, wired to Generation',caption:'A monitor fires, the trend passes 80 and Kairos starts a video.',source:'https://github.com/subodh-thallada/arctic-express-hackathon',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/kairos-ready.jpg',alt:'Kairos asking “Post this video?” with Reject and Approve beside the finished vertical video',caption:'The video waits for one yes. Rejecting costs nothing.',source:'https://github.com/subodh-thallada/arctic-express-hackathon',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/kairos-posted.jpg',alt:'Kairos after Approve: the video posted to LinkedIn, Instagram set for next week and the plan down to 2 credits',caption:'After Approve, in the replay: posted to LinkedIn, Instagram held until next week, one credit spent.',source:'https://github.com/subodh-thallada/arctic-express-hackathon',sourceLabel:'Repository',fit:'contain'},
  ],
  'all-clear': [
    {src:'projects/media/all-clear-refused.jpg',alt:'All Clear workflow screen: Atlas refuses Harbour Market’s count of 60 tins against 40 shipped, with the write error beside the call transcript',caption:'Atlas refuses a count of 60 against 40 shipped; the agent reads both numbers back. Scripted demo run.',source:'https://github.com/subodh-thallada/all-clear',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/all-clear-kill.jpg',alt:'All Clear screen with a worker killed mid-call and its lease running out',caption:'A worker is killed mid-call. Nobody renews its lease.',source:'https://github.com/subodh-thallada/all-clear',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/all-clear-takeover.jpg',alt:'All Clear screen: another worker takes over the Corner Mart call with 0 steps replayed',caption:'Another worker adopts the call: 0 steps replayed, and the phone does not ring twice.',source:'https://github.com/subodh-thallada/all-clear',sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/all-clear-close.jpg',alt:'All Clear screen: Atlas refuses to close the recall while tins are still open',caption:'Close recall: Atlas refuses while tins are still open.',source:'https://github.com/subodh-thallada/all-clear',sourceLabel:'Repository',fit:'contain'},
  ],
  daycube: [
    {src:'projects/media/daycube-app-climb.jpg',alt:'DayCube day view: timeline, a cited day summary and a character climbing to floor 2 of Engineering Hall',caption:'A day in the app: timeline, cited summary and the walk up to floor 2. Fictional sample day.',source:github('DayCube'),sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/daycube-app-stack.jpg',alt:'Every place of a DayCube day stacked as layers',caption:'The whole day stacked, one layer per place.',source:github('DayCube'),sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/daycube-app-ask.jpg',alt:'A DayCube question answered from the local vault with numbered sources',caption:'An answer from the local vault, with numbered sources.',source:github('DayCube'),sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/daycube-app-scene.jpg',alt:'DayCube showing the answer’s moment at the café, with the quote over the speaker',caption:'Show in scene: the moment at the café, quote over the speaker.',source:github('DayCube'),sourceLabel:'Repository',fit:'contain'},
  ],
  takeone: [
    {src:'takeone/rig-front.jpg',alt:'TakeOne mobile camera and lighting rig',caption:'The camera and lighting rig built at Hack the North 2026.',source:devpost('takeone-erqv3l'),sourceLabel:'Devpost'},
    {src:'takeone/sim.jpg',alt:'TakeOne 3D rehearsal simulator',caption:'The TakeOne rehearsal simulator.',source:devpost('takeone-erqv3l'),sourceLabel:'Devpost',fit:'contain'},
    {src:'takeone/rig-ring.jpg',alt:'TakeOne ring light and camera assembly',caption:'A closer look at the lighting assembly.',source:devpost('takeone-erqv3l'),sourceLabel:'Devpost'},
    {src:'takeone/rig-top.jpg',alt:'TakeOne rig viewed from above',caption:'The rig and onboard components, viewed from above.',source:devpost('takeone-erqv3l'),sourceLabel:'Devpost'},
  ],
  sproutpass: [
    {src:'projects/media/sproutpass-encounter.jpg',alt:'Two families’ pixel companions meeting on a map and finding a compatible clothing match',caption:'Nearby encounter: two families’ companions find a compatible match. Offline demo with a simulated location.',source:devpost('sproutpass'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/sproutpass-pets.jpg',alt:'SproutPass pets’ conversation checking a 6–9M clothing need against a shared listing',caption:'The companions check a clothing need against a shared listing.',source:devpost('sproutpass'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/sproutpass-offer.jpg',alt:'SproutPass trade proposal for a 6–9M fleece bear jacket with resale pricing',caption:'The buyer reviews a 6–9M jacket offer and its resale price. Only the buyer approves; payment is simulated.',source:devpost('sproutpass'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/sproutpass-receipt.jpg',alt:'SproutPass simulated Visa receipt for 21.60 US dollars with an authorization reference',caption:'Simulated Visa receipt with a saved authorization reference. No Visa API, real charge or funds transfer.',source:devpost('sproutpass'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/sproutpass-approved.jpg',alt:'Pixel flowers celebrating an approved trade in SproutPass',caption:'Flowers mark buyer approval and the inventory update in the offline demo.',source:devpost('sproutpass'),sourceLabel:'Devpost',fit:'contain'},
  ],
  hindsight: [screenshot('media/hindsight-tearsheet.png','Hindsight audit tearsheet comparing naive and leakage-audited strategy rankings',github('Hindsight/blob/main/docs/assets/flagship-tearsheet.png'),'Published audit tearsheet from the Hindsight repository. This is a recorded result, not a live benchmark.')],
  murmur: [
    screenshot('murmur-fan-report.png','Murmur reliability report with pass rates and repeated-attempt outcomes',github('Murmur-ai-harness'),'Archived reliability report from an earlier version of Murmur.'),
    screenshot('murmur-trace-viewer.png','Murmur agent trace viewer',github('Murmur-ai-harness'),'Archived agent-run trace viewer.'),
  ],
  marketimmune: [
    {src:'projects/media/marketimmune-terminal.png',alt:'MarketImmune terminal with the live SOL-PERP chart, order book, fill tape with the 10 s regret clock, and the quote guard',caption:'The terminal: live SOL-PERP book and chart from Hyperliquid, every fill waiting out its 10 s label, and the quote guard.',source:github('Marketimmune'),sourceLabel:'Repository',fit:'contain'},
    {src:'projects/media/marketimmune-model.png',alt:'MarketImmune model report comparing the CatBoost model with the order-flow baseline on a held-out day',caption:'Model report built from the committed JSON: held-out results against the order-flow baseline, per-fold lift and the validation protocol.',source:github('Marketimmune'),sourceLabel:'Repository',fit:'contain'},
  ],
  agentreplay: [
    screenshot('agentreplay-calendar.png','AgentReplay calendar workflow and first-divergence analysis',github('agentreplay')),
    screenshot('agentreplay-live-test.png','AgentReplay checkout failure analysis',github('agentreplay')),
  ],
  chaoswing: [screenshot('chaoswing-live.png','ChaosWing developer API reference interface',github('Chaoswing'),'Archived screenshot of the deployed ChaosWing API reference.')],
  'quant-portfolio': [screenshot('quant-repo.png','Quant Portfolio repository with the notebook and competition ticker dataset',github('Quantitative-Portfolio-Management-Strategy'),'Repository view of the actual notebook, ticker dataset and strategy write-up.')],
  autodump: [
    {src:'projects/media/autodump-navigation.jpg',thumb:'projects/media/autodump-navigation-thumb.jpg',alt:'AutoDump cardboard rover with Raspberry Pi, sensors and wheeled base',caption:'Obstacle-navigation hardware from the MakeCU 2025 submission.',source:devpost('autodump-autonomous-self-emptying-trash-rover'),sourceLabel:'Devpost'},
    {src:'projects/media/autodump-upper.jpg',thumb:'projects/media/autodump-upper-thumb.jpg',alt:'AutoDump servo and electronics for the dumping mechanism',caption:'The upper dumping mechanism and electronics.',source:devpost('autodump-autonomous-self-emptying-trash-rover'),sourceLabel:'Devpost'},
    {src:'projects/media/autodump-drive.jpg',thumb:'projects/media/autodump-drive-thumb.jpg',alt:'AutoDump lower drive mechanism',caption:'The lower drive mechanism.',source:devpost('autodump-autonomous-self-emptying-trash-rover'),sourceLabel:'Devpost'},
  ],
  jamhacks8: [
    {src:'projects/media/biotron-demo.jpg',alt:'BioTron demo thumbnail showing a phone and plant',caption:'Thumbnail from the original BioTron demonstration video. Modular watering project, JamHacks 8.',source:'https://www.youtube.com/watch?v=nycreUS2ojM',sourceLabel:'Watch the original demo',fit:'contain'},
    {src:'projects/media/biotron-award.jpg',alt:'Thumbnail from the JamHacks hardware award video',caption:'Thumbnail from the team’s hardware award video.',source:'https://www.youtube.com/watch?v=u3dLvmsocYU',sourceLabel:'Watch the award video',fit:'contain'},
  ],
  'baymax-bot': [
    {src:'projects/media/baymax-bot.png',alt:'Two photos of the Baymax Bot prototype showing its shell and internal electronics',caption:'The Baymax Bot prototype and its internal hardware at UofTHacks 12.',source:'https://dorahacks.io/buidl/21720',sourceLabel:'DoraHacks',fit:'contain'},
  ],
  xrsze: [
    {src:'projects/media/xrsze-640.png',alt:'XRSZE exercise demo with pose tracking and a repetition count',caption:'The team demonstrating pose tracking and repetition counting at Hack the North 2024.',source:devpost('xrsze'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/xrsze-cover.png',alt:'XRSZE fitness application homepage',caption:'The submitted XRSZE homepage.',source:devpost('xrsze'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/xrsze-642.png',alt:'XRSZE AI workout chat interface',caption:'The AI workout chat interface from the hackathon submission.',source:devpost('xrsze'),sourceLabel:'Devpost',fit:'contain'},
    {src:'projects/media/xrsze-641.png',alt:'XRSZE about page',caption:'The project introduction from the hackathon submission.',source:devpost('xrsze'),sourceLabel:'Devpost',fit:'contain'},
  ],
}

// Short demo videos shown above the gallery in a case study.
export type ProjectVideo = { src: string; webm?: string; poster: string; caption: string; source: string }
export const projectVideos: Record<string, ProjectVideo> = {
  agentreplay: {
    src: 'projects/media/agentreplay-demo.mp4', webm: 'projects/media/agentreplay-demo.webm', poster: 'projects/media/agentreplay-poster.jpg',
    caption: '31-second run of the dashboard on its bundled checkout demo: the scripted agent passes, the divergent agent clicks “Special offer” at step 14, then the replay, the root cause and the generated Playwright test.',
    source: github('agentreplay'),
  },
  'quant-portfolio': {
    src: 'projects/media/quant-demo.mp4', webm: 'projects/media/quant-demo.webm', poster: 'projects/media/quant-poster.jpg',
    caption: '28-second tour of the submitted notebook and its saved output: the stock filter, the MPT, CAPM and Monte Carlo screens, then the 12-stock portfolio with share counts after fees.',
    source: github('Quantitative-Portfolio-Management-Strategy'),
  },
  chaoswing: {
    src: 'projects/media/chaoswing-demo.mp4', webm: 'projects/media/chaoswing-demo.webm', poster: 'projects/media/chaoswing-poster.jpg',
    caption: '36-second run on a local server with live Polymarket data: one market URL becomes a graph of related markets; hovering previews a node and clicking locks its profile.',
    source: github('Chaoswing'),
  },
  kairos: {
    src: 'projects/media/kairos-demo.mp4', webm: 'projects/media/kairos-demo.webm', poster: 'projects/media/kairos-ready.jpg',
    caption: '37-second run of the app’s sample replay for keenable.ai: the site read, the market watched, a trend past 80, the video made and approved.',
    source: 'https://github.com/subodh-thallada/arctic-express-hackathon',
  },
  'all-clear': {
    src: 'projects/media/all-clear-demo.mp4', webm: 'projects/media/all-clear-demo.webm', poster: 'projects/media/all-clear-refused.jpg',
    caption: '40-second run of the workflow screen’s scripted demo: a refused count, a worker killed and taken over, two order-system repairs, and the close refused.',
    source: 'https://github.com/subodh-thallada/all-clear',
  },
  marketimmune: {
    src: 'projects/media/marketimmune-demo.mp4', webm: 'projects/media/marketimmune-demo.webm', poster: 'projects/media/marketimmune-poster.jpg',
    caption: 'The terminal on live Hyperliquid data: SOL-PERP book and chart, and each fill settling into its 10 s maker markout.',
    source: github('Marketimmune'),
  },
  daycube: {
    src: 'projects/media/daycube-app-demo.mp4', webm: 'projects/media/daycube-app-demo.webm', poster: 'projects/media/daycube-app-climb.jpg',
    caption: '20-second tour of the fictional sample day: the walk upstairs, the day stacked, then a question answered with sources.',
    source: github('DayCube'),
  },
}
