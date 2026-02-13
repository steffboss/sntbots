import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Guard Ayarları" page="guard" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="col-12">
    <div class="card">
      <div class="card-head">
        <div>
          <div class="card-title">🛡️ Guard Ayarları</div>
          <div class="card-sub">Anti-raid eşikleri, ceza politikası ve zaman pencereleri. Değişiklikler anında uygulanır.</div>
        </div>
      </div>

      <form class="form" action="/guard" method="post" style="align-items:flex-end">
        <div style="display:flex;flex-direction:column;gap:8px;min-width:220px">
          <div class="muted" style="font-size:12px">Zaman penceresi (ms)</div>
          <input name="windowMs" type="number" min="1000" step="500" value="" />
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;min-width:220px">
          <div class="muted" style="font-size:12px">Ceza sıfırlama penceresi (ms)</div>
          <input name="resetWindowMs" type="number" min="60000" step="60000" value="" />
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;min-width:220px">
          <div class="muted" style="font-size:12px">1. ihlal susturma (dk)</div>
          <input name="timeoutMinutes" type="number" min="1" step="1" value="" />
        </div>

        <button class="btn" type="submit">Kaydet</button>
      </form>

    </div>
  </div>

  <div class="col-12">
    <div class="card soft">
      <div class="card-head">
        <div>
          <div class="card-title">🚨 Anti-raid Eşikleri</div>
          <div class="card-sub">Belirlenen pencere içinde limit aşılırsa otomatik <b>Lockdown</b> tetiklenir.</div>
        </div>
      </div>

      <form class="grid" action="/guard" method="post">
        <input type="hidden" name="windowMs" value="" />
        <input type="hidden" name="resetWindowMs" value="" />
        <input type="hidden" name="timeoutMinutes" value="" />

        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Rol Silme (adet)</div>
          <input name="roleDelete" type="number" min="1" step="1" value="" />
        </div>
        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Kanal Silme (adet)</div>
          <input name="channelDelete" type="number" min="1" step="1" value="" />
        </div>
        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Rol Güncelleme (adet)</div>
          <input name="roleUpdate" type="number" min="1" step="1" value="" />
        </div>
        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Sunucu Ayarı (adet)</div>
          <input name="guildUpdate" type="number" min="1" step="1" value="" />
        </div>
        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Webhook (adet)</div>
          <input name="webhookCreate" type="number" min="1" step="1" value="" />
        </div>
        <div class="col-6">
          <div class="muted" style="font-size:12px;margin-bottom:6px">Davet (adet)</div>
          <input name="inviteCreate" type="number" min="1" step="1" value="" />
        </div>

        <div class="col-12" style="display:flex;justify-content:flex-end">
          <button class="btn" type="submit">Eşikleri Kaydet</button>
        </div>
      </form>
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
