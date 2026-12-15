import { useState } from 'react'
import type { FormEvent } from 'react'
import { Users, Sprout, Phone, ShieldCheck } from 'lucide-react'

const counties = [
  { name: 'Vihiga', focus: 'Community composting and micro-collection', description: 'Start with existing community groups, household separation and local agricultural buyers.' },
  { name: 'Kisumu', focus: 'Digital marketplace and traceability', description: 'Pilot buyer matching, verified material movements and producer reporting.' },
  { name: 'Kakamega', focus: 'Aggregation and organic recovery', description: 'Link local collection groups to buyers and organic processing.' },
  { name: 'Homa Bay', focus: 'Collection logistics and market linkages', description: 'Coordinate dispersed collection points and consolidated transport.' },
  { name: 'Migori', focus: 'Pricing and market access', description: 'Support transparent offers, payment records and regional trade.' }
] as const
type County = typeof counties[number]['name']
type Group = { id: number; county: County; name: string; area: string; members: number; paidWomen: number; ppe: number }
type Batch = { id: number; county: County; site: string; input: number; rejected: number; stage: string }
const initialGroups: Group[] = [{ id: 1, county: 'Vihiga', name: 'Example community group', area: 'Luanda (demo)', members: 12, paidWomen: 5, ppe: 8 }]
const initialBatches: Batch[] = [{ id: 1, county: 'Vihiga', site: 'Example compost site', input: 120, rejected: 5, stage: 'Active composting' }]
const stages = ['Intake', 'Active composting', 'Maturation', 'Quality review', 'Released after approval']

