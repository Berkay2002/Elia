import { Breadcrumbs } from "@/components/Breadcrumbs";

type PageHeaderProps = {
  crumbs: Array<{ name: string; path: string }>;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  /** Photo beside the text, below it on phones. Without one, the lead stands beside the title. */
  visual?: React.ReactNode;
};

export function PageHeader({ crumbs, title, lead, children, visual }: PageHeaderProps) {
  const text = (
    <div className="min-w-0">
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
  return (
    <header className="site-width pt-5 pb-7 sm:pt-8 sm:pb-10 lg:pb-12">
      <Breadcrumbs items={crumbs} />
      {visual ? (
        <div className="grid grid-cols-1 gap-x-[5vw] gap-y-7 sm:mt-8 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <h1 className="page-title mb-4 sm:mb-5">{title}</h1>
            {text}
          </div>
          <div className="min-w-0">{visual}</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:mt-8 lg:mt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-x-[6vw]">
          <h1 className="page-title">{title}</h1>
          <div className="min-w-0 lg:self-end">{text}</div>
        </div>
      )}
    </header>
  );
}
