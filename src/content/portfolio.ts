export const identity = {
  name: "aetos",
  /** Revealed on the homepage when the name is hovered. */
  givenName: "Pushpendra",
  summary: "I’m aetos, a systems engineer driven mostly by curiosity and an unreasonable attention to detail.",
  status: "Pre-final year CS undergraduate by day, and a builder outside uni hours.",
  timezone: "India (IST, UTC+5:30)",
  intro: "Hi, I'm aetos.",
  descriptor: "I build systems, tools, and the interfaces around them.",
  avatar: "/images/avatar.jpg",
};

// Editorial order, not a release timeline. Year metadata deliberately avoids
// implying exact completion dates. Keep this shortlist at four max.
export const highlightProjects = [
  { name: "kiban-omega", href: "https://github.com/aetosdios27/kiban-omega", year: "2026", context: "Microsoft built a database called FASTER. This one is faster: 259 million operations a second, synced to disk every 5 ms." },
  { name: "Kiban", href: "https://github.com/aetosdios27/kiban", year: "2026", context: "A storage engine written from first principles in Rust. Cached reads are 2.6× faster than a tuned RocksDB." },
  { name: "Kurogane", href: "https://github.com/aetosdios27/kurogane", year: "2026", context: "A from-scratch Raft implementation with deterministic simulation, persistence, snapshots, joint consensus, and a real networked runtime." },
  { name: "Styx", href: "https://github.com/aetosdios27/Styx", year: "2026", context: "A from-scratch BitTorrent client implementing the protocol stack in Rust." },
] as const;

// What each pull request changed, in plain words, for the tooltip and the agent document. Name, number,
// status and date come from GitHub, so they are not repeated here where they could go stale.
export const openSource = [
  { href: "https://github.com/apache/datafusion/pull/25836", description: "Put every microbenchmark under CI, and fixed the ones that panicked" },
  { href: "https://github.com/HelixDB/helix-db/pull/1064", description: "Closed a path traversal that could delete folders outside the project" },
  { href: "https://github.com/HelixDB/helix-db/pull/1073", description: "Capped a search that let one request walk the whole vector index" },
  { href: "https://github.com/HelixDB/helix-db/pull/1071", description: "Cut ORDER BY from one decode per sort key to one per row" },
  { href: "https://github.com/zilliztech/knowhere/pull/1787", description: "Fixed a permanent hang in Milvus’s DiskANN search engine" },
  { href: "https://github.com/tursodatabase/turso/pull/8465", description: "Fixed number parsing that rejected inserts SQLite accepts" },
  { href: "https://github.com/zed-industries/zed/pull/61048", description: "Fixed remote projects ignoring your choice of window" },
  { href: "https://github.com/NixOS/nix/pull/16154", description: "Fixed unreleased notes leaking into official release manuals" },
  { href: "https://github.com/TraceMachina/nativelink/pull/2548", description: "Fixed empty files breaking uploads to a compressed cache" },
];

// From the resume's technical skills, for the agent-readable version of the site.
export const skills = {
  languages: ["Rust", "C++", "Python", "TypeScript", "Go", "SQL"],
  systems: [
    "Storage engines (LSM-trees, WAL, MVCC)",
    "SIMD (AVX2/AVX-512)",
    "Distributed consensus (Raft)",
    "Deterministic simulation testing",
    "Crash/fault injection",
    "Lock-free concurrency",
    "TCP/UDP & P2P protocols",
  ],
  aiSystems: [
    "Vector search & quantization",
    "Hybrid retrieval",
    "Agent memory architectures",
    "Evaluation harness design",
    "Failure analysis",
    "MCP",
    "C/Python FFI",
  ],
  tools: ["Linux", "Git", "Docker", "GitHub Actions", "PostgreSQL", "SQLite", "Tokio", "gRPC", "Tauri", "React", "Next.js", "Bun"],
};
