import { createFileRoute, Link } from "@tanstack/react-router";
import transform1 from "@/assets/transformations/transform-1.jpg.asset.json";
import transform2 from "@/assets/transformations/transform-2.jpg.asset.json";
import transform3 from "@/assets/transformations/transform-3.jpg.asset.json";
import transform4 from "@/assets/transformations/transform-4.jpg.asset.json";
import transform5 from "@/assets/transformations/transform-5.jpg.asset.json";
import transform6Before from "@/assets/transformations/transform-6-before.jpg.asset.json";
import transform6After from "@/assets/transformations/transform-6-after.jpg.asset.json";

const WA_URL =
  "https://wa.me/905061511150?text=Merhaba%2C%20ücretsiz%2030%20dakikalık%20deneme%20dersi%20hakkında%20bilgi%20almak%20istiyorum.";

export const Route = createFileRoute("/donusumler")({
  head: () => ({
    meta: [
      { title: "Önce / Sonra Dönüşümleri | Erkan Oduncu Personal Trainer" },
      {
        name: "description",
        content:
          "Erkan Oduncu ile çalışan danışanların gerçek önce ve sonra fotoğrafları. Kilo verme, kas yapma ve form değişim hikayeleri.",
      },
      { property: "og:title", content: "Önce / Sonra Dönüşümleri | Erkan Oduncu" },
      {
        property: "og:description",
        content: "Danışanlarımın gerçek dönüşüm hikayeleri ve önce/sonra fotoğrafları.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donusumler" },
      { property: "og:image", content: transform3.url },
    ],
    links: [{ rel: "canonical", href: "/donusumler" }],
  }),
  component: Transformations,
});

type Item = {
  name: string;
  duration: string;
  result: string;
  image?: string;
  beforeImage?: string;
  afterImage?: string;
  note?: string;
};

const items: Item[] = [
  {
    name: "Kadın Danışan",
    duration: "8 hafta",
    result: "-10 kg",
    beforeImage: transform6Before.url,
    afterImage: transform6After.url,
    note: "2 ayda 10 kilo. Disiplin ve doğru programla gerçek sonuçlar.",
  },
  {
    name: "Mert A.",
    duration: "12 hafta",
    result: "-8kg yağ kaybı",
    image: transform1.url,
    note: "Yağ kaybı ve belirgin form değişimi.",
  },
  {
    name: "Kadın Danışan",
    duration: "20 hafta",
    result: "Komple form değişimi",
    image: transform2.url,
    note: "Kilo verme ve form odaklı program.",
  },
  {
    name: "Kadın Danışan",
    duration: "8 hafta",
    result: "Sıkılaşma & form",
    image: transform3.url,
    note: "Kuvvet antrenmanı ile sıkı ve sağlıklı bir görünüm.",
  },
  {
    name: "Erkek Danışan",
    duration: "14 hafta",
    result: "Kas tanımı & form",
    image: transform4.url,
    note: "Kuvvet antrenmanı ile belirgin kas gelişimi.",
  },
  {
    name: "Erkek Danışan",
    duration: "16 hafta",
    result: "Kas tanımı",
    image: transform5.url,
    note: "Hipertrofi odaklı program ile belirgin kas gelişimi.",
  },
];

function Transformations() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="px-5 md:px-8 pt-10 md:pt-16 pb-6 border-b border-border">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="eyebrow text-muted-foreground hover:text-gold transition-colors">
            ← Anasayfa
          </Link>
          <div className="eyebrow text-gold mt-6 mb-3">Önce / Sonra</div>
          <h1 className="font-display text-5xl md:text-7xl uppercase leading-[0.95]">
            <span className="text-white">Danışan</span>{" "}
            <span className="text-gold">Dönüşümleri</span>
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground text-lg">
            Disiplin, doğru program ve sürekli takip ile elde edilen gerçek sonuçlar.
            Sıradaki dönüşüm hikayesi senin olabilir.
          </p>
        </div>
      </header>

      {/* GALLERY */}
      <section className="section-pad px-5 md:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          {items.map((it, i) => (
            <article key={i} className="bg-card border border-border p-5 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
                <div>
                  <h2 className="font-display text-2xl md:text-3xl uppercase text-white">
                    {it.name}
                  </h2>
                  <div className="text-sm text-muted-foreground mt-1">
                    Süre: <span className="text-white/80">{it.duration}</span>
                  </div>
                </div>
                <div className="eyebrow text-gold-bright">{it.result}</div>
              </div>

              {it.beforeImage && it.afterImage ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="overflow-hidden border border-border relative">
                    <img
                      src={it.beforeImage}
                      alt={`${it.name} önce fotoğrafı`}
                      loading="lazy"
                      className="w-full object-cover"
                      style={{ aspectRatio: "3/4" }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 py-1.5 text-center text-xs font-semibold tracking-widest uppercase" style={{ background: "rgba(0,0,0,0.65)", color: "rgba(255,255,255,0.7)" }}>
                      Önce
                    </div>
                  </div>
                  <div className="overflow-hidden border border-border relative">
                    <img
                      src={it.afterImage}
                      alt={`${it.name} sonra fotoğrafı`}
                      loading="lazy"
                      className="w-full object-cover"
                      style={{ aspectRatio: "3/4" }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 py-1.5 text-center text-xs font-semibold tracking-widest uppercase" style={{ background: "rgba(212,160,23,0.75)", color: "#0A0A0A" }}>
                      Sonra
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden border border-border">
                  <img
                    src={it.image}
                    alt={`${it.name} önce ve sonra fotoğrafı`}
                    loading="lazy"
                    className="w-full object-contain"
                  />
                </div>
              )}

              {it.note && (
                <p className="mt-5 text-sm text-muted-foreground italic">"{it.note}"</p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-pad px-5 md:px-8 text-center"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212,160,23,0.25), transparent 60%), linear-gradient(180deg, #141414, #0A0A0A)",
        }}
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl uppercase leading-[0.95]">
            <span className="text-white">Sıradaki Sen</span>{" "}
            <span className="text-gold">Olabilirsin</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Ücretsiz 30 dk deneme dersi için hemen yaz.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-7"
          >
            WhatsApp'tan Yaz →
          </a>
        </div>
      </section>

      <footer className="border-t border-border px-5 md:px-8 py-8 text-center">
        <p className="text-xs text-muted-foreground">© 2025 Erkan Oduncu</p>
      </footer>
    </main>
  );
}
