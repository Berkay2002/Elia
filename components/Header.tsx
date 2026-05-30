"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company } from "@/data/company";

const nav = [
  { href: "/tjanster", label: "Tjänster" },
  { href: "/omraden", label: "Områden" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Only the home page has a dark hero behind the header.
  const overHero = pathname === "/";
  // Transparent, light-on-dark treatment while sitting over the hero.
  const transparent = overHero && !scrolled;

  useEffect(() => {
    const sentinel = document.querySelector("[data-scroll-sentinel]");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: "0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      data-transparent={transparent}
      className={cn(
        "sticky top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300",
        transparent
          ? "border-b border-transparent bg-transparent text-ink-foreground"
          : "border-b border-border/70 bg-background/85 text-foreground backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-[max(1rem,env(safe-area-inset-left))] md:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${company.displayName} startsida`}>
          <Image
            src={company.assets.smallLogo}
            alt={company.displayName}
            width={40}
            height={40}
            className={cn(
              "size-9 rounded-md object-contain transition-[filter] duration-300",
              transparent && "brightness-0 invert",
            )}
            priority
          />
          <span className="text-[15px] font-semibold tracking-tight">{company.displayName}</span>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-7 text-sm font-medium transition-colors lg:flex",
            transparent ? "text-ink-foreground/80" : "text-muted-foreground",
          )}
          aria-label="Huvudnavigation"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors",
                transparent ? "hover:text-ink-foreground" : "hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant={transparent ? "secondary" : "default"} className="hidden sm:inline-flex">
            <Link href="/kontakt">Begär offert</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant={transparent ? "secondary" : "outline"}
                size="icon"
                className="lg:hidden"
                aria-label="Öppna meny"
              >
                <List weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>{company.displayName}</SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-4" aria-label="Mobil navigation">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4">
                  <Link href="/kontakt" onClick={() => setOpen(false)}>
                    Begär offert
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
