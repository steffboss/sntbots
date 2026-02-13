import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Ayarlar" page="settings" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="grid">
  <div class="card col-12">
    <div class="card-head">
      <div>
        <div class="card-title">🖼️ Log Banner URL</div>
        <div class="card-sub">Discord embed loglarının alt bannerı. İstediğin zaman değiştirebilirsin.</div>
      </div>
      <span class="badge">GÖRSEL</span>
    </div>
    <form method="post" action="/ayarlar/banner" class="form">
      <input name="logBannerUrl" placeholder="https://..." value="" />
      <div class="form-actions">
        <button type="submit" class="btn">Kaydet</button>
      </div>
    </form>

      <div class="card-sub" style="margin-top:10px">Önizleme:</div>
      <img src="" alt="banner" style="max-width:100%;border-radius:16px;border:1px solid rgba(255,0,0,0.22);margin-top:8px" />

  </div>

  <div class="card col-12">
    <div class="card-head">
      <div>
        <div class="card-title">📌 Log Kanalları</div>
        <div class="card-sub">Her log türü için ayrı kanal ID gir. Boş bırakırsan <b>guard</b> kanalına düşer.</div>
      </div>
      <span class="badge">KANAL</span>
    </div>
    <form method="post" action="/ayarlar/logkanallari" class="form" style="grid-template-columns: 1fr 1fr;">
      <div class="field">
        <label>🛡️ Guard Log Kanal ID</label>
        <input name="guard" placeholder="123..." value="" />
      </div>
      <div class="field">
        <label>⛔ Ban Log Kanal ID</label>
        <input name="ban" placeholder="123..." value="" />
      </div>
      <div class="field">
        <label>⚖️ Moderasyon Log Kanal ID</label>
        <input name="mod" placeholder="123..." value="" />
      </div>
      <div class="field">
        <label>⌨️ Komut Log Kanal ID</label>
        <input name="command" placeholder="123..." value="" />
      </div>
      <div class="field">
        <label>🎫 Ticket Log Kanal ID</label>
        <input name="ticket" placeholder="123..." value="" />
      </div>
      <div class="field">
        <label>🧩 Sistem Log Kanal ID</label>
        <input name="system" placeholder="123..." value="" />
      </div>

      <div style="grid-column: 1 / -1; display:flex; gap:10px; align-items:center;">
        <button type="submit" class="btn">Kaydet</button>
        <span class="card-sub">Kanal ID’lerini Discord’da <b>Geliştirici Modu</b> ile kopyalayabilirsin.</span>
      </div>
    </form>
  </div>

  <div class="card col-12 danger">
    <div class="card-head">
      <div>
        <div class="card-title">🚨 Kilit Modu (Lockdown)</div>
        <div class="card-sub">Acil durumlarda panelden kilit modunu aç/kapat. Guard Engine otomatik de açabilir.</div>
      </div>
      <span class="badge"></span>
    </div>
    <form method="post" action="/ayarlar/lockdown" class="form" style="grid-template-columns: 1fr auto auto;">
      <input name="reason" placeholder="Sebep (opsiyonel)" value="" />
      <label class="chk"><input type="checkbox" name="lockText"  /> Yazı kanallarını kilitle</label>
      <label class="chk"><input type="checkbox" name="lockVoice"  /> Ses kanallarını kilitle</label>
      <label class="chk"><input type="checkbox" name="lockReactions"  /> Tepkileri kapat</label>
      <button class="btn" type="submit" name="enabled" value="true">Kilit Aç</button>
      <button class="btn ghost" type="submit" name="enabled" value="false">Kilit Kapat</button>
    </form>
  </div>

  <div class="card col-12 soft">
    <div class="card-head">
      <div>
        <div class="card-title">ℹ️ Notlar</div>
        <div class="card-sub">Panel ve komut kullanımıyla ilgili hızlı bilgiler.</div>
      </div>
    </div>
    <div class="card-sub">
      • Panel kullanıcıları sadece Discord üzerinden <b>/panel-kullanici</b> komutu ile oluşturulur.<br/>
      • Slash komutlarını güncellemek için: <b>npm run deploy</b><br/>
      • Canlı log için panel açık kalmalı (Socket.IO).
    </div>
  </div>
</div>


  <div class="card col-12">
    <div class="card-head">
      <div>
        <div class="card-title">🎫 Ticket Ayarları</div>
        <div class="card-sub">Ticket paneli, bekleme süresi ve türlerini buradan yönetebilirsin. (Banner: Log banner ile aynı)</div>
      </div>
      <span class="badge">TICKET</span>
    </div>

    <form method="post" action="/ayarlar/ticket" class="form-block">
      <div class="grid" style="margin-top:6px">
        <div class="col-6">
          <label class="label">Ticket Cooldown (dk)</label>
          <input name="cooldownMinutes" type="number" min="0" max="120" value="" />
        </div>
        <div class="col-6">
          <label class="label">Maks. Açık Ticket (kullanıcı başına)</label>
          <input name="maxOpenTickets" type="number" min="1" max="5" value="" />
        </div>

        <div class="col-12">
          <label class="label">Ticket Türleri (satır satır: key|emoji|label)</label>
          <textarea name="types" rows="6" placeholder="destek|🎫|Destek">
</textarea>
          <div class="card-sub" style="margin-top:8px">Not: Ticket panelini Discord'dan <b>/ticket panel</b> komutuyla istediğin kanala atarsın. Panel kanal ID: <code></code></div>
        </div>

      </div>
      <div class="form-actions">
        <button type="submit" class="btn">Kaydet</button>
      </div>
    </form>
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
