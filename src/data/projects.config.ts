import type { Project } from '@/lib/playground/types';

const fieldOverrides: Record<string, Partial<Omit<Project, 'slug'>>> = {
  'kiban-omega': {
    languages: ['Rust', 'Python', 'C'],
    about: [
      'An embedded storage engine and AI-agent memory store in Rust with a lock-free epoch-journaled hot tier and runtime-dispatched AVX2/AVX-512 SIMD kernels (differential scalar equivalence tested): reached 259M ops/s on 16 threads (95% reads, 8B values, 5 ms disk sync) vs. 75M for checkpointed Microsoft FASTER (128M in-memory), and 1.4–1.5x tuned RocksDB on mixed workloads 4x larger than RAM.',
      'Engineered a multi-lane WAL with GF(2^8) torn-sector parity healing and homomorphic LtHash flush/compaction verification; survived 11,000+ VM power-cut and torn-write fault injections with zero lost confirmed writes.',
      'Ships MobiusConeIndex, a local-frame hyperbolic vector index applying f64 Lorentz boosts per cluster centroid before 2-bit quantization, local f16 reranking, and triangle-inequality cone pruning (99.9–100% recall@10 in 7.5–8.1 µs on 100K×128 clustered vectors across radii 2–12, 56–63x faster than global 2-bit codes), plus hybrid agent retrieval (2-bit vector, BM25, entity graph, temporal decay) with C/Python bindings and an MCP server: 52.2% top-20 recall on 24 held-out Salesforce HERB products (vs. 49.3% vector+BM25, 40.5% vector-only) and 89% vs. 72% macro score against exact vector search on a 100-question LongMemEval-format eval suite. Published on crates.io and PyPI.',
    ],
    benchmarks: [
      {
        label: '16-thread durable KV (95% reads, 8B values, 5 ms disk sync)',
        baseline: '75M ops/s (FASTER checkpointed) / 128M (in-memory)',
        result: '259M ops/s',
        delta: null,
        source: 'kiban-omega README.md',
      },
      {
        label: 'Mixed reads & writes 4x larger than RAM (4.3 GB in 1 GB RAM)',
        baseline: 'Tuned RocksDB',
        result: '1.4–1.5x throughput',
        delta: null,
        source: 'kiban-omega README.md',
      },
      {
        label: 'VM power-cut & torn-write fault injections',
        baseline: null,
        result: '11,000+ cuts, 0 lost confirmed writes',
        delta: null,
        source: 'kiban-omega README.md',
      },
      {
        label: 'MobiusConeIndex (100K×128 clustered, radii 2–12)',
        baseline: '9–13% recall@10 in 443–485 µs (global 2-bit)',
        result: '99.9–100% recall@10 in 7.5–8.1 µs (56–63x faster)',
        delta: null,
        source: 'kiban-omega BENCHMARKS.md',
      },
      {
        label: 'Salesforce HERB (24 held-out products, top-20 recall)',
        baseline: '49.3% (vector+BM25) / 40.5% (vector-only)',
        result: '52.2%',
        delta: null,
        source: 'kiban-omega README.md & BENCHMARKS.md',
      },
      {
        label: 'LongMemEval-format 100-question suite (nomic-embed-text, Macro@5)',
        baseline: '72.0% (exact f32 + SQLite)',
        result: '89.0%',
        delta: null,
        source: 'kiban-omega BENCHMARKS.md',
      },
    ],
    demos: [
      { label: 'crates.io (kiban-omega)', url: 'https://crates.io/crates/kiban-omega' },
      { label: 'PyPI (kiban-omega)', url: 'https://pypi.org/project/kiban-omega/' },
    ],
  },
  kiban: {
    languages: ['Rust'],
    about: [
      'A zero-dependency embedded LSM-tree key-value storage engine written from first principles in Rust, with write-ahead logging, group commit, MVCC snapshots, leveled compaction, Bloom filters, and CRC-32 integrity.',
      'Reaches 2.2–2.7x faster median warm point reads than tuned RocksDB on 1M keys, and has been verified across 10M crash-simulation seeds per suite with zero failures.',
    ],
    benchmarks: [
      {
        label: 'Median warm point reads (1M keys)',
        baseline: 'Tuned RocksDB',
        result: '2.2–2.7x faster',
        delta: null,
        source: 'kiban benchmarks & resume',
      },
      {
        label: 'Crash-simulation verification',
        baseline: null,
        result: '10M seeds per suite, 0 failures',
        delta: null,
        source: 'kiban crash simulation',
      },
    ],
  },
  kurogane: {
    about: [
      'A from-scratch Raft consensus implementation in Rust (unsafe_code = "forbid") structured as a std-only sans-IO protocol core emitting explicit persistence and timer effects, paired with a Tokio/gRPC multi-node runtime covering elections, replication, snapshots, and joint-consensus membership changes.',
      'Includes a deterministic simulation harness and linearizability checker injecting seeded partitions and crashes; an end-to-end paper-reconciliation audit caught and fixed a follower-stranding bug across partitioned membership changes.',
    ],
  },
  styx: {
    about: [
      'A from-scratch BitTorrent v1 client in Rust (no external torrent engine) with custom bencode and peer-wire framing, HTTP/UDP trackers, a runtime Kademlia DHT worker, BEP 9 metadata exchange, verified piece disk I/O, and Unix-socket daemon, CLI, TUI, and Tauri v2 desktop shells.',
      'Hardened untrusted network paths with strict zero-trust parsers, cryptographic piece verification, bounded typed channels, and crash-resumable daemon state; incomplete v2 and app-level DHT-only paths remain explicitly gated.',
    ],
  },
  konto: {
    about: [
      'An immutable double-entry accounting ledger inside PostgreSQL enforcing zero-sum conservation via deferred constraint triggers, bigint arithmetic, idempotency keys, and snapshot-accelerated balance queries.',
      'Includes an MCP server staging agent-proposed transfer intents with expiry for explicit human approval before financial mutation. Published on npm as @konto-ledger/core.',
    ],
    demos: [
      { label: 'npm (@konto-ledger/core)', url: 'https://www.npmjs.com/package/@konto-ledger/core' },
    ],
  },
};

