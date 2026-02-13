import Head from "next/head";
import Script from "next/script";

const NAV = [
  { href: "/panel", key: "dashboard", label: "📊 Gösterge Paneli" },
  { href: "/loglar", key: "logs", label: "📜 Loglar" },
  { href: "/analiz", key: "analiz", label: "📈 Analiz" },
  { href: "/guard", key: "guard", label: "🛡️ Guard Ayarları" },
  { href: "/guvenli", key: "safe", label: "🔐 Güvenli Listesi" },
  { href: "/yedekler", key: "backups", label: "💾 Yedekler" },
  { href: "/ticketler", key: "tickets", label: "🎫 Ticketler" },
  { href: "/panel-kullanicilar", key: "users", label: "👤 Panel Kullanıcıları" },
  { href: "/ayarlar", key: "settings", label: "⚙️ Ayarlar" },
];

export default function Shell({
  title = "STEFF SECURITY",
  page = "",
  guildId = "—",
  user = { username: "Misafir", role: "USER" },
  lockdown = false,
  children,
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="panel">
        <canvas id="particles"></canvas>
        <div className="watermark panelmark">STEFF<br/>SECURITY</div>
        <div id="toasts" className="toasts"></div>

        <Script id="guild-id" strategy="beforeInteractive">{`
          window.__GUILD_ID__ = ${JSON.stringify(guildId)};
        `}</Script>

        <div className="layout">
          <aside className="sidebar">
            <div className="brandbox">
              <div className="brand-title">🔥 <span className="mark">STEFF</span> SECURITY</div>
              <div className="brand-sub">SECURITY CONTROL PANEL</div>
              <div className="brand-pill">
                <span className="dot" style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,0,0,0.45)" }}></span>
                {" "}
                <b>{lockdown ? "LOCKDOWN" : "AKTİF"}</b>
              </div>
            </div>

            <nav className="nav">
              {NAV.map((item) => (
                <a key={item.key} className={`nav-item ${page===item.key ? "active" : ""}`} href={item.href}>
                  <span className="left"><span className="dot"></span> {item.label}</span>
                  <span className="muted">→</span>
                </a>
              ))}
              <a className="nav-item" href="/cikis">
                <span className="left"><span className="dot"></span> 🚪 Çıkış Yap</span>
                <span className="muted">→</span>
              </a>
            </nav>

            <div className="sidebar-footer">STEFF SECURITY © 2026 • Developed by StefBoss</div>
          </aside>

          <main className="main">
            <header className="topbar">
              <div className="topbar-left">
                <span className={`pill ${lockdown ? "lock" : "ok"}`}>{lockdown ? "🚨 KİLİT MODU AKTİF" : "🛡️ GUARD AKTİF"}</span>
                <span className="muted">Sunucu: <b className="mono">{guildId}</b></span>
              </div>
              <div className="topbar-right">
                <span className="muted">Kullanıcı: <b>{user.username}</b> ({user.role})</span>
              </div>
            </header>

            <section className="content">
              {children}
            </section>
          </main>
        </div>

        <Script src="/js/stars.js" strategy="afterInteractive" />
        <Script src="/js/live.js" strategy="afterInteractive" />
      </div>
    </>
  );
}
