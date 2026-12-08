import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { images } from "@/lib/images";
import { routes, useLocale, type PageKey } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-center text-base font-bold shadow-pop-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring [&_svg]:size-5 [&_svg]:shrink-0";

export const btn = {
  red: cn(btnBase, "bg-primary text-primary-foreground"),
  orange: cn(btnBase, "bg-brand-orange text-brand-orange-foreground"),
  white: cn(btnBase, "bg-background text-foreground"),
  whatsapp: cn(btnBase, "bg-whatsapp text-primary-foreground"),
};

export function LocLink({
  page,
  className,
  children,
  onClick,
  activeClassName,
}: {
  page: PageKey;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  activeClassName?: string;
}) {
  const { locale } = useLocale();
  return (
    <Link
      to={routes[page][locale]}
      className={className}
      activeOptions={{ exact: true }}
      {...(activeClassName ? { activeProps: { className: activeClassName } } : {})}
      {...(onClick ? { onClick } : {})}
    >
      {children}
    </Link>
  );
}

export function WhatsAppButton({
  message,
  children,
  className,
}: {
  message: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={cn(btn.whatsapp, className)}>
      <MessageCircle aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full bg-brand-orange px-4 py-1 text-sm font-bold uppercase tracking-wide text-brand-orange-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function GinghamStrip({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("bg-gingham-sm h-3.5 w-full", className)} />;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-4 text-3xl font-extrabold text-balance sm:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

export function Photo({
  src,
  alt,
  className,
  contain,
}: {
  src: string;
  alt: string;
  className?: string;
  contain?: boolean;
}) {
  return (
    <div
      className={cn(
        "aspect-[4/3] overflow-hidden rounded-3xl border-2 border-ink bg-cream shadow-pop",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={1200}
        height={900}
        className={cn("size-full", contain ? "object-contain p-5" : "object-cover")}
      />
    </div>
  );
}

/** Red banner at the top of every inner page, with the engraved hen from the packaging. */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <img
        src={images.hen}
        alt=""
        aria-hidden="true"
        width={900}
        height={923}
        className="pointer-events-none absolute -bottom-10 end-[-4rem] -z-10 h-[125%] w-auto max-w-none opacity-60 rtl:-scale-x-100 sm:end-0"
      />
      <Container className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold text-balance sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg font-medium sm:text-xl">{lead}</p>
        </div>
      </Container>
      <GinghamStrip />
    </section>
  );
}

/** Closing block of every page: a question and the two ways to reach GALLINA. */
export function ContactBand({ title, text, wholesale }: { title: string; text: string; wholesale?: boolean }) {
  const { t } = useLocale();
  return (
    <section className="bg-gingham py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-ink bg-background p-7 text-center shadow-pop sm:p-10">
          <h2 className="text-3xl font-extrabold text-balance sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{text}</p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton message={wholesale ? t.wa.wholesale : t.wa.individual}>
              {wholesale ? t.common.requestQuote : t.common.whatsapp}
            </WhatsAppButton>
            <LocLink page="contact" className={btn.red}>
              {t.common.contactGallina}
            </LocLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
