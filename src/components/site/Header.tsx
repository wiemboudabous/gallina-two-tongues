import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { GinghamStrip, LocLink } from "@/components/site/ui";
import { images } from "@/lib/images";
import { pageFromPath, pageKeys, routes, useLocale } from "@/lib/i18n";

export function Header() {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const other = locale === "fr" ? "ar" : "fr";
  const otherPath = routes[pageFromPath(pathname)][other];

  const languageLink = (
    <Link
      to={otherPath}
      lang={other}
      aria-label={t.common.otherLanguageLabel}
      onClick={() => setOpen(false)}
      className="inline-flex min-h-10 items-center rounded-full border-2 border-ink bg-background px-4 text-sm font-bold text-foreground"
    >
      {t.common.otherLanguage}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <LocLink page="home" className="shrink-0" onClick={() => setOpen(false)}>
          <img src={images.logo} alt="Gallina" width={600} height={355} className="h-12 w-auto sm:h-14" />
        </LocLink>

        <nav aria-label={t.common.mainNav} className="hidden items-center gap-1 xl:flex">
          {pageKeys.map((key) => (
            <LocLink
              key={key}
              page={key}
              className="rounded-full px-3 py-2 text-sm font-bold whitespace-nowrap hover:bg-background/15"
              activeClassName="bg-background text-foreground hover:bg-background"
            >
              {t.nav[key]}
            </LocLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {languageLink}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink bg-brand-orange text-brand-orange-foreground xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.common.closeMenu : t.common.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label={t.common.mainNav} className="border-t-2 border-ink bg-background text-foreground xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
            {pageKeys.map((key) => (
              <li key={key}>
                <LocLink
                  page={key}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg font-bold"
                  activeClassName="bg-primary text-primary-foreground"
                >
                  {t.nav[key]}
                </LocLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <GinghamStrip className="h-2" />
    </header>
  );
}
