// Globo de puntos de la tarjeta "Buenos Aires".
// Dibujado en canvas 2D (funciona en cualquier navegador, sin WebGL).
// El mapa de tierra (vendor/cobe/land.png) viene de la librería cobe, licencia MIT.

const canvas = document.getElementById("globe");
const BA = { lat: -34.6037, lng: -58.3816 };
const DEG = Math.PI / 180;
const POINTS = 14000;

if (canvas && canvas.getContext) {
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Buenos Aires de frente al arrancar, con el globo un poco inclinado hacia el sur
  let phi = -BA.lng * DEG;
  const tilt = BA.lat * DEG * 0.55;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  let land = []; // [x, y, z] de cada punto de tierra
  let size = 0;
  let running = false;
  let frame = 0;
  let start = 0;
  let dragX = null;
  let dragPhi = 0;

  const toVec = (lat, lng) => {
    const c = Math.cos(lat);
    return [c * Math.sin(lng), Math.sin(lat), c * Math.cos(lng)];
  };
  const baVec = toVec(BA.lat * DEG, BA.lng * DEG);

  function resize() {
    const s = canvas.offsetWidth;
    if (!s || s === size) return;
    size = s;
    canvas.width = s * dpr;
    canvas.height = s * dpr;
  }

  // Gira el punto según phi (eje vertical) y la inclinación
  function project(v) {
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const x = v[0] * cp + v[2] * sp;
    const z1 = -v[0] * sp + v[2] * cp;
    const y = v[1] * cosT - z1 * sinT;
    const z = v[1] * sinT + z1 * cosT;
    return [x, y, z];
  }

  function draw(time) {
    const w = canvas.width;
    const r = w * 0.44;
    const c = w / 2;
    ctx.clearRect(0, 0, w, w);

    // Esfera de fondo y brillo del borde
    const glow = ctx.createRadialGradient(c, c, r * 0.85, c, c, r * 1.12);
    glow.addColorStop(0, "rgba(139, 92, 246, 0.10)");
    glow.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, w);
    const body = ctx.createRadialGradient(c - r * 0.3, c - r * 0.35, r * 0.1, c, c, r);
    body.addColorStop(0, "#1c1c22");
    body.addColorStop(1, "#0d0d10");
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.fillStyle = body;
    ctx.fill();

    // Puntos de tierra, agrupados por profundidad para pintar rápido
    const buckets = [[], [], [], []];
    for (const v of land) {
      const p = project(v);
      if (p[2] <= 0) continue;
      const b = Math.min(3, Math.floor(p[2] * 4));
      buckets[b].push(c + p[0] * r, c - p[1] * r);
    }
    const dot = 1.05 * dpr * (size / 300 + 0.4);
    buckets.forEach((pts, i) => {
      ctx.fillStyle = `rgba(214, 214, 228, ${0.22 + i * 0.22})`;
      ctx.beginPath();
      const d = dot * (0.75 + i * 0.12);
      for (let k = 0; k < pts.length; k += 2) ctx.rect(pts[k] - d / 2, pts[k + 1] - d / 2, d, d);
      ctx.fill();
    });

    // Marcador de Buenos Aires con un pulso
    const m = project(baVec);
    if (m[2] > 0) {
      const mx = c + m[0] * r;
      const my = c - m[1] * r;
      const t = reduceMotion ? 0.35 : ((time - start) / 2400) % 1;
      ctx.beginPath();
      ctx.arc(mx, my, (5 + t * 16) * dpr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.9 * (1 - t)})`;
      ctx.lineWidth = 2 * dpr;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx, my, 4.5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = "#ef4444";
      ctx.fill();
    }
  }

  function tick(time) {
    if (!running) return;
    if (dragX === null) phi += 0.0035;
    draw(time);
    frame = requestAnimationFrame(tick);
  }

  function play() {
    if (running || reduceMotion) return;
    running = true;
    frame = requestAnimationFrame(tick);
  }
  function pause() {
    running = false;
    cancelAnimationFrame(frame);
  }

  // Arma los puntos de tierra leyendo el mapa
  const img = new Image();
  img.onload = () => {
    const mw = img.width;
    const mh = img.height;
    const off = document.createElement("canvas");
    off.width = mw;
    off.height = mh;
    const octx = off.getContext("2d");
    octx.drawImage(img, 0, 0);
    const data = octx.getImageData(0, 0, mw, mh).data;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < POINTS; i++) {
      const y = 1 - (2 * (i + 0.5)) / POINTS;
      const lat = Math.asin(y);
      const lng = (((i * golden) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      const px = Math.min(mw - 1, Math.floor(((lng / DEG + 180) / 360) * mw));
      const py = Math.min(mh - 1, Math.floor(((90 - lat / DEG) / 180) * mh));
      if (Math.abs(lat / DEG) > 82) continue; // sin los polos
      if (data[(py * mw + px) * 4] > 128) land.push(toVec(lat, lng));
    }
    resize();
    start = performance.now();
    draw(start);
    canvas.classList.add("ready");

    new IntersectionObserver((entries) => {
      entries[0].isIntersecting ? play() : pause();
    }).observe(canvas);
  };
  img.src = "vendor/cobe/land.png";

  // Arrastrar para girarlo
  canvas.addEventListener("pointerdown", (e) => {
    dragX = e.clientX;
    dragPhi = phi;
  });
  window.addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    phi = dragPhi - ((e.clientX - dragX) / size) * Math.PI;
    if (!running) draw(performance.now());
  });
  window.addEventListener("pointerup", () => {
    dragX = null;
  });

  window.addEventListener("resize", () => {
    resize();
    if (!running && land.length) draw(performance.now());
  });
}
