/* ==========================================================================
   Ghost Labs — Centralized Latest Releases Configuration
   Single source of truth for the front page Latest Releases cards, quick-jump
   navigation links, Source Code vs. Release buttons, direct OS downloads,
   and slide-out drawer release links.

   To publish a new release or add a new Ghost Canvas / Ghost Labs project,
   update or append a single entry in `items` below. Any entry with an empty
   or omitted `releaseUrl` automatically falls back to `fallbackUrl`.
   ========================================================================== */

window.GHOST_LABS_RELEASES = Object.freeze({
  fallbackUrl: "https://github.com/phanisrikar231-svg",
  items: [
    {
      id: "ghostshield-pqc",
      name: "GhostShield PQC",
      shortName: "GhostShield PQC v0.1.0",
      category: "Post-Quantum Privacy",
      version: "v0.1.0",
      status: "Live Release",
      statusVariant: "live",
      summary:
        "Zero-cost privacy firewall and WireGuard split-tunnel desktop app (Linux, Windows, macOS) with hybrid NIST ML-KEM-768 / ML-DSA-65 keys and Oracle Cloud Always Free Easy Connect.",
      logo: "./assets/ghostshield-pqc-logo.png",
      logoAlt: "GhostShield PQC quantum-ready privacy logo",
      highlights: [
        { label: "Standards", value: "ML-KEM-768 \u00b7 ML-DSA-65" },
        { label: "Platforms", value: "Linux \u00b7 Windows \u00b7 macOS" }
      ],
      repoUrl: "https://github.com/phanisrikar231-svg/ghostshield-pqc",
      repoLabel: "Source Code (GitHub)",
      releaseUrl: "https://github.com/phanisrikar231-svg/ghostshield-pqc/releases/tag/v0.1.0",
      releaseLabel: "Release v0.1.0",
      downloads: [
        {
          os: "Linux (.deb)",
          url: "https://github.com/phanisrikar231-svg/ghostshield-pqc/releases/download/v0.1.0/GhostShield-PQC-linux-amd64.deb"
        },
        {
          os: "Linux (.AppImage)",
          url: "https://github.com/phanisrikar231-svg/ghostshield-pqc/releases/download/v0.1.0/GhostShield-PQC-linux-amd64.AppImage"
        },
        {
          os: "Windows (.exe)",
          url: "https://github.com/phanisrikar231-svg/ghostshield-pqc/releases/download/v0.1.0/GhostShield-PQC-windows-x64-setup.exe"
        },
        {
          os: "macOS (.dmg)",
          url: "https://github.com/phanisrikar231-svg/ghostshield-pqc/releases/download/v0.1.0/GhostShield-PQC-macos-universal.dmg"
        }
      ],
      downloadNote: "Verified v0.1.0 installers built for Linux, Windows, and macOS Universal.",
      detailsUrl: "./ghost-canvas.html#ghostshield-pqc",
      detailsLabel: "Project Overview"
    },
    {
      id: "ghost-os",
      name: "Ghost OS",
      shortName: "Ghost OS v1.0.1",
      category: "Disposable Hypervisor",
      version: "v1.0.1",
      status: "Live Release",
      statusVariant: "live",
      summary:
        "Zero-trace Rust desktop hypervisor booting isolated Debian 13 workspaces over KVM/WHPX/HVF with built-in Guest Tor killswitch and RAM session shredding.",
      logo: "./assets/ghostosimg.jpg",
      logoAlt: "Ghost OS official logo",
      highlights: [
        { label: "Version", value: "v1.0.1 (SHA-256 Verified)" },
        { label: "Builds", value: "Linux \u00b7 Windows \u00b7 macOS" }
      ],
      repoUrl: "https://github.com/phanisrikar231-svg/ghostos",
      repoLabel: "Source Code (GitHub)",
      releaseUrl: "https://github.com/phanisrikar231-svg/ghostos/releases/tag/v1.0.1",
      releaseLabel: "Release v1.0.1",
      downloads: [
        {
          os: "Linux (x86_64)",
          url: "https://github.com/phanisrikar231-svg/ghostos/releases/download/v1.0.1/ghostos-linux-x86_64"
        },
        {
          os: "Windows (.exe)",
          url: "https://github.com/phanisrikar231-svg/ghostos/releases/download/v1.0.1/ghostos-windows-x86_64.exe"
        },
        {
          os: "macOS (Universal)",
          url: "https://github.com/phanisrikar231-svg/ghostos/releases/download/v1.0.1/ghostos-macos-universal"
        }
      ],
      detailsUrl: "./ghost-os.html",
      detailsLabel: "Ghost OS Overview"
    },
    {
      id: "arsenal-ai",
      name: "Arsenal AI Suite",
      shortName: "Arsenal AI Suite",
      category: "Open-Weight Security AI",
      version: "4 Models Live",
      status: "Live on HF",
      statusVariant: "live",
      summary:
        "Four open-weight cybersecurity & vision models (Apex-27B, Core-12B, Edge-4B Q4_K_M GGUF, and Arsenal-render SDXL FP16) running locally with zero telemetry.",
      logo: "./assets/arsenalaiimg.png",
      logoAlt: "Arsenal AI Suite official logo",
      highlights: [
        { label: "Lineup", value: "27B \u00b7 12.2B \u00b7 4B \u00b7 SDXL" },
        { label: "Runtime", value: "Ollama \u00b7 llama.cpp \u00b7 HF" }
      ],
      repoUrl: "https://huggingface.co/dframes44",
      repoLabel: "Model Repos (HF)",
      releaseUrl:
        "https://huggingface.co/collections/dframes44/arsenal-ghost-labs-6b1005d3354f9f66e47c05ca",
      releaseLabel: "Hugging Face Releases",
      detailsUrl: "./arsenal.html",
      detailsLabel: "Downloads & CLI"
    }
  ]
});
