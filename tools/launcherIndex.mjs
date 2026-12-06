import { playerNotes } from '../app/lib/launcherState.cjs';

const tag = /^dfo-(?:0412-v13\.12|1311-v13\.11)\.(\d+)$/;
const versionOf = (r) => r.tag_name.split('-v')[1];

export function launcherIndex(rows) {
  const unique = new Map();
  for (const r of rows) {
    if (!r.draft && !r.prerelease && tag.test(r.tag_name)) unique.set(r.tag_name, r);
  }
  const records = [...unique.values()].sort((a, b) => versionOf(b).localeCompare(versionOf(a), 'en', { numeric: true })).map(r => ({
    tag_name: r.tag_name, name: r.name, html_url: r.html_url, published_at: r.published_at,
    body: r.tag_name === 'dfo-0412-v13.12.1' ? r.release_body ?? r.body ?? '' : r.body ?? r.release_body ?? '',
    assets: r.tag_name.startsWith('dfo-0412-') ? (r.assets ?? []).map(({ id, name, size, digest, browser_download_url }) =>
      ({ id, name, size, digest, browser_download_url })) : [],
  }));
  // The shipped 13.12.1 shell only displays rows bearing a 04.12 tag.
  // Include its earlier notes as headings until that shell is updated.
  for (const r of records) {
    if (r.tag_name.startsWith('dfo-1311-')) {
      r.body = playerNotes(r.body).replace(/<details\b[^>]*>[\s\S]*?<\/details>/gi, '').trim();
    } else {
      r.release_body = playerNotes(r.body);
    }
  }
  const first = records.find(r => r.tag_name === 'dfo-0412-v13.12.1');
  if (first) {
    const archive = records.filter(r => r.tag_name.startsWith('dfo-1311-')).map(r => {
      const version = r.tag_name.split('-v')[1];
      const title = r.name.replace(/^(?:\d+\.\d+\.\d+\s*[-–—]\s*|DFO Test Build \d+\.\d+\.\d+$)/, '');
      const notes = r.body;
      return ['## ' + version + (title ? ' - ' + title : ''), notes].filter(Boolean).join('\n\n');
    });
    first.body = ['# ' + first.name, first.release_body, ...archive].join('\n\n');
  }
  return records;
}
