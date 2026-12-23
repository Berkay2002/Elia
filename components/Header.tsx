"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/QuoteLink";
import { usePathname } from "next/navigation";
import { ArrowUpRight, EnvelopeSimple, Phone } from "@phosphor-icons/react";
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

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop() {
      if (wide.matches) setOpen(false);
    }
    wide.addEventListener("change", closeOnDesktop);
    return () => wide.removeEventListener("change", closeOnDesktop);
  }, [open]);

  // Only the home page has a dark hero behind the header.
  const overHero = pathname === "/";
  const careers = isActive(pathname, "/jobb");
  const careerAction = pathname === "/jobb" ? (
    <Link href="#tjanster"><span className="sm:hidden">Jobb</span><span className="hidden sm:inline">Lediga jobb</span></Link>
  ) : (
    <Link href="#ansokan">Ansök</Link>
  );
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
        "sticky top-0 z-40 h-[var(--header-height)] border-b pt-[env(safe-area-inset-top)] transition-colors duration-300",
        transparent
          ? "border-white/20 bg-transparent text-white"
          : "border-border/70 bg-background/95 text-foreground shadow-sm shadow-black/[0.03] backdrop-blur-md",
      )}
    >
      <div className="site-width flex h-full items-center justify-between gap-2">
        <Link
          href="/"
          className="-ml-1.5 flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm sm:gap-2"
          aria-label={`${company.displayName} startsida`}
        >
          <Image
            src={company.assets.smallLogo}
            alt=""
            width={64}
            height={45}
            className={cn("h-auto w-10 sm:w-12", transparent && "brightness-0 invert")}
            priority
          />
          <span className="font-display text-[15px] font-bold tracking-tight max-[360px]:text-[13px] sm:text-lg">
            {company.displayName}
          </span>
        </Link>

        <nav
          className="hidden items-center text-sm font-medium lg:flex xl:gap-1"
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
                  "relative rounded-sm px-3 py-3 transition-colors",
                  // Sliding underline (grows on hover, locked open when active).
                  "after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100",
                  active && "after:scale-x-100",
                  transparent
                    ? active
                      ? "text-ink-foreground"
                      : "text-white/90 hover:text-white"
                    : active
                      ? "text-foreground"
                      : "text-foreground/75 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="-mr-2 flex items-center gap-0.5 sm:gap-1 lg:mr-0 lg:gap-3">
          <Button
            asChild
            variant="ghost"
            className={cn("hidden size-11 rounded-lg min-[360px]:inline-flex md:w-auto", transparent && "hover:bg-white/10 hover:text-white")}
          >
            <a href={company.phoneHref} aria-label={`Ring ${company.phone}`}>
              <Phone weight="bold" className="size-5 md:size-4" />
              <span className="hidden md:inline lg:hidden xl:inline">{company.phone}</span>
            </a>
          </Button>

          <Button
            asChild
            variant={transparent ? "outline" : "brand"}
            className={cn(
              "h-11 gap-3 rounded-lg px-3 sm:h-11 sm:px-5",
              transparent && "border-white/60 bg-transparent text-white hover:bg-white hover:text-ink",
            )}
          >
            {careers ? careerAction : <QuoteLink>
              <span className="sm:hidden">Offert</span>
              <span className="hidden sm:inline">Begär offert</span>
              <ArrowUpRight weight="bold" className="hidden sm:block" />
            </QuoteLink>}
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
              className="mobile-nav-sheet max-w-none data-[side=right]:h-dvh gap-0 bg-transparent p-0 shadow-none data-[side=right]:w-[92vw] data-[side=right]:border-0 data-[side=right]:sm:max-w-md"
            >
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  aria-label="Stäng meny"
                  className="mobile-nav-toggle absolute right-[max(1rem,env(safe-area-inset-right))] top-[calc(0.625rem+env(safe-area-inset-top))] z-10 size-11 rounded-full bg-stone-100 text-ink hover:bg-stone-200 hover:text-ink md:right-6"
                >
                  <MenuIcon open />
                </Button>
              </SheetClose>
              <div className="mobile-nav-panel flex h-full min-h-0 flex-col border-l bg-popover pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] shadow-xl">
                <div className="flex min-h-16 shrink-0 items-center gap-2 border-b border-border/70 py-3 pl-5 pr-16">
                  <Image
                    src={company.assets.smallLogo}
                    alt=""
                    width={64}
                    height={45}
                    className="h-auto w-10"
                  />
                  <SheetTitle className="font-heading text-base font-semibold tracking-tight">
                    {company.displayName}
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Huvudnavigation och kontaktuppgifter
                  </SheetDescription>
                </div>

                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-3">
                  <nav className="flex flex-col gap-1" aria-label="Mobilmeny">
                    {nav.map((item, i) => {
                      const active = isActive(pathname, item.href);
                      return (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            style={{ animationDelay: `${i * 22}ms` }}
                            className={cn(
                              "relative flex min-h-12 items-center justify-between rounded-lg px-4 py-2 text-lg font-medium transition-colors",
                              "duration-300 animate-in fade-in slide-in-from-right-3 fill-mode-both motion-reduce:animate-none",
                              "before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-brand before:transition-opacity",
                              active
                                ? "bg-muted text-foreground before:opacity-100"
                                : "text-foreground/75 before:opacity-0 hover:bg-muted/60 hover:text-foreground",
                            )}
                          >
                            {item.label}
                            <ArrowUpRight aria-hidden size={18} className="opacity-50" />
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </nav>

                  <div className="rounded-xl bg-[#f7f5ef] px-4 py-2">
                    <p className="sr-only">
                      Direktkontakt
                    </p>
                    <a
                      href={company.phoneHref}
                      className="flex items-center gap-3 rounded-lg py-2.5 transition-colors hover:text-brand"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand">
                        <Phone weight="fill" />
                      </span>
                      <span className="flex min-w-0 flex-col leading-tight wrap-anywhere">
                        <span className="text-xs text-muted-foreground">Ring oss</span>
                        <span className="font-medium">{company.phone}</span>
                      </span>
                    </a>
                    <a
                      href={company.emailHref}
                      className="flex items-center gap-3 rounded-lg py-2.5 transition-colors hover:text-brand"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand">
                        <EnvelopeSimple weight="fill" />
                      </span>
                      <span className="flex min-w-0 flex-col leading-tight wrap-anywhere">
                        <span className="text-xs text-muted-foreground">Mejla oss</span>
                        <span className="font-medium">{company.email}</span>
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3 border-t border-border/70 p-4">
                  <SheetClose asChild>
                    <Button asChild variant="brand" size="lg" className="h-12 w-full text-base">
                      {careers ? careerAction : <QuoteLink>Begär kostnadsfri offert</QuoteLink>}
                    </Button>
                  </SheetClose>
                  <p className="text-center text-xs text-stone-600 [@media(max-height:680px)]:hidden">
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
