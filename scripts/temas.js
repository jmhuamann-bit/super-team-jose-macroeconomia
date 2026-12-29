/**
 * temas.js — la identidad visual de cada distrito.
 *
 * Un tema decide TODO lo que hace que un distrito se sienta distinto:
 * cielo, arquitectura de fondo, vegetación, clima, colores del suelo,
 * qué bichos aparecen y cómo se llaman.
 *
 * Para crear un distrito nuevo: agrega una entrada acá y apunta a ella
 * desde el JSON del nivel con "tema": "nombreDelTema".
 */
import { CFG } from "./config.js";

const T = CFG.TILE;

/* Utilidad: repite un elemento de fondo a lo largo del nivel con parallax. */
function repetir(ctx, cam, paso, factor, dibujo) {
  const desfase = (cam * factor) % paso;
  for (let i = -1; i < Math.ceil(CFG.ANCHO_VISTA / paso) + 2; i++) {
    dibujo(i * paso - desfase, i);
  }
}

export const TEMAS = {
  /* =========================================================
     CALLAO — puerto al amanecer, garúa fina, grúas y contenedores
     ========================================================= */
  puerto: {
    nombre: "Puerto",
    cielo: [[0, "#1b2b52"], [0.45, "#3f5f8f"], [0.75, "#c98a5e"], [0.79, "#2a3346"], [1, "#101826"]],
    suelo: { cara: "#5d6b78", borde: "#8fa3b0", tierra: "#3b4650", plataforma: "#c96a3c", plataformaBorde: "#e89a63" },
    acento: "#38bdf8",
    bichos: ["gaviota", "contenedor", "submarino", "chaleco", "ancla", "montacargas", "boya"],
    nombresBichos: [
      "La Gaviota que Cuenta Todo lo que Ve",
      "El Contenedor que Confunde el Peso Bruto con el Neto",
      "El Submarino que Pasa sin Registro",
      "El Chaleco que Solo Cuenta el Trabajo que se Paga",
      "El Ancla que Cuenta Dos Veces lo Usado",
      "El Montacargas que Suma el Insumo y el Producto",
      "La Boya que No Sabe Dónde Termina el País",
    ],
    andares: ["vuela", "guardia", "veloz", "patrulla", "guardia", "patrulla", "salta"],
    jefe: "pulpo",
    nombreJefe: "El Pulpo que Cuenta lo Viejo como Nuevo",

    fondo(ctx, cam, t) {
      // mar al fondo
      ctx.fillStyle = "#20406b";
      ctx.fillRect(0, 300, CFG.ANCHO_VISTA, 84);
      for (let i = 0; i < 26; i++) {
        const x = (i * 63 - (cam * 0.12) % 63 + 800) % 860 - 30;
        const y = 312 + ((i * 17) % 60);
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.fillRect(x, y, 16, 2);
      }
      // barcos lejanos
      repetir(ctx, cam, 420, 0.18, (x) => {
        ctx.fillStyle = "#16233d";
        ctx.fillRect(x + 40, 292, 78, 14);
        ctx.fillRect(x + 62, 274, 10, 18);
        ctx.fillRect(x + 82, 280, 6, 12);
      });
      // grúas del puerto
      repetir(ctx, cam, 260, 0.42, (x) => {
        ctx.fillStyle = "#243b56";
        ctx.fillRect(x + 30, 232, 9, 152);
        ctx.fillRect(x + 30, 226, 104, 8);
        ctx.fillRect(x + 124, 234, 6, 30);
        ctx.fillStyle = "#ff9f45";
        ctx.fillRect(x + 26, 220, 17, 8);
      });
      // faro (queda al fondo, sobre la línea del horizonte)
      repetir(ctx, cam, 900, 0.3, (x) => {
        ctx.fillStyle = "#f2f6ff"; ctx.fillRect(x + 700, 244, 16, 92);
        ctx.fillStyle = "#ff5470";
        ctx.fillRect(x + 700, 262, 16, 9); ctx.fillRect(x + 700, 286, 16, 9);
        ctx.fillStyle = "#ffd166"; ctx.fillRect(x + 702, 234, 12, 10);
      });
      // pila de contenedores
      repetir(ctx, cam, 190, 0.62, (x, i) => {
        const cols = ["#2f6b8f", "#c14a22", "#3f7d5c", "#8f5da8"];
        for (let k = 0; k < 4; k++) {
          const cx = x + 20 + (k % 2) * 52, cy = 336 - Math.floor(k / 2) * 26;
          ctx.fillStyle = cols[(i + k) % cols.length];
          ctx.fillRect(cx, cy, 48, 24);
          ctx.fillStyle = "rgba(0,0,0,.25)";
          ctx.fillRect(cx, cy + 20, 48, 4);
        }
      });
    },

    clima(ctx, t) {
      // garúa chalaca: líneas finas y diagonales
      ctx.strokeStyle = "rgba(200,225,255,.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = (i * 137 + t * 2.2) % 860 - 30;
        const y = (i * 71 + t * 6.5) % 500;
        ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
      }
      ctx.stroke();
      // banda de neblina
      ctx.fillStyle = "rgba(226,236,255,.10)";
      ctx.fillRect(0, 250 + Math.sin(t / 90) * 6, CFG.ANCHO_VISTA, 60);
    },
  },

  /* =========================================================
     SAN MIGUEL — parque frente al mar, sol, cometas y áreas verdes
     ========================================================= */
  parque: {
    nombre: "Parque",
    cielo: [[0, "#2f8fd6"], [0.5, "#6cc4ec"], [0.82, "#bfe8f7"], [1, "#e8f6c9"]],
    suelo: { cara: "#8a6a48", borde: "#5ec46a", tierra: "#5f452e", plataforma: "#9aa7c7", plataformaBorde: "#d8e2ff" },
    acento: "#4ade80",
    bichos: ["paloma", "balancin", "sobre", "planilla", "camara", "cometa", "cono"],
    nombresBichos: [
      "La Paloma que Suma Cuando Debe Restar",
      "El Balancín que no Sabe Qué es la Balanza Comercial",
      "El Sobre del Bono que no Compra Nada",
      "La Planilla Privada que se Quiere Colar",
      "La Cámara del Turista que Cree que No Exporta",
      "La Cometa que Todavía Vuela con lo del Año Pasado",
      "El Cono que Esconde Cuentas Adentro de Otras",
    ],
    andares: ["patrulla", "guardia", "vuela", "veloz", "salta", "vuela", "guardia"],
    jefe: "combi",
    nombreJefe: "La Combi Doble Cuenta",

    fondo(ctx, cam, t) {
      // sol
      ctx.fillStyle = "rgba(255,231,150,.95)";
      ctx.beginPath(); ctx.arc(690, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,231,150,.18)";
      ctx.beginPath(); ctx.arc(690, 92, 54, 0, Math.PI * 2); ctx.fill();
      // mar al fondo
      ctx.fillStyle = "#2f8fd6";
      ctx.fillRect(0, 296, CFG.ANCHO_VISTA, 30);
      // cometas en el cielo
      repetir(ctx, cam, 340, 0.15, (x, i) => {
        const cy = 70 + ((i * 53) % 90) + Math.sin(t / 40 + i) * 8;
        const cx = x + 120;
        ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx - 10, cy);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.quadraticCurveTo(cx - 14, cy + 34, cx + 4, cy + 52); ctx.stroke();
      });
      // edificios del malecón
      repetir(ctx, cam, 200, 0.45, (x, i) => {
        const alto = 90 + ((i * 37) % 60);
        ctx.fillStyle = ["#e8e2d2", "#f4d9c0", "#dce6ef"][i % 3];
        ctx.fillRect(x + 24, 326 - alto, 96, alto);
        ctx.fillStyle = "rgba(90,110,130,.55)";
        for (let fy = 326 - alto + 12; fy < 316; fy += 20)
          for (let fx = x + 34; fx < x + 112; fx += 20) ctx.fillRect(fx, fy, 10, 12);
        ctx.fillStyle = "#c9553f";
        ctx.fillRect(x + 20, 326 - alto - 8, 104, 8);
      });
      // arboleda del parque
      repetir(ctx, cam, 150, 0.68, (x, i) => {
        const bx = x + 40, by = 350 - (i % 2) * 8;
        ctx.fillStyle = "#6b4a2c"; ctx.fillRect(bx + 12, by, 8, 34);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        ctx.beginPath(); ctx.arc(bx + 16, by - 6, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.15)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 13, 9, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // hojitas y destellos que cruzan la pantalla
      for (let i = 0; i < 22; i++) {
        const x = (i * 191 - t * 1.4) % 860 - 30;
        const y = 60 + ((i * 83) % 300) + Math.sin(t / 30 + i) * 14;
        ctx.fillStyle = i % 3 ? "rgba(120,220,140,.55)" : "rgba(255,240,170,.65)";
        ctx.fillRect(x, y, 5, 4);
      }
    },
  },

  /* =========================================================
     PUEBLO LIBRE — plaza colonial al mediodía, casonas y palmeras
     ========================================================= */
  plaza: {
    nombre: "Plaza",
    cielo: [[0, "#5fb2e8"], [0.55, "#9ad6f2"], [0.85, "#ffe9c2"], [1, "#f7d9a0"]],
    suelo: { cara: "#c9a877", borde: "#e8cfa0", tierra: "#8f7448", plataforma: "#b8543f", plataformaBorde: "#e08f74" },
    acento: "#ff9f45",
    bichos: ["paloma", "pasaporte", "sombrilla", "escoba", "cuy", "farol", "chanchito"],
    nombresBichos: [
      "La Paloma que se Fue a Dubái y Sigue Contando",
      "El Pasaporte que no Sabe para qué Lado Suma",
      "La Sombrilla del Turista al que el PNB Ignora",
      "La Escoba que Limpia las Importaciones Coladas",
      "El Cuy que Confunde la Inversión Bruta con la Neta",
      "El Farol que se Salta un Escalón de la Escalera",
      "El Chanchito que le Resta al Subsidio",
    ],
    andares: ["vuela", "patrulla", "guardia", "salta", "veloz", "patrulla", "guardia"],
    jefe: "torito",
    nombreJefe: "El Torito de las Cuentas",

    fondo(ctx, cam, t) {
      // sol de mediodía bien alto
      ctx.fillStyle = "rgba(255,244,200,.95)";
      ctx.beginPath(); ctx.arc(120, 62, 30, 0, Math.PI * 2); ctx.fill();
      // cerros secos al fondo
      for (let i = 0; i < 10; i++) {
        const hx = i * 300 - (cam * 0.2) % 3000;
        ctx.fillStyle = "#c2a882";
        ctx.beginPath();
        ctx.moveTo(hx, 330); ctx.lineTo(hx + 130, 214); ctx.lineTo(hx + 260, 330);
        ctx.closePath(); ctx.fill();
      }
      // casonas coloniales con balcones y teja
      repetir(ctx, cam, 210, 0.45, (x, i) => {
        const alto = 110 + ((i * 41) % 46);
        const cuerpo = ["#f4e7d2", "#f2d6b8", "#e8dcc0"][i % 3];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 20, 330 - alto, 118, alto);
        ctx.fillStyle = "#a8452c";                       // techo de teja
        ctx.fillRect(x + 12, 330 - alto - 12, 134, 12);
        ctx.fillStyle = "#7a5c3a";                       // balcón de madera
        ctx.fillRect(x + 36, 330 - alto + 30, 86, 26);
        ctx.fillStyle = "#3d2c1a";
        for (let bx = x + 40; bx < x + 118; bx += 10) ctx.fillRect(bx, 330 - alto + 34, 4, 18);
        ctx.fillStyle = "#5b7d99";                       // portón
        ctx.fillRect(x + 62, 330 - 42, 34, 42);
      });
      // palmeras de la plaza
      repetir(ctx, cam, 160, 0.66, (x, i) => {
        const px = x + 50, py = 352 - (i % 2) * 6;
        ctx.fillStyle = "#8a6a3f";
        ctx.fillRect(px + 8, py - 46, 7, 46);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.ellipse(px + 11 + k * 13, py - 50, 15, 6, k * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      // banderitas de fiesta cruzando la plaza
      repetir(ctx, cam, 240, 0.55, (x) => {
        ctx.strokeStyle = "rgba(60,40,20,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 150); ctx.quadraticCurveTo(x + 120, 178, x + 240, 150); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const bx = x + k * 30, by = 150 + Math.sin((k / 8) * Math.PI) * 26;
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.beginPath();
          ctx.moveTo(bx, by); ctx.lineTo(bx + 9, by); ctx.lineTo(bx + 4, by + 12);
          ctx.closePath(); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // polvillo dorado flotando en el aire caliente
      for (let i = 0; i < 26; i++) {
        const x = (i * 173 + t * 0.6) % 860 - 30;
        const y = 90 + ((i * 97) % 280) + Math.sin(t / 40 + i) * 10;
        ctx.fillStyle = "rgba(255,226,160,.55)";
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     JESÚS MARÍA — Campo de Marte por la tarde: jacarandás en flor,
     las torres de la Residencial San Felipe y jardines geométricos
     ========================================================= */
  campo: {
    nombre: "Campo",
    cielo: [[0, "#3d5a9e"], [0.42, "#7f8fd0"], [0.78, "#e2a6c8"], [1, "#ffd9b0"]],
    suelo: { cara: "#6f8f4a", borde: "#9ed46b", tierra: "#4a5b30", plataforma: "#8f7bbd", plataformaBorde: "#c9b6ef" },
    acento: "#c084fc",
    bichos: ["flor", "banca", "ardilla"],
    nombresBichos: ["La Flor Informal", "La Banca de Reventa", "La Ardilla Acaparadora"],
    jefe: "monumento",
    nombreJefe: "El Monumento al Doble Conteo",

    fondo(ctx, cam, t) {
      // sol bajo de la tarde
      ctx.fillStyle = "rgba(255,214,170,.95)";
      ctx.beginPath(); ctx.arc(610, 150, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,150,.16)";
      ctx.beginPath(); ctx.arc(610, 150, 66, 0, Math.PI * 2); ctx.fill();

      // torres de la Residencial San Felipe: bloques altos y parejos
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const alto = 150 + ((i * 53) % 70);
        ctx.fillStyle = ["#b9b0a4", "#a8a396", "#c6bcae"][i % 3];
        ctx.fillRect(x + 30, 330 - alto, 78, alto);
        // ventanas en rejilla, algunas ya encendidas
        for (let fy = 330 - alto + 14; fy < 318; fy += 18) {
          for (let fx = x + 38; fx < x + 102; fx += 16) {
            const encendida = ((fx + fy + i * 7) % 5) === 0;
            ctx.fillStyle = encendida ? "rgba(255,214,140,.9)" : "rgba(70,80,96,.6)";
            ctx.fillRect(fx, fy, 9, 11);
          }
        }
      });

      // jacarandás en flor: copa morada y tronco delgado
      repetir(ctx, cam, 145, 0.66, (x, i) => {
        const bx = x + 36, by = 352 - (i % 2) * 10;
        ctx.fillStyle = "#5b4630"; ctx.fillRect(bx + 13, by - 34, 6, 34);
        ctx.fillStyle = i % 2 ? "#8b5cf6" : "#a678f0";
        ctx.beginPath(); ctx.arc(bx + 16, by - 42, 20, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 3, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 29, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.16)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 50, 8, 0, Math.PI * 2); ctx.fill();
      });

      // jardines geométricos del parque, en franjas horizontales
      repetir(ctx, cam, 96, 0.82, (x, i) => {
        ctx.fillStyle = ["#e05f8f", "#ffd166", "#f2f6ff"][i % 3];
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 10 + k * 18, 362 - (i % 2) * 4, 9, 5);
        ctx.fillStyle = "#4c6b33";
        ctx.fillRect(x + 6, 368 - (i % 2) * 4, 82, 4);
      });
    },

    clima(ctx, t) {
      // pétalos de jacarandá cayendo en diagonal
      for (let i = 0; i < 24; i++) {
        const x = (i * 167 - t * 0.9) % 860 - 30;
        const y = (50 + i * 89 + t * 0.7) % 380;
        ctx.fillStyle = i % 4 ? "rgba(168,120,240,.6)" : "rgba(255,214,180,.65)";
        ctx.fillRect(x, y, 4, 6);
      }
    },
  },

  /* =========================================================
     LINCE — feria de noche: carpa de circo, rueda de la fortuna,
     guirnaldas de focos y confeti en el aire
     ========================================================= */
  feria: {
    nombre: "Feria",
    cielo: [[0, "#140d2e"], [0.45, "#2b1b58"], [0.8, "#5b2a72"], [1, "#a3486b"]],
    suelo: { cara: "#7a4a8f", borde: "#c98adf", tierra: "#3f2455", plataforma: "#e0b23c", plataformaBorde: "#ffe28a" },
    acento: "#ffd166",
    bichos: ["globo", "diana", "algodon"],
    nombresBichos: ["El Globo Retenido", "La Diana de la Reventa", "El Algodón sin Boleta"],
    jefe: "payaso",
    nombreJefe: "El Payaso de Ida y Vuelta",

    fondo(ctx, cam, t) {
      // luna y estrellas
      ctx.fillStyle = "rgba(255,247,214,.95)";
      ctx.beginPath(); ctx.arc(690, 74, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1240";
      ctx.beginPath(); ctx.arc(700, 66, 22, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 40; i++) {
        const x = (i * 197 - (cam * 0.05)) % 900 - 20;
        const y = 20 + ((i * 71) % 200);
        const brillo = 0.35 + 0.45 * Math.abs(Math.sin(t / 30 + i));
        ctx.fillStyle = `rgba(255,255,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // rueda de la fortuna al fondo
      repetir(ctx, cam, 520, 0.22, (x) => {
        const cx = x + 150, cy = 208, r = 72;
        ctx.strokeStyle = "rgba(255,209,102,.75)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + t / 120;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.fillRect(cx + Math.cos(a) * r - 5, cy + Math.sin(a) * r - 5, 10, 10);
        }
        ctx.strokeStyle = "rgba(200,160,90,.6)";
        ctx.beginPath(); ctx.moveTo(cx - 26, 330); ctx.lineTo(cx, cy);
        ctx.lineTo(cx + 26, 330); ctx.stroke();
      });

      // carpas de circo a rayas
      repetir(ctx, cam, 230, 0.48, (x, i) => {
        const bx = x + 30, base = 330, alto = 96 + ((i * 29) % 26);
        ctx.fillStyle = i % 2 ? "#d94f6b" : "#e0396b";
        ctx.beginPath();
        ctx.moveTo(bx + 62, base - alto - 26);
        ctx.lineTo(bx + 124, base); ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,245,225,.85)";
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + 62, base - alto - 26);
          ctx.lineTo(bx + 20 + k * 34, base); ctx.lineTo(bx + 32 + k * 34, base);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ffd166";
        ctx.beginPath(); ctx.arc(bx + 62, base - alto - 30, 5, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de focos cruzando la feria
      repetir(ctx, cam, 250, 0.7, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 172); ctx.quadraticCurveTo(x + 125, 214, x + 250, 172); ctx.stroke();
        for (let k = 1; k < 9; k++) {
          const p = k / 9;
          const fx = x + 250 * p;
          const fy = 172 + Math.sin(p * Math.PI) * 40;
          const on = ((k + Math.floor(t / 18)) % 3) !== 0;
          ctx.fillStyle = on ? ["#ffd166", "#ff8fab", "#8ef2c0"][k % 3] : "rgba(120,110,150,.5)";
          ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // confeti cayendo y girando
      for (let i = 0; i < 30; i++) {
        const x = (i * 149 + Math.sin(t / 40 + i) * 22) % 860 - 20;
        const y = (i * 73 + t * 1.1) % 400;
        ctx.fillStyle = ["rgba(255,209,102,.75)", "rgba(255,143,171,.75)", "rgba(142,242,192,.7)", "rgba(139,180,255,.7)"][i % 4];
        const ancho = 3 + (i % 2) * 2;
        ctx.fillRect(x, y, ancho, 5);
      }
    },
  },

  /* =========================================================
     SAN ISIDRO — el distrito financiero al mediodía: torres de
     vidrio, los olivos del Olivar y garúa fina de Lima
     ========================================================= */
  torres: {
    nombre: "Torres",
    cielo: [[0, "#8fa8c4"], [0.45, "#b6c8db"], [0.8, "#d8e3ec"], [1, "#eef3f7"]],
    suelo: { cara: "#8d99a6", borde: "#5f8f52", tierra: "#5b6470", plataforma: "#3f6f9e", plataformaBorde: "#8fc4ea" },
    acento: "#2f7fc4",
    bichos: ["maletin", "corbata", "cafe"],
    nombresBichos: ["El Maletín del Año Base", "La Corbata Desinflada", "El Café Subyacente"],
    jefe: "ejecutivo",
    nombreJefe: "El Ejecutivo de Laspeyres",

    fondo(ctx, cam, t) {
      // sol tapado por la garúa limeña
      ctx.fillStyle = "rgba(255,255,240,.45)";
      ctx.beginPath(); ctx.arc(560, 88, 40, 0, Math.PI * 2); ctx.fill();

      // torres de vidrio, altas y de distinto tono
      repetir(ctx, cam, 190, 0.3, (x, i) => {
        const alto = 170 + ((i * 61) % 90);
        const tono = ["#6f8ba8", "#7e99b4", "#607d9b"][i % 3];
        ctx.fillStyle = tono;
        ctx.fillRect(x + 24, 330 - alto, 92, alto);
        for (let fy = 330 - alto + 10; fy < 322; fy += 14) {
          ctx.fillStyle = "rgba(200,226,245,.55)";
          ctx.fillRect(x + 30, fy, 80, 7);
        }
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(x + 30, 330 - alto, 18, alto);
        ctx.fillStyle = "#4a5b6b";
        ctx.fillRect(x + 68, 330 - alto - 18, 3, 18);
      });

      // torres bajas de segunda fila
      repetir(ctx, cam, 120, 0.5, (x, i) => {
        const alto = 70 + ((i * 37) % 40);
        ctx.fillStyle = ["#93a7ba", "#a4b5c5"][i % 2];
        ctx.fillRect(x + 14, 330 - alto, 62, alto);
        ctx.fillStyle = "rgba(70,90,110,.45)";
        for (let fy = 330 - alto + 8; fy < 324; fy += 12)
          for (let fx = x + 20; fx < x + 70; fx += 12) ctx.fillRect(fx, fy, 7, 7);
      });

      // los olivos del Olivar
      repetir(ctx, cam, 132, 0.7, (x, i) => {
        const bx = x + 40, by = 354 - (i % 2) * 8;
        ctx.fillStyle = "#6b5a3f"; ctx.fillRect(bx + 12, by - 30, 7, 30);
        ctx.fillStyle = i % 2 ? "#6f9a5c" : "#7fae6a";
        ctx.beginPath(); ctx.ellipse(bx + 15, by - 38, 22, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.beginPath(); ctx.ellipse(bx + 8, by - 43, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // garúa fina: hilitos verticales muy tenues
      for (let i = 0; i < 34; i++) {
        const x = (i * 131 - t * 0.5) % 860 - 20;
        const y = (i * 97 + t * 2.6) % 400;
        ctx.fillStyle = "rgba(226,238,248,.35)";
        ctx.fillRect(x, y, 1, 9);
      }
    },
  },

  /* =========================================================
     MIRAFLORES — el malecón al atardecer: acantilado sobre el
     Pacífico, parapentes en el cielo y el sol metiéndose al mar
     ========================================================= */
  acantilado: {
    nombre: "Acantilado",
    cielo: [[0, "#1f3a6e"], [0.4, "#5a6fae"], [0.72, "#e8896b"], [1, "#ffd39b"]],
    suelo: { cara: "#9a7f5e", borde: "#7fae5c", tierra: "#6b563c", plataforma: "#2f7fc4", plataformaBorde: "#93cdf2" },
    acento: "#ff9f45",
    bichos: ["parapente", "tabla", "cangrejo"],
    nombresBichos: ["El Parapente Exportado", "La Tabla Sustituta", "El Cangrejo del Interés Simple"],
    jefe: "gato",
    nombreJefe: "El Gato de las Canastas",

    fondo(ctx, cam, t) {
      // sol metiéndose al mar
      ctx.fillStyle = "rgba(255,214,140,.95)";
      ctx.beginPath(); ctx.arc(600, 240, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,180,120,.20)";
      ctx.beginPath(); ctx.arc(600, 240, 74, 0, Math.PI * 2); ctx.fill();

      // el Pacífico, con el reflejo del sol
      ctx.fillStyle = "#274a80";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 76);
      for (let i = 0; i < 30; i++) {
        const x = (i * 61 - (cam * 0.08)) % 880 - 30;
        const y = 268 + ((i * 23) % 56);
        const cerca = Math.abs(x - 600) < 110;
        ctx.fillStyle = cerca ? "rgba(255,214,150,.45)" : "rgba(255,255,255,.16)";
        ctx.fillRect(x, y, 18, 2);
      }

      // parapentes cruzando el cielo
      repetir(ctx, cam, 300, 0.12, (x, i) => {
        const px = x + 90;
        const py = 80 + ((i * 47) % 70) + Math.sin(t / 50 + i) * 10;
        ctx.fillStyle = ["#e0562f", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(px - 22, py); ctx.quadraticCurveTo(px, py - 14, px + 22, py);
        ctx.quadraticCurveTo(px, py + 5, px - 22, py);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 14, py + 2); ctx.lineTo(px, py + 18);
        ctx.moveTo(px + 14, py + 2); ctx.lineTo(px, py + 18); ctx.stroke();
        ctx.fillStyle = "#2f3a56";
        ctx.fillRect(px - 3, py + 18, 6, 8);
      });

      // edificios del malecón, en el borde del acantilado
      repetir(ctx, cam, 165, 0.42, (x, i) => {
        const alto = 96 + ((i * 43) % 54);
        ctx.fillStyle = ["#e6ddd0", "#d8cfc2", "#efe6da"][i % 3];
        ctx.fillRect(x + 18, 334 - alto, 74, alto);
        ctx.fillStyle = "rgba(90,110,140,.5)";
        for (let fy = 334 - alto + 10; fy < 328; fy += 15)
          for (let fx = x + 24; fx < x + 86; fx += 14) ctx.fillRect(fx, fy, 8, 9);
        ctx.fillStyle = "rgba(255,200,150,.5)";
        ctx.fillRect(x + 18, 334 - alto, 74, 4);
      });

      // la baranda del malecón y el pasto del borde
      repetir(ctx, cam, 64, 0.72, (x) => {
        ctx.fillStyle = "#5f7a4a";
        ctx.fillRect(x, 356, 64, 8);
        ctx.strokeStyle = "rgba(240,240,235,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, 348); ctx.lineTo(x + 64, 348); ctx.stroke();
        ctx.fillStyle = "rgba(240,240,235,.55)";
        ctx.fillRect(x + 8, 348, 3, 10);
        ctx.fillRect(x + 44, 348, 3, 10);
      });
    },

    clima(ctx, t) {
      // brisa del mar: motitas claras cruzando en horizontal
      for (let i = 0; i < 22; i++) {
        const x = (i * 179 - t * 2.2) % 900 - 30;
        const y = 70 + ((i * 89) % 260) + Math.sin(t / 26 + i) * 6;
        ctx.fillStyle = "rgba(255,236,210,.4)";
        ctx.fillRect(x, y, 9, 1);
      }
    },
  },
  barranco: {
    nombre: "Barranco",
    cielo: [[0, "#160f33"], [0.4, "#33205c"], [0.75, "#7a3f76"], [1, "#c9705f"]],
    suelo: { cara: "#7b6b8f", borde: "#c9a4d6", tierra: "#3d3350", plataforma: "#e07a3f", plataformaBorde: "#ffbc82" },
    acento: "#ff8fab",
    bichos: ["guitarra", "aerosol", "cajon"],
    nombresBichos: ["La Guitarra Nominal", "El Aerosol Deflactado", "El Cajón de la Desinflación"],
    jefe: "bohemio",
    nombreJefe: "El Bohemio de los Índices",

    fondo(ctx, cam, t) {
      // luna llena sobre el mar
      ctx.fillStyle = "rgba(255,246,222,.92)";
      ctx.beginPath(); ctx.arc(650, 84, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,230,190,.14)";
      ctx.beginPath(); ctx.arc(650, 84, 52, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 34; i++) {
        const x = (i * 173 - (cam * 0.04)) % 900 - 20;
        const y = 18 + ((i * 67) % 170);
        ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.4 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // el mar al fondo, con el reflejo de la luna
      ctx.fillStyle = "#1d2b52";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 52);
      for (let i = 0; i < 24; i++) {
        const x = (i * 71 - (cam * 0.07)) % 880 - 30;
        const y = 258 + ((i * 19) % 38);
        ctx.fillStyle = Math.abs(x - 650) < 90 ? "rgba(255,240,200,.4)" : "rgba(255,255,255,.12)";
        ctx.fillRect(x, y, 14, 2);
      }

      // el Puente de los Suspiros, en silueta
      repetir(ctx, cam, 430, 0.26, (x) => {
        const bx = x + 60, base = 302;
        ctx.fillStyle = "#2c2140";
        ctx.fillRect(bx, base - 8, 150, 10);
        // arco
        ctx.beginPath();
        ctx.moveTo(bx + 30, base + 2);
        ctx.quadraticCurveTo(bx + 75, base - 34, bx + 120, base + 2);
        ctx.lineTo(bx + 120, base + 26); ctx.lineTo(bx + 30, base + 26);
        ctx.closePath(); ctx.fill();
        // barandas
        ctx.fillStyle = "#3d2f56";
        for (let k = 0; k < 10; k++) ctx.fillRect(bx + 6 + k * 15, base - 22, 3, 14);
        ctx.fillRect(bx, base - 24, 150, 3);
        // farolitos
        ctx.fillStyle = "rgba(255,209,120,.9)";
        ctx.beginPath(); ctx.arc(bx + 8, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 142, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      // casonas de colores con murales
      repetir(ctx, cam, 158, 0.48, (x, i) => {
        const alto = 104 + ((i * 47) % 44);
        const cuerpo = ["#e0568f", "#f0a03c", "#4fb0a8", "#8f6fd0"][i % 4];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 16, 334 - alto, 78, alto);
        // teja
        ctx.fillStyle = "#8f3b2c";
        ctx.fillRect(x + 10, 334 - alto - 9, 90, 9);
        // ventanas encendidas
        ctx.fillStyle = "rgba(255,220,150,.85)";
        for (let fy = 334 - alto + 16; fy < 322; fy += 22)
          for (let fx = x + 24; fx < x + 86; fx += 22) ctx.fillRect(fx, fy, 11, 13);
        // mural en la pared
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.beginPath(); ctx.arc(x + 55, 334 - 30, 13, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de foquitos sobre la bajada
      repetir(ctx, cam, 220, 0.72, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 190); ctx.quadraticCurveTo(x + 110, 228, x + 220, 190); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const p = k / 8;
          const fx = x + 220 * p, fy = 190 + Math.sin(p * Math.PI) * 36;
          ctx.fillStyle = ["#ffd166", "#ff8fab", "#8ef2c0", "#9fc4ff"][k % 4];
          ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // luciérnagas tibias flotando entre las casonas
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 + Math.sin(t / 50 + i) * 30) % 880 - 20;
        const y = 120 + ((i * 83) % 230) + Math.cos(t / 38 + i) * 12;
        const brillo = 0.25 + 0.5 * Math.abs(Math.sin(t / 22 + i * 1.7));
        ctx.fillStyle = `rgba(255,214,140,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },
  muelle: {
    nombre: "Chorrillos",
    cielo: [[0, "#1d3a5c"], [0.34, "#4a6c96"], [0.7, "#e8a06a"], [1, "#ffd9a0"]],
    suelo: { cara: "#8a6a48", borde: "#c49a68", tierra: "#4a3826", plataforma: "#5b4630", plataformaBorde: "#e0a03c" },
    acento: "#ffb04a",
    bichos: ["bote", "red", "pelicano"],
    nombresBichos: ["El Bote de Agua Dulce", "La Red de la Caleta", "El Pelícano Importado"],
    jefe: "pescador",
    nombreJefe: "El Pescador del Morro",

    fondo(ctx, cam, t) {
      // el sol saliendo, todavía bajo y anaranjado
      ctx.fillStyle = "rgba(255,214,140,.16)";
      ctx.beginPath(); ctx.arc(178, 206, 76, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,110,.95)";
      ctx.beginPath(); ctx.arc(178, 206, 38, 0, Math.PI * 2); ctx.fill();

      // el Morro Solar en silueta, con la cruz en la cumbre
      repetir(ctx, cam, 620, 0.16, (x) => {
        const bx = x + 380;
        ctx.fillStyle = "#3b4d6b";
        ctx.beginPath();
        ctx.moveTo(bx - 160, 262);
        ctx.lineTo(bx - 44, 148);
        ctx.lineTo(bx + 12, 170);
        ctx.lineTo(bx + 126, 262);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2c3a52";
        ctx.fillRect(bx - 46, 126, 5, 24);
        ctx.fillRect(bx - 54, 134, 21, 4);
      });

      // el mar, con el camino del sol encima
      ctx.fillStyle = "#2f5b78";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 48);
      for (let i = 0; i < 28; i++) {
        const x = (i * 63 - (cam * 0.08)) % 880 - 30;
        const y = 264 + ((i * 23) % 38);
        ctx.fillStyle = Math.abs(x - 178) < 100 ? "rgba(255,206,140,.5)" : "rgba(255,255,255,.13)";
        ctx.fillRect(x, y, 13, 2);
      }

      // botes amarrados, meciéndose con el oleaje
      repetir(ctx, cam, 196, 0.4, (x, i) => {
        const bx = x + 28, mece = Math.sin(t / 26 + i) * 2.5;
        ctx.fillStyle = "#5b4630";
        ctx.fillRect(bx + 20, 246 + mece, 3, 26);
        ctx.fillStyle = "rgba(255,250,240,.9)";
        ctx.beginPath();
        ctx.moveTo(bx + 23, 246 + mece);
        ctx.lineTo(bx + 44, 262 + mece);
        ctx.lineTo(bx + 23, 268 + mece);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = ["#c9553f", "#e0a03c", "#4f8fa8", "#d8d2c4"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, 270 + mece);
        ctx.lineTo(bx + 54, 270 + mece);
        ctx.lineTo(bx + 44, 282 + mece);
        ctx.lineTo(bx + 10, 282 + mece);
        ctx.closePath(); ctx.fill();
      });

      // el muelle de madera, adelante, con las cajas de pescado apiladas encima
      repetir(ctx, cam, 132, 0.66, (x) => {
        ctx.fillStyle = "#6b5236";
        ctx.fillRect(x + 12, 336, 108, 7);
        ctx.fillStyle = "#5a4229";
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 20 + k * 30, 343, 6, 41);
        ctx.fillStyle = "#a8b8c4"; ctx.fillRect(x + 70, 320, 24, 16);
        ctx.fillStyle = "#8a9aa8"; ctx.fillRect(x + 75, 306, 20, 14);
      });

      // pelícanos cruzando en fila, esperando su turno
      repetir(ctx, cam, 340, 0.9, (x, i) => {
        const y = 94 + ((i * 37) % 46) + Math.sin(t / 30 + i) * 5;
        ctx.strokeStyle = "rgba(40,52,70,.55)"; ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          const px = x + k * 28, py = y + k * 9;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px + 7, py - 6, px + 14, py);
          ctx.stroke();
        }
      });
    },

    clima(ctx, t) {
      // salpicadura salada: la reventazón levanta gotitas contra el muelle
      for (let i = 0; i < 22; i++) {
        const ciclo = (t / 2 + i * 17) % 120;
        const x = (i * 137) % 880 - 20;
        const y = 300 - ciclo * 0.9;
        const alfa = Math.max(0, 0.42 - ciclo / 290);
        ctx.fillStyle = `rgba(226,240,250,${alfa.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 3);
      }
    },
  },

  /* =========================================================
     CERCADO DE LIMA — mediodía bajo la panza de burro. El Centro
     Histórico: los balcones de madera de Torre Tagle y Osambela,
     las torres de la Catedral, el cerro San Cristóbal al fondo y
     los toldos del Jirón de la Unión. Acá está Jirón Lampa, la
     calle donde estuvo la banca de Lima, y a la vuelta Ocoña con
     sus cambistas y Azángaro con sus tramitadores.
     ========================================================= */
  centro: {
    nombre: "Cercado de Lima",
    cielo: [[0, "#94a1b5"], [0.4, "#b6c0ca"], [0.76, "#d6d8d5"], [1, "#ece3d1"]],
    suelo: { cara: "#9a9285", borde: "#c4bcab", tierra: "#5e584e", plataforma: "#46301f", plataformaBorde: "#e8b13c" },
    acento: "#e8b13c",
    bichos: ["fajo", "sello", "bono"],
    nombresBichos: ["El Fajo de Ocoña", "El Sello de Azángaro", "El Bono de Jirón Lampa"],
    jefe: "banquero",
    nombreJefe: "El Banquero de Jirón Lampa",

    fondo(ctx, cam, t) {
      // el sol que no termina de romper la panza de burro: se adivina, no se ve
      ctx.fillStyle = "rgba(255,240,196,.16)";
      ctx.beginPath(); ctx.arc(520, 92, 92, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,244,206,.22)";
      ctx.beginPath(); ctx.arc(520, 92, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,248,214,.30)";
      ctx.beginPath(); ctx.arc(520, 92, 28, 0, Math.PI * 2); ctx.fill();

      // el cerro San Cristóbal con sus casitas y la cruz en la cumbre
      repetir(ctx, cam, 620, 0.13, (x) => {
        const bx = x + 300;
        ctx.fillStyle = "#8d93a0";
        ctx.beginPath();
        ctx.moveTo(bx - 210, 296);
        ctx.lineTo(bx - 40, 150);
        ctx.lineTo(bx + 30, 168);
        ctx.lineTo(bx + 190, 296);
        ctx.closePath(); ctx.fill();
        // las casitas trepando el cerro
        ctx.fillStyle = "rgba(210,190,168,.75)";
        for (let k = 0; k < 16; k++) {
          const cx = bx - 170 + k * 22, alto = 168 + Math.abs(k - 7) * 17;
          ctx.fillRect(cx, alto, 15, 11);
        }
        ctx.fillStyle = "#6f7583";                      // la cruz de la cumbre
        ctx.fillRect(bx - 42, 128, 4, 24);
        ctx.fillRect(bx - 50, 136, 20, 4);
      });

      // las torres de la Catedral, con sus campanarios y su reloj
      repetir(ctx, cam, 700, 0.28, (x) => {
        const bx = x + 120, base = 302;
        const torre = (tx) => {
          ctx.fillStyle = "#e0d2b4";
          ctx.fillRect(tx, base - 150, 40, 150);
          ctx.fillStyle = "#7a6a52";                    // el campanario abierto
          ctx.fillRect(tx + 9, base - 132, 22, 26);
          ctx.fillStyle = "#3f4654";                    // el chapitel oscuro
          ctx.beginPath();
          ctx.moveTo(tx - 4, base - 150);
          ctx.lineTo(tx + 20, base - 186);
          ctx.lineTo(tx + 44, base - 150);
          ctx.closePath(); ctx.fill();
          ctx.fillRect(tx + 18, base - 198, 4, 14);
        };
        torre(bx);
        torre(bx + 130);
        // el cuerpo de la iglesia entre las dos torres
        ctx.fillStyle = "#e8dcc0";
        ctx.fillRect(bx + 40, base - 112, 130, 112);
        ctx.fillStyle = "#7a6a52";
        ctx.fillRect(bx + 92, base - 62, 26, 62);       // el portón
        ctx.fillStyle = "rgba(120,105,80,.6)";
        ctx.beginPath(); ctx.arc(bx + 105, base - 86, 15, 0, Math.PI * 2); ctx.fill();
      });

      // la cuadra de casonas con sus balcones de madera: la firma del Centro
      repetir(ctx, cam, 158, 0.5, (x, i) => {
        const bx = x + 10, base = 340, alto = 96 + ((i * 31) % 34);
        const fachadas = ["#e2b56a", "#d9a95c", "#e8c88a", "#cf9f6b", "#ddbe86"];
        ctx.fillStyle = fachadas[i % 5];
        ctx.fillRect(bx, base - alto, 138, alto);
        ctx.fillStyle = "rgba(255,255,255,.22)";        // la cornisa
        ctx.fillRect(bx, base - alto, 138, 5);
        // el balcón de cajón, cerrado, de madera oscura
        ctx.fillStyle = "#5c3d24";
        ctx.fillRect(bx + 16, base - alto + 30, 106, 38);
        ctx.fillStyle = "#7a4a2e";
        ctx.fillRect(bx + 16, base - alto + 30, 106, 5);
        ctx.fillRect(bx + 16, base - alto + 63, 106, 5);
        ctx.fillStyle = "rgba(232,177,60,.55)";         // la celosía
        for (let k = 0; k < 9; k++) ctx.fillRect(bx + 22 + k * 12, base - alto + 38, 6, 22);
        // el zaguán y las tiendas de la vereda
        ctx.fillStyle = "#4d3a28";
        ctx.fillRect(bx + 54, base - 40, 30, 40);
        ctx.fillStyle = "rgba(90,110,130,.45)";
        ctx.fillRect(bx + 16, base - 36, 26, 22);
        ctx.fillRect(bx + 96, base - 36, 26, 22);
      });

      // los toldos y letreros del Jirón de la Unión, ya en la vereda
      repetir(ctx, cam, 118, 0.7, (x, i) => {
        const bx = x + 14, base = 352;
        ctx.fillStyle = ["#c2264a", "#2f6b8f", "#2b6b45", "#c96a1c"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, base - 26);
        ctx.lineTo(bx + 66, base - 26);
        ctx.lineTo(bx + 58, base - 8);
        ctx.lineTo(bx + 8, base - 8);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.35)";
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 6 + k * 20, base - 26, 8, 18);
        ctx.fillStyle = "#e8b13c";                      // el letrero colgado
        ctx.fillRect(bx + 74, base - 30, 24, 10);
      });
    },

    clima(ctx, t) {
      // los papelitos de los tramitadores, dando vueltas en el aire
      for (let i = 0; i < 20; i++) {
        const x = (i * 163 - t * 2.2) % 880 - 20;
        const y = 130 + ((i * 71) % 210) + Math.sin(t / 21 + i) * 14;
        const gira = Math.abs(Math.sin(t / 13 + i * 1.4));
        ctx.fillStyle = `rgba(246,242,228,${(0.30 + 0.35 * gira).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 2 + gira * 5);
      }
    },
  },

  /* =========================================================
     SANTA ANITA — las cuatro de la mañana en el Gran Mercado
     Mayorista. Los galpones larguísimos con su techo de calamina
     y sus focos colgando, los camiones de provincia metidos de
     espaldas en la bahía de carga, las torres de jabas y los
     cerros de Ate todavía en silueta. Acá el que llega con el
     camión más grande deja al resto sin sitio.
     ========================================================= */
  mayorista: {
    nombre: "Santa Anita",
    cielo: [[0, "#16294a"], [0.4, "#365a7d"], [0.78, "#8fa0a6"], [1, "#cfc4a8"]],
    suelo: { cara: "#7d7a72", borde: "#a8a49a", tierra: "#4a4740", plataforma: "#6b3f1c", plataformaBorde: "#ffd166" },
    acento: "#ffd166",

    bichos: ["jaba", "balanza", "saco"],
    nombresBichos: ["La Jaba del Movimiento", "La Balanza de la Tasa", "El Saco sin Destino"],
    jefe: "camion",
    nombreJefe: "El Camión del Déficit",

    fondo(ctx, cam, t) {
      // todavía no amanece: el cielo apenas se aclara por el este
      const alba = ctx.createLinearGradient(0, 190, 0, 300);
      alba.addColorStop(0, "rgba(255,206,130,0)");
      alba.addColorStop(1, "rgba(255,206,130,.16)");
      ctx.fillStyle = alba;
      ctx.fillRect(0, 190, CFG.ANCHO_VISTA, 110);

      // los cerros de Ate, en silueta
      repetir(ctx, cam, 560, 0.12, (x) => {
        ctx.fillStyle = "#26364f";
        ctx.beginPath();
        ctx.moveTo(x - 80, 292);
        ctx.quadraticCurveTo(x + 140, 168, x + 340, 292);
        ctx.closePath(); ctx.fill();
      });

      // los galpones del mercado, larguísimos, con techo de calamina
      repetir(ctx, cam, 300, 0.34, (x, i) => {
        const bx = x + 20, base = 316, alto = 74 + ((i * 23) % 18);
        ctx.fillStyle = ["#4a5566", "#54606f", "#455063"][i % 3];
        ctx.fillRect(bx, base - alto, 250, alto);
        // el techo a dos aguas, bien bajito
        ctx.fillStyle = "#39424f";
        ctx.beginPath();
        ctx.moveTo(bx - 10, base - alto);
        ctx.lineTo(bx + 125, base - alto - 26);
        ctx.lineTo(bx + 260, base - alto);
        ctx.closePath(); ctx.fill();
        // los portones abiertos del galpón, iluminados por dentro
        ctx.fillStyle = "rgba(255,206,120,.5)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 22 + k * 60, base - 46, 38, 46);
      });

      // la guirnalda de focos pelados que cruza los pasillos
      repetir(ctx, cam, 190, 0.5, (x) => {
        ctx.strokeStyle = "rgba(60,66,78,.7)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 214); ctx.quadraticCurveTo(x + 95, 240, x + 190, 214); ctx.stroke();
        for (let k = 1; k < 6; k++) {
          const p = k / 6, px = x + 190 * p, py = 214 + Math.sin(p * Math.PI) * 26;
          const brillo = 0.55 + 0.3 * Math.abs(Math.sin(t / 34 + k));
          ctx.fillStyle = `rgba(255,226,150,${brillo.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(px, py + 4, 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(255,226,150,.14)";
          ctx.beginPath(); ctx.arc(px, py + 4, 11, 0, Math.PI * 2); ctx.fill();
        }
      });

      // los camiones de provincia, metidos de espaldas en la bahía de carga
      repetir(ctx, cam, 226, 0.62, (x, i) => {
        const bx = x + 16, base = 340;
        ctx.fillStyle = ["#8a6a48", "#6b7a8a", "#8a5c48"][i % 3];
        ctx.fillRect(bx, base - 52, 104, 52);             // la tolva
        ctx.fillStyle = "#e0562f";
        ctx.fillRect(bx, base - 34, 104, 7);              // la franja
        ctx.fillStyle = ["#2f6b8f", "#c2264a", "#3f7d5c"][i % 3];
        ctx.fillRect(bx + 104, base - 40, 34, 40);        // la cabina
        ctx.fillStyle = "rgba(189,232,255,.55)";
        ctx.fillRect(bx + 112, base - 34, 18, 14);        // la ventana
        ctx.fillStyle = "#1c1c26";                        // las llantas
        for (const lx of [bx + 16, bx + 62, bx + 116]) {
          ctx.beginPath(); ctx.arc(lx, base, 8, 0, Math.PI * 2); ctx.fill();
        }
      });

      // las torres de jabas apiladas en la vereda
      repetir(ctx, cam, 104, 0.8, (x, i) => {
        const bx = x + 10, base = 352, pisos = 3 + (i % 3);
        for (let k = 0; k < pisos; k++) {
          ctx.fillStyle = ["#3f8fc4", "#e0562f", "#4fb0a8", "#e8c15a"][(i + k) % 4];
          ctx.fillRect(bx, base - (k + 1) * 13, 40, 12);
          ctx.fillStyle = "rgba(0,0,0,.22)";
          ctx.fillRect(bx, base - (k + 1) * 13 + 9, 40, 3);
        }
      });
    },

    clima(ctx, t) {
      // el vaho frío de la madrugada, bajito, entre los pasillos
      for (let i = 0; i < 14; i++) {
        const x = (i * 197 - t * 0.9) % 900 - 40;
        const y = 236 + ((i * 43) % 90) + Math.sin(t / 44 + i) * 5;
        ctx.fillStyle = `rgba(206,222,236,${(0.05 + 0.05 * Math.abs(Math.sin(t / 50 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 120, 12);
      }
    },
  },

  /* =========================================================
     SAN BORJA — la tarde en la alameda. Acá está el MEF y acá se
     levanta la Torre del Banco de la Nación, la más alta del
     Estado peruano; enfrente, la reja verde del Pentagonito y las
     ciclovías rojas que le dieron fama al distrito. Es el barrio
     donde se firman las medidas que después caen en la práctica.
     ========================================================= */
  alameda: {
    nombre: "San Borja",
    cielo: [[0, "#3f7fbf"], [0.45, "#79aed6"], [0.8, "#cfe0e8"], [1, "#e8e2d2"]],
    suelo: { cara: "#b8b4a8", borde: "#d8d4c8", tierra: "#6b675e", plataforma: "#46566e", plataformaBorde: "#ffd166" },
    acento: "#c2264a",

    bichos: ["expediente", "bicicleta", "candado"],
    nombresBichos: ["El Expediente sin Ahorro Público", "La Bicicleta de Ida y Vuelta", "El Candado del Tipo de Cambio"],
    jefe: "ministro",
    nombreJefe: "El Ministro de la Torre",

    fondo(ctx, cam, t) {
      // sol de la tarde, alto y limpio
      ctx.fillStyle = "rgba(255,246,214,.22)";
      ctx.beginPath(); ctx.arc(672, 78, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,230,.95)";
      ctx.beginPath(); ctx.arc(672, 78, 28, 0, Math.PI * 2); ctx.fill();

      // la Torre del Banco de la Nación, el hito que se ve desde toda la avenida
      repetir(ctx, cam, 820, 0.2, (x) => {
        const bx = x + 300, base = 306, alto = 216;
        ctx.fillStyle = "#5f708a";
        ctx.fillRect(bx, base - alto, 68, alto);
        ctx.fillStyle = "#7c8ea8";                       // el canto iluminado
        ctx.fillRect(bx + 54, base - alto, 14, alto);
        // las bandas de ventanas, piso por piso
        ctx.fillStyle = "rgba(196,226,244,.55)";
        for (let y = base - alto + 14; y < base - 24; y += 12) ctx.fillRect(bx + 7, y, 42, 7);
        // el remate y la antena
        ctx.fillStyle = "#46566e";
        ctx.fillRect(bx - 6, base - alto - 10, 80, 12);
        ctx.fillStyle = "#9aa0a6";
        ctx.fillRect(bx + 32, base - alto - 42, 3, 32);
      });

      // los bloques bajos y anchos del barrio, con sus azoteas
      repetir(ctx, cam, 214, 0.38, (x, i) => {
        const bx = x + 16, base = 312, alto = 78 + ((i * 27) % 40);
        ctx.fillStyle = ["#dcd6c8", "#cfd6dc", "#e2d8c4", "#d2ccc0"][i % 4];
        ctx.fillRect(bx, base - alto, 148, alto);
        ctx.fillStyle = "rgba(0,0,0,.14)";
        ctx.fillRect(bx, base - alto, 148, 5);
        ctx.fillStyle = "rgba(96,132,158,.45)";
        for (let fy = base - alto + 16; fy < base - 16; fy += 20)
          for (let fx = bx + 12; fx < bx + 136; fx += 22) ctx.fillRect(fx, fy, 13, 12);
      });

      // la reja verde del Pentagonito con los árboles asomando por encima
      repetir(ctx, cam, 168, 0.56, (x, i) => {
        const bx = x + 10, base = 340;
        ctx.fillStyle = i % 2 ? "#3f8f55" : "#4fa363";
        ctx.beginPath(); ctx.arc(bx + 36, base - 54, 26, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 112, base - 48, 21, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#6b5535";
        ctx.fillRect(bx + 33, base - 40, 6, 40);
        ctx.fillRect(bx + 109, base - 34, 6, 34);
        ctx.strokeStyle = "rgba(58,110,72,.8)"; ctx.lineWidth = 2;   // la reja
        ctx.beginPath();
        for (let rx = bx; rx < bx + 160; rx += 9) { ctx.moveTo(rx, base - 26); ctx.lineTo(rx, base); }
        ctx.moveTo(bx, base - 24); ctx.lineTo(bx + 160, base - 24);
        ctx.stroke();
      });

      // la ciclovía roja de la alameda, con sus bancas y sus postes
      repetir(ctx, cam, 132, 0.78, (x, i) => {
        const bx = x + 8, base = 356;
        ctx.fillStyle = "#a3243f";
        ctx.fillRect(bx, base - 6, 124, 6);
        ctx.fillStyle = "rgba(255,255,255,.6)";                      // la línea discontinua
        for (let lx = bx + 6; lx < bx + 118; lx += 22) ctx.fillRect(lx, base - 4, 11, 2);
        if (i % 2 === 0) {                                           // la banca
          ctx.fillStyle = "#8a6a48";
          ctx.fillRect(bx + 20, base - 24, 40, 5);
          ctx.fillRect(bx + 20, base - 34, 40, 5);
          ctx.fillStyle = "#5c5c66";
          ctx.fillRect(bx + 23, base - 20, 4, 14); ctx.fillRect(bx + 53, base - 20, 4, 14);
        } else {                                                     // el poste de luz
          ctx.fillStyle = "#9aa0a6";
          ctx.fillRect(bx + 74, base - 58, 3, 58);
          ctx.fillStyle = "#e8e2d2";
          ctx.fillRect(bx + 68, base - 62, 15, 6);
        }
      });
    },

    clima(ctx, t) {
      // el destello del sol de la tarde rebotando en los vidrios
      for (let i = 0; i < 18; i++) {
        const x = (i * 173 - t * 1.1) % 880 - 20;
        const y = 90 + ((i * 79) % 220) + Math.sin(t / 40 + i) * 8;
        ctx.fillStyle = `rgba(255,250,224,${(0.10 + 0.18 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 4);
      }
    },
  },

  /* =========================================================
     LA PUNTA — mediodía en el malecón. El distrito más chico del
     país es una lengua de tierra con mar de los dos lados: acá se
     acaba el Perú y empieza el resto del mundo. Al frente, la isla
     San Lorenzo; al costado, las casonas republicanas de colores
     con sus miradores, los veleros del Club de Regatas y, más allá,
     los barcos entrando y saliendo del puerto.
     ========================================================= */
  punta: {
    nombre: "La Punta",
    cielo: [[0, "#2f7fc4"], [0.42, "#79b6dc"], [0.78, "#c4dce4"], [1, "#e4e0cc"]],
    suelo: { cara: "#c4bca8", borde: "#e4dcc4", tierra: "#7a7263", plataforma: "#2b4a6b", plataformaBorde: "#ffd166" },
    acento: "#2f6b8f",

    bichos: ["brujula", "vela", "caracola"],
    nombresBichos: ["La Brújula Volteada", "La Vela en Contra", "La Caracola de un Solo Lado"],
    jefe: "capitan",
    nombreJefe: "El Capitán de la Punta",

    fondo(ctx, cam, t) {
      // sol de mediodía rebotando en el agua
      ctx.fillStyle = "rgba(255,250,220,.24)";
      ctx.beginPath(); ctx.arc(596, 70, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,236,.95)";
      ctx.beginPath(); ctx.arc(596, 70, 27, 0, Math.PI * 2); ctx.fill();

      // la isla San Lorenzo, larguísima, cerrando el horizonte
      repetir(ctx, cam, 900, 0.1, (x) => {
        const bx = x + 60;
        ctx.fillStyle = "#6f88a0";
        ctx.beginPath();
        ctx.moveTo(bx - 40, 238);
        ctx.lineTo(bx + 90, 190);
        ctx.lineTo(bx + 240, 202);
        ctx.lineTo(bx + 430, 172);
        ctx.lineTo(bx + 610, 212);
        ctx.lineTo(bx + 760, 238);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.10)";
        ctx.beginPath();
        ctx.moveTo(bx + 430, 172); ctx.lineTo(bx + 610, 212); ctx.lineTo(bx + 470, 238);
        ctx.closePath(); ctx.fill();
      });

      // el mar, con el brillo del sol encima
      ctx.fillStyle = "#2f6b96";
      ctx.fillRect(0, 238, CFG.ANCHO_VISTA, 46);
      for (let i = 0; i < 30; i++) {
        const x = (i * 59 - (cam * 0.07)) % 880 - 30;
        const y = 244 + ((i * 19) % 36);
        ctx.fillStyle = Math.abs(x - 596) < 110 ? "rgba(255,248,206,.42)" : "rgba(255,255,255,.14)";
        ctx.fillRect(x, y, 14, 2);
      }

      // los barcos del puerto, entrando y saliendo por el horizonte
      repetir(ctx, cam, 430, 0.18, (x, i) => {
        const bx = x + 70, by = 226 + (i % 2) * 8;
        ctx.fillStyle = "#3a4a5e";
        ctx.fillRect(bx, by, 88, 13);
        ctx.fillRect(bx + 58, by - 14, 22, 14);
        ctx.fillStyle = ["#c2264a", "#3f8f55", "#e8b13c"][i % 3];   // los contenedores en cubierta
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 6 + k * 10, by - 8, 8, 8);
      });

      // los veleros del Club de Regatas, meciéndose cerca de la orilla
      repetir(ctx, cam, 214, 0.4, (x, i) => {
        const bx = x + 40, mece = Math.sin(t / 28 + i) * 2.5;
        ctx.fillStyle = "#5c4632";
        ctx.fillRect(bx + 18, 240 + mece, 3, 28);
        ctx.fillStyle = "rgba(255,252,245,.95)";
        ctx.beginPath();
        ctx.moveTo(bx + 21, 240 + mece);
        ctx.lineTo(bx + 42, 264 + mece);
        ctx.lineTo(bx + 21, 268 + mece);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e8e2d2";
        ctx.fillRect(bx + 6, 268 + mece, 34, 6);
      });

      // las casonas republicanas del malecón, con sus miradores de madera
      repetir(ctx, cam, 206, 0.54, (x, i) => {
        const bx = x + 12, base = 336, alto = 56 + ((i * 29) % 22);
        const fachadas = ["#e8dcc0", "#cfe0e4", "#f0d8c4", "#d8e4d0", "#e4d0dc"];
        ctx.fillStyle = fachadas[i % 5];
        ctx.fillRect(bx, base - alto, 132, alto);
        ctx.fillStyle = "rgba(0,0,0,.14)";                 // la cornisa
        ctx.fillRect(bx, base - alto, 132, 5);
        // el mirador de madera, en volado sobre la vereda
        ctx.fillStyle = "#7a4a2e";
        ctx.fillRect(bx + 22, base - alto + 26, 88, 34);
        ctx.fillStyle = "rgba(189,232,255,.6)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 28 + k * 21, base - alto + 32, 14, 22);
        // el zaguán y las ventanitas
        ctx.fillStyle = "#5c4632";
        ctx.fillRect(bx + 54, base - 34, 26, 34);
        ctx.fillStyle = "rgba(120,150,170,.4)";
        ctx.fillRect(bx + 16, base - 30, 24, 20);
        ctx.fillRect(bx + 92, base - 30, 24, 20);
      });

      // la baranda blanca del malecón, ya en primer plano
      repetir(ctx, cam, 96, 0.8, (x) => {
        const base = 356;
        ctx.fillStyle = "#f2f6ff";
        ctx.fillRect(x, base - 26, 96, 4);
        ctx.fillRect(x, base - 14, 96, 3);
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 6 + k * 24, base - 26, 5, 26);
      });
    },

    clima(ctx, t) {
      // la brisa salada: gotitas finas que cruzan de costado
      for (let i = 0; i < 22; i++) {
        const x = (i * 151 - t * 2.4) % 880 - 20;
        const y = 120 + ((i * 67) % 210) + Math.sin(t / 24 + i) * 8;
        ctx.fillStyle = `rgba(226,244,255,${(0.12 + 0.18 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 7, 2);
      }
    },
  },

  /* =========================================================
     SURQUILLO — media mañana en el Mercado N° 1. Al frente, del
     otro lado de la Vía Expresa, se levantan las torres de
     Miraflores: el mismo producto, dos precios, una cuadra de por
     medio. No hay mejor sitio en Lima para discutir la ley de un
     solo precio y el mercado donde se fija el tipo de cambio.
     ========================================================= */
  mercado: {
    nombre: "Surquillo",
    cielo: [[0, "#5fa8dc"], [0.45, "#98c9e4"], [0.8, "#d8e2e0"], [1, "#ece0c8"]],
    suelo: { cara: "#a8a094", borde: "#ccc4b4", tierra: "#5e574c", plataforma: "#3a4a5e", plataformaBorde: "#ffd166" },
    acento: "#e0562f",

    bichos: ["pizarra", "canasta", "palta"],
    nombresBichos: ["La Pizarra de la Semana Pasada", "La Canasta de Dos Monedas", "La Palta al Revés"],
    jefe: "caserita",
    nombreJefe: "La Casera de los Dos Precios",

    fondo(ctx, cam, t) {
      // el sol de media mañana
      ctx.fillStyle = "rgba(255,246,214,.22)";
      ctx.beginPath(); ctx.arc(178, 76, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,230,.94)";
      ctx.beginPath(); ctx.arc(178, 76, 26, 0, Math.PI * 2); ctx.fill();

      // las torres de Miraflores al otro lado de la vía: el otro nivel de precios
      repetir(ctx, cam, 236, 0.16, (x, i) => {
        const bx = x + 26, base = 268, alto = 118 + ((i * 41) % 76);
        ctx.fillStyle = ["#9fb2c4", "#aebdc9", "#93a7bc"][i % 3];
        ctx.fillRect(bx, base - alto, 74, alto);
        ctx.fillStyle = "rgba(226,240,250,.45)";
        for (let fy = base - alto + 12; fy < base - 12; fy += 16)
          ctx.fillRect(bx + 8, fy, 58, 7);
        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.fillRect(bx, base - alto, 74, 4);
      });

      // la Vía Expresa hundida, con los carros pasando
      ctx.fillStyle = "#7d7a72";
      ctx.fillRect(0, 268, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#5e574c";
      ctx.fillRect(0, 268, CFG.ANCHO_VISTA, 4);
      ctx.fillStyle = "rgba(255,255,255,.45)";
      for (let i = 0; i < 26; i++) {
        const x = (i * 62 - (cam * 0.5)) % 880 - 30;
        ctx.fillRect(x, 282, 22, 2);
      }
      repetir(ctx, cam, 158, 0.62, (x, i) => {
        const bx = x + 20, base = 280;
        ctx.fillStyle = ["#c2264a", "#f2f6ff", "#2f6b8f", "#e8b13c"][i % 4];
        ctx.fillRect(bx, base - 12, 42, 10);
        ctx.fillRect(bx + 9, base - 18, 22, 7);
        ctx.fillStyle = "#2e2418";
        ctx.fillRect(bx + 5, base - 3, 7, 4); ctx.fillRect(bx + 30, base - 3, 7, 4);
      });

      // la fachada larga del Mercado N° 1, con su letrero
      repetir(ctx, cam, 268, 0.44, (x, i) => {
        const bx = x + 14, base = 330, alto = 44;
        ctx.fillStyle = "#e0d4bc";
        ctx.fillRect(bx, base - alto, 230, alto);
        ctx.fillStyle = "#c9bda0";
        ctx.fillRect(bx, base - alto, 230, 6);
        ctx.fillStyle = "#2f7d5c";                       // el letrero verde del mercado
        ctx.fillRect(bx + 34, base - alto + 12, 162, 18);
        ctx.fillStyle = "rgba(255,255,255,.7)";
        for (let k = 0; k < 7; k++) ctx.fillRect(bx + 44 + k * 22, base - alto + 18, 12, 6);
        ctx.fillStyle = "#5e574c";                       // los portones de entrada
        ctx.fillRect(bx + 24, base - 18, 34, 18);
        ctx.fillRect(bx + 172, base - 18, 34, 18);
      });

      // los puestos de la calle: toldo a rayas y torres de cajones de fruta
      repetir(ctx, cam, 124, 0.76, (x, i) => {
        const bx = x + 10, base = 356;
        ctx.fillStyle = "#8a8a90";                        // los parantes
        ctx.fillRect(bx + 2, base - 40, 3, 40);
        ctx.fillRect(bx + 84, base - 40, 3, 40);
        for (let k = 0; k < 6; k++) {                     // el toldo a rayas
          ctx.fillStyle = k % 2 ? "#e0562f" : "#f2f6ff";
          ctx.fillRect(bx + k * 15, base - 48, 15, 11);
        }
        ctx.fillStyle = "#b5813f";                        // el mostrador
        ctx.fillRect(bx, base - 20, 90, 6);
        const fruta = ["#e0562f", "#4f7d3a", "#e8b13c", "#c2264a"];
        for (let k = 0; k < 4; k++) {                     // los cajones apilados
          ctx.fillStyle = "#a8763f";
          ctx.fillRect(bx + 6 + (k % 2) * 46, base - 14 + Math.floor(k / 2) * 8, 38, 8);
          ctx.fillStyle = fruta[(i + k) % 4];
          ctx.fillRect(bx + 9 + (k % 2) * 46, base - 16 + Math.floor(k / 2) * 8, 32, 3);
        }
      });
    },

    clima(ctx, t) {
      // el polvillo dorado que levanta el trajín del mercado
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 - t * 1.3) % 880 - 20;
        const y = 130 + ((i * 71) % 210) + Math.sin(t / 28 + i) * 10;
        ctx.fillStyle = `rgba(255,236,190,${(0.10 + 0.16 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     EL AGUSTINO — el terminal de Yerbateros al caer la tarde, con
     los fluorescentes ya prendidos. Los buses interprovinciales
     esperando en fila, los andenes numerados y, arriba de todo,
     el tablero de destinos. Acá lo único que importa es subirte
     al bus correcto: con cuatro rutas distintas, equivocarte de
     andén te deja en otro departamento.
     ========================================================= */
  terminal: {
    nombre: "El Agustino",
    cielo: [[0, "#243a63"], [0.4, "#5b6d96"], [0.74, "#c98a6e"], [1, "#eabf92"]],
    suelo: { cara: "#6f6a62", borde: "#9c968a", tierra: "#453f39", plataforma: "#2f7d6b", plataformaBorde: "#ffd166" },
    acento: "#e8c15a",

    bichos: ["maleta", "letrero", "timon"],
    nombresBichos: ["La Maleta del Andén Equivocado", "El Letrero de Largo Plazo", "El Timón que Desplaza"],
    jefe: "chofer",
    nombreJefe: "El Chofer del Crowding Out",

    fondo(ctx, cam, t) {
      // el último sol de la tarde, bajo y anaranjado
      ctx.fillStyle = "rgba(255,206,140,.20)";
      ctx.beginPath(); ctx.arc(120, 226, 74, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,120,.85)";
      ctx.beginPath(); ctx.arc(120, 226, 30, 0, Math.PI * 2); ctx.fill();

      // los cerros de El Agustino en silueta, ya sin detalle
      repetir(ctx, cam, 520, 0.12, (x) => {
        ctx.fillStyle = "#3f4a63";
        ctx.beginPath();
        ctx.moveTo(x - 100, 268);
        ctx.quadraticCurveTo(x + 120, 168, x + 340, 268);
        ctx.closePath(); ctx.fill();
      });

      // los almacenes largos del fondo, con sus portones cerrados
      repetir(ctx, cam, 244, 0.28, (x, i) => {
        const bx = x + 16, base = 288, alto = 52 + ((i * 29) % 20);
        ctx.fillStyle = ["#4e5568", "#585f70", "#474e60"][i % 3];
        ctx.fillRect(bx, base - alto, 190, alto);
        ctx.fillStyle = "#3a4053";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 14 + k * 44, base - 26, 32, 26);
      });

      // EL TABLERO DE DESTINOS: cuatro rutas, y hay que elegir bien
      repetir(ctx, cam, 620, 0.36, (x) => {
        const bx = x + 90, base = 262;
        ctx.fillStyle = "#5c5c66";
        ctx.fillRect(bx + 12, base, 5, 34); ctx.fillRect(bx + 148, base, 5, 34);
        ctx.fillStyle = "#1c2440";
        ctx.fillRect(bx, base - 62, 166, 64);
        ctx.fillStyle = "#3b3550";
        ctx.fillRect(bx, base - 62, 166, 5);
        for (let k = 0; k < 4; k++) {                       // las cuatro filas del tablero
          const fy = base - 54 + k * 13;
          ctx.fillStyle = "#e8c15a";
          ctx.fillRect(bx + 9, fy, 62, 6);
          ctx.fillStyle = "rgba(232,193,90,.45)";
          ctx.fillRect(bx + 96, fy, 34, 6);
        }
      });

      // el techo largo del terminal, con sus fluorescentes encendidos
      const yTecho = 292;
      ctx.fillStyle = "#6a7183";
      ctx.fillRect(0, yTecho, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#828a9c";
      ctx.fillRect(0, yTecho, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 132, 0.54, (x, i) => {
        ctx.fillStyle = "#5c626f";                          // las columnas del techo
        ctx.fillRect(x + 60, yTecho + 12, 7, 62);
        // el tubo fluorescente y su halo
        const brillo = 0.75 + 0.2 * Math.abs(Math.sin(t / 40 + i));
        ctx.fillStyle = `rgba(226,240,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x + 18, yTecho + 14, 84, 4);
        ctx.fillStyle = "rgba(200,226,255,.12)";
        ctx.fillRect(x + 10, yTecho + 10, 100, 22);
        // el número del andén, colgado
        ctx.fillStyle = "#e8c15a";
        ctx.fillRect(x + 52, yTecho + 22, 22, 12);
      });

      // los buses interprovinciales esperando en fila, de perfil
      repetir(ctx, cam, 214, 0.7, (x, i) => {
        const bx = x + 12, base = 356;
        const cols = ["#c2264a", "#2f6b8f", "#3f8f55", "#e8823c"];
        ctx.fillStyle = "#e8e2d2";
        ctx.fillRect(bx, base - 46, 168, 46);
        ctx.fillStyle = cols[i % 4];                        // la franja del bus
        ctx.fillRect(bx, base - 28, 168, 9);
        ctx.fillStyle = "rgba(120,160,190,.55)";            // las ventanas
        for (let k = 0; k < 7; k++) ctx.fillRect(bx + 10 + k * 21, base - 42, 15, 11);
        ctx.fillStyle = "#e8c15a";                          // el letrero de destino
        ctx.fillRect(bx + 118, base - 54, 44, 9);
        ctx.fillStyle = "#1c1c26";                          // las llantas
        for (const lx of [bx + 30, bx + 122, bx + 146]) {
          ctx.beginPath(); ctx.arc(lx, base, 9, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // los bichitos dando vueltas alrededor de los fluorescentes
      for (let i = 0; i < 24; i++) {
        const x = (i * 137 + Math.sin(t / 12 + i) * 26) % 880 - 20;
        const y = 200 + ((i * 53) % 110) + Math.cos(t / 15 + i * 1.3) * 9;
        ctx.fillStyle = `rgba(240,232,200,${(0.16 + 0.22 * Math.abs(Math.sin(t / 9 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     VENTANILLA — atardecer sobre la refinería de La Pampilla. Los
     tanques cilíndricos alineados como una caja de ahorros a cielo
     abierto, las torres de destilación con su llamita encendida,
     las tuberías cruzando el patio y, al fondo, el muelle con el
     buque descargando. Todo lo que entra y sale del país pasa por
     acá, y lo que queda guardado son las reservas.
     ========================================================= */
  refineria: {
    nombre: "Ventanilla",
    cielo: [[0, "#243d63"], [0.4, "#5f6f96"], [0.74, "#d4906a"], [1, "#f2c896"]],
    suelo: { cara: "#7d7a74", borde: "#a8a49c", tierra: "#4a4744", plataforma: "#2f6b8f", plataformaBorde: "#ffd166" },
    acento: "#ff8c1a",

    bichos: ["tanque", "valvula", "barril"],
    nombresBichos: ["El Tanque que No Varía", "La Válvula de un Solo Flujo", "El Barril del Corto Plazo"],
    jefe: "ingeniero",
    nombreJefe: "El Ingeniero del Signo Cambiado",

    fondo(ctx, cam, t) {
      // el sol metiéndose al mar, ya bajo
      ctx.fillStyle = "rgba(255,196,120,.24)";
      ctx.beginPath(); ctx.arc(150, 236, 82, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,180,96,.92)";
      ctx.beginPath(); ctx.arc(150, 236, 34, 0, Math.PI * 2); ctx.fill();

      // el mar al fondo, con el camino del sol encima
      ctx.fillStyle = "#2a4a68";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 34);
      for (let i = 0; i < 30; i++) {
        const x = (i * 59 - (cam * 0.06)) % 880 - 30;
        const y = 256 + ((i * 17) % 26);
        ctx.fillStyle = Math.abs(x - 150) < 110 ? "rgba(255,196,120,.45)" : "rgba(255,255,255,.12)";
        ctx.fillRect(x, y, 13, 2);
      }

      // el muelle con el buque tanquero descargando
      repetir(ctx, cam, 620, 0.2, (x) => {
        const bx = x + 300, base = 262;
        ctx.fillStyle = "#3a4655";
        ctx.fillRect(bx, base - 16, 150, 16);
        ctx.fillRect(bx + 96, base - 34, 34, 18);
        ctx.fillStyle = "#c2264a";
        ctx.fillRect(bx, base - 20, 150, 5);
        ctx.fillStyle = "#8a929c";                          // el brazo de carga del muelle
        ctx.fillRect(bx + 150, base - 6, 60, 5);
        ctx.fillRect(bx + 206, base - 30, 5, 30);
      });

      // LAS TORRES DE DESTILACIÓN, con su llamita encendida arriba
      repetir(ctx, cam, 286, 0.34, (x, i) => {
        const bx = x + 40, base = 302, alto = 116 + ((i * 37) % 34);
        ctx.fillStyle = "#8d939c";
        ctx.fillRect(bx, base - alto, 26, alto);
        ctx.fillStyle = "#a4aab4";
        ctx.fillRect(bx + 18, base - alto, 8, alto);
        for (let k = 1; k < 5; k++) {                       // los anillos de la torre
          ctx.fillStyle = "#6d737c";
          ctx.fillRect(bx - 3, base - alto + (alto / 5) * k, 32, 4);
        }
        // la antorcha y su llama
        ctx.fillStyle = "#7c828c";
        ctx.fillRect(bx + 58, base - alto - 16, 6, alto + 16);
        const parpadeo = 0.6 + 0.35 * Math.abs(Math.sin(t / 7 + i));
        ctx.fillStyle = `rgba(255,150,50,${parpadeo.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(bx + 55, base - alto - 16);
        ctx.lineTo(bx + 61, base - alto - 36 - parpadeo * 8);
        ctx.lineTo(bx + 67, base - alto - 16);
        ctx.closePath(); ctx.fill();
      });

      // LOS TANQUES DE RESERVA, alineados como una caja de ahorros a cielo abierto
      repetir(ctx, cam, 168, 0.54, (x, i) => {
        const bx = x + 14, base = 336, alto = 54 + ((i * 23) % 16);
        ctx.fillStyle = "#cfd6dc";
        ctx.fillRect(bx, base - alto, 92, alto);
        ctx.fillStyle = "#e4eaee";                          // la tapa abombada
        ctx.beginPath();
        ctx.ellipse(bx + 46, base - alto, 46, 9, 0, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#a8b0b8";                          // los aros del tanque
        ctx.fillRect(bx, base - alto + 18, 92, 4);
        ctx.fillRect(bx, base - alto + 38, 92, 4);
        ctx.fillStyle = "#6d737c";                          // la escalerita lateral
        ctx.fillRect(bx + 86, base - alto, 3, alto);
        ctx.fillStyle = "#8a929c";
        ctx.fillRect(bx, base - 6, 92, 6);
      });

      // las tuberías cruzando el patio, ya en primer plano
      repetir(ctx, cam, 96, 0.78, (x) => {
        const base = 356;
        ctx.fillStyle = "#8a929c";
        ctx.fillRect(x, base - 22, 96, 7);
        ctx.fillStyle = "#6d737c";
        ctx.fillRect(x, base - 16, 96, 3);
        ctx.fillRect(x + 20, base - 15, 6, 15);
        ctx.fillRect(x + 68, base - 15, 6, 15);
        ctx.fillStyle = "#ff8c1a";                          // la marca naranja de la línea
        ctx.fillRect(x + 40, base - 22, 16, 7);
      });
    },

    clima(ctx, t) {
      // el vapor tibio que sueltan las torres al anochecer
      for (let i = 0; i < 16; i++) {
        const x = (i * 179 - t * 1.2) % 880 - 20;
        const y = 130 + ((i * 71) % 170) + Math.sin(t / 34 + i) * 8;
        ctx.fillStyle = `rgba(226,232,238,${(0.07 + 0.10 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(x, y, 9 + (i % 3) * 4, 0, Math.PI * 2); ctx.fill();
      }
    },
  },
  /* =========================================================
     CUSCO — el Qosqo a mediodía, con ese azul que solo se ve a
     3 400 metros. Los apus nevados al fondo, los andenes bajando
     por el cerro, los tejados rojos escalonados y, abajo, los
     portales de la plaza sobre el muro inca que no lleva mezcla:
     si una piedra no encaja, la pared no para. Igualito que las
     identidades de este curso.
     ========================================================= */
  qosqo: {
    nombre: "Cusco",
    cielo: [[0, "#1a5fa8"], [0.38, "#4f95cc"], [0.72, "#a8cadc"], [1, "#dcd8c4"]],
    suelo: { cara: "#8a8278", borde: "#b0a898", tierra: "#4a443c", plataforma: "#5e4a2e", plataformaBorde: "#e8c15a" },
    acento: "#e8c15a",

    bichos: ["chakana", "piedra", "qero"],
    nombresBichos: ["La Chakana Descuadrada", "La Piedra que no Encaja", "El Qero que se Llena Dos Veces"],
    jefe: "guia",
    nombreJefe: "El Guía de la Plaza",

    fondo(ctx, cam, t) {
      // el sol de la sierra, chiquito y filudo
      ctx.fillStyle = "rgba(255,250,222,.24)";
      ctx.beginPath(); ctx.arc(150, 62, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,236,.98)";
      ctx.beginPath(); ctx.arc(150, 62, 24, 0, Math.PI * 2); ctx.fill();

      // LOS APUS NEVADOS, bien al fondo
      repetir(ctx, cam, 560, 0.1, (x, i) => {
        const bx = x + 60, base = 286, alto = 148 + ((i * 43) % 36);
        ctx.fillStyle = "#6e7f96";
        ctx.beginPath();
        ctx.moveTo(bx - 140, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 150, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#eef2f6";                          // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 34, base - alto + 36);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 36, base - alto + 36);
        ctx.lineTo(bx + 16, base - alto + 28);
        ctx.lineTo(bx + 2, base - alto + 40);
        ctx.lineTo(bx - 14, base - alto + 26);
        ctx.closePath(); ctx.fill();
      });

      // LOS ANDENES bajando por el cerro, escalón por escalón
      repetir(ctx, cam, 300, 0.2, (x, i) => {
        const bx = x + 20, base = 300;
        for (let k = 0; k < 6; k++) {
          const ancho = 220 - k * 26, alto = 13;
          ctx.fillStyle = k % 2 ? "#7f8a5e" : "#8e9a68";
          ctx.fillRect(bx + k * 13, base - (k + 1) * alto, ancho, alto);
          ctx.fillStyle = "rgba(90,84,66,.55)";             // el muro de contención
          ctx.fillRect(bx + k * 13, base - (k + 1) * alto + alto - 3, ancho, 3);
        }
      });

      // LOS TEJADOS ROJOS de la ciudad, trepando el cerro
      repetir(ctx, cam, 96, 0.38, (x, i) => {
        const alto = 34 + ((i * 23) % 30), bx = x + 6, base = 330;
        ctx.fillStyle = ["#e2d6bc", "#d8ccb0", "#e8dcc2", "#d0c4a8"][i % 4];
        ctx.fillRect(bx, base - alto, 76, alto);
        ctx.fillStyle = "#a8402c";                          // el techo de teja
        ctx.beginPath();
        ctx.moveTo(bx - 7, base - alto);
        ctx.lineTo(bx + 38, base - alto - 15);
        ctx.lineTo(bx + 83, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(60,50,40,.35)";               // las ventanitas
        for (let k = 0; k < 2; k++) ctx.fillRect(bx + 16 + k * 30, base - alto + 14, 13, 15);
      });

      // LOS PORTALES DE LA PLAZA, con sus arcos de piedra
      repetir(ctx, cam, 118, 0.55, (x, i) => {
        const bx = x + 8, base = 356, alto = 56;
        ctx.fillStyle = "#ded2b6";                          // el cuerpo del portal
        ctx.fillRect(bx, base - alto, 102, alto);
        ctx.fillStyle = "#c2b294";
        ctx.fillRect(bx, base - alto, 102, 6);
        ctx.fillStyle = "#8a6a48";                          // el balcón de madera
        ctx.fillRect(bx + 10, base - alto + 14, 82, 16);
        ctx.fillStyle = "rgba(232,193,90,.40)";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + 14 + k * 13, base - alto + 17, 5, 10);
        ctx.fillStyle = "#6e6558";                          // los arcos de abajo
        for (let k = 0; k < 3; k++) {
          const ax = bx + 8 + k * 32;
          ctx.beginPath();
          ctx.moveTo(ax, base);
          ctx.lineTo(ax, base - 14);
          ctx.arc(ax + 11, base - 14, 11, Math.PI, 0);
          ctx.lineTo(ax + 22, base);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL MURO INCA al pie de la calle: piedras poligonales sin una gota de mezcla
      ctx.fillStyle = "#8a8478";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 30);
      repetir(ctx, cam, 74, 0.75, (x, i) => {
        const bx = x + 4, base = 384;
        const filas = [[0, 12, 40], [12, 11, 26], [23, 10, 34]];
        for (let k = 0; k < filas.length; k++) {
          const [dy, h, w] = filas[k];
          const ox = bx + ((i + k) % 3) * 7;
          ctx.fillStyle = ["#a49d8c", "#6e6759", "#8d8676"][(i + k) % 3];
          ctx.fillRect(ox, base - 30 + dy, w, h);
          ctx.fillStyle = "rgba(255,252,236,.26)";           // el filo iluminado de cada piedra
          ctx.fillRect(ox, base - 30 + dy, w, 2);
          ctx.fillStyle = "rgba(38,34,28,.70)";              // la junta, finita y sin mezcla
          ctx.fillRect(ox, base - 30 + dy + h - 2, w, 2);
          ctx.fillRect(ox + w - 2, base - 30 + dy, 2, h);
        }
      });
    },

    clima(ctx, t) {
      // el airecito seco de la altura, con su polvillo dorado
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 - t * 1.3) % 880 - 20;
        const y = 110 + ((i * 67) % 220) + Math.sin(t / 27 + i) * 8;
        ctx.fillStyle = `rgba(244,230,190,${(0.10 + 0.13 * Math.abs(Math.sin(t / 33 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 3);
      }
    },
  },
  /* =========================================================
     CAJAMARCA — la ciudad del rescate, verde y fría, a media
     mañana. Los cerros de pasto con su ganado, el Cerro Santa
     Apolonia con su escalinata, los tejados rojos de las casonas
     coloniales y, al centro, el Cuarto del Rescate: el cuarto
     que Atahualpa llenó una vez de oro y dos de plata. Acá se
     entiende de una que el dinero que entra no es el mismo que
     termina circulando.
     ========================================================= */
  rescate: {
    nombre: "Cajamarca",
    cielo: [[0, "#2f74b8"], [0.4, "#8fb4cc"], [0.76, "#cfd8cc"], [1, "#e0e2d0"]],
    suelo: { cara: "#7f9458", borde: "#a8bc7c", tierra: "#4f4a38", plataforma: "#6b4a30", plataformaBorde: "#e8c15a" },
    acento: "#e8c15a",

    bichos: ["lingote", "ventanilla", "sombrero"],
    nombresBichos: ["El Lingote del Banco Central", "La Ventanilla sin Encaje", "El Sombrero al Revés"],
    jefe: "tesorero",
    nombreJefe: "El Tesorero del Rescate",

    fondo(ctx, cam, t) {
      // el sol de la sierra entre nubes altas
      ctx.fillStyle = "rgba(255,250,228,.20)";
      ctx.beginPath(); ctx.arc(196, 68, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,240,.88)";
      ctx.beginPath(); ctx.arc(196, 68, 25, 0, Math.PI * 2); ctx.fill();

      // LOS CERROS VERDES con sus chacras en cuadritos
      repetir(ctx, cam, 520, 0.12, (x, i) => {
        const bx = x + 60, base = 300, alto = 128 + ((i * 37) % 28);
        ctx.fillStyle = "#6e8a54";
        ctx.beginPath();
        ctx.moveTo(bx - 140, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 160, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(160,176,110,.45)";              // las parcelas del cerro
        for (let k = 0; k < 5; k++) {
          ctx.fillRect(bx - 90 + k * 40, base - 46 - ((k * 17) % 34), 30, 16);
        }
      });

      // EL CERRO SANTA APOLONIA con su escalinata
      repetir(ctx, cam, 640, 0.2, (x) => {
        const bx = x + 150, base = 314, alto = 96;
        ctx.fillStyle = "#87a166";
        ctx.beginPath();
        ctx.moveTo(bx - 90, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 100, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(226,218,196,.85)";              // los escalones subiendo
        for (let k = 0; k < 9; k++) {
          ctx.fillRect(bx - 6 - k * 4, base - alto + 10 + k * 10, 14 + k * 2, 4);
        }
      });

      // LAS CASONAS COLONIALES de teja roja
      repetir(ctx, cam, 118, 0.42, (x, i) => {
        const bx = x + 8, base = 350, alto = 48 + ((i * 23) % 22);
        ctx.fillStyle = ["#e8e0cc", "#ded4bc", "#f0e8d4", "#d8cdb4"][i % 4];
        ctx.fillRect(bx, base - alto, 100, alto);
        ctx.fillStyle = "#a8402c";                            // el techo de teja
        ctx.beginPath();
        ctx.moveTo(bx - 8, base - alto);
        ctx.lineTo(bx + 50, base - alto - 16);
        ctx.lineTo(bx + 108, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#6b4a30";                            // el balcón de madera
        ctx.fillRect(bx + 14, base - alto + 14, 72, 14);
        ctx.fillStyle = "rgba(90,80,60,.35)";
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 20 + k * 26, base - 26, 14, 20);
      });

      // EL CUARTO DEL RESCATE: la raya que marcó Atahualpa y el oro adentro
      repetir(ctx, cam, 460, 0.56, (x) => {
        const bx = x + 70, base = 360, ancho = 132, alto = 66;
        ctx.fillStyle = "#b6a98c";                            // el muro de piedra labrada
        ctx.fillRect(bx, base - alto, ancho, alto);
        ctx.fillStyle = "#a2957a";
        for (let k = 1; k < 5; k++) ctx.fillRect(bx, base - alto + k * 13, ancho, 3);
        ctx.fillStyle = "#8a7f66";                            // el vano trapezoidal inca
        ctx.beginPath();
        ctx.moveTo(bx + 44, base);
        ctx.lineTo(bx + 50, base - 42);
        ctx.lineTo(bx + 82, base - 42);
        ctx.lineTo(bx + 88, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e8c15a";                            // LA RAYA del rescate, a la altura del brazo
        ctx.fillRect(bx + 4, base - alto + 20, ancho - 8, 3);
        ctx.fillStyle = "rgba(232,193,90,.75)";               // el oro amontonado adentro
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 52 + (k % 3) * 9, base - 10 - (k > 2 ? 6 : 0), 8, 6);
      });

      // EL CAMPO: el ganado lechero de Cajamarca pastando
      ctx.fillStyle = "#8ca35e";
      ctx.fillRect(0, 360, CFG.ANCHO_VISTA, 24);
      repetir(ctx, cam, 176, 0.72, (x, i) => {
        const bx = x + 16, base = 378;
        ctx.fillStyle = i % 2 ? "#f2ead8" : "#3b3630";        // la vaca
        ctx.fillRect(bx, base - 14, 34, 11);
        ctx.fillStyle = i % 2 ? "#3b3630" : "#f2ead8";        // la mancha
        ctx.fillRect(bx + 8, base - 12, 11, 7);
        ctx.fillStyle = i % 2 ? "#f2ead8" : "#3b3630";
        ctx.fillRect(bx + 30, base - 19, 10, 8);              // la cabeza
        ctx.fillStyle = "#2e2620";
        ctx.fillRect(bx + 3, base - 4, 4, 5);
        ctx.fillRect(bx + 25, base - 4, 4, 5);
        ctx.fillStyle = "#6e8a4a";                            // los matojos del pasto
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 54 + k * 15, base - 6, 5, 7);
      });
      ctx.fillStyle = "#6e7a4a";
      ctx.fillRect(0, 378, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // la garúa fría de la sierra norte
      for (let i = 0; i < 26; i++) {
        const x = (i * 137 - t * 1.2) % 880 - 20;
        const y = (i * 61 + t * 1.9) % 400;
        ctx.fillStyle = `rgba(226,236,232,${(0.12 + 0.12 * Math.abs(Math.sin(t / 29 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 6);
      }
    },
  },
  /* =========================================================
     HUARAZ — el Callejón de Huaylas a media mañana, con la
     Cordillera Blanca nevada al fondo, la laguna turquesa de
     deshielo y el dique con su compuerta, que suelta el agua
     justo: ni tanta que inunde el valle ni tan poca que lo
     seque. Igualito que el BCR con la liquidez.
     OJO: el fondo no lleva compuertas sueltas, ni canales, ni
     puyas, ni cóndores — esos son los bichos.
     ========================================================= */
  cordillera: {
    nombre: "Huaraz",
    cielo: [[0, "#1f6fbe"], [0.38, "#6fa6d6"], [0.74, "#b6cbd6"], [1, "#d2d8cc"]],
    suelo: { cara: "#7e7a64", borde: "#9a9478", tierra: "#4d4a3c", plataforma: "#3f5f52", plataformaBorde: "#8fe0d0" },
    acento: "#2aa89a",

    bichos: ["glaciar", "compuerta", "canal", "puya", "condor"],
    nombresBichos: [
      "El Glaciar del Tipo de Cambio",
      "La Compuerta al Revés",
      "El Canal de Doble Sentido",
      "La Puya que Mueve la Base",
      "El Cóndor que Todo lo Controla",
    ],
    andares: ["guardia", "veloz", "salta", "patrulla", "vuela"],
    jefe: "guardian",
    nombreJefe: "El Guardián de la Laguna",

    fondo(ctx, cam, t) {
      // el sol de altura, chiquito y frío
      ctx.fillStyle = "rgba(246,250,255,.18)";
      ctx.beginPath(); ctx.arc(172, 54, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,254,255,.96)";
      ctx.beginPath(); ctx.arc(172, 54, 22, 0, Math.PI * 2); ctx.fill();

      // LA CORDILLERA BLANCA: picos nevados, dos capas
      repetir(ctx, cam, 500, 0.08, (x, i) => {
        const bx = x + 40, base = 250, alto = 118 + ((i * 47) % 38);
        ctx.fillStyle = "#6b7a8c";
        ctx.beginPath();
        ctx.moveTo(bx - 150, base);
        ctx.lineTo(bx - 20, base - alto);
        ctx.lineTo(bx + 40, base - alto + 30);
        ctx.lineTo(bx + 90, base - alto + 8);
        ctx.lineTo(bx + 200, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f2f7fb";                              // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 20, base - alto);
        ctx.lineTo(bx + 40, base - alto + 30);
        ctx.lineTo(bx + 90, base - alto + 8);
        ctx.lineTo(bx + 62, base - alto + 44);
        ctx.lineTo(bx + 18, base - alto + 26);
        ctx.lineTo(bx - 42, base - alto + 38);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 340, 0.17, (x, i) => {
        const bx = x + 30, base = 272, alto = 62 + ((i * 31) % 26);
        ctx.fillStyle = "#7f8a86";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.lineTo(bx - 10, base - alto);
        ctx.lineTo(bx + 130, base);
        ctx.closePath(); ctx.fill();
      });

      // LA LAGUNA DE DESHIELO, turquesa de verdad
      ctx.fillStyle = "#2aa89a";
      ctx.fillRect(0, 268, CFG.ANCHO_VISTA, 62);
      ctx.fillStyle = "#3fc0af";
      ctx.fillRect(0, 268, CFG.ANCHO_VISTA, 10);
      for (let i = 0; i < 30; i++) {
        const x = (i * 57 - (cam * 0.16)) % 900 - 40;
        const y = 284 + ((i * 33) % 40);
        ctx.fillStyle = "rgba(226,248,244,.30)";
        ctx.fillRect(x, y + Math.sin(t / 23 + i) * 2, 15, 2);
      }

      // EL DIQUE que cierra la laguna, con su cresta de concreto
      repetir(ctx, cam, 640, 0.34, (x, i) => {
        const bx = x + 60, base = 330;
        ctx.fillStyle = "#8a8a80";
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.lineTo(bx + 26, base - 40);
        ctx.lineTo(bx + 174, base - 40);
        ctx.lineTo(bx + 200, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#a3a399";
        ctx.fillRect(bx + 26, base - 44, 148, 6);
        ctx.fillStyle = "rgba(50,54,48,.34)";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 40 + k * 28, base - 36, 5, 34);
      });

      // LA LADERA VERDE del callejón, sin cortes hasta el camino
      ctx.fillStyle = "#5e7350";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#6b7f58";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 26);

      // LAS CASITAS DE ADOBE con su calamina, pegadas a la ladera
      repetir(ctx, cam, 216, 0.52, (x, i) => {
        const bx = x + 18, base = 366, alto = 30 + ((i * 23) % 12);
        ctx.fillStyle = "#a88a62";
        ctx.fillRect(bx, base - alto, 78, alto);
        ctx.fillStyle = "#93999b";
        ctx.beginPath();
        ctx.moveTo(bx - 7, base - alto);
        ctx.lineTo(bx + 39, base - alto - 15);
        ctx.lineTo(bx + 85, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(60,50,34,.40)";
        ctx.fillRect(bx + 30, base - 16, 16, 16);
      });

      // LOS QUENUALES, el arbolito rojizo que aguanta la altura
      repetir(ctx, cam, 124, 0.76, (x, i) => {
        const bx = x + 16, base = 382;
        ctx.fillStyle = "#8a4a34";
        ctx.fillRect(bx, base - 22, 4, 22);
        ctx.fillStyle = ["#59703f", "#65804a", "#4e6538"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 28, 11, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 6, base - 22, 7, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 10, base - 23, 7, 6, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#7c7a60";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el aire helado de la altura, que se ve a contraluz
      for (let i = 0; i < 24; i++) {
        const x = (i * 127 - t * 1.3) % 880 - 20;
        const y = 100 + ((i * 61) % 240) + Math.sin(t / 24 + i) * 8;
        ctx.fillStyle = `rgba(238,250,255,${(0.06 + 0.12 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 3);
      }
    },
  },
  /* =========================================================
     CHICLAYO — el Mercado Modelo un sábado por la mañana, con
     la Calle Balta llena, los toldos pegados uno al otro, los
     sacos de arroz y los algarrobos del norte. Acá el mismo
     billete cambia de mano diez veces antes del mediodía: esa
     es la velocidad de circulación.
     OJO: el fondo no lleva billetes, tumis, King Kongs ni
     gallinazos sueltos — esos son los bichos. Y los toldos van
     apagados, que los colores vivos son de ellos.
     ========================================================= */
  modelo: {
    nombre: "Chiclayo",
    cielo: [[0, "#2f86c8"], [0.42, "#84b6d8"], [0.78, "#ccd2c4"], [1, "#e0d6bc"]],
    suelo: { cara: "#a89268", borde: "#c4ad80", tierra: "#5f5038", plataforma: "#7a4230", plataformaBorde: "#e8b93c" },
    acento: "#b0202c",

    bichos: ["cambista", "billete", "kingkong", "tumi", "gallinazo"],
    nombresBichos: [
      "El Cambista sin Fisher",
      "El Billete Guardado",
      "El King Kong de Precio Doble",
      "El Tumi que Corta al Revés",
      "El Gallinazo que Confunde el Vuelo",
    ],
    andares: ["patrulla", "guardia", "salta", "veloz", "vuela"],
    jefe: "curandero",
    nombreJefe: "El Curandero de la Sección Brujos",

    fondo(ctx, cam, t) {
      // el sol del norte, grande y caliente
      ctx.fillStyle = "rgba(255,246,214,.22)";
      ctx.beginPath(); ctx.arc(586, 62, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,236,.95)";
      ctx.beginPath(); ctx.arc(586, 62, 26, 0, Math.PI * 2); ctx.fill();

      // LOS CERROS SECOS DEL NORTE, bajitos y lejanos
      repetir(ctx, cam, 560, 0.09, (x, i) => {
        const bx = x + 40, base = 268, alto = 40 + ((i * 37) % 22);
        ctx.fillStyle = "#9a8f74";
        ctx.beginPath();
        ctx.moveTo(bx - 170, base);
        ctx.quadraticCurveTo(bx, base - alto, bx + 180, base);
        ctx.closePath(); ctx.fill();
      });
      // el llano baja SIN CORTES hasta la calle: si queda un hueco acá se asoma
      // el cielo y el fondo parece tener una laguna
      ctx.fillStyle = "#ab9b7c";
      ctx.fillRect(0, 266, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#a4926f";
      ctx.fillRect(0, 292, CFG.ANCHO_VISTA, 28);
      ctx.fillStyle = "#9c8a64";
      ctx.fillRect(0, 320, CFG.ANCHO_VISTA, 62);   // hasta la vereda, sin dejar asomar el cielo

      // LOS EDIFICIOS DE LA CALLE BALTA, ladrillo y balcón
      repetir(ctx, cam, 248, 0.32, (x, i) => {
        const bx = x + 16, base = 340, alto = 58 + ((i * 41) % 24);
        ctx.fillStyle = ["#b5735a", "#a86a52", "#c08063"][i % 3];
        ctx.fillRect(bx, base - alto, 170, alto);
        ctx.fillStyle = "rgba(60,42,32,.28)";                    // las hiladas del ladrillo
        for (let k = 0; k < 7; k++) ctx.fillRect(bx, base - alto + 8 + k * 9, 170, 2);
        ctx.fillStyle = "#e6dcc6";                               // la cornisa
        ctx.fillRect(bx - 5, base - alto - 7, 180, 7);
        ctx.fillStyle = "rgba(46,34,26,.42)";                    // las ventanas
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 14 + k * 38, base - alto + 18, 22, 22);
      });
      ctx.fillStyle = "#98865f";
      ctx.fillRect(0, 336, CFG.ANCHO_VISTA, 22);

      // LOS TOLDOS DEL MERCADO MODELO, pegados uno al otro y apagados a propósito
      repetir(ctx, cam, 104, 0.58, (x, i) => {
        const bx = x, base = 372;
        ctx.fillStyle = ["#6f5a3a", "#4f5a55", "#7a4a3c", "#5c5540"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx - 6, base - 30);
        ctx.lineTo(bx + 52, base - 42);
        ctx.lineTo(bx + 110, base - 30);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - 31, 116, 3);
        ctx.fillStyle = "#4a3a26";                               // los parantes
        ctx.fillRect(bx + 2, base - 30, 4, 30);
        ctx.fillRect(bx + 98, base - 30, 4, 30);
      });

      // LOS SACOS Y CAJONES de la vereda
      repetir(ctx, cam, 86, 0.78, (x, i) => {
        const bx = x + 10, base = 382;
        if (i % 2 === 0) {
          ctx.fillStyle = "#b8a578";                             // el saco de arroz
          ctx.beginPath();
          ctx.moveTo(bx, base);
          ctx.quadraticCurveTo(bx - 3, base - 18, bx + 9, base - 21);
          ctx.quadraticCurveTo(bx + 21, base - 18, bx + 18, base);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(90,74,44,.34)";
          ctx.fillRect(bx + 2, base - 12, 14, 2);
        } else {
          ctx.fillStyle = "#6b4a2e";                             // el cajón de madera
          ctx.fillRect(bx, base - 13, 24, 13);
          ctx.fillStyle = "rgba(210,184,132,.32)";
          ctx.fillRect(bx, base - 13, 24, 2);
          ctx.fillRect(bx + 11, base - 13, 2, 13);
        }
      });

      // LOS ALGARROBOS, anchos y desparramados
      repetir(ctx, cam, 214, 0.86, (x, i) => {
        const bx = x + 40, base = 384;
        ctx.fillStyle = "#63472e";
        ctx.fillRect(bx, base - 30, 6, 30);
        ctx.fillStyle = ["#5f7a3c", "#6d8945", "#546e34"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 3, base - 38, 24, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 14, base - 32, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 20, base - 33, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#9c8a5e";
      ctx.fillRect(0, 382, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el calor del norte, que hace temblar el aire sobre la calle
      for (let i = 0; i < 22; i++) {
        const x = (i * 133 - t * 0.6) % 880 - 20;
        const y = 230 + ((i * 57) % 130);
        ctx.fillStyle = `rgba(255,248,222,${(0.05 + 0.10 * Math.abs(Math.sin(t / 33 + i))).toFixed(2)})`;
        ctx.fillRect(x, y + Math.sin(t / 19 + i) * 2, 20, 2);
      }
    },
  },
  /* =========================================================
     HUANCAVELICA — la Villa Rica de Oropesa a 3 700 metros, con
     el cerro de Santa Bárbara encima, las bocaminas tapiadas, el
     adobe de teja y la iglesia colonial. De ese cerro salió el
     azogue que convirtió la plata en moneda durante tres siglos.
     Hoy el mismo pueblo usa billetes que no valen nada por sí
     mismos: el cerro ya no respalda el billete, la ley sí.
     OJO: el fondo lleva bocaminas TAPIADAS y pequeñas, nunca una
     boca de socavón grande, que ese es un bicho. Y nada de vales,
     suelas ni murciélagos sueltos.
     ========================================================= */
  oropesa: {
    nombre: "Huancavelica",
    cielo: [[0, "#1f5f9e"], [0.38, "#6b9cc4"], [0.74, "#b4bcc0"], [1, "#cfc8b8"]],
    suelo: { cara: "#8a7f6e", borde: "#a89c88", tierra: "#4e463a", plataforma: "#6b4a5e", plataformaBorde: "#e8b93c" },
    acento: "#c2264a",

    bichos: ["vale", "azogue", "socavon", "suela", "murcielago"],
    nombresBichos: [
      "El Vale de la Mina",
      "El Azogue Mal Ordenado",
      "El Socavón al Revés",
      "La Suela sin Gastar",
      "El Murciélago del Depósito",
    ],
    andares: ["patrulla", "veloz", "guardia", "salta", "vuela"],
    jefe: "azoguero",
    nombreJefe: "El Azoguero de Santa Bárbara",

    fondo(ctx, cam, t) {
      // el sol de la altura, chico y pálido
      ctx.fillStyle = "rgba(248,250,244,.18)";
      ctx.beginPath(); ctx.arc(640, 52, 50, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(253,254,248,.94)";
      ctx.beginPath(); ctx.arc(640, 52, 21, 0, Math.PI * 2); ctx.fill();

      // EL CERRO DE SANTA BÁRBARA, pelado y con vetas
      repetir(ctx, cam, 520, 0.09, (x, i) => {
        const bx = x + 40, base = 262, alto = 104 + ((i * 43) % 36);
        ctx.fillStyle = "#6e6558";
        ctx.beginPath();
        ctx.moveTo(bx - 170, base);
        ctx.lineTo(bx - 30, base - alto);
        ctx.lineTo(bx + 50, base - alto + 24);
        ctx.lineTo(bx + 190, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(200,190,160,.22)";                 // las vetas del cerro
        ctx.fillRect(bx - 60, base - alto + 44, 120, 4);
        ctx.fillRect(bx - 20, base - alto + 66, 130, 3);
      });
      repetir(ctx, cam, 360, 0.18, (x, i) => {
        const bx = x + 30, base = 282, alto = 52 + ((i * 29) % 24);
        ctx.fillStyle = "#7f7768";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.lineTo(bx - 10, base - alto);
        ctx.lineTo(bx + 130, base);
        ctx.closePath(); ctx.fill();
      });

      // LA LADERA baja SIN CORTES hasta la calle: si queda un hueco se asoma el cielo
      ctx.fillStyle = "#877d6b";
      ctx.fillRect(0, 260, CFG.ANCHO_VISTA, 48);   // arranca en la base de los cerros lejanos
      ctx.fillStyle = "#7f7563";
      ctx.fillRect(0, 308, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#786e5c";
      ctx.fillRect(0, 338, CFG.ANCHO_VISTA, 46);

      // LAS BOCAMINAS TAPIADAS de la ladera, chiquitas y a media altura
      repetir(ctx, cam, 196, 0.30, (x, i) => {
        const bx = x + 34, base = 300 + ((i * 17) % 18);
        ctx.fillStyle = "#5c5348";
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.lineTo(bx, base - 10);
        ctx.quadraticCurveTo(bx + 8, base - 20, bx + 16, base - 10);
        ctx.lineTo(bx + 16, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#9a8f7c";                               // el tapiado de piedra
        ctx.fillRect(bx + 2, base - 11, 12, 11);
        ctx.fillStyle = "#6b6154";                               // el desmonte que baja
        ctx.beginPath();
        ctx.moveTo(bx - 8, base); ctx.lineTo(bx + 24, base); ctx.lineTo(bx + 8, base + 14);
        ctx.closePath(); ctx.fill();
      });

      // LA IGLESIA COLONIAL Y LAS CASAS DE TEJA
      repetir(ctx, cam, 272, 0.48, (x, i) => {
        const bx = x + 20, base = 358;
        if (i % 3 === 0) {
          ctx.fillStyle = "#e4dac4";                             // la iglesia
          ctx.fillRect(bx, base - 58, 104, 58);
          ctx.fillRect(bx + 8, base - 84, 26, 26);
          ctx.fillStyle = "#a8462c";
          ctx.beginPath();
          ctx.moveTo(bx + 3, base - 84); ctx.lineTo(bx + 21, base - 98); ctx.lineTo(bx + 39, base - 84);
          ctx.closePath(); ctx.fill();
          ctx.fillRect(bx - 5, base - 65, 114, 8);
          ctx.fillStyle = "rgba(70,58,42,.40)";
          ctx.fillRect(bx + 44, base - 30, 20, 30);
          ctx.fillRect(bx + 16, base - 76, 10, 12);
        } else {
          ctx.fillStyle = ["#b09571", "#a68a66", "#bb9f79"][i % 3];
          const alto = 34 + ((i * 23) % 12);
          ctx.fillRect(bx, base - alto, 86, alto);
          ctx.fillStyle = "#a8462c";
          ctx.beginPath();
          ctx.moveTo(bx - 7, base - alto); ctx.lineTo(bx + 43, base - alto - 16); ctx.lineTo(bx + 93, base - alto);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(60,48,34,.38)";
          ctx.fillRect(bx + 34, base - 18, 16, 18);
        }
      });

      // EL ICHU y las piedras sueltas de la orilla del camino
      repetir(ctx, cam, 104, 0.76, (x, i) => {
        const bx = x + 12, base = 382;
        if (i % 2 === 0) {
          ctx.fillStyle = ["#9a9068", "#8a8158", "#a69a72"][i % 3];
          for (let k = 0; k < 5; k++) {
            ctx.fillRect(bx + k * 4, base - 12 - ((i + k) % 3) * 3, 2, 12 + ((i + k) % 3) * 3);
          }
        } else {
          ctx.fillStyle = ["#6e6558", "#7d7466", "#5f574b"][i % 3];
          ctx.fillRect(bx, base - 7, 14, 7);
          ctx.fillRect(bx + 3, base - 10, 7, 3);
        }
      });
      ctx.fillStyle = "#86795f";
      ctx.fillRect(0, 382, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el aire finito de la puna, que brilla a contraluz
      for (let i = 0; i < 22; i++) {
        const x = (i * 139 - t * 1.2) % 880 - 20;
        const y = 100 + ((i * 59) % 240) + Math.sin(t / 27 + i) * 7;
        ctx.fillStyle = `rgba(244,250,255,${(0.06 + 0.11 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 3);
      }
    },
  },
  /* =========================================================
     LA OROYA — el nudo de caminos del centro, a 3 700 metros,
     donde se cruzan las vías que van a Lima, a Huancayo, a Tarma
     y a Cerro de Pasco. Laderas peladas, el Mantaro abajo, el
     ferrocarril más alto del mundo y la vieja fundición con sus
     chimeneas. Acá todo se encuentra en un punto exacto.
     OJO: el fondo lleva los rieles TENDIDOS en la vía y las
     chimeneas PEGADAS a la fundición; nada de rieles sueltos,
     vagones, agujas ni bocanadas de humo aparte — esos son los
     bichos. Y la ladera baja sin cortes hasta la calle.
     ========================================================= */
  oroya: {
    nombre: "La Oroya",
    cielo: [[0, "#1d5c96"], [0.38, "#6892b4"], [0.74, "#adb4b2"], [1, "#c8c2b0"]],
    suelo: { cara: "#7e7668", borde: "#9c9384", tierra: "#474034", plataforma: "#5a4030", plataformaBorde: "#9aa4ae" },
    acento: "#c2264a",

    bichos: ["riel", "chimenea", "aguja", "vagon", "humo"],
    nombresBichos: [
      "El Riel sin Producto",
      "La Chimenea Nominal",
      "La Aguja sin Fisher",
      "El Vagón de los Dos Multiplicadores",
      "El Humo de la Elasticidad",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "maquinista",
    nombreJefe: "El Maquinista del Nudo",

    fondo(ctx, cam, t) {
      // el sol de la sierra central, pálido detrás del humo
      ctx.fillStyle = "rgba(246,246,236,.18)";
      ctx.beginPath(); ctx.arc(208, 56, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,252,244,.92)";
      ctx.beginPath(); ctx.arc(208, 56, 22, 0, Math.PI * 2); ctx.fill();

      // LAS LADERAS PELADAS que encajonan el valle, dos capas
      repetir(ctx, cam, 500, 0.09, (x, i) => {
        const bx = x + 40, base = 258, alto = 112 + ((i * 41) % 34);
        ctx.fillStyle = "#6a6459";
        ctx.beginPath();
        ctx.moveTo(bx - 170, base);
        ctx.lineTo(bx - 40, base - alto);
        ctx.lineTo(bx + 40, base - alto + 28);
        ctx.lineTo(bx + 180, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 340, 0.18, (x, i) => {
        const bx = x + 30, base = 278, alto = 58 + ((i * 29) % 24);
        ctx.fillStyle = "#7b7468";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.lineTo(bx - 10, base - alto);
        ctx.lineTo(bx + 130, base);
        ctx.closePath(); ctx.fill();
      });

      // la ladera baja SIN CORTES hasta la calle: si queda un hueco se asoma el cielo
      ctx.fillStyle = "#7b7468";
      ctx.fillRect(0, 256, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#746d60";
      ctx.fillRect(0, 290, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#6e6759";
      ctx.fillRect(0, 324, CFG.ANCHO_VISTA, 60);

      // LA FUNDICIÓN con sus chimeneas pegadas al cuerpo
      repetir(ctx, cam, 620, 0.28, (x, i) => {
        const bx = x + 60, base = 318;
        ctx.fillStyle = "#8a7f72";
        ctx.fillRect(bx, base - 44, 190, 44);
        ctx.fillStyle = "#9a8f80";
        ctx.fillRect(bx, base - 44, 190, 5);
        ctx.fillStyle = "rgba(40,36,30,.36)";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + 12 + k * 30, base - 32, 14, 20);
        for (let k = 0; k < 2; k++) {                            // las chimeneas, pegadas
          const cx = bx + 34 + k * 108;
          ctx.fillStyle = "#7c7165";
          ctx.fillRect(cx, base - 92, 16, 48);
          ctx.fillStyle = "#94897c";
          ctx.fillRect(cx - 3, base - 96, 22, 5);
          ctx.fillStyle = "rgba(150,146,150,.30)";               // la fumarola
          ctx.beginPath();
          ctx.ellipse(cx + 8, base - 110 - Math.sin(t / 34 + k) * 3, 20, 10, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // EL RÍO MANTARO abajo, angosto y gris
      ctx.fillStyle = "#5e6a6b";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 14);
      ctx.fillStyle = "#6e7c7c";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 26; i++) {
        const x = (i * 63 - (cam * 0.22)) % 900 - 40;
        ctx.fillStyle = "rgba(210,220,216,.24)";
        ctx.fillRect(x, 336 + ((i * 17) % 6), 13, 2);
      }

      // LAS CASITAS TREPADAS en la ladera, apretadas una contra otra
      repetir(ctx, cam, 158, 0.50, (x, i) => {
        const bx = x + 14, base = 366 - ((i * 13) % 12);
        const alto = 26 + ((i * 19) % 12);
        ctx.fillStyle = ["#9a7b5c", "#a98a68", "#8d7053"][i % 3];
        ctx.fillRect(bx, base - alto, 62, alto);
        ctx.fillStyle = "#8a9098";
        ctx.beginPath();
        ctx.moveTo(bx - 5, base - alto); ctx.lineTo(bx + 31, base - alto - 11); ctx.lineTo(bx + 67, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(50,42,32,.40)";
        ctx.fillRect(bx + 24, base - 15, 14, 15);
      });

      // LA VÍA TENDIDA al borde del camino, con sus durmientes
      ctx.fillStyle = "#6f6858";
      ctx.fillRect(0, 372, CFG.ANCHO_VISTA, 12);
      repetir(ctx, cam, 22, 0.88, (x) => {
        ctx.fillStyle = "#5a4a34";
        ctx.fillRect(x, 374, 12, 7);
      });
      ctx.fillStyle = "#9aa4ae";
      ctx.fillRect(0, 373, CFG.ANCHO_VISTA, 2);
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 2);
      ctx.fillStyle = "#7a7364";
      ctx.fillRect(0, 382, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el aire frío de la altura, con el polvillo de la fundición
      for (let i = 0; i < 24; i++) {
        const x = (i * 129 - t * 1.4) % 880 - 20;
        const y = 100 + ((i * 61) % 240) + Math.sin(t / 25 + i) * 8;
        ctx.fillStyle = `rgba(232,236,234,${(0.06 + 0.11 * Math.abs(Math.sin(t / 29 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 3);
      }
    },
  },
  /* =========================================================
     LYON — la colina de la Croix-Rousse a media mañana, que es donde
     tejían los canuts. Arriba, en la otra colina, la basílica de
     Fourvière y la torre metálica; al frente, las casas altas de los
     canuts, con sus ventanales enormes hechos a la medida del telar
     Jacquard; abajo el Saona con su pasarela, los muros de los
     muelles y los moreros de la orilla. Acá el taller tiene los
     telares que tiene: por más tejedores que contrates, el aporte
     del último va cayendo.
     OJO 1: el fondo no lleva telares, lanzaderas, monedas ni
     pancartas sueltas — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde las casas hasta
     la vereda. Si queda un hueco, se asoma el cielo y el fondo
     parece tener una laguna.
     OJO 3: la paleta es OCRE y terracota a propósito, para que no se
     confunda con la piedra clara de París. Los bichos van oscuros o
     fríos; ninguno puede ser ocre.
     ========================================================= */
  canuts: {
    nombre: "Lyon",
    cielo: [[0, "#5f84b4"], [0.4, "#9eb4c6"], [0.76, "#cfc3ad"], [1, "#e6d2b4"]],
    suelo: { cara: "#9b8f7c", borde: "#b9ad96", tierra: "#4e4336", plataforma: "#7a5a3c", plataformaBorde: "#e0b24a" },
    acento: "#a8324a",

    bichos: ["telar", "lanzadera", "capataz", "franco", "pancarta"],
    nombresBichos: [
      "El Telar sin Precio",
      "La Lanzadera del Más Capacitado",
      "El Capataz que Contrata de Más",
      "El Franco Confundido",
      "La Pancarta del Tarif",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "sedero",
    nombreJefe: "El Sedero de la Croix-Rousse",

    fondo(ctx, cam, t) {
      // el sol de la mañana sobre el Saona
      ctx.fillStyle = "rgba(255,240,206,.26)";
      ctx.beginPath(); ctx.arc(628, 60, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,247,224,.92)";
      ctx.beginPath(); ctx.arc(628, 60, 25, 0, Math.PI * 2); ctx.fill();

      // LA COLINA DE FOURVIÈRE, con la basílica y la torre metálica
      repetir(ctx, cam, 1100, 0.07, (x, i) => {
        const bx = x + 210, base = 306;
        ctx.fillStyle = "#7d8268";                                  // la colina
        ctx.beginPath();
        ctx.moveTo(bx - 260, base);
        ctx.quadraticCurveTo(bx - 60, base - 96, bx + 40, base - 92);
        ctx.quadraticCurveTo(bx + 170, base - 70, bx + 280, base);
        ctx.closePath(); ctx.fill();

        const by = base - 92;                                       // la basílica, encima de la colina
        ctx.fillStyle = "#ece5d4";
        ctx.fillRect(bx - 46, by - 42, 92, 42);
        for (const dx of [-46, -12, 10, 36]) {                      // las cuatro torres
          ctx.fillRect(bx + dx, by - 68, 10, 68);
          ctx.fillStyle = "#d8cfba";
          ctx.fillRect(bx + dx - 1, by - 74, 12, 7);
          ctx.fillStyle = "#ece5d4";
        }
        ctx.fillStyle = "#cfc5ae";                                  // el tejado
        ctx.fillRect(bx - 48, by - 46, 96, 6);
        ctx.fillStyle = "rgba(70,62,46,.30)";                       // los ventanales
        for (let k = 0; k < 4; k++) ctx.fillRect(bx - 32 + k * 18, by - 30, 9, 20);

        ctx.fillStyle = "#6e7280";                                  // la torre metálica, al lado
        ctx.beginPath();
        ctx.moveTo(bx + 96, by);
        ctx.lineTo(bx + 106, by - 72);
        ctx.lineTo(bx + 110, by - 72);
        ctx.lineTo(bx + 120, by);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(bx + 104, by - 92, 8, 22);
        ctx.fillRect(bx + 100, by - 46, 16, 4);
      });

      // LAS CASAS DE CANUT: altas, ocres, con ventanales enormes para el telar
      repetir(ctx, cam, 214, 0.22, (x, i) => {
        const bx = x + 8, base = 306, alto = 86 + ((i * 31) % 26);
        ctx.fillStyle = ["#d6a86a", "#c89a5e", "#e0b67c"][i % 3];
        ctx.fillRect(bx, base - alto, 190, alto);
        ctx.fillStyle = "#9c5a3c";                                  // la teja canal
        ctx.fillRect(bx - 7, base - alto - 11, 204, 11);
        ctx.fillStyle = "#7f4630";
        ctx.fillRect(bx - 7, base - alto - 3, 204, 3);
        // los ventanales del canut: altos de verdad, que es lo que distingue al barrio
        ctx.fillStyle = "rgba(48,40,30,.42)";
        for (let k = 0; k < 4; k++) {
          ctx.fillRect(bx + 16 + k * 44, base - alto + 14, 24, 42);
          ctx.fillRect(bx + 16 + k * 44, base - alto + 64, 24, 30);
        }
        ctx.fillStyle = "#6f4a32";                                  // el zócalo
        ctx.fillRect(bx, base - 16, 190, 16);
        ctx.fillStyle = "#2b211a";                                  // la boca de una traboule
        ctx.fillRect(bx + 84, base - 14, 18, 14);
      });

      // EL PLANO DEL SUELO, de las casas a la vereda y SIN CORTES:
      // el muelle de enfrente, el Saona y el muelle de este lado
      ctx.fillStyle = "#998b74";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#4f6360";                                    // EL SAONA
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#63796f";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.22) % 960 - 40;
        ctx.fillStyle = "rgba(230,238,226,.26)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 15, 2);
      }
      ctx.fillStyle = "#a2957f";                                    // el muelle de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#bbae95";                                    // el pretil
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // LA PASARELA sobre el Saona
      repetir(ctx, cam, 430, 0.30, (x, i) => {
        const bx = x + 50, cubierta = 314;
        ctx.fillStyle = "#b0a187";
        ctx.fillRect(bx, cubierta, 180, 8);
        ctx.fillStyle = "rgba(250,245,232,.42)";
        ctx.fillRect(bx, cubierta, 180, 3);
        ctx.fillStyle = "#8d7f68";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 4 + k * 58, cubierta + 8, 12, 24);
        ctx.fillStyle = "#6f6453";                                  // los tirantes
        for (let k = 0; k < 7; k++) ctx.fillRect(bx + 12 + k * 26, cubierta - 12, 2, 12);
        ctx.fillRect(bx, cubierta - 14, 180, 3);
      });

      // EL TALLER DE SEDA de la esquina, con su toldo y su vitrina
      repetir(ctx, cam, 292, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 34;
        ctx.fillStyle = "#6d3a44";                                  // la fachada del taller
        ctx.fillRect(bx, base - alto, 124, alto);
        ctx.fillStyle = "#e0b24a";                                  // el letrero
        ctx.fillRect(bx + 8, base - alto + 4, 108, 8);
        ctx.fillStyle = "rgba(248,238,212,.84)";                    // la vitrina
        ctx.fillRect(bx + 12, base - alto + 16, 46, 16);
        ctx.fillRect(bx + 66, base - alto + 16, 46, 16);
        ctx.fillStyle = "#33403a";                                  // el toldo
        ctx.fillRect(bx - 6, base - alto - 8, 136, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - alto - 1, 136, 2);
      });

      // LOS MORERAS de la orilla, que son los árboles de la seda
      repetir(ctx, cam, 148, 0.78, (x, i) => {
        const bx = x + 22, base = 382;
        ctx.fillStyle = "#63513c";
        ctx.fillRect(bx, base - 26, 5, 26);
        ctx.fillStyle = ["#4e6b3a", "#5b7a44", "#456134"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 40, 16, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 8, base - 31, 8, 9, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 12, base - 33, 8, 9, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8f846f";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el polvillo de seda flotando en la luz del taller
      for (let i = 0; i < 20; i++) {
        const x = (i * 139 - t * 0.6) % 880 - 20;
        const y = 120 + ((i * 71) % 210) + Math.sin(t / 34 + i) * 8;
        ctx.fillStyle = `rgba(252,244,224,${(0.05 + 0.08 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 4);
      }
    },
  },
  /* =========================================================
     NUEVA ZELANDA — el fiordo de Milford a media mañana, con el
     país entero adentro: las paredes negras cayendo a plomo sobre el
     agua, el Mitre Peak nevado, las cascadas que bajan por la roca,
     el pasto verde con ovejas y los helechos arbóreos de la orilla.
     Acá, en 1894, se aprobó la primera ley del mundo que creó un
     tribunal con poder para fijarle un piso al sueldo.
     OJO 1: el fondo no lleva ovejas sueltas, mochilas, tijeras ni
     kiwis — esos son los bichos. (Las ovejas del fondo van CHIQUITAS
     y pegadas al pasto, para no confundirse con el bicho.)
     OJO 2: el plano del suelo baja SIN CORTES desde el acantilado
     hasta la vereda. Si queda un hueco, se asoma el cielo.
     OJO 3: la paleta va OSCURA arriba (roca casi negra, agua de
     tinta) y VERDE abajo, bien distinta de la bruma clara de China
     y del rosado de Japón. Los bichos van en crema, lana y rojo
     pohutukawa, con contorno negro.
     ========================================================= */
  fiordo: {
    nombre: "Nueva Zelanda",
    cielo: [[0, "#6d8496"], [0.4, "#9fb0b8"], [0.74, "#c6cdc6"], [1, "#dcdfd0"]],
    suelo: { cara: "#7d8a66", borde: "#9aa682", tierra: "#3a3a2c", plataforma: "#4a5a4a", plataformaBorde: "#c9a23c" },
    acento: "#c2423a",

    bichos: ["mochila", "esquiladora", "oveja", "tope", "kiwi"],
    nombresBichos: [
      "La Mochila del Salario de Reserva",
      "La Tijera sin Pendiente",
      "La Oveja que No Mira el Equilibrio",
      "El Tope al Revés",
      "El Kiwi que Cuenta Mal",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "arbitro",
    nombreJefe: "El Árbitro de 1894",

    fondo(ctx, cam, t) {
      // el sol tapado, que acá casi siempre está nublado
      ctx.fillStyle = "rgba(246,248,244,.22)";
      ctx.beginPath(); ctx.arc(610, 70, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(250,252,246,.80)";
      ctx.beginPath(); ctx.arc(610, 70, 21, 0, Math.PI * 2); ctx.fill();

      // LAS PAREDES DEL FIORDO: caen a plomo, que es lo que las distingue de
      // cualquier otra montaña. Van casi negras, en dos planos.
      repetir(ctx, cam, 260, 0.06, (x, i) => {
        const bx = x + 30, base = 306, alto = 200 + ((i * 61) % 46);
        ctx.fillStyle = "#4a5a56";
        ctx.beginPath();
        ctx.moveTo(bx - 84, base);
        ctx.lineTo(bx - 56, base - alto * 0.72);
        ctx.lineTo(bx - 10, base - alto);                           // el pico, afilado
        ctx.lineTo(bx + 34, base - alto * 0.66);
        ctx.lineTo(bx + 84, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e4eaea";                                  // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 28, base - alto * 0.86);
        ctx.lineTo(bx - 10, base - alto);
        ctx.lineTo(bx + 12, base - alto * 0.83);
        ctx.lineTo(bx - 2, base - alto * 0.88);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 190, 0.11, (x, i) => {
        const bx = x + 20, base = 306, alto = 130 + ((i * 47) % 54);
        ctx.fillStyle = "#33433f";
        ctx.beginPath();
        ctx.moveTo(bx - 70, base);
        ctx.lineTo(bx - 40, base - alto * 0.78);
        ctx.lineTo(bx - 4, base - alto);
        ctx.lineTo(bx + 32, base - alto * 0.7);
        ctx.lineTo(bx + 70, base);
        ctx.closePath(); ctx.fill();
        // LAS CASCADAS, que bajan por la pared de roca
        ctx.fillStyle = "rgba(226,238,238,.56)";
        ctx.fillRect(bx + 14, base - alto * 0.62, 3, alto * 0.62);
        ctx.fillStyle = "rgba(226,238,238,.30)";
        ctx.fillRect(bx - 30, base - alto * 0.46, 2, alto * 0.46);
      });

      // EL PASTO, con las ovejas chiquitas y pegadas al suelo
      repetir(ctx, cam, 96, 0.22, (x, i) => {
        const bx = x, base = 306;
        ctx.fillStyle = ["#6f8a52", "#7b9659", "#64804a"][i % 3];
        ctx.fillRect(bx, base - 26, 98, 26);
        if (i % 2 === 0) {                                          // la oveja del fondo, mínima
          ctx.fillStyle = "#e4e2d6";
          ctx.fillRect(bx + 34, base - 13, 11, 6);
          ctx.fillStyle = "#2a2824";
          ctx.fillRect(bx + 44, base - 14, 3, 3);
          ctx.fillRect(bx + 36, base - 7, 2, 3);
          ctx.fillRect(bx + 41, base - 7, 2, 3);
        }
      });

      // EL PLANO DEL SUELO, del acantilado a la vereda y SIN CORTES:
      // la orilla de enfrente, el agua del fiordo y la orilla de este lado
      ctx.fillStyle = "#5e6b4c";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#24383e";                                    // el agua, casi tinta
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#33505a";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 30; i++) {                                // el reflejo de la pared
        const x = (i * 63 - cam * 0.18) % 960 - 40;
        ctx.fillStyle = "rgba(200,222,222,.18)";
        ctx.fillRect(x, 325 + ((i * 29) % 16), 18, 2);
      }
      ctx.fillStyle = "#86906c";                                    // la orilla de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#9ca67e";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL EMBARCADERO de madera sobre el agua
      repetir(ctx, cam, 420, 0.30, (x, i) => {
        const bx = x + 60, cubierta = 330;
        ctx.fillStyle = "#6b5a42";
        ctx.fillRect(bx, cubierta, 150, 7);
        ctx.fillStyle = "#53452f";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 8 + k * 34, cubierta + 7, 6, 16);
        ctx.fillStyle = "#4a3f30";                                  // la baranda
        ctx.fillRect(bx, cubierta - 12, 150, 2);
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 8 + k * 34, cubierta - 12, 2, 12);
      });

      // EL GALPÓN DE ESQUILA, con su techo de calamina
      repetir(ctx, cam, 300, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 34;
        ctx.fillStyle = "#8a4a3a";                                  // la madera pintada de rojo
        ctx.fillRect(bx, base - alto, 128, alto);
        ctx.fillStyle = "#9aa2a6";                                  // la calamina
        ctx.fillRect(bx - 8, base - alto - 9, 144, 9);
        ctx.fillStyle = "#7c848a";
        for (let k = 0; k < 12; k++) ctx.fillRect(bx - 8 + k * 12, base - alto - 9, 2, 9);
        ctx.fillStyle = "rgba(246,242,220,.82)";                    // las ventanas
        ctx.fillRect(bx + 14, base - alto + 10, 36, 14);
        ctx.fillRect(bx + 76, base - alto + 10, 36, 14);
        ctx.fillStyle = "#4a3f30";                                  // el portón
        ctx.fillRect(bx + 56, base - 16, 16, 16);
      });

      // LOS HELECHOS ARBÓREOS de la orilla
      repetir(ctx, cam, 148, 0.78, (x, i) => {
        const bx = x + 24, base = 382;
        ctx.fillStyle = "#4a3f30";
        ctx.fillRect(bx, base - 34, 5, 34);
        ctx.fillStyle = ["#3f6b42", "#4b7a4c", "#35603a"][i % 3];
        for (const [dx, dy] of [[-20, -4], [-12, -11], [0, -14], [12, -11], [20, -4]]) {
          ctx.beginPath();
          ctx.ellipse(bx + 2 + dx, base - 36 + dy, 12, 4, dx * 0.055, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.fillStyle = "#7a8460";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la llovizna fina del fiordo, que llueve casi todos los días
      for (let i = 0; i < 34; i++) {
        const x = (i * 111 + t * 0.4) % 880 - 20;
        const y = (i * 53 + t * 2.6) % 420;
        ctx.fillStyle = "rgba(216,232,232,.26)";
        ctx.fillRect(x, y, 1, 7);
      }
    },
  },

  riachuelo: {
    nombre: "Argentina",
    cielo: [[0, "#5b86b3"], [0.42, "#9db9cf"], [0.72, "#d6cfc0"], [0.8, "#4a4238"], [1, "#241f1a"]],
    suelo: { cara: "#8e8470", borde: "#aaa088", tierra: "#39312a", plataforma: "#7c4a32", plataformaBorde: "#e8c85a" },
    acento: "#4aa3d8",

    bichos: ["valija", "recibo", "molinete", "changuito", "bandoneon", "gancho"],
    nombresBichos: [
      "La Valija que No Sabe si se Movió",
      "El Recibo al Revés",
      "El Molinete del Subte",
      "El Changuito que Llega Tarde",
      "El Bandoneón Desafinado",
      "El Gancho del Frigorífico",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "oficial",
    nombreJefe: "El Oficial del Hotel de Inmigrantes",

    fondo(ctx, cam, t) {
      // `repetir` puede dar un índice NEGATIVO al ir hacia atrás, y en JS
      // arreglo[-1] es undefined; esto lo envuelve siempre a un índice válido
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Río de la Plata, bajo y amarillento
      ctx.fillStyle = "rgba(252,238,198,.20)";
      ctx.beginPath(); ctx.arc(612, 104, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(254,246,220,.82)";
      ctx.beginPath(); ctx.arc(612, 104, 22, 0, Math.PI * 2); ctx.fill();

      // LA SILUETA DEL CENTRO porteño, lejísimos y en gris azulado: bloques
      // altos y angostos, que es lo que se ve desde el Riachuelo mirando al norte
      repetir(ctx, cam, 148, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 86 + ((i * 59) % 68);
        ctx.fillStyle = "#7f93a6";
        ctx.fillRect(bx, base - alto, 46, alto);
        ctx.fillStyle = "rgba(240,246,250,.16)";
        for (let y = base - alto + 8; y < base - 10; y += 11) {
          for (let k = 0; k < 3; k++) ctx.fillRect(bx + 6 + k * 13, y, 7, 5);
        }
      });

      // EL PUENTE TRANSBORDADOR del Riachuelo: dos torres de celosía unidas
      // arriba, con la barquilla colgando de sus cables. Es LA silueta del
      // barrio y lo que avisa que esto es un puerto de verdad.
      repetir(ctx, cam, 520, 0.13, (x, i) => {
        const bx = x + 40, base = 306, cima = base - 164;
        ctx.fillStyle = "#5d6a6e";
        for (const tx of [0, 196]) {                                // las dos torres
          ctx.fillRect(bx + tx, cima, 9, 164);
          ctx.fillRect(bx + tx + 30, cima, 9, 164);
          for (let y = cima + 14; y < base - 8; y += 22) {           // los travesaños
            ctx.fillRect(bx + tx, y, 39, 5);
            ctx.fillRect(bx + tx + 16, y, 5, 22);
          }
        }
        ctx.fillRect(bx, cima, 235, 11);                            // la viga de arriba
        ctx.fillStyle = "#49565a";
        ctx.fillRect(bx, cima + 11, 235, 4);
        const bq = bx + 70 + Math.sin(t / 260) * 52;                // la barquilla, que va y viene
        ctx.fillStyle = "#49565a";
        ctx.fillRect(bq + 14, cima + 15, 3, 54);
        ctx.fillRect(bq + 44, cima + 15, 3, 54);
        ctx.fillStyle = "#8a4a3a";
        ctx.fillRect(bq, cima + 69, 62, 16);
        ctx.fillStyle = "rgba(244,236,212,.52)";
        ctx.fillRect(bq + 4, cima + 72, 54, 5);
      });

      // LAS CASAS DE CHAPA DE CAMINITO, a lo lejos: van SUELTAS y con pasto
      // entre una y otra, no en una cinta corrida, o el fondo se lee como una
      // bandera de colores y se come todo lo demás.
      repetir(ctx, cam, 212, 0.24, (x, i) => {
        const paleta = ["#c9663c", "#c9a24a", "#4a86a8", "#7a9a5a", "#a8485a"];
        let bx = x + 10;
        for (let k = 0; k < 3; k++) {
          const alto = 44 + ((i * 29 + k * 17) % 26), ancho = 36 + ((k * 13) % 10);
          const base = 306;
          ctx.fillStyle = elige(paleta, i * 2 + k);
          ctx.fillRect(bx, base - alto, ancho, alto);
          ctx.fillStyle = "rgba(36,30,24,.22)";                      // las juntas de la chapa
          for (let px = bx + 4; px < bx + ancho; px += 7) ctx.fillRect(px, base - alto, 1, alto);
          ctx.fillStyle = "rgba(40,34,26,.46)";
          ctx.fillRect(bx, base - alto, ancho, 3);
          ctx.fillStyle = "rgba(246,242,226,.62)";                   // una ventanita
          ctx.fillRect(bx + 8, base - alto + 13, 10, 12);
          bx += ancho + 16;                                          // el hueco entre casa y casa
        }
      });

      // EL PLANO DEL SUELO DEL PUERTO, del pie de las casas hasta la vereda y
      // sin un solo corte, para que no se asome el cielo por el medio
      ctx.fillStyle = "#6b7468";                                     // la orilla de enfrente, fría
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#334840";                                     // EL RIACHUELO: bien oscuro, o
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);                     // se lee como pasto
      ctx.fillStyle = "#4e6760";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      ctx.fillStyle = "rgba(20,28,26,.34)";                          // la sombra de la orilla
      ctx.fillRect(0, 323, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 26; i++) {                                 // los brillos aceitosos
        const x = (i * 71 - cam * 0.08) % 1020 - 60;
        ctx.fillStyle = "rgba(206,196,138,.17)";
        ctx.fillRect(x, 330 + ((i * 17) % 16), 24, 2);
      }
      ctx.fillStyle = "#8e8470";                                     // el muelle de este lado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#a9a088";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);

      // LAS BARCAZAS AMARRADAS, oxidadas y chatas
      repetir(ctx, cam, 304, 0.28, (x, i) => {
        const bx = x + 52, linea = 334;
        ctx.fillStyle = "#6a4a3a";
        ctx.fillRect(bx, linea, 72, 12);
        ctx.fillStyle = "#8a5a44";
        ctx.fillRect(bx + 2, linea, 68, 4);
        ctx.fillStyle = "#3f3a30";                                   // la cabina de popa
        ctx.fillRect(bx + 52, linea - 14, 18, 14);
        ctx.fillStyle = "rgba(242,236,214,.60)";
        ctx.fillRect(bx + 56, linea - 11, 10, 6);
        ctx.fillStyle = "#49565a";                                   // el mástil de carga
        ctx.fillRect(bx + 16, linea - 26, 3, 26);
      });

      // EL MUELLE DE MADERA con sus bolardos y los neumáticos de defensa
      repetir(ctx, cam, 236, 0.32, (x, i) => {
        const bx = x + 24, cubierta = 346;
        ctx.fillStyle = "#5a4232";                                   // los pilotes, metidos EN el agua
        for (const px of [8, 40, 72, 104]) ctx.fillRect(bx + px, cubierta, 9, 22);
        ctx.fillStyle = "#6f5440";                                   // el tablón
        ctx.fillRect(bx, cubierta - 8, 128, 9);
        ctx.fillStyle = "rgba(230,216,184,.38)";
        ctx.fillRect(bx, cubierta - 8, 128, 3);
        ctx.fillStyle = "#3a332c";                                   // los bolardos de amarre
        for (const px of [24, 88]) {
          ctx.fillRect(bx + px, cubierta - 21, 10, 13);
          ctx.fillRect(bx + px - 2, cubierta - 25, 14, 5);
        }
      });

      // EL CONVENTILLO: chapa pintada por paños, balcón corrido y la ropa
      // tendida. Acá sí va saturado, porque es lo que el jugador tiene al lado.
      repetir(ctx, cam, 318, 0.54, (x, i) => {
        const paleta = [["#c9663c", "#c9a24a"], ["#4a86a8", "#a8485a"], ["#7a9a5a", "#c9a24a"]];
        const [a, b] = elige(paleta, i);
        const bx = x + 36, base = 382, alto = 54;
        const techo = base - alto;
        for (let k = 0; k < 4; k++) {                                // los paños de chapa
          ctx.fillStyle = k % 2 ? b : a;
          ctx.fillRect(bx + k * 21, techo, 21, alto);
        }
        ctx.fillStyle = "rgba(34,28,22,.20)";
        for (let px = bx + 3; px < bx + 84; px += 6) ctx.fillRect(px, techo, 1, alto);
        ctx.fillStyle = "#3a332c";                                   // el alero
        ctx.fillRect(bx - 5, techo - 6, 94, 7);
        ctx.fillStyle = "rgba(246,242,226,.86)";                     // las dos ventanas
        for (const px of [10, 58]) ctx.fillRect(bx + px, techo + 10, 15, 17);
        ctx.fillStyle = "#3a332c";                                   // el balcón corrido
        ctx.fillRect(bx, techo + 30, 84, 4);
        for (let px = bx + 3; px < bx + 84; px += 9) ctx.fillRect(px, techo + 30, 2, 11);
        ctx.fillStyle = "#2e2a26";                                   // la soga de la ropa
        ctx.fillRect(bx + 6, techo + 6, 72, 1);
        const ropa = ["#e8e4d4", "#4aa3d8", "#e8c85a", "#c9663c"];
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = elige(ropa, i + k);
          ctx.fillRect(bx + 10 + k * 17, techo + 7, 11, 13);
        }
      });

      // LAS FAROLAS del paseo, que son lo único alto de la vereda
      repetir(ctx, cam, 142, 0.78, (x, i) => {
        const bx = x + 30, base = 382;
        ctx.fillStyle = "#2e2a26";
        ctx.fillRect(bx, base - 52, 4, 52);                          // el poste, más alto
        ctx.fillRect(bx - 5, base - 3, 14, 3);                       // la base
        ctx.beginPath();                                             // el brazo curvo
        ctx.moveTo(bx + 4, base - 52);
        ctx.quadraticCurveTo(bx + 16, base - 54, bx + 17, base - 44);
        ctx.lineTo(bx + 14, base - 44);
        ctx.quadraticCurveTo(bx + 13, base - 50, bx + 4, base - 49);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(250,230,160,.26)";                     // el halo del globo
        ctx.beginPath(); ctx.arc(bx + 15, base - 39, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(252,240,196,.92)";                     // el globo encendido
        ctx.beginPath(); ctx.arc(bx + 15, base - 39, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#7f7660";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas del puerto y el polvillo tibio de la tarde
      for (let i = 0; i < 6; i++) {
        const x = (i * 241 + t * 1.1) % 1040 - 60;
        const y = 86 + ((i * 47) % 78) + Math.sin(t / 24 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.3) * 4;
        ctx.fillStyle = "rgba(250,250,242,.78)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      for (let i = 0; i < 20; i++) {
        const x = (i * 149 + t * 0.6) % 1000 - 40;
        const y = 150 + ((i * 83) % 190) + Math.sin(t / 44 + i) * 9;
        ctx.fillStyle = `rgba(250,238,200,${(0.05 + 0.05 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  cabo: {
    nombre: "Sudáfrica",
    cielo: [[0, "#3f7fc0"], [0.4, "#86b3d6"], [0.7, "#cfdbe0"], [0.8, "#43443c"], [1, "#1e1a16"]],
    suelo: { cara: "#b8a67e", borde: "#d2c39a", tierra: "#4a3f2e", plataforma: "#7a6a4a", plataformaBorde: "#e0b32a" },
    acento: "#e0912a",

    bichos: ["pinguino", "vuvuzela", "casco", "protea", "cabria", "rand"],
    nombresBichos: [
      "El Pingüino que Cuenta a los Pichones",
      "La Vuvuzela que Solo Oye a los que Gritan",
      "El Casco sin Estrenar",
      "La Protea que Quiere y No Puede",
      "El Cabria de la Mina",
      "El Rand Mal Dividido",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "estadistico",
    nombreJefe: "El Estadístico de las Dos Tasas",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Atlántico sur, alto y blanco
      ctx.fillStyle = "rgba(252,250,232,.20)";
      ctx.beginPath(); ctx.arc(146, 78, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,244,.86)";
      ctx.beginPath(); ctx.arc(146, 78, 21, 0, Math.PI * 2); ctx.fill();

      // LOS DOCE APÓSTOLES: la cadena de picos angulosos que sigue a la
      // montaña por la costa. Van al fondo del todo y en gris azulado.
      repetir(ctx, cam, 134, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 86 + ((i * 61) % 54);
        ctx.fillStyle = "#7f8f9c";
        ctx.beginPath();
        ctx.moveTo(bx - 10, base);
        ctx.lineTo(bx + 24, base - alto);
        ctx.lineTo(bx + 42, base - alto + 14);
        ctx.lineTo(bx + 74, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(34,40,46,.20)";                       // la cara en sombra
        ctx.beginPath();
        ctx.moveTo(bx + 24, base - alto);
        ctx.lineTo(bx + 42, base - alto + 14);
        ctx.lineTo(bx + 74, base);
        ctx.lineTo(bx + 40, base);
        ctx.closePath(); ctx.fill();
      });

      // LA MONTAÑA DE LA MESA, que es LA silueta del lugar: una meseta de
      // cima recta con la Cabeza de León al costado, y encima el MANTEL de
      // nubes desbordándose por el borde — que es la imagen de la clase:
      // la montaña está entera, pero la nube solo te deja ver un pedazo.
      repetir(ctx, cam, 620, 0.11, (x, i) => {
        const bx = x + 40, base = 306, cima = base - 166;
        ctx.fillStyle = "#6d7a74";                                  // el macizo
        ctx.beginPath();
        ctx.moveTo(bx - 30, base);
        ctx.lineTo(bx + 16, cima + 10);
        ctx.lineTo(bx + 258, cima + 10);
        ctx.lineTo(bx + 304, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5a6762";
        ctx.fillRect(bx + 16, cima + 10, 242, 9);                   // el canto de la meseta
        ctx.fillStyle = "rgba(32,38,36,.22)";                       // los barrancos verticales
        for (let px = bx + 28; px < bx + 252; px += 17) {
          ctx.fillRect(px, cima + 19, 4, 120 + ((px * 7) % 28));
        }
        ctx.fillStyle = "#6d7a74";                                  // la Cabeza de León
        ctx.beginPath();
        ctx.moveTo(bx + 296, base);
        ctx.lineTo(bx + 348, base - 112);
        ctx.lineTo(bx + 372, base - 96);
        ctx.lineTo(bx + 404, base);
        ctx.closePath(); ctx.fill();

        const ola = Math.sin(t / 220 + i) * 9;                      // EL MANTEL
        ctx.fillStyle = "rgba(250,252,250,.90)";
        ctx.beginPath();
        ctx.moveTo(bx + 10, cima + 12);
        ctx.quadraticCurveTo(bx + 70, cima - 26 + ola, bx + 140, cima - 8);
        ctx.quadraticCurveTo(bx + 208, cima - 28 - ola, bx + 264, cima + 12);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(242,248,250,.72)";                    // lo que se derrama
        for (let k = 0; k < 5; k++) {
          const px = bx + 36 + k * 46;
          ctx.fillRect(px, cima + 12, 26, 20 + ((k * 13 + i * 7) % 26) + ola);
        }
      });

      // EL CUENCO DE LA CIUDAD al pie del macizo: bloques bajos y claros,
      // apretados contra la ladera
      repetir(ctx, cam, 158, 0.22, (x, i) => {
        const bx = x, base = 306;
        const paleta = ["#dfdbcc", "#cfcbbc", "#e8e2d2", "#c7c4b6"];
        for (let k = 0; k < 3; k++) {
          const alto = 20 + ((i * 23 + k * 11) % 24), ancho = 26 + ((k * 9) % 12);
          ctx.fillStyle = elige(paleta, i + k);
          ctx.fillRect(bx + k * 40, base - alto, ancho, alto);
          ctx.fillStyle = "rgba(60,66,66,.26)";
          ctx.fillRect(bx + k * 40, base - alto, ancho, 2);
          ctx.fillStyle = "rgba(70,78,80,.34)";
          for (let py = base - alto + 6; py < base - 4; py += 7) {
            ctx.fillRect(bx + k * 40 + 4, py, ancho - 8, 2);
          }
        }
      });

      // EL PLANO DEL SUELO DE LA BAHÍA, de la ciudad hasta la arena y sin
      // interrupciones, para que no aparezca una franja de cielo en el medio
      ctx.fillStyle = "#8d9476";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#1f5f82";                                    // EL ATLÁNTICO, frío y hondo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#2d7ba0";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 28; i++) {                                // la espuma de las crestas
        const x = (i * 67 - cam * 0.09) % 1020 - 60;
        ctx.fillStyle = "rgba(236,246,250,.30)";
        ctx.fillRect(x, 324 + ((i * 19) % 18), 18, 2);
      }
      ctx.fillStyle = "#c6b48a";                                    // la arena de este lado
      ctx.fillRect(0, 348, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#ddcda4";
      ctx.fillRect(0, 348, CFG.ANCHO_VISTA, 5);

      // LOS BOLARDOS DE GRANITO de la playa, redondeados por el mar, y una
      // lancha de pesca fondeada entre ellos
      repetir(ctx, cam, 178, 0.28, (x, i) => {
        const bx = x + 20, linea = 344;
        ctx.fillStyle = "#9a9284";
        ctx.beginPath(); ctx.ellipse(bx, linea, 26, 15, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "rgba(244,244,232,.26)";
        ctx.beginPath(); ctx.ellipse(bx - 7, linea - 5, 10, 5, 0, Math.PI, 0); ctx.fill();
        if (i % 3 === 0) {
          ctx.fillStyle = "#7a4436";
          ctx.fillRect(bx + 44, linea - 10, 46, 8);
          ctx.fillStyle = "#e0912a";
          ctx.fillRect(bx + 46, linea - 12, 42, 3);
          ctx.fillStyle = "#3b3a32";
          ctx.fillRect(bx + 64, linea - 30, 3, 20);
        }
      });

      // EL EMBARCADERO DE MADERA con sus pilotes hundidos en el agua
      repetir(ctx, cam, 268, 0.32, (x, i) => {
        const bx = x + 30, cubierta = 348;
        ctx.fillStyle = "#6a5236";
        for (const px of [10, 46, 82, 118]) ctx.fillRect(bx + px, cubierta, 8, 20);
        ctx.fillStyle = "#86694a";
        ctx.fillRect(bx, cubierta - 8, 136, 9);
        ctx.fillStyle = "rgba(234,222,192,.36)";
        ctx.fillRect(bx, cubierta - 8, 136, 3);
        ctx.fillStyle = "#3b3a32";                                  // el poste de amarre
        ctx.fillRect(bx + 120, cubierta - 22, 9, 14);
      });

      // LA CASA DE HASTIAL HOLANDÉS, blanca y con el frontón de curvas: es lo
      // que hace que se lea Ciudad del Cabo y no cualquier playa
      repetir(ctx, cam, 352, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 36;
        const techo = base - alto;
        ctx.fillStyle = "#f0ece0";                                  // el cuerpo encalado
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "rgba(90,96,88,.18)";
        ctx.fillRect(bx, techo, 96, 2);
        ctx.fillStyle = "#6a5236";                                  // el techo de paja
        ctx.beginPath();
        ctx.moveTo(bx - 8, techo);
        ctx.lineTo(bx + 48, techo - 22);
        ctx.lineTo(bx + 104, techo);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f0ece0";                                  // el hastial de curvas
        ctx.beginPath();
        ctx.moveTo(bx + 32, techo);
        ctx.quadraticCurveTo(bx + 30, techo - 20, bx + 40, techo - 24);
        ctx.quadraticCurveTo(bx + 48, techo - 34, bx + 56, techo - 24);
        ctx.quadraticCurveTo(bx + 66, techo - 20, bx + 64, techo);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(90,96,88,.22)";
        ctx.fillRect(bx + 40, techo - 20, 16, 11);                  // el ventanuco del frontón
        ctx.fillStyle = "#3f5f6a";                                  // las ventanas de postigos
        for (const px of [10, 68]) ctx.fillRect(bx + px, techo + 10, 17, 18);
        ctx.fillStyle = "#e0912a";
        ctx.fillRect(bx + 42, base - 17, 13, 17);                   // la puerta
      });

      // EL FYNBOS de la duna: matas bajas, plateadas y apretadas
      repetir(ctx, cam, 96, 0.78, (x, i) => {
        const bx = x + 14, base = 382;
        ctx.fillStyle = elige(["#6f8a6a", "#5f7a5c", "#7d9676"], i);
        ctx.beginPath(); ctx.ellipse(bx, base - 8, 15, 11, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "rgba(226,236,220,.34)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx - 9 + k * 6, base - 14 - ((k * 5) % 7), 2, 8);
        ctx.fillStyle = "#4a3f2e";
        ctx.fillRect(bx - 2, base - 9, 4, 9);
      });
      ctx.fillStyle = "#a89670";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas de la bahía y el viento que baja del macizo
      for (let i = 0; i < 6; i++) {
        const x = (i * 227 + t * 1.2) % 1040 - 60;
        const y = 92 + ((i * 53) % 70) + Math.sin(t / 22 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.5) * 4;
        ctx.fillStyle = "rgba(252,252,246,.82)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      for (let i = 0; i < 15; i++) {
        const x = (i * 163 + t * 2.6) % 1000 - 60;
        const y = 158 + ((i * 71) % 150);
        ctx.fillStyle = `rgba(246,250,250,${(0.04 + 0.05 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 52, 2);
      }
    },
  },

  giralda: {
    nombre: "España",
    cielo: [[0, "#3f86c8"], [0.4, "#8fbadd"], [0.7, "#e2d8bc"], [0.8, "#4a4034"], [1, "#221c16"]],
    suelo: { cara: "#9a9086", borde: "#b6ac9e", tierra: "#4a3e30", plataforma: "#8a5a3a", plataformaBorde: "#e0c05c" },
    acento: "#c0392b",

    bichos: ["horno", "giraldillo", "caseta", "andamio", "naranja", "peineta"],
    nombresBichos: [
      "El Horno que No Sabe su Tope",
      "El Giraldillo que Gira al Revés",
      "La Caseta sin Invitación",
      "El Andamio de la Burbuja",
      "La Naranja de Temporada",
      "La Peineta del Pleno Empleo",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "aparejador",
    nombreJefe: "El Aparejador de la Burbuja",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de Andalucía: alto, grande y blanco de tan fuerte
      ctx.fillStyle = "rgba(252,244,206,.22)";
      ctx.beginPath(); ctx.arc(196, 70, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,236,.90)";
      ctx.beginPath(); ctx.arc(196, 70, 24, 0, Math.PI * 2); ctx.fill();

      // LA CAMPIÑA DE OLIVOS, hasta donde da la vista: lomas suaves de tierra
      // ocre con los olivos plantados en hilera, que es el paisaje del paro
      // por temporada del que habla el nivel
      repetir(ctx, cam, 206, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 54 + ((i * 53) % 40);
        ctx.fillStyle = "#a98f5e";
        ctx.beginPath();
        ctx.moveTo(bx - 24, base);
        ctx.quadraticCurveTo(bx + 60, base - alto, bx + 144, base);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 11; k++) {                             // las hileras de olivos
          const px = bx - 8 + k * 14;
          const h = alto * (1 - Math.pow((k - 5) / 6.4, 2));
          ctx.fillStyle = elige(["#5f7a4a", "#536b42", "#6b8753"], i + k);
          ctx.beginPath(); ctx.arc(px, base - h * 0.62, 6, 0, Math.PI * 2); ctx.fill();
        }
      });

      // LA GIRALDA, con el cuerpo de ladrillo, el campanario encima y el
      // Giraldillo de remate; al lado el bulto de la catedral con sus pináculos
      repetir(ctx, cam, 596, 0.12, (x, i) => {
        const bx = x + 60, base = 306, cima = base - 186;
        ctx.fillStyle = "#c08a5c";                                  // el fuste de ladrillo
        ctx.fillRect(bx, cima + 56, 44, 186 - 56);
        ctx.fillStyle = "rgba(60,40,28,.22)";                       // los paños de sebka
        for (let py = cima + 70; py < base - 14; py += 14) {
          ctx.fillRect(bx + 6, py, 13, 9);
          ctx.fillRect(bx + 25, py, 13, 9);
        }
        ctx.fillStyle = "#cfa070";                                  // el campanario
        ctx.fillRect(bx + 4, cima + 26, 36, 32);
        ctx.fillStyle = "rgba(56,38,26,.44)";
        ctx.fillRect(bx + 11, cima + 34, 9, 16);
        ctx.fillRect(bx + 24, cima + 34, 9, 16);
        ctx.fillStyle = "#c08a5c";                                  // el cuerpo de remate
        ctx.fillRect(bx + 10, cima + 10, 24, 18);
        ctx.fillStyle = "#9a7a3a";                                  // el remate, liso: el
        ctx.fillRect(bx + 19, cima - 4, 6, 15);                     // Giraldillo es un BICHO
        ctx.fillRect(bx + 17, cima - 7, 10, 4);                     // y no se repite acá

        ctx.fillStyle = "#c9b48c";                                  // la catedral al lado
        ctx.fillRect(bx + 50, base - 88, 128, 88);
        ctx.fillStyle = "#b5a179";
        ctx.fillRect(bx + 50, base - 88, 128, 6);
        for (let px = bx + 58; px < bx + 176; px += 22) {           // los pináculos
          ctx.fillStyle = "#c9b48c";
          ctx.beginPath();
          ctx.moveTo(px, base - 88);
          ctx.lineTo(px + 6, base - 112);
          ctx.lineTo(px + 12, base - 88);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "rgba(66,56,38,.34)";                       // los ventanales
        for (let px = bx + 60; px < bx + 172; px += 22) ctx.fillRect(px, base - 62, 11, 30);
      });

      // EL PUEBLO BLANCO: cubos encalados con teja, apretados y sin orden
      repetir(ctx, cam, 142, 0.22, (x, i) => {
        const bx = x, base = 306;
        for (let k = 0; k < 3; k++) {
          const px = bx + k * 42, alto = 30 + ((i * 17 + k * 29) % 24), ancho = 34;
          ctx.fillStyle = elige(["#f2eee2", "#e8e2d2", "#faf6ec"], i + k);
          ctx.fillRect(px, base - alto, ancho, alto);
          ctx.fillStyle = "#b5543a";                                // la teja
          ctx.fillRect(px - 3, base - alto - 6, ancho + 6, 7);
          ctx.fillStyle = "rgba(70,62,50,.30)";
          ctx.fillRect(px + 11, base - alto + 9, 10, 12);
        }
      });

      // EL PLANO DEL SUELO SEVILLANO, del pie del pueblo hasta el adoquín y
      // de corrido: acá no hay río, hay ALBERO, la arena amarilla de la feria
      ctx.fillStyle = "#4e6b42";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#d9a94e";                                    // el albero
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e7bc63";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 34; i++) {                                // las huellas en la arena
        const x = (i * 59 - cam * 0.12) % 1020 - 50;
        ctx.fillStyle = "rgba(142,100,44,.20)";
        ctx.fillRect(x, 328 + ((i * 17) % 16), 14, 3);
      }
      ctx.fillStyle = "#9a9086";                                    // el adoquinado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#aea498";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 48; i++) {
        const x = (i * 35 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(64,58,50,.16)";
        ctx.fillRect(x, 358 + ((i * 9) % 18), 12, 4);
      }

      // LAS TINAJAS de barro al borde del albero, con su mata de geranios
      repetir(ctx, cam, 128, 0.28, (x, i) => {
        const bx = x + 16, base = 350;
        ctx.fillStyle = "#a5553a";
        ctx.beginPath(); ctx.ellipse(bx, base - 9, 11, 13, 0, Math.PI, 0); ctx.fill();
        ctx.fillRect(bx - 11, base - 9, 22, 9);
        ctx.fillStyle = "#8d4530";
        ctx.fillRect(bx - 12, base - 24, 24, 5);
        ctx.fillStyle = "#4a7a3a";                                  // la mata
        ctx.beginPath(); ctx.arc(bx, base - 31, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#c0392b";
        for (const d of [-6, 0, 6]) ctx.fillRect(bx + d, base - 37 + ((d * d) % 5), 4, 4);
      });

      // LA REJA de hierro con sus arcos, que es lo que separa el paseo
      repetir(ctx, cam, 232, 0.32, (x, i) => {
        const bx = x + 20, base = 352;
        ctx.fillStyle = "#3a332c";
        ctx.fillRect(bx, base - 34, 108, 4);
        ctx.fillRect(bx, base - 6, 108, 4);
        for (let px = bx + 4; px < bx + 106; px += 9) ctx.fillRect(px, base - 34, 3, 32);
        for (const px of [0, 104]) ctx.fillRect(bx + px, base - 42, 6, 40);
        ctx.fillStyle = "#c9a23c";                                  // los remates dorados
        for (const px of [0, 104]) ctx.fillRect(bx + px - 1, base - 46, 8, 5);
      });

      // LA CASA SEVILLANA: cal, zócalo de azulejo, balcón de hierro y geranios
      repetir(ctx, cam, 298, 0.54, (x, i) => {
        const bx = x + 34, base = 382, alto = 52;
        const techo = base - alto;
        ctx.fillStyle = elige(["#f4f0e4", "#efe8d6", "#faf6ea"], i);
        ctx.fillRect(bx, techo, 94, alto);
        ctx.fillStyle = elige(["#d9a94e", "#c9843c", "#d2b05a"], i);   // la franja ocre
        ctx.fillRect(bx, techo, 94, 7);
        ctx.fillStyle = "#b5543a";                                  // el alero de teja
        ctx.fillRect(bx - 7, techo - 8, 108, 9);
        ctx.fillStyle = "#3f6f8a";                                  // el zócalo de azulejo
        ctx.fillRect(bx, base - 14, 94, 14);
        ctx.fillStyle = "rgba(240,244,246,.44)";
        for (let px = bx + 3; px < bx + 92; px += 10) ctx.fillRect(px, base - 11, 5, 8);
        ctx.fillStyle = "rgba(246,242,230,.88)";                    // las ventanas
        for (const px of [10, 66]) ctx.fillRect(bx + px, techo + 14, 18, 20);
        ctx.fillStyle = "#3a332c";                                  // el balcón de hierro
        ctx.fillRect(bx + 6, techo + 32, 26, 3);
        for (let px = bx + 8; px < bx + 32; px += 5) ctx.fillRect(px, techo + 22, 2, 12);
        ctx.fillStyle = "#c0392b";                                  // los geranios del balcón
        for (const d of [10, 18, 26]) ctx.fillRect(bx + d, techo + 26, 4, 4);
        ctx.fillStyle = "#8a5a3a";
        ctx.fillRect(bx + 42, base - 32, 15, 18);                   // la puerta
      });

      // LOS BANCOS DE AZULEJO del paseo, bajitos y con su maceta al lado
      repetir(ctx, cam, 116, 0.78, (x, i) => {
        const bx = x + 22, base = 382;
        ctx.fillStyle = "#3f6f8a";
        ctx.fillRect(bx, base - 13, 30, 6);
        ctx.fillStyle = "rgba(240,244,246,.40)";
        for (let px = bx + 2; px < bx + 29; px += 6) ctx.fillRect(px, base - 12, 3, 4);
        ctx.fillStyle = "#2f5568";
        ctx.fillRect(bx + 2, base - 7, 5, 7);
        ctx.fillRect(bx + 23, base - 7, 5, 7);
        ctx.fillStyle = "#a5553a";
        ctx.fillRect(bx + 34, base - 9, 9, 9);
        ctx.fillStyle = "#4a7a3a";
        ctx.beginPath(); ctx.arc(bx + 38, base - 13, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8e857a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los vencejos, que en verano cruzan el cielo de Sevilla a toda velocidad
      for (let i = 0; i < 8; i++) {
        const x = (i * 197 + t * 3.4) % 1060 - 60;
        const y = 58 + ((i * 43) % 96) + Math.sin(t / 11 + i) * 12;
        ctx.fillStyle = "rgba(42,38,32,.72)";
        ctx.fillRect(x, y, 7, 2);
        ctx.fillRect(x - 3, y - 2, 4, 2);
        ctx.fillRect(x + 6, y - 2, 4, 2);
      }
      // y el temblor del calor sobre el albero
      for (let i = 0; i < 14; i++) {
        const x = (i * 157 + t * 0.5) % 1000 - 40;
        const y = 196 + ((i * 61) % 120);
        ctx.fillStyle = `rgba(252,246,216,${(0.04 + 0.05 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 58, 3);
      }
    },
  },

  seul: {
    nombre: "Corea del Sur",
    cielo: [[0, "#3f7fc4"], [0.4, "#93bada"], [0.7, "#dcdcd0"], [0.8, "#3a3c38"], [1, "#18191a"]],
    suelo: { cara: "#9a958a", borde: "#b6b1a4", tierra: "#3a352c", plataforma: "#7a4a30", plataformaBorde: "#e0b23a" },
    acento: "#c0392b",

    bichos: ["ginseng", "tambor", "bandeja", "poste", "grua", "engranaje"],
    nombresBichos: [
      "La Raíz de Ginseng",
      "El Tambor Descompensado",
      "La Bandeja que No Reparte",
      "El Poste del Descampado",
      "La Grúa del Milagro",
      "El Engranaje Gastado",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "chaebol",
    nombreJefe: "El Presidente del Chaebol",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de otoño, limpio y chiquito
      ctx.fillStyle = "rgba(252,248,224,.20)";
      ctx.beginPath(); ctx.arc(172, 82, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.86)";
      ctx.beginPath(); ctx.arc(172, 82, 21, 0, Math.PI * 2); ctx.fill();

      // LOS PICOS DE GRANITO DE BUKHANSAN: la roca pelada y angulosa que se
      // ve desde cualquier punto de Seúl
      repetir(ctx, cam, 164, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 96 + ((i * 59) % 68);
        ctx.fillStyle = "#8d96a0";
        ctx.beginPath();
        ctx.moveTo(bx - 14, base);
        ctx.lineTo(bx + 30, base - alto);
        ctx.lineTo(bx + 46, base - alto + 20);
        ctx.lineTo(bx + 62, base - alto + 6);
        ctx.lineTo(bx + 104, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(246,248,250,.26)";                   // la cara iluminada
        ctx.beginPath();
        ctx.moveTo(bx + 30, base - alto);
        ctx.lineTo(bx + 46, base - alto + 20);
        ctx.lineTo(bx + 18, base);
        ctx.lineTo(bx - 14, base);
        ctx.closePath(); ctx.fill();
      });

      // LA SILUETA DE SEÚL: torres de vidrio apretadas y, saliendo del montón,
      // la TORRE DE NAMSAN con su mirador redondo
      repetir(ctx, cam, 372, 0.12, (x, i) => {
        const bx = x, base = 306;
        for (let k = 0; k < 7; k++) {
          const px = bx + k * 26, alto = 54 + ((i * 31 + k * 43) % 86);
          ctx.fillStyle = elige(["#7f93a4", "#8ea2b2", "#6f8496"], i + k);
          ctx.fillRect(px, base - alto, 22, alto);
          ctx.fillStyle = "rgba(226,238,246,.20)";
          for (let py = base - alto + 6; py < base - 6; py += 9) ctx.fillRect(px + 3, py, 16, 4);
        }
        const tx = bx + 196, cima = base - 188;                    // la torre de Namsan
        ctx.fillStyle = "#6a7a86";
        ctx.fillRect(tx, cima + 40, 11, 188 - 40);
        ctx.fillStyle = "#5c6b76";
        ctx.fillRect(tx - 11, cima + 30, 33, 18);                  // el mirador
        ctx.fillRect(tx - 7, cima + 20, 25, 12);
        ctx.fillStyle = "rgba(230,242,248,.34)";
        ctx.fillRect(tx - 9, cima + 34, 29, 5);
        ctx.fillStyle = "#6a7a86";
        ctx.fillRect(tx + 3, cima, 5, 22);                         // la antena
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(tx + 2, cima - 4, 7, 4);
      });

      // LOS TEJADOS HANOK DEL BARRIO VIEJO, con el alero curvado hacia arriba
      repetir(ctx, cam, 126, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 22 + ((i * 23) % 16);
        ctx.fillStyle = elige(["#d6cdb8", "#c8bfa8", "#e0d8c2"], i);
        ctx.fillRect(bx + 8, base - alto, 44, alto);               // el cuerpo de madera
        ctx.fillStyle = "#6b7078";                                 // la teja, con las dos puntas
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - alto);
        ctx.quadraticCurveTo(bx + 30, base - alto - 15, bx + 64, base - alto);
        ctx.lineTo(bx + 64, base - alto + 6);
        ctx.quadraticCurveTo(bx + 30, base - alto - 7, bx - 4, base - alto + 6);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(60,62,66,.34)";
        ctx.fillRect(bx + 24, base - alto + 10, 12, 14);
      });

      // EL PLANO DEL SUELO DE SEÚL, del pie del barrio hasta la vereda y de
      // corrido: en lugar de un río va EL MAR DE TEJADOS, que es lo que se ve
      // mirando el casco antiguo desde arriba
      ctx.fillStyle = "#3f5a3e";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#5c6269";                                   // la marea de teja
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 40; i++) {                               // cada lomo de tejado
        const fila = i % 2;
        const x = (i * 42 - cam * 0.14) % 1060 - 60;
        const y = 322 + fila * 14;
        ctx.fillStyle = fila ? "#6b7078" : "#767c84";
        ctx.beginPath();
        ctx.moveTo(x, y + 11);
        ctx.quadraticCurveTo(x + 15, y - 5, x + 30, y + 11);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(226,232,238,.16)";
        ctx.fillRect(x + 4, y + 4, 22, 2);
      }
      ctx.fillStyle = "#9a958a";                                   // el empedrado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#aea89a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);

      // LAS TINAJAS DE ONGGI en su terraza, que es donde fermenta todo
      repetir(ctx, cam, 142, 0.28, (x, i) => {
        const bx = x + 14, base = 350;
        for (let k = 0; k < 3; k++) {
          const px = bx + k * 17, r = 7 - (k % 2);
          ctx.fillStyle = "#5a4330";
          ctx.beginPath(); ctx.ellipse(px, base - r, r, r + 3, 0, Math.PI, 0); ctx.fill();
          ctx.fillRect(px - r, base - r, r * 2, r);
          ctx.fillStyle = "#3a2c20";
          ctx.fillRect(px - r - 1, base - r * 2 - 2, r * 2 + 2, 3);
        }
      });

      // (acá iba el muro del palacio: se sacó porque tapaba entero el mar de
      // tejados, que es la banda que reemplaza al río en este distrito. Es el
      // mismo error que los arcos de Fez: una capa a 0,32 se come la de 318-350.)

      // LA CASA HANOK de la calle: viga a la vista, paneles de papel y alero
      repetir(ctx, cam, 324, 0.54, (x, i) => {
        const bx = x + 38, base = 382, alto = 44;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e8dfc8", "#ddd3ba", "#f0e8d2"], i);
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "#6b4a30";                                 // el entramado de madera
        ctx.fillRect(bx, techo, 96, 5);
        ctx.fillRect(bx, base - 6, 96, 6);
        for (const px of [0, 46, 91]) ctx.fillRect(bx + px, techo, 5, alto);
        ctx.fillStyle = "#5c6269";                                 // el alero curvado
        ctx.beginPath();
        ctx.moveTo(bx - 14, techo);
        ctx.quadraticCurveTo(bx + 48, techo - 24, bx + 110, techo);
        ctx.lineTo(bx + 110, techo + 8);
        ctx.quadraticCurveTo(bx + 48, techo - 14, bx - 14, techo + 8);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(248,244,228,.90)";                   // los paneles de papel
        for (const px of [9, 55]) {
          ctx.fillRect(bx + px, techo + 12, 30, 22);
          ctx.fillStyle = "rgba(107,74,48,.42)";
          for (let k = 1; k < 3; k++) ctx.fillRect(bx + px + k * 10, techo + 12, 2, 22);
          ctx.fillRect(bx + px, techo + 22, 30, 2);
          ctx.fillStyle = "rgba(248,244,228,.90)";
        }
      });

      // LOS CRISANTEMOS en maceta, que es lo que sacan a la vereda en otoño
      repetir(ctx, cam, 104, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#7a5438";
        ctx.fillRect(bx, base - 9, 18, 9);
        ctx.fillStyle = "#5f4028";
        ctx.fillRect(bx - 1, base - 11, 20, 3);
        const flores = ["#e0b23a", "#c0392b", "#e8e0c8", "#c87a3a"];
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = "#4a7a3a";
          ctx.fillRect(bx + 3 + k * 6, base - 16, 2, 6);
          ctx.fillStyle = elige(flores, i + k);
          ctx.fillRect(bx + 2 + k * 6, base - 20, 5, 5);
        }
      });
      ctx.fillStyle = "#8f8a7e";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los pétalos que bajan en remolino
      for (let i = 0; i < 20; i++) {
        const x = (i * 143 + t * 0.6 + Math.sin(t / 26 + i) * 26) % 1000 - 40;
        const y = (i * 79 + t * 1.1) % 460;
        ctx.fillStyle = ["rgba(246,210,220,.80)", "rgba(240,186,200,.74)", "rgba(250,226,232,.70)"][i % 3];
        ctx.fillRect(x, y, 3, 2);
      }
      // y las urracas, que en Corea están en todos lados
      for (let i = 0; i < 4; i++) {
        const x = (i * 281 + t * 1.5) % 1050 - 60;
        const y = 76 + ((i * 41) % 56) + Math.sin(t / 18 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.6) * 3;
        ctx.fillStyle = "rgba(32,32,36,.78)";
        ctx.fillRect(x, y, 6, 2);
        ctx.fillStyle = "rgba(240,240,244,.80)";
        ctx.fillRect(x - 4, y - ala, 4, 2);
        ctx.fillRect(x + 6, y - ala, 4, 2);
      }
    },
  },

  italia: {
    nombre: "Italia",
    cielo: [[0, "#4a86c4"], [0.4, "#93b9d4"], [0.7, "#e6dcbc"], [0.8, "#3a332a"], [1, "#1a1610"]],
    suelo: { cara: "#b89a6a", borde: "#d4b784", tierra: "#5a4428", plataforma: "#8a6a42", plataformaBorde: "#c6b268" },
    acento: "#c0392b",

    bichos: ["pizza", "vespa", "torre", "gelato", "espresso", "coliseo"],
    nombresBichos: [
      "La Pizza que No Se Reparte",
      "La Vespa que Confunde Moverse con Mudarse",
      "La Torre que No Sabe Quién la Inclina",
      "El Gelato que No Quiere Derretirse",
      "El Espresso del Crecimiento Eterno",
      "El Coliseo que Sigue Apilando Piedras",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "nonno",
    nombreJefe: "El Nonno del Milagro Italiano",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de mediodía, alto y sin pedir permiso
      ctx.fillStyle = "rgba(255,248,214,.30)";
      ctx.beginPath(); ctx.arc(612, 72, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,232,.80)";
      ctx.beginPath(); ctx.arc(612, 72, 26, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES FINITAS de verano, estiradas y sin cuerpo
      repetir(ctx, cam, 324, 0.03, (x, i) => {
        const bx = x, by = 44 + ((i * 53) % 62);
        ctx.fillStyle = "rgba(252,250,242,.42)";
        ctx.fillRect(bx, by, 112, 7);
        ctx.fillRect(bx + 26, by - 6, 64, 6);
      });

      // LOS APENINOS lejos, apenas una silueta azulada
      repetir(ctx, cam, 262, 0.04, (x, i) => {
        const bx = x, base = 300, alto = 104 + ((i * 43) % 58);
        ctx.fillStyle = "rgba(122,146,168,.44)";
        ctx.beginPath();
        ctx.moveTo(bx - 40, base);
        ctx.lineTo(bx + 56, base - alto);
        ctx.lineTo(bx + 150, base);
        ctx.closePath(); ctx.fill();
      });

      // LAS LOMAS CON SUS CIPRESES, que es la postal de la Toscana
      repetir(ctx, cam, 204, 0.06, (x, i) => {
        const bx = x, base = 306, alto = 62 + ((i * 37) % 38);
        ctx.fillStyle = elige(["#8aa05a", "#7b9450", "#97a862"], i);
        ctx.beginPath();
        ctx.moveTo(bx - 26, base);
        ctx.quadraticCurveTo(bx + 60, base - alto, bx + 146, base);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 4; k++) {                      // la hilera de cipreses
          const cx = bx + 22 + k * 28, cy = base - alto * 0.52 + k * 7;
          ctx.fillStyle = "#3f5c33";
          ctx.beginPath();
          ctx.moveTo(cx, cy - 26);
          ctx.quadraticCurveTo(cx + 6, cy - 10, cx + 4, cy);
          ctx.lineTo(cx - 4, cy);
          ctx.quadraticCurveTo(cx - 6, cy - 10, cx, cy - 26);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL DUOMO: la cúpula de ladrillo con su linterna, y los techos de teja
      // apretados alrededor. Cúpula, no torre: la torre es un bicho
      repetir(ctx, cam, 486, 0.12, (x, i) => {
        const bx = x + 60, base = 306;
        ctx.fillStyle = "#e0d6bc";                         // el tambor de la cúpula
        ctx.fillRect(bx, base - 76, 68, 76);
        ctx.fillStyle = "rgba(128,112,86,.34)";
        for (let px = bx + 8; px < bx + 62; px += 18) ctx.fillRect(px, base - 60, 10, 24);
        ctx.fillStyle = "#a8572f";                         // LA CÚPULA
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - 76);
        ctx.quadraticCurveTo(bx + 34, base - 150, bx + 72, base - 76);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(242,234,214,.52)";         // los nervios de piedra
        ctx.lineWidth = 3;
        for (const d of [8, 34, 60]) {
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 78);
          ctx.quadraticCurveTo(bx + (d + 34) / 2, base - 100, bx + 34, base - 112);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
        ctx.fillStyle = "#e0d6bc";                         // la linterna, apoyada en la cima
        ctx.fillRect(bx + 28, base - 130, 13, 19);
        ctx.fillStyle = "#a8572f";
        ctx.beginPath();
        ctx.moveTo(bx + 25, base - 130);
        ctx.lineTo(bx + 34, base - 143);
        ctx.lineTo(bx + 44, base - 130);
        ctx.closePath(); ctx.fill();
      });

      // EL CASERÍO EN LA LOMA: ocre y terracota, persianas de madera y la ropa
      // colgada de ventana a ventana, que no falta nunca
      repetir(ctx, cam, 118, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 48 + ((i * 23) % 20);
        ctx.fillStyle = elige(["#d8a862", "#c98a4e", "#e0b878", "#bf7f4a"], i);
        ctx.fillRect(bx, base - alto, 50, alto);
        ctx.fillStyle = "#a8572f";                         // el alero de teja
        ctx.fillRect(bx - 3, base - alto - 6, 56, 7);
        ctx.fillStyle = "rgba(70,56,40,.42)";
        for (let px = bx - 3; px < bx + 53; px += 7) ctx.fillRect(px, base - alto - 6, 3, 7);
        ctx.fillStyle = "#6a8a5a";                         // las persianas, siempre verdes
        for (let py = base - alto + 10; py < base - 16; py += 19) {
          ctx.fillRect(bx + 7, py, 11, 13);
          ctx.fillRect(bx + 31, py, 11, 13);
        }
        if (i % 2 === 0) {                                 // LA ROPA TENDIDA
          const ry = base - alto + 16;
          ctx.strokeStyle = "rgba(60,52,40,.42)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(bx + 44, ry); ctx.lineTo(bx + 70, ry + 5); ctx.stroke();
          for (let k = 0; k < 4; k++) {
            ctx.fillStyle = elige(["#f2ece0", "#e8d2d2", "#d6e2ea", "#f0e4c2"], i + k);
            ctx.fillRect(bx + 47 + k * 6, ry + 1 + k, 5, 9);
          }
        }
      });

      // EL SUELO: del pie de las casas al adoquín, sin cortes. En el medio va
      // EL VIÑEDO con sus hileras, que es lo que se ve desde cualquier loma
      ctx.fillStyle = "#5c7342";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#8a9a56";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 30; i++) {                       // las hileras de la viña
        const x = (i * 58 - cam * 0.16) % 1040 - 60;
        ctx.fillStyle = elige(["#6f8a46", "#7d9850", "#64803e"], i);
        ctx.fillRect(x, 320, 44, 12);
        ctx.fillRect(x + 8, 335, 44, 12);
        ctx.fillStyle = "rgba(58,48,32,.26)";
        for (let k = 0; k < 6; k++) {                      // los postes
          ctx.fillRect(x + k * 8, 318, 2, 14);
          ctx.fillRect(x + 8 + k * 8, 333, 2, 14);
        }
      }
      ctx.fillStyle = "#b0a894";                           // el adoquinado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#c2baa6";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 46; i++) {
        const x = (i * 35 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(70,62,48,.16)";
        ctx.fillRect(x, 357 + ((i * 13) % 20), 11, 4);
      }

      // LA FÁBRICA DEL MILAGRO: la nave de techo en dientes de sierra y las
      // chimeneas humeando, que es de lo que vivieron aquellos años
      repetir(ctx, cam, 356, 0.28, (x, i) => {
        const bx = x + 24, base = 350;
        ctx.fillStyle = "#8e8578";
        ctx.fillRect(bx, base - 34, 128, 34);
        for (let k = 0; k < 6; k++) {                      // el techo en dientes de sierra
          const px = bx + k * 22;
          ctx.fillStyle = "#6e665a";
          ctx.beginPath();
          ctx.moveTo(px, base - 34);
          ctx.lineTo(px, base - 48);
          ctx.lineTo(px + 22, base - 34);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(188,208,214,.46)";         // el vidrio del diente
          ctx.fillRect(px + 2, base - 46, 5, 11);
        }
        ctx.fillStyle = "#7a7064";                         // la chimenea
        ctx.fillRect(bx + 104, base - 96, 13, 62);
        ctx.fillStyle = "#5f564c";
        ctx.fillRect(bx + 101, base - 100, 19, 6);
        ctx.fillStyle = "rgba(206,206,198,.36)";
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 106 - k * 5, base - 110 - k * 8, 13, 6);
        ctx.fillStyle = "rgba(240,236,220,.42)";           // los ventanucos de la nave
        for (let px = bx + 6; px < bx + 100; px += 15) ctx.fillRect(px, base - 24, 9, 12);
      });

      // LA TRATTORIA: el toldo a rayas y las mesitas en la vereda
      repetir(ctx, cam, 298, 0.54, (x, i) => {
        const bx = x + 36, base = 382, alto = 50;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e0c89a", "#d8b682", "#e6d2a8"], i);
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "#a8572f";
        ctx.fillRect(bx - 2, techo - 5, 100, 6);
        for (let k = 0; k < 8; k++) {                      // EL TOLDO a rayas
          ctx.fillStyle = k % 2 ? "#c08a3c" : "#f4eede";
          ctx.beginPath();
          ctx.moveTo(bx + 2 + k * 12, techo + 10);
          ctx.lineTo(bx + 14 + k * 12, techo + 10);
          ctx.lineTo(bx + 11 + k * 12, techo + 23);
          ctx.lineTo(bx + 5 + k * 12, techo + 23);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#6a8a5a";                         // la puerta y la ventana
        ctx.fillRect(bx + 10, base - 24, 18, 24);
        ctx.fillStyle = "rgba(244,238,224,.72)";
        ctx.fillRect(bx + 54, base - 26, 30, 18);
        ctx.fillStyle = "#6b5a44";                         // las mesitas de la vereda
        for (const px of [34, 74]) {
          ctx.fillRect(bx + px, base - 11, 14, 2);
          ctx.fillRect(bx + px + 6, base - 9, 2, 9);
          ctx.fillRect(bx + px + 2, base - 1, 10, 2);
        }
      });

      // LOS GERANIOS en maceta y el caño de la plaza
      repetir(ctx, cam, 106, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#a8572f";
        ctx.fillRect(bx, base - 9, 15, 9);
        ctx.fillStyle = "#8c4524";
        ctx.fillRect(bx - 1, base - 11, 17, 3);
        ctx.fillStyle = "#4a7a3a";                         // las hojas
        ctx.fillRect(bx + 2, base - 16, 11, 5);
        ctx.fillStyle = "#c0392b";                         // las flores rojas
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.arc(bx + 3 + k * 5, base - 18, 2.6, 0, Math.PI * 2); ctx.fill();
        }
        if (i % 3 === 0) {                                 // el caño de agua de la plaza
          ctx.fillStyle = "#7a7268";
          ctx.fillRect(bx + 44, base - 30, 9, 30);
          ctx.fillRect(bx + 38, base - 2, 21, 2);
          ctx.fillStyle = "rgba(160,200,216,.56)";
          ctx.fillRect(bx + 40, base - 24, 3, 12);
        }
      });
      ctx.fillStyle = "#9a9284";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el calor que tiembla sobre el adoquín
      for (let i = 0; i < 16; i++) {
        const x = (i * 61 + Math.sin(t / 26 + i) * 7) % 1000 - 40;
        ctx.fillStyle = "rgba(255,248,220,.10)";
        ctx.fillRect(x, 344 + ((i * 7) % 30), 26, 2);
      }
      // y las golondrinas, que en verano no paran quietas
      for (let i = 0; i < 5; i++) {
        const x = (i * 213 + t * 2.1) % 1060 - 60;
        const y = 76 + ((i * 47) % 58) + Math.sin(t / 13 + i) * 11;
        const ala = Math.sin(t / 5 + i * 1.7) * 4;
        ctx.fillStyle = "rgba(42,38,34,.70)";
        ctx.fillRect(x, y, 3, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 3, y - ala, 5, 2);
      }
    },
  },

  manhattan: {
    nombre: "Estados Unidos",
    cielo: [[0, "#2b6fae"], [0.4, "#7fa8c4"], [0.7, "#e8d8bc"], [0.8, "#2e2a26"], [1, "#141210"]],
    suelo: { cara: "#6b6a66", borde: "#8a8884", tierra: "#3a3632", plataforma: "#8a6a3a", plataformaBorde: "#e8b41c" },
    acento: "#c0392b",

    bichos: ["hamburguesa", "carrito", "beisbol", "cohete", "dolar", "fichador"],
    nombresBichos: [
      "La Hamburguesa del Récord a Superar",
      "El Carrito que No Resta las Importaciones",
      "La Pelota de las Tres Razones",
      "El Cohete que Mueve la Curva de Más",
      "El Dólar que Se Cree Riqueza",
      "El Fichador del Contrato Olvidado",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "aguila",
    nombreJefe: "El Águila que Confunde Corto con Largo",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol bajo del atardecer, metido entre las torres
      ctx.fillStyle = "rgba(255,226,170,.26)";
      ctx.beginPath(); ctx.arc(152, 120, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,206,.82)";
      ctx.beginPath(); ctx.arc(152, 120, 22, 0, Math.PI * 2); ctx.fill();

      // las nubes largas del río
      repetir(ctx, cam, 342, 0.03, (x, i) => {
        const by = 34 + ((i * 53) % 52);
        ctx.fillStyle = "rgba(246,242,236,.42)";
        ctx.fillRect(x, by, 132, 8);
        ctx.fillRect(x + 26, by - 6, 78, 6);
      });

      // LA ESTATUA en su isla, chiquita y lejos, que es como se la ve de verdad
      repetir(ctx, cam, 846, 0.05, (x, i) => {
        const bx = x + 120, base = 318;
        ctx.fillStyle = "rgba(118,132,124,.72)";
        ctx.fillRect(bx - 12, base - 26, 26, 26);          // el pedestal
        ctx.fillRect(bx - 6, base - 44, 14, 18);
        ctx.fillStyle = "rgba(136,176,158,.86)";           // el verdín de la estatua
        ctx.fillRect(bx - 4, base - 70, 10, 26);           // el cuerpo
        ctx.fillRect(bx - 7, base - 58, 4, 12);            // el brazo de la tabla
        ctx.fillRect(bx + 5, base - 82, 3, 14);            // el brazo de la antorcha
        ctx.fillRect(bx - 3, base - 78, 8, 8);             // la cabeza
        for (let k = 0; k < 5; k++) {                      // la corona de puntas
          ctx.fillRect(bx - 4 + k * 3, base - 82 - (k % 2 ? 3 : 2), 2, 3);
        }
        ctx.fillStyle = "rgba(255,226,140,.92)";
        ctx.fillRect(bx + 4, base - 86, 5, 5);             // la llama
      });

      // LOS RASCACIELOS, con sus ventanas encendidas y el tanque de agua arriba
      repetir(ctx, cam, 94, 0.12, (x, i) => {
        const bx = x, base = 318;
        const alto = 92 + ((i * 47) % 128);
        ctx.fillStyle = elige(["#53585e", "#474c52", "#5d636a"], i);
        ctx.fillRect(bx, base - alto, 40, alto);
        ctx.fillStyle = "rgba(28,30,34,.40)";
        ctx.fillRect(bx, base - alto, 40, 3);
        for (let py = base - alto + 8; py < base - 8; py += 11) {   // las ventanas
          for (let px = bx + 4; px < bx + 36; px += 9) {
            ctx.fillStyle = ((px + py + i) % 5) < 2
              ? "rgba(255,226,150,.82)" : "rgba(60,70,80,.52)";
            ctx.fillRect(px, py, 5, 6);
          }
        }
        if (i % 3 === 0) {                                 // EL TANQUE DE AGUA del techo
          ctx.fillStyle = "#6b4a2a";
          ctx.fillRect(bx + 12, base - alto - 15, 16, 12);
          ctx.beginPath();
          ctx.moveTo(bx + 10, base - alto - 15);
          ctx.lineTo(bx + 20, base - alto - 23);
          ctx.lineTo(bx + 30, base - alto - 15);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#4a3420";
          for (const d of [13, 19, 25]) ctx.fillRect(bx + d, base - alto - 3, 2, 3);
        }
      });

      // LAS CASAS DE PIEDRA ROJIZA, con su escalinata y la escalera de incendios
      repetir(ctx, cam, 104, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 58 + ((i * 23) % 22);
        ctx.fillStyle = elige(["#8a4e3c", "#7a4434", "#945847"], i);
        ctx.fillRect(bx, base - alto, 44, alto);
        ctx.fillStyle = "rgba(40,30,24,.34)";
        ctx.fillRect(bx, base - alto, 44, 4);
        ctx.fillStyle = "rgba(236,230,214,.60)";           // las ventanas altas
        for (let py = base - alto + 11; py < base - 20; py += 17) {
          ctx.fillRect(bx + 6, py, 11, 12);
          ctx.fillRect(bx + 27, py, 11, 12);
        }
        ctx.strokeStyle = "rgba(34,32,30,.56)";            // LA ESCALERA DE INCENDIOS
        ctx.lineWidth = 1;
        for (let py = base - alto + 9; py < base - 14; py += 17) {
          ctx.beginPath();
          ctx.moveTo(bx + 3, py + 14); ctx.lineTo(bx + 41, py + 14); ctx.stroke();
          for (let px = bx + 5; px < bx + 40; px += 6) {
            ctx.beginPath(); ctx.moveTo(px, py + 14); ctx.lineTo(px, py + 9); ctx.stroke();
          }
        }
        ctx.fillStyle = "#3a2e26";
        ctx.fillRect(bx + 17, base - 19, 12, 19);          // la puerta
        ctx.fillStyle = "#6b6a66";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 14 - k, base - 4 + k, 18 + k * 2, 2);   // la escalinata
      });

      // EL SUELO: del pie de las casas al asfalto, sin cortes. En el medio va
      // EL RÍO con el puente colgante, que es la postal de la ciudad
      ctx.fillStyle = "#3f6b42";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#2f5a74";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#3f7290";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 28; i++) {
        const x = (i * 62 - cam * 0.16) % 1060 - 60;
        ctx.fillStyle = "rgba(226,238,244,.26)";
        ctx.fillRect(x, 330 + ((i * 11) % 14), 20, 2);
      }
      /* el puente: dos torres de piedra y los cables entre ellas */
      for (let i = 0; i < 4; i++) {
        const bx = (i * 300 - cam * 0.16) % 1200 - 180;
        ctx.strokeStyle = "rgba(226,222,210,.66)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, 330);
        ctx.quadraticCurveTo(bx + 70, 348, bx + 140, 330);
        ctx.stroke();
        for (let k = 14; k < 130; k += 14) {
          const t2 = k / 140;
          const y = 330 + 36 * t2 * (1 - t2) * 2;
          ctx.beginPath(); ctx.moveTo(bx + k, y); ctx.lineTo(bx + k, 344); ctx.stroke();
        }
        ctx.lineWidth = 1;
        ctx.fillStyle = "rgba(188,166,140,.88)";           // las torres
        for (const d of [0, 140]) {
          ctx.fillRect(bx + d - 5, 318, 11, 28);
          ctx.fillStyle = "rgba(60,54,46,.42)";
          ctx.fillRect(bx + d - 3, 326, 3, 8); ctx.fillRect(bx + d + 1, 326, 3, 8);
          ctx.fillStyle = "rgba(188,166,140,.88)";
        }
        ctx.fillStyle = "rgba(146,128,106,.80)";
        ctx.fillRect(bx - 6, 344, 152, 3);                 // el tablero
      }
      ctx.fillStyle = "#4e4c48";                           // el asfalto
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#6b6a66";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 24; i++) {                       // la línea discontinua
        const x = (i * 46 - cam * 0.5) % 1020 - 40;
        ctx.fillStyle = "rgba(240,224,140,.70)";
        ctx.fillRect(x, 368, 22, 3);
      }

      // EL DINER de la esquina, con su neón y sus banquetas
      repetir(ctx, cam, 300, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 48;
        const techo = base - alto;
        ctx.fillStyle = "#cfd4d8";                         // el cuerpo de chapa
        ctx.fillRect(bx, techo, 98, alto);
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(bx, techo, 98, 7);                    // la franja roja
        ctx.fillStyle = "#3f7fb5";
        ctx.fillRect(bx, techo + 7, 98, 4);
        ctx.fillStyle = "rgba(252,226,150,.86)";           // los ventanales encendidos
        for (const px of [8, 40, 72]) ctx.fillRect(bx + px, techo + 18, 22, 20);
        ctx.fillStyle = "rgba(48,44,40,.46)";
        for (const px of [8, 40, 72]) ctx.fillRect(bx + px, techo + 27, 22, 2);
        ctx.fillStyle = elige(["#e8542c", "#3f9ac0"], i);  // el cartel de neón
        ctx.fillRect(bx + 24, techo - 16, 50, 13);
        ctx.fillStyle = "rgba(252,248,236,.80)";
        for (let px = bx + 28; px < bx + 70; px += 7) ctx.fillRect(px, techo - 12, 4, 5);
        ctx.fillStyle = "#6b6a66";
        ctx.fillRect(bx + 46, techo - 3, 6, 3);
      });

      // LOS HIDRANTES y la boca del subterráneo
      repetir(ctx, cam, 98, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(bx + 2, base - 13, 7, 13);            // el hidrante
        ctx.fillRect(bx, base - 9, 11, 4);
        ctx.fillRect(bx + 3, base - 16, 5, 3);
        if (i % 3 === 0) {                                 // la escalera del subte
          ctx.fillStyle = "#2e3a34";
          ctx.fillRect(bx + 28, base - 22, 26, 22);
          ctx.fillStyle = "#4a5a50";
          ctx.fillRect(bx + 31, base - 19, 20, 19);
          ctx.fillStyle = "#1e2a24";
          ctx.fillRect(bx + 50, base - 34, 3, 16);         // el poste con el globo
          ctx.fillStyle = "#5f9a4a";
          ctx.beginPath(); ctx.arc(bx + 52, base - 36, 4, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.fillStyle = "#5a5854";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el vapor que sale de las alcantarillas, que no para nunca
      for (let i = 0; i < 10; i++) {
        const x = (i * 163 - 40) % 1000;
        const subida = (t * 0.9 + i * 37) % 70;
        ctx.fillStyle = "rgba(228,228,226,." + (24 - Math.round(subida / 5)) + ")";
        ctx.fillRect(x, 372 - subida, 14 + Math.round(subida / 5), 6);
      }
      // y el resplandor del atardecer colándose entre las torres
      for (let i = 0; i < 12; i++) {
        const x = (i * 71 + Math.sin(t / 28 + i) * 6) % 1000 - 40;
        ctx.fillStyle = "rgba(255,226,170,.09)";
        ctx.fillRect(x, 120 + ((i * 17) % 160), 3, 40);
      }
    },
  },

  moscu: {
    nombre: "Rusia",
    cielo: [[0, "#3f6f9a"], [0.4, "#8fa8bc"], [0.7, "#dfe4e6"], [0.8, "#2a2c30"], [1, "#141618"]],
    suelo: { cara: "#cfd6da", borde: "#eef2f4", tierra: "#4a4e52", plataforma: "#8a6a4a", plataformaBorde: "#c0392b" },
    acento: "#c0392b",

    bichos: ["samovar", "oso", "matrioshka", "termometro", "ajedrez", "sputnik"],
    nombresBichos: [
      "El Samovar que No Despeja la Y",
      "El Oso que Olvida el Producto Marginal",
      "La Matrioshka del Salario Rígido",
      "El Termómetro de las Dos Brechas",
      "La Torre que No Mide el Gasto",
      "El Sputnik del Dinero Mal Contado",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "zar",
    nombreJefe: "El Zar que Decreta la Respuesta",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de invierno, pálido y sin fuerza
      ctx.fillStyle = "rgba(240,244,248,.22)";
      ctx.beginPath(); ctx.arc(576, 76, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(248,250,252,.62)";
      ctx.beginPath(); ctx.arc(576, 76, 21, 0, Math.PI * 2); ctx.fill();

      // el cielo cargado, en capas bajas
      repetir(ctx, cam, 266, 0.03, (x, i) => {
        const by = 40 + ((i * 51) % 64);
        ctx.fillStyle = "rgba(214,222,228,.44)";
        ctx.fillRect(x, by, 128, 13);
        ctx.fillRect(x + 20, by - 7, 82, 8);
      });

      // EL BOSQUE DE ABEDULES, troncos blancos con sus manchas
      repetir(ctx, cam, 152, 0.06, (x, i) => {
        const bx = x, base = 318;
        const alto = 62 + ((i * 31) % 34);
        ctx.fillStyle = "rgba(238,242,244,.80)";
        ctx.fillRect(bx, base - alto, 5, alto);
        ctx.fillStyle = "rgba(60,62,66,.46)";
        for (let py = base - alto + 8; py < base - 6; py += 13) {
          ctx.fillRect(bx, py, 3, 2);
          ctx.fillRect(bx + 3, py + 6, 2, 2);
        }
        ctx.fillStyle = "rgba(96,110,104,.56)";       // las ramas peladas
        for (const dy of [0.22, 0.4]) {
          ctx.fillRect(bx - 7, base - alto * (1 - dy), 7, 2);
          ctx.fillRect(bx + 5, base - alto * (1 - dy) - 4, 8, 2);
        }
      });

      // LA CATEDRAL DE LAS CÚPULAS: cada una de un color y con su espiral
      repetir(ctx, cam, 486, 0.12, (x, i) => {
        const bx = x + 60, base = 318;
        ctx.fillStyle = "#c9b48a";                     // el cuerpo de ladrillo
        ctx.fillRect(bx, base - 72, 104, 72);
        ctx.fillStyle = "rgba(120,100,74,.34)";
        for (let px = bx + 8; px < bx + 98; px += 18) ctx.fillRect(px, base - 54, 10, 30);
        /* las cúpulas de cebolla, de distinto alto y color */
        const cupulas = [[14, 30, "#3f7fb5"], [40, 46, "#c0392b"], [66, 34, "#4a9a5a"], [88, 26, "#e8b43c"]];
        for (const [dx, alto, color] of cupulas) {
          const cx = bx + dx + 8, cima = base - 72 - alto;
          ctx.fillStyle = "#b5a078";                   // el tamborcito
          ctx.fillRect(cx - 7, base - 84, 14, 12);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(cx - 10, base - 84);
          ctx.quadraticCurveTo(cx - 13, cima + 8, cx, cima);
          ctx.quadraticCurveTo(cx + 13, cima + 8, cx + 10, base - 84);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(246,246,240,.46)";     // la espiral
          for (let k = 0; k < 3; k++) {
            ctx.fillRect(cx - 8 + k * 7, cima + 10 + k * 3, 3, alto - 14);
          }
          ctx.fillStyle = "#e8c45a";                   // la cruz de arriba
          ctx.fillRect(cx - 1, cima - 7, 3, 8);
          ctx.fillRect(cx - 3, cima - 5, 7, 2);
        }
      });

      // LOS BLOQUES DE DEPARTAMENTOS, en pastel y todos iguales
      repetir(ctx, cam, 122, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 54 + ((i * 17) % 20);
        ctx.fillStyle = elige(["#b9c2c6", "#c8bfae", "#a8b4bc", "#c2b2b2"], i);
        ctx.fillRect(bx, base - alto, 50, alto);
        ctx.fillStyle = "rgba(240,244,246,.82)";       // la nieve del alero
        ctx.fillRect(bx - 2, base - alto - 4, 54, 5);
        for (let py = base - alto + 9; py < base - 12; py += 14) {
          for (const px of [6, 20, 34]) {
            ctx.fillStyle = ((px + py + i) % 4) < 2
              ? "rgba(252,226,160,.80)" : "rgba(72,84,92,.60)";
            ctx.fillRect(bx + px, py, 9, 9);
          }
        }
        ctx.fillStyle = "#4a3e32";
        ctx.fillRect(bx + 20, base - 16, 11, 16);      // la puerta
      });

      // EL SUELO: del pie de los bloques al adoquín, sin cortes. En el medio va
      // EL RÍO HELADO, con las placas de hielo trabadas entre sí
      ctx.fillStyle = "#e8eef0";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#6f94a8";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 26; i++) {                   // las placas de hielo
        const x = (i * 68 - cam * 0.16) % 1060 - 60;
        const fila = i % 2;
        ctx.fillStyle = elige(["#cfe0e6", "#bed4dc", "#dcebef"], i);
        ctx.fillRect(x, 320 + fila * 14, 60, 13);
        ctx.fillStyle = "rgba(90,118,132,.42)";
        ctx.fillRect(x - 2, 318 + fila * 14, 3, 15);
        ctx.fillRect(x, 333, 60, 2);
      }
      ctx.fillStyle = "#cfd6da";                       // el adoquín con nieve pisada
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#eef2f4";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 40; i++) {
        const x = (i * 39 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(118,128,136,.22)";
        ctx.fillRect(x, 360 + ((i * 11) % 16), 13, 3);
      }

      // EL QUIOSCO de la esquina, con sus carámbanos colgando
      repetir(ctx, cam, 292, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 44;
        const techo = base - alto;
        ctx.fillStyle = elige(["#8a2a3a", "#2f5a74", "#4a6a4a"], i);
        ctx.fillRect(bx, techo, 86, alto);
        ctx.fillStyle = "#e8eef0";                     // la nieve del techo
        ctx.fillRect(bx - 5, techo - 6, 96, 7);
        ctx.fillStyle = "rgba(226,238,242,.86)";       // los carámbanos
        for (let px = bx - 2; px < bx + 88; px += 11) {
          ctx.fillRect(px, techo + 1, 3, 4 + ((px + i) % 5));
        }
        ctx.fillStyle = "rgba(252,226,160,.82)";       // la ventanilla encendida
        ctx.fillRect(bx + 12, techo + 14, 62, 20);
        ctx.fillStyle = "rgba(48,44,40,.46)";
        ctx.fillRect(bx + 12, techo + 24, 62, 2);
        ctx.fillStyle = "#e8c45a";
        ctx.fillRect(bx + 30, techo + 36, 26, 4);      // el mostrador
      });

      // LOS PINOS NEVADOS del borde
      repetir(ctx, cam, 96, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#4a3e32";
        ctx.fillRect(bx + 5, base - 7, 4, 7);
        for (let k = 0; k < 3; k++) {
          const ancho = 11 - k * 3, cy = base - 9 - k * 6;
          ctx.fillStyle = "#2f5a42";
          ctx.beginPath();
          ctx.moveTo(bx + 7, cy - 8);
          ctx.lineTo(bx + 7 - ancho, cy);
          ctx.lineTo(bx + 7 + ancho, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(238,244,246,.84)";     // la nieve encima de cada rama
          ctx.fillRect(bx + 7 - ancho + 1, cy - 2, ancho * 2 - 2, 2);
        }
      });
      ctx.fillStyle = "#b5bcc0";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la nieve, que acá no para
      for (let i = 0; i < 60; i++) {
        const x = (i * 71 + Math.sin(t / 19 + i) * 16 + t * 0.4) % 1040 - 40;
        const y = (i * 43 + t * 1.7) % 470;
        const gordo = i % 5 === 0 ? 3 : 2;
        ctx.fillStyle = i % 3 ? "rgba(248,250,252,.78)" : "rgba(226,236,242,.56)";
        ctx.fillRect(x, y, gordo, gordo);
      }
      // y el vaho que levanta el río helado
      for (let i = 0; i < 8; i++) {
        const x = (i * 139 + t * 0.6) % 1020 - 40;
        ctx.fillStyle = "rgba(236,242,246,.12)";
        ctx.fillRect(x, 320 + ((i * 7) % 18), 42, 5);
      }
    },
  },

  bosforo: {
    nombre: "Turquía",
    cielo: [[0, "#3f7fae"], [0.4, "#8fb2c4"], [0.7, "#ecd8b4"], [0.8, "#322c26"], [1, "#16120e"]],
    suelo: { cara: "#c2a87a", borde: "#e0c89a", tierra: "#6b5438", plataforma: "#a07a4a", plataformaBorde: "#2f6f8a" },
    acento: "#2f6f8a",

    bichos: ["aerostato", "alfombra", "lampara", "romana", "derviche", "vaso"],
    nombresBichos: [
      "El Aerostato de los Tres Factores",
      "La Alfombra que Se Mueve de Más",
      "La Lámpara del Costo Pasajero",
      "La Romana que Pesa Mal el Shock",
      "El Derviche del Ajuste Automático",
      "El Vaso que No Mide la Política",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "sultan",
    nombreJefe: "El Sultán que Confunde Correr con Subir",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol bajo sobre el estrecho
      ctx.fillStyle = "rgba(255,230,180,.26)";
      ctx.beginPath(); ctx.arc(196, 96, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,242,214,.84)";
      ctx.beginPath(); ctx.arc(196, 96, 23, 0, Math.PI * 2); ctx.fill();

      // las nubes finas del atardecer
      repetir(ctx, cam, 324, 0.03, (x, i) => {
        const by = 38 + ((i * 49) % 56);
        ctx.fillStyle = "rgba(250,242,232,.44)";
        ctx.fillRect(x, by, 122, 9);
        ctx.fillRect(x + 24, by - 6, 72, 6);
      });

      // LAS COLINAS de la otra orilla, apiladas de casas chiquitas
      repetir(ctx, cam, 272, 0.05, (x, i) => {
        const base = 318, alto = 54 + ((i * 37) % 32);
        ctx.fillStyle = "rgba(142,128,110,.60)";
        ctx.beginPath();
        ctx.moveTo(x - 36, base);
        ctx.quadraticCurveTo(x + 58, base - alto, x + 152, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(216,200,174,.54)";
        for (let k = 0; k < 9; k++) {
          ctx.fillRect(x + 6 + k * 15, base - 10 - ((k * 13) % Math.max(10, alto - 16)), 10, 10);
        }
      });

      // LA MEZQUITA: la cúpula grande con sus medias cúpulas y los dos alminares
      repetir(ctx, cam, 468, 0.12, (x, i) => {
        const bx = x + 70, base = 318;
        ctx.fillStyle = "#cbbda0";
        ctx.fillRect(bx, base - 56, 98, 56);                   // el cuerpo
        ctx.fillStyle = "rgba(118,104,82,.30)";
        for (let px = bx + 8; px < bx + 92; px += 16) ctx.fillRect(px, base - 40, 9, 24);
        /* las medias cúpulas de los costados */
        for (const d of [16, 66]) {
          ctx.fillStyle = "#9aa8a0";
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 56);
          ctx.quadraticCurveTo(bx + d + 8, base - 84, bx + d + 16, base - 56);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#8a9a94";                             // LA CÚPULA grande
        ctx.beginPath();
        ctx.moveTo(bx + 28, base - 62);
        ctx.quadraticCurveTo(bx + 49, base - 116, bx + 70, base - 62);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e8c45a";                             // la media luna
        ctx.fillRect(bx + 48, base - 100, 3, 10);
        ctx.beginPath(); ctx.arc(bx + 49, base - 103, 4, 0.6, 5.0); ctx.fill();
        for (const d of [-14, 104]) {                          // los dos alminares
          ctx.fillStyle = "#d4c7aa";
          ctx.fillRect(bx + d, base - 118, 11, 118);
          ctx.fillStyle = "#9aa8a0";                           // el balconcito
          ctx.fillRect(bx + d - 2, base - 78, 15, 5);
          ctx.beginPath();                                      // el capirote
          ctx.moveTo(bx + d - 2, base - 118);
          ctx.lineTo(bx + d + 5, base - 136);
          ctx.lineTo(bx + d + 13, base - 118);
          ctx.closePath(); ctx.fill();
        }
      });

      // LAS CASAS DE MADERA del barrio viejo, con sus voladizos
      repetir(ctx, cam, 116, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 52 + ((i * 19) % 18);
        ctx.fillStyle = elige(["#c08a5a", "#a86a4a", "#d0a070", "#8a6a52"], i);
        ctx.fillRect(bx, base - alto, 46, alto);
        ctx.fillStyle = "rgba(60,44,32,.38)";                  // el alero
        ctx.fillRect(bx - 4, base - alto - 5, 54, 6);
        ctx.fillStyle = elige(["#c08a5a", "#a86a4a", "#d0a070"], i + 1);
        ctx.fillRect(bx - 5, base - alto + 14, 56, 13);        // EL VOLADIZO
        ctx.fillStyle = "rgba(246,238,220,.66)";
        for (let px = bx - 2; px < bx + 48; px += 11) ctx.fillRect(px, base - alto + 17, 7, 8);
        ctx.fillStyle = "rgba(246,238,220,.56)";
        for (let py = base - alto + 32; py < base - 16; py += 15) {
          ctx.fillRect(bx + 7, py, 10, 11);
          ctx.fillRect(bx + 28, py, 10, 11);
        }
        ctx.fillStyle = "#5a3e2a";
        ctx.fillRect(bx + 18, base - 16, 11, 16);
      });

      // EL SUELO: del pie de las casas al adoquín, sin cortes. En el medio va
      // EL BÓSFORO, que es el que parte la ciudad en dos continentes
      ctx.fillStyle = "#6b7a4a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#2f6f8a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#3f8aa4";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 30; i++) {
        const x = (i * 60 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(236,246,248,.34)";
        ctx.fillRect(x, 328 + ((i * 11) % 14), 22, 2);
        ctx.fillStyle = "rgba(22,58,74,.24)";
        ctx.fillRect(x + 12, 338 + ((i * 7) % 8), 16, 2);
      }
      ctx.fillStyle = "#c2a87a";                               // el adoquín del muelle
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e0c89a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 42; i++) {
        const x = (i * 38 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(96,76,48,.18)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 12, 4);
      }

      // EL PUESTO DEL BAZAR, con su toldo a rayas y sus cajones de especias
      repetir(ctx, cam, 294, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#6b4a2a";                             // los parantes
        ctx.fillRect(bx, base - 46, 4, 46);
        ctx.fillRect(bx + 86, base - 46, 4, 46);
        for (let k = 0; k < 9; k++) {                          // el toldo a rayas
          ctx.fillStyle = k % 2 ? "#a8302a" : "#e8dcc0";
          ctx.fillRect(bx - 4 + k * 11, base - 52, 11, 11);
        }
        ctx.fillStyle = "#8a6a3a";                             // el tablón
        ctx.fillRect(bx - 2, base - 24, 92, 5);
        for (let k = 0; k < 5; k++) {                          // los conos de especias
          const px = bx + 6 + k * 17;
          ctx.fillStyle = elige(["#c9622a", "#d9a22c", "#8a3a2a", "#6b8a3a", "#a8602a"], i + k);
          ctx.beginPath();
          ctx.moveTo(px, base - 24);
          ctx.lineTo(px + 6, base - 36);
          ctx.lineTo(px + 12, base - 24);
          ctx.closePath(); ctx.fill();
        }
      });

      // LOS GATOS DE ESTAMBUL, echados donde les da el sol
      repetir(ctx, cam, 104, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = elige(["#9a8a7a", "#6b5a4a", "#c2b2a0"], i);
        ctx.beginPath(); ctx.ellipse(bx + 8, base - 5, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 16, base - 8, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(bx + 13, base - 13, 2, 3);                // las orejas
        ctx.fillRect(bx + 17, base - 13, 2, 3);
        ctx.fillRect(bx - 3, base - 9, 6, 2);                  // la cola
        ctx.fillStyle = "rgba(40,34,28,.70)";
        ctx.fillRect(bx + 18, base - 9, 1, 1);
      });
      ctx.fillStyle = "#a8906a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas del estrecho, que siguen a los ferris
      for (let i = 0; i < 5; i++) {
        const x = (i * 211 + t * 1.5) % 1040 - 60;
        const y = 92 + ((i * 47) % 56) + Math.sin(t / 17 + i) * 9;
        const ala = Math.sin(t / 8 + i * 1.5) * 4;
        ctx.fillStyle = "rgba(250,250,246,.80)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      // y el vapor del té que sube de los puestos
      for (let i = 0; i < 7; i++) {
        const x = (i * 149 + 30) % 1000 - 40;
        const subida = (t * 0.8 + i * 29) % 56;
        ctx.fillStyle = "rgba(240,238,230,." + (20 - Math.round(subida / 4)) + ")";
        ctx.fillRect(x, 356 - subida, 9 + Math.round(subida / 8), 4);
      }
    },
  },
  agra: {
    nombre: "India",
    cielo: [[0, "#2f4a7a"], [0.35, "#7a84a0"], [0.62, "#f2c48a"], [0.8, "#2a241e"], [1, "#141010"]],
    suelo: { cara: "#9a5a42", borde: "#c07a56", tierra: "#5a3a2a", plataforma: "#8a6a4a", plataformaBorde: "#d8ccb8" },
    acento: "#d8ccb8",

    bichos: ["rickshaw", "elefante", "vaca", "barrilete", "samosa", "colador"],
    nombresBichos: [
      "El Rickshaw que No Suma la Cadena",
      "El Elefante que Mira el PBI Final",
      "La Vaca que Se Olvida del Ahorro",
      "El Barrilete que No Junta las Y",
      "La Samosa que Cree que Todo Da Igual",
      "El Colador que No Cuenta las Filtraciones",
    ],
    andares: ["veloz", "patrulla", "guardia", "vuela", "salta"],
    jefe: "maharaja",
    nombreJefe: "El Marajá que Reparte y No Rinde",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol que recién sale sobre el río Yamuna
      ctx.fillStyle = "rgba(255,222,170,.24)";
      ctx.beginPath(); ctx.arc(214, 108, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,238,206,.86)";
      ctx.beginPath(); ctx.arc(214, 108, 21, 0, Math.PI * 2); ctx.fill();

      // la neblina fina del amanecer, en bandas largas
      repetir(ctx, cam, 348, 0.03, (x, i) => {
        const by = 44 + ((i * 53) % 58);
        ctx.fillStyle = "rgba(248,238,224,.40)";
        ctx.fillRect(x, by, 138, 8);
        ctx.fillRect(x + 30, by - 7, 80, 6);
      });

      // EL TAJ MAHAL: el zócalo, los cuatro alminares, el iwán y la cúpula de
      // cebolla con sus dos chhatris. Va en la capa de más atrás, bien arriba
      // de donde caminan los bichos, para que ningún bicho claro se le pierda
      // encima (la vaca y el turbante del jefe son casi del mismo marfil).
      repetir(ctx, cam, 520, 0.11, (x, i) => {
        const bx = x + 64, base = 312;
        ctx.fillStyle = "#a89580";                              // el zócalo de mármol
        ctx.fillRect(bx - 22, base - 12, 188, 12);
        for (const d of [-16, 150]) {                           // los cuatro alminares
          ctx.fillStyle = "#cdc0ad";
          ctx.fillRect(bx + d, base - 116, 10, 104);
          ctx.fillStyle = "rgba(120,108,96,.34)";               // los tres balconcitos
          for (const h of [40, 66, 92]) ctx.fillRect(bx + d - 2, base - h, 14, 4);
          ctx.fillStyle = "#bfb09c";                            // la cupulita de arriba
          ctx.beginPath();
          ctx.moveTo(bx + d - 2, base - 116);
          ctx.quadraticCurveTo(bx + d + 5, base - 134, bx + d + 12, base - 116);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#d6c9b5";                              // el cuerpo central
        ctx.fillRect(bx + 16, base - 92, 102, 80);
        ctx.fillStyle = "rgba(118,104,92,.38)";                 // el iwán, el arco grande
        ctx.beginPath();
        ctx.moveTo(bx + 54, base - 12);
        ctx.lineTo(bx + 54, base - 56);
        ctx.quadraticCurveTo(bx + 67, base - 78, bx + 80, base - 56);
        ctx.lineTo(bx + 80, base - 12);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(118,104,92,.28)";                 // y los arcos chicos del costado
        for (const d of [26, 94]) {
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 20);
          ctx.lineTo(bx + d, base - 44);
          ctx.quadraticCurveTo(bx + d + 7, base - 58, bx + d + 14, base - 44);
          ctx.lineTo(bx + d + 14, base - 20);
          ctx.closePath(); ctx.fill();
        }
        for (const d of [20, 100]) {                            // las dos chhatris
          ctx.fillStyle = "#c6b8a4";
          ctx.fillRect(bx + d, base - 104, 16, 12);
          ctx.beginPath();
          ctx.moveTo(bx + d - 2, base - 104);
          ctx.quadraticCurveTo(bx + d + 8, base - 122, bx + d + 18, base - 104);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ddd1bd";                              // LA CÚPULA DE CEBOLLA
        ctx.beginPath();
        ctx.moveTo(bx + 40, base - 88);
        ctx.bezierCurveTo(bx + 36, base - 134, bx + 60, base - 150, bx + 67, base - 150);
        ctx.bezierCurveTo(bx + 74, base - 150, bx + 98, base - 134, bx + 94, base - 88);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#a89580";                              // el cuello y el pináculo
        ctx.fillRect(bx + 63, base - 164, 4, 16);
        ctx.beginPath(); ctx.arc(bx + 65, base - 166, 4, 0, Math.PI * 2); ctx.fill();
      });

      // LOS CIPRESES del jardín, en dos hileras hacia el fondo
      repetir(ctx, cam, 96, 0.19, (x, i) => {
        const alto = 46 + ((i * 23) % 20), base = 318;
        ctx.fillStyle = elige(["#2a4a34", "#33563c", "#243f2c"], i);
        ctx.beginPath();
        ctx.moveTo(x + 12, base - alto);
        ctx.quadraticCurveTo(x + 22, base - alto / 2, x + 17, base);
        ctx.lineTo(x + 7, base);
        ctx.quadraticCurveTo(x + 2, base - alto / 2, x + 12, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#4a2a1a";
        ctx.fillRect(x + 11, base - 5, 3, 5);
      });

      // LAS CASAS PINTADAS de la ciudad vieja, con sus jaalis y sus terrazas
      repetir(ctx, cam, 124, 0.30, (x, i) => {
        const alto = 50 + ((i * 29) % 22), base = 318;
        ctx.fillStyle = elige(["#c4645a", "#d4786a", "#b8564a", "#d8906a"], i);
        ctx.fillRect(x, base - alto, 52, alto);
        ctx.fillStyle = "rgba(248,238,224,.58)";                // el filete blanco de la cornisa
        ctx.fillRect(x - 3, base - alto - 4, 58, 5);
        ctx.fillStyle = "rgba(248,238,224,.44)";                // la jaali: la celosía calada
        for (let px = x + 5; px < x + 48; px += 8) {
          for (let py = base - alto + 10; py < base - 14; py += 10) ctx.fillRect(px, py, 5, 6);
        }
        ctx.fillStyle = elige(["#8a3a34", "#6b2a24"], i);       // el portal
        ctx.fillRect(x + 20, base - 16, 12, 16);
        if (i % 3 === 0) {                                      // y a veces un chhatri en la azotea
          ctx.fillStyle = "rgba(224,214,198,.72)";
          ctx.fillRect(x + 16, base - alto - 14, 20, 10);
          ctx.beginPath();
          ctx.moveTo(x + 14, base - alto - 14);
          ctx.quadraticCurveTo(x + 26, base - alto - 28, x + 38, base - alto - 14);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL SUELO. De arriba hacia abajo: el césped del charbagh, el espejo de
      // agua que refleja al Taj, y el patio de arenisca roja donde se pelea.
      ctx.fillStyle = "#4a6a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#3a6a8a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#4e82a4";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 26; i++) {                            // el reflejo temblando
        const x = (i * 64 - cam * 0.14) % 1080 - 60;
        ctx.fillStyle = "rgba(240,232,220,.30)";
        ctx.fillRect(x, 324 + ((i * 9) % 12), 26, 2);
        ctx.fillStyle = "rgba(22,52,70,.22)";
        ctx.fillRect(x + 14, 334 + ((i * 7) % 6), 18, 2);
      }
      ctx.fillStyle = "#a89580";                                // el bordillo de mármol
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 5);
      ctx.fillStyle = "#9a5a42";                                // LA ARENISCA ROJA
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 33);
      ctx.fillStyle = "#b06a4e";
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 46; i++) {                            // las juntas de las lajas
        const x = (i * 36 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(70,40,28,.20)";
        ctx.fillRect(x, 356 + ((i * 13) % 20), 14, 2);
      }

      // LOS RANGOLIS dibujados con polvo de color sobre las lajas
      repetir(ctx, cam, 158, 0.56, (x, i) => {
        const cx = x + 40, cy = 374;
        for (let k = 3; k >= 1; k--) {
          ctx.fillStyle = elige(["rgba(232,146,60,.52)", "rgba(216,86,120,.48)",
            "rgba(240,210,90,.50)", "rgba(110,170,200,.46)"], i + k);
          ctx.beginPath(); ctx.ellipse(cx, cy, k * 7, k * 3, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "rgba(250,244,230,.60)";
        ctx.beginPath(); ctx.ellipse(cx, cy, 3, 2, 0, 0, Math.PI * 2); ctx.fill();
      });

      // EL PUESTO DE TELAS: el bastidor con los rollos apilados y dos piezas
      // colgando, que es lo primero que se ve en cualquier bazar de acá
      repetir(ctx, cam, 306, 0.62, (x, i) => {
        const bx = x + 46, base = 382;
        ctx.fillStyle = "#5a3a22";                              // los parantes y el travesaño
        ctx.fillRect(bx, base - 54, 4, 54);
        ctx.fillRect(bx + 80, base - 54, 4, 54);
        ctx.fillRect(bx, base - 56, 84, 4);
        for (let k = 0; k < 3; k++) {                           // las piezas que cuelgan
          ctx.fillStyle = elige(["rgba(216,56,100,.66)", "rgba(240,180,50,.66)",
            "rgba(70,150,160,.66)", "rgba(140,80,180,.64)"], i + k);
          ctx.fillRect(bx + 8 + k * 26, base - 52, 18, 30 + ((k * 11) % 14));
        }
        ctx.fillStyle = "#7a5230";                              // el tablón
        ctx.fillRect(bx - 3, base - 18, 90, 4);
        for (let k = 0; k < 4; k++) {                           // y los rollos apilados
          ctx.fillStyle = elige(["#c4304a", "#e0a02a", "#2a7a8a", "#6b3a9a", "#d85a2a"], i + k * 3);
          ctx.fillRect(bx + 4 + k * 21, base - 14, 18, 7);
          ctx.fillStyle = "rgba(250,244,230,.40)";
          ctx.fillRect(bx + 4 + k * 21, base - 14, 18, 2);
        }
      });
      ctx.fillStyle = "#8a4a34";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los loros verdes, que cruzan en bandada y chillan al amanecer
      for (let i = 0; i < 6; i++) {
        const x = (i * 181 + t * 1.9) % 1060 - 60;
        const y = 86 + ((i * 41) % 62) + Math.sin(t / 15 + i) * 8;
        const ala = Math.sin(t / 7 + i * 1.4) * 4;
        ctx.fillStyle = "rgba(118,196,86,.88)";
        ctx.fillRect(x, y, 6, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 6, y - ala, 5, 2);
        ctx.fillStyle = "rgba(220,70,60,.80)";                  // el pico rojo
        ctx.fillRect(x + 6, y, 2, 2);
      }
      // y el polvo que flota en la luz rasante del amanecer
      for (let i = 0; i < 16; i++) {
        const x = (i * 71 + t * 0.4) % 1020 - 40;
        const y = 180 + ((i * 53) % 140) + Math.sin(t / 23 + i * 0.7) * 11;
        ctx.fillStyle = "rgba(250,232,198,." + (12 + ((i * 3) % 10)) + ")";
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     REINO UNIDO — Londres en una mañana de llovizna: la torre del
     reloj, el puente de dos torres, la rueda, el Támesis y las casas
     de ladrillo. Va de gris porque los bichos casi todos son rojos.
     ========================================================= */
  londres: {
    nombre: "Reino Unido",
    cielo: [[0, "#4e5a70"], [0.38, "#8792a4"], [0.64, "#c4c8cc"], [0.8, "#34343a"], [1, "#1c1c20"]],
    suelo: { cara: "#5e6068", borde: "#8a8c94", tierra: "#3a3638", plataforma: "#8a4a3a", plataformaBorde: "#d4ccbc" },
    acento: "#c8262a",

    bichos: ["paraguas", "tetera", "cabina", "buzon", "taxinegro", "guardia"],
    nombresBichos: [
      "El Paraguas que Pone la IS de Subida",
      "La Tetera que No Sabe Hacia Dónde Correr",
      "La Cabina que Confunde Correrse con Echarse",
      "El Buzón que Manda la LM de Bajada",
      "El Taxi que Maneja la LM al Revés",
      "El Guardia que No Ve que Sobra",
    ],
    andares: ["vuela", "salta", "guardia", "salta", "veloz", "patrulla"],
    jefe: "reloj",
    nombreJefe: "El Reloj de las Dos Agujas",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol, que apenas se adivina detrás de las nubes
      ctx.fillStyle = "rgba(240,236,224,.20)";
      ctx.beginPath(); ctx.arc(590, 92, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(246,242,232,.55)";
      ctx.beginPath(); ctx.arc(590, 92, 18, 0, Math.PI * 2); ctx.fill();

      // las nubes bajas, en bandas largas y grises
      repetir(ctx, cam, 300, 0.04, (x, i) => {
        const by = 38 + ((i * 47) % 70);
        ctx.fillStyle = "rgba(222,226,232,.34)";
        ctx.fillRect(x, by, 150, 12);
        ctx.fillRect(x + 26, by - 9, 92, 10);
        ctx.fillStyle = "rgba(90,98,114,.20)";
        ctx.fillRect(x + 10, by + 12, 130, 4);
      });

      // LA RUEDA a lo lejos, con sus cabinas colgando
      repetir(ctx, cam, 980, 0.07, (x) => {
        const cx = x + 760, cy = 226, rr = 66;
        ctx.strokeStyle = "rgba(200,206,216,.70)";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1;
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2 + t / 900;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.stroke();
          ctx.fillStyle = "rgba(214,220,228,.85)";
          ctx.fillRect(cx + Math.cos(a) * rr - 3, cy + Math.sin(a) * rr - 2, 7, 5);
        }
        ctx.fillStyle = "rgba(160,166,178,.80)";               // las patas
        ctx.beginPath();
        ctx.moveTo(cx - 34, 306); ctx.lineTo(cx, cy); ctx.lineTo(cx + 6, cy);
        ctx.lineTo(cx - 24, 306); ctx.closePath(); ctx.fill();
      });

      // EL PARLAMENTO y LA TORRE DEL RELOJ: la fachada gótica larga con
      // sus agujas, y la torre con la esfera, que es la que da el nombre
      repetir(ctx, cam, 640, 0.11, (x) => {
        const bx = x + 40, base = 306;
        ctx.fillStyle = "#8f8a7c";                              // la fachada larga
        ctx.fillRect(bx, base - 52, 250, 52);
        ctx.fillStyle = "rgba(70,66,60,.30)";                   // las ventanas en hilera
        for (let px = bx + 8; px < bx + 244; px += 12) ctx.fillRect(px, base - 42, 4, 16);
        ctx.fillStyle = "#8f8a7c";                              // las agujitas del techo
        for (let px = bx + 4; px < bx + 250; px += 22) {
          ctx.beginPath();
          ctx.moveTo(px, base - 52); ctx.lineTo(px + 4, base - 66); ctx.lineTo(px + 8, base - 52);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#9a9484";                              // la torre grande del otro lado
        ctx.fillRect(bx + 200, base - 104, 40, 104);
        const tx = bx + 262;                                    // LA TORRE DEL RELOJ
        ctx.fillStyle = "#a39c8a";
        ctx.fillRect(tx, base - 150, 26, 150);
        ctx.fillStyle = "rgba(70,66,60,.26)";
        for (let py = base - 130; py < base - 10; py += 14) ctx.fillRect(tx + 5, py, 16, 6);
        ctx.fillStyle = "#b0a894";                              // el cuerpo de la esfera
        ctx.fillRect(tx - 3, base - 190, 32, 40);
        ctx.fillStyle = "#efe6cc";                              // la esfera
        ctx.beginPath(); ctx.arc(tx + 13, base - 170, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#3a342c"; ctx.lineWidth = 2;         // las dos agujas cruzadas
        ctx.beginPath();
        ctx.moveTo(tx + 6, base - 177); ctx.lineTo(tx + 20, base - 163);
        ctx.moveTo(tx + 6, base - 163); ctx.lineTo(tx + 20, base - 177);
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = "#6a6458";                              // el chapitel
        ctx.beginPath();
        ctx.moveTo(tx - 3, base - 190); ctx.lineTo(tx + 13, base - 232); ctx.lineTo(tx + 29, base - 190);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(tx + 12, base - 244, 2, 12);
      });

      // EL PUENTE DE DOS TORRES, con la pasarela de arriba
      repetir(ctx, cam, 760, 0.17, (x) => {
        const bx = x + 470, base = 312;
        ctx.fillStyle = "#6a7488";                              // el tablero
        ctx.fillRect(bx - 40, base - 20, 260, 8);
        for (const d of [0, 140]) {
          ctx.fillStyle = "#8a8f9c";                            // las dos torres
          ctx.fillRect(bx + d, base - 92, 40, 92);
          ctx.fillStyle = "rgba(60,64,76,.36)";
          ctx.fillRect(bx + d + 14, base - 64, 12, 34);
          ctx.fillStyle = "#6a7488";
          for (const e of [0, 30]) {                            // los torreoncitos
            ctx.fillRect(bx + d + e, base - 106, 10, 14);
            ctx.beginPath();
            ctx.moveTo(bx + d + e - 1, base - 106); ctx.lineTo(bx + d + e + 5, base - 118);
            ctx.lineTo(bx + d + e + 11, base - 106); ctx.closePath(); ctx.fill();
          }
        }
        ctx.fillStyle = "#5a7aa0";                              // la pasarela alta, celeste
        ctx.fillRect(bx + 40, base - 84, 100, 8);
        ctx.strokeStyle = "rgba(90,122,160,.80)";               // y las cadenas a la orilla
        ctx.beginPath();
        ctx.moveTo(bx - 40, base - 20); ctx.quadraticCurveTo(bx - 14, base - 30, bx, base - 70);
        ctx.moveTo(bx + 180, base - 70); ctx.quadraticCurveTo(bx + 194, base - 30, bx + 220, base - 20);
        ctx.stroke();
      });

      // EL TÁMESIS, gris y con los reflejos cortados por la llovizna
      ctx.fillStyle = "#4a5a6a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#5c6e80";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 28; i++) {
        const x = (i * 61 - cam * 0.14) % 1060 - 60;
        ctx.fillStyle = "rgba(220,226,234,.24)";
        ctx.fillRect(x, 314 + ((i * 9) % 20), 24, 2);
      }

      // LAS CASAS DE LADRILLO en hilera, con ventanas blancas y chimeneas
      repetir(ctx, cam, 132, 0.30, (x, i) => {
        const alto = 54 + ((i * 31) % 20), base = 344;
        ctx.fillStyle = elige(["#7a4a3e", "#8a5446", "#6e4238", "#94604e"], i);
        ctx.fillRect(x, base - alto, 60, alto);
        ctx.fillStyle = "rgba(40,24,20,.22)";                   // las hiladas del ladrillo
        for (let py = base - alto + 4; py < base; py += 6) ctx.fillRect(x, py, 60, 1);
        ctx.fillStyle = "#e8e2d4";                              // las ventanas de guillotina
        for (const d of [8, 36]) {
          ctx.fillRect(x + d, base - alto + 10, 14, 16);
          ctx.fillStyle = "rgba(60,70,84,.55)";
          ctx.fillRect(x + d + 2, base - alto + 12, 10, 5);
          ctx.fillRect(x + d + 2, base - alto + 19, 10, 5);
          ctx.fillStyle = "#e8e2d4";
        }
        ctx.fillStyle = elige(["#1e2a3a", "#2a3a2a", "#4a1e22"], i);  // la puerta de color
        ctx.fillRect(x + 24, base - 22, 12, 22);
        ctx.fillStyle = "#5a3a32";                              // las chimeneas
        ctx.fillRect(x + 10, base - alto - 12, 10, 12);
        ctx.fillRect(x + 42, base - alto - 9, 8, 9);
        ctx.fillStyle = "#b85a3a";
        ctx.fillRect(x + 11, base - alto - 15, 3, 3); ctx.fillRect(x + 15, base - alto - 15, 3, 3);
      });

      // LA VEREDA y LA PISTA, que es donde se pelea
      ctx.fillStyle = "#8a8c90";
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 6);
      ctx.fillStyle = "#4a4c52";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 24; i++) {                            // la línea discontinua del centro
        const x = (i * 52 - cam * 0.5) % 1040 - 40;
        ctx.fillStyle = "rgba(240,236,224,.55)";
        ctx.fillRect(x, 365, 26, 2);
      }

      // LOS FAROLES de hierro y las bancas del malecón, al frente
      repetir(ctx, cam, 210, 0.62, (x, i) => {
        const bx = x + 60, base = 382;
        ctx.fillStyle = "#24262c";
        ctx.fillRect(bx, base - 60, 4, 60);
        ctx.fillRect(bx - 4, base - 4, 12, 4);
        ctx.fillRect(bx - 6, base - 66, 16, 6);
        ctx.fillStyle = "rgba(255,226,150,.80)";                // la luz que sigue prendida
        ctx.fillRect(bx - 3, base - 72, 10, 6);
        ctx.fillStyle = "rgba(255,226,150,.12)";
        ctx.beginPath(); ctx.arc(bx + 2, base - 69, 14, 0, Math.PI * 2); ctx.fill();
        if (i % 2 === 0) {                                      // una banca de por medio
          ctx.fillStyle = "#3a2e26";
          ctx.fillRect(bx + 40, base - 14, 46, 4);
          ctx.fillRect(bx + 40, base - 24, 46, 3);
          ctx.fillStyle = "#24262c";
          ctx.fillRect(bx + 42, base - 14, 3, 14); ctx.fillRect(bx + 81, base - 14, 3, 14);
        }
      });
      ctx.fillStyle = "#34363c";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la llovizna fina, que cae inclinada y no para nunca
      ctx.fillStyle = "rgba(220,228,240,.30)";
      for (let i = 0; i < 70; i++) {
        const x = (i * 53 + t * 1.2) % 860 - 30;
        const y = (i * 97 + t * 6) % 420;
        ctx.fillRect(x, y, 1, 7);
        ctx.fillRect(x - 1, y + 7, 1, 3);
      }
      // y las palomas que cruzan bajo, entre la torre y el puente
      for (let i = 0; i < 4; i++) {
        const x = (i * 263 + t * 1.4) % 1060 - 60;
        const y = 120 + ((i * 47) % 70) + Math.sin(t / 17 + i) * 6;
        const ala = Math.sin(t / 6 + i * 1.7) * 3;
        ctx.fillStyle = "rgba(70,74,86,.80)";
        ctx.fillRect(x, y, 6, 3);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 6, y - ala, 5, 2);
      }
    },
  },

  /* =========================================================
     JAPÓN — se trae del nivel de Japón de Economía 1. Va por la
     trampa de liquidez: la tasa en cero y el dinero que no mueve nada.
     ========================================================= */
  japon: {
    nombre: "Japón",
    cielo: [[0, "#5a7fb8"], [0.38, "#a8b6cc"], [0.7, "#e8c0c4"], [1, "#f4dcc8"]],
    suelo: { cara: "#8f9480", borde: "#adb296", tierra: "#45453a", plataforma: "#8a3a2e", plataformaBorde: "#e0b24a" },
    acento: "#d94f3d",

    bichos: ["koinobori", "abanico", "daruma", "linterna", "robot", "paraguas"],
    nombresBichos: [
      "La Carpa que Inyecta para Siempre",
      "El Abanico que Acuesta la LM",
      "El Daruma que Mira el Mercado Equivocado",
      "La Linterna que No Ve la Sensibilidad",
      "El Robot que Empuja la Curva Echada",
      "El Paraguas que No Ve Caer la Inversión",
    ],
    andares: ["vuela", "guardia", "salta", "patrulla", "veloz", "vuela"],
    jefe: "grabador",
    nombreJefe: "El Banquero de la Década Perdida",

    fondo(ctx, cam, t) {
      // el sol bajo del amanecer, que es la bandera del país
      ctx.fillStyle = "rgba(255,210,200,.26)";
      ctx.beginPath(); ctx.arc(600, 96, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,236,226,.90)";
      ctx.beginPath(); ctx.arc(600, 96, 26, 0, Math.PI * 2); ctx.fill();

      // EL MONTE FUJI, ancho y simétrico, con su nieve
      repetir(ctx, cam, 1200, 0.07, (x, i) => {
        const bx = x + 230, base = 306;
        ctx.fillStyle = "#6e7a92";
        ctx.beginPath();
        ctx.moveTo(bx - 250, base);
        ctx.lineTo(bx - 52, base - 150);
        ctx.quadraticCurveTo(bx, base - 166, bx + 52, base - 150);
        ctx.lineTo(bx + 250, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#eef1f4";                                  // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 56, base - 146);
        ctx.lineTo(bx - 40, base - 140); ctx.lineTo(bx - 28, base - 148);
        ctx.lineTo(bx - 14, base - 141); ctx.lineTo(bx - 52, base - 150);
        ctx.quadraticCurveTo(bx, base - 166, bx + 52, base - 150);
        ctx.lineTo(bx + 16, base - 141); ctx.lineTo(bx + 30, base - 148);
        ctx.lineTo(bx + 42, base - 140); ctx.lineTo(bx + 56, base - 146);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.55)";                    // el cráter
        ctx.fillRect(bx - 14, base - 162, 28, 5);
      });

      // LA PAGODA DE CINCO PISOS en la ladera
      repetir(ctx, cam, 560, 0.16, (x, i) => {
        const bx = x + 120, base = 306;
        ctx.fillStyle = "#8a3a2e";
        ctx.fillRect(bx - 3, base - 136, 6, 20);                    // la aguja
        for (let k = 0; k < 5; k++) {                               // los cinco techos
          const y = base - 116 + k * 22, w = 26 + k * 9;
          ctx.fillStyle = "#d94f3d";
          ctx.fillRect(bx - w, y, w * 2, 8);
          ctx.fillStyle = "#b03a2c";
          ctx.fillRect(bx - w - 4, y + 6, w * 2 + 8, 4);
          ctx.fillStyle = "#e8e2cc";                                // el cuerpo del piso
          ctx.fillRect(bx - w + 9, y + 10, w * 2 - 18, 12);
        }
      });

      // LAS CASAS DE TEJA, con sus aleros levantados
      repetir(ctx, cam, 218, 0.24, (x, i) => {
        const bx = x + 12, base = 306, alto = 52 + ((i * 29) % 18);
        ctx.fillStyle = ["#e4ddc8", "#d8d0ba", "#eee7d2"][i % 3];
        ctx.fillRect(bx, base - alto, 176, alto);
        ctx.fillStyle = "#4e5a62";                                  // la teja gris
        ctx.beginPath();
        ctx.moveTo(bx - 16, base - alto);
        ctx.lineTo(bx + 34, base - alto - 24);
        ctx.lineTo(bx + 142, base - alto - 24);
        ctx.lineTo(bx + 192, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#3c4650";
        ctx.fillRect(bx - 16, base - alto - 3, 208, 4);
        ctx.fillStyle = "rgba(58,50,40,.34)";                       // los shoji
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 16 + k * 40, base - alto + 14, 26, 24);
        ctx.fillStyle = "#6b5a46";
        ctx.fillRect(bx, base - 12, 176, 12);
      });

      // EL PLANO DEL SUELO, de la ladera a la vereda y SIN CORTES:
      // la orilla de enfrente, la bahía y la orilla de este lado
      ctx.fillStyle = "#93977f";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#3f6f84";                                    // LA BAHÍA
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#56869a";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.2) % 960 - 40;
        ctx.fillStyle = "rgba(240,228,230,.28)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 16, 2);
      }
      ctx.fillStyle = "#9a9a82";                                    // la orilla de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b4b399";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL TORII BERMELLÓN, parado en el agua
      repetir(ctx, cam, 470, 0.30, (x, i) => {
        const bx = x + 90, pie = 344;
        ctx.fillStyle = "#d94f3d";
        ctx.fillRect(bx - 34, pie - 46, 9, 46);                     // los dos pilares
        ctx.fillRect(bx + 25, pie - 46, 9, 46);
        ctx.fillRect(bx - 30, pie - 34, 60, 6);                     // el travesaño
        ctx.fillStyle = "#b03a2c";
        ctx.beginPath();                                            // el dintel curvo
        ctx.moveTo(bx - 50, pie - 44);
        ctx.quadraticCurveTo(bx, pie - 54, bx + 50, pie - 44);
        ctx.lineTo(bx + 50, pie - 38);
        ctx.quadraticCurveTo(bx, pie - 48, bx - 50, pie - 38);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(217,79,61,.26)";                      // el reflejo en el agua
        ctx.fillRect(bx - 34, pie, 9, 8);
        ctx.fillRect(bx + 25, pie, 9, 8);
      });

      // LOS PUESTOS DEL FESTIVAL, con sus farolillos
      repetir(ctx, cam, 288, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 32;
        ctx.fillStyle = "#4a3f36";
        ctx.fillRect(bx, base - alto, 124, alto);
        ctx.fillStyle = "#e8e2cc";                                  // el noren
        ctx.fillRect(bx + 6, base - alto + 4, 112, 12);
        ctx.fillStyle = "#8a3a2e";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 14 + k * 22, base - alto + 6, 5, 8);
        ctx.fillStyle = "rgba(246,236,206,.86)";
        ctx.fillRect(bx + 12, base - alto + 20, 44, 12);
        ctx.fillRect(bx + 68, base - alto + 20, 44, 12);
        for (let k = 0; k < 4; k++) {                               // los farolillos colgados
          ctx.fillStyle = "#d94f3d";                                  // bermellon, NO crema:
          ctx.fillRect(bx + 10 + k * 34, base - alto - 14, 11, 13);    // el crema repetiria al bicho
          ctx.fillStyle = "#8a3a2e";
          ctx.fillRect(bx + 10 + k * 34, base - alto - 11, 11, 3);
        }
      });

      // LOS CEREZOS EN FLOR de la orilla
      repetir(ctx, cam, 146, 0.78, (x, i) => {
        const bx = x + 24, base = 382;
        ctx.fillStyle = "#5a4636";
        ctx.fillRect(bx, base - 30, 5, 30);
        ctx.fillStyle = ["#f0bcc8", "#e8a8ba", "#f6cdd6"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 44, 18, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 11, base - 34, 9, 8, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 15, base - 36, 9, 8, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8a8a72";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los pétalos de cerezo cayendo
      for (let i = 0; i < 26; i++) {
        const x = (i * 131 + Math.sin(t / 24 + i) * 22 - t * 0.5) % 880 - 20;
        const y = (i * 61 + t * 0.9) % 420;
        ctx.fillStyle = `rgba(246,205,214,${(0.26 + 0.2 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 3);
      }
    },
  },

  /* =========================================================
     MARTE — arranca el modo galaxia. La colonia es una economía
     pequeña y abierta: lo que decide la Tierra, aquí se sigue.
     Cielo negro con estrellas, la Tierra chiquita a lo lejos, dos
     lunas, domos de la colonia y el polvo rojo que no para.
     ========================================================= */
  marte: {
    nombre: "Marte",
    cielo: [[0, "#05040e"], [0.45, "#1a0e2a"], [0.72, "#5a2a2a"], [0.82, "#3a1a14"], [1, "#1a0c08"]],
    suelo: { cara: "#a8502e", borde: "#d0784a", tierra: "#5a2a18", plataforma: "#6a7488", plataformaBorde: "#9fe0f0" },
    acento: "#9fe0f0",

    bichos: ["alien", "ovni", "astronauta", "satelite", "meteorito", "robotin"],
    nombresBichos: [
      "El Marciano que Cree que Pone su Propia Tasa",
      "El Ovni que Confunde Devaluar con Depreciar",
      "El Astronauta que No Ve el Tipo de Cambio Real",
      "El Satélite que Vende Dólares sin Fin",
      "El Meteorito que Cae en el Régimen Equivocado",
      "El Robotín que Corre la Curva por los Precios",
    ],
    andares: ["salta", "vuela", "patrulla", "vuela", "veloz", "guardia"],
    jefe: "emperador",
    nombreJefe: "El Emperador de la Tierra",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas, que titilan y casi no se mueven con la cámara
      for (let i = 0; i < 90; i++) {
        const x = ((i * 97 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 53) % 230;
        const brillo = 0.35 + 0.35 * Math.abs(Math.sin(t / 40 + i));
        ctx.fillStyle = `rgba(240,240,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
      }

      // una nebulosa morada, muy al fondo
      ctx.fillStyle = "rgba(140,80,200,.10)";
      ctx.beginPath(); ctx.ellipse(560, 90, 220, 50, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(80,140,220,.08)";
      ctx.beginPath(); ctx.ellipse(620, 110, 140, 30, -0.2, 0, Math.PI * 2); ctx.fill();

      // LA TIERRA, chiquita y azul: la que manda la tasa
      ctx.fillStyle = "rgba(90,160,240,.25)";
      ctx.beginPath(); ctx.arc(160, 80, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3a7ad0";
      ctx.beginPath(); ctx.arc(160, 80, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#5ab060";
      ctx.fillRect(150, 72, 9, 6); ctx.fillRect(163, 82, 8, 7); ctx.fillRect(154, 88, 5, 3);
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.fillRect(148, 66, 12, 2); ctx.fillRect(160, 92, 10, 2);

      // las dos lunas, Fobos y Deimos
      ctx.fillStyle = "#b8a898";
      ctx.beginPath(); ctx.ellipse(420 - (cam * 0.03) % 900, 60, 9, 7, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#9a8a7a";
      ctx.beginPath(); ctx.arc(700 - (cam * 0.025) % 900, 140, 5, 0, Math.PI * 2); ctx.fill();

      // las montañas lejanas y el volcán gigante
      repetir(ctx, cam, 700, 0.06, (x) => {
        ctx.fillStyle = "#4a2018";
        ctx.beginPath();
        ctx.moveTo(x + 40, 300); ctx.lineTo(x + 230, 212); ctx.lineTo(x + 290, 206);
        ctx.lineTo(x + 480, 300); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2a100c";
        ctx.fillRect(x + 236, 206, 48, 6);
      });
      repetir(ctx, cam, 300, 0.14, (x, i) => {
        const alto = 40 + ((i * 29) % 30);
        ctx.fillStyle = elige(["#6a2a1a", "#5a2416", "#702e1c"], i);
        ctx.beginPath();
        ctx.moveTo(x, 306); ctx.lineTo(x + 80, 306 - alto); ctx.lineTo(x + 170, 306); ctx.closePath(); ctx.fill();
      });

      // EL SUELO de la llanura, con cráteres
      ctx.fillStyle = "#8a3a22";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 76);
      ctx.fillStyle = "#a04a2c";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 170, 0.4, (x, i) => {
        const r = 10 + ((i * 7) % 12);
        ctx.fillStyle = "rgba(40,14,8,.35)";
        ctx.beginPath(); ctx.ellipse(x + 60, 330 + ((i * 13) % 20), r, r / 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(220,140,90,.25)";
        ctx.fillRect(x + 60 - r, 328 + ((i * 13) % 20), r, 2);
      });

      // LOS DOMOS de la colonia, con las ventanitas prendidas
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const bx = x + 40, base = 352, r = 34 + ((i * 11) % 14);
        ctx.fillStyle = "rgba(160,220,240,.22)";
        ctx.beginPath(); ctx.arc(bx + r, base, r, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = "rgba(200,240,255,.55)";
        ctx.beginPath(); ctx.arc(bx + r, base, r, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = "#5a6478";
        ctx.fillRect(bx - 4, base, 2 * r + 8, 6);
        ctx.fillStyle = "#3a4458";
        ctx.fillRect(bx + r - 12, base - 22, 24, 22);
        ctx.fillStyle = (t / 30 + i) % 4 < 3 ? "#f2d24a" : "#7a6a2a";
        ctx.fillRect(bx + r - 8, base - 18, 6, 5); ctx.fillRect(bx + r + 2, base - 18, 6, 5);
        if (i % 2 === 0) {                                   // la antena con su luz roja
          ctx.fillStyle = "#8a92a6";
          ctx.fillRect(bx + 2 * r + 12, base - 46, 2, 46);
          ctx.fillStyle = (t / 20) % 2 < 1 ? "#ff4a4a" : "#6a1a1a";
          ctx.fillRect(bx + 2 * r + 10, base - 50, 6, 4);
        }
      });

      // las rocas sueltas del frente
      repetir(ctx, cam, 120, 0.62, (x, i) => {
        ctx.fillStyle = elige(["#5a2414", "#6a2c18", "#4a1c10"], i);
        ctx.fillRect(x + 20, 372, 14 + (i % 3) * 6, 8);
        ctx.fillRect(x + 24, 368, 8 + (i % 3) * 4, 4);
      });
      ctx.fillStyle = "#4a1c10";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el polvo rojo que arrastra el viento
      for (let i = 0; i < 40; i++) {
        const x = (i * 71 + t * 2.2) % 900 - 50;
        const y = 160 + ((i * 37) % 220) + Math.sin(t / 30 + i) * 6;
        ctx.fillStyle = "rgba(230,140,90,.30)";
        ctx.fillRect(x, y, 3, 1);
      }
      // y de vez en cuando cruza una estrella fugaz
      const f = t % 400;
      if (f < 40) {
        const x = 900 - f * 18, y = 40 + f * 3;
        ctx.fillStyle = "rgba(255,255,255,.8)";
        ctx.fillRect(x, y, 3, 2);
        ctx.fillStyle = "rgba(255,255,255,.3)";
        ctx.fillRect(x + 3, y - 1, 16, 1);
      }
    },
  },

  /* =========================================================
     SATURNO — segunda parada del modo galaxia. Se camina sobre Titán,
     su luna, con el planeta y sus anillos llenando el cielo, lagos de
     metano, niebla anaranjada y cristales de hielo.
     ========================================================= */
  saturno: {
    nombre: "Saturno",
    cielo: [[0, "#0a0614"], [0.4, "#2a1a3a"], [0.68, "#8a5a3a"], [0.8, "#4a3020"], [1, "#1e140c"]],
    suelo: { cara: "#b08a5a", borde: "#e0b878", tierra: "#5a4028", plataforma: "#4a5a7a", plataformaBorde: "#e8b86a" },
    acento: "#e8b86a",

    bichos: ["anillo", "sonda", "asteroide", "cristal", "gusano", "medusa"],
    nombresBichos: [
      "El Anillo que Mueve Solo la LM",
      "La Sonda que No Ve Subir la MC",
      "El Asteroide que Cree que el Bono Sube",
      "El Cristal que Confunde las Brechas",
      "El Gusano que Usa la Política sin Objetivo",
      "La Medusa que No Siente la Incertidumbre",
    ],
    andares: ["vuela", "salta", "patrulla", "guardia", "veloz", "vuela"],
    jefe: "reysaturno",
    nombreJefe: "El Rey de los Anillos",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 70; i++) {
        const x = ((i * 89 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 41) % 200;
        const brillo = 0.3 + 0.3 * Math.abs(Math.sin(t / 50 + i * 1.3));
        ctx.fillStyle = `rgba(250,240,230,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // SATURNO y sus anillos, enormes, llenando medio cielo
      const sx = 520 - (cam * 0.015) % 200, sy = 120;
      ctx.fillStyle = "rgba(232,184,106,.18)";                  // el anillo de atrás
      ctx.beginPath(); ctx.ellipse(sx, sy, 210, 40, -0.25, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d8a860";                                // el planeta con sus bandas
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 8; k++) {
        ctx.fillStyle = elige(["rgba(200,140,80,.6)", "rgba(240,200,140,.5)", "rgba(170,110,60,.5)"], k);
        ctx.fillRect(sx - 100, sy - 92 + k * 24, 200, 10 + (k % 3) * 4);
      }
      ctx.fillStyle = "rgba(20,10,20,.35)";                     // la sombra del lado nocturno
      ctx.beginPath(); ctx.arc(sx + 40, sy + 20, 92, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(240,210,150,.75)";                // los anillos de adelante
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(sx, sy, 180, 32, -0.25, 0, Math.PI); ctx.stroke();
      ctx.strokeStyle = "rgba(200,160,110,.6)";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(sx, sy, 205, 38, -0.25, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = 1;

      // la niebla anaranjada de Titán, en bandas
      repetir(ctx, cam, 320, 0.05, (x, i) => {
        ctx.fillStyle = "rgba(230,150,80,.14)";
        ctx.fillRect(x, 220 + ((i * 31) % 40), 220, 10);
      });

      // las colinas de hielo y roca
      repetir(ctx, cam, 280, 0.12, (x, i) => {
        const alto = 50 + ((i * 23) % 30);
        ctx.fillStyle = elige(["#5a4030", "#4a3424", "#6a4a34"], i);
        ctx.beginPath();
        ctx.moveTo(x, 310); ctx.quadraticCurveTo(x + 80, 310 - alto * 2, x + 190, 310);
        ctx.closePath(); ctx.fill();
      });

      // EL LAGO DE METANO, oscuro y quieto, con los anillos reflejados
      ctx.fillStyle = "#2a2a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 30);
      for (let i = 0; i < 20; i++) {
        const x = (i * 63 - cam * 0.14) % 1000 - 40;
        ctx.fillStyle = "rgba(232,184,106,.22)";
        ctx.fillRect(x, 314 + ((i * 7) % 16), 22, 2);
      }

      // la orilla y LOS CRISTALES DE HIELO
      ctx.fillStyle = "#8a6a44";
      ctx.fillRect(0, 336, CFG.ANCHO_VISTA, 46);
      repetir(ctx, cam, 150, 0.35, (x, i) => {
        const bx = x + 30, base = 360, h = 24 + ((i * 13) % 26);
        ctx.fillStyle = elige(["rgba(160,220,240,.75)", "rgba(190,230,250,.7)", "rgba(130,200,230,.75)"], i);
        ctx.beginPath();
        ctx.moveTo(bx, base); ctx.lineTo(bx + 7, base - h); ctx.lineTo(bx + 14, base); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx + 10, base); ctx.lineTo(bx + 16, base - h * 0.6); ctx.lineTo(bx + 22, base); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.fillRect(bx + 6, base - h + 6, 2, h / 2);
      });

      // las rocas del frente
      repetir(ctx, cam, 110, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#5a4028", "#4a3420"], i);
        ctx.fillRect(x + 30, 372, 12 + (i % 3) * 5, 8);
      });
      ctx.fillStyle = "#4a3420";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la nieve de metano, lenta y dorada
      for (let i = 0; i < 45; i++) {
        const x = (i * 83 + Math.sin(t / 40 + i) * 20) % 860 - 30;
        const y = (i * 61 + t * 0.6) % 420;
        ctx.fillStyle = "rgba(250,220,170,.45)";
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },
};

/** Pinta el cielo del tema (degradado vertical). */
export function pintarCielo(ctx, tema) {
  const g = ctx.createLinearGradient(0, 0, 0, CFG.ALTO_VISTA);
  (TEMAS[tema] || TEMAS.puerto).cielo.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CFG.ANCHO_VISTA, CFG.ALTO_VISTA);
}

/** Dibuja un bloque de suelo o plataforma con los colores del tema. */
export function pintarTile(ctx, tema, tipo, px, py) {
  const p = (TEMAS[tema] || TEMAS.puerto).suelo;
  if (tipo === "suelo") {
    ctx.fillStyle = p.cara; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.borde; ctx.fillRect(px, py, T, 6);
    ctx.fillStyle = "rgba(0,0,0,.16)";
    ctx.fillRect(px + 4, py + 12, 8, 5); ctx.fillRect(px + 20, py + 21, 7, 5);
  } else if (tipo === "tierra") {
    ctx.fillStyle = p.tierra; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = "rgba(0,0,0,.14)";
    ctx.fillRect(px + 6, py + 7, 6, 5); ctx.fillRect(px + 19, py + 18, 6, 5);
  } else { // plataforma
    ctx.fillStyle = p.plataforma; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.plataformaBorde; ctx.fillRect(px, py, T, 5);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(px, py + T - 4, T, 4);
  }
}
