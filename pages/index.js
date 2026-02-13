import Head from "next/head";
import Script from "next/script";

export default function Home() {
  return (
    <>
      <Head>
        <title>STEFF SECURITY</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="bg landing">
        <canvas id="particles"></canvas>

        <header className="site-top">
          <div className="site-top-inner">
            <a className="brand" href="/">
              <span className="brand-badge">🛡</span>
              <span className="brand-text">STEFF <b>SECURITY</b></span>
            </a>

            <nav className="marketing-nav">
              <a href="#anasayfa" className="nav-link active">Ana Sayfa</a>
              <a href="#ozellikler" className="nav-link">Özellikler</a>
              <a href="#paketler" className="nav-link">Paketler</a>
              <a href="#referanslar" className="nav-link">Referanslar</a>
              <a href="/terms" className="nav-link">Terms</a>
            </nav>

            <div className="top-actions">
              <div className="lang-pill">🇹🇷 TR</div>
              <a className="btn primary pill" href="/giris">Giriş Yap ➜</a>
            </div>
          </div>
        </header>

        <main className="site" id="anasayfa">
          <section className="hero">
            <div className="watermark">STEFF<br/>SECURITY</div>

            <div className="hero-center">
              <div className="pill-note">● v1.0.x Şimdi Yayında</div>
              <h1 className="hero-title">STEFF<br/><span className="accent">SECURITY</span></h1>
              <p className="hero-sub">
                Profesyonel Discord güvenlik altyapısı: Guard, Ticket, Moderasyon ve Canlı Web Panel.
                Sunucunuzu saldırılara karşı koruyun, her şeyi anlık izleyin.
              </p>

              <div className="hero-cta">
                <a className="btn primary big" href="/giris">Hemen Başla ➜</a>
                <a className="btn ghost big" href="#ozellikler">Özellikleri Gör</a>
              </div>

              <div className="hero-badges">
                <div className="badge">Detaylı Log Sistemi</div>
                <div className="badge">7/24 Koruma</div>
                <div className="badge">%100 Revert</div>
                <div className="badge">Gelişmiş Ceza Sistemi</div>
              </div>
            </div>
          </section>

          <section className="section" id="ozellikler">
            <div className="section-head">
              <div className="section-kicker">FARKIMIZ</div>
              <h2>Neden <span className="accent">STEFF</span>?</h2>
              <p>Guard + Ticket + Moderasyon + Panel tek pakette. Türkçe içerik, premium görünüm, anında müdahale.</p>
            </div>

            <div className="grid cards">
              <div className="feat-card">
                <div className="feat-ico">🛡</div>
                <div className="feat-title">Full Guard Engine</div>
                <div className="feat-desc">Anti-nuke, anti-raid threshold, lockdown, anında revert ve safe sistemleri.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">🎫</div>
                <div className="feat-title">Gelişmiş Ticket</div>
                <div className="feat-desc">Tek seçenek: Ticket Aç. Cooldown + açık ticket limiti.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">🧰</div>
                <div className="feat-title">Moderasyon</div>
                <div className="feat-desc">Ban/kick/timeout/uyarı, oto-rol, rol ver/al ve komut kullanım logları.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">📡</div>
                <div className="feat-title">Canlı Web Panel</div>
                <div className="feat-desc">Anlık log akışı, filtreleme, sayaçlar, analiz grafikleri ve panel rol yetkileri.</div>
              </div>
            </div>
          </section>

          <section className="section" id="paketler">
            <div className="section-head">
              <div className="section-kicker">PAKETLER</div>
              <h2>Premium <span className="accent">Seviye</span></h2>
              <p>Local test + canlı kullanım için optimize. İstersen daha sonra multi-guild / lisans sistemi eklenebilir.</p>
            </div>

            <div className="grid cards prices">
              <div className="price-card">
                <div className="price-top">
                  <div className="price-name">Starter</div>
                  <div className="price-tag">Guard + Canlı Log</div>
                </div>
                <ul className="price-list">
                  <li>Anti-raid threshold</li>
                  <li>Lockdown</li>
                  <li>Canlı panel log akışı</li>
                </ul>
                <a className="btn ghost" href="/giris">Giriş Yap</a>
              </div>

              <div className="price-card featured">
                <div className="price-top">
                  <div className="price-name">Premium</div>
                  <div className="price-tag">Hepsi Dahil</div>
                </div>
                <ul className="price-list">
                  <li>Full Guard + Anında Revert</li>
                  <li>Ticket + Transcript (HTML)</li>
                  <li>Moderasyon + Otorol</li>
                  <li>Analiz + Dashboard sayaçları</li>
                </ul>
                <a className="btn primary" href="/giris">Hemen Başla</a>
              </div>

              <div className="price-card">
                <div className="price-top">
                  <div className="price-name">Enterprise</div>
                  <div className="price-tag">Kurumsal</div>
                </div>
                <ul className="price-list">
                  <li>Multi sunucu panel (opsiyon)</li>
                  <li>Güvenlik skoru + açık taraması (opsiyon)</li>
                  <li>Özel whitelist politikaları</li>
                </ul>
                <a className="btn ghost" href="#referanslar">Detaylar</a>
              </div>
            </div>
          </section>

          <section className="section" id="referanslar">
            <div className="section-head">
              <div className="section-kicker">REFERANSLAR</div>
              <h2>Kurulum & <span className="accent">Destek</span></h2>
              <p>Panel hesabı sadece bot komutuyla açılır. Giriş yaptıktan sonra tüm ayarlar panelden yönetilir.</p>
            </div>

            <div className="grid cards">
              <div className="feat-card">
                <div className="feat-ico">⚡</div>
                <div className="feat-title">Hızlı Kurulum</div>
                <div className="feat-desc">/kurulum ile log kanalları, ticket kategorisi ve temel ayarlar otomatik hazırlanır.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">🔒</div>
                <div className="feat-title">Güvenli Panel</div>
                <div className="feat-desc">Session + fingerprint header ile korunur. Panel yetkileri: Owner/Admin/Viewer.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">🧾</div>
                <div className="feat-title">Şeffaf Log</div>
                <div className="feat-desc">Komut/Guard/Ticket/Mod logları ayrı kanala gider. Panelde canlı akış + filtre var.</div>
              </div>
              <div className="feat-card">
                <div className="feat-ico">📈</div>
                <div className="feat-title">Analiz</div>
                <div className="feat-desc">Son 24 saat grafikler, tür kırılımı, ceza istatistikleri ve trendler.</div>
              </div>
            </div>
          </section>

          <section className="section" id="sss">
            <div className="section-head">
              <div className="section-kicker">SSS</div>
              <h2>Sıkça Sorulan <span className="accent">Sorular</span></h2>
              <p>Panel ve bot kullanımı hakkında kısa cevaplar.</p>
            </div>
            <div className="faq">
              <details className="faq-item"><summary>Panel hesabı nasıl oluşturulur?</summary><div>Discord'da <b>/panel-kullanici</b> komutu ile kullanıcı adı/şifre oluşturursun.</div></details>
              <details className="faq-item"><summary>Loglar nasıl canlı düşüyor?</summary><div>Panel Socket.IO ile anlık log akışı alır. Discord log kanalları da ayrı ayrı yönetilir.</div></details>
              <details className="faq-item"><summary>Lockdown ne yapar?</summary><div>Kanal izinlerini geçici kilitler, snapshot alır ve kaldırınca eski haline döner.</div></details>
              <details className="faq-item"><summary>Ticket transcript nasıl alınır?</summary><div>Ticket kapanınca panelden HTML transcript indirilebilir.</div></details>
            </div>
          </section>

          <footer className="site-foot">
            <div className="foot-left">
              <div className="brand small">
                <span className="brand-badge">🛡</span>
                <span className="brand-text">STEFF <b>SECURITY</b></span>
              </div>
              <div className="muted">Yeni nesil Discord güvenlik paneli. Guard, moderasyon ve ticket bir arada.</div>
            </div>
            <div className="foot-right">
              <a href="/terms">Kullanım Şartları</a>
              <a href="/giris">Giriş Yap</a>
            </div>
          </footer>
        </main>

        <Script src="/js/stars.js" strategy="afterInteractive" />
        <Script id="nav-active" strategy="afterInteractive">{`
          const links = Array.from(document.querySelectorAll('.nav-link'));
          const setActive = () => {
            const hash = window.location.hash || '#anasayfa';
            links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
          };
          window.addEventListener('hashchange', setActive);
          setActive();
        `}</Script>
      </div>
    </>
  );
}
