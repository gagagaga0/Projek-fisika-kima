import { useState } from 'react'

const fermionRows = [
  {
    label: 'Quark tipe atas',
    particles: [
      {
        id: 'up',
        symbol: 'u',
        name: 'Up',
        kind: 'Quark',
        charge: '+⅔',
        spin: '½',
        color: 'rose',
        history: 'Diperkenalkan sebagai salah satu quark dasar oleh Murray Gell-Mann dan George Zweig pada 1964. Keberadaan quark didukung eksperimen hamburan elektron dalam pada proton di SLAC pada akhir 1960-an.',
        discovery: 'Eksperimen SLAC menembakkan elektron berenergi tinggi ke proton. Pola hamburan menunjukkan adanya penyusun titik di dalam proton; quark up kemudian diidentifikasi sebagai salah satu penyusun proton.',
        equation: 'Proton: p = uud',
      },
      {
        id: 'charm',
        symbol: 'c',
        name: 'Charm',
        kind: 'Quark',
        charge: '+⅔',
        spin: '½',
        color: 'rose',
        history: 'Quark charm diusulkan pada 1970 oleh Sheldon Glashow, John Iliopoulos, dan Luciano Maiani. Penemuannya diumumkan pada 1974 oleh tim Burton Richter di SLAC dan Samuel Ting di Brookhaven.',
        discovery: 'Dua eksperimen independen menemukan resonansi J/ψ yang sangat sempit. Partikel itu kemudian dipahami sebagai keadaan terikat pasangan charm–anticharm.',
        equation: 'J/ψ = c c̄',
      },
      {
        id: 'top',
        symbol: 't',
        name: 'Top',
        kind: 'Quark',
        charge: '+⅔',
        spin: '½',
        color: 'rose',
        history: 'Quark top diprediksi sebagai pasangan quark bottom dalam kerangka enam quark. Keberadaannya diumumkan pada 1995 oleh kolaborasi CDF dan DØ di Fermilab.',
        discovery: 'Tabrakan proton–antiproton berenergi tinggi di Tevatron menghasilkan peristiwa dengan produk peluruhan khas top. Banyak peristiwa dianalisis untuk membedakannya dari latar belakang.',
        equation: 't → W⁺ + b',
      },
    ],
  },
  {
    label: 'Quark tipe bawah',
    particles: [
      {
        id: 'down',
        symbol: 'd',
        name: 'Down',
        kind: 'Quark',
        charge: '−⅓',
        spin: '½',
        color: 'rose',
        history: 'Down termasuk quark yang diajukan oleh Murray Gell-Mann dan George Zweig pada 1964. Bukti eksperimental untuk quark sebagai penyusun hadron diperoleh melalui hamburan elektron dalam di SLAC.',
        discovery: 'Elektron berenergi tinggi dihamburkan dari proton dan neutron. Struktur hamburannya mendukung model parton, yang kemudian dikenali sebagai quark up dan down.',
        equation: 'Neutron: n = udd',
      },
      {
        id: 'strange',
        symbol: 's',
        name: 'Strange',
        kind: 'Quark',
        charge: '−⅓',
        spin: '½',
        color: 'rose',
        history: 'Quark strange diperkenalkan dalam model quark Gell-Mann dan Zweig (1964) untuk menjelaskan pola partikel “aneh” yang telah ditemukan pada sinar kosmik dan akselerator.',
        discovery: 'Partikel seperti kaon dan hiperon dipelajari dari jejak serta produk peluruhannya. Sifat peluruhan dan bilangan kuantumnya dijelaskan dengan adanya quark strange.',
        equation: 'Kaon netral: K⁰ = d s̄',
      },
      {
        id: 'bottom',
        symbol: 'b',
        name: 'Bottom',
        kind: 'Quark',
        charge: '−⅓',
        spin: '½',
        color: 'rose',
        history: 'Quark bottom diprediksi oleh Makoto Kobayashi dan Toshihide Maskawa pada 1973 sebagai bagian dari kerangka enam quark. Tim E288 di Fermilab mengumumkan bukti keadaan bottom pada 1977.',
        discovery: 'Tabrakan proton dengan target menghasilkan resonansi Υ yang terlihat sebagai puncak pada spektrum pasangan muon; resonansi itu kemudian diidentifikasi sebagai bottom–antibottom.',
        equation: 'Υ(1S) = b b̄',
      },
    ],
  },
  {
    label: 'Lepton bermuatan',
    particles: [
      {
        id: 'electron',
        symbol: 'e',
        name: 'Elektron',
        kind: 'Lepton',
        charge: '−1',
        spin: '½',
        color: 'sky',
        history: 'J. J. Thomson mengidentifikasi elektron pada 1897 melalui eksperimen sinar katode, sebelum kerangka Model Standar terbentuk.',
        discovery: 'Thomson mengukur pembelokan sinar katode oleh medan listrik dan magnet. Rasio muatan terhadap massa yang sama dari berbagai bahan menunjukkan adanya partikel bermuatan universal.',
        equation: 'Peluruhan beta: n → p + e⁻ + ν̄ₑ',
      },
      {
        id: 'muon',
        symbol: 'μ',
        name: 'Muon',
        kind: 'Lepton',
        charge: '−1',
        spin: '½',
        color: 'sky',
        history: 'Muon ditemukan oleh Carl Anderson dan Seth Neddermeyer pada 1936 dalam pengamatan sinar kosmik. Muon adalah lepton generasi kedua.',
        discovery: 'Jejak partikel bermuatan yang menembus materi tebal diamati di ruang awan. Kelengkungan jejak dan daya tembusnya menunjukkan partikel lebih berat daripada elektron tetapi bukan proton.',
        equation: 'μ⁻ → e⁻ + ν̄ₑ + νμ',
      },
      {
        id: 'tau',
        symbol: 'τ',
        name: 'Tau',
        kind: 'Lepton',
        charge: '−1',
        spin: '½',
        color: 'sky',
        history: 'Martin Perl dan kolaborator di SLAC menemukan bukti tau pada 1975, lewat eksperimen SPEAR di SLAC dan detektor Mark I.',
        discovery: 'Tim menganalisis peristiwa tumbukan elektron–positron dengan elektron atau muon serta energi yang hilang. Pola tersebut mengarah pada pasangan partikel baru yang meluruh menjadi partikel lebih ringan dan neutrino.',
        equation: 'τ⁻ → e⁻ + ν̄ₑ + ντ',
      },
    ],
  },
  {
    label: 'Neutrino',
    particles: [
      {
        id: 'electron-neutrino',
        symbol: 'νₑ',
        name: 'Neutrino elektron',
        kind: 'Lepton',
        charge: '0',
        spin: '½',
        color: 'sky',
        history: 'Wolfgang Pauli mengusulkan neutrino pada 1930 untuk menjelaskan energi yang tampak hilang dalam peluruhan beta. Enrico Fermi mengembangkan teorinya; neutrino elektron terdeteksi oleh Clyde Cowan dan Frederick Reines pada 1956.',
        discovery: 'Detektor dekat reaktor nuklir mencari sinyal khas ketika antineutrino berinteraksi dengan proton. Kecocokan sinyal bertepatan dengan operasi reaktor menjadi bukti langsung.',
        equation: 'ν̄ₑ + p → n + e⁺',
      },
      {
        id: 'muon-neutrino',
        symbol: 'νμ',
        name: 'Neutrino muon',
        kind: 'Lepton',
        charge: '0',
        spin: '½',
        color: 'sky',
        history: 'Neutrino muon dibedakan dari neutrino elektron oleh Leon Lederman, Melvin Schwartz, dan Jack Steinberger pada 1962.',
        discovery: 'Di Brookhaven, pion dari akselerator dibiarkan meluruh menjadi muon dan neutrino. Berkas neutrino menumbuk target; partikel bermuatan yang muncul berupa muon, bukan elektron.',
        equation: 'π⁺ → μ⁺ + νμ',
      },
      {
        id: 'tau-neutrino',
        symbol: 'ντ',
        name: 'Neutrino tau',
        kind: 'Lepton',
        charge: '0',
        spin: '½',
        color: 'sky',
        history: 'Neutrino tau diperkirakan menyertai lepton tau, tetapi baru diamati langsung oleh kolaborasi DONUT di Fermilab pada 2000.',
        discovery: 'Berkas neutrino dari peluruhan meson berenergi tinggi menumbuk emulsi fotografi. Jejak pendek khas peluruhan tau dicari dan dianalisis dalam tumpukan emulsi.',
        equation: 'ντ + N → τ⁻ + X',
      },
    ],
  },
]

