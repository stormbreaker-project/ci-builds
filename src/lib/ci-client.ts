// Shared client helpers for the CI dashboard pages.

export const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function timeAgo(iso?: string) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const s = Math.floor((Date.now() - d.getTime()) / 1000);
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60); if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60); if (h < 24) return `${h}h ago`;
  const dy = Math.floor(h / 24); if (dy < 30) return `${dy}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function dur(sec?: number) {
  if (sec == null) return '';
  const m = Math.floor(sec / 60), s = sec % 60;
  return m ? `${m}m ${s}s` : `${s}s`;
}

export const STATUS_LABELS: Record<string, string> = {
  success: 'Success', failed: 'Failed', running: 'Running', building: 'Building',
  queued: 'Queued', cancelled: 'Cancelled', unknown: 'Not built',
};

// Wires the <LogModal /> (must be in the DOM) and returns an opener function.
export function setupLogViewer() {
  const modal = document.getElementById('log-modal') as HTMLElement | null;
  const logTitle = document.getElementById('log-title');
  const logBody = document.getElementById('log-body');
  const logRaw = document.getElementById('log-raw') as HTMLAnchorElement | null;
  if (!modal || !logTitle || !logBody || !logRaw) return () => {};

  const close = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if ((e.target as HTMLElement).hasAttribute('data-close')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  return function openLog(url: string, id: string) {
    logTitle.textContent = id;
    logRaw.href = url;
    logBody.textContent = 'Loading…';
    modal.hidden = false;
    fetch(url, { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((t) => { logBody.textContent = t.trim() || '(empty log)'; logBody.scrollTop = logBody.scrollHeight; })
      .catch(() => { logBody.textContent = 'Could not load this log.'; });
  };
}
