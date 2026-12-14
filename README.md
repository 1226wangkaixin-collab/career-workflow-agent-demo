# CareerAgent-DK Workflow Demo

An anonymised demonstration of a workflow adapted for student job searches in Denmark. It shows how employer posting verification, a review queue, JD access and a manually confirmed application event fit together.

## What was implemented

The local system uses Career-Ops as the upstream framework. The Danish adaptation includes employer-link verification in the review workflow, supplemental job metadata and archived JDs, application document access, and a Today dashboard with manual status changes. My work focused on adapting the workflow and data organisation to this job search. The upstream platform and its original agent capabilities are credited to Career-Ops. This repository makes no claim of an independently trained model or application outcome.

## Offline demonstration

Run `node demo.mjs` using Node.js 18+. A fictional source lookup deduplicates by employer requisition ID, separates unverified links, and uses a mock status event to show how a manually confirmed job moves out of the pending queue. It runs locally, opens no websites, and contains only fictional jobs, candidate evidence and status events. The demo is a small JavaScript illustration rather than a copy of the private Next.js workspace.

## Attribution and scope

Upstream: [Career-Ops](https://github.com/career-ops-hq/career-ops). The upstream MIT permission notice is included for attribution. Real records, source configuration, archived job descriptions, personal rules and documents are excluded.

## Implemented code excerpt: Daily Applications

[src/review-records.mjs](src/review-records.mjs) is adapted from the local Next.js Daily Applications data projection. It joins pipeline rows with archived reports and append-only application status events. It extracts structured fields and the job-description section, composes the review label and exposes the timestamp of a recorded manual application. The original binds to local tracker readers. This release injects those readers as interfaces so nothing consults a real data directory.

[src/posting-url.mjs](src/posting-url.mjs) is an actual Career-Ops helper, included with the upstream MIT notice. It handles URL destinations inside tracker Markdown, including escaped characters and balanced parentheses. The review adapter rejects unexpected schemes, embedded credentials and malformed links before exposing a destination. That check validates representation and scheme. Employer-side open-state verification remains a separate stage in the actual workflow.

```mermaid
flowchart LR
    A[Source discovery] --> B[Official posting and duplicate checks]
    B --> C[Pipeline tracker]
    D[Archived reports and job descriptions] --> E[Daily Applications projection]
    C --> E
    F[Manual status event log] --> E
    E --> G[Review interface]
```

Run `node review-example.mjs` on Node.js 18+. It uses synthetic tracker records to exercise report extraction, canonical URL handling, and event timestamp resolution. The dependency-free sample asserts the expected values. The actual Next.js frontend and private data integrations are excluded. This path does not generate an application, call an LLM or send a request.
