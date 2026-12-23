"use client";

import { useId, useState } from "react";
import { CaretDown } from "@phosphor-icons/react";

export function AreaList({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button type="button" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center justify-between rounded-lg border border-stone-300 px-4 text-sm font-medium sm:hidden">
        {open ? "Dölj områden" : "Visa områdeslistan"}
        <CaretDown className={open ? "rotate-180" : ""} />
      </button>
      <ul id={id} className={`grid-cols-2 gap-x-3 sm:grid sm:grid-cols-4 ${open ? "grid max-sm:mt-3" : "hidden"}`}>
        {children}
      </ul>
    </div>
  );
}
