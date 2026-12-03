import { useState } from 'react'

const atomParts = [
  {
    id: 'electron',
    label: 'Electron',
    symbol: 'e⁻',
    color: 'cyan',
    mass: '9.109 × 10⁻³¹ kg',
    charge: '−e',
    discovered: '1897',
    discoverer: 'J. J. Thomson',
    history: 'J. J. Thomson mengidentifikasi elektron pada 1897 melalui penelitian sinar katode. Pengukuran rasio muatan terhadap massa menunjukkan bahwa sinar tersebut terdiri dari partikel bermuatan yang jauh lebih kecil daripada atom.',
    method: 'Thomson melewatkan sinar katode melalui medan listrik dan magnet. Pembelokan sinar menunjukkan tanda muatan dan memungkinkan rasio e/m dihitung. Robert Millikan kemudian mengukur besar muatan elektron melalui eksperimen tetes minyak pada 1909–1911.',
    role: 'Elektron membentuk awan kuantum di sekitar inti atom. Elektron terlibat dalam ikatan kimia, arus listrik, dan hampir semua proses elektronik. Gambar orbit pada halaman ini hanya ilustrasi; elektron tidak bergerak pada lintasan planet yang tetap.',
    equation: 'iℏ ∂ψ/∂t = Ĥψ  (persamaan Schrödinger)',
  },
  {
    id: 'nucleus',
    label: 'Nucleus',
    symbol: 'A',
    color: 'violet',
    mass: 'Hampir seluruh massa atom',
    charge: 'Positif',
    discovered: '1911',
    discoverer: 'Ernest Rutherford; eksperimen Geiger–Marsden',
    history: 'Model inti atom diajukan Ernest Rutherford pada 1911 setelah menafsirkan hasil hamburan partikel alfa. Eksperimen dilakukan Hans Geiger dan Ernest Marsden di bawah arahan Rutherford pada 1909.',
    method: 'Partikel alfa ditembakkan ke lembaran emas yang sangat tipis. Sebagian besar menembus lurus, tetapi sejumlah kecil dibelokkan tajam. Rutherford menyimpulkan bahwa atom sebagian besar ruang kosong dan muatan positif serta massa terkonsentrasi pada inti kecil.',
    role: 'Inti atom tersusun dari proton dan neutron yang diikat oleh interaksi kuat. Jumlah proton menentukan jenis unsur, sedangkan neutron berperan pada isotop dan kestabilan inti.',
    equation: 'R ≈ r₀ A^(1/3),  dengan r₀ ≈ 1.2 fm',
  },
  {
    id: 'proton',
    label: 'Proton',
    symbol: 'p⁺',
    color: 'rose',
    mass: '1.673 × 10⁻²⁷ kg',
    charge: '+e',
    discovered: '1917–1919',
    discoverer: 'Ernest Rutherford',
    history: 'Ernest Rutherford mengidentifikasi inti hidrogen sebagai partikel fundamental setelah eksperimen transmutasi nitrogen pada 1917, yang dipublikasikan pada 1919. Ia memperkenalkan nama “proton” pada 1920.',
    method: 'Rutherford menembaki gas nitrogen dengan partikel alfa. Ia mengamati inti hidrogen yang terpental, lalu menafsirkan bahwa inti nitrogen dapat berubah dan mengeluarkan inti hidrogen. Partikel positif tersebut kemudian dikenal sebagai proton.',
    role: 'Proton berada di dalam inti atom. Jumlah proton (nomor atom Z) menentukan identitas unsur; proton juga tersusun dari dua quark up dan satu quark down yang terikat gluon.',
    equation: 'p = uud,  Qₚ = +e',
  },
  {
    id: 'neutron',
    label: 'Neutron',
    symbol: 'n⁰',
    color: 'amber',
    mass: '1.675 × 10⁻²⁷ kg',
    charge: '0',
    discovered: '1932',
    discoverer: 'James Chadwick',
    history: 'James Chadwick menemukan neutron pada 1932, membuktikan keberadaan partikel netral yang sebelumnya diusulkan untuk menjelaskan massa inti atom.',
    method: 'Chadwick menembaki berilium dengan partikel alfa. Radiasi netral yang dihasilkan diarahkan ke parafin dan memukul proton keluar. Dari energi serta daya tembusnya, ia menunjukkan bahwa radiasi itu terdiri dari partikel netral dengan massa mendekati proton.',
    role: 'Neutron berada di dalam sebagian besar inti atom. Neutron membantu mengikat inti melalui interaksi kuat, menentukan isotop, dan dalam keadaan bebas dapat meluruh menjadi proton, elektron, dan antineutrino elektron.',
    equation: 'n → p⁺ + e⁻ + ν̄ₑ  (peluruhan beta)',
  },
]

