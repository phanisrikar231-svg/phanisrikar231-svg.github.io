# Ghost Labs — Official Multi-Page Website (`phanisrikar231-svg.github.io`)

Official static website for **Ghost Labs** — home of **Ghost Canvas**, **GhostShield PQC**, **Ghost OS**, and the **Arsenal AI Suite** (`Arsenal-Apex-27B`, `Arsenal-core-12B`, `Arsenal-edge-4B`, and `Arsenal-render`).

Built with **pure HTML5, CSS3, and Vanilla JavaScript** (zero build step, zero external framework dependencies, zero third-party telemetry).

---

## Multi-Page Architecture

```text
ghost-labs-web/
├── assets/
│   ├── arsenalaiimg.png        # Official Arsenal AI emblem
│   ├── banner.png              # Sovereign showcase banner artwork
│   ├── ghostosimg.jpg          # Official Ghost OS emblem
│   ├── ghostshield-pqc-logo.png # Official GhostShield PQC emblem
│   ├── logo.png                # Ghost Labs shield & typography artwork
│   └── qr.jpeg                 # Community UPI contribution QR code
├── .nojekyll                   # Serves pure static files directly on GitHub Pages
├── index.html                  # /01 Editorial showcase home, Latest Releases & bottom split bar
├── ghost-canvas.html           # /02 Ghost Canvas ecosystem & integrated workflow
├── ghost-os.html               # /03 Ghost OS architecture & capabilities
├── arsenal.html                # /04 Arsenal AI Suite models, GGUF links & Ollama CLI
├── our-vision.html             # /05 Mission, local-first privacy & open-access tenets
├── roadmap.html                # /06 3-phase engineering roadmap & Ghost Cyber Assistant
├── support.html                # /07 Community UPI support & verified channel directory
├── releases.js                 # Centralized Latest Releases metadata & fallback URL config
├── styles.css                  # Calm matte charcoal design system & responsive layout
├── app.js                      # Showcase switcher, Latest Releases renderer, drawer & clipboard
└── README.md                   # Local preview & GitHub Pages deployment guide
```

---

## Local Preview

Serve the folder with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

---

## GitHub Pages Deployment (`github.io`)

1. Create a public repository named **`phanisrikar231-svg.github.io`** under [`phanisrikar231-svg`](https://github.com/phanisrikar231-svg).
2. Add the remote and push `main`:
   ```bash
   git remote add origin https://github.com/phanisrikar231-svg/phanisrikar231-svg.github.io.git
   git push -u origin main
   ```
3. In the repository, verify **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Once deployed, the site is live at `https://phanisrikar231-svg.github.io/`.
