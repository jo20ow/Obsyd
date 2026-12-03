/**
 * /docs — the developer front door. A one-stop quickstart for the public data
 * API: base URL, auth (none), curl + Python in 30 seconds, endpoint overview,
 * formats, citation. Page copy only (no ⓘ popovers, no markdown renderer):
 * docs/API.md on GitHub stays the deep reference, Swagger (/api/docs) the
 * interactive one — this page is the map to both. Built on doc/DocShell.
 */

import DocShell, { SectionLabel, CodeBlock, LinkButton } from './doc/DocShell'

const GITHUB = 'https://github.com/jo20ow/Obsyd'
const API_MD = `${GITHUB}/blob/main/docs/API.md`

const QUICK_LINKS = [
  { label: 'Data catalog', href: '/data', external: false },
  { label: 'Full API reference', href: '/docs/reference', external: false },
  { label: 'Swagger UI ↗', href: '/api/docs', external: false },
  { label: 'ReDoc ↗', href: '/api/redoc', external: false },
  { label: 'OpenAPI JSON ↗', href: '/api/openapi.json', external: false },
  { label: 'Changelog', href: '/changelog', external: false },
  { label: 'Data status', href: '/status', external: false },
]

const ENDPOINTS = [
  ['/series', 'One time series for one zone over a date range — the core endpoint. format=json|csv|parquet, resolution=hourly|daily.'],
  ['/series/catalog', 'Every queryable series, the enabled zones and the coverage window — check it before writing a line of code.'],
  ['/snapshot', 'A recent window of ONE series across EVERY enabled zone in a single request.'],
  ['/genmix', 'Generation mix over time for one zone, wide shape (one column per fuel).'],
  ['/zones', 'The bidding-zone registry with labels and flags.'],
  ['/capacity', 'Installed generation capacity per production type for a zone-year.'],
  ['/units', 'Named production units (EIC, name, fuel, nominal MW) for one zone.'],
  ['/meta', 'Sources, licenses, attribution, enabled zones, disclaimer.'],
  ['/status', 'Honest data coverage: per-source freshness and an overall healthy flag.'],
  ['/quality/*', "Data-quality layer: per-series completeness, arrival lags and a revision ledger of the source's own restatements."],
  ['/scoreboard/*', "ENTSO-E's own D-1 forecasts (load, wind, solar, residual) graded against naive baselines, per zone, monthly back to 2021."],
]

function SpecCell({ label, children }) {
  return (
    <div className="bg-surface p-4">
      <div className="smallcaps text-[11px] text-neutral-500 mb-1">{label}</div>
      <div className="text-[12px] text-neutral-200 break-words">{children}</div>
    </div>
  )
}