const partColors = {
  cyan: {
    tile: 'border-cyan-400 bg-cyan-50 text-cyan-950',
    dot: 'bg-cyan-400 shadow-cyan-300/70',
    glow: 'from-cyan-400/20',
  },
  violet: {
    tile: 'border-violet-400 bg-violet-50 text-violet-950',
    dot: 'bg-violet-400 shadow-violet-300/70',
    glow: 'from-violet-400/20',
  },
  rose: {
    tile: 'border-rose-400 bg-rose-50 text-rose-950',
    dot: 'bg-rose-400 shadow-rose-300/70',
    glow: 'from-rose-400/20',
  },
  amber: {
    tile: 'border-amber-400 bg-amber-50 text-amber-950',
    dot: 'bg-amber-300 shadow-amber-200/70',
    glow: 'from-amber-300/20',
  },
}

function AtomIllustration() {
  return (
    <div
      aria-label="Ilustrasi atom dengan elektron bergerak mengelilingi inti"
      className="relative grid aspect-square w-full max-w-[600px] place-items-center"
      role="img"
    >
      <div className="absolute inset-[17%] rounded-full bg-indigo-500/10 blur-3xl" />
      {[
        { id: 'inner', diameter: '62%', electrons: 2, duration: 6 },
        { id: 'outer', diameter: '90%', electrons: 4, duration: 12 },
      ].map((orbit) => (
        <div
          className="atom-orbit absolute left-1/2 top-1/2 rounded-full border border-white/35"
          key={orbit.id}
          style={{ width: orbit.diameter, height: orbit.diameter, transform: 'translate(-50%, -50%)' }}
        >
          {Array.from({ length: orbit.electrons }, (_, electronIndex) => (
            <span
              className="atom-electron-rotation absolute inset-0"
              key={electronIndex}
              style={{
                animationDuration: `${orbit.duration}s`,
                animationDelay: `${-(electronIndex * orbit.duration) / orbit.electrons}s`,
              }}
            >
              <span className="atom-electron absolute left-1/2 top-0 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-yellow-300 text-lg font-black leading-none text-yellow-950 shadow-[0_0_22px_5px_rgba(253,224,71,0.65)]">
                −
              </span>
            </span>
          ))}
        </div>
      ))}
      <div className="relative grid size-28 grid-cols-2 place-items-center rounded-full border border-violet-300/40 bg-violet-950/80 p-3 shadow-[0_0_55px_rgba(167,139,250,0.45)]">
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-red-300 to-red-600 text-lg font-black leading-none text-red-950 shadow-lg shadow-red-950/40">+</span>
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-blue-200 to-blue-600 text-lg font-black leading-none text-blue-950 shadow-lg shadow-blue-950/40">0</span>
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-blue-200 to-blue-600 text-lg font-black leading-none text-blue-950 shadow-lg shadow-blue-950/40">0</span>
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-red-300 to-red-600 text-lg font-black leading-none text-red-950 shadow-lg shadow-red-950/40">+</span>
      </div>
    </div>
  )
}

