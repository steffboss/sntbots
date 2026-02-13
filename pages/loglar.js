import Shell from "../components/Shell";
    import Script from "next/script";

    export default function Page() {
      return (
        <Shell title="STEFF SECURITY | Loglar" page="logs" guildId="DEMO-GUILD" user={{ username: "DEMO", role: "OWNER" }} lockdown={false}>
          <div dangerouslySetInnerHTML={ { __html: `<div class="toolbar">
  <form class="filters" method="get" action="/loglar">
    <input name="q" placeholder="Ara (başlık, açıklama, ID)" value="" />
    <select name="type">
      <option value="">Tür (Hepsi)</option>
      <option value="guard" >Guard</option>
      <option value="ban" >Ban</option>
      <option value="mod" >Moderasyon</option>
      <option value="command" >Komut</option>
      <option value="ticket" >Ticket</option>
      <option value="system" >Sistem</option>
    </select>
    <select name="status">
      <option value="">Durum (Hepsi)</option>
      <option value="ENGELLENDI" >Engellendi</option>
      <option value="GERI_ALINDI" >Geri Alındı</option>
      <option value="BILGI" >Bilgi</option>
      <option value="HATA" >Hata</option>
    </select>
    <button type="submit">Filtrele</button>
  </form>
</div>

<div class="split">
  <div class="card">
    <div class="card-head">
      <div>
        <div class="card-title">📡 Canlı Akış</div>
        <div class="card-sub">Yeni loglar anlık düşer.</div>
      </div>
      <span class="badge">CANLI</span>
    </div>
    <div id="liveLogs" class="log-list"></div>
  </div>

  <div class="card">
    <div class="card-head">
      <div>
        <div class="card-title">📜 Son 100 Log</div>
        <div class="card-sub">Filtrelere göre listelenir.</div>
      </div>
      <span class="badge">KAYIT</span>
    </div>
    <div class="log-list">

        <% 
          const actorId = (l.actorId || '').trim();
          let avatarIndex = 0;
          try { if (actorId) avatarIndex = Number(BigInt(actorId) % 6n); } catch {}
          const avatarUrl = (l.actorAvatarUrl && String(l.actorAvatarUrl).trim())
            ? String(l.actorAvatarUrl).trim()
            : \`https://cdn.discordapp.com/embed/avatars/\${avatarIndex}.png\`;
          const createdAtStr = l.createdAt ? new Date(l.createdAt).toLocaleString('tr-TR') : '-';
          const actorCreatedStr = l.actorCreatedAt ? new Date(l.actorCreatedAt).toLocaleString('tr-TR') : '';
          const actorJoinedStr = l.actorJoinedAt ? new Date(l.actorJoinedAt).toLocaleString('tr-TR') : '';
          const rolesLine = Array.isArray(l.actorRoles) && l.actorRoles.length ? l.actorRoles.slice(0,8).join(' • ') : '';
          const permsLine = Array.isArray(l.actorPerms) && l.actorPerms.length ? l.actorPerms.join(' • ') : '';
          const metaJson = JSON.stringify(l.meta || {}, null, 2);
        %>
        <div class="log-item" tabindex="0" data-expand="0">
          <div class="log-row">
            <div class="log-avatar">
              <img src="" alt="avatar" />
            </div>
            <div class="log-body">
              <div class="log-head">
                <div class="log-title"></div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <span class="badge"> • </span>
                  <button class="mini" type="button" data-toggle>Detay</button>
                </div>
              </div>
              <div class="log-desc"></div>
              <div class="log-meta">
                👤 <b></b> <span style="opacity:.85">()</span>
                • 🎯 
                • 🕒 
              </div>
              <div class="log-extra">
                <div class="kv"><span>Yetkili ID</span><b></b></div>
                <div class="kv"><span>Hedef ID</span><b></b></div>
                <div class="kv"><span>İşlem Türü</span><b></b></div>
              </div>

              <div class="log-details">
                <div class="details-grid">
                  <div class="details-card">
                    <div class="details-title">👤 Yetkili Detayı</div>
                    <div class="details-row"><span>Etiket</span><b></b></div>
                    <div class="details-row"><span>Kullanıcı ID</span><b></b></div>
                    <div class="details-row"><span>Hesap Oluşturma</span><b></b></div>
                    <div class="details-row"><span>Sunucuya Katılım</span><b></b></div>
                    <div class="details-row"><span>En Üst Rol</span><b></b></div>
                    <div class="details-row"><span>Roller</span><b></b></div>
                    <div class="details-row"><span>Önemli İzinler</span><b></b></div>
                  </div>

                  <div class="details-card">
                    <div class="details-title">🧾 İşlem Detayı</div>
                    <div class="details-row"><span>Tür</span><b></b></div>
                    <div class="details-row"><span>Durum</span><b></b></div>
                    <div class="details-row"><span>Action</span><b></b></div>
                    <div class="details-row"><span>Hedef</span><b></b></div>
                    <div class="details-row"><span>Zaman</span><b></b></div>
                  </div>
                </div>
                <div class="details-card" style="margin-top:10px;">
                  <div class="details-title">🧩 Meta (Ham Veri)</div>
                  <pre class="code"></pre>
                </div>
              </div>
            </div>
          </div>
        </div>

    </div>
  </div>
</div>

<script>
  // Log detayını tıkla-aç/kapat
  (function(){
    document.addEventListener('click', function(ev){
      const btn = ev.target.closest('[data-toggle]');
      if (!btn) return;
      const item = btn.closest('.log-item');
      if (!item) return;
      const cur = item.getAttribute('data-expand') === '1';
      item.setAttribute('data-expand', cur ? '0' : '1');
    });
  })();
</script>` } } />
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
