(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const line = document.getElementById('signal');
  const grow = () => { const max = document.documentElement.scrollHeight - innerHeight; line.style.transform = `scaleY(${max > 0 ? scrollY / max : 0})`; };
  addEventListener('scroll', grow, { passive: true }); grow();

  if (!still && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    document.querySelectorAll('.type').forEach(el => {
      const text = el.textContent;
      const t = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; t.disconnect(); let i = 0; el.textContent = ''; const id = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(id); }, 45); });
      t.observe(el);
    });
  }
  document.querySelectorAll('.hero-video video').forEach(v => { v.muted = true; if (still) { v.removeAttribute('autoplay'); v.pause(); } else v.play().catch(() => {}); });
  const vids = [...document.querySelectorAll('.hero-video video')];
  const btn = document.createElement('button');
  btn.type = 'button'; btn.textContent = 'Play video'; btn.hidden = true;
  btn.style.cssText = 'position:absolute;right:1rem;bottom:8rem;z-index:5;padding:.5rem 1rem;border:1px solid #F5A623;border-radius:999px;background:#0C0F14;color:#F3F4F1;font-size:.85rem';
  document.querySelector('.hero')?.appendChild(btn);
  btn.onclick = () => { vids.forEach(v => { v.style.animationPlayState = 'running'; v.play().catch(() => {}); }); btn.hidden = true; };
  setTimeout(() => { if (vids.some(v => v.paused)) btn.hidden = false; }, 1500);
  const intro = document.getElementById('intro');
  const close = () => { intro.classList.add('out'); setTimeout(() => intro.remove(), 600); };
  let seen = false;
  try { seen = !!sessionStorage.getItem('intro'); sessionStorage.setItem('intro', '1'); } catch (e) {}
  if (intro) { if (still || seen) intro.remove(); else { intro.addEventListener('click', close); setTimeout(close, 3500); } }

  const c = document.getElementById('wave');
  if (!c) return;
  const x = c.getContext('2d');
  const draw = ms => {
    const w = c.width = c.clientWidth, h = c.height = c.clientHeight;
    ['#3FBFAE', '#F5A623'].forEach((col, k) => {
      x.beginPath();
      for (let i = 0; i <= w; i += 6) x.lineTo(i, h / 2 + Math.sin(i / (70 + k * 40) + ms / (600 + k * 300)) * h * .25 * Math.sin(Math.PI * i / w));
      x.strokeStyle = col; x.lineWidth = 2; x.stroke();
    });
    if (!still) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
