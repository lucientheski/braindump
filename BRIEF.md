# BRIEF.md — braindump

## One-Liner
Zero-friction brain dump → smart review → daily action pipeline for ADHD brains.

## The Problem
ADHD brains are great at capturing ideas but terrible at reviewing/organizing them later. Every existing tool either:
- Forces you to organize at capture time (friction → you don't capture)
- Lets you dump freely but context rots within 24h ("what did 'API timeout' mean?")

The real gap: **the space between capturing and acting**. GTD fails here because it assumes working memory, time awareness, and consistent motivation — things ADHD brains fundamentally lack.

## The Insight
ADHD is a **performance disorder** — the gap between knowing and doing is neurological, not motivational. The solution isn't better willpower; it's **externalizing everything**: time, decisions, progress, accountability.

What actually works for ADHD (from research + coaching consensus):
1. **Frictionless capture** — brain dump with zero structure
2. **Same-day clarification** — AI helps enrich context before it rots
3. **Energy-aware routing** — match tasks to current state, not clock time
4. **External time** — visible timers, not internal estimation
5. **Micro-actions** — one concrete next step, not a project
6. **Body doubling** — social presence triggers initiation
7. **Shame-free** — no judgment, flexible deadlines, celebrate progress

## Target User
- Adults with ADHD (diagnosed or suspected) — 10M+ in US alone
- Also: anyone with executive dysfunction, burnout, overwhelm
- Tech-comfortable but not necessarily developers
- Values privacy (mental health data is sensitive)
- Skeptical of "productivity apps" — burned by Todoist, Asana, etc.

## Core Loop
```
CAPTURE → CLARIFY → SCHEDULE → EXECUTE → REVIEW
  (instant)  (AI-assisted)  (time blocks)  (timer + body double)  (weekly, shame-free)
```

### MVP Scope (v0.1)
1. **Capture**: Free-text brain dump + emoji mood picker (5-point scale)
2. **Task list**: Sort by mood, energy, deadline. Mark complete/delete.
3. **Pomodoro timer**: 25/5 cycle with audio cue. Shows in browser tab title.
4. **Offline-first**: All data in IndexedDB. No account required. No server.
5. **Export/Import**: JSON backup. Your data, your control.
6. **Optional AI**: Ollama integration for context enrichment (suggest subtasks, auto-tag, estimate effort/energy). Graceful fallback if Ollama isn't running.

### NOT in MVP
- User accounts / cloud sync
- Mobile native app
- Complex visualizations / Gantt charts
- Body doubling integration (v0.2)
- Calendar integration (v0.2)

## Tech Stack
- **Vue 3 + Vite** — fastest iteration, hot reload
- **Tailwind CSS** — utility-first, no custom CSS overhead
- **Yjs + IndexedDB** — CRDT for local-first data, offline-capable, sync-optional
- **Service Worker** — offline support (PWA)
- **Ollama API** — local LLM for context enrichment (optional)
- **Vercel** — free hosting for static SPA

## Positioning
**Not "another task manager."** This is a capture-and-action system designed for how ADHD brains actually work:
- Works WITH your neurology (energy-aware, novelty-seeking, urgency-responsive)
- Doesn't punish inconsistency
- Open source, local-first, privacy-respecting
- AI helps you — doesn't replace you or judge you

## Competitive Landscape
- **Leantime**: Best ADHD-specific PM tool. But it's a full project manager — complex for personal use.
- **Super Productivity**: Good ADHD features. Desktop app, less accessible.
- **Todoist**: Great capture, terrible review. Context rots.
- **Indy/Shimmer**: AI coaching. $130/yr, hidden pricing. Good insight, bad business model.
- **Goblin.tools**: Brilliant task breakdown. Single feature, not a workflow.

Our gap: **None of them solve the capture → clarify → act pipeline as a single, simple, ADHD-native flow.**

## Distribution Plan
- **Week 1-2**: Build in public on GitHub
- **Day 15**: Launch on r/ADHD (1.2M subscribers) + r/productivity
- **Day 20**: Product Hunt
- **Ongoing**: GitHub trending, awesome-adhd list, ADHD coaching communities

## Business Model (future)
- **Core**: Free forever, open source (MIT)
- **Premium** (optional): Cloud sync, team features, advanced AI, coaching integration
- **Revenue**: Hosted version, premium support
- **Never**: Dark patterns, data harvesting, shame-based gamification

## Success Metrics (v0.1)
- Ships within 2 weeks
- 100+ GitHub stars in first month
- 50+ active users
- 3+ community contributions
- Positive reception on r/ADHD

## Name
**braindump** — direct, honest, describes exactly what you do first. The ADHD community will get it immediately.
