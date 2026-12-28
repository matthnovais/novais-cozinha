// Fogos de artificio atras da logo - tema virada 2027
(function () {
  var canvas = document.getElementById('fogos');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var cores = ['#C9A24B', '#E6C877', '#C4623A', '#F3EBDA', '#FFB347'];
  var particulas = [];
  var dpr = window.devicePixelRatio || 1;
  var w, h;

  function ajustar() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  function estourar() {
    var x = w * (0.2 + Math.random() * 0.7);
    var y = h * (0.2 + Math.random() * 0.5);
    var cor = cores[Math.floor(Math.random() * cores.length)];
    var qtd = 34;
    for (var i = 0; i < qtd; i++) {
      var ang = (Math.PI * 2 * i) / qtd;
      var vel = 1.2 + Math.random() * 2.2;
      particulas.push({
        x: x, y: y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel,
        vida: 1,
        cor: cor
      });
    }
  }

  function quadro() {
    ctx.clearRect(0, 0, w, h);
    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.vx *= 0.985;
      p.vida -= 0.014;
      if (p.vida <= 0) { particulas.splice(i, 1); continue; }
      ctx.globalAlpha = p.vida;
      ctx.fillStyle = p.cor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2 * p.vida + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(quadro);
  }

  estourar();
  setInterval(estourar, 1100);
  quadro();

  // Pausa quando a aba esta escondida
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) particulas.length = 0;
  });
})();