function App3({ onBack, onOpenStandardModel, onOpenMatter }) {
  const [selectedPart, setSelectedPart] = useState(null)

  function selectPart(part) {
    setSelectedPart(part)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function backToAtom() {
    setSelectedPart(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a className="flex items-center gap-3 font-bold tracking-tight" href="#tabel" onClick={onBack}>
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 text-lg text-white">P</span>
            <span>Unsur<span className="text-indigo-300">pedia</span></span>
          </a>
          <nav aria-label="Navigasi utama" className="flex flex-wrap justify-end gap-2">
            <button
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-indigo-300 hover:text-white"
              onClick={onBack}
            >
              Tabel Periodik
            </button>
            <button
              className="rounded-full border border-indigo-300/30 px-4 py-2 text-sm font-semibold text-indigo-100 transition hover:border-indigo-200 hover:text-white"
              onClick={onOpenStandardModel}
            >
              Standar Model Fisika Partikel
            </button>
            <button
              className="rounded-full border border-indigo-300/30 px-4 py-2 text-sm font-semibold text-indigo-100 transition hover:border-indigo-200 hover:text-white"
              onClick={onOpenMatter}
            >
              Wujud Materi
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        <section className="min-w-0">
          {selectedPart ? (
            <div>
              <nav aria-label="Navigasi partikel atom" className="mb-5 flex flex-wrap gap-2">
                <button
                  aria-label="Kembali ke model atom interaktif"
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-xl font-semibold text-slate-200 transition hover:border-indigo-300 hover:text-white"
                  onClick={backToAtom}
                  title="Kembali ke model atom interaktif"
                  type="button"
                >
                  <span aria-hidden="true">←</span>
                </button>
                {atomParts.map((part) => (
                  <button
                    aria-pressed={selectedPart.id === part.id}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${selectedPart.id === part.id ? partColors[part.color].tile : 'border-white/15 text-slate-200 hover:border-indigo-300 hover:text-white'}`}
                    key={part.id}
                    onClick={() => selectPart(part)}
                    type="button"
                  >
                    {part.label}
                  </button>
                ))}
              </nav>

              <div className={`overflow-hidden rounded-3xl border bg-gradient-to-br to-slate-900 p-8 shadow-2xl sm:p-12 ${partColors[selectedPart.color].tile} ${partColors[selectedPart.color].glow}`}>
                <div className="flex flex-wrap items-center gap-5">
                  <span className="grid size-20 place-items-center rounded-3xl border border-current/10 bg-white/75 text-4xl font-black">
                    {selectedPart.symbol}
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[.2em] opacity-70">Partikel atom</span>
                    <h1 className="mt-1 text-3xl font-black sm:text-4xl">{selectedPart.label}</h1>
                  </div>
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    ['Massa', selectedPart.mass],
                    ['Muatan', selectedPart.charge],
                    ['Ditemukan', selectedPart.discovered],
                    ['Penemu', selectedPart.discoverer],
                  ].map(([label, value]) => (
                    <div className="rounded-2xl border border-current/10 bg-white/60 p-5" key={label}>
                      <dt className="text-sm opacity-70">{label}</dt>
                      <dd className="mt-2 text-base font-bold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 grid gap-5 xl:grid-cols-2">
                <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-300">Sejarah</span>
                  <h2 className="mt-2 text-xl font-bold text-white">Siapa dan kapan?</h2>
                  <p className="mt-4 text-base leading-8 text-slate-300">{selectedPart.history}</p>
                </article>
                <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-300">Eksperimen</span>
                  <h2 className="mt-2 text-xl font-bold text-white">Bagaimana ditemukan?</h2>
                  <p className="mt-4 text-base leading-8 text-slate-300">{selectedPart.method}</p>
                </article>
              </div>

              <article className="mt-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-300">Peran di dunia</span>
                <h2 className="mt-2 text-xl font-bold text-white">Mengapa partikel ini penting?</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">{selectedPart.role}</p>
              </article>

              <article className="mt-5 rounded-3xl border border-indigo-300/20 bg-indigo-400/[0.08] p-8">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Rumus terkait</span>
                <code className="mt-4 block overflow-x-auto rounded-2xl bg-slate-950/70 p-5 text-sm leading-7 text-emerald-200 sm:text-base">
                  {selectedPart.equation}
                </code>
              </article>
            </div>
          ) : (
            <div className="grid min-h-[680px] items-center gap-10 rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(79,70,229,0.13),transparent_58%)] p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-16">
              <div className="order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold text-indigo-200">
                  <span className="size-1.5 animate-pulse rounded-full bg-cyan-300" />
                  Model atom interaktif
                </span>
                <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">
                  Kenali bagian-bagian atom
                </h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg sm:leading-9">
                  Elektron bergerak mengelilingi inti yang tersusun dari proton dan neutron. Pilih nama partikel di bawah untuk mempelajari sejarah, penemuan, peran, dan rumusnya.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {atomParts.map((part) => (
                    <button
                      className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition hover:brightness-110 ${partColors[part.color].tile}`}
                      key={part.id}
                      onClick={() => selectPart(part)}
                    >
                      {part.label}
                    </button>
                  ))}
                </div>
                <p className="mt-8 max-w-lg text-sm leading-6 text-slate-400">
                  Animasi ini adalah ilustrasi sederhana, bukan lintasan atom yang sebenarnya. Dalam mekanika kuantum, elektron dijelaskan sebagai sebaran probabilitas orbital.
                </p>
              </div>
              <div className="order-1 mx-auto w-full max-w-[600px] lg:order-2">
                <AtomIllustration />
                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-2"><i className="size-2.5 rounded-full bg-yellow-300" /> Electron (−)</span>
                  <span className="inline-flex items-center gap-2"><i className="size-2.5 rounded-full bg-red-400" /> Proton (+)</span>
                  <span className="inline-flex items-center gap-2"><i className="size-2.5 rounded-full bg-blue-400" /> Neutron (0)</span>
                  <span className="inline-flex items-center gap-2"><i className="size-2.5 rounded-full bg-violet-400" /> Nucleus</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      <footer className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">
        Unsurpedia · Model visual atom dan partikel penyusunnya
      </footer>
    </main>
  )
}

export default App3
