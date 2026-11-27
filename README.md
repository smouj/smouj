<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png">
    <img src="assets/banner-light.png" alt="SMOUJ — independent software" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/smouj"><img src="https://img.shields.io/badge/GitHub-smouj-181717?style=flat-square&amp;logo=github&amp;logoColor=white" alt="GitHub"></a>&nbsp;
  <a href="https://huggingface.co/Smouj013"><img src="https://img.shields.io/badge/Hugging%20Face-Smouj013-FFD21E?style=flat-square&amp;logo=huggingface&amp;logoColor=black" alt="Hugging Face"></a>&nbsp;
  <a href="https://bsky.app/profile/smouj013.bsky.social"><img src="https://img.shields.io/badge/Bluesky-%40smouj013-0085FF?style=flat-square&amp;logo=bluesky&amp;logoColor=white" alt="Bluesky"></a>&nbsp;
  <a href="https://discord.gg/BVWXWY5eUT"><img src="https://img.shields.io/badge/Discord-Smouj013-5865F2?style=flat-square&amp;logo=discord&amp;logoColor=white" alt="Discord"></a>&nbsp;
  <a href="https://www.paypal.com/ncp/payment/XUY7RB9X2JE2G"><img src="https://img.shields.io/badge/PayPal-Donate-00457C?style=flat-square&amp;logo=paypal&amp;logoColor=white" alt="PayPal"></a>&nbsp;
  <a href="README.es.md"><img src="https://img.shields.io/badge/Espa%C3%B1ol-README-6E7681?style=flat-square" alt="Español"></a>
</p>

## Profile

<p align="center"><strong>Software for the computer on the desk. Built to run offline.</strong></p>

I build software for the computer on the desk: local AI runtimes, Windows utilities, developer tools and small games.

It should work offline on hardware people already own, with behavior they can inspect.

## Applications

<sub>Independent projects, grouped by purpose.</sub>

### Local AI

<sub>Inference and agent plumbing that runs on the machine, not in a datacentre.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/kimari.png" width="34" height="34" alt=""> **[Kimari](https://github.com/smouj/kimari-local-ai)**<br><sub>Local inference</sub> | Local LLM runtime for consumer GPUs with CUDA and an OpenAI-compatible API.<br><sub>Python · CUDA · GGUF</sub><br><a href="https://github.com/smouj/kimari-local-ai/stargazers"><img src="https://img.shields.io/github/stars/smouj/kimari-local-ai?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/aicode.png" width="34" height="34" alt=""> **[AICodeStudio](https://github.com/smouj/AICodeStudio)**<br><sub>Developer IDE</sub> | AI-assisted IDE with local model routing and an OpenClaw bridge.<br><sub>Python</sub><br><a href="https://github.com/smouj/AICodeStudio/stargazers"><img src="https://img.shields.io/github/stars/smouj/AICodeStudio?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/agent-browser.png" width="34" height="34" alt=""> **[agent-browser](https://github.com/smouj/agent-browser)**<br><sub>Agent tooling</sub> | Browser runtime and REST API that gives agents navigation, vision and interaction.<br><sub>TypeScript</sub><br><a href="https://github.com/smouj/agent-browser/stargazers"><img src="https://img.shields.io/github/stars/smouj/agent-browser?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/agentdnai.png" width="34" height="34" alt=""> **[AgentDNAI](https://github.com/smouj/agentdnai)**<br><sub>Agent identity</sub> | Identity, authorization and audit control plane for AI agents, shipped as a self-hosted stack.<br><sub>Python · Docker</sub><br><a href="https://github.com/smouj/agentdnai/stargazers"><img src="https://img.shields.io/github/stars/smouj/agentdnai?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Windows desktop

<sub>Native utilities for the Windows machine on the desk: monitoring, cleaning and the OpenClaw control surface.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/holgura.svg" width="34" height="34" alt=""> **[Holgura](https://github.com/smouj/holgura)**<br><sub>Storage hygiene</sub> | Windows and WSL cleaner that shows every file before deleting it. Dry run, safety gate, zero telemetry.<br><sub>C# · WinUI 3</sub><br><a href="https://github.com/smouj/holgura/stargazers"><img src="https://img.shields.io/github/stars/smouj/holgura?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/sysglance.png" width="34" height="34" alt=""> **[SysGlance](https://github.com/smouj/sysglance)**<br><sub>System monitoring</sub> | Semi-transparent desktop overlay for real-time CPU, GPU, disk and network monitoring.<br><sub>JavaScript</sub><br><a href="https://github.com/smouj/sysglance/stargazers"><img src="https://img.shields.io/github/stars/smouj/sysglance?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/openclaw-widget.png" width="34" height="34" alt=""> **[OpenClaw Widget](https://github.com/smouj/openclaw-desktop-widget)**<br><sub>Desktop widget</sub> | Frameless, translucent widget with system health and the OpenClaw control panel.<br><sub>C#</sub><br><a href="https://github.com/smouj/openclaw-desktop-widget/stargazers"><img src="https://img.shields.io/github/stars/smouj/openclaw-desktop-widget?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/lcdglance.svg" width="34" height="34" alt=""> **[LCDGlance](https://github.com/smouj/lcdglance)**<br><sub>Hardware panel</sub> | Monitoring pages and animated mascots for the Logitech G510 LCD, from native code.<br><sub>Python</sub><br><a href="https://github.com/smouj/lcdglance/stargazers"><img src="https://img.shields.io/github/stars/smouj/lcdglance?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### TV and wearables