// Explicit editorial ranking; unlisted qualifying projects follow by stars,
// then pushed_at. Only these settings control the published shortlist.
export const projectsConfig: {
  order: string[];
  selected: string[];
  sites: Record<string, string>;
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
    kiban: 'https://kiban-website.vercel.app',
    scribe: 'https://scribeit.dev',
    webnotes: 'https://web-notes-lyart.vercel.app',
  },
  // Deployed sites that exist but are not public yet: shown blurred, with a "launching soon" tooltip.
  comingSoon: ['kiban'],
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
    'kiban-omega': 'Embedded Rust storage engine & AI-agent memory store: 259M ops/s durable KV (5 ms sync), MobiusConeIndex hyperbolic search, and hybrid retrieval via C/Python/MCP.',
    kiban: 'Zero-dependency embedded LSM-tree storage engine in Rust with WAL, group commit, MVCC snapshots, leveled compaction, and 10M-seed crash simulation.',
    kurogane: 'Sans-IO Raft consensus engine in Rust with a deterministic simulation harness, linearizability checker, snapshots, joint consensus, and Tokio/gRPC runtime.',
    styx: 'From-scratch BitTorrent v1 client in Rust with custom peer-wire framing, HTTP/UDP trackers, runtime Kademlia DHT worker, BEP 9 metadata exchange, and verified piece I/O.',
    konto: 'Immutable double-entry ledger inside PostgreSQL enforcing zero-sum invariants via deferred constraint triggers, bigint arithmetic, and a human-approval MCP server.',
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
