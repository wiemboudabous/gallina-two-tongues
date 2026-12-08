import { useState, type FormEvent } from "react";

import {
  btn,
  ContactBand,
  Container,
  Eyebrow,
  GinghamStrip,
  LocLink,
  PageHero,
  Photo,
  SectionHeading,
  WhatsAppButton,
} from "@/components/site/ui";
import { images } from "@/lib/images";
import { useLocale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

const farmPhotos = [images.cages, images.building, images.aisle, images.aisle, images.feeding, images.collection];
const techPhotos = [
  images.feeding,
  images.drinking,
  images.ventilation,
  images.aisle,
  images.collection,
  images.transport,
  images.sorting,
];
const productPhotos = [
  { src: images.cartonRed, contain: true },
  { src: images.cartonGreen, contain: true },
  { src: images.whiteEggs, contain: false },
  { src: images.brownEggs, contain: false },
  { src: images.calibres, contain: false },
  { src: images.tray, contain: false },
];

function Rows({ items, photos, label }: { items: { title: string; text: string }[]; photos: string[]; label?: string }) {
  return (
    <section className="py-14 sm:py-20">
      <Container className="space-y-14 sm:space-y-20">
        {items.map((item, i) => (
          <div key={item.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <Photo src={photos[i] ?? images.cages} alt={item.title} className={i % 2 === 1 ? "md:order-2" : ""} />
            <div>
              {label ? (
                <Eyebrow>
                  {label} {i + 1}
                </Eyebrow>
              ) : null}
              <h2 className="mt-4 text-2xl font-extrabold text-balance sm:text-3xl">{item.title}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function ProductGrid({ limit }: { limit?: number }) {
  const { t } = useLocale();
  const items = limit ? t.products.items.slice(0, limit) : t.products.items;
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const photo = productPhotos[i];
        return (
          <article key={item.name} className="flex flex-col">
            <Photo src={photo?.src ?? images.whiteEggs} alt={item.name} contain={photo?.contain ?? false} />
            <h3 className="mt-6 text-xl font-extrabold">{item.name}</h3>
            <p className="mt-2 text-muted-foreground">{item.desc}</p>
            <p className="mt-3 font-medium">
              <span className="font-bold text-primary">{t.products.packagingLabel} : </span>
              {item.pack}
            </p>
            <div className="mt-5 flex grow items-end">
              <WhatsAppButton message={t.wa.product + item.name} className="w-full">
                {t.common.contactForProduct}
              </WhatsAppButton>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function HomePage() {
  const { t } = useLocale();
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={images.hen}
          alt=""
          aria-hidden="true"
          width={900}
          height={923}
          className="pointer-events-none absolute bottom-0 end-[-6rem] -z-10 h-[70%] w-auto max-w-none opacity-70 rtl:-scale-x-100 lg:end-0 lg:h-[115%]"
        />
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <img src={images.logo} alt="Gallina" width={600} height={355} className="h-24 w-auto sm:h-32" />
            <Eyebrow className="mt-6">{t.common.freshEggs}</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold text-balance sm:text-5xl">{t.home.slogan}</h1>
            <p className="mt-5 text-xl font-semibold">{t.home.text}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <LocLink page="products" className={btn.orange}>
                {t.common.discoverProducts}
              </LocLink>
              <LocLink page="contact" className={btn.white}>
                {t.common.contactGallina}
              </LocLink>
            </div>
          </div>
          <div className="mx-auto aspect-[5/6] w-full max-w-md rounded-[50%] border-8 border-brand-orange bg-background p-6 shadow-pop">
            <img
              src={images.cartonRed}
              alt={t.products.items[0]?.name ?? "Gallina"}
              fetchPriority="high"
              width={1000}
              height={814}
              className="size-full -rotate-3 object-contain"
            />
          </div>
        </Container>
        <GinghamStrip />
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow={t.home.productsEyebrow} title={t.home.productsTitle} lead={t.home.productsLead} />
          <div className="mt-10">
            <ProductGrid limit={3} />
          </div>
          <div className="mt-10">
            <LocLink page="products" className={btn.red}>
              {t.common.discoverProducts}
            </LocLink>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Photo src={images.cages} alt={t.home.farmTitle} />
          <div>
            <SectionHeading eyebrow={t.home.farmEyebrow} title={t.home.farmTitle} lead={t.home.farmText} />
            <LocLink page="farm" className={`${btn.red} mt-7`}>
              {t.common.learnMore}
            </LocLink>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow={t.home.techEyebrow} title={t.home.techTitle} lead={t.home.techLead} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.techItems.map((item, i) => (
              <li key={item.title} className="rounded-3xl border-2 border-ink bg-background p-6 shadow-pop-sm">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
          <LocLink page="tech" className={`${btn.orange} mt-10`}>
            {t.common.learnMore}
          </LocLink>
        </Container>
      </section>

      <section className="bg-ink py-14 text-ink-foreground sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>{t.home.prosEyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-balance sm:text-4xl">{t.home.prosTitle}</h2>
            <p className="mt-4 text-lg text-ink-foreground/85">{t.home.prosText}</p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton message={t.wa.wholesale}>{t.common.requestQuote}</WhatsAppButton>
              <LocLink page="pros" className={btn.white}>
                {t.home.prosButton}
              </LocLink>
            </div>
          </div>
          <Photo src={images.pros} alt={t.home.prosTitle} className="shadow-none" />
        </Container>
      </section>

      <ContactBand title={t.home.ctaTitle} text={t.home.ctaText} />
    </main>
  );
}

export function FarmPage() {
  const { t } = useLocale();
  return (
    <main>
      <PageHero eyebrow={t.farm.eyebrow} title={t.farm.title} lead={t.farm.lead} />
      <Rows items={t.farm.sections} photos={farmPhotos} />
      <ContactBand title={t.farm.noteTitle} text={t.farm.note} />
    </main>
  );
}

export function TechPage() {
  const { t } = useLocale();
  return (
    <main>
      <PageHero eyebrow={t.tech.eyebrow} title={t.tech.title} lead={t.tech.lead} />
      <Rows items={t.tech.steps} photos={techPhotos} label={t.tech.stepLabel} />
      <ContactBand title={t.tech.noteTitle} text={t.tech.note} />
    </main>
  );
}

export function ProductsPage() {
  const { t } = useLocale();
  return (
    <main>
      <PageHero eyebrow={t.products.eyebrow} title={t.products.title} lead={t.products.lead} />
      <section className="py-14 sm:py-20">
        <Container>
          <ProductGrid />
        </Container>
      </section>
      <ContactBand title={t.products.noteTitle} text={t.products.note} />
    </main>
  );
}

export function QualityPage() {
  const { t } = useLocale();
  return (
    <main>
      <PageHero eyebrow={t.quality.eyebrow} title={t.quality.title} lead={t.quality.lead} />
      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-6">
            <Photo src={images.quality} alt={t.quality.title} />
            <div className="rounded-3xl border-2 border-ink bg-brand-orange p-6 text-brand-orange-foreground shadow-pop-sm">
              <h2 className="text-xl font-extrabold">{t.quality.adviceTitle}</h2>
              <p className="mt-2 font-medium">{t.quality.advice}</p>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {t.quality.items.map((item, i) => (
              <li key={item.title} className="rounded-3xl border-2 border-ink bg-background p-6 shadow-pop-sm">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <h2 className="mt-4 text-lg font-extrabold">{item.title}</h2>
                <p className="mt-2 text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactBand title={t.quality.noteTitle} text={t.quality.note} />
    </main>
  );
}

export function ProsPage() {
  const { t } = useLocale();
  return (
    <main>
      <PageHero eyebrow={t.pros.eyebrow} title={t.pros.title} lead={t.pros.lead} />
      <section className="py-14 sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">{t.pros.audiencesTitle}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-4">
              {t.pros.audiences.map((a) => (
                <li key={a} className="rounded-2xl border-2 border-ink bg-cream px-4 py-4 text-center text-lg font-bold">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <Photo src={images.pros} alt={t.pros.title} />
        </Container>
      </section>
      <section className="bg-cream py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold">{t.pros.supplyTitle}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {t.pros.supply.map((s) => (
              <li key={s.title} className="rounded-3xl border-2 border-ink bg-background p-6 shadow-pop-sm">
                <h3 className="text-xl font-extrabold text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactBand title={t.pros.quoteTitle} text={t.pros.quoteText} wholesale />
    </main>
  );
}

export function buildFormMessage(input: { name: string; phone: string; profile: string; message: string }): string {
  return `${input.message.trim()}\n\n${input.name.trim()} (${input.profile})\n${input.phone.trim()}`;
}

function ContactForm() {
  const { t } = useLocale();
  const f = t.contact.form;
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const field = "mt-2 w-full rounded-xl border-2 border-input bg-background px-4 py-3 text-base focus-visible:border-primary focus-visible:outline-hidden";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const profile = data.get("profile") === "pro" ? f.professional : f.individual;
    const found: string[] = [];
    if (name.length < 2 || name.length > 100) found.push(f.nameError);
    if (!/^[+\d][\d\s.-]{6,19}$/.test(phone)) found.push(f.phoneError);
    if (message.length < 10 || message.length > 1000) found.push(f.messageError);
    setErrors(found);
    if (found.length > 0) return;
    window.open(whatsappLink(buildFormMessage({ name, phone, profile, message })), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border-2 border-ink bg-background p-6 shadow-pop sm:p-8">
      <h2 className="text-2xl font-extrabold">{f.title}</h2>
      <p className="mt-2 text-muted-foreground">{f.intro}</p>
      <label className="mt-6 block font-bold">
        {f.name}
        <input name="name" type="text" autoComplete="name" maxLength={100} className={field} />
      </label>
      <label className="mt-4 block font-bold">
        {f.phone}
        <input name="phone" type="tel" autoComplete="tel" maxLength={20} dir="ltr" className={field} />
      </label>
      <label className="mt-4 block font-bold">
        {f.profile}
        <select name="profile" className={field} defaultValue="individual">
          <option value="individual">{f.individual}</option>
          <option value="pro">{f.professional}</option>
        </select>
      </label>
      <label className="mt-4 block font-bold">
        {f.message}
        <textarea name="message" rows={5} maxLength={1000} className={field} />
      </label>
      {errors.length > 0 ? (
        <ul role="alert" className="mt-4 space-y-1 font-medium text-destructive">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      ) : null}
      {sent ? (
        <p role="status" className="mt-4 font-medium">
          {f.opened}
        </p>
      ) : null}
      <button type="submit" className={`${btn.whatsapp} mt-6 w-full cursor-pointer`}>
        {f.send}
      </button>
    </form>
  );
}

export function ContactPage() {
  const { t } = useLocale();
  const c = t.contact;
  const rows = [
    { label: c.phone, value: site.phoneDisplay, href: site.phoneHref, ltr: true },
    { label: c.whatsapp, value: site.whatsappDisplay, href: whatsappLink(t.wa.individual), ltr: true },
    { label: c.fax, value: site.faxDisplay, ltr: true },
    ...(site.email ? [{ label: c.email, value: site.email, href: `mailto:${site.email}`, ltr: true }] : []),
    { label: c.address, value: `${c.company}, ${c.addressValue}`, ltr: false },
  ];
  return (
    <main>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <dl className="space-y-4">
              {rows.map((row) => (
                <div key={row.label} className="rounded-2xl border-2 border-ink bg-cream px-5 py-4">
                  <dt className="text-sm font-bold uppercase text-primary">{row.label}</dt>
                  <dd className="mt-1 text-lg font-bold">
                    {"href" in row && row.href ? (
                      <a href={row.href} className="hover:underline">
                        <span dir={row.ltr ? "ltr" : undefined} className="inline-block">
                          {row.value}
                        </span>
                      </a>
                    ) : (
                      <span dir={row.ltr ? "ltr" : undefined} className="inline-block">
                        {row.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-10 text-2xl font-extrabold">{c.whatsappTitle}</h2>
            <div className="mt-5 flex flex-col gap-4">
              <WhatsAppButton message={t.wa.individual}>{c.individualsBtn}</WhatsAppButton>
              <WhatsAppButton message={t.wa.wholesale}>{c.prosBtn}</WhatsAppButton>
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
      <section className="bg-cream py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold">{c.mapTitle}</h2>
          <div className="mt-6 aspect-[4/3] overflow-hidden rounded-3xl border-2 border-ink shadow-pop sm:aspect-[16/7]">
            <iframe src={site.mapEmbedUrl} title={c.mapFrameTitle} loading="lazy" className="size-full border-0" />
          </div>
        </Container>
      </section>
    </main>
  );
}
