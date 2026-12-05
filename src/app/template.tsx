import type { ReactNode } from "react";

/** Soft page transition: templates remount on every navigation, so this CSS fade replays per route (no JS, no layout transform). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
