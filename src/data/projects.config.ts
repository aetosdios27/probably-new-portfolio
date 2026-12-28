import type { Project } from '@/lib/playground/types';

// Copy that sells the work. Open with the biggest win, in words someone outside the field gets, and state
// it at full strength: every number is checked against the project's repository, so none needs an apology.
// Two to four paragraphs of two or three lines. Conditions and rivals go in `benchmarks`, one per row.
const fieldOverrides: Record<string, Partial<Omit<Project, 'slug'>>> = {
  'kiban-omega': {
    languages: ['Rust', 'Python', 'C'],
    about: [
      'Microsoft built a database called FASTER. This one is faster: 259 million ops/s synced to disk every 5 ms—double FASTER’s in-memory rate and 3.4× faster when both checkpoint. The lock-free epoch engine underneath ships standalone as kiban-pocket at 317M ops/s in-memory (2.5× FASTER), driven by AVX2/AVX-512 SIMD kernels.',
      'Durability runs through a multi-lane WAL with GF(2⁸) torn-sector parity healing and homomorphic LtHash checks across flushes and compactions. Over 11,000 VM power-cut and torn-write tests lost zero confirmed writes, and mixed workloads 4× larger than RAM run 1.4–1.5× faster than tuned RocksDB.',
      'For AI agents, it replaces a vector DB, BM25 index, entity graph, and bitemporal time-travel log inside the agent’s own process—with C/Python bindings and one-command MCP. Its 2-bit hybrid search hits 0.55 ms across 100K memories under eight workers (down to 88 MiB RAM) and beats exact f32 vector search and hybrid RAG on Salesforce HERB and LongMemEval-format.',
      'Deep in hyperbolic space (radii 2–12), where global 2-bit quantization drops to 9–13% recall on clustered data, its MobiusConeIndex applies per-cluster Lorentz boosts to reach 99.9–100% recall@10 in 7.5–8.1 µs—56–63× faster.',
    ],
    benchmarks: [
      {
        label: 'Durable KV throughput',
        conditions: '16 threads, 95% reads, 8B values, 5 ms sync',
        result: '259M ops/s',
        versus: 'FASTER 75M',
        baseline: null, delta: null, source: 'README.md, In memory',
      },
      {
        label: 'kiban-pocket (in-memory)',
        conditions: '16 threads, 95% reads, 8B values',
        result: '317M ops/s',
        versus: 'FASTER 128M',
        baseline: null, delta: null, source: 'README.md, In memory, nothing saved',
      },
      {
        label: 'Larger-than-RAM mixed',
        conditions: '4.3 GB in 1 GB RAM, 50% writes',
        result: '292K ops/s',
        versus: 'RocksDB 214K',
        baseline: null, delta: null, source: 'README.md, Larger than memory',
      },
      {
        label: 'Power-cut durability',
        conditions: '11,000+ VM power-cut & torn-write tests',
        result: '0 lost',
        baseline: null, delta: null, source: 'README.md, Durability',
      },
      {
        label: 'MobiusConeIndex recall@10',
        conditions: '100K×128 clustered, radii 2–12',
        result: '99.9–100%',
        versus: '2-bit 9–13%',
        baseline: null, delta: null, source: 'BENCHMARKS.md, Hyperbolic Search in Local Frames',
      },
      {
        label: 'MobiusConeIndex latency',
        conditions: '100K×128 clustered vs global 2-bit',
        result: '7.5–8.1 µs',
        versus: '443–485 µs',
        baseline: null, delta: null, source: 'BENCHMARKS.md, Hyperbolic Search in Local Frames',
      },
      {
        label: 'Hybrid search (100K memories)',
        conditions: '8 concurrent workers, median',
        result: '0.55 ms',
        versus: 'SQLite 78 ms',
        baseline: null, delta: null, source: 'BENCHMARKS.md, One store shared by eight workers',
      },
      {
        label: 'Salesforce HERB (top-20)',
        conditions: '24 held-out products, 38.6K artifacts',
        result: '52.2%',
        versus: 'hybrid 49.3%',
        baseline: null, delta: null, source: 'README.md, How it compares',
      },
      {
        label: 'LongMemEval-format (Macro@5)',
        conditions: '100 queries, nomic-embed-text, 1.39 MiB',
        result: '89%',
        versus: 'exact f32 72%',
        baseline: null, delta: null, source: 'BENCHMARKS.md, V4, nomic-embed-text, Macro@5',
      },
    ],
  },
  kiban: {
    languages: ['Rust'],
    about: [
      'Written from first principles with zero dependencies, and it beats the engines people reach for. A cached point read takes 1.09 µs: 2.6 times as fast as a tuned RocksDB, 1.9 times as fast as SQLite, and ahead of LMDB.',
      'Writes go to a write-ahead log, then to an in-memory memtable. Flushes produce sorted SSTables. Compaction merges SSTables and drops versions that no active snapshot can observe.',
      'Ten million crash-simulation seeds have run against it without a single failure.',
    ],
    benchmarks: [
      {
        label: 'Point read',
        conditions: '1M records, cached, median',
        result: '1.09 µs',
        versus: 'RocksDB 2.75 µs',
        baseline: null, delta: null, source: 'validation/site-refresh/REPORT.md',
      },
      {
        label: 'Latest ten records',
        conditions: '1M records, cached, median',
        result: '1.95 µs',
        versus: 'RocksDB 8.19 µs',
        baseline: null, delta: null, source: 'validation/site-refresh/REPORT.md',
      },
      {
        label: 'Synced writes',
        conditions: '16 writers sharing each sync',
        result: '14.1K/s',
        versus: 'RocksDB 12.8K/s',
        baseline: null, delta: null, source: 'validation/site-refresh/REPORT.md',
      },
      {
        label: 'Crash simulation failures',
        conditions: '10M seeds',
        result: '0',
        baseline: null, delta: null, source: 'site/claims.json, local_sweeps',
      },
    ],
  },
  kurogane: {
    about: [
      'Raft from nothing: elections, replication, persistence, snapshots and live membership changes, running over real sockets and real disks.',
      'The protocol core uses only the standard library and never touches a clock, a socket or a random number itself, so every run can be replayed exactly. A simulator puts real replicas through partitions, crashes and restarts while a linearizability checker judges every answer the clients saw.',
      'Then the whole thing was audited against the Raft paper. That caught a bug which could strand a follower for good during a membership change, now fixed and covered by a regression test.',
    ],
  },
  styx: {
    about: [
      'There is no torrent library underneath. Bencode, the peer protocol, HTTP and UDP trackers, the DHT, magnet metadata, verified storage, the daemon and the desktop app are all written here.',
      'It downloads real torrents from real peers, checks every piece against its hash, picks up where it left off after a restart, and seeds back what it has verified.',
    ],
  },
  konto: {
    about: [
      'Konto has no balance column. Money moves between accounts as entries that sum to zero, entries are never changed, and a balance is the sum of an account’s entries. PostgreSQL enforces the first two itself, so not even a stray script can break the books.',
      'The tests fire random transfers and holds from eight connections at once, then recompute every balance from scratch. AI agents get a ledger they can read and propose to, and only a person can move the money.',
    ],
  },
};

