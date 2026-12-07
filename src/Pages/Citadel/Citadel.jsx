import RealmPage from "../../Components/layout/RealmPage";
import { BLOGS } from "../../data/blogs";
import BG from "../../assets/grainy BG.jpg";
import SIGIL from "../../assets/sigil.png";

const CARD_STAGGER_MS = 120;

const moveCandle = (event) => {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

export default function Citadel() {
  return (
    <RealmPage kicker="The Citadel" title="Chronicles & Writings" shimmerTitle embers={16} >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {BLOGS.map((b, i) => (
          <a key={b.id} href={b.url} target="_blank" rel="noreferrer" onMouseMove={moveCandle} className="scroll-card chest-lid lift group relative flex flex-col overflow-hidden rounded-[0.5rem] border-gold/40 bg-cover bg-center" style={{ animationDelay: `${i * CARD_STAGGER_MS}ms`, backgroundImage: `linear-gradient(rgba(0,0,0,0.67), rgba(0,0,0,0.9)), url(${BG})` }} >
            <img src={SIGIL} alt="" aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-8 w-40 opacity-[0.05] select-none" />
            <span className="candle-glow" aria-hidden="true" />

            <span className="wax-seal" aria-hidden="true">
              <span className="wax-seal-half wax-seal-left"><img src={SIGIL} alt="" /></span>
              <span className="wax-seal-half wax-seal-right"><img src={SIGIL} alt="" /></span>
            </span>

            <div className="relative z-10 flex flex-1 flex-col px-5 pt-7 pb-6">
              <h3 className="heading-deco pr-16 text-xl leading-snug">{b.title}</h3>
              <span className="mt-3 flex w-max border rounded-md border-gold/40 bg-ink/80 px-2.5 py-0.5 text-[0.5rem] uppercase tracking-widest text-gold-bright/90">
                {b.tag}
              </span>

              <div className="relative mt-3 flex flex-1 flex-col">
                <span className="scroll-hint font-script absolute inset-0 flex items-center text-sm text-parchment-dim/70">
                  Sealed by the maesters : break the seal to read.
                </span>
                <div className="scroll-body flex flex-1 flex-col">
                  <p className="flex-1 text-sm text-parchment">{b.excerpt}</p>
                  <span className="mt-3 flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold transition-colors group-hover:text-gold-bright hover:text-red-500">
                    Read the scroll
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </RealmPage>
  );
}