export default function DevDocsPage() {
  return (
    <DocShell>
      {/* HEADER */}
      <SectionLabel className="mb-5">API &amp; DEVELOPER DOCS</SectionLabel>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 leading-tight mb-4">
        The European power record, one request away.
      </h1>
      <p className="text-[14px] text-neutral-400 leading-relaxed max-w-2xl mb-6">
        A free, versioned public API over the canonical European power record — day-ahead prices,
        load, generation mix, forecasts, cross-border flows and more for 38 bidding zones. No key
        required — if you build on it, a free key is recommended.
      </p>
      <div className="flex flex-wrap gap-2 mb-14">
        {QUICK_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="font-code text-[11px] border border-border rounded px-2.5 py-1 text-neutral-400 hover:text-cyan-glow hover:border-cyan-glow/50 transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* QUICKSTART */}
      <section className="mb-14">
        <SectionLabel className="mb-5">QUICKSTART</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border border-border rounded overflow-hidden mb-6">
          <SpecCell label="BASE URL">https://obsyd.dev/api/v1</SpecCell>
          <SpecCell label="AUTH">
            none required. Building on Obsyd? Get a free key — 30 seconds, just an
            email: <a href="/account" className="text-cyan-glow hover:underline">/account</a>. You get
            a usage view, and keyed requests stay untouched should anonymous access ever
            be limited. Or just say hello:{' '}
            <a href="mailto:obsyd.dev@pm.me" className="text-cyan-glow hover:underline">obsyd.dev@pm.me</a>
          </SpecCell>
          <SpecCell label="RATE LIMIT">~120 req/min per IP</SpecCell>
        </div>
        <CodeBlock title="CURL" className="mb-4">
          <span className="text-neutral-500"># day-ahead prices for DE-LU, daily mean, last 30 days</span>
          {'\n'}
          <span className="text-neutral-500">$ </span>curl <span className="text-amber-300">&quot;https://obsyd.dev/api/v1/series?series=price.dayahead&amp;zone=DE_LU&amp;resolution=daily&quot;</span>
        </CodeBlock>
        <p className="text-[12px] text-neutral-500 leading-relaxed">
          All timestamps are UTC. &quot;Nothing found&quot; (unknown series, empty window) is HTTP 200 with{' '}
          <span className="font-code text-neutral-300">available:false</span> and a reason — never a bare 4xx.
        </p>
      </section>

      {/* PYTHON */}
      <section className="mb-14">
        <SectionLabel className="mb-5">PYTHON</SectionLabel>
        <CodeBlock title="PYTHON" className="mb-6">
          <span className="text-neutral-500">$ </span>pip install obsyd
          {'\n\n'}
          <span className="text-cyan-glow">from</span> obsyd <span className="text-cyan-glow">import</span> Obsyd
          {'\n'}
          df = Obsyd().series(<span className="text-amber-300">&quot;price.dayahead&quot;</span>, <span className="text-amber-300">&quot;DE_LU&quot;</span>, start=<span className="text-amber-300">&quot;2024-01-01&quot;</span>)
          {'\n'}
          <span className="text-neutral-500"># → a pandas DataFrame, UTC-indexed. That&apos;s it.</span>
        </CodeBlock>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-5">
          <LinkButton href="https://pypi.org/project/obsyd/" external>
            obsyd on PyPI
          </LinkButton>
          <LinkButton href={`${GITHUB}/tree/main/clients/python`} external>
            Client source
          </LinkButton>
        </div>
        <div className="text-[12px] text-neutral-500 leading-relaxed">
          Worked example notebooks (rendered on nbviewer):{' '}
          {[
            ['15-min prices', '01_quarter_hour_prices'],
            ['capture rates & negative prices', '02_capture_rates_negative_prices'],
            ['cross-border flows', '03_cross_border_flows'],
            ['CO₂ intensity', '04_co2_intensity'],
          ].map(([label, nb], i) => (
            <span key={nb}>
              {i > 0 && ' · '}
              <a
                className="text-cyan-glow hover:underline"
                target="_blank" rel="noopener noreferrer"
                href={`https://nbviewer.org/github/jo20ow/Obsyd/blob/main/clients/python/examples/${nb}.ipynb`}
              >
                {label}
              </a>
            </span>
          ))}
        </div>
      </section>

      {/* EMBEDS & BADGES */}
      <section className="mb-14">
        <SectionLabel className="mb-5">EMBEDS &amp; BADGES</SectionLabel>
        <p className="text-[13px] text-neutral-400 leading-relaxed max-w-2xl mb-5">
          Three live widgets (day-ahead price, generation mix, load) embed anywhere as an
          iframe, and an SVG badge puts a zone&apos;s latest figure in any README. Attribution is
          baked into the frame; both refresh themselves.
        </p>
        <CodeBlock title="IFRAME" className="mb-4">
          &lt;iframe src=<span className="text-amber-300">&quot;https://obsyd.dev/embed/DE_LU/price&quot;</span>
          {'\n'}
          {'        '}width=<span className="text-amber-300">&quot;520&quot;</span> height=<span className="text-amber-300">&quot;320&quot;</span> frameborder=<span className="text-amber-300">&quot;0&quot;</span>&gt;&lt;/iframe&gt;
          {'\n\n'}
          <span className="text-neutral-500">{'// metrics: price · genmix · load — any enabled zone key'}</span>
        </CodeBlock>
        <CodeBlock title="MARKDOWN BADGE" className="mb-4">
          ![DE-LU day-ahead](https://obsyd.dev/api/v1/badge/DE_LU/price.svg)
        </CodeBlock>
        <p className="text-[12px] text-neutral-500">
          Details and terms:{' '}
          <a href="/docs/reference#embedding" className="text-cyan-glow hover:underline">reference §Embedding</a>.
        </p>
      </section>

      {/* ENDPOINTS */}
      <section className="mb-14">
        <SectionLabel className="mb-5">ENDPOINTS</SectionLabel>
        <div className="border border-border bg-surface rounded divide-y divide-border/60">
          {ENDPOINTS.map(([path, desc]) => (
            <div key={path} className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <div className="font-code text-[11px] text-cyan-glow shrink-0 sm:w-36">{path}</div>
              <div className="text-[12px] text-neutral-500 leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-neutral-500">
          Full parameter reference with every series key:{' '}
          <a href="/docs/reference" className="text-cyan-glow hover:underline">
            /docs/reference
          </a>
          {' · '}interactive:{' '}
          <a href="/api/docs" className="text-cyan-glow hover:underline">
            Swagger UI
          </a>
          {' · '}source:{' '}
          <a href={API_MD} target="_blank" rel="noopener noreferrer" className="text-cyan-glow hover:underline">
            GitHub
          </a>
        </p>
      </section>

      {/* FORMATS */}
      <section className="mb-14">
        <SectionLabel className="mb-5">FORMATS</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border border-border rounded overflow-hidden">
          <div className="bg-surface p-4">
            <div className="text-[12px] text-neutral-200 mb-1.5">JSON (default)</div>
            <div className="text-[12px] text-neutral-500 leading-relaxed">
              For quick reads. Responses over ~100k points answer{' '}
              <span className="font-code text-neutral-300">available:false</span> — switch to CSV/Parquet.
            </div>
          </div>
          <div className="bg-surface p-4">
            <div className="text-[12px] text-neutral-200 mb-1.5">CSV — format=csv</div>
            <div className="text-[12px] text-neutral-500 leading-relaxed">
              Streamed, no point cap. Loads straight into pandas / R / a spreadsheet.
            </div>
          </div>
          <div className="bg-surface p-4">
            <div className="text-[12px] text-neutral-200 mb-1.5">Parquet — format=parquet</div>
            <div className="text-[12px] text-neutral-500 leading-relaxed">
              Columnar and compact — the right choice for bulk pulls into pandas/Arrow.
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE IN THE BROWSER */}
      <section className="mb-14">
        <SectionLabel className="mb-5">EXPLORE IN THE BROWSER</SectionLabel>
        <p className="text-[13px] text-neutral-400 leading-relaxed max-w-2xl mb-5">
          Every series behind this API is also explorable visually — find the series and zone you
          need, then copy the query.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <LinkButton href="/app#explore" primary>
            Series explorer on the desk →
          </LinkButton>
          <LinkButton href="/builder">Full-screen chart builder</LinkButton>
        </div>
      </section>

      {/* CITE */}
      <section className="mb-14">
        <SectionLabel className="mb-5">CITE</SectionLabel>
        <p className="text-[13px] text-neutral-400 leading-relaxed max-w-2xl mb-4">
          OBSYD is citable. If it feeds a paper, a thesis or a dataset, cite the archived release:
        </p>
        <CodeBlock title="CITATION">
          Weisser, J. OBSYD — The European Electricity Desk (open-source software &amp; data API).
          {'\n'}
          DOI: <span className="text-amber-300">10.5281/zenodo.21699869</span> · https://obsyd.dev
        </CodeBlock>
      </section>

      {/* SELF-HOST */}
      <section>
        <SectionLabel className="mb-5">SELF-HOST</SectionLabel>
        <p className="text-[13px] text-neutral-400 leading-relaxed max-w-2xl mb-5">
          AGPL-3.0, end to end. Run the exact same API on your own infra — including a frozen copy
          of the data for reproducible research.
        </p>
        <LinkButton href={GITHUB} external>
          Source on GitHub
        </LinkButton>
      </section>
    </DocShell>
  )
}
