import { Breadcrumbs } from "@/components/Breadcrumbs";

type PageHeaderProps = {
  crumbs: Array<{ name: string; path: string }>;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  visual?: React.ReactNode;
};

export function PageHeader({ crumbs, title, lead, children, visual }: PageHeaderProps) {
  return (
    <header className="paper">
      <div className="site-width grid grid-cols-1 items-center gap-5 py-5 sm:gap-6 sm:py-12 lg:grid-cols-2 lg:gap-[5vw] lg:py-16">
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} />
          <h1 className="page-title sm:mt-7">{title}</h1>
          {lead && <p className="lead mt-3 sm:mt-5">{lead}</p>}
          {children}
        </div>
        {visual}
      </div>
    </header>
  );
}
