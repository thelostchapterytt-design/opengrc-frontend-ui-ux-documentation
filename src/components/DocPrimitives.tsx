import type { ReactNode } from 'react';

export type BadgeVariant = 'green' | 'blue' | 'amber' | 'red' | 'gray';

const BADGE_STYLES: Record<BadgeVariant, string> = {
  green: 'bg-[#ECF7F1] text-[#0C6842] border-[#CBE7D8]',
  blue: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#CFE0FB]',
  amber: 'bg-[#FFF7E6] text-[#9A5B00] border-[#F4DEB3]',
  red: 'bg-[#FEF3F2] text-[#B42318] border-[#F6CFCB]',
  gray: 'bg-[#F3F5F4] text-[#47544D] border-[#DCE2DE]',
};

export function StatusTag({
  children,
  variant = 'gray',
  mono = false,
  wrap = false,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  mono?: boolean;
  wrap?: boolean;
}) {
  return (
    <span
      className={`inline-block rounded-[4px] border px-2 py-[3px] text-[11px] font-medium leading-[1.35] ${
        wrap ? 'whitespace-normal text-left' : 'whitespace-nowrap'
      } ${mono ? 'font-mono' : 'font-sans'} ${BADGE_STYLES[variant]}`}
    >
      {children}
    </span>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[4px] bg-[#F2F5F3] px-[5px] py-[1px] font-mono text-[12px] text-[#141F1A]">
      {children}
    </code>
  );
}

export function SectionHeader({
  id,
  number,
  title,
  lead,
}: {
  id: string;
  number: string;
  title: string;
  lead?: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-[#E0E7E3] pt-11 first:border-t-0 first:pt-0"
    >
      <div className="mb-1.5 font-mono text-[11px] font-medium tracking-[0.09em] text-[#118253]">
        SECTION {number}
      </div>
      <h2 className="text-[23px] font-bold leading-[1.24] tracking-[-0.02em] text-[#141F1A] sm:text-[26px]">
        {title}
      </h2>
      {lead ? (
        <p className="mt-3.5 max-w-[70ch] text-[15px] leading-[1.72] text-[#4A5952] sm:text-[16px]">
          {lead}
        </p>
      ) : null}
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-8 mb-3.5 text-[16.5px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#141F1A]">
      {children}
    </h3>
  );
}

export function Callout({
  title,
  children,
  tone = 'green',
}: {
  title?: string;
  children: ReactNode;
  tone?: 'green' | 'amber' | 'neutral';
}) {
  const styles = {
    green: 'bg-[#F4FAF7] border-[#D7ECE0] text-[#354B40]',
    amber: 'bg-[#FFFBEB] border-[#F3DFB1] text-[#784A0A]',
    neutral: 'bg-[#F8FAF9] border-[#E5EAE7] text-[#52615A]',
  };

  const titleStyles = {
    green: 'text-[#141F1A]',
    amber: 'text-[#7A4900]',
    neutral: 'text-[#141F1A]',
  };

  return (
    <div className={`print-avoid-break my-5 rounded-[6px] border px-4 py-3.5 text-[13.5px] leading-[1.65] ${styles[tone]}`}>
      {title ? <span className={`font-semibold ${titleStyles[tone]}`}>{title}: </span> : null}
      {children}
    </div>
  );
}

export function DocTable({
  headers,
  children,
  compact = false,
}: {
  headers: string[];
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="my-5 overflow-x-auto rounded-[4px] border border-[#DCE3DF] lg:overflow-x-visible print:overflow-visible print:rounded-none print:border-x-0">
      <table
        className={`w-full border-collapse text-left ${
          compact
            ? 'text-[12.5px] leading-[1.45] sm:text-[13px] [&_td]:px-2 [&_td]:py-2.5 sm:[&_td]:px-2.5 [&_th]:px-2 [&_th]:py-2.5 sm:[&_th]:px-2.5'
            : 'text-[13.5px] leading-[1.6] [&_td]:px-3 [&_td]:py-2.5 sm:[&_td]:px-3.5 sm:[&_td]:py-3 [&_th]:px-3 [&_th]:py-2.5 sm:[&_th]:px-3.5'
        }`}
      >
        <thead>
          <tr className="border-b border-[#CFDAD3] bg-[#F3F6F4]">
            {headers.map((header) => (
              <th
                key={header}
                className="font-mono text-[10.5px] font-medium uppercase tracking-[0.05em] text-[#35443D]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5EAE7] text-[#4A5952]">{children}</tbody>
      </table>
    </div>
  );
}

export function Td({
  children,
  className = '',
  strong = false,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <td
      className={`align-top break-words ${strong ? 'font-semibold text-[#141F1A]' : ''} ${className}`}
    >
      {children}
    </td>
  );
}
