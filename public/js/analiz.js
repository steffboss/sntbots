/*
═══════════════════════════════════════════
 STEFF SECURITY
 Geliştirici: StefBoss
 2026
═══════════════════════════════════════════
 Premium Analiz (ApexCharts)
*/
(async function () {
  const guildId = window.__GUILD_ID__;
  if (!guildId) return;

  // Neon theme colors from CSS variables
  const css = getComputedStyle(document.documentElement);
  const RED = (css.getPropertyValue('--red') || '#ff1a2d').trim();
  const PURPLE = (css.getPropertyValue('--purple') || '#a855ff').trim();
  const MUTED = (css.getPropertyValue('--muted') || '#b8b8d6').trim();
  const BORDER = (css.getPropertyValue('--border') || 'rgba(168,85,255,0.22)').trim();

  // Shared ApexCharts config (Modern Cyber Dashboard – Neon)
  const base = {
    chart: {
      background: 'transparent',
      foreColor: MUTED,
      toolbar: { show: false },
      animations: { enabled: true, easing: 'easeinout', speed: 600 },
      dropShadow: { enabled: true, top: 0, left: 0, blur: 12, opacity: 0.25 }
    },
    theme: { mode: 'dark' },
    grid: { borderColor: BORDER, strokeDashArray: 4, padding: { left: 4, right: 8 } },
    tooltip: { theme: 'dark' },
    legend: { labels: { colors: MUTED } },
    dataLabels: { style: { colors: ['#ffffff'] } }
  };

  const fmt = (n) => (typeof n === "number" ? n.toLocaleString("tr-TR") : n);

  const res = await fetch(`/api/analiz?guildId=${encodeURIComponent(guildId)}`).catch(() => null);
  if (!res || !res.ok) return;
  const data = await res.json();

  // --- Threat level
  const risk = Math.max(0, Math.min(100, data.riskScore || 0));
  const labelEl = document.getElementById("threatLabel");
  const threat = risk >= 90 ? "KRİTİK" : risk >= 75 ? "YÜKSEK" : risk >= 50 ? "ORTA" : risk >= 20 ? "DÜŞÜK" : "GÜVENLİ";
  if (labelEl) labelEl.textContent = threat;

  // Gauge
  new ApexCharts(document.querySelector("#riskGauge"), {
    ...base,
    chart: { ...base.chart, type: "radialBar", height: 280 },
    series: [risk],
    labels: ["RISK %"],
    colors: [risk >= 75 ? RED : PURPLE],
    plotOptions: {
      radialBar: {
        hollow: { size: "60%" },
        track: { background: 'rgba(255,255,255,0.06)' },
        dataLabels: {
          name: { offsetY: 20, fontSize: "12px" },
          value: { fontSize: "34px", formatter: (v) => `${Math.round(v)}%` }
        }
      }
    },
    stroke: { lineCap: "round" },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'horizontal',
        gradientToColors: [risk >= 75 ? PURPLE : RED],
        stops: [0, 100]
      }
    }
  }).render();

  // Blocked series (hourly)
  const hours = data.hourly?.labels || [];
  const blocked = data.hourly?.blocked || [];
  const blockedTotal = blocked.reduce((a, b) => a + (b || 0), 0);
  const bt = document.getElementById("blockedTotal");
  if (bt) bt.textContent = fmt(blockedTotal);

  new ApexCharts(document.querySelector("#blockedSeries"), {
    ...base,
    chart: { ...base.chart, type: "area", height: 260 },
    series: [{ name: "ENGELLENDİ", data: blocked }],
    xaxis: { categories: hours },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    colors: [RED],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 0.2,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 100]
      }
    }
  }).render();

  // Type pie
  const types = data.byType || {};
  const typeLabels = Object.keys(types);
  const typeValues = Object.values(types);
  const tt = document.getElementById("typesTotal");
  if (tt) tt.textContent = fmt(typeValues.reduce((a,b)=>a+b,0));

  new ApexCharts(document.querySelector("#typePie"), {
    ...base,
    chart: { ...base.chart, type: "donut", height: 260 },
    labels: typeLabels.length ? typeLabels : ["Veri Yok"],
    series: typeValues.length ? typeValues : [1],
    colors: [PURPLE, RED, '#22c55e', '#f59e0b', '#06b6d4', '#e11d48'],
    legend: { position: "bottom" },
    plotOptions: { pie: { donut: { size: '70%' } } }
  }).render();

  // Punishment bar
  const punish = data.punish || {};
  const pLabels = ["Timeout", "Kick", "Ban"];
  const pValues = [punish.timeout || 0, punish.kick || 0, punish.ban || 0];
  const pt = document.getElementById("punishTotal");
  if (pt) pt.textContent = fmt(pValues.reduce((a,b)=>a+b,0));

  new ApexCharts(document.querySelector("#punishBar"), {
    ...base,
    chart: { ...base.chart, type: "bar", height: 260 },
    series: [{ name: "CEZA", data: pValues }],
    xaxis: { categories: pLabels },
    colors: [PURPLE],
    plotOptions: {
      bar: {
        borderRadius: 10,
        columnWidth: '45%',
        distributed: true
      }
    },
    dataLabels: { enabled: true },
    fill: { opacity: 0.9 }
  }).render();

})();
