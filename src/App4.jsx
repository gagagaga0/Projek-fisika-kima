import { useState } from 'react'

const phases = {
  plasma: {
    name: 'Plasma',
    icon: 'plasma',
    description: 'Gas yang sangat panas hingga elektronnya terlepas dari atom. Plasma terdiri atas ion dan elektron bebas, sehingga dapat menghantarkan listrik dan dipengaruhi medan magnet.',
    examples: 'Matahari, bintang, petir, dan lampu neon.',
    position: { left: '2.5%', top: '2.5%' },
    color: 'text-amber-500',
  },
  gas: {
    name: 'Gas',
    icon: 'gas',
    description: 'Partikel gas bergerak bebas dan berjauhan. Gas tidak memiliki bentuk maupun volume tetap; ia mengisi seluruh ruang wadahnya.',
    examples: 'Udara, uap air, dan helium di dalam balon.',
    position: { left: '48.5%', top: '2.5%' },
    color: 'text-sky-500',
  },
  solid: {
    name: 'Padat',
    icon: 'solid',
    description: 'Partikelnya tersusun rapat dan hanya bergetar di sekitar posisi tetap. Karena itu, benda padat memiliki bentuk dan volume yang tetap.',
    examples: 'Es, batu, dan logam.',
    position: { left: '31.5%', top: '54%' },
    color: 'text-stone-500',
  },
  liquid: {
    name: 'Cair',
    icon: 'liquid',
    description: 'Partikelnya berdekatan tetapi dapat bergeser satu sama lain. Zat cair memiliki volume tetap, namun bentuknya mengikuti wadah.',
    examples: 'Air, minyak, dan alkohol.',
    position: { left: '72.5%', top: '54%' },
    color: 'text-cyan-500',
  },
}

const transitions = {
  ionization: { label: 'ionisasi', arrow: '←', position: { left: '34%', top: '31%' }, description: 'Gas menerima energi yang cukup besar sehingga atom-atomnya terionisasi dan berubah menjadi plasma.' },
  deionization: { label: 'deionisasi', arrow: '→', position: { left: '34%', top: '13%' }, description: 'Plasma kehilangan energi. Elektron bergabung kembali dengan ion sehingga terbentuk gas.' },
  melting: { label: 'meleleh', arrow: '→', position: { left: '62%', top: '73%' }, description: 'Padatan menyerap kalor hingga partikel-partikelnya dapat bergerak lebih bebas dan menjadi cair.' },
  freezing: { label: 'membeku', arrow: '←', position: { left: '62%', top: '87%' }, description: 'Cairan melepaskan kalor. Gerak partikelnya melambat dan tersusun lebih teratur menjadi padat.' },
  evaporation: { label: 'menguap', arrow: '↗', position: { left: '71%', top: '58%', rotate: '43deg' }, description: 'Cairan menyerap energi; partikel yang cukup energik lepas menjadi gas.' },
  condensation: { label: 'mengembun', arrow: '↙', position: { left: '72%', top: '39%', rotate: '43deg' }, description: 'Gas melepaskan kalor dan partikel-partikelnya berkumpul menjadi cairan.' },
  sublimation: { label: 'menyublim', arrow: '↗', position: { left: '43.5%', top: '45%', rotate: '-43deg' }, description: 'Padatan berubah langsung menjadi gas tanpa melewati fase cair.' },
  deposition: { label: 'deposisi', arrow: '↙', position: { left: '60%', top: '56%', rotate: '-43deg' }, description: 'Gas berubah langsung menjadi padat tanpa melewati fase cair.' },
}

