# SHARE Product Roadmap

Version **1.0.0** marks the baseline milestone where the cross-platform transfer engine is stable, interoperable, and verified across Android and Windows.

| Version | Focus | Status |
| --- | --- | --- |
| **v1.0.0** | **Core Transfer Engine Milestone** | Current |
| **v1.x** | **UI/UX Redesign & Faster Zero-Touch Automation** | Next |
| **v2.x** | **Distribution, Installers & Workflow Expansion** | Planned |
| **v3.0** | **Direct Local Streaming Milestone** | Planned |

---

## v1.0.0 — Core Transfer Engine (Current)

Baseline versioning resets to `1.0.0` (Android `versionCode 17`, Windows `1.0.0`). Future updates on the engine and UX track as `1.1`, `1.2`, `1.3`, and so on.

- Interoperable Java (Android) + Rust (Windows) wire protocol (`SHR1`) over TLS 1.3 with certificate pinning, 6-digit SAS confirmation, and streaming SHA-256 verification.
- `PAIRED_PIPELINE` for large transfers and `PAIRED_SMALL_BATCH` for high-count small-file bursts, with durable checkpoint resume and LZ4 compression for compressible files.
- Offline-capable dual discovery: BLE GATT (`70b9bcab-c947-4878-8a38-abe3e592413c`) + LAN UDP multicast (`239.255.83.49:45317`).
- Zero-touch phone-hosted 5 GHz Wi-Fi Direct / hotspot handoff (`DirectRequest` and `ReverseLink`) with `WLAN_PROFILE_USER` (no Admin/UAC) and crash-safe `TempWifiGuard` rollback on Windows.
- Offline Windows Receive via WinRT `GattServiceProvider` (with graceful non-blocking fallback if Bluetooth peripheral mode is unavailable).

---

## v1.x — UI/UX Polish & Faster Automation (Next)

Focus: make the app feel effortless, fast, and visually refined without rewriting the verified `v1.0.0` data plane.

### v1.1 — UI/UX Redesign (Windows & Android)
- Redesign the Windows desktop shell around the light `#0965E9` reference layout (left sidebar navigation, Send/Receive hero cards, unified Nearby Devices list, QR pairing card, clean Active Transfers progress card, Connection inspector panel).
- Apply matching visual polish, typography hierarchy, spacing, and clear status states on Android.
- Move raw diagnostics and speed tests cleanly into a dedicated Diagnostics view.

### v1.2 — Faster & More Efficient Automation
- Cut BLE GATT discovery, `ReverseLink`, and `WlanConnect` handoff latency further.
- Tighten route selection heuristics so fast 5/6 GHz LAN stays fast and offline / 2.4 GHz links upgrade smoothly without wasted retries.
- Improve automatic reconnection, error wording, and non-blocking fallbacks (no Bluetooth peripheral role, firewall blocks, driver quirks).

### v1.3 — Everyday Usability & Trust Management
- Dedicated Transfers / History view with one-click Open File / Open Folder.
- Trusted Devices management UI (view, verify, revoke saved certificate pins).
- Record physical over-the-air benchmark logs across multiple Android OEM skins (API 29-37+) and Windows Wi-Fi adapters.

---

## v2.x — Production Packaging & Workflow Expansion (Planned)

- Replace the portable unsigned Windows `.exe` with a proper signed installer/uninstaller (eliminating SmartScreen warnings).
- Switch Android APK from test signing key to a dedicated release signing key.
- Optional folder sync / queued multi-device transfer workflows and deeper OS shell integration ("Send with SHARE").

---

## v3.0 — Direct Local Streaming (Planned)

- Build real-time local streaming directly on top of the verified low-latency TLS 1.3 transport foundation.
- Support direct device-to-device media streaming, live file preview/streaming while transferring, and local screen mirroring with zero cloud relay.
