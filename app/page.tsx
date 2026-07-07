import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";

const IMG = {
  hero: "https://images.unsplash.com/photo-1778694276945-a3ee92331709",
  terraceNight: "https://images.unsplash.com/photo-1712766489415-fb9dca0d0030",
  coastTurquoise: "https://images.unsplash.com/photo-1679245831612-6e3102303f2f",
  palm: "https://images.unsplash.com/photo-1636792557652-5e9396af16e5",
  wineSunset: "https://images.unsplash.com/photo-1620650135353-5d0cb004bf85",
  charcuterie: "https://images.unsplash.com/photo-1773517906154-f98ddb122263",
  platterHands: "https://images.unsplash.com/photo-1695605302301-12249a891fb5",
  octopusCoals: "https://images.unsplash.com/photo-1764397514323-e2fbf55e3091",
  octopusPlated: "https://images.unsplash.com/photo-1764397514747-8272f2da3f36",
  paella: "https://images.unsplash.com/photo-1763647738062-d83e44328a6f",
  steakGrill: "https://images.unsplash.com/photo-1759382904778-6994716b1aa1",
  dessert: "https://images.unsplash.com/photo-1641262008864-c877e109afb4",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const MENU = [
  {
    cat: "Za početak",
    image: IMG.charcuterie,
    dishes: [
      { name: "Dalmatinski pršut i paški sir", desc: "Domaći pršut, ovčji sir s otoka Paga i masline, uz topli kruh." },
      { name: "Tuna i hobotnica salata", desc: "Hladno kuhana hobotnica i svježa tuna, kapari, crveni luk i maslinovo ulje." },
      { name: "Plodovi mora salata", desc: "Škampi, dagnje i lignje na hladno, s limunom i ekstra djevičanskim uljem." },
    ],
  },
  {
    cat: "Iz mora",
    image: IMG.paella,
    dishes: [
      { name: "Rižoto od plodova mora", desc: "Škampi, dagnje i kamenice u kremastom rižotu, dovršeno parmezanom." },
      { name: "Crni rižoto od sipe", desc: "Domaća riža kuhana u sipinom crnilu — na jelovniku otkad je Arkada otvorena." },
      { name: "Dagnje na buzaru", desc: "Svježe dagnje u umaku od bijelog vina, češnjaka i rajčice." },
    ],
  },
  {
    cat: "S gradela",
    image: IMG.steakGrill,
    dishes: [
      { name: "Riba dana s gradela", desc: "Ono što ribar donese ujutro, navečer je na žaru — samo ulje, limun i blitva." },
      { name: "Lignje na žaru", desc: "Cijele lignje s roštilja, uz domaći krumpir i češnjak." },
      { name: "Biftek s gradela", desc: "Juneći biftek pečen na žaru, uz sezonsko povrće i pečeni krumpir." },
      { name: "Plata mesa za dvoje", desc: "Biftek, svinjski kotleti i domaće kobasice s gradela, za dijeljenje." },
    ],
  },
  {
    cat: "Za kraj",
    image: IMG.dessert,
    dishes: [
      { name: "Palačinke sa sladoledom", desc: "Domaće palačinke, kugla sladoleda i čokoladni preljev." },
      { name: "Voćna salata", desc: "Sezonsko voće — lagan završetak večeri uz pogled na more." },
    ],
  },
];

const GALLERY = [
  { src: IMG.coastTurquoise, alt: "Kristalno čisto more kraj Biograda na Moru", tall: true },
  { src: IMG.palm, alt: "Palma obasjana suncem uz obalu" },
  { src: IMG.octopusCoals, alt: "Hobotnica na žaru iznad žara" },
  { src: IMG.terraceNight, alt: "Terasa restorana navečer, uz svjetla", wide: true },
  { src: IMG.wineSunset, alt: "Čaša vina uz zalazak sunca nad morem" },
  { src: IMG.platterHands, alt: "Konobar donosi platu s pršutom i sirom" },
  { src: IMG.octopusPlated, alt: "Poslužena hobotnica sa začinskim biljem", wide: true },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src={img(IMG.hero, 1900)}
            alt="Stol na terasi restorana Arkada uz zalazak sunca nad morem"
            className="h-full w-full object-cover scale-[1.14] will-change-transform"
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-vignette)" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-glow)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <span className="text-label reveal block mb-5" style={{ color: "var(--sand-300, #EEE3CB)" }}>
            Restoran · Biograd na Moru
          </span>
          <h1
            className="font-display reveal max-w-[18ch]"
            style={{ fontSize: "var(--hero-title-size)", lineHeight: "var(--hero-title-leading)", color: "var(--background)" }}
          >
            Terasa na rivi gdje se <em className="italic" style={{ color: "var(--sand-300, #EEE3CB)" }}>sunce</em> spušta u more.
          </h1>
          <p className="reveal mt-6 max-w-[44ch] text-[1.05rem]" style={{ color: "rgba(246,242,232,0.82)" }}>
            Obiteljski restoran na biogradskoj rivi — svježa jadranska riba, škampi i gradela, poslužena na terasi tik uz vodu, otkad 1972.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#kontakt"
              className="rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--azure)", color: "var(--background)" }}
            >
              Rezerviraj stol
            </a>
            <a
              href="#jelovnik"
              className="border-b pb-1 text-[0.9rem] transition-colors hover:text-[var(--sand-300,#EEE3CB)]"
              style={{ borderColor: "rgba(246,242,232,0.35)", color: "var(--background)" }}
            >
              Pogledaj jelovnik →
            </a>
          </div>
        </div>
      </section>

      {/* STATS / SOCIAL PROOF */}
      <div className="border-b" style={{ background: "var(--card)", borderColor: "var(--surface-line)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-14 px-6 py-8 text-center">
          <div>
            <div className="font-display text-4xl" data-count="4.2" data-dec="1" style={{ color: "var(--foreground)" }}>
              4.2
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>★ TripAdvisor ocjena</div>
          </div>
          <div>
            <div className="font-display text-4xl" data-count="129" data-suffix="+" style={{ color: "var(--foreground)" }}>
              129+
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Recenzija</div>
          </div>
          <div>
            <div className="font-display text-4xl" style={{ color: "var(--foreground)" }}>1972.</div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Na rivi, od tada</div>
          </div>
        </div>
      </div>

      {/* MANIFESTO */}
      <section id="riva" className="py-28 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-label reveal block mb-6" style={{ color: "var(--azure)" }}>Naša riva</span>
          <p className="font-display reveal text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug" style={{ color: "var(--foreground)" }}>
            Kuhamo onako kako se u ovoj kući oduvijek kuhalo — riba ulovljena jutros, stol tik uz vodu, i{" "}
            <em className="italic" style={{ color: "var(--azure)" }}>večer koja se ne žuri nikamo.</em>
          </p>
        </div>
      </section>

      {/* MENU */}
      <section id="jelovnik" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-16 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--azure)" }}>Jelovnik</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Okusi <em className="italic" style={{ color: "var(--azure)" }}>Jadrana</em>
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {MENU.map((group, i) => (
              <div
                key={group.cat}
                className={`reveal grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
                style={{ background: "var(--card)" }}
              >
                <div className="min-h-[280px] md:min-h-[360px] overflow-hidden">
                  <img src={img(group.image, 900)} alt={group.cat} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col justify-center p-9 md:p-12">
                  <div className="text-label mb-4" style={{ color: "var(--azure)" }}>{group.cat}</div>
                  <div className="flex flex-col">
                    {group.dishes.map((d) => (
                      <div key={d.name} className="border-b py-4 last:border-none" style={{ borderColor: "var(--surface-line)" }}>
                        <div className="font-display text-xl" style={{ color: "var(--foreground)" }}>{d.name}</div>
                        <div className="mt-1 text-[0.92rem]" style={{ color: "var(--muted-foreground)" }}>{d.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="reveal mt-10 text-center font-display italic text-lg" style={{ color: "var(--muted-foreground)" }}>
            Ponuda ribe ovisi o dnevnom ulovu — pitajte naše osoblje.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section id="prica" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
          <div className="reveal h-[420px] md:h-[540px] overflow-hidden rounded-2xl">
            <img src={img(IMG.terraceNight, 1000)} alt="Terasa restorana Arkada navečer" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="text-label reveal block mb-5" style={{ color: "var(--azure)" }}>Naša priča</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-6" style={{ color: "var(--foreground)" }}>
              Četiri generacije uz <em className="italic" style={{ color: "var(--azure)" }}>istu obalu</em>
            </h2>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Arkada je otvorena 1972. na šetalištu Dražice, tik uz more, u srcu Biograda na Moru — nekadašnjeg kraljevskog grada. Od prvog dana ista obitelj vodi kuhinju i terasu, iz naraštaja u naraštaj.
            </p>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Ribu kupujemo svako jutro na ribarnici, meso biramo za goste koji vole gradelu, a palme i lovor oko terase rastu s nama već pola stoljeća. Recepti se prenose s koljena na koljeno — jednostavni, pošteni, bez žurbe.
            </p>
            <p className="reveal font-display italic text-lg" style={{ color: "var(--azure)" }}>
              — obitelj Eškinja, Restoran Arkada
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="galerija" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--azure)" }}>Galerija</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Trenuci na <em className="italic" style={{ color: "var(--azure)" }}>rivi</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className={`reveal overflow-hidden rounded-xl ${g.tall ? "row-span-2 h-[220px] md:h-full" : "h-[220px]"} ${
                  g.wide ? "col-span-2" : ""
                }`}
              >
                <img src={img(g.src, 700)} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="kontakt" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-2xl md:grid-cols-2" style={{ background: "var(--background)" }}>
          <div className="p-9 md:p-14">
            <span className="text-label reveal block mb-5" style={{ color: "var(--azure)" }}>Posjetite nas</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8" style={{ color: "var(--foreground)" }}>
              Na rivi, tik uz <em className="italic" style={{ color: "var(--azure)" }}>more</em>
            </h2>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>Adresa</div>
              <p style={{ color: "var(--muted-foreground)" }}>Šetalište Dražice 3, 23210 Biograd na Moru</p>
            </div>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>Rezervacije</div>
              <p style={{ color: "var(--muted-foreground)" }}>Stol rezervirajte pozivom ili mailom.</p>
              <a href="tel:+385987573934" className="font-display text-2xl mt-1 inline-block" style={{ color: "var(--azure)" }}>
                +385 98 757 394
              </a>
              <p className="mt-1">
                <a href="mailto:arkada@zd.t-com.hr" className="hover:text-[var(--azure)]" style={{ color: "var(--muted-foreground)" }}>
                  arkada@zd.t-com.hr
                </a>
              </p>
            </div>

            <div className="reveal mb-8">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>Radno vrijeme</div>
              <div className="flex justify-between max-w-[280px] border-b border-dotted py-1.5" style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}>
                <span>Utorak – Nedjelja</span><span>11:00 – 23:00</span>
              </div>
              <div className="flex justify-between max-w-[280px] border-b border-dotted py-1.5" style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}>
                <span>Ponedjeljak</span><span>zatvoreno</span>
              </div>
              <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>Zimska stanka: prosinac – ožujak.</p>
            </div>

            <a
              href="tel:+385987573934"
              className="reveal inline-block rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium"
              style={{ background: "var(--azure)", color: "var(--background)" }}
            >
              Rezerviraj stol
            </a>
          </div>
          <div className="reveal min-h-[360px]">
            <iframe
              src="https://maps.google.com/maps?q=Restoran+Arkada+%C5%A0etali%C5%A1te+Dra%C5%BEice+3+Biograd+na+Moru&output=embed"
              loading="lazy"
              title="Restoran Arkada — Biograd na Moru"
              className="h-full w-full min-h-[360px] border-0"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-9" style={{ background: "var(--azure-dim, #12262D)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl mb-4" style={{ color: "var(--background)" }}>
                Ark<span style={{ color: "var(--azure)" }}>a</span>da
              </div>
              <p className="max-w-[34ch] text-sm" style={{ color: "rgba(246,242,232,0.7)" }}>
                Obiteljski restoran na biogradskoj rivi, tik uz more. Svježa jadranska riba, plodovi mora i gradela, od 1972.
              </p>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--azure)" }}>Izbornik</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(246,242,232,0.7)" }}>
                <a href="#jelovnik" className="hover:text-[var(--azure)]">Jelovnik</a>
                <a href="#prica" className="hover:text-[var(--azure)]">Naša priča</a>
                <a href="#galerija" className="hover:text-[var(--azure)]">Galerija</a>
                <a href="#kontakt" className="hover:text-[var(--azure)]">Kontakt</a>
              </div>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--azure)" }}>Kontakt</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(246,242,232,0.7)" }}>
                <a href="tel:+385987573934" className="font-display text-lg" style={{ color: "var(--background)" }}>+385 98 757 394</a>
                <a href="mailto:arkada@zd.t-com.hr" className="hover:text-[var(--azure)]">arkada@zd.t-com.hr</a>
                <p>Šetalište Dražice 3, Biograd na Moru</p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: "rgba(246,242,232,0.15)", color: "rgba(246,242,232,0.6)" }}
          >
            <span>© 2026 Restoran Arkada · Biograd na Moru</span>
            <span>4.2 ★ TripAdvisor · 129+ recenzija</span>
          </div>
        </div>
      </footer>
    </>
  );
}
