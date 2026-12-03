import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders a post's Markdown with the site's styles. Used by public posts and the editor preview.
// Raw HTML in the Markdown is not rendered (react-markdown's default), so a post can't inject scripts.
//
// Link labels for Google's link attributes: give a link the title "sponsored", "ugc" or "nofollow",
//   [Tool name](https://example.com "sponsored")
// and it gets that rel value instead of showing a tooltip. Google asks for rel="sponsored" on paid
// or affiliate links.

const REL_TITLES = new Set(["sponsored", "ugc", "nofollow"]);

const components: Components = {
  // The post title is the page's only H1, so a "#" in the body becomes a section heading.
  h1: ({ node: _n, ...p }) => <h2 className="mt-16 mb-5 text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.18] font-extrabold tracking-[-0.02em]" {...p} />,
  h2: ({ node: _n, ...p }) => <h2 className="mt-16 mb-5 text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.18] font-extrabold tracking-[-0.02em]" {...p} />,
  h3: ({ node: _n, ...p }) => <h3 className="mt-10 mb-3 font-display text-[1.3rem] leading-snug font-bold tracking-[-0.01em]" {...p} />,
  h4: ({ node: _n, ...p }) => <h4 className="mt-8 mb-2 font-display text-lg leading-snug font-bold tracking-[-0.01em]" {...p} />,
  p: ({ node: _n, ...p }) => <p className="my-5" {...p} />,
  a: ({ node: _n, href = "", title, children }) => {
    const cls = "font-semibold text-accent-strong underline underline-offset-4 hover:text-accent";
    if (href.startsWith("/") || href.startsWith("#"))
      return (
        <Link href={href} className={cls} title={title}>
          {children}
        </Link>
      );
    const tag = title?.toLowerCase();
    const rel = ["noopener", "noreferrer", ...(tag && REL_TITLES.has(tag) ? [tag] : [])].join(" ");
    return (
      <a href={href} className={cls} target="_blank" rel={rel} title={tag && REL_TITLES.has(tag) ? undefined : title}>
        {children}
      </a>
    );
  },
  ul: ({ node: _n, ...p }) => <ul className="list-square my-5 space-y-2 pl-5" {...p} />,
  ol: ({ node: _n, ...p }) => <ol className="my-5 list-decimal space-y-2 pl-5 marker:font-display marker:font-semibold marker:text-accent" {...p} />,
  strong: ({ node: _n, ...p }) => <strong className="font-semibold text-ink" {...p} />,
  blockquote: ({ node: _n, ...p }) => (
    <blockquote className="my-6 rounded-2xl border-l-4 border-accent bg-accent-soft/85 px-5 py-1 font-display font-semibold backdrop-blur [&>p]:my-3" {...p} />
  ),
  hr: () => <hr className="my-12 border-line" />,
  code: ({ node: _n, className, ...p }) =>
    className ? <code className={`${className} font-mono text-sm`} {...p} /> : <code className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[0.9em]" {...p} />,
  pre: ({ node: _n, ...p }) => <pre className="my-6 overflow-x-auto rounded-2xl bg-ink p-5 text-white" {...p} />,
  img: ({ node: _n, src, alt, title }) => (
    // Plain <img>: post images can come from any https host, which next/image would need listed in config.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} title={title} loading="lazy" decoding="async" className="my-8 h-auto w-full rounded-2xl" />
  ),
  table: ({ node: _n, ...p }) => (
    <div className="glass my-8 overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[28rem] border-collapse text-sm tabular-nums" {...p} />
    </div>
  ),
  th: ({ node: _n, ...p }) => <th className="border-b-2 border-ink px-4 py-3 text-left font-display font-semibold" {...p} />,
  td: ({ node: _n, ...p }) => <td className="border-b border-line px-4 py-3" {...p} />,
};

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