const bosons = [
  {
    id: 'photon',
    symbol: 'γ',
    name: 'Foton',
    kind: 'Boson gauge',
    charge: '0',
    spin: '1',
    color: 'amber',
    role: 'Pembawa interaksi elektromagnetik',
    history: 'Max Planck memperkenalkan kuanta energi pada 1900; Albert Einstein menggunakan gagasan kuanta cahaya untuk menjelaskan efek fotolistrik pada 1905. Istilah “foton” diperkenalkan kemudian oleh Gilbert N. Lewis.',
    discovery: 'Efek fotolistrik menunjukkan bahwa cahaya memindahkan energi dalam paket diskret. Sifat foton kini diuji melalui berbagai eksperimen optik dan deteksi partikel.',
    equation: 'Eγ = hν',
  },
  {
    id: 'gluon',
    symbol: 'g',
    name: 'Gluon',
    kind: 'Boson gauge',
    charge: '0',
    spin: '1',
    color: 'amber',
    role: 'Pembawa interaksi kuat',
    history: 'Gluon muncul dalam teori kromodinamika kuantum (QCD) yang dikembangkan pada 1970-an. Bukti eksperimen kuat diumumkan pada 1979 oleh eksperimen TASSO di DESY.',
    discovery: 'Eksperimen PETRA mengamati peristiwa tiga jet pada tumbukan elektron–positron. Jet ketiga cocok dengan gluon yang dipancarkan quark atau antiquark.',
    equation: 'q q̄ → q q̄ g  (peristiwa tiga jet)',
  },
  {
    id: 'w-boson',
    symbol: 'W⁺ / W⁻',
    name: 'Boson W',
    kind: 'Boson gauge',
    charge: '±1',
    spin: '1',
    color: 'amber',
    role: 'Pembawa interaksi lemah bermuatan',
    history: 'Boson W diprediksi dalam teori elektrolemah oleh Sheldon Glashow, Abdus Salam, dan Steven Weinberg. Penemuannya diumumkan eksperimen UA1 dan UA2 di CERN pada 1983.',
    discovery: 'Proton dan antiproton ditumbukkan pada energi tinggi di SPS. Eksperimen mencari peluruhan W menjadi lepton bermuatan berenergi tinggi dan neutrino yang membawa energi tak terdeteksi.',
    equation: 'n → p + e⁻ + ν̄ₑ  (melalui pertukaran W⁻)',
  },
  {
    id: 'z-boson',
    symbol: 'Z⁰',
    name: 'Boson Z',
    kind: 'Boson gauge',
    charge: '0',
    spin: '1',
    color: 'amber',
    role: 'Pembawa interaksi lemah netral',
    history: 'Boson Z merupakan prediksi teori elektrolemah Glashow, Salam, dan Weinberg. UA1 dan UA2 di CERN mengumumkan penemuannya pada 1983, bersama boson W.',
    discovery: 'Eksperimen SPS mengamati peristiwa dengan pasangan lepton bermuatan yang memiliki massa invarian konsisten dengan peluruhan Z.',
    equation: 'Z⁰ → ℓ⁺ + ℓ⁻',
  },
  {
    id: 'higgs',
    symbol: 'H',
    name: 'Boson Higgs',
    kind: 'Boson skalar',
    charge: '0',
    spin: '0',
    color: 'violet',
    role: 'Eksitasi medan Higgs',
    history: 'Mekanisme Higgs dikembangkan pada 1964 oleh beberapa kelompok, termasuk François Englert dan Robert Brout, Peter Higgs, serta Gerald Guralnik, C. R. Hagen, dan Tom Kibble. Partikelnya ditemukan ATLAS dan CMS di CERN pada 2012.',
    discovery: 'LHC menumbukkan proton pada energi tinggi. ATLAS dan CMS menggabungkan data besar lalu mencari kelebihan peristiwa pada kanal peluruhan seperti dua foton dan empat lepton.',
    equation: 'm_f = y_f v / √2  (massa fermion dari kopling Higgs)',
  },
]

