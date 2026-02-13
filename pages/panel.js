import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Gösterge Paneli" page="dashboard" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🚨 Son 1 Saat</div>
        <div class="card-sub">Engellenen işlem sayısı</div>
      </div>
      <span class="badge bad-red">ENGELLENDİ</span>
    </div>
    <div class="value" id="blockedCount"></div>
  </div>

  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">👤 En Aktif Kullanıcı</div>
        <div class="card-sub">Son 1 saatte en çok aksiyon</div>
      </div>
      <span class="badge"> kayıt</span>
    </div>
    <div class="value"></div>
    <div class="card-sub" style="margin-top:8px">İpucu: Loglar sayfasından filtreleyebilirsin.</div>
  </div>

  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🛡️ Guard Durumu</div>
        <div class="card-sub">Koruma motoru</div>
      </div>
      <span class="badge "></span>
    </div>
    <div class="value"></div>
  </div>

  <div class="card col-6 soft">
    <div class="card-head">
      <div>
        <div class="card-title">⚙️ Hızlı Ayar</div>
        <div class="card-sub">Banner, eşikler ve panel ayarları</div>
      </div>
    </div>
    <a class="btn" href="/ayarlar">Ayarlar</a>
    <a class="btn ghost" style="margin-left:10px" href="/loglar">Loglar</a>
  </div>

  <div class="card col-12">
    <div class="card-head">
      <div>
        <div class="card-title">📡 Canlı Log Akışı</div>
        <div class="card-sub">Yeni kayıtlar anlık olarak burada görünür.</div>
      </div>
      <span class="badge">Socket.IO</span>
    </div>
    <div id="liveLogs" class="log-list"></div>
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
