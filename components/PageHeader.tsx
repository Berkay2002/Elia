import { Breadcrumbs } from "@/components/Breadcrumbs";

type PageHeaderProps = {
  crumbs: Array<{ name: string; path: string }>;
  title: string;
  lead?: string;
};

export function PageHeader({ crumbs, title, lead }: PageHeaderProps) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-8 md:px-6 md:pb-16 md:pt-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{lead}</p>
        ) : null}
      </div>
    </header>
  );
}
