import React, { useMemo, useState } from "react";

const PROFILE = {
  nombre: "Yameli",
  apellido: "Martínez Taveras",
  correo: "20231390@itla.edu.do",
  matricula: "2023-1390",
  photo: "/foto-2x2.png",
  videoUrl: "https://youtu.be/1lqhvuB1baU"
};

function numeroALetrasES(n) {
  if (!Number.isInteger(n) || n < 0 || n > 1000) return "Fuera de rango";
  if (n === 0) return "cero";
  if (n === 1000) return "mil";

  const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const especiales10a19 = {
    10: "diez", 11: "once", 12: "doce", 13: "trece", 14: "catorce",
    15: "quince", 16: "dieciséis", 17: "diecisiete", 18: "dieciocho", 19: "diecinueve"
  };
  const veintis = {
    20: "veinte", 21: "veintiuno", 22: "veintidós", 23: "veintitrés", 24: "veinticuatro",
    25: "veinticinco", 26: "veintiséis", 27: "veintisiete", 28: "veintiocho", 29: "veintinueve"
  };
  const decenas = { 30: "treinta", 40: "cuarenta", 50: "cincuenta", 60: "sesenta", 70: "setenta", 80: "ochenta", 90: "noventa" };
  const centenas = { 100: "cien", 200: "doscientos", 300: "trescientos", 400: "cuatrocientos", 500: "quinientos", 600: "seiscientos", 700: "setecientos", 800: "ochocientos", 900: "novecientos" };

  const en0a99 = (x) => {
    if (x < 10) return unidades[x];
    if (x >= 10 && x <= 19) return especiales10a19[x];
    if (x >= 20 && x <= 29) return veintis[x];
    const d = Math.floor(x / 10) * 10;
    const u = x % 10;
    return u === 0 ? decenas[d] : `${decenas[d]} y ${unidades[u]}`;
  };

  if (n < 100) return en0a99(n);
  const c = Math.floor(n / 100) * 100;
  const r = n % 100;
  if (n === 100) return "cien";
  if (c === 100) return r === 0 ? "cien" : `ciento ${en0a99(r)}`;
  if (centenas[c]) return r === 0 ? centenas[c] : `${centenas[c]} ${en0a99(r)}`;
  return "";
}

function parseYouTubeId(url) {
  if (!url) return "";
  const rx = [
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
    /[?&]v=([A-Za-z0-9_-]{11})/
  ];
  for (const r of rx) { const m = url.match(r); if (m && m[1]) return m[1]; }
  if (/^[A-Za-z0-9_-]{11}$/.test(url)) return url;
  return "";
}

const Button = ({ active, onClick, children }) => (
  <button onClick={onClick} className={"app-btn " + (active ? "app-btn-primary" : "app-btn-ghost")}>{children}</button>
);

const Card = ({ title, children }) => (
  <div className="app-card">
    {title && <h2 className="app-card-title">{title}</h2>}
    <div>{children}</div>
  </div>
);

