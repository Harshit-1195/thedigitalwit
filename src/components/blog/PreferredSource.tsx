// "Add as a preferred source on Google": readers who choose it see more of our articles in
// Google Search's Top Stories. Google's link format: https://www.google.com/preferences/source?q=<domain>
const HREF = "https://www.google.com/preferences/source?q=thedigitalwit.com";

function GoogleG() {
  return (
    <svg aria-hidden width="22" height="22" viewBox="0 0 48 48" className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Compact pill, for the post header and blog index. */
export function PreferredSourceButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white px-4 py-2 font-display text-sm font-semibold text-ink shadow-sm transition hover:border-ink/30 hover:shadow ${className}`}
    >
      <GoogleG />
      <span>
        Add as a preferred source <span className="font-normal text-muted">on Google</span>
      </span>
    </a>
  );
}

/** End-of-article box explaining what it does. */
export function PreferredSourceCard({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Follow on Google" className={`glass flex flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${className}`}>
      <div>
        <p className="font-display text-lg font-bold tracking-[-0.01em]">See our articles first on Google</p>
        <p className="mt-1 text-sm text-muted">Add thedigitalwit as a preferred source, and Google shows more of our posts in Top Stories when you search.</p>
      </div>
      <PreferredSourceButton className="shrink-0" />
    </aside>
  );
}
