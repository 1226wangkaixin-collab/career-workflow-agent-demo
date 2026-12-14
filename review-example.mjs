import assert from 'node:assert/strict';
import { projectReviewRecords } from './src/review-records.mjs';

const tracker = [
  { n: 1, company: 'Fictional Analytics', role: 'Reporting Student Assistant', status: 'Evaluated',
    url: '[Fictional careers](https://example.invalid/jobs/123)', score: '4.3/5' },
  { n: 2, company: 'Fictional Lab', role: 'Research Intern', status: 'Applied',
    appliedDate: '2026-01-03', url: 'https://example.invalid/jobs/124' },
];
const archive = new Map([[1, { content: `**Location:** Example City
**Hours:** 15 hours
**Match:** SQL coursework

## Job Description (archived verbatim)
Maintain synthetic reporting dashboards.

## Internal notes
This section belongs outside the displayed job description.
` }]]);
const changes = [{ num: 2, to: 'Applied', note: 'applied-at:2026-01-03T10:00:00Z' }];
const output = projectReviewRecords(tracker, { reportFor: app => archive.get(app.n), changes });
assert.equal(output[0].label, 'To Apply');
assert.equal(output[0].url, 'https://example.invalid/jobs/123');
assert.equal(output[0].jd, 'Maintain synthetic reporting dashboards.');
assert.equal(output[1].appliedAt, '2026-01-03T10:00:00Z');
console.log(JSON.stringify(output, null, 2));