const colors = {
  rose: 'border-rose-300 bg-rose-50 text-rose-950 hover:bg-rose-100',
  sky: 'border-sky-300 bg-sky-50 text-sky-950 hover:bg-sky-100',
  amber: 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100',
  violet: 'border-violet-300 bg-violet-50 text-violet-950 hover:bg-violet-100',
}

const particleMasses = {
  up: '≈2.2 MeV/c²',
  charm: '≈1.275 GeV/c²',
  top: '≈172.7 GeV/c²',
  down: '≈4.7 MeV/c²',
  strange: '≈95 MeV/c²',
  bottom: '≈4.18 GeV/c²',
  electron: '0.511 MeV/c²',
  muon: '105.7 MeV/c²',
  tau: '1.777 GeV/c²',
  'electron-neutrino': '<2.2 eV/c²',
  'muon-neutrino': '<0.17 MeV/c²',
  'tau-neutrino': '<15.5 MeV/c²',
  gluon: '0',
  photon: '0',
  'z-boson': '91.2 GeV/c²',
  'w-boson': '80.4 GeV/c²',
  higgs: '125.1 GeV/c²',
}

const allFermions = fermionRows.flatMap((row) => row.particles)
const tableParticles = [
  ...allFermions.map((particle, index) => ({
    particle,
    row: Math.floor(index / 3) + 1,
    column: (index % 3) + 2,
  })),
  { particle: bosons.find((particle) => particle.id === 'gluon'), row: 1, column: 5 },
  { particle: bosons.find((particle) => particle.id === 'photon'), row: 2, column: 5 },
  { particle: bosons.find((particle) => particle.id === 'z-boson'), row: 3, column: 5 },
  { particle: bosons.find((particle) => particle.id === 'w-boson'), row: 4, column: 5 },
  { particle: bosons.find((particle) => particle.id === 'higgs'), row: 1, column: 6 },
]

