import { postingHref, postingUrl } from './posting-url.mjs';

// Public, storage-agnostic adaptation of the local Daily Applications projection.
const labels = { New: 'New', Evaluated: 'To Apply', SKIP: 'Skipped', Discarded: 'Closed' };

export function projectReviewRecords(applications, { reportFor, changes }) {
  const timestamps = new Map();
  for (const change of changes) {
    if (change.to === 'Applied' && change.note.startsWith('applied-at:')) {
      timestamps.set(Number(change.num), change.note.slice('applied-at:'.length));
    }
  }

  return applications.map(app => {
    const report = reportFor(app)?.content ?? '';
    const field = name => report.match(new RegExp(`^\\*\\*${name}:\\*\\* (.+)$`, 'm'))?.[1]?.trim() ?? '';
    const jd = report.match(/^## Job Description[^\n]*\n([\s\S]*?)(?=^#{1,2} |(?![\s\S]))/m)?.[1]?.trim() ?? '';
    return {
      id: app.n, company: app.company, role: app.role,
      label: labels[app.status] ?? app.status,
      location: field('Location') || app.location || '',
      posted: field('Posted'), deadline: field('Deadline') || app.closesAt || '',
      hours: field('Hours'), fit: app.score, reason: field('Match') || app.notes || '',
      appliedAt: app.appliedDate ? timestamps.get(Number(app.n)) ?? '' : '',
      url: postingUrl(postingHref(app.applyLink || app.url)), jd,
    };
  });
}
