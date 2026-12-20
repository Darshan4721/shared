<div align="center">
  <img src="public/share-mark.svg" alt="SHARE logo" width="68" height="68" />
  <h1>SHARE</h1>
  <p><strong>Direct device-to-device file transfer over local Wi-Fi.</strong></p>
  <p>No cloud. No account. No internet required. TLS 1.3 pinned with SHA-256 verification and durable resume.</p>

  <p>
    <img src="https://img.shields.io/badge/Android-1.2.1_(API_29--37%2B)-0965E9?style=flat-square" alt="Android 1.2.1" />
    <img src="https://img.shields.io/badge/Windows-1.2.1_(x64)-0965E9?style=flat-square" alt="Windows 1.2.1" />
    <img src="https://img.shields.io/badge/Transport-TLS_1.3_Pinned-16A34A?style=flat-square" alt="TLS 1.3 Pinned" />
    <img src="https://img.shields.io/badge/Integrity-SHA--256-16A34A?style=flat-square" alt="SHA-256" />
  </p>

  <p>
    <a href="public/releases/SHARE-Android-1.2.1.apk"><strong>Download Android APK (230 KB)</strong></a>
    &nbsp;·&nbsp;
    <a href="public/releases/SHARE-Windows-1.2.1.exe"><strong>Download Windows EXE (3.43 MB)</strong></a>
    &nbsp;·&nbsp;
    <a href="ROADMAP.md"><strong>Roadmap (v1 → v3)</strong></a>
  </p>
</div>

---

## Latest Releases

Direct downloads work directly from this repository even when web hosting is paused.

| Platform | Version | Requirement | Size | Download | SHA-256 |
| --- | --- | --- | ---: | --- | --- |
| **Android** | `1.2.1` (code `21`) | Android 10+ (API 29+) | `230,083 bytes` (230 KB) | [`SHARE-Android-1.2.1.apk`](public/releases/SHARE-Android-1.2.1.apk) | `9b0998c2a570a2197911baffc0a1dadfc9399132de602a69812fe0d0a4e31306` |
| **Windows** | `1.2.1` (x64) | Windows 10 / 11 x64 | `3,432,960 bytes` (3.43 MB) | [`SHARE-Windows-1.2.1.exe`](public/releases/SHARE-Windows-1.2.1.exe) | `8b7cb9144d30fc3689c131c7a821c71d2a81218b2cb5f393a4d56c37994c6d28` |

> Only the latest release is kept in `public/releases/` and local `releases/`. Previous builds remain accessible via Git commit history.

Verify downloads locally:

```powershell
# Windows PowerShell
Get-FileHash -Algorithm SHA256 .\SHARE-Windows-1.2.1.exe
Get-FileHash -Algorithm SHA256 .\SHARE-Android-1.2.1.apk
```

```bash
# Linux / macOS / Git Bash
sha256sum SHARE-Android-1.2.1.apk SHARE-Windows-1.2.1.exe
```

---

## How It Works

Open **SHARE** on both devices, tap **Send** or **Receive**, pick the target on the live Radar, and confirm the 6-digit pairing code. If a shared router is unreachable, isolated, or stuck on slow 2.4 GHz, Windows and Android negotiate a direct 5 GHz phone hotspot automatically over Bluetooth LE.

```mermaid
flowchart LR
    A["Open SHARE<br/>Send / Receive"] --> B["Dual Radar Discovery<br/>BLE GATT (AD 0x21)<br/>+ LAN UDP 239.255.83.49:45317"]
    B --> C{"Smart Route<br/>Selector"}
    C -->|"Small (&le; 32 MiB) &amp;<br/>Fast 5/6 GHz LAN"| D["Shared Wi-Fi LAN<br/>(Zero Setup Delay)"]
    C -->|"Offline / AP Isolation /<br/>2.4 GHz / &gt; 32 MiB"| E["BLE DirectRequest<br/>Phone 5 GHz Hotspot<br/>+ Windows WLAN_PROFILE_USER"]
    D --> F["TLS 1.3 Pinned<br/>+ 6-Digit SAS Gate"]
    E --> F
    F --> G["PAIRED_PIPELINE /<br/>PAIRED_SMALL_BATCH<br/>+ SHA-256 Verified"]
    G --> H["TempWifiGuard<br/>Restores Original Wi-Fi"]
```

---

## Core Capabilities

| Area | Implementation |
| --- | --- |
| **Dual Discovery** | Simultaneous BLE GATT (`70b9bcab-c947-4878-8a38-abe3e592413c`, active scan, AD type `0x21`) and LAN UDP multicast (`239.255.83.49:45317`, `SHR2D`/`SHR2Q`/`SHR2R`). Peers are merged and deduplicated in one Radar list. |
| **Zero-Touch Auto-Recovery** | Unreachable LAN routes (subnet mismatch or AP client isolation) silently fall back to BLE `DirectRequest` (`compatible=0` for 5 GHz first, retrying `compatible=1` if needed). |
| **No Admin / UAC Required** | Windows joins temporary phone hotspots via Win32 `WlanSetProfile(WLAN_PROFILE_USER)` with `connectionMode=manual`, WPA3-to-WPA2 driver fallback, and crash-safe `TempWifiGuard` rollback via `temp-wifi.txt`. |
| **Universal Android Hosting** | Public APIs only across Android 10 through 17+ (API 29-37+): prefers 5 GHz Wi-Fi Direct first, then 5 GHz `LocalOnlyHotspot` (API 36+ public `setChannels()`), verifies negotiated bands via `SoftApConfiguration.getChannels()` on API 31-35, and keeps offline Windows Receive working via WinRT `GattServiceProvider` + `ReverseLink`. |
| **Security by Default** | TLS 1.3 with out-of-band certificate pinning, 6-digit SAS confirmation on first contact, DPAPI / Android Keystore protected trust state, and streaming SHA-256 verification. |
| **Resilient Transfer Engine** | Java (Android) and Rust (Windows) interoperable wire protocol (`SHR1`), `1 MiB` frames, `32 MiB` window, `4 MiB` TCP buffers, `256 MiB / 4 s` checkpoints, `PAIRED_SMALL_BATCH` for small-file bursts, and fast `32 MiB` link qualification probes. |
| **Small Footprint** | Android APK is `230 KB` (under the `30 MB` budget). Windows x64 executable is `3.43 MB` (fat LTO, stripped, under the `15 MB` budget). |

