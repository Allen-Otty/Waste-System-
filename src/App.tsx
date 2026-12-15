import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, Factory, Leaf, Recycle, Route, Scale, Sprout, Truck, Users, Wallet } from 'lucide-react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Workspace from './components/Workspace'
import CommunityPilot from './components/CommunityPilot'

const platforms = [
  { icon: Users, n: '01', title: 'Customer portal', desc: 'Households, businesses and institutions request pickups, manage premises and follow collection history.' },
  { icon: Truck, n: '02', title: 'Collector field app', desc: 'Independent collectors and HOTT teams receive jobs, plan routes and verify every collection.' },
  { icon: Factory, n: '03', title: 'Facility ERP', desc: 'Recovery facilities record intake, weigh materials, sort grades, manage inventory and dispatch stock.' },
  { icon: Recycle, n: '04', title: 'Recycling marketplace', desc: 'Connect material suppliers with recyclers, manufacturers and buyers through traceable orders.' },
  { icon: Wallet, n: '05', title: 'Payments & finance', desc: 'Track service charges, buyer payments, collector payouts, expenses and reconciliation.' },
  { icon: Building2, n: '06', title: 'Partner intelligence', desc: 'Give counties, institutions and organisations access to verified operational and impact reports.' }
]

const steps = [
  ['01', 'Request', 'A home, business or institution books a pickup or follows a regular collection schedule.'],
  ['02', 'Collect', 'A verified team receives the job and records material type, quantity and collection evidence.'],
  ['03', 'Recover', 'Facilities inspect, weigh, sort and record materials into traceable inventory batches.'],
  ['04', 'Regenerate', 'Recovered materials and organic outputs move to buyers, farms and production partners.']
]

function App() {
  return (
    <main id="top" className="overflow-hidden bg-paper text-forest">
      <Navbar />
      <Hero />

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 md:grid-cols-[.85fr_1.15fr] md:py-32">
        <div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.28em] text-leaf">01 / The bigger picture</p><h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-5xl md:text-6xl">A smarter system for <span className="font-serif italic font-normal text-leaf">everything</span> we throw away.</h2></div>
        <div className="flex flex-col justify-end gap-7 md:pl-16"><p className="max-w-2xl text-lg leading-8 text-forest/70">HOTT Ventures is building a connected circular-economy platform that brings waste generators, independent collectors, recovery facilities, recyclers and buyers into one accountable network.</p><div className="grid grid-cols-2 gap-4 border-t border-forest/15 pt-6 sm:grid-cols-3"><div><p className="font-display text-3xl font-bold">01</p><p className="mt-1 text-xs text-forest/55">Connected ecosystem</p></div><div><p className="font-display text-3xl font-bold">06</p><p className="mt-1 text-xs text-forest/55">Core workspaces</p></div><div className="col-span-2 sm:col-span-1"><p className="font-display text-3xl font-bold">360°</p><p className="mt-1 text-xs text-forest/55">Material traceability</p></div></div></div>
      </section>

      <section id="platform" className="bg-[#E8EDE5] px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-leaf">02 / One connected platform</p><h2 className="font-display text-4xl font-semibold tracking-[-.055em] sm:text-5xl">Every actor has a place.</h2></div><p className="max-w-sm text-sm leading-7 text-forest/60">One shared system. Purpose-built workspaces. The right information for every participant in the value chain.</p></div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{platforms.map(({icon: Icon,n,title,desc}) => <article key={n} className="group rounded-2xl border border-forest/10 bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/5"><div className="mb-12 flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-forest"><Icon size={20}/></span><span className="text-xs text-forest/35">{n}</span></div><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-forest/60">{desc}</p><a href="#how-it-works" className="mt-5 inline-flex items-center gap-2 text-xs font-bold">Explore workflow <ArrowUpRight size={14} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a></article>)}</div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]"><div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-leaf">03 / From waste to worth</p><h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">A chain of value, not a dead end.</h2><p className="mt-6 max-w-sm text-sm leading-7 text-forest/60">Each handover is recorded. Each material has a destination. Each transaction strengthens the network.</p></div><div className="divide-y divide-forest/15">{steps.map(([n,title,desc]) => <div key={n} className="grid grid-cols-[52px_1fr] gap-4 py-6 first:pt-0"><span className="pt-1 text-xs text-leaf">{n}</span><div><h3 className="font-display text-2xl font-semibold">{title}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-forest/60">{desc}</p></div></div>)}</div></div>
      </section>

      <section id="value-chains" className="bg-forest px-5 py-24 text-paper sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl"><p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-leaf">04 / Beyond collection</p><div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">Different materials.<br/><span className="font-serif italic font-normal text-leaf">New possibilities.</span></h2><p className="max-w-sm text-sm leading-7 text-white/55">Our roadmap includes dedicated records for the transformation of organic waste into useful agricultural inputs and products.</p></div>
          <div className="grid gap-3 md:grid-cols-3"><div className="rounded-2xl border border-white/15 bg-white/[.06] p-7"><Sprout className="mb-12 text-leaf" size={27}/><h3 className="font-display text-2xl font-semibold">Organic recovery</h3><p className="mt-3 text-sm leading-6 text-white/55">Compost, soil improvement and organic fertiliser production records.</p></div><div className="rounded-2xl border border-white/15 bg-white/[.06] p-7"><Leaf className="mb-12 text-leaf" size={27}/><h3 className="font-display text-2xl font-semibold">BSF & azolla</h3><p className="mt-3 text-sm leading-6 text-white/55">Track production batches, inputs, harvests and potential feed value chains.</p></div><div className="rounded-2xl border border-white/15 bg-white/[.06] p-7"><Scale className="mb-12 text-leaf" size={27}/><h3 className="font-display text-2xl font-semibold">Materials recovery</h3><p className="mt-3 text-sm leading-6 text-white/55">Grade, weigh, aggregate and connect recyclables to responsible buyers.</p></div></div>
        </div>
      </section>

      <section id="partners" className="px-5 py-24 sm:px-8 md:py-32"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center"><div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-leaf">05 / Join the network</p><h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">Better outcomes happen when we work together.</h2><p className="mt-6 max-w-lg text-sm leading-7 text-forest/60">Whether you generate waste, collect it, process it, buy recovered materials or support communities, there is a role for you in the circular economy.</p></div><div className="rounded-3xl bg-[#DDEBDD] p-7 sm:p-10"><div className="space-y-4">{[['Households & businesses','Book reliable waste collection'],['Collectors & waste companies','Join the service network'],['Recyclers & buyers','Source verified recovered materials'],['Counties & institutions','Collaborate on measurable programmes']].map(([title,desc]) => <div key={title} className="flex items-center justify-between gap-4 border-b border-forest/10 pb-4"><div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs text-forest/55">{desc}</p></div><CheckCircle2 size={18} className="shrink-0 text-leaf"/></div>)}</div><a href="mailto:hello@hottventures.com" className="mt-8 flex items-center justify-between rounded-full bg-forest px-6 py-4 text-sm font-semibold text-white transition hover:bg-leaf hover:text-forest">Start a conversation <ArrowRight size={17}/></a></div></div></section>

      <CommunityPilot />
      <Workspace />

      <footer className="border-t border-forest/10 px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-forest/50 sm:flex-row"><span className="font-display font-extrabold tracking-tight text-forest">HOTT<span className="text-leaf">.</span> VENTURES</span><span>Waste to worth. Building a circular future.</span><span>© {new Date().getFullYear()} HOTT Ventures</span></div></footer>
    </main>
  )
}

export default App