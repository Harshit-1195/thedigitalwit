import type { Metadata } from "next";
import type { ReactNode } from "react";

// The CMS is private: keep it out of search results (robots.txt also disallows /admin).
export const metadata: Metadata = {
  title: { default: "Blog CMS", template: "%s · Blog CMS" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="wrap py-10 sm:py-14">{children}</div>;
}
