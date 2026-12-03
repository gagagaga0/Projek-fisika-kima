import { useEffect, useMemo, useState } from 'react'
import App2 from './App2.jsx'
import App3 from './App3.jsx'
import App4 from './App4.jsx'

const elementRows = `
H|Hidrogen|1.008|nonmetal|1|1
He|Helium|4.0026|noble|1|18
Li|Litium|6.94|alkali|2|1
Be|Berilium|9.0122|alkaline|2|2
B|Boron|10.81|metalloid|2|13
C|Karbon|12.011|nonmetal|2|14
N|Nitrogen|14.007|nonmetal|2|15
O|Oksigen|15.999|nonmetal|2|16
F|Fluorin|18.998|halogen|2|17
Ne|Neon|20.180|noble|2|18
Na|Natrium|22.990|alkali|3|1
Mg|Magnesium|24.305|alkaline|3|2
Al|Aluminium|26.982|post|3|13
Si|Silikon|28.085|metalloid|3|14
P|Fosfor|30.974|nonmetal|3|15
S|Sulfur|32.06|nonmetal|3|16
Cl|Klorin|35.45|halogen|3|17
Ar|Argon|39.948|noble|3|18
K|Kalium|39.098|alkali|4|1
Ca|Kalsium|40.078|alkaline|4|2
Sc|Skandium|44.956|transition|4|3
Ti|Titanium|47.867|transition|4|4
V|Vanadium|50.942|transition|4|5
Cr|Kromium|51.996|transition|4|6
Mn|Mangan|54.938|transition|4|7
Fe|Besi|55.845|transition|4|8
Co|Kobalt|58.933|transition|4|9
Ni|Nikel|58.693|transition|4|10
Cu|Tembaga|63.546|transition|4|11
Zn|Seng|65.38|transition|4|12
Ga|Galium|69.723|post|4|13
Ge|Germanium|72.630|metalloid|4|14
As|Arsen|74.922|metalloid|4|15
Se|Selenium|78.971|nonmetal|4|16
Br|Bromin|79.904|halogen|4|17
Kr|Kripton|83.798|noble|4|18
Rb|Rubidium|85.468|alkali|5|1
Sr|Stronsium|87.62|alkaline|5|2
Y|Itrium|88.906|transition|5|3
Zr|Zirkonium|91.224|transition|5|4
Nb|Niobium|92.906|transition|5|5
Mo|Molibdenum|95.95|transition|5|6
Tc|Teknesium|[98]|transition|5|7
Ru|Rutenium|101.07|transition|5|8
Rh|Rodium|102.91|transition|5|9
Pd|Paladium|106.42|transition|5|10
Ag|Perak|107.87|transition|5|11
Cd|Kadmium|112.41|transition|5|12
In|Indium|114.82|post|5|13
Sn|Timah|118.71|post|5|14
Sb|Antimon|121.76|metalloid|5|15
Te|Telurium|127.60|metalloid|5|16
I|Iodin|126.90|halogen|5|17
Xe|Xenon|131.29|noble|5|18
Cs|Sesium|132.91|alkali|6|1
Ba|Barium|137.33|alkaline|6|2
La|Lantanum|138.91|lanth|6|3
Ce|Serium|140.12|lanth|6|3
Pr|Praseodimium|140.91|lanth|6|3
Nd|Neodimium|144.24|lanth|6|3
Pm|Prometium|[145]|lanth|6|3
Sm|Samarium|150.36|lanth|6|3
Eu|Europium|151.96|lanth|6|3
Gd|Gadolinium|157.25|lanth|6|3
Tb|Terbium|158.93|lanth|6|3
Dy|Disprosium|162.50|lanth|6|3
Ho|Holmium|164.93|lanth|6|3
Er|Erbium|167.26|lanth|6|3
Tm|Tulium|168.93|lanth|6|3
Yb|Iterbium|173.05|lanth|6|3
Lu|Lutesium|174.97|lanth|6|3
Hf|Hafnium|178.49|transition|6|4
Ta|Tantalum|180.95|transition|6|5
W|Wolfram|183.84|transition|6|6
Re|Renium|186.21|transition|6|7
Os|Osmium|190.23|transition|6|8
Ir|Iridium|192.22|transition|6|9
Pt|Platina|195.08|transition|6|10
Au|Emas|196.97|transition|6|11
Hg|Raksa|200.59|transition|6|12
Tl|Talium|204.38|post|6|13
Pb|Timbal|207.2|post|6|14
Bi|Bismut|208.98|post|6|15
Po|Polonium|[209]|post|6|16
At|Astatin|[210]|halogen|6|17
Rn|Radon|[222]|noble|6|18
Fr|Fransium|[223]|alkali|7|1
Ra|Radium|[226]|alkaline|7|2
Ac|Aktinium|[227]|act|7|3
Th|Torium|232.04|act|7|3
Pa|Protaktinium|231.04|act|7|3
U|Uranium|238.03|act|7|3
Np|Neptunium|[237]|act|7|3
Pu|Plutonium|[244]|act|7|3
Am|Amerisium|[243]|act|7|3
Cm|Curium|[247]|act|7|3
Bk|Berkelium|[247]|act|7|3
Cf|Kalifornium|[251]|act|7|3
Es|Einsteinium|[252]|act|7|3
Fm|Fermium|[257]|act|7|3
Md|Mendelevium|[258]|act|7|3
No|Nobelium|[259]|act|7|3
Lr|Lawrensium|[266]|act|7|3
Rf|Rutherfordium|[267]|transition|7|4
Db|Dubnium|[268]|transition|7|5
Sg|Seaborgium|[269]|transition|7|6
Bh|Bohrium|[270]|transition|7|7
Hs|Hassium|[277]|transition|7|8
Mt|Meitnerium|[278]|transition|7|9
Ds|Darmstadtium|[281]|transition|7|10
Rg|Roentgenium|[282]|transition|7|11
Cn|Kopernisium|[285]|transition|7|12
Nh|Nihonium|[286]|post|7|13
Fl|Flerovium|[289]|post|7|14
Mc|Moskovium|[290]|post|7|15
Lv|Livermorium|[293]|post|7|16
Ts|Tenesin|[294]|halogen|7|17
Og|Oganeson|[294]|noble|7|18
`.trim()

