/**
 * audio.js — música y efectos generados por código (chiptune).
 * No hay archivos de sonido: todo se sintetiza con la Web Audio API, así que
 * el juego pesa lo mismo con o sin música y no depende de ningún recurso externo.
 *
 * Para darle música propia a un distrito nuevo, agrega una entrada en TEMAS_MUSICA
 * y referencia su nombre desde el JSON del nivel ("musica": "...").
 */
import { Almacen } from "./almacen.js";

let ctx = null;
let maestro = null;
let activo = Almacen.audioActivo();
let bucle = null;      // id del temporizador de la música
let temaActual = null;

/** Frecuencias de una octava base; se transponen con octavas. */
const NOTA = { C:261.63, D:293.66, E:329.63, F:349.23, G:392.0, A:440.0, B:493.88 };
function f(nombre) {
  if (nombre === "-") return 0;                       // silencio
  const oct = parseInt(nombre.slice(-1), 10);
  const base = NOTA[nombre[0]] * (nombre[1] === "#" ? 1.0595 : 1);
  return base * Math.pow(2, oct - 4);
}

/**
 * Cada tema define melodía y bajo como pares [nota, tiempos].
 * Un "tiempo" son 0.15 s, así que el bucle completo dura unos 5 segundos.
 */
const TEMAS_MUSICA = {
  puerto: { // Callao: marcha portuaria, tranquila y con niebla
    tempo: 0.17, onda: "square",
    melodia: ["E4",2,"G4",2,"A4",2,"-",1,"A4",1,"G4",2,"E4",2,"D4",4,
              "C4",2,"E4",2,"G4",2,"-",1,"G4",1,"A4",4,"G4",4],
    bajo:    ["A2",4,"A2",4,"F2",4,"G2",4,"A2",4,"A2",4,"F2",4,"G2",4],
  },
  parque: { // San Miguel: soleado, saltarín
    tempo: 0.15, onda: "square",
    melodia: ["C5",1,"E5",1,"G5",2,"E5",1,"C5",1,"D5",2,"F5",1,"A5",1,"G5",2,"E5",2,
              "C5",1,"E5",1,"G5",2,"A5",2,"G5",2,"E5",2,"C5",2],
    bajo:    ["C3",4,"G2",4,"F2",4,"G2",4,"C3",4,"G2",4,"A2",4,"G2",4],
  },
  campo: { // Jesús María: tarde en el Campo de Marte, paseo tranquilo
    tempo: 0.16, onda: "triangle",
    melodia: ["A4",2,"C5",1,"E5",1,"D5",2,"C5",2,"A4",2,"G4",2,"E4",4,
              "F4",2,"A4",1,"C5",1,"B4",2,"A4",2,"G4",4,"A4",4],
    bajo:    ["A2",4,"E2",4,"F2",4,"C3",4,"D3",4,"A2",4,"E2",4,"A2",4],
  },
  feria: { // Lince: vals de feria, juguetón y un poco circense
    tempo: 0.13, onda: "square",
    melodia: ["G4",1,"C5",1,"E5",1,"G5",2,"E5",1,"C5",1,"D5",2,"F5",2,"E5",2,
              "G4",1,"C5",1,"F5",1,"A5",2,"G5",1,"E5",1,"C5",2,"G4",2],
    bajo:    ["C3",2,"G2",2,"C3",2,"G2",2,"F2",2,"C3",2,"G2",2,"C3",2,
              "C3",2,"G2",2,"A2",2,"E2",2,"F2",2,"G2",2,"C3",4],
  },
  torres: { // San Isidro: oficinista, ordenado y con paso firme
    tempo: 0.15, onda: "triangle",
    melodia: ["D4",2,"F4",2,"A4",2,"D5",2,"C5",2,"A4",2,"F4",2,"D4",2,
              "E4",2,"G4",2,"B4",2,"E5",2,"D5",4,"A4",4],
    bajo:    ["D3",4,"D3",4,"A2",4,"A2",4,"E3",4,"E3",4,"D3",4,"D3",4],
  },
  acantilado: { // Miraflores: atardecer en el malecón, amplio y de cierre
    tempo: 0.18, onda: "triangle",
    melodia: ["C5",2,"E5",2,"G5",4,"F5",2,"E5",2,"D5",4,
              "A4",2,"C5",2,"E5",4,"D5",2,"C5",2,"C5",4],
    bajo:    ["F2",4,"C3",4,"G2",4,"A2",4,"F2",4,"G2",4,"C3",8],
  },
  muelle: { // Chorrillos: amanecer en el muelle, marinera lenta que va sumando
    tempo: 0.17, onda: "triangle",
    melodia: ["D4",2,"F4",1,"A4",1,"D5",2,"C5",2,"A4",2,"F4",2,"G4",4,
              "F4",2,"A4",1,"C5",1,"D5",2,"C5",2,"A4",4,"D4",4],
    bajo:    ["D3",4,"A2",4,"B2",4,"F2",4,"G2",4,"D3",4,"A2",4,"D3",4],
  },
  barranco: { // Barranco: vals criollo de peña, lento y con swing
    tempo: 0.19, onda: "triangle",
    melodia: ["A4",2,"B4",1,"C5",3,"B4",2,"A4",2,"G4",4,
              "E4",2,"G4",1,"A4",3,"G4",2,"E4",2,"A4",4],
    bajo:    ["A2",3,"E3",3,"A2",2,"D3",3,"A2",3,"E2",2,
              "A2",3,"C3",3,"E3",2,"A2",4,"E2",4],
  },
  centro: { // Cercado de Lima: marinera limeña de plaza, con paso firme
    tempo: 0.15, onda: "square",
    melodia: ["A4",1,"B4",1,"C5",2,"B4",1,"A4",1,"G4",2,
              "F4",1,"G4",1,"A4",2,"G4",2,"E4",2,
              "A4",1,"C5",1,"E5",2,"D5",1,"C5",1,"B4",2,
              "C5",2,"B4",1,"A4",1,"A4",4],
    bajo:    ["A2",4,"E3",4,"F2",4,"C3",4,"D3",4,"A2",4,"E3",4,"A2",4],
  },
  mayorista: { // Santa Anita: madrugada en el mayorista, huaylas apurado de descarga
    tempo: 0.12, onda: "square",
    melodia: ["D4",1,"F4",1,"A4",1,"D5",2,"C5",1,"A4",1,"F4",2,
              "G4",1,"A4",1,"C5",2,"A4",1,"G4",1,"F4",2,"D4",2,
              "A4",1,"C5",1,"D5",1,"F5",2,"D5",1,"C5",1,"A4",2,
              "F4",2,"G4",1,"F4",1,"D4",4],
    bajo:    ["D3",4,"A2",4,"B2",4,"F2",4,"G2",4,"D3",4,"A2",4,"D3",4],
  },
  alameda: { // San Borja: tarde en la alameda, paso de oficina, ordenado y con aire
    tempo: 0.16, onda: "triangle",
    melodia: ["C5",2,"B4",1,"A4",1,"G4",2,"E4",2,"F4",2,"A4",2,"C5",4,
              "D5",2,"C5",1,"B4",1,"A4",2,"G4",2,"A4",4,"C5",4],
    bajo:    ["C3",4,"G2",4,"A2",4,"E3",4,"F2",4,"C3",4,"G2",4,"C3",4],
  },
  punta: { // La Punta: mediodía en el malecón, marinera chalaca ancha y con brisa
    tempo: 0.17, onda: "triangle",
    melodia: ["G4",2,"B4",1,"D5",1,"G5",4,"F5",2,"D5",2,"B4",4,
              "C5",2,"E5",1,"G5",1,"F5",2,"D5",2,"C5",2,"G4",4],
    bajo:    ["G2",4,"D3",4,"E3",4,"C3",4,"F2",4,"G2",4,"D3",4,"G2",4],
  },
  mercado: { // Surquillo: media mañana en el mercado, huayno-cumbia de pregón, vivaz
    tempo: 0.13, onda: "square",
    melodia: ["C5",1,"D5",1,"E5",2,"D5",1,"C5",1,"A4",2,
              "G4",1,"A4",1,"C5",2,"A4",1,"G4",1,"E4",2,
              "A4",1,"C5",1,"E5",2,"G5",1,"E5",1,"D5",2,
              "C5",2,"D5",1,"C5",1,"A4",4],
    bajo:    ["A2",4,"E3",4,"F2",4,"C3",4,"G2",4,"D3",4,"E3",4,"A2",4],
  },
  terminal: { // El Agustino: el terminal al anochecer, cumbia de carretera antes de partir
    tempo: 0.14, onda: "square",
    melodia: ["A4",2,"C5",1,"E5",1,"D5",2,"C5",2,"A4",4,
              "G4",2,"A4",1,"C5",1,"B4",2,"A4",2,"G4",4,
              "E5",2,"D5",1,"C5",1,"A4",2,"C5",2,"A4",4],
    bajo:    ["A2",4,"E3",4,"F2",4,"C3",4,"G2",4,"D3",4,"E3",4,"A2",4],
  },
  refineria: { // Ventanilla: atardecer en la refinería, marcha industrial lenta y metálica
    tempo: 0.18, onda: "triangle",
    melodia: ["D4",2,"F4",2,"A4",4,"G4",2,"F4",2,"D4",4,
              "C4",2,"E4",2,"G4",4,"F4",2,"E4",2,"D4",4],
    bajo:    ["D3",4,"D3",4,"A2",4,"A2",4,"C3",4,"C3",4,"G2",4,"D3",4],
  },
  qosqo: { // Cusco: huayno de plaza a mediodía, con aire de quena
    tempo: 0.16, onda: "triangle",
    melodia: ["A4",2,"C5",1,"D5",1,"E5",2,"D5",1,"C5",1,"A4",2,
              "G4",2,"A4",1,"C5",1,"D5",2,"E5",2,"G5",2,
              "E5",2,"D5",1,"C5",1,"A4",2,"G4",2,"A4",4],
    bajo:    ["A2",4,"A2",4,"F2",4,"C3",4,"G2",4,"D3",4,"E3",4,"A2",4],
  },
  oroya: { // La Oroya: marcha ferroviaria de sierra, con paso firme y repetido
    tempo: 0.13, onda: "square",
    melodia: ["E4",1,"E4",1,"G4",2,"B4",1,"G4",1,"E4",2,
              "A4",1,"A4",1,"C5",2,"E5",1,"C5",1,"A4",2,
              "B4",1,"D5",1,"E5",2,"D5",1,"B4",1,"G4",2,
              "E4",1,"G4",1,"B4",2,"E4",4],
    bajo:    ["E3",4,"B2",4,"A2",4,"E3",4,"G2",4,"D3",4,"B2",4,"E3",4],
  },
  oropesa: { // Huancavelica: huayno de puna, grave y espacioso, con arpa de fondo
    tempo: 0.18, onda: "triangle",
    melodia: ["D4",2,"F4",2,"A4",4,"G4",2,"F4",2,"D4",4,
              "F4",2,"A4",2,"C5",4,"A#4",2,"A4",2,"F4",4,
              "A4",2,"C5",2,"D5",4,"C5",2,"A4",2,"D4",4],
    bajo:    ["D3",8,"A2",8,"F2",8,"D3",8,"G2",8,"C3",8,"A2",8,"D3",8],
  },
  modelo: { // Chiclayo: tondero norteño, rápido y pícaro, con cajón y guitarra
    tempo: 0.11, onda: "square",
    melodia: ["A4",1,"C5",1,"E5",2,"D5",1,"C5",1,"A4",2,
              "C5",1,"E5",1,"G5",2,"E5",1,"D5",1,"C5",2,
              "E5",1,"D5",1,"C5",1,"A4",1,"G4",2,"A4",2,
              "C5",1,"A4",1,"E4",2,"A4",4],
    bajo:    ["A2",4,"E3",4,"D3",4,"A2",4,"C3",4,"G2",4,"E3",4,"A2",4],
  },
  cordillera: { // Huaraz: huayno de altura, ancho y despacio, con aire de quena grave
    tempo: 0.17, onda: "triangle",
    melodia: ["E4",2,"G4",2,"B4",4,"A4",2,"G4",2,"E4",4,
              "G4",2,"B4",2,"D5",4,"B4",2,"A4",2,"G4",4,
              "B4",2,"D5",2,"E5",4,"D5",2,"B4",2,"E4",4],
    bajo:    ["E3",8,"B2",8,"G2",8,"E3",8,"A2",8,"D3",8,"B2",8,"E3",8],
  },
  seul: { // Corea del Sur: pentatónica de gayageum, que arranca lenta y se acelera
    tempo: 0.21, onda: "triangle",
    melodia: ["D4",4,"F4",2,"G4",2,"A4",4,"C5",2,"A4",2,
              "G4",4,"F4",2,"D4",2,"C4",4,"D4",4,
              "A4",2,"C5",2,"D5",4,"C5",2,"A4",2,"G4",4,
              "F4",2,"G4",2,"A4",4,"D4",4],
    bajo:    ["D2",8,"A1",8,"C2",8,"G2",4,"D2",4],
  },
  giralda: { // España: aire de bulería, con palmas y el remate seco
    tempo: 0.17, onda: "sawtooth",
    melodia: ["A3",2,"Bb3",1,"A3",1,"G3",2,"F3",2,"E3",4,
              "A3",2,"C4",2,"D4",2,"C4",1,"Bb3",1,"A3",4,
              "D4",2,"C4",2,"Bb3",2,"A3",2,"G3",2,"F3",2,"E3",4,
              "F3",2,"G3",2,"A3",4,"A3",4],
    bajo:    ["A1",8,"G2",4,"F2",4,"E2",8,"A1",8],
  },
  cabo: { // Sudáfrica: coro a capela, de pasos cortos y mucho rebote
    tempo: 0.2, onda: "square",
    melodia: ["G3",2,"B3",2,"D4",2,"G4",2,"F#4",2,"D4",2,"B3",4,
              "C4",2,"E4",2,"G4",2,"C5",2,"B4",2,"G4",2,"E4",4,
              "D4",2,"F#4",2,"A4",2,"D5",2,"C5",2,"A4",2,"F#4",4,
              "G4",2,"D4",2,"B3",2,"G3",4],
    bajo:    ["G1",8,"C2",8,"D2",8,"G1",8],
  },
  riachuelo: { // Argentina: aire de tango de bandoneón, arrastrado y con pausa
    tempo: 0.25, onda: "sawtooth",
    melodia: ["A3",3,"C4",1,"E4",4,"D4",2,"C4",2,"B3",4,
              "E4",3,"G4",1,"B4",4,"A4",2,"G4",2,"E4",4,
              "F4",3,"E4",1,"D4",4,"C4",2,"B3",2,"A3",4,
              "E4",2,"D4",2,"C4",4,"A3",4],
    bajo:    ["A1",8,"E2",8,"F2",8,"E2",4,"A1",4,"A1",8],
  },
  fiordo: { // Nueva Zelanda: aire de balada isleña, ancha y despacio
    tempo: 0.21, onda: "triangle",
    melodia: ["A3",4,"C4",2,"E4",2,"A4",4,"G4",2,"E4",2,
              "D4",4,"E4",2,"G4",2,"A4",4,"E4",4,
              "C4",2,"D4",2,"E4",4,"G4",2,"A4",2,"C5",4,
              "A4",2,"G4",2,"E4",4,"A3",4],
    bajo:    ["A1",8,"F2",8,"C2",8,"G2",4,"A1",4,"A1",8],
  },
  canuts: { // Lyon: aire de bal-musette, con el vaiven del telar en el bajo
    tempo: 0.16, onda: "triangle",
    melodia: ["D4",2,"F4",1,"A4",1,"D5",2,"C5",2,"A4",2,
              "B4",2,"A4",1,"G4",1,"F4",2,"E4",2,"D4",2,
              "A4",2,"D5",1,"C5",1,"B4",2,"A4",2,"G4",2,
              "F4",2,"E4",2,"D4",4],
    bajo:    ["D2",4,"A2",4,"D2",4,"G2",4,"A2",4,"D2",4,"A2",4,"D2",4],
  },
  agra: { // India: frigio sobre D con el bordón fijo, como una tanpura
    tempo: 0.21, onda: "triangle",
    melodia: ["D4",2,"Eb4",2,"F4",2,"G4",2,"A4",4,"G4",2,"F4",2,
              "Eb4",2,"D4",2,"F4",2,"G4",2,"A4",2,"Bb4",2,"A4",4,
              "C5",2,"Bb4",2,"A4",2,"G4",2,"F4",2,"Eb4",2,"D4",4,
              "A4",2,"G4",2,"F4",2,"Eb4",2,"D4",2,"Eb4",2,"D4",4],
    bajo:    ["D2",8,"D2",8,"A1",8,"D2",8,"D2",8,"A1",8,"D2",8,"D2",8],
  },
  londres: { // Reino Unido: aire de hornpipe en mixolidio sobre G, con el bajo de marcha
    tempo: 0.18, onda: "square",
    melodia: ["G4",2,"B4",2,"D5",2,"B4",2,"C5",2,"A4",2,"B4",4,
              "D4",2,"G4",2,"A4",2,"B4",2,"A4",2,"G4",2,"F4",4,
              "G4",2,"B4",2,"D5",2,"E5",2,"D5",2,"C5",2,"B4",4,
              "C5",2,"B4",2,"A4",2,"G4",2,"F4",2,"A4",2,"G4",4],
    bajo:    ["G2",8,"C3",8,"G2",8,"F2",8,"G2",8,"C3",8,"F2",8,"G2",8],
  },
  japon: { // Japón: escala pentatónica de koto, abierta y con mucho aire
    tempo: 0.19, onda: "triangle",
    melodia: ["D4",2,"F4",2,"G4",2,"A4",4,"C5",2,"A4",2,"G4",4,
              "F4",2,"G4",2,"A4",2,"C5",4,"D5",2,"C5",2,"A4",4,
              "G4",2,"F4",2,"D4",4,"F4",2,"G4",2,"A4",4,"D4",4],
    bajo:    ["D2",8,"A2",8,"D2",8,"G2",4,"A2",4,"D2",8],
  },
  bosforo: { // Turquía: aire de bazar en modo hiyaz, con el segundo grado bajo
    tempo: 0.20, onda: "square",
    melodia: ["D4",2,"Eb4",2,"F#4",2,"G4",2,"A4",4,"G4",2,"F#4",2,
              "Eb4",2,"D4",2,"Eb4",2,"F#4",2,"G4",4,"A4",4,
              "Bb4",2,"A4",2,"G4",2,"F#4",2,"Eb4",2,"D4",2,"D4",4,
              "A4",2,"G4",2,"F#4",2,"Eb4",2,"D4",4,"D4",4],
    bajo:    ["D2",8,"A1",8,"Bb1",4,"A1",4,"D2",8,"D2",8],
  },
  moscu: { // Rusia: aire de danza eslava en menor, que arranca pesado y se va apurando
    tempo: 0.23, onda: "square",
    melodia: ["A3",4,"C4",2,"E4",2,"A4",4,"G#4",2,"A4",2,
              "B4",4,"A4",2,"G4",2,"F4",4,"E4",4,
              "E4",2,"F4",2,"G4",2,"A4",2,"B4",2,"C5",2,"B4",4,
              "A4",2,"G#4",2,"A4",2,"E4",2,"A3",4,"A3",4],
    bajo:    ["A1",8,"E2",8,"F2",4,"G2",4,"A1",4,"E2",4,"A1",8],
  },
  manhattan: { // Estados Unidos: swing de ciudad, con el bajo caminando y la melodía recostada
    tempo: 0.21, onda: "triangle",
    melodia: ["C4",2,"E4",2,"G4",2,"A4",2,"Bb4",4,"A4",2,"G4",2,
              "E4",2,"G4",2,"C5",2,"A4",2,"G4",4,"E4",4,
              "D4",2,"F4",2,"A4",2,"C5",2,"B4",4,"A4",2,"G4",2,
              "E4",2,"D4",2,"C4",2,"D4",2,"E4",4,"C4",4],
    bajo:    ["C2",4,"A2",4,"D2",4,"G2",4,"C2",4,"E2",4,"F2",4,"G2",4],
  },
  italia: { // Italia: tarantela de fiesta en 6/8, rapidita y que no se queda quieta
    tempo: 0.19, onda: "triangle",
    melodia: ["A4",2,"A4",1,"B4",1,"C5",2,"B4",1,"A4",1,"G#4",2,"A4",2,
              "E4",2,"A4",1,"B4",1,"C5",2,"E5",2,"D5",1,"C5",1,"B4",2,
              "C5",2,"C5",1,"D5",1,"E5",2,"D5",1,"C5",1,"B4",2,"A4",2,
              "A4",1,"B4",1,"C5",2,"B4",2,"A4",2,"G#4",2,"A4",4],
    bajo:    ["A2",4,"E2",4,"A2",4,"D2",4,"A2",4,"E2",4,"E2",4,"A2",4],
  },
  saturno: { // Saturno: vals lento en re menor, con los anillos girando en el bajo
    tempo: 0.2, onda: "triangle",
    melodia: ["D5",4,"A4",2,"F4",2,"D4",4,"E4",2,"F4",2,
              "G4",4,"Bb4",2,"A4",2,"G4",4,"F4",2,"E4",2,
              "F4",4,"A4",2,"D5",2,"C5",4,"A4",2,"G4",2,
              "E4",4,"G4",2,"A4",2,"D4",8],
    bajo:    ["D2",6,"A2",6,"G2",6,"D2",6,"Bb1",6,"F2",6,"A1",6,"D2",6],
  },
  marte: { // Marte: arpegio espacial en la menor, con el bajo latiendo como un radar
    tempo: 0.17, onda: "sine",
    melodia: ["A4",2,"C5",2,"E5",2,"A5",2,"G5",2,"E5",2,"C5",4,
              "F4",2,"A4",2,"C5",2,"F5",2,"E5",2,"C5",2,"A4",4,
              "D4",2,"F4",2,"A4",2,"D5",2,"C5",2,"A4",2,"F4",4,
              "E4",2,"G#4",2,"B4",2,"E5",2,"D5",2,"B4",2,"G#4",4],
    bajo:    ["A1",4,"A2",4,"F1",4,"F2",4,"D2",4,"D2",4,"E1",4,"E2",4],
  },
  rescate: { // Cajamarca: carnaval cajamarquino, alegre y con paso de sierra norte
    tempo: 0.14, onda: "square",
    melodia: ["D5",1,"D5",1,"C5",2,"A4",2,"G4",1,"A4",1,"C5",2,
              "D5",1,"E5",1,"D5",2,"C5",2,"A4",1,"G4",1,"A4",2,
              "C5",2,"D5",1,"E5",1,"G5",2,"E5",2,"D5",4],
    bajo:    ["D3",4,"A2",4,"C3",4,"G2",4,"D3",4,"A2",4,"G2",4,"D3",4],
  },
};

function arrancarCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    maestro = ctx.createGain();
    maestro.gain.value = 0.5;
    maestro.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function nota(freq, cuando, dur, onda = "square", vol = 0.07) {
  if (!ctx || !freq) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = onda;
  o.frequency.setValueAtTime(freq, cuando);
  g.gain.setValueAtTime(0.0001, cuando);
  g.gain.exponentialRampToValueAtTime(vol, cuando + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, cuando + dur);
  o.connect(g); g.connect(maestro);
  o.start(cuando); o.stop(cuando + dur + 0.02);
}

/** Programa una pasada completa del tema y se vuelve a llamar sola. */
function programar(tema) {
  if (!activo || !ctx) return;
  const t = TEMAS_MUSICA[tema] || TEMAS_MUSICA.puerto;
  const t0 = ctx.currentTime + 0.08;
  let cursor = 0;
  for (let i = 0; i < t.melodia.length; i += 2) {
    const dur = t.melodia[i + 1] * t.tempo;
    nota(f(t.melodia[i]), t0 + cursor, dur * 0.9, t.onda, 0.05);
    cursor += dur;
  }
  const largo = cursor;
  cursor = 0;
  for (let i = 0; i < t.bajo.length; i += 2) {
    const dur = t.bajo[i + 1] * t.tempo;
    nota(f(t.bajo[i]), t0 + cursor, dur * 0.85, "triangle", 0.06);
    cursor += dur;
  }
  bucle = setTimeout(() => programar(tema), largo * 1000);
}

