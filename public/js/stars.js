/*
═══════════════════════════════════════════
 STEFF SECURITY
 Geliştirici: StefBoss
 2026
═══════════════════════════════════════════

 Stars / Snow Background (ANG tarzı)
 - Login & Landing için hafif beyaz yıldız efekti
 - Panel içi particles.js bozulmasın diye ayrı dosya
*/

(function () {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const rand = (a, b) => a + Math.random() * (b - a);

  // Küçük yıldızlar
  const stars = new Array(140).fill(0).map(() => ({
    x: rand(0, w),
    y: rand(0, h),
    r: rand(0.6, 1.8),
    v: rand(0.15, 0.55),
    a: rand(0.25, 0.85),
    tw: rand(0, Math.PI * 2)
  }));

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Hafif vignette
    const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, Math.max(w, h) * 0.75);
    g.addColorStop(0, "rgba(255,255,255,0.03)");
    g.addColorStop(1, "rgba(0,0,0,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      s.y += s.v;
      s.tw += 0.03;
      if (s.y > h + 10) {
        s.y = -10;
        s.x = rand(0, w);
      }
      const alpha = s.a * (0.65 + 0.35 * Math.sin(s.tw));
      ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  draw();
})();