export default function CommunityPilot() {
  const [county, setCounty] = useState<County>('Vihiga')
  const [groups, setGroups] = useState(initialGroups)
  const [batches, setBatches] = useState(initialBatches)
  const [channel, setChannel] = useState('Assisted registration')
  const [notice, setNotice] = useState('')
  const selected = counties.find(c => c.name === county)!
  const visibleGroups = groups.filter(g => g.county === county)
  const visibleBatches = batches.filter(b => b.county === county)
  const sum = (key: 'members' | 'paidWomen' | 'ppe') => visibleGroups.reduce((n,g) => n+g[key],0)
  const accepted = visibleBatches.reduce((n,b) => n+b.input-b.rejected,0)
  const field = (data: FormData, name: string) => String(data.get(name) ?? '').trim()
  function addGroup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const name = field(d,'name'), area = field(d,'area')
    const members = Number(d.get('members')), paidWomen = Number(d.get('paidWomen')), ppe = Number(d.get('ppe'))
    if (!name || !area || ![members,paidWomen,ppe].every(Number.isSafeInteger) || members < 1 || paidWomen < 0 || ppe < 0 || paidWomen > members || ppe > members) {
      setNotice('Enter a group name, area and valid member counts. Paid women and PPE coverage cannot exceed membership.'); return
    }
    setGroups(prev => [...prev,{id: Math.max(0,...prev.map(g=>g.id))+1,county,name,area,members,paidWomen,ppe}])
    form.reset(); setNotice('Demo group added. No registration was sent.')
  }
  function addBatch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const site = field(d,'site'), input = Number(d.get('input')), rejected = Number(d.get('rejected'))
    if (!site || !Number.isFinite(input) || !Number.isFinite(rejected) || input <= 0 || rejected < 0 || rejected > input) {
      setNotice('Enter a site and valid weights. Rejected weight cannot exceed input.'); return
    }
    setBatches(prev => [...prev,{id: Math.max(0,...prev.map(b=>b.id))+1,county,site,input,rejected,stage:'Intake'}])
    form.reset(); setNotice('Demo intake recorded. No physical waste movement was verified.')
  }
  const inputClass = 'w-full rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm text-forest'
  const buttonClass = 'rounded-lg bg-forest px-4 py-3 text-sm font-bold text-white hover:bg-forest/80'
  return (
    <section id="community" className="scroll-mt-24 bg-[#E8EDE5] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div><p className="text-xs font-bold uppercase tracking-widest text-forest/70">Community-led circularity</p><h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">Local solutions, shared infrastructure.</h2><p className="mt-4 max-w-3xl text-sm leading-7">Explore a county-specific pilot for community groups, waste picker livelihoods and organic recovery. All figures and records below are illustrative, not live research or operational data.</p></div>
        <div className="rounded-xl border border-forest/15 bg-white p-5">
          <label className="block text-sm font-bold" htmlFor="pilot-county">Pilot county</label>
          <select id="pilot-county" className={inputClass+' mt-2 max-w-sm'} value={county} onChange={e=>{setCounty(e.target.value as County);setNotice('')}}>{counties.map(c=><option key={c.name}>{c.name}</option>)}</select>
          <h3 className="mt-4 text-xl font-bold">{selected.focus}</h3><p className="mt-2 text-sm">{selected.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[{label:'Group members',value:sum('members')},{label:'Women in paid roles',value:sum('paidWomen')},{label:'Members with PPE',value:sum('ppe')},{label:'Accepted organics (kg)',value:Number(accepted.toFixed(2))}].map(m=><div key={m.label} className="rounded-xl bg-white p-4"><p className="text-2xl font-bold">{m.value}</p><p className="mt-2 text-xs">{m.label}</p></div>)}</div>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-xl bg-white p-5"><Users size={24}/><h3 className="mt-3 text-xl font-bold">Community groups</h3><p className="mt-2 text-sm">Record aggregate membership and safety coverage. Use fictional group names only in this demo.</p>
            <form onSubmit={addGroup} className="mt-5 grid gap-3">
              <label className="text-sm">Group name<input className={inputClass} name="name" required maxLength={80}/></label>
              <label className="text-sm">Ward / collection area<input className={inputClass} name="area" required maxLength={80}/></label>
              <label className="text-sm">Members<input className={inputClass} name="members" type="number" min="1" step="1" required/></label>
              <label className="text-sm">Women in paid roles<input className={inputClass} name="paidWomen" type="number" min="0" step="1" required/></label>
              <label className="text-sm">Members with PPE<input className={inputClass} name="ppe" type="number" min="0" step="1" required/></label>
              <button className={buttonClass} type="submit">Add demo group</button>
            </form>
            <div className="mt-5 space-y-2">{visibleGroups.length===0?<p className="text-sm">No demo groups in this county.</p>:visibleGroups.map(g=><div key={g.id} className="rounded-lg border border-forest/15 p-3 text-sm"><strong>{g.name}</strong><p>{g.area} · {g.members} members</p><p>{g.paidWomen} women in paid roles · {g.ppe} with PPE</p></div>)}</div>
          </article>
          <article className="rounded-xl bg-white p-5"><Sprout size={24}/><h3 className="mt-3 text-xl font-bold">Community composting</h3><p className="mt-2 text-sm">Record intake and rejected material before tracking compost treatment. Quality review is required before real agricultural use.</p>
            <form onSubmit={addBatch} className="mt-5 grid gap-3">
              <label className="text-sm">Demo site<input className={inputClass} name="site" required maxLength={80}/></label>
              <label className="text-sm">Incoming organics (kg)<input className={inputClass} name="input" type="number" min="0.01" step="0.01" required/></label>
              <label className="text-sm">Rejected material (kg)<input className={inputClass} name="rejected" type="number" min="0" step="0.01" required/></label>
              <button className={buttonClass} type="submit">Record demo intake</button>
            </form>
            <div className="mt-5 space-y-2">{visibleBatches.length===0?<p className="text-sm">No demo batches in this county.</p>:visibleBatches.map(b=><div key={b.id} className="rounded-lg border border-forest/15 p-3 text-sm"><strong>{b.site}</strong><p>{Number((b.input-b.rejected).toFixed(2))} kg accepted · {b.rejected} kg rejected</p><label className="mt-2 block">Simulated stage<select className={inputClass} value={b.stage} onChange={e=>setBatches(prev=>prev.map(item=>item.id===b.id?{...item,stage:e.target.value}:item))}>{stages.map(s=><option key={s}>{s}</option>)}</select></label></div>)}</div>
          </article>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-xl bg-white p-5"><Phone size={24}/><h3 className="mt-3 text-xl font-bold">Access without a smartphone</h3><label className="mt-3 block text-sm">Preferred channel<select className={inputClass} value={channel} onChange={e=>setChannel(e.target.value)}>{['Assisted registration','WhatsApp','SMS','USSD','Mobile web'].map(c=><option key={c}>{c}</option>)}</select></label><p className="mt-3 text-sm">{channel} selected for demonstration. Messaging, USSD and assisted registration integrations are not connected.</p></article>
          <article className="rounded-xl bg-white p-5"><ShieldCheck size={24}/><h3 className="mt-3 text-xl font-bold">Livelihood and safety priorities</h3><p className="mt-3 text-sm leading-6">Use fair, disclosed prices, verified weights, timely payouts, protective equipment and accessible grievance reporting. Measure paid participation and income outcomes, not collection volume alone.</p></article>
        </div>
        <p role="status" aria-live="polite" className="text-sm font-semibold">{notice}</p>
        <p className="text-xs">Prototype only. Records reset on refresh; no personal details, payments, real registrations, approvals or messages are processed.</p>
      </div>
    </section>
  )
}