const categoryInfo = {
  alkali: {
    label: 'Logam alkali',
    color: 'border-rose-300 bg-rose-50 text-rose-950 hover:bg-rose-100',
    dot: 'bg-rose-400',
    description: 'Logam sangat reaktif yang berada di golongan 1. Unsur-unsur ini cenderung melepaskan satu elektron saat membentuk senyawa.',
  },
  alkaline: {
    label: 'Logam alkali tanah',
    color: 'border-orange-300 bg-orange-50 text-orange-950 hover:bg-orange-100',
    dot: 'bg-orange-400',
    description: 'Logam golongan 2 yang umumnya membentuk ion bermuatan +2 dan ditemukan dalam berbagai mineral.',
  },
  transition: {
    label: 'Logam transisi',
    color: 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100',
    dot: 'bg-amber-400',
    description: 'Logam blok-d yang sering memiliki beberapa bilangan oksidasi. Banyak di antaranya kuat, berkilau, dan berguna dalam paduan.',
  },
  post: {
    label: 'Logam pascatransisi',
    color: 'border-lime-300 bg-lime-50 text-lime-950 hover:bg-lime-100',
    dot: 'bg-lime-500',
    description: 'Logam di sisi kanan blok-p. Sifatnya beragam, tetapi umumnya lebih lunak dan memiliki titik leleh lebih rendah daripada logam transisi.',
  },
  metalloid: {
    label: 'Metaloid',
    color: 'border-emerald-300 bg-emerald-50 text-emerald-950 hover:bg-emerald-100',
    dot: 'bg-emerald-500',
    description: 'Unsur dengan sifat di antara logam dan nonlogam. Beberapa metaloid penting sebagai semikonduktor.',
  },
  nonmetal: {
    label: 'Nonlogam reaktif',
    color: 'border-cyan-300 bg-cyan-50 text-cyan-950 hover:bg-cyan-100',
    dot: 'bg-cyan-500',
    description: 'Nonlogam yang membentuk banyak senyawa penting bagi kehidupan dan lingkungan, seperti air, udara, serta biomolekul.',
  },
  halogen: {
    label: 'Halogen',
    color: 'border-sky-300 bg-sky-50 text-sky-950 hover:bg-sky-100',
    dot: 'bg-sky-500',
    description: 'Unsur golongan 17 yang reaktif. Halogen cenderung menerima satu elektron untuk membentuk ion bermuatan −1.',
  },
  noble: {
    label: 'Gas mulia',
    color: 'border-indigo-300 bg-indigo-50 text-indigo-950 hover:bg-indigo-100',
    dot: 'bg-indigo-400',
    description: 'Unsur golongan 18 dengan kulit elektron terluar yang penuh. Gas mulia umumnya sangat tidak reaktif.',
  },
  lanth: {
    label: 'Lantanida',
    color: 'border-violet-300 bg-violet-50 text-violet-950 hover:bg-violet-100',
    dot: 'bg-violet-500',
    description: 'Deret logam tanah jarang dari lantanum hingga lutesium. Unsur-unsurnya memiliki sifat kimia yang mirip dan banyak dipakai pada teknologi modern.',
  },
  act: {
    label: 'Aktinida',
    color: 'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-950 hover:bg-fuchsia-100',
    dot: 'bg-fuchsia-500',
    description: 'Deret aktinida dari aktinium hingga lawrensium. Semua unsur dalam deret ini bersifat radioaktif.',
  },
}

