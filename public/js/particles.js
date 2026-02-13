/*
═══════════════════════════════════════════
 STEFF SECURITY
 Geliştirici: StefBoss
 2026
═══════════════════════════════════════════
*/

(function () {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const rand = (a, b) => a + Math.random() * (b - a);

  const particles = new Array(80).fill(0).map(() => ({
    x: rand(0, w),
    y: rand(0, h),
    r: rand(0.8, 2.2),
    v: rand(0.6, 1.8),
    a: rand(0.15, 0.5),
    s: rand(0, Math.PI * 2)
  }));

  // Neon mouse glow (premium)
  const mouse = { x: -9999, y: -9999, active: false };
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; });
  window.addEventListener("mouseleave", () => { mouse.active = false; });


  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0,0,w,h);

    // Background neon glow follows cursor
    if (mouse.active) {
      const R = Math.min(w, h) * 0.35;
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R);
      g.addColorStop(0, "rgba(168,85,255,0.14)");
      g.addColorStop(0.35, "rgba(255,26,45,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    for (const p of particles) {
      p.y += p.v;
      p.s += 0.015;
      p.x += Math.sin(p.s) * 0.25;
      if (p.y > h + 10) {
        p.y = -10;
        p.x = rand(0, w);
      }
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 12);
      grad.addColorStop(0, `rgba(255, 0, 0, ${p.a})`);
      grad.addColorStop(1, "rgba(255, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