export const Audio = {
  get activo() { return activo; },

  alternar() {
    activo = !activo;
    Almacen.cambiarAudio(activo);
    if (!activo) this.pararMusica();
    else if (temaActual) this.musica(temaActual);
    return activo;
  },

  musica(tema) {
    temaActual = tema;
    if (!activo) return;
    arrancarCtx();
    this.pararMusica(true);
    programar(tema);
  },

  pararMusica(conservarTema = false) {
    clearTimeout(bucle); bucle = null;
    if (!conservarTema) temaActual = null;
  },

  // ---- efectos ----
  salto() { this.tono(430, 0.1, "square", 0.05); this.tono(650, 0.09, "square", 0.04, 0.05); },
  moneda() { this.tono(988, 0.06); this.tono(1319, 0.11, "square", 0.05, 0.06); },
  bloque() { this.tono(330, 0.08, "square", 0.06); },
  golpe() { this.tono(150, 0.2, "sawtooth", 0.06); },
  daño() { [330, 262, 196].forEach((n, i) => this.tono(n, 0.15, "triangle", 0.06, i * 0.1)); },
  acierto() { [660, 880, 1175].forEach((n, i) => this.tono(n, 0.14, "square", 0.05, i * 0.09)); },
  error() { this.tono(200, 0.18, "sawtooth", 0.05); this.tono(140, 0.28, "sawtooth", 0.05, 0.15); },
  checkpoint() { [523, 784].forEach((n, i) => this.tono(n, 0.12, "square", 0.05, i * 0.1)); },
  victoria() { [523, 659, 784, 1047, 1319].forEach((n, i) => this.tono(n, 0.18, "square", 0.06, i * 0.11)); },

  tono(freq, dur, onda = "square", vol = 0.05, retraso = 0) {
    if (!activo) return;
    if (!arrancarCtx()) return;
    nota(freq, ctx.currentTime + retraso, dur, onda, vol);
  },
};