function ParticleTile({ particle, onSelect }) {
  const symbolSize = particle.id === 'w-boson'
    ? 'whitespace-nowrap text-xs sm:text-sm'
    : particle.id.includes('neutrino')
      ? 'text-xl sm:text-2xl'
      : 'text-2xl sm:text-3xl'

  return (
    <button
      aria-label={`${particle.name}, ${particle.symbol}. Massa ${particleMasses[particle.id]}, muatan ${particle.charge}, spin ${particle.spin}. Buka penjelasan`}
      className={`relative flex min-h-28 w-full flex-col items-center justify-center rounded-2xl border p-2 text-center transition hover:z-10 hover:-translate-y-0.5 hover:shadow-md sm:min-h-32 sm:p-3 ${colors[particle.color]}`}
      onClick={() => onSelect(particle)}
    >
      <span className="absolute left-2 top-2 text-[9px] font-semibold opacity-70 sm:text-[10px]">{particleMasses[particle.id]}</span>
      <span className="absolute left-2 top-6 text-[10px] opacity-75 sm:top-7 sm:text-xs">{particle.charge}</span>
      <span className="absolute left-2 top-10 text-[10px] opacity-75 sm:top-12 sm:text-xs">{particle.spin}</span>
      <span className={`mt-2 grid size-12 place-items-center rounded-full bg-white/65 font-black leading-none sm:size-14 ${symbolSize}`}>{particle.symbol}</span>
      <span className="mt-2 text-xs font-bold sm:text-sm">{particle.name}</span>
    </button>
  )
}