<sub>Tools for Android TV, live television and smartwatches.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/tervia.png" width="34" height="34" alt=""> **[Tervia](https://github.com/smouj/tervia)**<br><sub>Android TV</sub> | Alpha Windows app for customizing Android TV home screens and discovering TVs on the local network.<br><sub>C#</sub><br><a href="https://github.com/smouj/tervia/stargazers"><img src="https://img.shields.io/github/stars/smouj/tervia?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/mundial-tv.png" width="34" height="34" alt=""> **[Mundial TV](https://github.com/smouj/mundial-tv)**<br><sub>Live TV</sub> | Desktop player for live television channels from around the world.<br><sub>JavaScript</sub><br><a href="https://github.com/smouj/mundial-tv/stargazers"><img src="https://img.shields.io/github/stars/smouj/mundial-tv?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/my-dev-watch.png" width="34" height="34" alt=""> **[My Dev Watch](https://github.com/smouj/my-dev-watch)**<br><sub>Smartwatch companion</sub> | Local-first Android companion, watch-face studio and BLE lab for GloryFit-family smartwatches; early alpha.<br><sub>Kotlin · Android</sub><br><a href="https://github.com/smouj/my-dev-watch/stargazers"><img src="https://img.shields.io/github/stars/smouj/my-dev-watch?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Voryda Suite

<sub>Five focused Windows tools under one visual identity.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/voryda-rec.png" width="34" height="34" alt=""> **[Voryda Rec](https://github.com/smouj/voryda-rec)**<br><sub>Screen recording</sub> | Region screen recorder built on native capture, no subscription.<br><sub>C# · WPF</sub><br><a href="https://github.com/smouj/voryda-rec/stargazers"><img src="https://img.shields.io/github/stars/smouj/voryda-rec?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/voryda-snap.png" width="34" height="34" alt=""> **[Voryda Snap](https://github.com/smouj/voryda-snap)**<br><sub>Screenshots</sub> | Region and full-screen screenshots with instant annotation.<br><sub>C# · WPF</sub><br><a href="https://github.com/smouj/voryda-snap/stargazers"><img src="https://img.shields.io/github/stars/smouj/voryda-snap?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/voryda-down.png" width="34" height="34" alt=""> **[Voryda Down](https://github.com/smouj/voryda-down)**<br><sub>Media download</sub> | Media downloader built around yt-dlp and FFmpeg.<br><sub>C#</sub><br><a href="https://github.com/smouj/voryda-down/stargazers"><img src="https://img.shields.io/github/stars/smouj/voryda-down?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/voryda-cut.png" width="34" height="34" alt=""> **[Voryda Cut](https://github.com/smouj/voryda-cut)**<br><sub>Video editing</sub> | Video editor for social content: cut, pace and export.<br><sub>C#</sub><br><a href="https://github.com/smouj/voryda-cut/stargazers"><img src="https://img.shields.io/github/stars/smouj/voryda-cut?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/voryda-sheet.png" width="34" height="34" alt=""> **[Voryda Sheet](https://github.com/smouj/xlsx-viewer)**<br><sub>Spreadsheet viewer</sub> | Offline viewer for .xlsx, .xlsm, .xls and .csv files; no uploads, accounts or macro execution.<br><sub>HTML · JavaScript</sub><br><a href="https://github.com/smouj/xlsx-viewer/stargazers"><img src="https://img.shields.io/github/stars/smouj/xlsx-viewer?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Adobado Kit

