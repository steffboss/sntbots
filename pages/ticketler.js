import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Ticketler" page="tickets" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<section class="section">
  <div class="section-title">🎫 Ticket Yönetimi</div>
  <div class="section-sub">Açık ticketları görüntüle, kapat, transkript indir.</div>

  <div class="grid" style="margin-top:16px">
    <div class="card col-12">
      <div class="card-head">
        <div>
          <div class="card-title">Açık Ticketlar</div>
          <div class="card-sub">Toplam: <b></b></div>
        </div>
      </div>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kanal</th>
              <th>Açan</th>
              <th>Durum</th>
              <th>Devralan</th>
              <th>Tarih</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>

              <tr><td colspan="6" class="muted">Açık ticket yok.</td></tr>


              <tr>
                <td><code></code></td>
                <td><code></code></td>
                <td><span class="badge">OPEN</span></td>
                <td></td>
                <td class="muted"></td>
                <td style="display:flex;gap:8px;flex-wrap:wrap">
                  <a class="btn ghost" href="/ticketler//transkript">Transkript</a>
                  <form method="post" action="/ticketler/devral" style="display:inline">
                    <input type="hidden" name="id" value=""/>
                    <button class="btn" type="submit">Devral</button>
                  </form>
                  <form method="post" action="/ticketler/kapat" style="display:inline">
                    <input type="hidden" name="id" value=""/>
                    <button class="btn danger" type="submit">Kapat</button>
                  </form>
                </td>
              </tr>

          </tbody>
        </table>
      </div>
    </div>

    <div class="card col-12 soft">
      <div class="card-head">
        <div>
          <div class="card-title">Son Kapanan Ticketlar</div>
          <div class="card-sub">Son 30 kayıt</div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kanal</th>
              <th>Açan</th>
              <th>Devralan</th>
              <th>Kapanış</th>
              <th>Transkript</th>
            </tr>
          </thead>
          <tbody>

              <tr><td colspan="5" class="muted">Kayıt yok.</td></tr>


              <tr>
                <td><code></code></td>
                <td><code></code></td>
                <td></td>
                <td class="muted"></td>
                <td style="display:flex;gap:8px;flex-wrap:wrap">
                  <a class="btn ghost" href="/ticketler//transkript.html">HTML</a>
                  <a class="btn ghost" href="/ticketler//transkript.txt">TXT</a>
                </td>
              </tr>

          </tbody>
        </table>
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
