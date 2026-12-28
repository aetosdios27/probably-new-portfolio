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
  {
    name: "kiban-omega",
    href: "https://github.com/aetosdios27/kiban-omega",
    year: "2026",
    context: "Embedded Rust storage engine & AI-agent memory store: 259M ops/s durable KV (5 ms sync), MobiusConeIndex hyperbolic search, and hybrid retrieval with C/Python/MCP bindings.",
  },
  {
    name: "Kiban",
    href: "https://github.com/aetosdios27/kiban",
    year: "2026",
    context: "Zero-dependency embedded LSM-tree storage engine in Rust with WAL, group commit, MVCC snapshots, leveled compaction, and 10M-seed crash simulation.",
  },
  {
    name: "Kurogane",
    href: "https://github.com/aetosdios27/kurogane",
    year: "2026",
    context: "Sans-IO Raft consensus engine in Rust with a deterministic simulation harness, linearizability checker, snapshots, joint consensus, and Tokio/gRPC runtime.",
  },
  {
    name: "Styx",
    href: "https://github.com/aetosdios27/Styx",
    year: "2026",
    context: "From-scratch BitTorrent v1 client in Rust with custom peer-wire framing, HTTP/UDP trackers, runtime Kademlia DHT worker, BEP 9 metadata exchange, and verified piece I/O.",
  },
] as const;

// PR states verified live on GitHub on 2026-12-28. All listed PRs are merged.
export const openSource = [
  { name: "DataFusion", description: "Extend CI coverage to run microbenchmarks", number: 25836, status: "Merged", href: "https://github.com/apache/datafusion/pull/25836" },
  { name: "HelixDB", description: "Block CLI path-traversal characters in instance names", number: 1064, status: "Merged", href: "https://github.com/HelixDB/helix-db/pull/1064" },
  { name: "HelixDB", description: "Cap unrestricted vector and text search results to bound HNSW work", number: 1073, status: "Merged", href: "https://github.com/HelixDB/helix-db/pull/1073" },
  { name: "HelixDB", description: "Share one property decode across ORDER BY keys", number: 1071, status: "Merged", href: "https://github.com/HelixDB/helix-db/pull/1071" },
  { name: "Knowhere", description: "Bound DiskANN AIO pool waits and fix shutdown data race", number: 1787, status: "Merged", href: "https://github.com/zilliztech/knowhere/pull/1787" },
  { name: "Turso", description: "Restore SQLite numeric-affinity whitespace parity", number: 8465, status: "Merged", href: "https://github.com/tursodatabase/turso/pull/8465" },
  { name: "Zed", description: "Honor window preferences when opening remote projects", number: 61048, status: "Merged", href: "https://github.com/zed-industries/zed/pull/61048" },
  { name: "Nix", description: "Exclude rl-next.md in official release packaging", number: 16154, status: "Merged", href: "https://github.com/NixOS/nix/pull/16154" },
  { name: "NativeLink", description: "Handle zero digests in CompressionStore", number: 2548, status: "Merged", href: "https://github.com/TraceMachina/nativelink/pull/2548" },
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