function StandardModelEquation() {
  return (
    <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Rumus utama</span>
      <h2 className="mt-2 text-xl font-extrabold">Lagrangian Model Standar</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Bentuk ringkas berikut merangkum medan gauge, fermion, Higgs, dan interaksi Yukawa. Penulisannya skematis; beberapa indeks dan suku teknis tidak ditampilkan.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-5 text-sm leading-8 text-emerald-200 sm:text-base">
        <code className="whitespace-nowrap">
          ℒ<sub>SM</sub> = −¼ G<sup>a</sup><sub>μν</sub>G<sup>aμν</sup> − ¼ W<sup>i</sup><sub>μν</sub>W<sup>iμν</sup> − ¼ B<sub>μν</sub>B<sup>μν</sup>
          <br />
          + Σ<sub>f</sub> ψ̄<sub>f</sub> iγ<sup>μ</sup>D<sub>μ</sub>ψ<sub>f</sub> + (D<sub>μ</sub>H)<sup>†</sup>(D<sup>μ</sup>H) − V(H)
          <br />
          − (y<sub>f</sub> ψ̄<sub>L</sub>Hψ<sub>R</sub> + h.c.)
        </code>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        Hubungan energi dan momentum relativistik: <code className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-indigo-800">E² = (pc)² + (mc²)²</code>; untuk partikel diam, <code className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-indigo-800">E = mc²</code>.
      </p>
    </section>
  )
}

