@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light; }

html, body {
  background: #F5F5F5;
  color: #0A0A0A;
  font-family: 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* ── Display typography ── */
.h-display {
  font-family: 'Anton', sans-serif;
  letter-spacing: -0.01em;
  line-height: 0.85;
  text-transform: uppercase;
}
.h-archivo {
  font-family: 'Archivo Black', sans-serif;
  letter-spacing: -0.02em;
  line-height: 0.92;
  text-transform: uppercase;
}
.h-bebas {
  font-family: 'Bebas Neue', sans-serif;
  letter-spacing: 0.02em;
}

.regnr-input {
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

/* ── Brand stripe — like Speedy logo ── */
.stripe-red {
  background: repeating-linear-gradient(90deg, #E32119 0 6px, transparent 6px 14px);
}

/* ── Gradient text effects ── */
.gradient-text {
  background: linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 38%, #FF3A30 50%, #E32119 64%, #ffffff 76%, #FFFFFF 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
.gradient-text-dark {
  background: linear-gradient(90deg, #0A0A0A 0%, #0A0A0A 38%, #E32119 50%, #B81813 64%, #0A0A0A 76%, #0A0A0A 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

/* ── Hero noise overlay ── */
.noise::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  opacity: 0.5;
  mix-blend-mode: overlay;
}

/* ── Animations ── */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-slide-up { animation: slideUp 280ms cubic-bezier(0.16, 1, 0.3, 1) both; }

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee {
  overflow: hidden;
  white-space: nowrap;
}
.marquee-track {
  display: inline-block;
  animation: marquee 35s linear infinite;
}

.card-tilt { transition: transform 200ms ease; }
.card-tilt:hover { transform: translateY(-4px); }

details[open] summary .plus { transform: rotate(45deg); }
.plus { transition: transform 200ms ease; }

/* ── Inputs ── */
.input-base {
  width: 100%;
  background: #FFFFFF;
  border: 1px solid rgba(10, 10, 10, 0.12);
  border-radius: 12px;
  padding: 0.7rem 0.95rem;
  font-size: 0.95rem;
  color: #0A0A0A;
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.input-base:focus {
  outline: none;
  border-color: #E32119;
  box-shadow: 0 0 0 3px rgba(227, 33, 25, 0.15);
}
