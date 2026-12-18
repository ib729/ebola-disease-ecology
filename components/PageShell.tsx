import { SiteHeader } from "@/components/SiteHeader";

interface PageShellProps {
  children?: React.ReactNode;
  id?: string;
}

export function PageShell({ children, id }: PageShellProps) {
  return (
    <div id={id}>
      <SiteHeader variant="ebola" />
      <div className="page-shell max-w-[72rem] mx-auto px-[var(--page-gutter)]">
        {children}
      </div>
    </div>
  );
}
