import { useMemo, useState, type FormEvent } from 'react'
import {
  Activity, ArrowUpRight, BadgeCheck, Bell, Boxes, Building2,
  CalendarDays, Check, ChevronDown, CircleHelp, ClipboardList, Download,
  Factory, Filter, Leaf, MapPin, Package, Recycle, Search, Settings, ShieldCheck,
  Truck, Users, Wallet, Weight, Menu, X
} from 'lucide-react'

type Role = 'customer' | 'collector' | 'facility' | 'marketplace' | 'admin' | 'county'
type Item = { id: string; title: string; detail: string; status: string; amount: string; date: string }

const roles: { id: Role; label: string; icon: typeof Users; description: string }[] = [
  { id: 'customer', label: 'Customer', icon: Users, description: 'Manage premises, pickups and service history' },
  { id: 'collector', label: 'Collector', icon: Truck, description: 'Dispatch, field jobs and collection records' },
  { id: 'facility', label: 'Facility ERP', icon: Factory, description: 'Intake, weighing, sorting and inventory' },
  { id: 'marketplace', label: 'Marketplace', icon: Recycle, description: 'Recovered materials, offers and orders' },
  { id: 'admin', label: 'Superadmin', icon: ShieldCheck, description: 'Network operations and platform oversight' },
  { id: 'county', label: 'County & partners', icon: Building2, description: 'Service coverage and environmental impact' }
]

const records: Record<Role, Item[]> = {
  customer: [
    { id: 'REQ-2048', title: 'Mixed household waste', detail: 'Kakamega · Weekly pickup', status: 'Scheduled', amount: '—', date: '04 Dec 2026' },
    { id: 'REQ-2041', title: 'Organic waste', detail: 'Luanda · 3 collection bags', status: 'Collected', amount: 'KES 350', date: '02 Dec 2026' },
    { id: 'REQ-2037', title: 'Plastic & bottles', detail: 'Luanda · Segregated', status: 'Completed', amount: 'KES 250', date: '29 Nov 2026' }
  ],
  collector: [
    { id: 'JOB-091', title: 'Household route · Luanda', detail: '8 stops · Team Alpha', status: 'In progress', amount: '8 stops', date: 'Today' },
    { id: 'JOB-088', title: 'Market waste collection', detail: 'Luanda market · 12 bags', status: 'Assigned', amount: '12 bags', date: 'Today' },
    { id: 'JOB-082', title: 'Business pickup', detail: 'Kakamega · 4 bins', status: 'Verified', amount: '4 bins', date: 'Yesterday' }
  ],
  facility: [
    { id: 'BATCH-341', title: 'Mixed plastics intake', detail: 'Sorting line A · PET/HDPE', status: 'Processing', amount: '420 kg', date: 'Today' },
    { id: 'BATCH-339', title: 'Organic material', detail: 'Composting bay · Incoming', status: 'Received', amount: '680 kg', date: 'Today' },
    { id: 'BATCH-332', title: 'Cardboard bales', detail: 'Warehouse 1 · Grade A', status: 'Stored', amount: '310 kg', date: '02 Dec 2026' }
  ],
  marketplace: [
    { id: 'LOT-771', title: 'PET flakes · washed', detail: 'Grade A · Western region', status: 'Available', amount: '1,200 kg', date: 'Updated today' },
    { id: 'LOT-765', title: 'HDPE regrind', detail: 'Mixed colour · Grade B', status: 'Offer received', amount: '800 kg', date: '02 Dec 2026' },
    { id: 'LOT-759', title: 'Sorted cardboard', detail: 'Baled · Grade A', status: 'Reserved', amount: '2,400 kg', date: '30 Nov 2026' }
  ],
  admin: [
    { id: 'ORG-051', title: 'Western Green Collectors', detail: 'Collector group · Verification review', status: 'Pending review', amount: '14 members', date: 'Today' },
    { id: 'ORG-048', title: 'EcoLoop Recyclers', detail: 'Recycling partner · Documents submitted', status: 'Pending review', amount: 'Partner', date: 'Yesterday' },
    { id: 'ORG-042', title: 'HOTT Luanda operations', detail: 'Internal team · Active', status: 'Active', amount: '9 users', date: '01 Dec 2026' }
  ],
  county: [
    { id: 'AREA-014', title: 'Luanda service coverage', detail: 'Households and business premises', status: 'Active', amount: 'Demo area', date: 'Updated today' },
    { id: 'PROG-008', title: 'Community segregation drive', detail: 'Public awareness · Pilot', status: 'In progress', amount: '3 wards', date: '02 Dec 2026' },
    { id: 'RPT-026', title: 'Monthly recovery summary', detail: 'Material diversion · Draft report', status: 'Draft', amount: 'November', date: '01 Dec 2026' }
  ]
}

