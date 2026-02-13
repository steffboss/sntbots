import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Güvenli Listesi" page="safe" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="col-12">
    <div class="card">
      <div class="card-head">
        <div>
          <div class="card-title">🔐 Güvenli Listesi</div>
          <div class="card-sub">Buraya eklenen kullanıcı/rol/kanal, guard işlemlerinde <b>güvenli</b> sayılır. (İstismar etmeyin.)</div>
        </div>
      </div>

      <form class="form" action="/guvenli/ekle" method="post">
        <select name="type" style="max-width:240px">
          <option value="USER">Kullanıcı (USER)</option>
          <option value="ROLE">Rol (ROLE)</option>
          <option value="CHANNEL">Kanal (CHANNEL)</option>
        </select>
        <input name="refId" placeholder="ID (Örn: 1234567890)" style="max-width:360px" />
        <input name="note" placeholder="Not (opsiyonel)" style="max-width:420px" />
        <button class="btn" type="submit">Ekle</button>
      </form>
    </div>
  </div>

  <div class="col-12">
    <div class="card soft">
      <div class="card-head">
        <div>
          <div class="card-title">📋 Kayıtlar</div>
          <div class="card-sub">Toplam: <b></b> kayıt</div>
        </div>
      </div>

      <div style="overflow:auto">
        <table class="table">
          <thead>
            <tr>
              <th>Tür</th>
              <th>ID</th>
              <th>Not</th>
              <th>Tarih</th>
              <th></th>
            </tr>
          </thead>
          <tbody>

              <tr>
                <td><span class="tag"></span></td>
                <td class="mono"></td>
                <td style="max-width:520px"></td>
                <td class="muted"></td>
                <td style="text-align:right">
                  <form action="/guvenli/sil" method="post" style="margin:0">
                    <input type="hidden" name="id" value="" />
                    <button class="btn ghost" type="submit">Sil</button>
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