function App2({ onBack, onOpenAtom, onOpenMatter }) {
  const [selectedParticle, setSelectedParticle] = useState(null)

  function openParticle(particle) {
    setSelectedParticle(particle)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function backToParticleTable() {
    setSelectedParticle(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a className="flex items-center gap-3 font-bold tracking-tight" href="#tabel" onClick={onBack}>
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-700 text-lg text-white">P</span>
            <span>Unsur<span className="text-indigo-700">pedia</span></span>
          </a>
          <div className="flex flex-wrap justify-end gap-2">
            <button
              className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50 sm:px-4"
              onClick={onOpenAtom}
            >
              Model Atom
            </button>
            <button
              className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50 sm:px-4"
              onClick={onOpenMatter}
            >
              Wujud Materi
            </button>
            <button
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
              onClick={onBack}
            >
              Tabel Periodik
            </button>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        {selectedParticle ? (
          <div>
            <button
              className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
              onClick={backToParticleTable}
            >
              Tabel Partikel
            </button>
            <section className={`min-h-[360px] rounded-3xl border p-8 shadow-sm sm:min-h-[400px] sm:p-10 ${colors[selectedParticle.color]}`}>
              <span className="text-xs font-bold uppercase tracking-[.2em] opacity-70">{selectedParticle.kind}</span>
              <div className="mt-3 flex flex-wrap items-center gap-5">
                <span className={`grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-white/65 font-black ${selectedParticle.id === 'w-boson' ? 'whitespace-nowrap text-xs sm:text-sm' : 'text-5xl'}`}>{selectedParticle.symbol}</span>
                <div className="min-w-0">
                  <h1 className="text-3xl font-black sm:text-4xl">{selectedParticle.name}</h1>
                  {selectedParticle.role && <p className="mt-1 text-sm font-semibold">{selectedParticle.role}</p>}
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Massa', particleMasses[selectedParticle.id]],
                  ['Muatan listrik', selectedParticle.charge],
                  ['Spin', selectedParticle.spin],
                  ['Simbol', selectedParticle.symbol],
                ].map(([label, value]) => (
                  <div className="rounded-2xl border border-current/10 bg-white/60 p-4" key={label}>
                    <dt className="text-xs opacity-70">{label}</dt>
                    <dd className="mt-1 text-sm font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Sejarah</span>
                <h2 className="mt-2 text-xl font-extrabold">Gagasan dan tokoh</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{selectedParticle.history}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Bukti eksperimen</span>
                <h2 className="mt-2 text-xl font-extrabold">Bagaimana ditemukan?</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{selectedParticle.discovery}</p>
              </div>
            </section>

            <section className="mt-6 rounded-3xl bg-indigo-950 p-6 text-white shadow-sm sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Rumus terkait</span>
              <h2 className="mt-2 text-xl font-extrabold">Interaksi atau proses</h2>
              <code className="mt-4 block overflow-x-auto rounded-2xl bg-white/10 p-5 text-base leading-7 text-emerald-200">{selectedParticle.equation}</code>
              <p className="mt-4 text-sm leading-6 text-indigo-100">
                Massa partikel elementer terkait dengan interaksinya dengan medan Higgs. Tidak semua partikel ditemukan sebagai benda bebas; quark, misalnya, terkurung di dalam hadron.
              </p>
            </section>

            <StandardModelEquation />
            <aside className="mt-6 rounded-2xl bg-amber-50 p-5 text-sm leading-6 text-amber-950">
              Model Standar dibangun oleh banyak fisikawan melalui teori dan eksperimen, bukan ditemukan oleh satu orang. Penemuan partikel sering berarti bukti eksperimen yang menguji prediksi teori.
            </aside>
          </div>
        ) : (
          <div>
            <section className="rounded-3xl bg-indigo-950 p-7 text-white shadow-sm sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Fisika partikel</span>
              <h1 className="mt-3 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">Standar Model Fisika Partikel</h1>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-indigo-100 sm:text-base">
                Tabel interaktif partikel elementer, disusun mengikuti tiga generasi materi dan boson pembawa gaya. Pilih kartu untuk membuka rincian sejarah, tokoh, penemuan, dan rumusnya.
              </p>
              <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold">
                <span>Simetri pengukur:</span>
                <code className="rounded bg-white/10 px-2 py-1">SU(3)C × SU(2)L × U(1)Y</code>
              </div>
            </section>

            <section className="mt-8" aria-label="Tabel periodik partikel elementer">
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Tabel partikel</span>
                <h2 className="mt-2 text-2xl font-extrabold">Partikel elementer</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Massa ditampilkan sebagai energi diam (massa × c²); nilai quark dan neutrino merupakan perkiraan atau batas eksperimen. Geser tabel ke samping pada layar kecil.
                </p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
                <div className="grid min-w-[860px] grid-cols-[34px_repeat(3,minmax(125px,1fr))_minmax(135px,1fr)_minmax(135px,1fr)] grid-rows-[48px_repeat(4,minmax(112px,auto))] gap-2">
                  <div className="col-start-2 row-start-1 flex items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-900">Generasi I</div>
                  <div className="col-start-3 row-start-1 flex items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-900">Generasi II</div>
                  <div className="col-start-4 row-start-1 flex items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-900">Generasi III</div>
                  <div className="col-start-5 row-start-1 flex items-center justify-center rounded-xl bg-amber-50 text-xs font-bold text-amber-950">Boson gauge</div>
                  <div className="col-start-6 row-start-1 flex items-center justify-center rounded-xl bg-violet-50 text-xs font-bold text-violet-950">Boson Higgs</div>

                  <div className="row-span-2 row-start-2 flex items-center justify-center rounded-xl bg-rose-50 px-1 text-[10px] font-black tracking-[.15em] text-rose-700 [writing-mode:vertical-rl] rotate-180">QUARKS</div>
                  <div className="row-span-2 row-start-4 flex items-center justify-center rounded-xl bg-sky-50 px-1 text-[10px] font-black tracking-[.15em] text-sky-700 [writing-mode:vertical-rl] rotate-180">LEPTONS</div>

                  {tableParticles.map(({ particle, row, column }) => (
                    <div className="min-w-0" key={particle.id} style={{ gridColumn: column, gridRow: row + 1 }}>
                      <ParticleTile particle={particle} onSelect={openParticle} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <p className="rounded-2xl bg-rose-50 p-4 text-sm leading-6 text-rose-950">
                  <strong>Quark</strong> (u, d, c, s, t, b) berinteraksi kuat dan ditemukan dalam partikel gabungan yang disebut hadron.
                </p>
                <p className="rounded-2xl bg-sky-50 p-4 text-sm leading-6 text-sky-950">
                  <strong>Lepton</strong> (elektron, muon, tau, dan neutrino) tidak berinteraksi kuat. Foton, gluon, W, dan Z membawa gaya; Higgs adalah eksitasi medan Higgs.
                </p>
              </div>
            </section>

            <StandardModelEquation />
            <aside className="mt-6 rounded-2xl bg-amber-50 p-5 text-sm leading-6 text-amber-950">
              Model Standar menjelaskan interaksi kuat, lemah, dan elektromagnetik, tetapi belum mencakup gravitasi dan belum menjelaskan seluruh fenomena seperti materi gelap.
            </aside>
          </div>
        )}
      </article>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-400">
        Unsurpedia · Belajar kimia dan fisika, satu konsep dalam satu waktu.
      </footer>
    </main>
  )
}

export default App2
