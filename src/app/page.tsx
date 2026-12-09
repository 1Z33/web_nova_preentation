"use client";

import { ArrowDown, ArrowRight, Menu, MoveUpRight, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

const collections = [
  { number: "01", title: "Mode & accessoires", detail: "Des collections qui ont leur propre langage.", tag: "STYLE" },
  { number: "02", title: "Beauté & parfums", detail: "Une expérience sensorielle, jusque sur écran.", tag: "BEAUTÉ" },
  { number: "03", title: "Concept stores", detail: "Plusieurs univers, une seule signature.", tag: "MULTIMARQUE" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#111311] text-[#e9e6de]">
      <header className="relative z-30 flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="#" className="text-lg font-semibold tracking-[0.28em]">WEB NOVA<span className="text-[#c7a879]">.</span></a>
        <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[0.2em] text-white/65 md:flex">
          <a className="transition hover:text-[#c7a879]" href="#vision">Notre vision</a>
          <a className="transition hover:text-[#c7a879]" href="#univers">Univers</a>
          <a className="transition hover:text-[#c7a879]" href="#showroom">Showroom</a>
          <a className="transition hover:text-[#c7a879]" href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="hidden border border-[#c7a879]/70 px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-[#e9e6de] transition hover:bg-[#c7a879] hover:text-[#111311] md:inline-flex">Parlons de votre projet <ArrowUpRightIcon /></a>
        <button aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-[73px] z-40 flex flex-col gap-6 border-b border-white/10 bg-[#111311] px-6 py-8 text-sm uppercase tracking-widest md:hidden">
          <a href="#vision" onClick={() => setMenuOpen(false)}>Notre vision</a>
          <a href="#univers" onClick={() => setMenuOpen(false)}>Univers</a>
          <a href="#showroom" onClick={() => setMenuOpen(false)}>Showroom</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      )}

      <section className="relative flex min-h-[calc(100svh-73px)] flex-col justify-between px-6 pb-8 pt-20 md:px-12 md:pb-12 md:pt-28">
        <div className="pointer-events-none absolute right-[-12%] top-[8%] h-[72vw] w-[72vw] max-w-[900px] rounded-full border border-[#c7a879]/20" />
        <div className="pointer-events-none absolute right-[-4%] top-[16%] h-[56vw] w-[56vw] max-w-[700px] rounded-full border border-[#c7a879]/15" />
        <div className="relative z-10 max-w-5xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.38em] text-[#c7a879]">Digital commerce studio · Lubumbashi</p>
          <h1 className="max-w-5xl text-[clamp(3.5rem,10vw,9.5rem)] font-light leading-[0.88] tracking-[-0.075em]">
            Votre univers.<br />
            <span className="font-serif italic text-[#c7a879]">Sans frontières.</span>
          </h1>
          <p className="mt-10 max-w-md text-sm leading-7 text-white/55 md:ml-[34%] md:text-base">
            Nous transformons les boutiques ambitieuses en expériences digitales singulières. Une présence en ligne pensée pour votre marque, vos clients et votre prochain chapitre.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6 md:ml-[34%]">
            <a href="#showroom" className="inline-flex items-center gap-4 bg-[#c7a879] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#111311] transition hover:bg-[#e1c59d]">Explorer l'expérience <ArrowRight size={15} /></a>
            <a href="#vision" className="text-[10px] uppercase tracking-[0.18em] text-white/60 transition hover:text-white">Découvrir Web Nova</a>
          </div>
        </div>
        <div className="relative z-10 mt-20 flex items-end justify-between border-t border-white/15 pt-5">
          <span className="text-[9px] uppercase tracking-[0.24em] text-white/35">Concevoir · Déployer · Faire grandir</span>
          <a href="#vision" aria-label="Défiler vers la suite" className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/50">Défiler <ArrowDown size={14} /></a>
          <span className="hidden text-[9px] uppercase tracking-[0.24em] text-white/35 sm:block">01 — 04</span>
        </div>
      </section>

      <section id="vision" className="grid gap-12 border-t border-white/10 px-6 py-24 md:grid-cols-2 md:px-12 md:py-36">
        <div>
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#c7a879]">01 / Notre vision</p>
          <h2 className="max-w-xl text-4xl font-light leading-tight tracking-[-0.05em] md:text-6xl">Une boutique ne devrait jamais s'arrêter à sa vitrine.</h2>
        </div>
        <div className="flex flex-col justify-end">
          <p className="max-w-lg text-base leading-8 text-white/55">Votre identité mérite mieux qu'une simple page web. Nous créons un espace où vos produits, votre histoire et votre service rencontrent vos clients, à toute heure et où qu'ils soient.</p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.22em] text-[#c7a879]">Une présence digitale à votre image.</p>
        </div>
      </section>

      <section id="univers" className="border-t border-white/10 px-6 py-24 md:px-12 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div><p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#c7a879]">02 / Nos univers</p><h2 className="text-4xl font-light tracking-[-0.05em] md:text-6xl">Chaque marque, sa scène.</h2></div>
          <p className="max-w-xs text-sm leading-6 text-white/45">Des expériences conçues autour de la personnalité de chaque boutique.</p>
        </div>
        <div className="grid border-t border-white/15 md:grid-cols-3">
          {collections.map((item) => (
            <article key={item.number} className="group border-b border-white/15 py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0">
              <div className="mb-16 flex items-center justify-between text-[10px] tracking-[0.2em] text-white/35"><span>{item.number}</span><span>{item.tag}</span></div>
              <h3 className="max-w-xs text-2xl font-light tracking-tight transition-colors group-hover:text-[#c7a879] md:text-3xl">{item.title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">{item.detail}</p>
              <div className="mt-8 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#c7a879]">Découvrir <MoveUpRight size={13} /></div>
            </article>
          ))}
        </div>
      </section>

      <section id="showroom" className="border-t border-white/10 bg-[#e9e6de] px-6 py-24 text-[#111311] md:px-12 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div><p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#8b6d43]">03 / Le showroom</p><h2 className="max-w-2xl text-4xl font-light leading-tight tracking-[-0.055em] md:text-7xl">Ne regardez pas une maquette. <span className="font-serif italic text-[#9b7950]">Explorez une boutique.</span></h2></div>
          <div><p className="max-w-md text-sm leading-7 text-black/60">Le showroom interactif vous permettra de parcourir un catalogue, consulter des produits, remplir un panier et simuler une commande comme un véritable client.</p><a href="#contact" className="mt-8 inline-flex items-center gap-4 border-b border-[#111311]/40 pb-3 text-[10px] uppercase tracking-[0.18em]">Demander une démonstration <ArrowRight size={14} /></a></div>
        </div>
        <div className="mt-16 grid min-h-[330px] grid-cols-2 gap-3 md:grid-cols-4">
          <div className="flex flex-col justify-between bg-[#d4c9b8] p-5"><span className="text-[9px] tracking-[0.2em] text-black/50">01 / COLLECTION</span><div><ShoppingBag size={22} strokeWidth={1}/><p className="mt-4 text-lg font-light">Sélectionner</p></div></div>
          <div className="flex flex-col justify-between bg-[#c2b6a5] p-5"><span className="text-[9px] tracking-[0.2em] text-black/50">02 / DÉTAIL</span><div><MoveUpRight size={22} strokeWidth={1}/><p className="mt-4 text-lg font-light">Découvrir</p></div></div>
          <div className="flex flex-col justify-between bg-[#b2a18c] p-5"><span className="text-[9px] tracking-[0.2em] text-black/50">03 / PANIER</span><div><ShoppingBag size={22} strokeWidth={1}/><p className="mt-4 text-lg font-light">Composer</p></div></div>
          <div className="flex flex-col justify-between bg-[#9f8b73] p-5"><span className="text-[9px] tracking-[0.2em] text-black/50">04 / COMMANDE</span><div><ArrowRight size={22} strokeWidth={1}/><p className="mt-4 text-lg font-light">Commander</p></div></div>
        </div>
        <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-black/45">Aperçu de la structure du showroom — boutique interactive à développer.</p>
      </section>

      <section id="contact" className="border-t border-white/10 px-6 py-24 md:px-12 md:py-36">
        <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#c7a879]">04 / Parlons de votre projet</p>
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <h2 className="max-w-3xl text-5xl font-light leading-[0.95] tracking-[-0.06em] md:text-8xl">Votre prochaine vitrine commence ici.</h2>
          <a href="https://wa.me/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-4 border border-[#c7a879] px-6 py-5 text-[10px] uppercase tracking-[0.18em] text-[#c7a879] transition hover:bg-[#c7a879] hover:text-[#111311]">Contacter Web Nova <ArrowUpRightIcon /></a>
        </div>
        <footer className="mt-24 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-[9px] uppercase tracking-[0.2em] text-white/35 md:flex-row"><span>© 2026 Web Nova Studio</span><span>Lubumbashi · RDC</span><span>Des expériences digitales singulières.</span></footer>
      </section>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <MoveUpRight size={14} />;
}
