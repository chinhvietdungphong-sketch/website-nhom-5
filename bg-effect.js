/* Hieu ung nen mach dien & 3 pha nhe nhang ben ngoai khung trang (ES3/ES5 thuan)
   Tu dong bo qua tren trinh duyet cu khong ho tro Canvas hoac man hinh nho. */
(function () {
  var canvas = document.getElementById('bg-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var w = 0, h = 0, t = 0;
  var nodes = [];
  var i;

  function resize() {
    w = window.innerWidth || document.documentElement.clientWidth || 1024;
    h = window.innerHeight || document.documentElement.clientHeight || 768;
    canvas.width = w;
    canvas.height = h;
    nodes = [];
    var count = w < 768 ? 16 : 32;
    for (var j = 0; j < count; j++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.5 + Math.random() * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    /* Ve 3 duong song 3 pha nhe nhang o nen toi ben ngoai */
    var colors = ['rgba(56,189,248,0.16)', 'rgba(251,191,36,0.13)', 'rgba(14,165,233,0.12)'];
    for (var p = 0; p < 3; p++) {
      ctx.beginPath();
      ctx.strokeStyle = colors[p];
      ctx.lineWidth = 1.5;
      var phase = p * 2.094; /* Lech pha 120 do */
      for (var x = 0; x <= w; x += 28) {
        var y = (h * 0.5) + Math.sin(x * 0.0045 + t + phase) * (45 + p * 12) + (p - 1) * 65;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    /* Ve cac hat dien va duong noi nhe */
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx = -n.vx;
      if (n.y < 0 || n.y > h) n.vy = -n.vy;

      ctx.beginPath();
      ctx.fillStyle = 'rgba(125,211,252,0.45)';
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2, false);
      ctx.fill();
    }

    t += 0.014;
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(draw);
    } else {
      window.setTimeout(draw, 40);
    }
  }

  resize();
  if (window.siteOn) {
    window.siteOn(window, 'resize', resize);
  }
  draw();
})();