const elementNotes = {
  H: 'Unsur paling ringan dan paling melimpah di alam semesta. Hidrogen merupakan bagian dari air dan banyak senyawa organik.',
  He: 'Gas sangat ringan yang digunakan untuk mengisi balon khusus dan sebagai pendingin kriogenik.',
  C: 'Unsur dasar kimia organik. Karbon membentuk beragam struktur, mulai dari grafit hingga intan.',
  N: 'Menyusun sebagian besar atmosfer Bumi dan merupakan unsur penting dalam protein serta DNA.',
  O: 'Gas yang dibutuhkan dalam respirasi aerob dan mendukung pembakaran.',
  Na: 'Logam yang sangat reaktif; senyawa natriumnya, seperti garam dapur, umum dijumpai sehari-hari.',
  Mg: 'Logam ringan yang digunakan dalam paduan dan merupakan unsur penting bagi klorofil.',
  Al: 'Logam ringan yang banyak digunakan untuk kemasan, konstruksi, dan transportasi.',
  Si: 'Bahan utama banyak semikonduktor dan kaca; silikon merupakan unsur penting dalam teknologi elektronik.',
  P: 'Unsur penting dalam DNA, RNA, ATP, dan mineral penyusun tulang.',
  S: 'Unsur yang digunakan untuk membuat asam sulfat dan terdapat dalam beberapa asam amino.',
  Cl: 'Gas halogen yang senyawanya digunakan untuk disinfeksi air dan sebagai bahan baku industri.',
  K: 'Unsur penting bagi fungsi sel dan keseimbangan elektrolit pada makhluk hidup.',
  Ca: 'Mineral penting untuk tulang dan gigi, serta digunakan dalam bahan bangunan seperti kapur.',
  Fe: 'Logam utama dalam produksi baja dan unsur pusat hemoglobin pada darah.',
  Cu: 'Penghantar listrik yang baik dan banyak digunakan pada kabel serta pipa.',
  Zn: 'Digunakan untuk melapisi baja agar terlindung dari korosi dan merupakan unsur jejak esensial.',
  Br: 'Satu-satunya nonlogam yang cair pada suhu ruang; senyawanya digunakan dalam berbagai proses industri.',
  Ag: 'Logam mulia dengan konduktivitas listrik tertinggi di antara semua unsur.',
  Sn: 'Logam yang digunakan pada solder dan pelapis kaleng baja.',
  I: 'Unsur penting bagi hormon tiroid; senyawanya digunakan sebagai antiseptik dan fortifikasi garam.',
  W: 'Memiliki titik leleh tertinggi di antara logam dan digunakan pada material tahan panas.',
  Pt: 'Logam mulia yang digunakan sebagai katalis dan dalam perhiasan.',
  Au: 'Logam mulia yang tahan korosi dan digunakan pada perhiasan serta komponen elektronik.',
  Hg: 'Satu-satunya logam yang cair pada suhu ruang; penggunaannya dibatasi karena sifat racunnya.',
  Pb: 'Logam berat yang digunakan pada aki timbal-asam; paparan timbal berbahaya bagi kesehatan.',
  U: 'Unsur radioaktif yang digunakan sebagai bahan bakar pada sebagian reaktor nuklir.',
}

