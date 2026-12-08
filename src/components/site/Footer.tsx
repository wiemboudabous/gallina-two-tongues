import { MapPin, MessageCircle, Phone } from "lucide-react";

import { Container, GinghamStrip, LocLink } from "@/components/site/ui";
import { images } from "@/lib/images";
import { pageKeys, useLocale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="bg-ink text-ink-foreground">
      <GinghamStrip />
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <img src={images.logo} alt="Gallina" loading="lazy" width={600} height={355} className="h-16 w-auto" />
          <p className="mt-4 max-w-xs text-ink-foreground/80">{t.footer.about}</p>
        </div>
        <nav aria-label={t.footer.navTitle}>
          <h2 className="text-lg font-extrabold text-brand-orange">{t.footer.navTitle}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {pageKeys.map((key) => (
              <li key={key}>
                <LocLink page={key} className="inline-block py-1 hover:underline">
                  {t.nav[key]}
                </LocLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-extrabold text-brand-orange">{t.footer.contactTitle}</h2>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-1 size-5 shrink-0" />
              <a href={site.phoneHref} dir="ltr" className="hover:underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle aria-hidden="true" className="mt-1 size-5 shrink-0" />
              <a
                href={whatsappLink(t.wa.individual)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {t.common.whatsapp} <span dir="ltr">{site.whatsappDisplay}</span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" />
              <span>{t.contact.addressValue}</span>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-ink-foreground/20">
        <Container className="flex flex-col gap-1 py-5 text-sm text-ink-foreground/70 sm:flex-row sm:justify-between">
          <p>
            © {t.contact.company}. {t.footer.rights}
          </p>
          <p>{t.footer.photosNote}</p>
        </Container>
      </div>
    </footer>
  );
}
