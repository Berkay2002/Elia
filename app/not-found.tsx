import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";

export default function NotFound() {
  return (
    <main className="paper grid min-h-[65svh] place-items-center px-5 py-16 text-center">
      <div>
        <p className="mb-5 font-mono text-lg text-[#866035]">404</p>
        <h1 className="page-title">Vi hittar inte sidan</h1>
        <p className="lead mx-auto mt-5">Länken kan vara gammal. Gå till startsidan eller se vilka arbeten vi utför.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <Link className="action-link" href="/">Till startsidan <ArrowUpRight /></Link>
          <Link className="text-link" href="/tjanster">Våra tjänster <ArrowUpRight /></Link>
        </div>
      </div>
    </main>
  );
}