<sub>An open-source creative suite built from focused local editors. Rust core, no subscription, no upload.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/adobado-kit.png" width="34" height="34" alt=""> **[Adobado Kit](https://github.com/smouj/Adobado_Kit)**<br><sub>Creative suite</sub> | Umbrella project: local creative tools derived from open-source editors, sharing one philosophy.<br><sub>Rust</sub><br><a href="https://github.com/smouj/Adobado_Kit/stargazers"><img src="https://img.shields.io/github/stars/smouj/Adobado_Kit?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-design.png" width="34" height="34" alt=""> **[DesignAdobado](https://github.com/smouj/DesignAdobado)**<br><sub>Design</sub> | Local layout and composition, derived from DesignCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/DesignAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/DesignAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-photo.png" width="34" height="34" alt=""> **[PhotoAdobado](https://github.com/smouj/PhotoAdobado)**<br><sub>Photo</sub> | Local image editor, derived from PhotoCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/PhotoAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/PhotoAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-art.png" width="34" height="34" alt=""> **[ArtAdobado](https://github.com/smouj/ArtAdobado)**<br><sub>Vector</sub> | Local vector art, derived from VectorCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/ArtAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/ArtAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-light.png" width="34" height="34" alt=""> **[LightAdobado](https://github.com/smouj/LightAdobado)**<br><sub>Photo workflow</sub> | Local developing and colour work, derived from LightCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/LightAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/LightAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-effect.png" width="34" height="34" alt=""> **[EffectAdobado](https://github.com/smouj/EffectAdobado)**<br><sub>Motion</sub> | Local visual effects, derived from EffectCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/EffectAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/EffectAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-film.png" width="34" height="34" alt=""> **[FilmAdobado](https://github.com/smouj/FilmAdobado)**<br><sub>Video</sub> | Local video editing, derived from FilmCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/FilmAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/FilmAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-sound.png" width="34" height="34" alt=""> **[SoundAdobado](https://github.com/smouj/SoundAdobado)**<br><sub>Audio</sub> | Local audio editing, derived from SoundCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/SoundAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/SoundAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/adobado-pdf.png" width="34" height="34" alt=""> **[PdfAdobado](https://github.com/smouj/PdfAdobado)**<br><sub>Documents</sub> | Local PDF work, derived from PdfCraft.<br><sub>Rust</sub><br><a href="https://github.com/smouj/PdfAdobado/stargazers"><img src="https://img.shields.io/github/stars/smouj/PdfAdobado?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Music and audio

<sub>Local sound tools: a studio for building music, and a speech engine that never uploads a sentence.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/cocoloop.png" width="34" height="34" alt=""> **[CocoLoop](https://github.com/smouj/cocoloop)**<br><sub>Music studio</sub> | Local-first DAW with Web Audio, WAV and MIDI export, and an editing API agents can validate.<br><sub>Electron · Python</sub><br><a href="https://github.com/smouj/cocoloop/stargazers"><img src="https://img.shields.io/github/stars/smouj/cocoloop?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/classicvoice.png" width="34" height="34" alt=""> **[ClassicVoice](https://github.com/smouj/classicvoice)**<br><sub>Speech</sub> | Offline multilingual text-to-speech for Windows built on eSpeak NG voices.<br><sub>Python</sub><br><a href="https://github.com/smouj/classicvoice/stargazers"><img src="https://img.shields.io/github/stars/smouj/classicvoice?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Reading and data

<sub>Tools that read the world without shipping it to someone else.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/avizor.png" width="34" height="34" alt=""> **[Avizor](https://github.com/smouj/avizor)**<br><sub>Information</sub> | Local-first pulse of the open web: groups what Bluesky, HN, Reddit, Mastodon, RSS and GitHub are saying, and alerts only when something grows.<br><sub>TypeScript · React · Tauri</sub><br><a href="https://github.com/smouj/avizor/stargazers"><img src="https://img.shields.io/github/stars/smouj/avizor?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/presence.png" width="34" height="34" alt=""> **[Presence](https://github.com/smouj/presence)**<br><sub>Social ops</sub> | Local-first control panel for social accounts: one registry, setup checklists and metrics. No account, no telemetry, no publishing.<br><sub>Python</sub><br><a href="https://github.com/smouj/presence/stargazers"><img src="https://img.shields.io/github/stars/smouj/presence?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Developer tools

<sub>Everything here assumes an agent will read the source as often as a human does.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/nudo.png" width="34" height="34" alt=""> **[NUDO](https://github.com/smouj/nudo)**<br><sub>Languages</sub> | A language for humans and agents to read, write and verify the same source.<br><sub>Rust</sub><br><a href="https://github.com/smouj/nudo/stargazers"><img src="https://img.shields.io/github/stars/smouj/nudo?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/skill-genesis.svg" width="34" height="34" alt=""> **[Skill Genesis](https://github.com/smouj/skill-genesis)**<br><sub>Agent tooling</sub> | Autonomous generator of OpenClaw skills from a described capability.<br><sub>Python</sub><br><a href="https://github.com/smouj/skill-genesis/stargazers"><img src="https://img.shields.io/github/stars/smouj/skill-genesis?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/prompt-organizer.png" width="34" height="34" alt=""> **[Prompt Organizer](https://github.com/smouj/prompt-organizer)**<br><sub>Workflow</sub> | Visual tool to organise prompts, audits, bugs and backlog in one place.<br><sub>Python</sub><br><a href="https://github.com/smouj/prompt-organizer/stargazers"><img src="https://img.shields.io/github/stars/smouj/prompt-organizer?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/openclaw-desk.svg" width="34" height="34" alt=""> **[ClawDesk](https://github.com/smouj/openclaw-desk)**<br><sub>Operations</sub> | Local web panel to manage agents, sessions and gateway state.<br><sub>JavaScript</sub><br><a href="https://github.com/smouj/openclaw-desk/stargazers"><img src="https://img.shields.io/github/stars/smouj/openclaw-desk?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

