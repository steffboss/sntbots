import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Yedekler" page="backups" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="col-12">
    <div class="card">
      <div class="card-head">
        <div>
          <div class="card-title">💾 Yedekler</div>
          <div class="card-sub">Panelden yedek alabilir ve seçtiğin yedeği <b>Restore Queue</b> ile sırayla geri yükleyebilirsin. Kuyrukta: <b></b> iş</div>
        </div>
      </div>

      <form class="form" action="/yedekler/al" method="post">
        <input name="name" placeholder="Yedek adı (opsiyonel)" style="max-width:520px" />
        <button class="btn" type="submit">Yedek Al</button>
      </form>
    </div>
  </div>

  <div class="col-12">
    <div class="card soft">
      <div class="card-head">
        <div>
          <div class="card-title">📌 Son Yedekler</div>
          <div class="card-sub">Toplam: <b></b> yedek</div>
        </div>
      </div>

      <div style="overflow:auto">
        <table class="table">
          <thead>
            <tr>
              <th>İsim</th>
              <th>ID</th>
              <th>Oluşturan</th>
              <th>Tarih</th>
              <th></th>
            </tr>
          </thead>
          <tbody>

              <tr>
                <td><b></b></td>
                <td class="mono"></td>
                <td class="muted"></td>
                <td class="muted"></td>
                <td style="text-align:right">
                  <form action="/yedekler/yukle" method="post" style="margin:0">
                    <input type="hidden" name="backupId" value="" />
                    <button class="btn" type="submit">Restore Now</button>
                  </form>
                </td>
              </tr>

          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>` } } />
          <div className="card" style={{ marginTop: 16 }}>
            <div className="card-head">
              <div>
                <div className="card-title">ℹ️ Demo Modu</div>
                <div className="card-sub">Bu sayfalar Vercel'e uyumlu statik panel olarak hazırlandı. Gerçek veriler için API (bot-service) bağlanacak.</div>
              </div>
            </div>
            <div className="muted">API URL: <b className="mono">{process.env.NEXT_PUBLIC_SERVICE_API_URL || process.env.NEXT_PUBLIC_SERVICE_API_URL || "ENV YOK"}</b></div>
          </div>

          <Script src="/js/particles.js" strategy="afterInteractive" />
          <Script src="/js/analiz.js" strategy="afterInteractive" />
        </Shell>
      );
    }
