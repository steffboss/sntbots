import Head from "next/head";
import Script from "next/script";

export default function Terms() {
  return (
    <>
      <Head>
        <title>STEFF SECURITY • Terms</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="bg landing">
        <canvas id="particles"></canvas>

        <main className="terms">
          <div className="terms-card">
            <div className="watermark">STEFF<br/>SECURITY</div>
            <h1>Kullanım Şartları</h1>
            <p className="muted">
              Bu sayfa Vercel için hazırlanmış demo paneldir. Üretimde, şartlar metnini buraya koyabilirsin.
            </p>

            <ul>
              <li>Yetkisiz kopyalama/dağıtım yasaktır.</li>
              <li>Panel erişimi rol bazlıdır.</li>
              <li>Loglar ve yedekler, sunucu güvenliği için saklanır.</li>
            </ul>

            <div style={{ marginTop: 18 }}>
              <a className="btn ghost" href="/">← Ana Sayfa</a>{" "}
              <a className="btn primary" href="/giris">Giriş Yap</a>
            </div>
          </div>
        </main>

        <Script src="/js/stars.js" strategy="afterInteractive" />
      </div>
    </>
  );
}