### Games and research

<sub>Small games, ROM tooling, addons and fan work built to be taken apart.</sub>

| Project | Overview |
|:--|:--|
| <img src="assets/icons/romulous.png" width="34" height="34" alt=""> **[Romulous](https://github.com/smouj/romulous)**<br><sub>ROM research</sub> | Game Boy Color ROM unraveler: extract every byte and understand it.<br><sub>Python</sub><br><a href="https://github.com/smouj/romulous/stargazers"><img src="https://img.shields.io/github/stars/smouj/romulous?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/ferronest.svg" width="34" height="34" alt=""> **[FerroNest](https://github.com/smouj/FerroNest)**<br><sub>Simulation</sub> | Strategic ant colony management where you design the rules, not the orders.<br><sub>Python</sub><br><a href="https://github.com/smouj/FerroNest/stargazers"><img src="https://img.shields.io/github/stars/smouj/FerroNest?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/dbzlsw.svg" width="34" height="34" alt=""> **[DBZ LSW Fangame](https://github.com/smouj/dbz-lsw-fangame)**<br><sub>Fan game</sub> | Desktop fan game inspired by Dragon Ball Z: Legendary Super Warriors, with card combat, four tactical positions and stage QTEs.<br><sub>TypeScript · React · Tauri</sub><br><a href="https://github.com/smouj/dbz-lsw-fangame/stargazers"><img src="https://img.shields.io/github/stars/smouj/dbz-lsw-fangame?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/forever-hud.png" width="34" height="34" alt=""> **[Forever HUD](https://github.com/smouj/forever-hud)**<br><sub>Game UI</sub> | Dark-fantasy combat HUD for World of Warcraft: Forever, with three layouts and five accent colours.<br><sub>Lua</sub><br><a href="https://github.com/smouj/forever-hud/stargazers"><img src="https://img.shields.io/github/stars/smouj/forever-hud?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |
| <img src="assets/icons/buzzy.png" width="34" height="34" alt=""> **[Buzzy Pet](https://github.com/smouj/buzzy-pet-codex)**<br><sub>Desktop pet</sub> | Buzzy from Theme Park World as a transparent desktop companion: nine states, 57 frames.<br><sub>Python</sub><br><a href="https://github.com/smouj/buzzy-pet-codex/stargazers"><img src="https://img.shields.io/github/stars/smouj/buzzy-pet-codex?style=flat-square&label=%E2%98%85&color=B5762E" alt="GitHub stars"></a> |

## Practice

- **Measure before rewriting.** Profile the real thing first. Then change the smallest piece that explains the problem.
- **Offline is a feature.** If a tool needs a server to be useful, it is a different product.
- **Demos are demos.** Experimental work is labeled. Releases are tested, versioned and reversible.

## Toolchain

- **Languages** · Python · TypeScript · C# · Rust · GDScript · Kotlin · Lua
- **Runtime** · llama.cpp · CUDA · GGUF · Ollama
- **Interface** · React · Tauri · WinUI 3 · Godot · Android
- **Infrastructure** · Linux · Docker · SQLite · PostgreSQL

## Elsewhere

| Channel | Where |
|:--|:--|
| **Code** | [github.com/smouj](https://github.com/smouj) |
| **Models** | [huggingface.co/Smouj013](https://huggingface.co/Smouj013) |
| **Notes** | [@smouj013](https://bsky.app/profile/smouj013.bsky.social) |
| **Community** | [Discord](https://discord.gg/BVWXWY5eUT) |
| **Links** | [smouj.github.io](https://smouj.github.io) |

<sub>Also on <a href="https://www.threads.com/@smouj.013">Threads</a>, <a href="https://www.instagram.com/smouj.013/">Instagram</a> and <a href="https://www.reddit.com/user/SnooMarzipans9093">Reddit</a>. [Support the work](https://www.paypal.com/ncp/payment/XUY7RB9X2JE2G)</sub>

---

<p align="center"><sub>SMOUJ / 013 — independent software</sub></p>
