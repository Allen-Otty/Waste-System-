import { useState } from 'react'
import { ArrowUpRight, Menu, X, Recycle } from 'lucide-react'

const links = [
  ['Platform', '#platform'],\n  ['Workspaces', '#workspaces'],
  ['How it works', '#how-it-works'],
  ['Value chains', '#value-chains'],
  ['Partners', '#partners'],
  ['About', '#about']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-5 py-5 sm:px-7">
        <a href="#top" className="flex items-center gap-2 text-white" aria-label="HOTT Ventures home">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/50"><Recycle size={19} className="text-leaf" /></span>
          <span className="font-display text-lg font-extrabold tracking-tight">HOTT<span className="text-leaf">.</span></span>
          <span className="hidden text-xs uppercase tracking-[.2em] text-white/65 sm:inline">Ventures</span>
        </a>
        <div className="glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full px-2 py-1.5 md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="rounded-full px-4 py-2 text-xs font-medium text-white/80 transition hover:bg-white/15 hover:text-white">{label}</a>)}
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <a href="#partners" className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-xs font-bold text-forest transition hover:bg-leaf">Work with us <ArrowUpRight size={15}/></a>
        </div>
        <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white md:hidden" aria-label="Open menu"><Menu size={20}/></button>
      </nav>
      {open && <div className="fixed inset-0 z-[120] flex flex-col bg-forest/95 px-6 py-6 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between text-white"><span className="font-display text-xl font-extrabold">HOTT<span className="text-leaf">.</span></span><button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full border border-white/30"><X/></button></div>
        <div className="mt-20 flex flex-col gap-5">{links.map(([label, href], i) => <a key={label} href={href} onClick={() => setOpen(false)} className="font-display text-4xl font-semibold text-white">{String(i + 1).padStart(2, '0')} <span className="text-white/45">{label}</span></a>)}</div>
        <a href="#partners" onClick={() => setOpen(false)} className="mt-auto flex items-center justify-between rounded-full bg-leaf px-6 py-4 font-semibold text-forest">Partner with HOTT <ArrowUpRight/></a>
      </div>}
    </>
  )
}