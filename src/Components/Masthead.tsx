import type { ReactNode } from "react";

type MastheadProps = {
  kicker: string;
  title: ReactNode;
  lead?: string;
};

export default function Masthead({ kicker, title, lead }: MastheadProps) {
  return (
    <header className="border-b border-[var(--line)]">
      <div className="shell py-14 md:py-20 lg:py-24">
        <p className="kicker">{kicker}</p>
        <h1 className="display mt-4 max-w-3xl text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {lead ? <p className="lede mt-6 max-w-2xl">{lead}</p> : null}
      </div>
    </header>
  );
}
