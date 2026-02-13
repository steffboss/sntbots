import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Panel Kullanıcıları" page="users" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<section class="section">
  <div class="section-title">👤 Panel Kullanıcıları</div>
  <div class="section-sub">Panel kullanıcıları sadece slash komutla oluşturulur. Buradan listeleyebilir ve silebilirsiniz.</div>

  <div class="grid" style="margin-top:16px">
    <div class="card col-12">
      <div class="card-head">
        <div>
          <div class="card-title">Kullanıcı Listesi</div>
          <div class="card-sub">Toplam: <b></b></div>
        </div>
        <span class="badge"></span>
      </div>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kullanıcı Adı</th>
              <th>Rol</th>
              <th>Oluşturma</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>

              <tr><td colspan="4" class="muted">Kullanıcı yok.</td></tr>


              <tr>
                <td><b></b></td>
                <td><span class="badge"></span></td>
                <td class="muted"></td>
                <td>

                    <form method="post" action="/panel-kullanicilar/sil" style="display:inline">
                      <input type="hidden" name="id" value=""/>
                      <button class="btn danger" type="submit">Sil</button>
                    </form>

                    <span class="muted">—</span>

                </td>
              </tr>

          </tbody>
        </table>
      </div>

      <div style="margin-top:10px" class="muted">
        Yeni kullanıcı eklemek için Discord'da: <code>/panel-kullanici olustur</code>
      </div>
    </div>
  </div>
</section>` } } />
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
