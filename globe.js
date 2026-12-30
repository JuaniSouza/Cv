// Globo de puntos de la tarjeta "Buenos Aires" (usa cobe, licencia MIT, en vendor/cobe).
import createGlobe from "./vendor/cobe/cobe.esm.js";

const canvas = document.getElementById("globe");
const BA = [-34.6037, -58.3816];

// Ángulos para que Buenos Aires quede de frente
const startPhi = Math.PI - ((BA[1] * Math.PI) / 180 - Math.PI / 2);
const theta = ((BA[0] * Math.PI) / 180) * 0.6; // inclinado hacia el sur

if (canvas) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let phi = startPhi;
  let globe;
  let size = 0;
  let running = false;
  let frame = 0;
  let dragX = null;
  let dragDelta = 0;

  const sizeNow = () => canvas.offsetWidth || 300;

  try {
    size = sizeNow();
    globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi,
      theta,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.32, 0.32, 0.36],
      markerColor: [0.94, 0.27, 0.27],
      glowColor: [0.16, 0.16, 0.2],
      markers: [{ location: BA, size: 0.07, id: "ba" }],
    });
    requestAnimationFrame(() => canvas.classList.add("ready"));
  } catch (err) {
    console.warn("No se pudo dibujar el globo:", err);
  }

  if (globe) {
    const tick = () => {
      if (!running) return;
      if (dragX === null && !reduceMotion) phi += 0.0035;
      globe.update({ phi: phi + dragDelta });
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    // Solo gira cuando está a la vista
    new IntersectionObserver((entries) => {
      entries[0].isIntersecting ? start() : stop();
    }).observe(canvas);

    // Arrastrar para girarlo
    canvas.addEventListener("pointerdown", (e) => {
      dragX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      if (dragX === null) return;
      phi += dragDelta;
      dragDelta = 0;
      dragX = null;
    });
    window.addEventListener("pointermove", (e) => {
      if (dragX !== null) dragDelta = (e.clientX - dragX) / 200;
    });

    // Ajustar al cambiar el tamaño
    window.addEventListener("resize", () => {
      const s = sizeNow();
      if (s && s !== size) {
        size = s;
        globe.update({ width: s * dpr, height: s * dpr });
      }
    });
  }
}