---

## Verified Host-Loopback Benchmarks

Measured on Windows host loopback with `tests/interop/run.py --full` (`1.2.1`: 256 MiB / 4 s checkpoint, 32 MiB window, 4 MiB TCP buffers):

| Direction | 1 GiB Incompressible Verified | 1,000-File Small Batch | Status |
| --- | ---: | ---: | --- |
| Rust to Java | `436.89 MB/s` | `45.84 MB/s` | Pass (SHA-256 + resume + wrong-pin rejected) |
| Java to Rust | `411.74 MB/s` | `57.86 MB/s` | Pass (SHA-256 + resume) |
| Rust to Rust (IPv4) | `456.53 MB/s` | `71.70 MB/s` | Pass (SHA-256 + resume + wrong-pin rejected) |
| Rust to Rust (IPv6) | `491.97 MB/s` | - | Pass (SHA-256 + resume + wrong-pin rejected) |

> **Note:** The table above records **host loopback diagnostics** (not over-the-air Wi-Fi speeds). Physical phone-to-phone and phone-to-PC throughput depends on Wi-Fi band, channel width (80 MHz vs 160 MHz), signal strength, and flash storage speed.

Automated verification executed for this release:
- `cargo test --release --locked`: **27/27 passed** (0 warnings; includes `he_phy_type_alone_does_not_claim_6ghz`, `hides_ceiling_row_before_connection_and_on_error`, `LinkCeiling` estimates & bottleneck labels, dual Send/Receive progress parsing, `0x80070016`/`ERROR_BAD_COMMAND` recovery matcher, duplicate `Wi-Fi · Wi-Fi` label dedup, golden 12-byte `LinkTelemetry` + `subnet_hash`, all 7 Route Scoreboard scenarios, `ReverseLink` HMAC, offline Windows `share4:` placeholder, and crash-recovery marker tests).
- `./tools/test-engine.sh`: **Passed** (`RoutePlannerTest` golden 12-byte `LinkTelemetry` + all 7 scenarios + `DirectRequestTest` + full `Loopback` regression suite).
- `python tests/interop/run.py --full`: **All passed** (IPv4/IPv6 1 GiB, 24-file batch, LZ4, durable resume, pin rejection, and 6 x 1,000-file stress tests).

---

## Roadmap

Full details in [`ROADMAP.md`](ROADMAP.md).

| Version | Focus | Status |
| --- | --- | --- |
| **v1.0.0** | **Core Transfer Engine Milestone** (TLS 1.3 pinned, SHA-256, offline BLE GATT + `ReverseLink`, `TempWifiGuard`) | Current |
| **v1.1** | **UI/UX Redesign** (light `#0965E9` desktop & Android layouts, sidebar nav, unified Nearby Devices & Active Transfers) | Next |
| **v1.2** | **Faster & Smarter Automation** (lower BLE + Wi-Fi Direct / `WlanConnect` latency, cleaner fallbacks) | Planned |
| **v1.3** | **Usability & Trust Management** (transfer history view, trusted device pin manager, physical OEM testing) | Planned |
| **v2.x** | **Signed Installers & Workflow Expansion** (Windows installer, Android release key, folder sync / OS shell share) | Planned |
| **v3.0** | **Direct Local Streaming** (media streaming, live preview, local screen mirroring over the TLS 1.3 lane foundation) | Planned |

---

## Current Status & Honest Limitations

- **Windows executable is portable and unsigned:** It does not yet ship with an MSI/EXE installer or uninstaller, so Windows SmartScreen may display a prompt on first launch (**More info -> Run anyway**).
- **Android APK uses a test signing key:** Install via sideloading (`Install unknown apps`). Upgrading from a build signed with a different key requires uninstalling first.
- **Physical radio validation:** Automated host and loopback suites pass. End-to-end physical hardware tests (BLE GATT hotspot handoff, `WlanConnect` auto-join/rollback, and real Wi-Fi sustained throughput) should be recorded per device pair.
- **Bluetooth-off fallback:** If a PC has no Bluetooth adapter or Bluetooth is turned off, Radar continues operating over LAN UDP, with manual code / QR image pairing available as a secondary fallback.

---

## Download Website & Local Preview

This repository is also a standalone Next.js App Router download page configured for Vercel (`vercel.json`).

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # static production build check
```

To publish a new release:
1. Replace the binaries inside `public/releases/`.
2. Update versions, sizes, file names, and links in `app/page.tsx` and this `README.md` (including SHA-256 hashes).
3. Run `npm run build` and push to `main`.