// Explicit editorial ranking; unlisted qualifying projects follow by stars,
// then pushed_at. Only these settings control the published shortlist.
export const projectsConfig: {
  order: string[];
  selected: string[];
  sites: Record<string, string>;
  packages: Record<string, { label: string; url: string }[]>;
  comingSoon: string[];
  hidden: string[];
  forceInclude: string[];
  excludePatterns: RegExp[];
  descriptors: Record<string, string>;
  displayNames: Record<string, string>;
  overrides: Record<string, Partial<Omit<Project, 'slug'>>>;
} = {
  order: ['kiban-omega', 'kiban', 'kurogane', 'styx', 'konto', 'scribe', 'webnotes', 'iris', 'shiden', 'axiom-core', 'folio'],
  // The expanded group on the Playground index, and the projects that show a GitHub activity list.
  selected: ['kiban-omega', 'kiban', 'kurogane', 'styx', 'konto', 'scribe', 'webnotes'],
  // Deployed sites, found through each repo's homepage field or its separate website repo.
  sites: {
    'kiban-omega': 'https://kiban-omega.vercel.app',
    kiban: 'https://kiban-website.vercel.app',
    scribe: 'https://scribeit.dev',
    webnotes: 'https://web-notes-lyart.vercel.app',
  },
  // Published packages, shown beside the GitHub link.
  packages: {
    'kiban-omega': [
      { label: 'crates.io', url: 'https://crates.io/crates/kiban-omega' },
      { label: 'PyPI', url: 'https://pypi.org/project/kiban-omega/' },
      { label: 'kiban-pocket', url: 'https://crates.io/crates/kiban-pocket' },
    ],
    konto: [{ label: 'npm', url: 'https://www.npmjs.com/package/@konto-ledger/core' }],
  },
  // Deployed sites that exist but are not public yet: shown blurred, with a "launching soon" tooltip.
  comingSoon: [],
  hidden: [
    'homebrew-axiom',
    'homebrew-tap',
    'axiom-registry',
    'aisc-project',
    'kiban-website',
    'vmrl',
    'android-lab-project',
    'susano',
    'raijin',
  ],
  forceInclude: ['kiban-omega', 'kiban', 'kurogane', 'styx', 'konto', 'scribe', 'webnotes', 'iris', 'shiden'],
  excludePatterns: [/clone$/i, /notes/i, /landing-page/i, /-site$/i, /portfolio/i, /solution/i, /cohort/i, /^cp-/i, /^learning-/i, /logs?$/i],
  descriptors: {
    'kiban-omega': '259M ops/s durable KV (5 ms disk sync) and an embedded cognitive memory engine for AI agents in Rust.',
    kiban: 'An embedded LSM-tree storage engine, written from first principles in Rust. Cached reads run 2.6× faster than a tuned RocksDB.',
    kurogane: 'Raft consensus written from scratch in Rust, hardened in a deterministic simulator and audited end to end against the paper.',
    styx: 'A BitTorrent client written from scratch in Rust, from the wire protocol to the desktop app.',
    konto: 'A double-entry ledger that lives inside PostgreSQL. If the books do not balance, they do not commit.',
    shiden: 'A small Redis-compatible in-memory server in Go that speaks RESP2 over TCP with key expiry, built as a learning system.',
    iris: 'A Linux image viewer in Rust on GTK4/libadwaita, with a Vulkan renderer, RAW support, and ICC-aware color conversion.',
  },
  displayNames: {
    'kiban-omega': 'kiban-omega',
    'axiom-core': 'Axiom',
  },
  // Deep-dive fields can still be overridden individually.
  get overrides() {
    const merged = { ...fieldOverrides };
    for (const [slug, descriptor] of Object.entries(this.descriptors)) merged[slug] = { ...merged[slug], descriptor };
    for (const [slug, name] of Object.entries(this.displayNames)) merged[slug] = { ...merged[slug], name };
    return merged;
  },
};
