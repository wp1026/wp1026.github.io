(function () {
  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,#0b1026,#1b2735 60%,#090a0f);';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let w, h, meteors = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function createMeteor() {
    return {
      x: Math.random() * w * 1.5,
      y: Math.random() * -h,
      len: Math.random() * 180 + 100,
      speed: Math.random() * 5 + 4,
      size: Math.random() * 1.5 + 0.5,
      angle: Math.PI / 4
    };
  }

  for (let i = 0; i < 25; i++) meteors.push(createMeteor());

  function draw() {
    ctx.clearRect(0, 0, w, h);
    meteors.forEach((m, i) => {
      const endX = m.x - m.len * Math.cos(m.angle);
      const endY = m.y + m.len * Math.sin(m.angle);

      const grad = ctx.createLinearGradient(m.x, m.y, endX, endY);
      grad.addColorStop(0, 'rgba(255,255,255,0.9)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = m.size;
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      m.x -= m.speed * Math.cos(m.angle) * 2;
      m.y += m.speed * Math.sin(m.angle) * 2;

      if (m.x < -m.len || m.y > h + m.len) {
        meteors[i] = createMeteor();
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();