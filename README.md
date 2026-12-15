# ScorelineQA Open-Source Integrations & Call QA Templates

Ready-to-import workflows and copy-paste scripts to connect **CallRail**, **GoHighLevel (GHL)**, **Twilio**, **n8n**, and local **MP3/WAV call folders** to [ScorelineQA](https://scorelineqa.com) for 100% automated, audio-first Call Quality Assurance in 40+ languages.

## Why ScorelineQA?
- **Audio-first (not transcript-only):** Scores raw MP3/WAV recordings directly, catching hesitation, frustration, talk-over, and rushed compliance disclosures.
- **Calibrated confidence routing:** Automates clear passes and flags; routes only the ambiguous ~5% to human QA leads.
- **Zero-Audio-Storage:** Recordings are evaluated in memory and discarded immediately. Only structured scorecards and alerts are stored.
- **Flat self-serve pricing:** Starts at $24/month billed annually with zero per-seat fees and zero sales calls ([see pricing](https://scorelineqa.com/pricing)).

## Included Templates

| Integration | File | What it does |
| --- | --- | --- |
| **n8n + CallRail** | [`n8n/callrail-to-scorelineqa-slack.json`](./n8n/callrail-to-scorelineqa-slack.json) | Receives CallRail post-call webhook, scores audio in ScorelineQA, alerts Slack on unbooked HVAC/plumbing calls. |
| **n8n + GoHighLevel** | [`n8n/gohighlevel-call-qa-to-slack.json`](./n8n/gohighlevel-call-qa-to-slack.json) | Scores completed GoHighLevel call recordings against your setter or dispatch rubric and posts coaching summaries to Slack. |
| **n8n + Twilio** | [`n8n/twilio-recording-to-scorelineqa.json`](./n8n/twilio-recording-to-scorelineqa.json) | Listens to Twilio `recordingStatusCallback`, scores raw audio, and flags compliance misses. |
| **Twilio Function** | [`twilio/recording-status-callback.js`](./twilio/recording-status-callback.js) | Serverless Twilio Function to forward completed recordings with agent + campaign metadata. |
| **Cloudflare Worker** | [`cloudflare-worker/callrail-proxy.ts`](./cloudflare-worker/callrail-proxy.ts) | Multi-client agency router mapping CallRail `company_id` to separate ScorelineQA rubrics. |
| **Batch Folder CLI** | [`scripts/score-folder.mjs`](./scripts/score-folder.mjs) | Zero-dependency Node 20+ CLI to batch-score a local folder of `.mp3`/`.wav` recordings into `scorecards.csv`. |

## Quickstart (Batch Score Local MP3/WAV Calls)

1. Get your private ingest key from your [ScorelineQA Workspace](https://scorelineqa.com/dashboard) (10 free calls/month included, no credit card).
2. Run the zero-dependency batch script on any folder of call recordings:

```bash
SCORELINE_INGEST_KEY=wk_your_key node scripts/score-folder.mjs ./recordings home-services
```

## Direct Webhook Auto-Detection (No Middleware Needed)

ScorelineQA natively parses webhook payloads from **CallRail**, **GoHighLevel**, **Twilio**, **Aircall**, **OpenPhone**, **RingCentral**, **Zendesk**, and **Intercom** on a single endpoint:

```text
POST https://scorelineqa.com/api/v1/ingest/<YOUR_INGEST_KEY>?rubric=home-services
```

- [CallRail Setup Guide](https://scorelineqa.com/integrations/callrail)
- [GoHighLevel Setup Guide](https://scorelineqa.com/integrations/gohighlevel)
- [Twilio Setup Guide](https://scorelineqa.com/integrations/twilio)

## Free No-Login Call QA Tools
- [Call Center QA Scorecard Generator (CSV / Google Sheets)](https://scorelineqa.com/tools/qa-scorecard-generator)
- [Missed-Call Revenue & HVAC Callback ROI Calculator](https://scorelineqa.com/tools/missed-call-roi-calculator)
- [QA Sampling Blind-Spot Calculator](https://scorelineqa.com/tools/qa-sampling-calculator)

## License
MIT
