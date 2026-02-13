/*
═══════════════════════════════════════════
 STEFF SECURITY
 Geliştirici: StefBoss
 2026
═══════════════════════════════════════════
*/

(function () {
  const guildId = window.__GUILD_ID__;
  if (!guildId || !window.io) return;

  const socket = io();
  socket.emit("joinGuild", guildId);

  socket.on("log", (entry) => {
    const list = document.getElementById("liveLogs");
    if (!list) return;
    const div = document.createElement("div");
    div.className = "log-item new";
    div.setAttribute("tabindex", "0");
    div.setAttribute("data-expand", "0");

    const actorId = String(entry.actorId || "").trim();
    const actorTag = String(entry.actorTag || "").trim();
    const avatarUrl = (entry.actorAvatarUrl && String(entry.actorAvatarUrl).trim())
      ? String(entry.actorAvatarUrl).trim()
      : (actorId
          ? `https://cdn.discordapp.com/embed/avatars/${safeAvatarIndex(actorId)}.png`
          : `https://cdn.discordapp.com/embed/avatars/0.png`);
    const metaJson = JSON.stringify(entry.meta || {}, null, 2);
    div.innerHTML = `
      <div class="log-row">
        <div class="log-avatar"><img src="${escapeHtml(avatarUrl)}" alt="avatar" /></div>
        <div class="log-body">
          <div class="log-head">
            <div class="log-title">${escapeHtml(entry.title || "Log")}</div>
            <div style="display:flex; gap:8px; align-items:center;">
              <div class="badge ${badgeClass(entry.status)}">${escapeHtml(entry.type || "system")} • ${escapeHtml(entry.status || "BILGI")}</div>
              <button class="mini" type="button" data-toggle>Detay</button>
            </div>
          </div>
          <div class="log-desc">${escapeHtml(entry.description || "")}</div>
          <div class="log-meta">
            👤 <b>${escapeHtml(actorTag || "Bilinmiyor")}</b> <span style="opacity:.85">(${escapeHtml(actorId || "-")})</span>
            ${entry.targetId ? `• 🎯 ${escapeHtml(entry.targetId)}` : ""}
            • 🕒 ${new Date(entry.createdAt).toLocaleString("tr-TR")}
          </div>
          <div class="log-extra">
            <div class="kv"><span>Yetkili ID</span><b>${escapeHtml(actorId || "-")}</b></div>
            <div class="kv"><span>Hedef ID</span><b>${escapeHtml(String(entry.targetId || "-"))}</b></div>
            <div class="kv"><span>İşlem</span><b>${escapeHtml(String(entry.actionType || "-"))}</b></div>
          </div>
          <div class="log-details">
            <div class="details-grid">
              <div class="details-card">
                <div class="details-title">👤 Yetkili Detayı</div>
                <div class="details-row"><span>Etiket</span><b>${escapeHtml(actorTag || "-")}</b></div>
                <div class="details-row"><span>Kullanıcı ID</span><b>${escapeHtml(actorId || "-")}</b></div>
                ${entry.actorTopRole ? `<div class="details-row"><span>En Üst Rol</span><b>${escapeHtml(entry.actorTopRole)}</b></div>` : ""}
                ${Array.isArray(entry.actorRoles) && entry.actorRoles.length ? `<div class="details-row"><span>Roller</span><b>${escapeHtml(entry.actorRoles.slice(0,8).join(' • '))}</b></div>` : ""}
                ${Array.isArray(entry.actorPerms) && entry.actorPerms.length ? `<div class="details-row"><span>Önemli İzinler</span><b>${escapeHtml(entry.actorPerms.join(' • '))}</b></div>` : ""}
              </div>
              <div class="details-card">
                <div class="details-title">🧾 İşlem Detayı</div>
                <div class="details-row"><span>Tür</span><b>${escapeHtml(String(entry.type || '-'))}</b></div>
                <div class="details-row"><span>Durum</span><b>${escapeHtml(String(entry.status || '-'))}</b></div>
                <div class="details-row"><span>Action</span><b>${escapeHtml(String(entry.actionType || '-'))}</b></div>
                <div class="details-row"><span>Hedef</span><b>${escapeHtml(String(entry.targetId || '-'))}</b></div>
              </div>
            </div>
            <div class="details-card" style="margin-top:10px;">
              <div class="details-title">🧩 Meta (Ham Veri)</div>
              <pre class="code">${escapeHtml(metaJson)}</pre>
            </div>
          </div>
        </div>
      </div>
    `;
    list.prepend(div);

    // Detay aç/kapat
    div.querySelector('[data-toggle]')?.addEventListener('click', () => {
      const cur = div.getAttribute('data-expand') === '1';
      div.setAttribute('data-expand', cur ? '0' : '1');
    });

    // Dashboard sayaç güncelle (canlı)
    const st = (entry.status || "").toUpperCase();
    if (st === "ENGELLENDI" || st === "BLOCKED") {
      const el = document.getElementById("blockedCount");
      if (el) {
        const cur = parseInt(String(el.textContent || "0").replace(/\D/g, ""), 10) || 0;
        el.textContent = (cur + 1).toLocaleString("tr-TR");
      }
    }
  });

  socket.on("toast", (t) => {
    const box = document.getElementById("toasts");
    if (!box) return;
    const div = document.createElement("div");
    const level = t?.level === "error" ? "error" : "warn";
    div.className = `toast ${level}`;
    div.innerHTML = `<div class="t">${escapeHtml(t?.title || "Bildirim")}</div><div class="m">${escapeHtml(t?.message || "")}</div>`;
    box.appendChild(div);
    setTimeout(() => div.remove(), 4500);
  });

  // (tek dinleyici yeterli)

  function badgeClass(status) {
    if (status === "ENGELLENDI") return "bad-red";
    if (status === "GERI_ALINDI") return "bad-green";
    if (status === "HATA") return "bad-red";
    return "bad-muted";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function safeAvatarIndex(id) {
    try {
      // Discord default avatar index: userId % 6
      return Number(BigInt(id) % 6n);
    } catch {
      return 0;
    }
  }
})();