const copy: Record<Role, { eyebrow: string; title: string; subtitle: string; metrics: [string, string, string, string][]; actions: string[] }> = {
  customer: { eyebrow: 'CUSTOMER PORTAL', title: 'Your waste, handled better.', subtitle: 'Request a collection, manage your premises and keep track of every service.', metrics: [['Upcoming pickups', '1', '+1 this week', 'calendar'], ['Completed services', '12', '+3 this month', 'check'], ['Estimated materials', '86 kg', 'Across 30 days', 'weight'], ['Account balance', 'KES 600', 'Demo balance', 'wallet']], actions: ['Request a pickup', 'Add a premises', 'View service calendar'] },
  collector: { eyebrow: 'FIELD OPERATIONS', title: 'Today’s collection runs.', subtitle: 'Your assigned work, route progress and verified handovers in one place.', metrics: [['Assigned jobs', '8', '3 routes', 'jobs'], ['Completed stops', '5 / 8', '62% of route', 'check'], ['Collected weight', '— kg', 'Enter at handover', 'weight'], ['Pending sync', '2', 'Demo records', 'activity']], actions: ['Open route board', 'Record collection', 'Report an issue'] },
  facility: { eyebrow: 'FACILITY OPERATIONS', title: 'Material recovery overview.', subtitle: 'Track intake, sorting, inventory and dispatch across your facility.', metrics: [['Material received', '1.41 t', 'Today · demo', 'weight'], ['In processing', '420 kg', '1 active batch', 'activity'], ['Inventory lots', '18', 'Across material grades', 'boxes'], ['Dispatch queue', '3', 'Awaiting release', 'truck']], actions: ['Record intake', 'Create batch', 'Prepare dispatch'] },
  marketplace: { eyebrow: 'RECOVERY MARKETPLACE', title: 'Move materials into value.', subtitle: 'Discover verified material lots and manage buyer and supplier orders.', metrics: [['Available listings', '24', 'Demo inventory', 'boxes'], ['Buyer requests', '7', 'Awaiting response', 'users'], ['Orders in progress', '5', 'Across the network', 'activity'], ['Materials listed', '4.8 t', 'Demo quantity', 'weight']], actions: ['Browse materials', 'List a material', 'Post a buyer request'] },
  admin: { eyebrow: 'NETWORK CONTROL', title: 'The network at a glance.', subtitle: 'Review organisations, monitor operations and maintain platform standards.', metrics: [['Registered organisations', '42', 'Demo accounts', 'building'], ['Pending verification', '6', 'Needs review', 'shield'], ['Active service jobs', '31', 'Across demo areas', 'truck'], ['Reported incidents', '2', 'Needs attention', 'activity']], actions: ['Review registrations', 'Manage users', 'View audit activity'] },
  county: { eyebrow: 'COUNTY & PARTNER INTELLIGENCE', title: 'Measure service and impact.', subtitle: 'Follow coverage, programme activity and material recovery indicators.', metrics: [['Service areas', '4', 'Demo coverage', 'map'], ['Active programmes', '3', 'Pilot initiatives', 'leaf'], ['Recovery recorded', '2.4 t', 'Demo reporting period', 'weight'], ['Reports to review', '2', 'Draft reports', 'jobs']], actions: ['Explore coverage', 'Review programmes', 'Generate impact report'] }
}

