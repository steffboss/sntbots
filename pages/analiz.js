import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Analiz" page="analiz" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🔥 Tehdit Seviyesi</div>
        <div class="card-sub">Son 24 saat risk özeti</div>
      </div>
      <span class="badge bad-red" id="threatLabel">HESAPLANIYOR</span>
    </div>
    <div id="riskGauge" class="chart"></div>
    <div class="muted small">* Risk skoru; engellenen/geri alınan işlemlerin ağırlıklarına göre hesaplanır.</div>
  </div>

  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🚨 Engellenen İşlemler</div>
        <div class="card-sub">Son 24 saat (saatlik)</div>
      </div>
      <span class="badge bad-red" id="blockedTotal">0</span>
    </div>
    <div id="blockedSeries" class="chart"></div>
  </div>

  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🧩 Tür Dağılımı</div>
        <div class="card-sub">Son 24 saat</div>
      </div>
      <span class="badge" id="typesTotal">—</span>
    </div>
    <div id="typePie" class="chart"></div>
  </div>

  <div class="card col-6">
    <div class="card-head">
      <div>
        <div class="card-title">🛡️ Ceza Dağılımı</div>
        <div class="card-sub">Timeout / Kick / Ban</div>
      </div>
      <span class="badge" id="punishTotal">—</span>
    </div>
    <div id="punishBar" class="chart"></div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
<script src="/js/analiz.js"></script>` } } />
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
