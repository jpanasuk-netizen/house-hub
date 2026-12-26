# 0xMorlex — The 50 best Grok prompts (7 workflows) + house Workflow 8 (prompts 51–60)

Source X post: https://x.com/0xMorlex/status/2136903373366411526  
Exhibit: museum/L147-0xmorlex-50-grok-prompts-workflow-8.html

Cover (sheet 1 of 8): "The 50 best Grok prompts — The exact prompts I run every day instead of hiring a team. Copy, paste, ship."

## Sheet #2 · Grok + Hermes — Connect Grok to Hermes on your PC.

1. **Bridge check** — Call hermes_status. Report the model, GPU load and queue. If Hermes is offline, stop and tell me. Never guess its answer.
2. **Route the work** — For every task decide: cloud (you) or my PC (Hermes). Files, GPU and private data go to Hermes. Say where and why in one line.
3. **Local file hunt** — Ask Hermes to search my PC for everything about {project}. Return paths, dates and a one-line summary each. Upload nothing.
4. **Overnight queue** — Break {goal} into jobs Hermes can finish alone tonight. One hermes_ask per job, each with a done-check. Brief me at 9:00.
5. **GPU job** — Send this to Hermes: {render / transcode / train}. Poll hermes_status every 10 minutes. Ping me only on finish or error.
6. **Private mode** — This data never leaves my PC. Have Hermes process {file} locally and send back conclusions only. No raw rows, no quotes.
7. **Strict review** — Take Hermes's result and review it like a tough lead: what is wrong, what is missing, what to rerun. Then send the fixes back.

## Sheet #3 · Grok + Opus — Let Grok plan and Opus build.

1. **Split the roles** — You are the planner, Opus is the builder. You write specs and review, Opus writes the code. Never do each other's job.
2. **Spec first** — Turn {idea} into a build spec for Opus: goal, files, steps, done-criteria and what not to touch. One page max.
3. **Live research** — Search X and the web for how people solve {problem} this month. Hand Opus the 3 best approaches with links.
4. **Task slicing** — Cut the spec into tasks Opus can finish in one session each. Put them in order and mark which can run in parallel.
5. **Code review** — Here is the diff from Opus: {diff}. Find bugs, missed edge cases and anything outside the spec. Verdict: ship or fix.
6. **Get unstuck** — Opus is stuck on {error}. Give three different causes, the fastest test for each, and the fix prompt to send back.
7. **Ship note** — Turn what Opus built into a changelog, a 3-line X post and the next 3 tasks. Numbers and file names, no hype.

## Sheet #4 · 3D — Build a 3D model from one prompt.

1. **Concept sheet** — Design {object} for 3D: front, side and back views, neutral pose, flat light, plain background. One image, no text.
2. **Image-to-3D prompt** — Write a Tripo prompt for {object}: silhouette, materials, scale, poly budget {n}. Closed mesh, no floating parts.
3. **Blender script** — Write a Blender Python script that imports {file}, fixes scale and origin, recalculates normals and exports GLB.
4. **Clean topology** — Here are the mesh stats: {stats}. List what will break in animation, then give a retopo plan with poly count per part.
5. **Real materials** — Describe PBR materials for {object}: base color, roughness, metalness, normal detail. Real wear, no plastic look.
6. **Rig and animate** — Plan a rig for {character}: bones, weight-paint risks and 5 loop animations for a game. Mixamo-ready names.
7. **Game-ready** — Write a Unity import checklist for this GLB: scale, colliders, LODs, materials, prefab. Then the C# script to spawn it.

## Sheet #5 · Visuals — Make any visual look designed.

1. **Style DNA** — Analyze this image: {image}. Extract palette in hex, fonts, grid, textures and mood as one reusable style prompt.
2. **Poster brief** — Write an image prompt for a poster about {topic}: composition, one focal point, 3 colors, type placement, empty space.
3. **Carousel plan** — Turn {post} into an 8-slide carousel: hook slide first, one idea per slide, 12 words max, last slide asks to save.
4. **Cover test** — Give 5 cover concepts for {video}. For each: the image, 3 words of text, and why someone stops scrolling.
5. **Design roast** — Critique this design like a senior art director: hierarchy, spacing, contrast, type. Then list 5 exact fixes with values.
6. **Motion storyboard** — Storyboard a 15-second video for {idea}: 6 shots with timing, camera move, on-screen text and sound cue.
7. **Brand kit** — Build a mini brand kit for {account}: 4 colors, 2 fonts, logo idea, 3 layout rules and 3 things to never do.

## Sheet #6 · Bot team — Turn Grok into a team of 10.

1. **Chief of staff** — You run my bot team. Each morning read every report, pick the 3 things that matter, assign owners and tell me what to decide.
2. **Hire a bot** — Write a system prompt for a {role} bot: mission, inputs, outputs, tools, limits and when to escalate to me.
3. **Morning brief** — At 9:00 send one screen: done yesterday, blocked, plan for today, one risk. Numbers first, no filler.
4. **Handoff format** — Every bot ends its work with: result, evidence, open questions, next owner. Reject any handoff with a missing field.
5. **Usage audit** — Check each bot's usage for the week. Who burns the most for the least output? Tell me what to cut or merge.
6. **Peer review** — Before anything ships, a second bot reviews it against the brief and lists defects by severity. Fix first, then ship.
7. **Weekly retro** — Review the team's week: what worked, what repeated twice, what to automate. Then update each bot's rules.

