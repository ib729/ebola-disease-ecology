import { SiteHeader } from "@/components/SiteHeader";

interface PageShellProps {
  children?: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="page-shell max-w-[72rem] mx-auto px-[var(--page-gutter)]">
      <SiteHeader />
      {children}
    </div>
  );
}
