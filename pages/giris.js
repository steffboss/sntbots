import Head from "next/head";
import Script from "next/script";

export default function Giris() {
  return (
    <>
      <Head>
        <title>STEFF SECURITY | Giriş</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="bg landing">
        <canvas id="particles"></canvas>
        <div className="watermark">STEFF<br/>SECURITY</div>

        <div className="login-wrap">
          <div className="login-card">
            <div className="brand">
              <div className="logo">STEFF</div>
              <div className="sub">SECURITY CONTROL PANEL</div>
              <div className="slogan"><span className="glitch" data-text="THREAT CONTROL CENTER">THREAT CONTROL CENTER</span></div>
            </div>

            <h2>Giriş Yap</h2>

            <form method="post" action="#">
              <label>Kullanıcı Adı</label>
              <input name="username" placeholder="steff" required />
              <label>Şifre</label>
              <input name="password" type="password" placeholder="••••••••" required />
              <button type="button" className="btn danger" onClick={() => alert("Bu demo panel Vercel'e uygun hale getirildi. Giriş işlemi için API bağlamamız gerekiyor (service).")}>
                Giriş Yap
              </button>
            </form>

            <div className="note">Panel kullanıcıları sadece Discord komutuyla oluşturulur.</div>
            <div className="footer">STEFF SECURITY © 2026 • Developed by StefBoss</div>
          </div>
        </div>

        <Script src="/js/stars.js" strategy="afterInteractive" />
      </div>
    </>
  );
}