function Inicio() {
  return (
    <Card title="Página Inicial">
      <div className="app-profile-container">
        <img src={PROFILE.photo} alt="Foto 2x2" className="app-photo" />
        <div className="app-profile-grid">
          <div className="app-field">
            <p className="app-label">Nombre</p>
            <p className="app-value">{PROFILE.nombre}</p>
          </div>
          <div className="app-field">
            <p className="app-label">Apellido</p>
            <p className="app-value">{PROFILE.apellido}</p>
          </div>
          <div className="app-field">
            <p className="app-label">Matrícula</p>
            <p className="app-value">{PROFILE.matricula}</p>
          </div>
          <div className="app-field">
            <p className="app-label">Correo</p>
            <a href={`mailto:${PROFILE.correo}`} className="app-link">{PROFILE.correo}</a>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Sumadora() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const suma = useMemo(() => {
    const x = Number.isNaN(parseFloat(a)) ? 0 : parseFloat(a);
    const y = Number.isNaN(parseFloat(b)) ? 0 : parseFloat(b);
    return x + y;
  }, [a, b]);

  return (
    <Card title="Sumadora">
      <div className="app-grid-3">
        <div className="app-input-group">
          <label className="app-input-label">Número A</label>
          <input type="number" className="app-input" value={a} onChange={(e) => setA(e.target.value)} />
        </div>
        <div className="app-input-group">
          <label className="app-input-label">Número B</label>
          <input type="number" className="app-input" value={b} onChange={(e) => setB(e.target.value)} />
        </div>
        <div className="app-input-group">
          <label className="app-input-label">Resultado</label>
          <div className="app-output">{Number.isFinite(suma) ? suma : "—"}</div>
        </div>
      </div>
    </Card>
  );
}

function TraductorNumeros() {
  const [n, setN] = useState(1);
  const [texto, setTexto] = useState("uno");
  const convertir = () => {
    const val = parseInt(n, 10);
    if (Number.isNaN(val)) return setTexto("Ingresa un número válido");
    if (val < 1 || val > 1000) return setTexto("Ingresa un número entre 1 y 1000");
    setTexto(numeroALetrasES(val));
  };
  return (
    <Card title="Traductor de números a letras (1–1000)">
      <div className="app-row-flex">
        <input type="number" min={1} max={1000} className="app-input app-flex-1" value={n} onChange={(e) => setN(e.target.value)} />
        <button className="app-btn app-btn-primary" onClick={convertir}>Convertir</button>
      </div>
      <div className="app-result-box">
        <p className="app-result-label">En letras:</p>
        <p className="app-result-text">{texto}</p>
      </div>
      <p className="app-hint">Sin APIs.</p>
    </Card>
  );
}

function TablaMultiplicar() {
  const [base, setBase] = useState(1);
  const filas = Array.from({ length: 13 }, (_, i) => i + 1);
  const val = useMemo(() => {
    const x = parseFloat(base);
    return Number.isNaN(x) ? 0 : x;
  }, [base]);
  return (
    <Card title="Tabla de multiplicar hasta 13">
      <div className="app-input-container">
        <label className="app-input-label">Número</label>
        <input type="number" className="app-input" value={base} onChange={(e) => setBase(e.target.value)} />
      </div>
      <div className="app-table-container">
        <table className="app-table">
          <thead>
            <tr><th>Expresión</th><th>Resultado</th></tr>
          </thead>
          <tbody>
            {filas.map((i) => (
              <tr key={i}>
                <td>{`${val} × ${i}`}</td>
                <td className="app-table-result">{val * i}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function ExperienciaVideo() {
  const videoId = parseYouTubeId(PROFILE.videoUrl);

  return (
    <Card title="Experiencia personal (YouTube)">
      {!videoId ? (
        <div className="app-video-placeholder">
          Configura tu enlace en <code>PROFILE.videoUrl</code> (YouTube).
        </div>
      ) : (
        <div className="app-video-wrapper">
          <iframe
            className="app-video-iframe"
            src={`https://www.youtube.com/embed/${videoId}?rel=0`}
            title="Experiencia personal"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}
    </Card>
  );
}

export default function App() {
  const [tab, setTab] = useState("inicio");
  return (
    <>
      <style>{`
        .app-container * { box-sizing: border-box; }
        .app-container { min-height: 100vh; background: linear-gradient(180deg,#f7f8fb 0%,#f3f5f9 100%); color:#111827;
          font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Ubuntu,Cantarell,system-ui,sans-serif; line-height:1.5; }

        .app-header { position: sticky; top: 0; z-index: 100; background: rgba(255,255,255,0.88);
          backdrop-filter: blur(8px); border-bottom: 1px solid #e5e7eb; padding-top: env(safe-area-inset-top); }
        .app-header-content { max-width: 1080px; margin: 0 auto; padding: 14px 16px; display: grid; grid-template-columns: 1fr auto; gap: 12px; }
        .app-brand { display: inline-flex; align-items: center; gap: 10px; min-width: 0; }
        .app-logo { width: 24px; height: 24px; border-radius: 7px; background: #2155ff; flex-shrink: 0; }
        .app-title { font-size: clamp(18px, 2.2vw, 22px); font-weight: 800; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        .app-nav { display: flex; gap: 8px; align-items: center; overflow-x: auto; -webkit-overflow-scrolling: touch;
          scrollbar-width: none; padding: 4px 2px 8px; scroll-snap-type: x proximity; }
        .app-nav::-webkit-scrollbar { display: none; }
        .app-btn { flex: 0 0 auto; scroll-snap-align: start; padding: 12px 14px; min-height: 44px; /* tap target */
          border: 1px solid #e5e7eb; background: #fff; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 14px; transition: transform .15s ease, box-shadow .15s ease; white-space: nowrap; }
        .app-btn:hover { transform: translateY(-1px); box-shadow: 0 2px 10px rgba(0,0,0,.08); }
        .app-btn-primary { background: #2155ff; color: #fff; border-color: #2155ff; }
        .app-btn-ghost { color: #374151; }

        .app-main { display: flex; justify-content: center; padding: clamp(16px, 3vw, 28px) clamp(12px, 3vw, 20px); }
        .app-card { width: 100%; max-width: 900px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.06); padding: clamp(16px, 3vw, 24px); }
        .app-card-title { font-size: clamp(20px, 3vw, 24px); margin: 0 0 16px 0; font-weight: 700; }

        .app-profile-container { display: flex; gap: 16px; margin-bottom: 12px; flex-wrap: wrap; }
        .app-photo { width: clamp(90px, 20vw, 120px); height: clamp(90px, 20vw, 120px); object-fit: cover; border-radius: 12px; border: 1px solid #e5e7eb; }
        .app-profile-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; flex: 1; min-width: 260px; }
        .app-field { display: flex; flex-direction: column; gap: 4px; }
        .app-label { font-size: 13px; color: #6b7280; margin: 0; }
        .app-value { font-weight: 700; margin: 0; color: #111827; }
        .app-link { color: #0b50ff; text-decoration: underline; word-break: break-all; }
        .app-hint { margin-top: 14px; color: #6b7280; font-size: 13px; }

        .app-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .app-input-group { display: flex; flex-direction: column; gap: 6px; }
        .app-input-label { font-size: 13px; color: #6b7280; font-weight: 500; }
        .app-input { width: 100%; border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px 14px; background: #fff; font-size: 14px; color: #111827; }
        .app-input:focus { outline: none; border-color: #2155ff; box-shadow: 0 0 0 3px rgba(33,85,255,.1); }
        .app-output { width: 100%; border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px 14px; background: #f2f5ff; font-weight: 700; font-size: 14px; }
        .app-row-flex { display: flex; gap: 10px; margin-bottom: 12px; }
        .app-flex-1 { flex: 1; }
        .app-result-box { margin-top: 12px; border: 1px solid #e5e7eb; border-radius: 14px; padding: 14px; background: #fafafa; }
        .app-result-label { font-size: 12px; color: #6b7280; margin: 0 0 6px; }
        .app-result-text { font-size: clamp(16px, 3vw, 18px); font-weight: 700; margin: 0; color: #111827; }

        .app-input-container { max-width: 260px; margin-bottom: 14px; }
        .app-table-container { overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px; }
        .app-table { width: 100%; border-collapse: separate; border-spacing: 0; border: 1px solid #e5e7eb; border-radius: 14px; overflow: hidden; }
        .app-table thead { background: #f3f4f6; }
        .app-table th, .app-table td { padding: 12px 14px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        .app-table tbody tr:last-child td { border-bottom: none; }
        .app-table tbody tr:nth-child(odd) { background: #fff; }
        .app-table tbody tr:nth-child(even) { background: #f9fafb; }
        .app-table-result { font-weight: 700; }

        .app-video-desc { font-size: 12px; color: #6b7280; margin: 0 0 10px; }
        .app-video-wrapper { position: relative; width: 100%; aspect-ratio: 16 / 9; margin-top: 12px; }
        .app-video-iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 1px solid #e5e7eb; border-radius: 14px; }
        .app-video-placeholder { margin-top: 12px; padding: 14px; background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; border-radius: 14px; }

        .app-footer { padding: 28px 16px; text-align: center; color: #6b7280; font-size: 12px; }

        @media (max-width: 900px) {
          .app-grid-3 { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .app-header-content { grid-template-columns: 1fr; gap: 8px; }
          .app-grid-3 { grid-template-columns: 1fr; }
          .app-profile-grid { grid-template-columns: 1fr; min-width: 0; }
          .app-row-flex { flex-direction: column; }
          .app-btn { width: auto; } /* siguen siendo pill-tabs scrolleables */
        }
        @media (max-width: 420px) {
          .app-card { border-radius: 14px; }
          .app-photo { width: 96px; height: 96px; }
        }

        /* Accesibilidad / preferencias */
        @media (prefers-reduced-motion: reduce) {
          .app-btn, .app-btn:hover { transition: none; transform: none; box-shadow: none; }
        }
      `}</style>

      <div className="app-container">
        <header className="app-header">
          <div className="app-header-content">
            <div className="app-brand">
              <div className="app-logo"></div>
              <h1 className="app-title">Tarea 3 · React</h1>
            </div>
            <nav className="app-nav">
              <Button active={tab === "inicio"} onClick={() => setTab("inicio")}>Inicio</Button>
              <Button active={tab === "sumadora"} onClick={() => setTab("sumadora")}>Sumadora</Button>
              <Button active={tab === "traductor"} onClick={() => setTab("traductor")}>Números a letras</Button>
              <Button active={tab === "tabla"} onClick={() => setTab("tabla")}>Tabla x13</Button>
              <Button active={tab === "video"} onClick={() => setTab("video")}>Experiencia (YouTube)</Button>
            </nav>
          </div>
        </header>

        <main className="app-main">
          {tab === "inicio" && <Inicio />}
          {tab === "sumadora" && <Sumadora />}
          {tab === "traductor" && <TraductorNumeros />}
          {tab === "tabla" && <TablaMultiplicar />}
          {tab === "video" && <ExperienciaVideo />}
        </main>

        <footer className="app-footer">
          Hecho en React. Cumple con menú, sumadora, traductor (1–1000, sin APIs), tabla x13 y video.
        </footer>
      </div>
    </>
  );
}
