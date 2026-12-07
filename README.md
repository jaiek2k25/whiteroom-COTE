# Antrupick / BOOT

A responsive, multi-page concept site for **Antrupick**, a local-first research agent for small labs and deep-tech teams. BOOT stands for **Bounded, Offline, Observable Trust**. The site presents the product thesis: models may read and propose, while one deterministic executor validates user-granted authority and is the only component that writes.

Pages:

- `index.html` — home and product overview
- `boot.html` — BOOT product concept and deployment targets
- `architecture.html` — the five-role trust boundary
- `packs.html` — domain packs, evaluations, and proposed pricing
- `origin.html` — founder story and public profile links

The content describes a product in development, not a shipping product. Hardware, model size, pricing, and deployment details are concept-stage targets. The founder-provided profile photo is stored locally at `assets/jai-profile.jpg`.

## Run locally

Open `index.html` in a browser or serve this directory with a static server:

```sh
python3 -m http.server 8080
```

The navigation menu is interactive on small screens. Contact links use the email and Instagram profile supplied by Jai. The GitHub Actions workflow publishes this branch to `https://jaiek2k25.github.io/whiteroom-COTE/` on push. Verify product claims and pricing, and confirm brand availability before wider promotion. Instagram is linked for updates; its content was not used to write the page.