function PhaseIcon({ icon }) {
  if (icon === 'plasma') {
    return (
      <svg aria-hidden="true" viewBox="0 0 64 72" className="h-[58%] w-[48%] drop-shadow-sm">
        <path d="M34 2 15 35h13l-3 34 25-43H36l7-24Z" fill="#f6d34a" stroke="#6b5b23" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m11 26 8 2-4 18 12-17M46 27l9-3-11 16" fill="none" stroke="#857438" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    )
  }
  if (icon === 'gas') {
    return (
      <svg aria-hidden="true" viewBox="0 0 76 58" className="h-[48%] w-[62%] drop-shadow-sm">
        <path d="M17 23a10 10 0 0 1 10-10c3 0 6 1 8 4a11 11 0 0 1 18 1 12 12 0 0 1 5 22H18a9 9 0 0 1-1-17Z" fill="#ccefff" stroke="#1686c4" strokeWidth="2.5" />
        <path d="M8 29h16M7 36h15" stroke="#1686c4" strokeWidth="2" strokeLinecap="round" />
        <path d="M42 4a5 5 0 1 0 0 10h10" fill="#20a4dc" stroke="#1686c4" strokeWidth="2" />
        <path d="M29 47c0-5 7-5 7-10a5 5 0 1 1 10 0v3h6a5 5 0 1 1 0 10H34a5 5 0 0 1-5-3Z" fill="#20a4dc" stroke="#1686c4" strokeWidth="2" />
      </svg>
    )
  }
  if (icon === 'solid') {
    return (
      <svg aria-hidden="true" viewBox="0 0 100 68" className="h-[58%] w-[70%] drop-shadow-sm">
        <ellipse cx="51" cy="56" rx="44" ry="8" fill="#aaa9a2" />
        <path d="M9 48 19 25 36 8l15 5 8 14 12 4 9 16-12 9-37 1Z" fill="#98968d" />
        <path d="m9 48 18 5 13-8-4-14-18-6M36 8l-1 22 16 5 9-8-8-14M53 53l10 2 17-9-10-13-12-5 1 18Z" fill="#aaa8a0" />
        <path d="M9 48 19 25 36 8l15 5 8 14 12 4 9 16-12 9-37 1Z" fill="none" stroke="#817f78" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 64 76" className="h-[60%] w-[48%] drop-shadow-sm">
      <path d="M33 4 10 43a25 25 0 1 0 46 0L33 4Z" fill="#10a9d3" stroke="#0788b2" strokeWidth="2" strokeLinejoin="round" />
      <path d="M33 21 19 46a15 15 0 1 0 28 0L33 21Z" fill="#a4e8f4" />
      <path d="m50 2-9 16a11 11 0 1 0 20 0L50 2Z" fill="#12b8dc" stroke="#0788b2" strokeWidth="1.5" />
      <path d="m50 12-5 9a5 5 0 0 0 10 0l-5-9Z" fill="#a4e8f4" />
    </svg>
  )
}

function PhaseNode({ phase, selected, onSelect }) {
  const data = phases[phase]
  return (
    <button
      aria-pressed={selected}
      className={`absolute z-30 flex aspect-square w-[22%] flex-col items-center justify-center overflow-hidden rounded-full border px-1 shadow-[0_2px_4px_#0002] transition duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 ${selected ? 'border-indigo-400 ring-2 ring-indigo-300/70' : 'border-white'}`}
      style={data.position}
      onClick={onSelect}
      type="button"
    >
      <span className="flex h-[74%] w-full items-center justify-center"><PhaseIcon icon={data.icon} /></span>
      <span className={`absolute bottom-[9%] rounded-md bg-[#fff7d8] px-2 py-1 font-extrabold leading-none ${data.color}`} style={{ fontSize: 'clamp(7px, 2.5vw, 16px)' }}>
        {data.name}
      </span>
    </button>
  )
}

function TransitionButton({ transition, selected, onSelect }) {
  const data = transitions[transition]
  const { rotate, ...position } = data.position
  return (
    <button
      aria-pressed={selected}
      className={`absolute z-40 inline-flex items-center gap-1 rounded px-1 font-semibold leading-tight text-slate-950 transition hover:bg-white/40 focus-visible:outline focus-visible:outline-1 focus-visible:outline-black ${selected ? 'bg-[#fff7d8] ring-1 ring-amber-400' : 'bg-transparent'}`}
      style={{ ...position, fontSize: 'clamp(6px, 1.5vw, 10px)', transform: `translate(-50%, -50%)${rotate ? ` rotate(${rotate})` : ''}` }}
      onClick={onSelect}
      type="button"
    >
      {data.label}
    </button>
  )
}

function App4({ onBack }) {
  const [selectedPhase, setSelectedPhase] = useState('gas')
  const [selectedTransition, setSelectedTransition] = useState(null)
  const [showCondensateDetails, setShowCondensateDetails] = useState(false)
  const activePhase = phases[selectedPhase]
  const activeTransition = selectedTransition ? transitions[selectedTransition] : null

  function selectPhase(phase) {
    setSelectedPhase(phase)
    setSelectedTransition(null)
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a className="flex items-center gap-3 font-bold tracking-tight" href="#tabel" onClick={onBack}>
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-700 text-lg text-white">P</span>
            <span>Unsur<span className="text-indigo-700">pedia</span></span>
          </a>
          <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700" onClick={onBack} type="button">
            Tabel Periodik
          </button>
        </div>
      </header>

      <article className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <section className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-indigo-700 shadow-sm">
            <span className="size-1.5 rounded-full bg-indigo-600" /> Fisika dasar
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Wujud Materi</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            Materi dapat berubah wujud saat menerima atau melepaskan energi. Pilih wujud atau proses pada diagram untuk melihat penjelasannya.
          </p>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <section aria-label="Diagram interaktif perubahan wujud materi" className="overflow-hidden bg-[#d9b4e5]">
              <div className="relative mx-auto aspect-[554/270] w-full">
                <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 554 270" fill="none">
                  <defs>
                    <marker id="matter-arrowhead" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
                      <path d="M0 0L10 5L0 10Z" fill="#050505" />
                    </marker>
                  </defs>
                  <g stroke="#050505" strokeWidth="7" strokeLinecap="round" markerEnd="url(#matter-arrowhead)">
                    <path d="M151 39H250" />
                    <path d="M252 83H153" />
                    <path d="M308 198H379" />
                    <path d="M379 230H308" />
                    <path d="M367 83L433 139" />
                    <path d="M410 165L360 110" />
                    <path d="M234 177L285 94" />
                    <path d="M296 103L260 168" />
                  </g>
                </svg>
                {Object.keys(phases).map((phase) => (
                  <PhaseNode
                    key={phase}
                    phase={phase}
                    selected={selectedPhase === phase && !activeTransition}
                    onSelect={() => selectPhase(phase)}
                  />
                ))}
                <TransitionButton transition="deionization" selected={selectedTransition === 'deionization'} onSelect={() => setSelectedTransition('deionization')} />
                <TransitionButton transition="ionization" selected={selectedTransition === 'ionization'} onSelect={() => setSelectedTransition('ionization')} />
                <TransitionButton transition="melting" selected={selectedTransition === 'melting'} onSelect={() => setSelectedTransition('melting')} />
                <TransitionButton transition="freezing" selected={selectedTransition === 'freezing'} onSelect={() => setSelectedTransition('freezing')} />
                <TransitionButton transition="condensation" selected={selectedTransition === 'condensation'} onSelect={() => setSelectedTransition('condensation')} />
                <TransitionButton transition="evaporation" selected={selectedTransition === 'evaporation'} onSelect={() => setSelectedTransition('evaporation')} />
                <TransitionButton transition="sublimation" selected={selectedTransition === 'sublimation'} onSelect={() => setSelectedTransition('sublimation')} />
                <TransitionButton transition="deposition" selected={selectedTransition === 'deposition'} onSelect={() => setSelectedTransition('deposition')} />
              </div>
            </section>

            <section aria-live="polite" className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-7">
              {activeTransition ? (
                <>
                  <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-indigo-700">
                    <span aria-hidden="true" className="text-sm">{activeTransition.arrow}</span> Perubahan wujud
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight">{activeTransition.label}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{activeTransition.description}</p>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-indigo-700">Wujud materi</span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight">{activePhase.name}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{activePhase.description}</p>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600"><strong className="text-slate-800">Contoh:</strong> {activePhase.examples}</p>
                </>
              )}
            </section>
          </div>

          <aside className={`relative overflow-hidden rounded-3xl border p-5 shadow-lg transition sm:p-6 ${showCondensateDetails ? 'border-violet-300 bg-violet-50' : 'border-violet-100 bg-white'}`}>
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-violet-200/50 blur-2xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">
              <span className="size-1.5 rounded-full bg-violet-500" /> Wujud ekstrem
            </span>
            <button
              aria-expanded={showCondensateDetails}
              className="relative mt-4 flex w-full flex-col items-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950 via-indigo-900 to-slate-950 p-6 text-center text-white shadow-lg shadow-indigo-950/20 transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-offset-4"
              onClick={() => setShowCondensateDetails((visible) => !visible)}
              type="button"
            >
              <span aria-hidden="true" className="mb-4 grid size-20 place-items-center rounded-[1.5rem] border border-white/15 bg-gradient-to-br from-white/20 to-white/5 text-4xl text-violet-200 shadow-inner">✧</span>
              <span className="text-lg font-extrabold leading-tight sm:text-xl">Kondensat<br />Bose–Einstein</span>
              <span className="mt-4 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-violet-100">
                {showCondensateDetails ? 'Sembunyikan penjelasan' : 'Klik untuk penjelasan'}
              </span>
            </button>
            <p className="relative mt-4 text-sm leading-6 text-slate-600">
              Wujud yang terbentuk ketika gas boson didinginkan hingga mendekati nol mutlak.
            </p>
            {showCondensateDetails && (
              <div aria-live="polite" className="relative mt-4 space-y-3 rounded-2xl border border-violet-100 bg-white/90 p-4 text-sm leading-6 text-slate-600 shadow-sm">
                <p>Pada suhu amat rendah, banyak atom menempati keadaan kuantum terendah yang sama dan berperilaku seperti satu sistem kuantum.</p>
                <p className="border-t border-slate-100 pt-3"><strong className="text-slate-800">Suhu:</strong> mendekati 0 K (−273,15 °C).</p>
                <p><strong className="text-slate-800">Contoh:</strong> atom rubidium yang didinginkan di laboratorium.</p>
              </div>
            )}
          </aside>
        </div>
      </article>
    </main>
  )
}

export default App4