## Sheet #7 · Money & growth — Find what goes viral before you post.

1. **Viral scout** — Find the 10 most viral X posts about {niche} from the last 7 days. Give links, numbers, format and hook for each.
2. **Why it worked** — Break down this post: {link}. Hook, structure, emotion, timing, media. What can I reuse without copying it?
3. **Hook lab** — Write 15 hooks for {topic} in 5 styles: number, contrarian, story, how-to, warning. Under 12 words each.
4. **Account audit** — Here are my last 30 posts with stats: {data}. Which formats win, which flop, and what to post more of this week.
5. **Trend radar** — What is rising in {niche} right now but not crowded yet? Give 5 topics with proof and a post angle for each.
6. **Content week** — Plan 7 days of posts for {account}: 1 video, 2 threads, 4 short posts. Each with a hook, format and goal.
7. **Sponsor pitch** — Write a pitch to {brand}: who my audience is, 3 results with numbers, 2 package options and one clear next step.
8. **Offer builder** — Turn my skill in {skill} into a paid product: who buys it, what they get, a price to test and the first 10 customers.

## Sheet #8 · God mode — Make Grok check its own work.

1. **Self-critique** — Before answering, write a draft, attack it as a skeptic, then show me only the fixed final version.
2. **Find the holes** — List the 5 weakest points in your last answer and how sure you are about each one, in percent.
3. **Source check** — Give a link and a date for every fact. Mark anything you cannot verify as UNVERIFIED. Never fill a gap with a guess.
4. **Three experts** — Answer as three experts who disagree: {roles}. Then act as the judge and say who is right and why.
5. **Ask first** — Before you start, ask me up to 5 questions that would change your answer. Then wait for my reply.
6. **Plan, then do** — Show the plan in 5 steps first. After I say go, execute one step at a time and check each result before the next.
7. **Rules that stick** — Each time I point out a mistake, write a one-line rule for it and follow that rule for the rest of this chat.

## Workflow 8 · Sovereign Fleet & Proof-of-Work Forge (house original, prompts 51–60)

51. **Barbell Route** — Here is the job: {job}. Split it across the barbell. Private files, GPU work and overnight runs go to local metal (LightBringer RTX 4070 + WSL Hermes). Research, drafting and dispatch stay in the cloud with the Grok Bot dispatch lead, handed across the Connecture AI bus. For each piece write one line: where it runs and why. If a piece needs private data, it never leaves the PC.
52. **Dispatch Ledger** — This turn has one job: {job}. Name the owner, the done-check, and what is out of scope. If a second job shows up, park it and finish this one. Every handoff on the bus ends with four fields: result, evidence, open questions, next owner. Bounce back any handoff missing a field.
53. **Human Gate** — Before anything is sent, spent or published, stop. Show me the exact draft: who gets it, what it says, what it costs or changes. Then wait for my go. A plan, a memory note, or "looks ready" is not a go. Silence is not a go.
54. **Screenshot Proof** — Do not call {task} fixed from a command, a log or a status code. Open the user-facing screen, capture it, and read it back to me: what is right, what is still wrong, what you could not see. If the screen and the log disagree, the screen wins.
55. **Via Negativa Cut** — Rewrite {draft} by removing. Strike every filler line, hedge, hype word and sentence that survives only because it sounds impressive. Keep my voice. Return the cut version, the before and after word counts, and each cut in one line.
56. **Codex Filter** — Run {plan} through the Intellectual Codex before I see it: choose favorable ground and prepare first; barbell with room for error; improve by removing before adding; evidence and incentives over vivid hype; say less than necessary and protect reputation; treat friction as material and do the concrete task in front of us. Flag every step that fails one, and fix it.
57. **Source or UNVERIFIED** — For every fact, number, quote and claim in {answer}, give the source link and date. If there is no source, write UNVERIFIED next to it. Never invent a dollar figure, a result or a quote to fill a gap. End with a count: sourced vs UNVERIFIED.
58. **3-Day Stack Build** — Turn {client stack} into a 3-day implementation plan. Day 1: stand up the stack. Day 2: wire the real workflow on their data. Day 3: prove it end to end with a screenshot of the working result. One page. Name what we will not touch and the done-check for each day.
59. **21-Day Handoff** — Write the 21-day handoff so {client} runs this without us. Week by week: what they own, the checks they run, the failures they can fix themselves, and the one thing that still comes back to us. Plain language, no dependency theater. End with the test that proves they can run it alone.
60. **Relic + Receipt** — Distill this finished build into a Museum of Stolen Fire relic: the source link, what was stolen, what we added that is ours, where it was applied, and the live receipt URL with a screenshot of the live page. Draft the card. Do not push it live until I say go.
