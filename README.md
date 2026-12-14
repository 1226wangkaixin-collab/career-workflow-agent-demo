# CareerAgent-DK Workflow Demo

An anonymised demonstration of a workflow adapted for student job searches in Denmark. It shows how employer posting verification, a review queue, JD access and a manually confirmed application event fit together.

## What was implemented

The local system uses Career-Ops as the upstream framework. The Danish adaptation includes employer-link verification in the review workflow, supplemental job metadata and archived JDs, application document access, and a Today dashboard with manual status changes. My work focused on adapting the workflow and data organisation to this job search. The upstream platform and its original agent capabilities are credited to Career-Ops. This repository makes no claim of an independently trained model or application outcome.

## Offline demonstration

Run `node demo.mjs` using Node.js 18+. A fictional source lookup deduplicates by employer requisition ID, separates unverified links, and uses a mock status event to show how a manually confirmed job moves out of the pending queue. It runs locally, opens no websites, and contains only fictional jobs, candidate evidence and status events. The demo is a small JavaScript illustration rather than a copy of the private Next.js workspace.

## Attribution and scope

Upstream: [Career-Ops](https://github.com/career-ops-hq/career-ops). The upstream MIT permission notice is included for attribution. Real records, source configuration, archived job descriptions, personal rules and documents are excluded.