const elements = elementRows.split('\n').map((row, index) => {
  const [symbol, name, mass, category, period, group] = row.split('|')
  return {
    number: index + 1,
    symbol,
    name,
    mass,
    category,
    period: Number(period),
    group: Number(group),
  }
})

const categoryOrder = ['alkali', 'alkaline', 'transition', 'post', 'metalloid', 'nonmetal', 'halogen', 'noble', 'lanth', 'act']

const elementTypes = {
  alkali: 'Logam',
  alkaline: 'Logam',
  transition: 'Logam',
  post: 'Logam',
  metalloid: 'Metaloid',
  nonmetal: 'Nonlogam',
  halogen: 'Nonlogam',
  noble: 'Gas mulia',
  lanth: 'Logam tanah jarang',
  act: 'Logam radioaktif',
}

function getElementFromHash() {
  const match = window.location.hash.match(/^#unsur\/(\d+)$/)
  if (!match) return null
  return elements.find((element) => element.number === Number(match[1])) ?? null
}

function ElementTile({ element, query, categoryFilter, onSelect }) {
  const info = categoryInfo[element.category]
  const matchesQuery =
    !query ||
    element.name.toLowerCase().includes(query) ||
    element.symbol.toLowerCase().includes(query) ||
    String(element.number).includes(query)
  const matchesCategory = categoryFilter === 'all' || element.category === categoryFilter
  const isMatch = matchesQuery && matchesCategory
  const row = element.category === 'lanth' ? 8 : element.category === 'act' ? 9 : element.period
  const column = element.category === 'lanth'
    ? element.number - 53
    : element.category === 'act'
      ? element.number - 85
      : element.group

  return (
    <button
      className={`group relative flex min-h-[64px] flex-col items-center justify-center rounded-xl border p-1 text-center transition duration-150 hover:z-10 hover:-translate-y-1 hover:scale-105 hover:shadow-lg sm:min-h-[76px] sm:rounded-2xl sm:p-2 ${info.color} ${isMatch ? '' : 'opacity-20 grayscale'}`}
      style={{ gridColumn: column, gridRow: row }}
      onClick={() => onSelect(element)}
      aria-label={`${element.name}, ${element.symbol}, nomor atom ${element.number}`}
      title={`${element.name} · ${info.label}`}
    >
      <span className="absolute left-1 top-1 text-[8px] font-medium opacity-65 sm:left-2 sm:top-2 sm:text-[10px]">{element.number}</span>
      <span className="mt-2 text-lg font-extrabold leading-none sm:mt-3 sm:text-2xl">{element.symbol}</span>
      <span className="mt-1 max-w-full truncate text-[8px] font-medium sm:text-[10px]">{element.name}</span>
      <span className="hidden text-[8px] opacity-65 sm:block">{element.mass}</span>
    </button>
  )
}

function DetailPage({ element, onBack, onOpenAtom, onOpenStandardModel, onOpenMatter, onSelect }) {
  const info = categoryInfo[element.category]
  const similarElements = elements.filter((item) => item.category === element.category && item.number !== element.number).slice(0, 5)

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a className="flex items-center gap-3 font-bold tracking-tight" href="#tabel" onClick={onBack}>
          <span className="grid size-10 place-items-center rounded-xl bg-indigo-700 text-lg text-white">P</span>
          <span>Unsur<span className="text-indigo-700">pedia</span></span>
        </a>
        <nav aria-label="Navigasi utama" className="flex flex-wrap justify-end gap-2">
          <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700" onClick={onBack}>
            Tabel Periodik
          </button>
          <button className="rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50" onClick={onOpenAtom}>
            Model Atom
          </button>
          <button className="rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50" onClick={onOpenStandardModel}>
            Standar Model Fisika Partikel
          </button>
          <button className="rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50" onClick={onOpenMatter}>
            Wujud Materi
          </button>
        </nav>
      </header>

      <article className="mx-auto max-w-5xl px-5 pb-16 pt-5 sm:px-8 sm:pt-12">
        <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <a href="#tabel" onClick={onBack} className="hover:text-indigo-700">Tabel periodik</a>
          <span aria-hidden="true">/</span>
          <span>{info.label}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-slate-800">{element.name}</span>
        </div>

        <section className="grid gap-6 md:grid-cols-[250px_1fr]">
          <div className={`relative flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-3xl border p-8 shadow-sm sm:min-h-[300px] ${info.color}`}>
            <span className="absolute left-7 top-6 text-sm font-semibold opacity-60">#{String(element.number).padStart(3, '0')}</span>
            <span className="absolute right-7 top-6 text-sm font-semibold opacity-60">massa {element.mass}</span>
            <span className="text-8xl font-black leading-none tracking-tight sm:text-9xl">{element.symbol}</span>
            <h1 className="mt-5 text-2xl font-extrabold">{element.name}</h1>
            <span className="mt-1 rounded-full border border-current/15 bg-white/55 px-3 py-1 text-xs font-semibold">{info.label}</span>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Mengenal unsur</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{element.name}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              {elementNotes[element.symbol] ?? `${element.name} adalah unsur ${info.label.toLowerCase()} dengan nomor atom ${element.number}. Unsur ini berada di periode ${element.period} dan memiliki karakteristik kimia yang berkaitan dengan posisi serta susunan elektronnya dalam tabel periodik.`}
            </p>
            <div className="mt-7 rounded-2xl bg-indigo-50 p-5">
              <h3 className="text-sm font-bold text-indigo-950">Tentang {info.label.toLowerCase()}</h3>
              <p className="mt-2 text-sm leading-6 text-indigo-950/75">{info.description}</p>
            </div>
          </div>
        </section>

        <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Data atom</span>
              <h2 className="mt-2 text-xl font-bold">Informasi dasar</h2>
            </div>
            <span className="text-xs text-slate-400">Sifat fisika dapat bergantung pada kondisi</span>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Nomor atom', element.number],
              ['Simbol', element.symbol],
              ['Massa atom relatif', element.mass],
              ['Kategori', info.label],
              ['Periode', element.period],
              ['Golongan', element.category === 'lanth' ? 'Deret lantanida' : element.category === 'act' ? 'Deret aktinida' : element.group],
              ['Jenis unsur', elementTypes[element.category]],
              ['Deret', element.number <= 2 ? 'Periode 1' : `Periode ${element.period}`],
            ].map(([label, value]) => (
              <div className="rounded-2xl bg-slate-50 p-4" key={label}>
                <dt className="text-xs text-slate-500">{label}</dt>
                <dd className="mt-2 break-words text-sm font-bold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {similarElements.length > 0 && (
          <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.2em] text-indigo-700">Jelajahi lagi</span>
              <h2 className="mt-2 text-xl font-bold">Unsur lain dalam kategori ini</h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {similarElements.map((item) => (
                <button className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-md ${categoryInfo[item.category].color}`} key={item.number} onClick={() => onSelect(item)}>
                  <span className="text-lg font-extrabold">{item.symbol}</span>
                  <span className="text-sm font-semibold">{item.name}</span>
                  <span className="text-xs opacity-60">#{item.number}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </article>
      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-400">
        Unsurspedia · Belajar kimia, satu unsur dalam satu waktu.
      </footer>
    </main>
  )
}

function App() {
  const [selectedElement, setSelectedElement] = useState(getElementFromHash)
  const [showStandardModel, setShowStandardModel] = useState(() => window.location.hash === '#standar-model')
  const [showAtomModel, setShowAtomModel] = useState(() => window.location.hash === '#model-atom')
  const [showMatter, setShowMatter] = useState(() => window.location.hash === '#wujud-materi')
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  useEffect(() => {
    function syncWithHash() {
      setShowStandardModel(window.location.hash === '#standar-model')
      setShowAtomModel(window.location.hash === '#model-atom')
      setShowMatter(window.location.hash === '#wujud-materi')
      setSelectedElement(getElementFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', syncWithHash)
    return () => window.removeEventListener('hashchange', syncWithHash)
  }, [])

  function openElement(element) {
    window.location.hash = `unsur/${element.number}`
    setShowStandardModel(false)
    setShowAtomModel(false)
    setShowMatter(false)
    setSelectedElement(element)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openStandardModel() {
    window.location.hash = 'standar-model'
    setShowStandardModel(true)
    setShowAtomModel(false)
    setShowMatter(false)
    setSelectedElement(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openAtomModel() {
    window.location.hash = 'model-atom'
    setShowStandardModel(false)
    setShowAtomModel(true)
    setShowMatter(false)
    setSelectedElement(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openMatter() {
    window.location.hash = 'wujud-materi'
    setShowStandardModel(false)
    setShowAtomModel(false)
    setShowMatter(true)
    setSelectedElement(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goToTable() {
    window.location.hash = 'tabel'
    setShowStandardModel(false)
    setShowAtomModel(false)
    setShowMatter(false)
    setSelectedElement(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const normalizedQuery = query.trim().toLowerCase()

  const filteredCount = useMemo(() => elements.filter((element) => {
    const matchesQuery =
      !normalizedQuery ||
      element.name.toLowerCase().includes(normalizedQuery) ||
      element.symbol.toLowerCase().includes(normalizedQuery) ||
      String(element.number).includes(normalizedQuery)
    return matchesQuery && (categoryFilter === 'all' || element.category === categoryFilter)
  }).length, [categoryFilter, normalizedQuery])

  if (showAtomModel) return <App3 onBack={goToTable} onOpenStandardModel={openStandardModel} onOpenMatter={openMatter} />
  if (showStandardModel) return <App2 onBack={goToTable} onOpenAtom={openAtomModel} onOpenMatter={openMatter} />
  if (showMatter) return <App4 onBack={goToTable} />
  if (selectedElement) return <DetailPage element={selectedElement} onBack={goToTable} onOpenAtom={openAtomModel} onOpenStandardModel={openStandardModel} onOpenMatter={openMatter} onSelect={openElement} />

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8">
          <a className="flex items-center gap-3 font-bold tracking-tight" href="#tabel">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-700 text-lg text-white">P</span>
            <span>Unsur<span className="text-indigo-700">pedia</span></span>
          </a>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50 sm:px-4"
              onClick={openAtomModel}
            >
              Model Atom
            </button>
            <button
              className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50 sm:px-4"
              onClick={openStandardModel}
            >
              Standar Model Fisika Partikel
            </button>
            <button
              className="rounded-full border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-50 sm:px-4"
              onClick={openMatter}
            >
              Wujud Materi
            </button>
            <a className="hidden rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-800 sm:inline-flex" href="#tabel">Jelajahi 118 unsur <span className="ml-2">↓</span></a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1500px] gap-8 px-5 pb-9 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-indigo-700">
            <span className="size-1.5 rounded-full bg-indigo-600" /> Atlas kimia interaktif
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
            Kenali setiap unsur.<br /><span className="text-indigo-700">Temukan hubungan di antaranya.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Jelajahi 118 unsur dalam tabel periodik. Pilih salah satu kartu untuk membaca informasi dasar dan mengenal karakteristiknya.
          </p>
        </div>
        <div className="flex gap-3">
          {[
            ['118', 'unsur'],
            ['18', 'golongan'],
            ['7', 'periode'],
          ].map(([value, label]) => (
            <div className="min-w-20 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center shadow-sm sm:min-w-24 sm:px-5" key={label}>
              <strong className="block text-2xl font-extrabold text-indigo-800">{value}</strong>
              <span className="text-[10px] text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 pb-12 sm:px-8" id="tabel">
        <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <label className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 md:w-80">
            <svg className="size-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" />
            </svg>
            <input
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              type="search"
              placeholder="Cari nama, simbol, atau nomor..."
              aria-label="Cari unsur"
              value={query}
              onChange={(event) => setQuery(event.target.value.trimStart())}
            />
            {query && <button className="text-xs text-slate-400 hover:text-slate-700" onClick={() => setQuery('')} aria-label="Hapus pencarian">×</button>}
          </label>
          <div className="flex flex-wrap gap-2">
            <button className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition ${categoryFilter === 'all' ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200 text-slate-600 hover:border-indigo-300'}`} onClick={() => setCategoryFilter('all')}>Semua kategori</button>
            {categoryOrder.map((category) => (
              <button
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold transition ${categoryFilter === category ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200 text-slate-600 hover:border-indigo-300'}`}
                key={category}
                onClick={() => setCategoryFilter(categoryFilter === category ? 'all' : category)}
              >
                <span className={`size-1.5 rounded-full ${categoryInfo[category].dot}`} />
                {categoryInfo[category].label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3 px-1">
            <h2 className="text-sm font-bold text-slate-800 sm:text-base">Tabel periodik unsur</h2>
            <span className="text-[10px] text-slate-500 sm:text-xs">{filteredCount} dari 118 unsur · pilih unsur untuk detail</span>
          </div>
          <div className="overflow-x-auto pb-3">
            <div className="min-w-[880px]">
              <div className="mb-2 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5 px-0.5 text-center text-[9px] font-semibold text-slate-400 sm:gap-2 sm:text-[10px]">
                {Array.from({ length: 18 }, (_, index) => <span key={index}>{index + 1}</span>)}
              </div>
              <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] grid-rows-[repeat(9,minmax(64px,auto))] gap-1.5 sm:grid-rows-[repeat(9,minmax(76px,auto))] sm:gap-2">
                {elements.map((element) => (
                  <ElementTile
                    element={element}
                    key={element.number}
                    query={normalizedQuery}
                    categoryFilter={categoryFilter}
                    onSelect={openElement}
                  />
                ))}
                <button
                  className="flex min-h-[64px] flex-col items-center justify-center rounded-xl border border-violet-300 bg-violet-50 p-1 text-center text-violet-950 transition hover:-translate-y-1 hover:shadow-lg sm:min-h-[76px] sm:rounded-2xl sm:p-2"
                  style={{ gridColumn: 3, gridRow: 6 }}
                  onClick={() => openElement(elements[56])}
                  aria-label="Buka deret lantanida"
                >
                  <span className="text-sm font-extrabold sm:text-lg">57–71</span>
                  <span className="text-[8px] font-semibold sm:text-[10px]">Lantanida</span>
                </button>
                <button
                  className="flex min-h-[64px] flex-col items-center justify-center rounded-xl border border-fuchsia-300 bg-fuchsia-50 p-1 text-center text-fuchsia-950 transition hover:-translate-y-1 hover:shadow-lg sm:min-h-[76px] sm:rounded-2xl sm:p-2"
                  style={{ gridColumn: 3, gridRow: 7 }}
                  onClick={() => openElement(elements[88])}
                  aria-label="Buka deret aktinida"
                >
                  <span className="text-sm font-extrabold sm:text-lg">89–103</span>
                  <span className="text-[8px] font-semibold sm:text-[10px]">Aktinida</span>
                </button>
              </div>
              <div className="mt-3 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5 px-0.5 text-center text-[9px] font-semibold text-slate-400 sm:gap-2 sm:text-[10px]">
                <span className="col-span-2 col-start-3 text-left">Deret lantanida</span>
                <span className="col-span-2 col-start-3 row-start-2 text-left">Deret aktinida</span>
              </div>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-[10px] text-slate-500">
            {categoryOrder.map((category) => (
              <span className="inline-flex items-center gap-1.5" key={category}>
                <span className={`size-2 rounded-sm ${categoryInfo[category].dot}`} />
                {categoryInfo[category].label}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">
          Massa dalam kurung siku menunjukkan nomor massa isotop yang diketahui paling stabil untuk unsur tanpa isotop stabil.
        </p>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-400">
        Unsurspedia · Belajar kimia, satu unsur dalam satu waktu.
      </footer>
    </main>
  )
}

export default App
