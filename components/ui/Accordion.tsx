import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  return (
    <details
      open={defaultOpen}
      className="group border-b border-outline-variant py-gutter-md"
    >
      <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface">
        <span className="font-body text-title-md">{title}</span>
        <ChevronDown
          className="w-5 h-5 shrink-0 transition-transform duration-150 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="pt-gutter-md font-body text-body-md text-on-surface-variant">
        {children}
      </div>
    </details>
  );
}

