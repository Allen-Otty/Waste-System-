import { ArrowDown, ArrowUpRight, Leaf } from 'lucide-react'
import MagneticWord from './MagneticWord'

const heroImage = 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=2200&q=85'

export default function Hero() {
  return (
    <section id="top" className="relative h-[100dvh] min-h-[680px] w-full overflow-hidden bg-forest text-paper">
      <div role="img" aria-label="Lush green landscape at dawn, representing a healthier circular environment" className="anim-breathe absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroImage})` }} />
      <div className="absolute inset-0 bg-forest/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest/45 via-forest/5 to-forest/95" />
      <div className="pointer-events-none absolute inset-0 opacity-[.18]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")" }} />
      <div className="absolute left-5 top-[19%] z-20 flex items-center gap-2 text-[10px] uppercase tracking-[.28em] text-white/70 sm:left-10 md:left-14"><span className="h-px w-8 bg-leaf"/> A circular future starts here</div>
      <div className="absolute inset-x-0 top-[29%] z-20 flex justify-center px-3">
        <h1 aria-label="Reimagine" className="font-display text-[16vw] font-extrabold leading-[.88] tracking-[-.085em] text-paper sm:text-[14vw] lg:text-[12vw] xl:text-[11vw]">
          <MagneticWord text="Reimagine" />
          <span aria-hidden="true" className="relative -top-[.45em] ml-1 text-[.22em] tracking-normal text-leaf">°</span>
        </h1>
      </div>
      <p className="anim-fade-up absolute inset-x-0 top-[49%] z-20 px-5 text-center font-display text-lg font-medium tracking-tight text-white/85 [animation-delay:900ms] sm:text-2xl md:text-3xl">Waste is not the end of a story.<br className="sm:hidden"/> It is the beginning of another.</p>
      <div className="anim-fade-up absolute bottom-36 left-6 z-20 hidden max-w-[270px] text-sm leading-7 text-white/70 [animation-delay:1.2s] sm:block md:bottom-16 md:left-14">
        We connect communities, collectors and recovery partners to turn discarded materials into resources, livelihoods and lasting value.
      </div>
      <div className="anim-fade-up absolute bottom-8 left-5 right-5 z-20 flex flex-col items-start gap-4 sm:bottom-12 sm:left-auto sm:right-10 sm:max-w-[290px] md:right-14 [animation-delay:1.35s]">
        <p className="text-[10px] uppercase tracking-[.25em] text-white/55">Collection · Recovery · Regeneration</p>
        <a href="#platform" className="group inline-flex items-center rounded-full bg-paper py-1 pl-6 pr-1 text-sm font-bold text-forest transition-colors hover:bg-leaf">
          Explore the system <span className="ml-4 grid h-10 w-10 place-items-center rounded-full bg-leaf transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={17}/></span>
        </a>
      </div>
      <div className="absolute bottom-12 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[.25em] text-white/50 lg:flex"><ArrowDown size={13}/> Scroll to explore</div>
      <div className="absolute right-6 top-1/2 z-20 hidden -rotate-90 text-[9px] uppercase tracking-[.3em] text-white/50 xl:block">HOTT Ventures · Circular economy</div>
      <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between border-t border-white/15 px-5 py-3 text-[9px] uppercase tracking-[.2em] text-white/55 sm:px-10 md:px-14">
        <span className="flex items-center gap-2"><Leaf size={12} className="text-leaf"/> Better systems. Better futures.</span><span>Kenya · Built for scale</span>
      </div>
    </section>
  )
}