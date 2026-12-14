import assert from 'node:assert/strict';

const leads = [
  { id: 'fictional-101', role: 'Analytics Student Assistant' },
  { id: 'fictional-101', role: 'Analytics Student Assistant' },
  { id: 'fictional-102', role: 'Data Research Intern' },
  { id: 'fictional-103', role: 'Automation Student Assistant' },
];
const fictionalCandidate = { evidence: ['SQL coursework', 'Python coursework'] };
const employerPostings = new Map([
  ['fictional-101', { url: 'https://example.invalid/careers/101', status: 'Open' }],
  ['fictional-103', { url: 'https://example.invalid/careers/103', status: 'Open' }],
]);
const confirmedEvents = [{ id: 'fictional-101', status: 'Applied' }];
const applied = new Set(confirmedEvents.map(event => event.id));
const unique = [...new Map(leads.map(lead => [lead.id, lead])).values()];
const outcome = unique.map(lead => {
  const posting = employerPostings.get(lead.id);
  const state = applied.has(lead.id) ? 'Applied' : posting ? 'To Apply' : 'Needs Manual Review';
  return { ...lead, officialUrl: posting?.url ?? null, state };
});

assert.equal(outcome.length, 3);
assert.equal(outcome.filter(job => job.state === 'To Apply').length, 1);
console.log(JSON.stringify({ fictionalCandidate, outcome }, null, 2));
