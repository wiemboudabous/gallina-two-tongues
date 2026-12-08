// Contact details shown across the site. The e-mail stays hidden until one is provided.
export const site = {
  name: "GALLINA",
  phoneDisplay: "+216 26 411 048",
  phoneHref: "tel:+21626411048",
  faxDisplay: "+216 74 223 451",
  whatsappDisplay: "+216 20 209 345",
  // International format without "+" or spaces, as wa.me expects.
  whatsappNumber: "21620209345",
  email: "",
  mapEmbedUrl: "https://www.google.com/maps?q=Route+de+Menzel+Chaker+km+5+Sfax+Tunisie&z=13&output=embed",
};

export function whatsappLink(message: string, number: string = site.whatsappNumber): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
