import Image from "next/image";

const releases = [
  {
    platform: "ANDROID",
    name: "SHARE for Android",
    detail: "Android 10 or newer",
    version: "0.11.0",
    size: "218 KB",
    href: "/releases/SHARE-Android-0.11.0.apk",
    filename: "SHARE-Android-0.11.0.apk",
    icon: "/android.svg",
  },
  {
    platform: "WINDOWS",
    name: "SHARE for Windows",
    detail: "Windows 10 or newer · x64",
    version: "0.4.0",
    size: "3.18 MB",
    href: "/releases/SHARE-Windows-0.4.0.exe",
    filename: "SHARE-Windows-0.4.0.exe",
    icon: "/windows.svg",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar" aria-label="SHARE home">
        <a className="wordmark" href="#home" aria-label="SHARE home">
          <span className="brand-symbol" aria-hidden="true">
            <Image src="/share-mark.svg" alt="" width={21} height={21} priority />
          </span>
          <span>share<span className="wordmark-dot">.</span></span>
        </a>
        <a className="top-link" href="#downloads">Downloads <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow"><span className="live-dot" /> PRIVATE FILE TRANSFER</span>
          <h1 id="hero-title">Your files.<br /><span>Your devices.</span></h1>
          <p className="hero-description">
            Send files directly between your devices. No account, cloud, or internet needed.
          </p>
          <a className="hero-cta" href="#downloads">
            Get SHARE <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-footnote"><span aria-hidden="true">◈</span> Your files stay on your local network</div>
        </div>

        <div className="transfer-art" aria-label="A file moving directly between a phone and a computer">
          <div className="art-orbit orbit-outer" />
          <div className="art-orbit orbit-inner" />
          <div className="art-device phone-device" aria-hidden="true">
            <div className="phone-island" />
            <div className="phone-screen">
              <div className="screen-heading"><span>Send to</span><span>•••</span></div>
              <div className="receiver-row"><span className="receiver-avatar">P</span><span>Pixel 8</span><span className="receiver-check">✓</span></div>
              <div className="phone-file"><span className="file-thumbnail">▧</span><span className="file-label">weekend-trip.zip<small>1.8 GB</small></span><span className="file-menu">···</span></div>
              <div className="phone-progress"><span /></div>
              <div className="progress-caption"><span>Sending</span><span>72%</span></div>
            </div>
          </div>
          <div className="route-signal" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
          <span className="route-label route-label-left">DIRECT CONNECTION</span>
          <span className="route-label route-label-right">NO CLOUD</span>
          <div className="art-device computer-device" aria-hidden="true">
            <div className="computer-camera" />
            <div className="computer-window">
              <div className="computer-bar"><span /><span /><span /><i>SHARE</i></div>
              <div className="computer-drop"><span className="download-check">✓</span><strong>All yours.</strong><small>Received on this device</small><span className="download-file">weekend-trip.zip <small>1.8 GB</small></span></div>
            </div>
            <div className="computer-chin" />
            <div className="computer-stand" />
          </div>
          <span className="art-note"><span className="note-pulse" /> JUST BETWEEN YOU</span>
        </div>
      </section>

      <section className="downloads" id="downloads" aria-labelledby="downloads-title">
        <div className="download-heading">
          <div><span className="eyebrow">CHOOSE YOUR DEVICE</span><h2 id="downloads-title">Get SHARE</h2></div>
          <p>Pick your platform. Install it on both devices.<br />Connect over Wi-Fi and send.</p>
        </div>
        <div className="download-grid">
          {releases.map((release) => (
            <article className="download-card" key={release.platform}>
              <div className="card-topline"><span>{release.platform}</span><span className="current-release"><span /> LATEST RELEASE</span></div>
              <div className="release-main"><span className="platform-icon"><Image src={release.icon} alt="" width={27} height={27} /></span><div><h3>{release.name}</h3><p>{release.detail}</p></div></div>
              <div className="release-meta"><span>Version <strong>{release.version}</strong></span><span>Download <strong>{release.size}</strong></span></div>
              <a className="download-button" href={release.href} download={release.filename} aria-label={`Download ${release.name} version ${release.version}`}>
                Download for {release.platform === "ANDROID" ? "Android" : "Windows"}<span aria-hidden="true">↓</span>
              </a>
            </article>
          ))}
        </div>
        <p className="install-note"><span aria-hidden="true">↳</span> Installing on Android? Open the downloaded APK and allow your browser to install apps when prompted.</p>
      </section>

      <footer className="footer"><a className="footer-brand" href="#home">share<span>.</span></a><p>Made for the devices you own.</p><a className="footer-top" href="#home">Back to top ↑</a></footer>
    </main>
  );
}
