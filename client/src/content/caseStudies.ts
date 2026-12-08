export type CaseStudy = {
  ownership: string
  overview: string
  contribution: string
  decision: string
  evidence: string
  scope: string
  architecture: { name: string; detail: string }[]
  decisions: { title: string; detail: string }[]
}

// Written in plain first person ("I" for my projects, "we" for team ones).
// Contributions come from the personal project archive. Team submissions describe
// the shared system; they do not assign unverified individual ownership.
// Evidence and prototype boundaries were checked against public repositories.
export const caseStudies: Record<string, CaseStudy> = {
  kairos: {
    ownership: 'Team project · built in one day',
    overview: 'An AI marketing agency that watches a startup’s market, makes a video when a trend gets hot, and only charges when you say yes.',
    contribution: 'We built Kairos in one day at the Arctic Express hackathon. You paste your website, and Keenable Search and Fetch work out what you sell, who you compete with, who buys it and how you talk. Keenable Monitors then watch the sources that matter. Every trend gets a score out of 100. When one passes 80, Kairos makes a short Higgsfield video plus LinkedIn and X drafts written by models on Verda. Approving a draft spends CREEM credits, and rejecting one is free. The whole agency is one Vercel function on a 10-minute cron, plus a macOS notch app that only opens when a video needs your yes.',
    decision: 'You pay for the yes. Watching the market and writing drafts cost nothing, credits only move when you press Approve, and the charge is idempotent, so clicking twice never bills twice.',
    evidence: 'On Dec 3 the deployed agency onboarded cal.com and creem.io through Keenable, scored trends at 80 and 83, rendered a Wan 3.0 clip on Higgsfield, and took credits from a CREEM test store on Approve. The repo’s 253 unit tests pass with no keys and no network. The video is the app’s built-in sample replay for keenable.ai, recorded on my machine, so no API was called.',
    scope: 'Built at the Arctic Express Ground Hack (NS27, Iterate and Aaltoes) in Espoo, Finland, on Dec 3, 2026, in the Keenable × CREEM main track. We made the top 50. The Keenable calls, the Verda models, the Higgsfield renders, CREEM credits in test mode and the Vercel deployment are all real. Kairos can’t post to the networks yet, so it hands you share links, and plan prices and learning from how posts did aren’t built either. The trends, heat levels and Keenable calls in the replay are our sample data.',
    architecture: [{name:'Read',detail:'Keenable Search + Fetch → company card'},{name:'Watch',detail:'Keenable Monitors, every 10 minutes'},{name:'Make',detail:'Score ≥ 80 → drafts + a Higgsfield clip'},{name:'Charge',detail:'CREEM credits, only on Approve'}],
    decisions: [
      {title:'Every score shows its parts',detail:'A trend’s score adds up four things: independent sources (up to 40), recency (30), movement between our own readings (20) and fit with the company (10). Under 50, Kairos passes and says why. At 80 or more it’s “act now”, the only kind Autopilot is allowed to take.'},
      {title:'Videos wait for a yes',detail:'Clips render on Higgsfield’s Wan 3.0 at 480p, 4 seconds long, about $0.15 each, with a daily cap. Packs that score 80 or more render right away. Everything else waits until you approve it, so a rejected draft costs nothing.'},
      {title:'One function and a cron',detail:'We moved the agency off a Boat VM onto Vercel the same day. The scheduler became a route that GitHub Actions calls every 10 minutes, live streams pick up from the last event ID, and each scan holds a lease row so two instances never scan the same company.'},
    ],
  },
  'all-clear': {
    ownership: 'Team project · built in one day',
    overview: 'A recall agent that phones stores until every recalled tin is off the shelf, with MongoDB checking every count.',
    contribution: 'We built a full product recall on MongoDB Atlas in one day. A worker leases the next store with one findOneAndUpdate and calls it through an ElevenLabs voice agent over Twilio. Every count a store gives becomes a claim, written in one transaction and checked by Atlas validators against what was shipped. The same run places holds in distributors’ order systems, books till and stock events for connected stores, hands a sub-recall to a chain running its own copy of the agent, and shows all of it on a live workflow screen.',
    decision: 'The rules live in the database. Validators refuse counts that don’t add up, removals without evidence, and closing the recall while any tin is still out. No model output can get past them.',
    evidence: 'The spec’s 49 tests map to pytest suites that CI runs on Python 3.11 and 3.12 against MongoDB 8.0, including random worker kills, lease races and a long simulated run. We tested the calls by hand on real phones. The video is the screen’s scripted run: Atlas refusing a count of 60 when 40 were shipped, a worker killed mid-call and taken over without a second ring, two order-system repairs, and the close refused while tins are still open.',
    scope: 'Built at MongoDB’s Agents in Context hackathon in Toronto on Nov 14, 2026, in the Finish the Job track. Atlas and every refusal it makes are real, and so are the phone calls, the webhook server and every worker kill. The clock is simulated (10 days in about two hours), and so are the 36 store profiles, the distributors’ order systems, the shipment records and the stores’ tills. The product, the batch and every name are made up.',
    architecture: [{name:'Lease',detail:'findOneAndUpdate on $$NOW, four workers'},{name:'Call',detail:'ElevenLabs voice agent over Twilio'},{name:'Check',detail:'Atlas validators, one transaction per claim'},{name:'Close',detail:'Only when 0 tins are open'}],
    decisions: [
      {title:'Atlas checks every count',detail:'Each store’s six buckets have to add up to what it was shipped. A store that says 60 against 40 shipped would need a negative bucket, so the write fails, and the agent reads both numbers back to the caller. A tin only counts as held if the store’s own stock record says so, or if a batch code was read off a tin and a till test passed.'},
      {title:'A killed worker never rings twice',detail:'A worker killed after it asked for a call, but before it saved one, just stops renewing its lease. The next worker checks the tool events and Twilio’s call list first, takes over the call already in progress, and the store’s phone rings once.'},
      {title:'A repair has to match a count we trust',detail:'When a distributor’s order system renames its fields, only the affected operations pause. A repaired adapter goes live only if a canary reproduces a count the ledger already trusts. The second system fixed itself from memory, with no model call.'},
    ],
  },
  agentreplay: {
    ownership: 'Personal project',
    overview: 'Records browser agents and shows the first step where they went wrong.',
    contribution: 'I built the path from recorded browser events to a workflow graph, a replay evaluator and a React Flow dashboard. The dashboard lines up what a person did with what the agent did and stops at the first step where they differ.',
    decision: 'I store every event and rebuild the state from them. The compiler and the evaluator don’t know the database or the UI exist.',
    evidence: 'On the bundled workflows it produces step-by-step comparisons, the evidence around each failure, and a Playwright test you can export.',
    scope: 'An early prototype. The benchmark uses bundled shop, CRM and calendar workflows with scripted drivers, so it isn’t a general reliability score for language models. The video runs on that bundled demo data.',
    architecture: [{name:'Record',detail:'Browser events + fetch requests'},{name:'Compile',detail:'Event log → workflow graph'},{name:'Replay',detail:'Runner + step evaluator'},{name:'Inspect',detail:'React Flow + failure evidence'}],
    decisions: [
      {title:'Keep every event',detail:'A final screenshot can hide the first mistake. Rebuilding each step lets you see where the agent split off and which network calls came right before it.'},
      {title:'The core runs on its own',detail:'Ports keep compiling and evaluating apart from storage and HTTP, so I can test how a run gets judged without a database or a browser session.'},
      {title:'Failures you can read',detail:'The dashboard puts the workflow graph next to the evidence for each step. When the backend is down, it says it’s showing demo data.'},
    ],
  },
  hindsight: {
    ownership: 'Personal project',
    overview: 'A backtesting engine that checks itself for look-ahead leaks.',
    contribution: 'I pulled the evaluation engine out of MarketImmune into its own package, with clear boundaries for market events, labels and stored data. I also built an offline demo that runs an unsafe strategy next to a time-audited one.',
    decision: 'The time boundary is enforced in code, and every result is saved with the data, settings and code version that produced it.',
    evidence: 'The audit reports and run manifests are committed, so you can check the comparison yourself. CI makes sure repeated demo runs produce identical reports.',
    scope: 'A research tool, not a trading service. The offline demo uses synthetic data, and the repo also documents a separate benchmark on local BTC, ETH and SOL data. Execution is still simplified.',
    architecture: [{name:'Ingest',detail:'Timestamped events + where the data came from'},{name:'Guard',detail:'Point-in-time access checks'},{name:'Evaluate',detail:'Purged walk-forward splits'},{name:'Report',detail:'Audit, costs + run manifest'}],
    decisions: [
      {title:'Splits follow time',detail:'Random splits can put related labels on both sides of a test. Purged time splits and guarded feature access make that mistake show up.'},
      {title:'Its own package',detail:'Pulling the evaluator out of MarketImmune made it usable on its own and kept strategy code away from storage.'},
      {title:'Every result can be rerun',detail:'A run manifest records the inputs and settings. The committed unsafe control is there to show that a high score on its own proves nothing.'},
    ],
  },
  takeone: {
    ownership: 'Team project · Ryan Qin, Basil Liu & me',
    overview: 'An AI director with a robot camera crew.',
    contribution: 'We built a voice agent that asks follow-up questions through constrained function calls, an AI director that writes structured shot plans, a Python step that checks each plan, compiles it and rehearses it in 3D, and the control path to a camera and lighting rig. A React and FFmpeg editor turns the takes into a cut.',
    decision: 'A typed shot plan sits between the model and the motors. Every plan gets checked and rehearsed in simulation before the rig films anything, with an operator watching.',
    evidence: 'Our Hack the North submission has the working rig, simulator images, the source code and a filmed demo.',
    scope: 'Built with Ryan Qin and Basil Liu. Filming needs an operator. The simulator checks the software plan, and the rig and the filmed demo show the hardware.',
    architecture: [{name:'Direct',detail:'Scene → structured shot plan'},{name:'Rehearse',detail:'Python checks + 3D preview'},{name:'Film',detail:'Cart, two arms + an operator'},{name:'Edit',detail:'React timeline + FFmpeg'}],
    decisions: [
      {title:'One plan for the simulator and the rig',detail:'The simulator and the hardware read the same structured shot plan, so the creative direction can change without skipping the checks.'},
      {title:'Rehearse before every take',detail:'The 3D preview shows the camera path and its limits before the operator commits the rig to a take.'},
      {title:'We built the editor too',detail:'A finished film was the goal, so a robot that only moved wasn’t enough.'},
    ],
  },
  daycube: {
    ownership: 'Personal project · in progress',
    overview: 'A Windows app that replays your day in 3D and answers questions from your own records.',
    contribution: 'I’m building a local-first memory of the day as one Windows app. A Tauri 2 (Rust) shell runs the React viewer, a FastAPI vault and the capture tools. A browser extension and a webcam eye tracker record what I read, and phone exports add places, walks and voice memos. LiDAR scans become Gaussian splats trained on the GPU, and a single photo can become a 3D scene you step into. Each day turns into a 3D replay, a Markdown note Obsidian can open, and an end-of-day review where every sentence cites its records.',
    decision: 'The data contracts came first, and every answer shows its sources. JSON Schemas generate the Pydantic and TypeScript models, and each answer and summary sentence points to the records behind it.',
    evidence: 'Python, contract and real-browser tests run in CI, and a Windows job installs the app silently, runs its self-test and checks that no process is left behind. My head-aware gaze model gets 43 mm median error against 78 mm for EyeTrax on held-out MPIIFaceGaze days, and precompiling Python cut the app’s first API start from 7.5 s to 0.8 s.',
    scope: 'Still in progress; I started it in October 2026. The video uses the repo’s fictional sample day, and the app labels those scenes as illustrative. OCR, native window capture, generated answers and full moment reconstruction aren’t built yet, and the installer isn’t signed.',
    architecture: [{name:'Capture',detail:'Browser, webcam gaze, phone, LiDAR'},{name:'Jobs',detail:'GPU speech, splats and photo scenes'},{name:'Vault',detail:'Checked files + one SQLite DB'},{name:'App',detail:'3D days, notes, Ask, Training'}],
    decisions: [
      {title:'Quitting stops everything',detail:'The shell serves the viewer and the API on one loopback origin and runs capture and the eye tracker inside Windows job objects, so quitting stops every process. The 3 to 4 GB GPU environments install when you ask for them, so they don’t bloat the installer.'},
      {title:'Two kinds of search, one ranking',detail:'FTS5 finds exact names and course codes, and int8 bge-small vectors find paraphrases. A two-pass scan searches a year of vectors (1.93M) in 68 ms, where sqlite-vec takes 1.5 s.'},
      {title:'Your notes stay yours',detail:'Each day is written as Markdown that Obsidian opens. DayCube only rewrites its own marked section, and anything you write yourself is kept, searched and linked into the graph.'},
    ],
  },
  sproutpass: {
    ownership: 'Team project · Freja R, Yujing Wei & me',
    overview: 'AI companions that pass outgrown baby clothes on to families nearby.',
    contribution: 'We built a React and TypeScript web app hosted on Base44, plus an iMessage companion through Photon. Parents add clothes with a photo. An LLM suggests the garment details and picks out sizes, categories and budgets when a message states them outright, and the parent confirms them. When two families are near each other, the app checks shared listings against confirmed needs and shows the offer. Once the buyer approves, it records the change of owner and a simulated Visa receipt.',
    decision: 'The model reads and the rules decide. AI drafts the garment details and needs, and backend functions check every match, approval and ownership change.',
    evidence: 'It won the Visa challenge and placed runner-up in Photon’s iMessage track at the LA Hacks AI Hackathon 2026. The submission has a demo video, the source repo and screenshots of the offline demo flow.',
    scope: 'Built with Freja R and Yujing Wei. We started coding at midnight after dropping two earlier ideas. Payments are simulated: there’s no Visa API, no real charge and no money moving. Locations and family profiles are demo data, rack-level positioning and production access controls are future work, and we haven’t tested it with parents yet.',
    architecture: [{name:'Intake',detail:'Photo or iMessage → LLM draft, parent confirms'},{name:'Match',detail:'Needs × listings: size, category, budget'},{name:'Approve',detail:'The buyer decides'},{name:'Record',detail:'New owner + simulated receipt'}],
    decisions: [
      {title:'Ask about what the model can’t know',detail:'Photo analysis suggests garment details, and anything uncertain goes back to the parent. Needs come from sizes and budgets the parent actually stated. The app never guesses a size from a baby’s age.'},
      {title:'One approval, from the buyer',detail:'Sharing a listing already counts as the seller saying yes. A second seller approval only slowed things down, so the buyer’s approval is the one that starts the payment flow.'},
      {title:'Check the phone itself',detail:'A message accepted for sending hasn’t necessarily arrived. The demo keeps sent and delivered apart, and we checked the actual phone before saying a receipt got there.'},
    ],
  },
  murmur: {
    ownership: 'Personal project',
    overview: 'A reliability harness for agents that you can replay in CI.',
    contribution: 'I designed a harness where the agent, its tools and its environment each sit behind their own interface, and the task contract is written first. It runs independent attempts, checks each output, and writes a report with failure classes and trace evidence.',
    decision: 'Every attempt is checked against the task contract. I run repeated trials and a statistical check before calling a change a regression.',
    evidence: 'The public repo has generated reliability reports, a trace viewer, and an offline deterministic workflow that CI can run without API keys.',
    scope: 'The evidence here is the public coding-agent harness. The archived screenshots use synthetic deterministic runs, so they say nothing about a production model’s success rate.',
    architecture: [{name:'Contract',detail:'Task requirements + tool policy'},{name:'Attempt',detail:'Independent, isolated runs'},{name:'Validate',detail:'Checks + stable failure classes'},{name:'Prove',detail:'Reports, traces + a CI gate'}],
    decisions: [
      {title:'Check the code before scoring it',detail:'A confident explanation doesn’t prove the code does the task. Task-specific checks define success before the agent starts.'},
      {title:'Any agent, same harness',detail:'An agent port lets different implementations share the same contracts, tools and checks.'},
      {title:'Feedback you can act on',detail:'Failure classes and recorded tool paths tie a summary score back to the attempt behind it, and the offline suite lets anyone reproduce the reports.'},
    ],
  },
  marketimmune: {
    ownership: 'Personal project',
    overview: 'Predicts which Hyperliquid fills a market maker will regret 10 seconds later.',
    contribution: 'I built everything from raw exchange data to the verdicts: a Rust rebuild of the Hyperliquid L4 order book, Parquet tables of point-in-time features, CatBoost regret models, a block-accurate maker simulator, and a live React terminal that labels every SOL fill with its 10-second markout.',
    decision: 'I wrote down the rules before looking at the data. Every claim is pre-registered, each day is scored by a model trained only on the days before it, and the nulls sit right next to the claims.',
    evidence: 'On 60 pre-registered days and 31.8M BTC, ETH and SOL fills (Sep to Oct 2026), the Binance price gap and the taker’s wallet score improved Brier in every coin, from 0.212–0.223 to 0.182–0.192 (14–16% lower). The idea that priority fees add information was rejected in all three. In the simulator, the model’s pull timing beats a time-shifted placebo by 0.44–0.54 bps per filled dollar.',
    scope: 'It’s a research system: it sends no orders and holds no keys. No maker strategy makes money after the 1.5 bp maker fee at any Hyperliquid fee tier, and the signal’s timing is worth about half a basis point. The terminal streams live data and labels fills, and it only scores them when an exported model is present. A January 2027 confirmation run is pre-registered.',
    architecture: [{name:'Ingest',detail:'L4 archive, node fills, Binance trades'},{name:'Rebuild',detail:'Rust order book, 10 s labels, as-of features'},{name:'Test',detail:'Walk-forward ladder, block simulator'},{name:'Watch',detail:'Live terminal, regret clock'}],
    decisions: [
      {title:'Pre-register, then look',detail:'I committed the A1 rules before any model saw a 2026 date, and the run script refuses to train if that file has changed. A claim needs both registered metrics, Holm-corrected, and placebos.'},
      {title:'Score forward only',detail:'Each day is scored by a model trained on the 7 days before it, minus a 60-second purge. Every feature joins the book strictly before the fill, and every partition carries a no-look-ahead check.'},
      {title:'Check the money too',detail:'The simulator replays the book block by block with my quotes in the queue, HyperCore’s in-block order, latency and fees. It matches hftbacktest to 0.1 bps on 31 of 31 days.'},
      {title:'Make reruns cheap',detail:'Rewriting threshold selection with NumPy index arrays took it from 39.6 s to 0.61 s and a full training run from 200 s to 99 s, with every metric identical to 2e-13.'},
    ],
  },
  chaoswing: {
    ownership: 'Personal project',
    overview: 'Paste a prediction market and it finds the related ones.',
    contribution: 'I built a two-stage search. A bi-encoder pulls candidate markets and a fine-tuned cross-encoder reranks them. A Django app serves the search, the market graph and the evaluation.',
    decision: 'The cheap model searches wide and the expensive one only looks at the shortlist. Both are evaluated on the same time-safe splits.',
    evidence: 'I compared neural, lexical and external reranking baselines on ranking quality and p95 latency.',
    scope: 'A research search system. Ranking quality measures retrieval, not trading returns. The video runs locally on live Polymarket data, and the archived image shows that version’s API reference.',
    architecture: [{name:'Query',detail:'A prediction-market question'},{name:'Retrieve',detail:'Bi-encoder candidate search'},{name:'Rerank',detail:'Cross-encoder scoring'},{name:'Evaluate',detail:'Ranking quality + latency'}],
    decisions: [
      {title:'Narrow first, then spend compute',detail:'Retrieval picks a candidate set before the cross-encoder scores pairs, which makes the trade between quality and latency easy to see.'},
      {title:'Keep near-duplicate events together',detail:'I grouped event families and split by when each was first seen, so the same event can’t leak from training into evaluation.'},
      {title:'One benchmark for every system',detail:'The same time-based splits let me compare bi-encoders, rerankers and lexical baselines, and I track latency next to ranking quality.'},
    ],
  },
  'quant-portfolio': {
    ownership: 'Course competition project',
    overview: 'A portfolio optimizer that ends in share counts, after fees.',
    contribution: 'I built a repeatable Python pipeline that loads market data, estimates risk and return, samples portfolios and exports the allocation as share counts.',
    decision: 'Currency, fees and allocation limits carry all the way through, so the output is share counts you could buy instead of ideal weights.',
    evidence: '1st place in Waterloo’s CS & Finance quantitative portfolio management competition, November 2024. The notebook and the strategy write-up are public.',
    scope: 'A course competition strategy. The allocation depends on the model’s assumptions and the historical data in the notebook. The video scrolls through the notebook as submitted, with its saved output.',
    architecture: [{name:'Load',detail:'Tickers + historical prices'},{name:'Estimate',detail:'CAPM + covariance'},{name:'Optimize',detail:'Monte Carlo + portfolio risk'},{name:'Allocate',detail:'Weights → shares + CSV'}],
    decisions: [{title:'End in share counts',detail:'Share counts, currency conversion and fees turn the model into an order list.'},{title:'Keep it repeatable',detail:'The notebook and the exported allocation show every assumption and the portfolio it produced.'}],
  },
  autodump: {
    ownership: 'Hackathon team project',
    overview: 'A trash rover that finds full bins and empties itself.',
    contribution: 'We wrote the pipeline from seeing to moving. Raspberry Pi vision with ArUco markers finds the target, ultrasonic range readings guide the approach, and microcontroller code drives docking and dumping.',
    decision: 'Each part has one job: vision finds the target, the range sensors handle the approach, and the controller runs the mechanism.',
    evidence: '3rd Place Overall at MakeCU 2025. The submission has hardware photos and our source repo.',
    scope: 'A hackathon prototype. The submission shows what we built, and it doesn’t prove the rover works on its own in any room.',
    architecture: [{name:'Locate',detail:'Camera + ArUco markers'},{name:'Approach',detail:'Range sensing + navigation'},{name:'Dock',detail:'Motor control'},{name:'Empty',detail:'Dumping mechanism'}],
    decisions: [{title:'From camera to dump',detail:'The hard part was getting the whole sequence to work, from spotting the target to running the dumping mechanism.'}],
  },
  jamhacks8: {
    ownership: 'Hackathon team project',
    overview: 'A plant-watering system you can set up for each plant.',
    contribution: 'We built a modular watering prototype with Arduino, C++ and a set of sensors, so the setup can change from plant to plant.',
    decision: 'Configuration is part of the system, so different plants get different watering routines.',
    evidence: 'Best Hardware Award at JamHacks 8. The demo and award videos are linked.',
    scope: 'The videos show the hackathon prototype and how it’s configured.',
    architecture: [{name:'Configure',detail:'Set up per plant'},{name:'Sense',detail:'Sensor readings'},{name:'Control',detail:'Arduino + C++'},{name:'Water',detail:'Watering mechanism'}],
    decisions: [{title:'Built to be reconfigured',detail:'Because it’s modular, the same build fits different plants instead of running one routine for all of them.'}],
  },
  'baymax-bot': {
    ownership: 'Hackathon team project',
    overview: 'A companion-care robot with voice and emotion vision.',
    contribution: 'We connected a Raspberry Pi prototype, voice interaction and a React and Flask app to LLM, vision and login services.',
    decision: 'The robot talks to a web app, so the experience keeps going after the hardware demo.',
    evidence: 'Submitted at UofTHacks 12. The project story and photos show the shell, the electronics and the software stack.',
    scope: 'A hackathon prototype of a companion interface. The photos and the project story show the hardware and app we submitted.',
    architecture: [{name:'Interact',detail:'Voice + camera input'},{name:'Process',detail:'Python + vision services'},{name:'Connect',detail:'Flask app layer'},{name:'Present',detail:'React companion app'}],
    decisions: [{title:'Hardware and web together',detail:'The build joins the device’s input, the service logic and an app people use, instead of showing each piece on its own.'}],
  },
  xrsze: {
    ownership: 'Hackathon team project',
    overview: 'A computer-vision rep counter with an AI coach.',
    contribution: 'We built a MediaPipe pose-tracking interface with a calibrated rep counter, then hooked it up to a Groq-powered chat for workout and meal plans.',
    decision: 'Pose measurements do the counting, and a separate chat does the coaching.',
    evidence: 'Our Hack the North 2024 submission has a pose-tracking demo, app screenshots and the source code.',
    scope: 'A hackathon fitness prototype. Camera position and calibration affect the count, and the screenshots show the submitted version.',
    architecture: [{name:'Capture',detail:'Browser camera'},{name:'Track',detail:'MediaPipe pose landmarks'},{name:'Count',detail:'Calibrated rep logic'},{name:'Coach',detail:'Groq-powered chat'}],
    decisions: [{title:'Counting and coaching stay apart',detail:'Pose tracking drives the rep count. The chat helps with planning and never does the counting.'}],
  },
}

// Newest first; projectCards and projectMetadata.json follow the same order.
export const projectOrder = ['kairos', 'all-clear', 'daycube', 'marketimmune', 'sproutpass', 'takeone', 'hindsight', 'agentreplay', 'murmur', 'chaoswing', 'autodump', 'baymax-bot', 'quant-portfolio', 'xrsze', 'jamhacks8']