const metricIconMap: Record<string, typeof CalendarDays> = { calendar: CalendarDays, check: BadgeCheck, weight: Weight, wallet: Wallet, jobs: ClipboardList, activity: Activity, boxes: Boxes, truck: Truck, users: Users, building: Building2, shield: ShieldCheck, map: MapPin, leaf: Leaf }
const iconFor = (key: string) => metricIconMap[key] || Package

export default function Workspace() {
  const [role, setRole] = useState<Role>('customer')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [notice, setNotice] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [entries, setEntries] = useState<Record<Role, Item[]>>(records)
  const [dialog, setDialog] = useState('')
  const [formTitle, setFormTitle] = useState('')
  const [formDetail, setFormDetail] = useState('')
  const [formAmount, setFormAmount] = useState('')
  const [grossWeight, setGrossWeight] = useState('')
  const [tareWeight, setTareWeight] = useState('')
  const [detailItem, setDetailItem] = useState<Item | null>(null)
  const current = copy[role]
  const visible = useMemo(() => entries[role].filter(item => (filter === 'All' || item.status === filter) && (item.title + item.detail + item.id).toLowerCase().includes(query.toLowerCase())), [entries, role, filter, query])
  const statuses = ['All', ...Array.from(new Set(entries[role].map(item => item.status)))]
  const action = (label: string) => {
    setDialog(label)
    setFormTitle('')
    setFormDetail('')
    setFormAmount('')
    setGrossWeight('')
    setTareWeight('')
    setNotice('')
  }
  const advanceRecord = (item: Item) => {
    const transitions: Record<Role, Record<string, string>> = {
      customer: { Requested: 'Scheduled', Scheduled: 'Collected', Collected: 'Completed' },
      collector: { Assigned: 'In progress', 'In progress': 'Completed', Recorded: 'Completed' },
      facility: { Received: 'Processing', Processing: 'Stored', Stored: 'Dispatched' },
      marketplace: { Available: 'Reserved', Reserved: 'Sold', 'Offer received': 'Reserved' },
      admin: { 'Pending review': 'Verified' },
      county: { Draft: 'Published', 'In progress': 'Completed' }
    }
    const nextStatus = transitions[role][item.status]
    if (!nextStatus) {
      setNotice(`No further demo transition is configured for ${item.id}.`)
      return
    }
    setEntries(previous => ({
      ...previous,
      [role]: previous[role].map(record => record.id === item.id ? { ...record, status: nextStatus } : record)
    }))
    setDetailItem({ ...item, status: nextStatus })
    setNotice(`${item.id} moved to “${nextStatus}” in this browser preview only.`)
  }
  const submitDemoRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formTitle.trim()) return
    const gross = Number(grossWeight)
    const tare = Number(tareWeight)
    if (role === 'facility' && grossWeight && tareWeight && (gross <= 0 || tare < 0 || tare >= gross)) {
      setNotice('Check the scale readings: gross must be greater than zero and tare must be lower than gross.')
      return
    }
    const calculatedNet = grossWeight && tareWeight ? `${(gross - tare).toFixed(1)} kg net` : ''
    const prefix: Record<Role, string> = { customer: 'REQ', collector: 'JOB', facility: 'BATCH', marketplace: 'LOT', admin: 'ORG', county: 'RPT' }
    const next: Item = {
      id: `${prefix[role]}-DEMO-${Date.now().toString().slice(-5)}`,
      title: formTitle.trim(),
      detail: formDetail.trim() || 'Created in local preview',
      status: role === 'customer' ? 'Requested' : role === 'collector' ? 'Recorded' : role === 'facility' ? 'Received' : role === 'marketplace' ? 'Available' : role === 'admin' ? 'Pending review' : 'Draft',
      amount: formAmount.trim() || calculatedNet || '—',
      date: 'Just now · demo'
    }
    setEntries(previous => ({ ...previous, [role]: [next, ...previous[role]] }))
    setFilter('All')
    setQuery('')
    setDialog('')
    setNotice(`${next.id} created in this browser preview only. It has not been sent to a live service.`)
  }

  return (
    <section id="workspaces" className="bg-[#F2F5EF] px-4 py-20 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.28em] text-[#438C59]">06 / Platform preview</p><h2 className="font-display text-4xl font-semibold tracking-[-.055em] text-[#102F2B] sm:text-5xl">One network. Six workspaces.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#102F2B]/60">Explore how each participant will use the HOTT platform. Switch roles to preview the experience.</p></div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#438C59]/25 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#438C59]"><span className="h-2 w-2 rounded-full bg-[#438C59]"/> Interactive demo · Sample data</span>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-[#173E35]/10 bg-white shadow-[0_24px_80px_rgba(16,47,43,.08)]">
          <div className="flex min-h-[720px]">
            <aside className={`${mobileNav ? 'fixed inset-0 z-[150] flex' : 'hidden'} w-[270px] shrink-0 flex-col bg-[#102F2B] p-5 text-white lg:static lg:flex`}>
              <div className="mb-10 flex items-center justify-between"><div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#B8E3B8] text-[#102F2B]"><Recycle size={19}/></span><div><p className="font-display text-sm font-extrabold">HOTT<span className="text-[#B8E3B8]">.</span></p><p className="text-[9px] uppercase tracking-[.2em] text-white/50">Ventures platform</p></div></div><button className="lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close workspace menu"><X size={19}/></button></div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/40">Switch workspace</p>
              <div className="space-y-1">{roles.map(({id,label,icon: Icon}) => <button key={id} onClick={() => {setRole(id);setFilter('All');setQuery('');setMobileNav(false);setNotice('')}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs transition ${role===id ? 'bg-[#B8E3B8] font-bold text-[#102F2B]' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}><Icon size={17}/>{label}{role===id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#438C59]"/>}</button>)}</div>
              <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.06] p-4"><div className="mb-2 flex items-center gap-2 text-[#B8E3B8]"><CircleHelp size={15}/><span className="text-[10px] font-bold">Demo environment</span></div><p className="text-[10px] leading-5 text-white/50">Sample records only. No live accounts, GPS tracking or payments are connected.</p></div>
            </aside>

            <div className="min-w-0 flex-1 bg-[#F8FAF7]">
              <header className="flex items-center justify-between border-b border-[#102F2B]/[.08] bg-white px-5 py-4 sm:px-8">
                <div className="flex items-center gap-3"><button onClick={() => setMobileNav(true)} className="rounded-lg border border-[#102F2B]/10 p-2 text-[#102F2B] lg:hidden" aria-label="Open workspace menu"><Menu size={17}/></button><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#438C59]">{current.eyebrow}</p><p className="mt-1 text-xs font-semibold text-[#102F2B]">{roles.find(r=>r.id===role)?.label} workspace</p></div></div>
                <div className="flex items-center gap-2"><span className="hidden text-[10px] text-[#102F2B]/45 sm:inline">Preview mode</span><button onClick={() => setNotice('Notifications are not connected in this demo.')} className="relative rounded-full border border-[#102F2B]/10 p-2.5 text-[#102F2B]" aria-label="Notifications"><Bell size={16}/><i className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#438C59]"/></button><button onClick={() => setNotice('Settings will be available after account and backend setup.')} className="rounded-full border border-[#102F2B]/10 p-2.5 text-[#102F2B]" aria-label="Settings"><Settings size={16}/></button><div className="grid h-9 w-9 place-items-center rounded-full bg-[#DDEBDD] text-[10px] font-bold text-[#102F2B]">HV</div></div>
              </header>
              <div className="p-5 sm:p-8">
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h3 className="font-display text-2xl font-bold tracking-tight text-[#102F2B] sm:text-3xl">{current.title}</h3><p className="mt-2 max-w-xl text-xs leading-6 text-[#102F2B]/55">{current.subtitle}</p></div><button onClick={() => action(current.actions[0])} className="inline-flex w-fit items-center gap-2 rounded-full bg-[#102F2B] px-5 py-3 text-[11px] font-bold text-white transition hover:bg-[#438C59]">{current.actions[0]} <ArrowUpRight size={14}/></button></div>

                <div className="mb-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{current.metrics.map(([label,value,foot,icon],i) => {const Icon=iconFor(icon);return <article key={label} className="rounded-2xl border border-[#102F2B]/[.08] bg-white p-4 sm:p-5"><div className="mb-5 flex items-center justify-between"><p className="text-[10px] font-medium text-[#102F2B]/55">{label}</p><span className="grid h-8 w-8 place-items-center rounded-xl bg-[#E8F2E7] text-[#438C59]"><Icon size={15}/></span></div><p className="font-display text-2xl font-bold tracking-tight text-[#102F2B]">{value}</p><p className="mt-1 text-[9px] text-[#102F2B]/40">{foot}</p></article>})}</div>

                <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_auto]"><div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{current.actions.slice(1).map((label,i)=><button key={label} onClick={()=>action(label)} className="flex items-center justify-between rounded-xl border border-[#102F2B]/10 bg-white px-4 py-3 text-left text-[10px] font-bold text-[#102F2B] transition hover:border-[#438C59]/40 hover:bg-[#F2F8F0]">{label}<ArrowUpRight size={14} className="text-[#438C59]"/></button>)}</div><button onClick={()=>setNotice('Export is a demo placeholder. Data export will be connected to verified records later.')} className="flex items-center justify-center gap-2 rounded-xl border border-[#102F2B]/10 bg-white px-4 py-3 text-[10px] font-bold text-[#102F2B]"><Download size={14}/> Export</button></div>

                {dialog && <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#071D1A]/60 p-4" role="dialog" aria-modal="true" aria-labelledby="workspace-dialog-title">
                  <form onSubmit={submitDemoRecord} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
                    <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#438C59]">Local preview action</p><h4 id="workspace-dialog-title" className="mt-2 font-display text-2xl font-bold text-[#102F2B]">{dialog}</h4><p className="mt-2 text-xs leading-5 text-[#102F2B]/55">Create a sample record to test the workflow. Nothing is sent to a server.</p></div><button type="button" onClick={() => setDialog('')} aria-label="Close form" className="rounded-full border border-[#102F2B]/10 p-2"><X size={16}/></button></div>
                    <label className="mb-4 block text-[10px] font-semibold text-[#102F2B]">Name / item title<input required value={formTitle} onChange={event => setFormTitle(event.target.value)} placeholder={role === 'customer' ? 'e.g. Household waste pickup' : role === 'facility' ? 'e.g. PET bottle intake' : 'Enter a title'} className="mt-2 w-full rounded-xl border border-[#102F2B]/15 px-4 py-3 text-xs outline-none focus:border-[#438C59]"/></label>
                    <label className="mb-4 block text-[10px] font-semibold text-[#102F2B]">Location / notes<input value={formDetail} onChange={event => setFormDetail(event.target.value)} placeholder="Area, material type, route or notes" className="mt-2 w-full rounded-xl border border-[#102F2B]/15 px-4 py-3 text-xs outline-none focus:border-[#438C59]"/></label>
                    {role === 'facility' && <div className="mb-4 rounded-2xl border border-[#438C59]/20 bg-[#F2F7F1] p-4">
                      <p className="mb-3 text-[10px] font-bold text-[#102F2B]">Scale readings · optional</p>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="text-[9px] font-semibold text-[#102F2B]/70">Gross weight (kg)<input type="number" min="0" step="0.1" value={grossWeight} onChange={event=>setGrossWeight(event.target.value)} placeholder="e.g. 145.0" className="mt-2 w-full rounded-lg border border-[#102F2B]/15 bg-white px-3 py-2.5 text-xs outline-none focus:border-[#438C59]"/></label>
                        <label className="text-[9px] font-semibold text-[#102F2B]/70">Tare weight (kg)<input type="number" min="0" step="0.1" value={tareWeight} onChange={event=>setTareWeight(event.target.value)} placeholder="e.g. 25.0" className="mt-2 w-full rounded-lg border border-[#102F2B]/15 bg-white px-3 py-2.5 text-xs outline-none focus:border-[#438C59]"/></label>
                      </div>
                      <p className="mt-3 text-[10px] font-semibold text-[#245B37]">Net weight: {grossWeight && tareWeight && Number(grossWeight) > Number(tareWeight) ? `${(Number(grossWeight)-Number(tareWeight)).toFixed(1)} kg` : 'Enter valid gross and tare readings'}</p>
                    </div>}
                    <label className="mb-6 block text-[10px] font-semibold text-[#102F2B]">Quantity / reference (optional)<input value={formAmount} onChange={event => setFormAmount(event.target.value)} placeholder="e.g. 4 bags, 120 kg" className="mt-2 w-full rounded-xl border border-[#102F2B]/15 px-4 py-3 text-xs outline-none focus:border-[#438C59]"/></label>
                    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={() => setDialog('')} className="rounded-full border border-[#102F2B]/15 px-5 py-3 text-[10px] font-bold text-[#102F2B]">Cancel</button><button type="submit" className="rounded-full bg-[#102F2B] px-5 py-3 text-[10px] font-bold text-white hover:bg-[#438C59]">Add demo record</button></div>
                  </form>
                </div>}
                {detailItem && <div className="fixed inset-0 z-[210] flex items-center justify-center bg-[#071D1A]/60 p-4" role="dialog" aria-modal="true" aria-labelledby="record-detail-title">
                  <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#438C59]">Record details · local demo</p><h4 id="record-detail-title" className="mt-2 font-display text-2xl font-bold text-[#102F2B]">{detailItem.title}</h4><p className="mt-1 text-[10px] text-[#102F2B]/45">{detailItem.id} · {detailItem.date}</p></div>
                      <button onClick={()=>setDetailItem(null)} aria-label="Close record details" className="rounded-full border border-[#102F2B]/10 p-2"><X size={16}/></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-[#F2F7F1] p-4"><p className="text-[9px] uppercase tracking-wider text-[#102F2B]/45">Current status</p><p className="mt-2 text-sm font-bold text-[#245B37]">{detailItem.status}</p></div>
                      <div className="rounded-xl bg-[#F2F7F1] p-4"><p className="text-[9px] uppercase tracking-wider text-[#102F2B]/45">Quantity / value</p><p className="mt-2 text-sm font-bold text-[#102F2B]">{detailItem.amount}</p></div>
                    </div>
                    <div className="mt-3 rounded-xl border border-[#102F2B]/10 p-4"><p className="text-[9px] uppercase tracking-wider text-[#102F2B]/45">Location and notes</p><p className="mt-2 text-xs leading-5 text-[#102F2B]">{detailItem.detail}</p></div>
                    <p className="mt-4 text-[10px] leading-5 text-[#102F2B]/45">This status change is stored only in this page's temporary browser state. No user, customer, collector or facility is notified.</p>
                    <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                      <button onClick={()=>setDetailItem(null)} className="rounded-full border border-[#102F2B]/15 px-5 py-3 text-[10px] font-bold text-[#102F2B]">Close</button>
                      <button onClick={()=>advanceRecord(detailItem)} className="rounded-full bg-[#102F2B] px-5 py-3 text-[10px] font-bold text-white hover:bg-[#438C59]">Advance workflow <ArrowUpRight size={13} className="ml-1 inline"/></button>
                    </div>
                  </div>
                </div>}
                {notice && <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-[#438C59]/20 bg-[#EAF4E9] px-4 py-3 text-[10px] leading-5 text-[#245B37]" role="status"><span><Check size={13} className="mr-2 inline"/>{notice}</span><button onClick={()=>setNotice('')} aria-label="Dismiss notice"><X size={14}/></button></div>}

                <div className="overflow-hidden rounded-2xl border border-[#102F2B]/[.08] bg-white">
                  <div className="flex flex-col justify-between gap-3 border-b border-[#102F2B]/[.08] p-4 sm:flex-row sm:items-center sm:px-5"><div><h4 className="text-xs font-bold text-[#102F2B]">{role==='customer'?'Recent service requests':role==='collector'?'Assigned collection jobs':role==='facility'?'Recent material batches':role==='marketplace'?'Material listings':role==='admin'?'Organisation review queue':'Programme & reporting activity'}</h4><p className="mt-1 text-[9px] text-[#102F2B]/40">Illustrative records · Not connected to live operations</p></div><div className="flex flex-col gap-2 sm:flex-row"><label className="flex items-center gap-2 rounded-lg border border-[#102F2B]/10 px-3 py-2"><Search size={13} className="text-[#102F2B]/35"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search records" className="w-full bg-transparent text-[10px] outline-none placeholder:text-[#102F2B]/35 sm:w-32"/></label><label className="flex items-center gap-2 rounded-lg border border-[#102F2B]/10 px-3 py-2"><Filter size={13} className="text-[#102F2B]/35"/><select value={filter} onChange={e=>setFilter(e.target.value)} className="max-w-[145px] bg-transparent text-[10px] outline-none">{statuses.map(s=><option key={s}>{s}</option>)}</select><ChevronDown size={12}/></label></div></div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-[#F8FAF7] text-[9px] uppercase tracking-wider text-[#102F2B]/40"><tr><th className="px-5 py-3 font-semibold">Reference / item</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Quantity / value</th><th className="px-4 py-3 font-semibold">Date</th><th className="px-5 py-3 text-right font-semibold">View</th></tr></thead><tbody className="divide-y divide-[#102F2B]/[.06]">{visible.map(item=><tr key={item.id} className="text-[10px] text-[#102F2B]"><td className="px-5 py-4"><p className="font-bold">{item.title}</p><p className="mt-1 text-[9px] text-[#102F2B]/45">{item.id} · {item.detail}</p></td><td className="px-4 py-4"><span className="whitespace-nowrap rounded-full bg-[#EAF4E9] px-2.5 py-1 text-[9px] font-semibold text-[#347447]">{item.status}</span></td><td className="px-4 py-4 font-semibold">{item.amount}</td><td className="px-4 py-4 text-[#102F2B]/50">{item.date}</td><td className="px-5 py-4 text-right"><button onClick={()=>setDetailItem(item)} className="rounded-full border border-[#102F2B]/10 px-3 py-1.5 text-[9px] font-bold hover:bg-[#F2F8F0]">Details</button></td></tr>)}{visible.length===0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-[10px] text-[#102F2B]/45">No records match this search. Try another term or status.</td></tr>}</tbody></table></div>
                  <div className="flex items-center justify-between border-t border-[#102F2B]/[.08] px-5 py-3 text-[9px] text-[#102F2B]/40"><span>Showing {visible.length} of {entries[role].length} demo records</span><span>Updated for preview</span></div>
                </div>
                <p className="mt-4 text-center text-[9px] leading-5 text-[#102F2B]/35">All figures and records shown are sample data for interface review. Authentication, payments, GPS, notifications and live reporting are not connected.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
