"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnvelopeSimple, Phone } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company } from "@/data/company";

const nav = [
  { href: "/tjanster", label: "Tjänster" },
  { href: "/projekt", label: "Projekt" },
  { href: "/omraden", label: "Områden" },
  { href: "/jobb", label: "Jobb" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon({ open = false }: { open?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("menu-icon", open && "is-open")}>
      <span />
      <span />
      <span />
    </span>
  );
}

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
          ? "border-b-0 bg-transparent text-ink-foreground"
          : "border-b border-border/70 bg-background/85 text-foreground shadow-sm shadow-black/[0.03] backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-[max(1rem,env(safe-area-inset-left))] sm:gap-6 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${company.displayName} startsida`}
        >
          <Image
            src={company.assets.smallLogo}
            alt={company.displayName}
            width={40}
            height={40}
            className="size-9 rounded-md object-contain"
            priority
          />
          <span className="text-[15px] font-semibold tracking-tight">
            {company.displayName}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 text-sm font-medium lg:flex"
          aria-label="Huvudnavigation"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 transition-colors",
                  // Sliding underline (grows on hover, locked open when active).
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100",
                  active && "after:scale-x-100",
                  transparent
                    ? active
                      ? "text-ink-foreground"
                      : "text-ink-foreground/70 hover:text-ink-foreground"
                    : active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant={transparent ? "secondary" : "ghost"}
            className="hidden md:inline-flex"
          >
            <a href={company.phoneHref} aria-label={`Ring ${company.phone}`}>
              <Phone weight="fill" />
              <span className="hidden xl:inline">{company.phone}</span>
            </a>
          </Button>

          {/* Inherit the navbar color on both the dark hero and light pages. */}
          <Button
            asChild
            variant="ghost"
            className="h-11 bg-transparent px-3 text-inherit hover:bg-transparent hover:text-inherit hover:opacity-70 sm:px-5"
          >
            <Link href="/kontakt">
              <span className="sm:hidden">Offert</span>
              <span className="hidden sm:inline">Begär offert</span>
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-11 bg-transparent text-inherit hover:bg-transparent hover:text-inherit hover:opacity-70 aria-expanded:bg-transparent aria-expanded:text-inherit lg:hidden"
                aria-label="Öppna meny"
              >
                <MenuIcon open={open} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="mobile-nav-sheet max-w-none gap-0 bg-transparent p-0 shadow-none data-[side=right]:w-[92vw] data-[side=right]:border-0 data-[side=right]:sm:max-w-md"
            >
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  aria-label="Stäng meny"
                  className="mobile-nav-toggle absolute right-4 top-[calc(0.625rem+env(safe-area-inset-top))] z-10 size-11 bg-transparent text-white mix-blend-difference hover:bg-transparent hover:text-white md:right-6"
                >
                  <MenuIcon open />
                </Button>
              </SheetClose>
              <div className="mobile-nav-panel flex h-full min-h-0 flex-col border-l bg-popover shadow-xl">
              <div className="flex items-center gap-2.5 border-b border-border/70 py-5 pl-6 pr-16">
                <Image
                  src={company.assets.smallLogo}
                  alt=""
                  width={36}
                  height={36}
                  className="size-8 rounded-md object-contain"
                />
                <SheetTitle className="font-heading text-base font-semibold tracking-tight">
                  {company.displayName}
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Huvudnavigation och kontaktuppgifter
                </SheetDescription>
              </div>

              <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-5">
                <nav className="flex flex-col gap-1" aria-label="Mobil navigation">
                  {nav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          style={{ animationDelay: `${i * 45}ms` }}
                          className={cn(
                            "relative rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                            "duration-300 animate-in fade-in slide-in-from-right-3 fill-mode-both motion-reduce:animate-none",
                            "before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-brand before:transition-opacity",
                            active
                              ? "bg-muted text-foreground before:opacity-100"
                              : "text-muted-foreground before:opacity-0 hover:bg-muted/60 hover:text-foreground",
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>

                <div className="rounded-2xl bg-muted/50 p-4">
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Direktkontakt
                  </p>
                  <a
                    href={company.phoneHref}
                    className="flex items-center gap-3 rounded-lg py-2.5 transition-colors hover:text-brand"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full bg-background text-brand">
                      <Phone weight="fill" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs text-muted-foreground">Ring oss</span>
                      <span className="font-medium">{company.phone}</span>
                    </span>
                  </a>
                  <a
                    href={company.emailHref}
                    className="flex items-center gap-3 rounded-lg py-2.5 transition-colors hover:text-brand"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full bg-background text-brand">
                      <EnvelopeSimple weight="fill" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs text-muted-foreground">Maila oss</span>
                      <span className="font-medium">{company.email}</span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-border/70 p-4">
                <SheetClose asChild>
                  <Button asChild variant="brand" size="lg" className="h-12 w-full text-base">
                    <Link href="/kontakt">Begär kostnadsfri offert</Link>
                  </Button>
                </SheetClose>
                <p className="text-center text-xs text-muted-foreground">
                  {company.legalName} · Org.nr {company.orgNumber}
                </p>
              </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
