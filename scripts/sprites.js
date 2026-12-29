/**
 * sprites.js — pixel art original, escrito como texto.
 *
 * Cada sprite es una lista de filas donde cada letra es un color de su paleta
 * y el punto "." es transparente. Se puede editar en cualquier editor de texto:
 * cambia una letra y cambia el dibujo. Todas las filas de un sprite deben medir
 * lo mismo (hay una comprobación automática al cargar).
 *
 * Al iniciar, cada sprite se "cocina" una sola vez en un lienzo fuera de pantalla
 * y luego se dibuja con drawImage, que es muchísimo más rápido que pintar
 * píxel por píxel en cada cuadro.
 */

/* ---------------------------------------------------------------
   PALETAS
   --------------------------------------------------------------- */
const P_JOSE = {
  p: "#ff5470", P: "#c2264a",           // gorra y visera
  s: "#ffd9a0", o: "#2b1b3d",           // piel y ojos
  c: "#38bdf8", C: "#0e7fb8",           // polo
  b: "#2c2a6b", z: "#171533",           // pantalón y zapatos
  m: "#ffd166",                          // mochila
};
const P_GAVIOTA = { w: "#f2f6ff", g: "#b9c6da", y: "#ffb020", k: "#241a2e" };
const P_ANCLA   = { a: "#9fb4c7", A: "#6c8195", r: "#e8654f", k: "#241a2e", w: "#ffffff" };
const P_CONTE   = { c: "#ff7847", C: "#c14a22", k: "#241a2e", w: "#ffffff", y: "#ffd166" };
const P_PULPO   = { p: "#a45cff", P: "#6b2fb5", w: "#ffffff", k: "#241a2e", y: "#ffd166" };
const P_PALOMA  = { g: "#9aa7c7", G: "#6b769a", w: "#eef2ff", y: "#ffb020", k: "#241a2e", v: "#67e8c3" };
const P_COMETA  = { r: "#ff5470", y: "#ffd166", c: "#38bdf8", k: "#241a2e", w: "#ffffff" };
const P_CONO    = { n: "#ff9f45", N: "#d96a1c", w: "#ffffff", k: "#241a2e" };
const P_COMBI   = { c: "#4ade80", C: "#1f9d5a", v: "#bde8ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };
const P_OBJ     = { y: "#ffd166", Y: "#c9922a", w: "#fff6d8", k: "#241a2e",
                    r: "#ff5470", g: "#4ade80", c: "#38bdf8", s: "#f2f6ff", b: "#2c2a6b" };

/* ---------------------------------------------------------------
   PERSONAJE — José, el cachimbo economista (11 × 15)
   --------------------------------------------------------------- */
const JOSE_QUIETO = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbb.bbb..",
  "..bbb.bbb..",
  ".zzz...zzz.",
];
const JOSE_PASO_A = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbbbbb...",
  "...bb.bbb..",
  "..zzz..zzz.",
];
const JOSE_PASO_B = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "...bbbbbb..",
  "..bbb.bb...",
  ".zzz..zzz..",
];
const JOSE_SALTA = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "s..sssss..s",
  "smcccccccms",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  ".bbb...bbb.",
  ".bb.....bb.",
  "zzz.....zzz",
];

/* ---------------------------------------------------------------
   BICHOS DEL CALLAO (14 × 12)
   --------------------------------------------------------------- */
const GAVIOTA = [
  "....wwwww.....",
  "...wwwwwww....",
  "..wwkwwwwww...",
  "..wwwwwwwwyy..",
  ".wwwwwwwwwy...",
  ".gwwwwwwww....",
  ".ggwwwwww.....",
  "..gggwww......",
  "...gggg.......",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const ANCLA = [
  "....aaaa......",
  "...akkkka.....",
  "...akwwka.....",
  "....aaaa......",
  "..aaaaaaaa....",
  "....aAAa......",
  "....aAAa......",
  "..r.aAAa.r....",
  ".rrraAAarrr...",
  ".rraaAAaarr...",
  "..raaaaaar....",
  "...aa..aa.....",
];
const CONTENEDOR = [
  "..cccccccccc..",
  ".cCCCCCCCCCCc.",
  ".cwkcccccckwc.",
  ".cCCCCCCCCCCc.",
  ".cyyccccccyyc.",
  ".cCCCCCCCCCCc.",
  ".ccccwwwwcccc.",
  ".cCCCCCCCCCCc.",
  ".cccccccccccc.",
  "..CCCCCCCCCC..",
  "...cc....cc...",
  "...cc....cc...",
];
const PULPO = [  // jefe del Callao (20 × 16)
  ".....pppppppp.......",
  "...pppppppppppp.....",
  "..pppppppppppppp....",
  "..ppwwwppppwwwpp....",
  "..ppwkwppppwkwpp....",
  "..ppwwwppppwwwpp....",
  "..pppppppppppppp....",
  "..ppppyyyyyypppp....",
  "..pppppppppppppp....",
  "...pppppppppppp.....",
  "..PppPppPppPppP.....",
  ".PpP.PpP.PpP.PpP....",
  ".Pp...Pp...Pp..P....",
  ".P.....P....P.......",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   BICHOS DE SAN MIGUEL (14 × 12)
   --------------------------------------------------------------- */
const PALOMA = [
  "....gggg......",
  "...ggggggg....",
  "..ggkgggggg...",
  "..gggggggyy...",
  ".Gggggggg.....",
  ".GGgggggg.....",
  ".GGGwwwgg.....",
  "..GGGwwg......",
  "...GGGg.......",
  "....y..y......",
  "....y..y......",
  "...vv..vv.....",
];
const COMETA = [
  "......r.......",
  ".....rrr......",
  "....rryyr.....",
  "...rryyyyr....",
  "..rryyccyyr...",
  ".rryycckcyyr..",
  "..ryycccyyr...",
  "...ryyyyyr....",
  "....ryyyr.....",
  ".....rwr......",
  "......w.......",
  ".....w.w......",
];
const CONO = [
  "......nn......",
  "......nn......",
  ".....nnnn.....",
  ".....nwwn.....",
  "....nnwwnn....",
  "....nkkkkn....",
  "...nnnnnnnn...",
  "...nwwwwwwn...",
  "..nnnnnnnnnn..",
  "..NNNNNNNNNN..",
  ".NNNNNNNNNNNN.",
  ".NNNNNNNNNNNN.",
];
const COMBI = [  // jefe de San Miguel (20 × 16)
  "....cccccccccccc....",
  "...ccccccccccccccc..",
  "..cvvvvcccvvvvcccc..",
  "..cvvvvcccvvvvcccc..",
  "..cccccccccccccccc..",
  "..cyycccccccccyycc..",
  "..cccccccccccccccc..",
  "..crrccccccccccrcc..",
  "..cccccccccccccccc..",
  "..CCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCwwCCC..",
  "...CkkkC....CkkkC...",
  "...CkkkC....CkkkC...",
  "....kkk......kkk....",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   OBJETOS (12 × 12)
   --------------------------------------------------------------- */
const MONEDA_A = [
  "....yyyy....",
  "..yyYYYYyy..",
  "..yYwwwwYy..",
  ".yYwwYYwwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwwYYwwYy.",
  "..yYwwwwYy..",
  "..yyYYYYyy..",
  "....yyyy....",
];
const MONEDA_B = [
  ".....yy.....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  ".....yy.....",
];
const BLOQUE = [
  "YYYYYYYYYYYY",
  "YyyyyyyyyyyY",
  "YyykkkkkyyyY",
  "YyykkykkyyyY",
  "YyyyyykkyyyY",
  "YyyyykkyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YyyykkyyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YYYYYYYYYYYY",
];
const BLOQUE_USADO = [
  "kkkkkkkkkkkk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kkkkkkkkkkkk",
];
const PUA = [
  "............",
  "............",
  "............",
  "............",
  "..s......s..",
  "..ss....ss..",
  ".sss.s..sss.",
  ".sss.ss.sss.",
  "ssssssssssss",
  "ssssssssssss",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
];
const ITEM_VIDA = [   // 1-UP que sale de un bloque
  "............",
  "..rr....rr..",
  ".rrrr..rrrr.",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const ITEM_ESTRELLA = [   // vuelve grande a José
  ".....yy.....",
  "....yyyy....",
  "....yyyy....",
  "yyyyyyyyyyyy",
  ".yyyyyyyyyy.",
  "..yyyyyyyy..",
  "..yyywwyyy..",
  "..yyyyyyyy..",
  ".yyyy..yyyy.",
  ".yyy....yyy.",
  "..y......y..",
  "............",
];
/* ---------------------------------------------------------------
   BICHOS DE PUEBLO LIBRE (14 × 12)
   --------------------------------------------------------------- */
const CUY = [
  "..............",
  "...bbbbbb.....",
  "..bbbbbbbb....",
  ".bbkbbbbbbb...",
  ".bbbbbbbbbbb..",
  ".wwbbbbbbbbb..",
  ".wwwbbbbbbbb..",
  "..wwbbbbbbb...",
  "...wwwbbbb....",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const P_CUY = { b: "#a8703f", k: "#241a2e", w: "#f2f6ff", y: "#ffb020" };

const FAROL = [   // farol colonial que se apagó de tanto discutir
  ".....kk.....",
  "....kkkk....",
  "...kyyyyk...",
  "..kyyyyyyk..",
  "..kyywwyyk..",
  "..kyywwyyk..",
  "..kyyyyyyk..",
  "...kyyyyk...",
  "....kkkk....",
  ".....kk.....",
  ".....kk.....",
  "....kkkk....",
];
const P_FAROL = { k: "#3b2a1a", y: "#ffd166", w: "#fff6d8" };

const TORITO = [  // Torito de Pucará: jefe de Pueblo Libre (20 × 16)
  "....................",
  "...cc..........cc...",
  "..cccc........cccc..",
  "...rrrrrrrrrrrrrr...",
  "..rrwwrrrrrrwwrrrr..",
  "..rrwkrrrrrrwkrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rryyrrrrrryyrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrggrrrrggrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "...kk..kk..kk..kk...",
  "...kk..kk..kk..kk...",
  "....................",
  "....................",
];
const P_TORITO = { r: "#d9552f", c: "#f2e2c4", w: "#ffffff", k: "#241a2e", y: "#ffd166", g: "#4ade80" };

const FLOR = [   // la flor del Campo de Marte (12 × 12)
  "............",
  "....ppp.....",
  "...ppppp....",
  "..ppyyyypp..",
  "..ppywwypp..",
  "..ppyyyypp..",
  "...ppppp....",
  "....ppp.....",
  ".....g......",
  "....gg......",
  ".....g......",
  "....ggg.....",
];
const P_FLOR = { p: "#ff5ea8", y: "#ffd166", w: "#fff6d8", g: "#3f9d55" };

const BANCA = [   // banca del parque, de segunda mano (14 × 12)
  "..............",
  "..............",
  ".mmmmmmmmmmmm.",
  ".m..........m.",
  ".mmmmmmmmmmmm.",
  "..............",
  "mmmmmmmmmmmmmm",
  "mmmmmmmmmmmmmm",
  ".k..........k.",
  ".k..........k.",
  ".k..........k.",
  ".kk........kk.",
];
const P_BANCA = { m: "#c98a5e", k: "#3b2a1a" };

const ARDILLA = [   // ardilla acaparadora: guarda lo del año pasado (13 × 12)
  ".........ttt.",
  "........tt.tt",
  "..bb....tt.tt",
  ".bbbb...tt.tt",
  ".bkbb...ttttt",
  ".bbbbbbbtttt.",
  "..bbbbbbbbtt.",
  "..wbbbbbbbtt.",
  "..wwbbbbbtt..",
  "...wwbbbb....",
  "...kk..kk....",
  "..kkk..kkk...",
];
const P_ARDILLA = { b: "#b5651d", t: "#d98c3f", k: "#241a2e", w: "#f2f6ff" };

const MONUMENTO = [  // jefe de Jesús María: el monumento que se cuenta dos veces (20 × 16)
  "........cccc........",
  ".......cccccc.......",
  ".......ckkckc.......",
  ".......cccccc.......",
  "....c...cccc...c....",
  "....cccccccccccc....",
  "........cccc........",
  ".......cccccc.......",
  ".......cccccc.......",
  "......cccccccc......",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggyyyyyyggg....",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...gggggggggggggg...",
];
const P_MONUMENTO = { c: "#9db4c0", g: "#6b7683", k: "#2b3440", y: "#ffd166" };

const GLOBO = [   // globo de la feria: se queda con las utilidades retenidas (12 × 12)
  "....rrrr....",
  "...rrrrrr...",
  "..rrrrrrrr..",
  "..rrrrwwrr..",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  ".....kk.....",
  "......k.....",
  ".....k......",
  "......k.....",
];
const P_GLOBO = { r: "#e0396b", w: "#ffd9e4", k: "#f2f6ff" };

const DIANA = [   // tiro al blanco: revende las entradas de la feria (12 × 12)
  "............",
  "...rrrrrr...",
  "..rwwwwwwr..",
  ".rwwrrrrwwr.",
  ".rwrrwwrrwr.",
  ".rwrwkkwrwr.",
  ".rwrwkkwrwr.",
  ".rwrrwwrrwr.",
  ".rwwrrrrwwr.",
  "..rwwwwwwr..",
  "...rrrrrr...",
  "............",
];
const P_DIANA = { r: "#e0396b", w: "#f2f6ff", k: "#ffd166" };

const ALGODON = [   // algodón de azúcar: vendido sin boleta de por medio (12 × 12)
  "............",
  "...ppppp....",
  "..ppppppp...",
  ".ppppppppp..",
  ".ppppppppp..",
  "..ppppppp...",
  "...ppppp....",
  "....www.....",
  ".....w......",
  ".....w......",
  ".....w......",
  "............",
];
const P_ALGODON = { p: "#f472b6", w: "#e8dcc0" };

const PAYASO = [  // jefe de Lince: el payaso que se pierde de ida y de vuelta (20 × 16)
  "...rr..........rr...",
  "..rrrr........rrrr..",
  "..rrrrr......rrrrr..",
  "....ccccccccccc.....",
  "...ccccccccccccc....",
  "...cckkccccckkcc....",
  "...ccccccccccccc....",
  "...cccccrrrccccc....",
  "...cckkkkkkkkkcc....",
  "....ccccccccccc.....",
  "......bbbbbbb.......",
  ".....bbyyyyybb......",
  "....bbbyyyyybbb.....",
  "....bbbbbbbbbbb.....",
  ".....bb.....bb......",
  "....kkk.....kkk.....",
];
const P_PAYASO = { r: "#e0396b", c: "#f7e3d0", k: "#241a2e", b: "#5b8ff0", y: "#ffd166" };

const MALETIN = [   // maletín de oficina: se le pierde el año base (12 × 12)
  "............",
  "....kkkk....",
  "....k..k....",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbyybbb..",
  "..bbbyybbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "............",
];
const P_MALETIN = { b: "#7a4a2c", k: "#3b2a1a", y: "#ffd166" };

const CORBATA = [   // corbata de San Isidro: se desinfla pero no baja (12 × 12)
  "............",
  "...ww..ww...",
  "...wwwwww...",
  "....rrrr....",
  "....rrrr....",
  "....rrrr....",
  "...rrrrrr...",
  "...rrrrrr...",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const P_CORBATA = { r: "#c02d4a", w: "#f2f6ff" };

const CAFE = [   // café del Olivar: nunca sabe si entra a la canasta (12 × 12)
  "............",
  "...vvv......",
  "..v.v.v.....",
  "............",
  ".wwwwwwww...",
  ".wkkkkkkw...",
  ".wkkkkkkwww.",
  ".wkkkkkkw.w.",
  ".wkkkkkkwww.",
  "..wwwwwww...",
  "...wwwww....",
  "............",
];
const P_CAFE = { w: "#f2f6ff", k: "#5b3a22", v: "#c9d4e0" };

const EJECUTIVO = [  // jefe de San Isidro: el ejecutivo de Laspeyres (20 × 16)
  ".......kkkkkk.......",
  "......kkkkkkkk......",
  "......ccccccccc.....",
  ".....ccccccccccc....",
  ".....cckkcccckkcc...",
  ".....ccccccccccc....",
  ".....ccckkkkkccc....",
  "......ccccccccc.....",
  "....nnnnwwwnnnn.....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnnwnnnnnn....",
  "...nnnnnnnnnnnnn....",
  "...nnnn.....nnnn....",
  "...nnnn.....nnnn....",
  "..kkkkk.....kkkkk...",
];
const P_EJECUTIVO = { k: "#241a2e", c: "#f7d9bd", n: "#2f3a56", w: "#f2f6ff", r: "#c02d4a" };

const PARAPENTE = [   // parapente del malecón: se le exporta la canasta (14 × 12)
  "..............",
  "...mmmmmmmm...",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  "..w........w..",
  "...w......w...",
  "....w....w....",
  ".....w..w.....",
  "......cc......",
  ".....kcck.....",
  "......kk......",
  ".....k..k.....",
];
const P_PARAPENTE = { m: "#e0562f", w: "#dfe7ef", c: "#f7d9bd", k: "#2f3a56" };

const TABLA = [   // tabla de surf: nunca ve que el consumidor se cambió (12 × 12)
  "............",
  ".....ww.....",
  "....wwww....",
  "...wwwwww...",
  "...wwrrww...",
  "...wwrrww...",
  "...wwwwww...",
  "...wwrrww...",
  "...wwwwww...",
  "....wwww....",
  ".....ww.....",
  "............",
];
const P_TABLA = { w: "#f2f6ff", r: "#2f7fc4" };

const CANGREJO = [   // cangrejo del acantilado: suma cuando debe componer (13 × 12)
  ".............",
  ".k.........k.",
  "..k.......k..",
  "...rrrrrrr...",
  "..rrrrrrrrr..",
  ".rrwkrrrkwrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  "..rrrrrrrrr..",
  "...rrrrrrr...",
  "..k.k...k.k..",
  ".k...k.k...k.",
];
const P_CANGREJO = { r: "#d9482f", w: "#f2f6ff", k: "#241a2e" };

const GATO = [  // jefe de Miraflores: el gato del parque Kennedy (20 × 16)
  "...gg..........gg...",
  "..gggg........gggg..",
  "..ggpg........gpgg..",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...ggkkggggggkkgg...",
  "...gggggggggggggg...",
  "...ggggwwppwwgggg...",
  "...gggggwwwwggggg...",
  "....gggggggggggg....",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "...gggg....gggg.....",
  "...kkkk....kkkk.....",
];
const P_GATO = { g: "#8a8d96", k: "#241a2e", p: "#f2a0b8", w: "#f7f2e8" };

const ITEM_CEVICHE = [   // plato de ceviche: una vida más
  "............",
  "....gg......",
  "...ggg......",
  "..wwwwwwww..",
  ".wwrrwwrrww.",
  "wwwwwwwwwwww",
  "wwwwwwwwwwww",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...YYYYYY...",
  "............",
  "............",
];
const ITEM_RAYO = [      // chicha energética: velocidad por unos segundos
  "......yy....",
  ".....yyy....",
  "....yyy.....",
  "...yyyy.....",
  "..yyyyyyy...",
  ".....yyy....",
  "....yyy.....",
  "...yyy......",
  "..yyy.......",
  ".yy.........",
  "............",
  "............",
];
const ITEM_FOCO = [      // pista para usar en una pregunta
  "....wwww....",
  "..wwyyyyww..",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  "..wyyyyyyw..",
  "...wyyyyw...",
  "....kkkk....",
  "....wwww....",
  "....kkkk....",
  ".....kk.....",
  "............",
];
const MOTOTAXI = [   // torito: el vehículo del primer distrito (24 × 14)
  ".......rrrrrrrrrr.......",
  "......rrrrrrrrrrrr......",
  "......RRRRRRRRRRRR......",
  "......r..........r......",
  "...mmmm..........r......",
  "..mvvvm..........r......",
  "..mvvvmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "...kk........kk.........",
  "..kkkk......kkkk........",
  "..kkkk......kkkk........",
  "...kk........kk.........",
  "........................",
];
const P_MOTO = { r: "#ff5470", R: "#c2264a", m: "#4a5568", v: "#dff4ff", k: "#241a2e", y: "#ffd166" };

const LIMOSINA = [   // para los distritos más pitucos (32 × 12)
  "........kkkkkkkkkkkkkk..........",
  "......kkvvkkvvkkvvkkkk..........",
  "....kkkkkkkkkkkkkkkkkkkk........",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkk....",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkky..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKy..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
  "..nnn................nnn........",
  ".nnnnn..............nnnnn.......",
  ".nnwnn..............nnwnn.......",
  ".nnnnn..............nnnnn.......",
  "..nnn................nnn........",
];
const P_LIMO = { k: "#20202e", K: "#12121c", v: "#9fd6f5", y: "#ffd166", w: "#ffffff", n: "#2c2c3a" };

const TAXI = [   // el taxi amarillo de toda la vida (22 × 12)
  "......yyyyyyy.........",
  ".....yvvvvvvy.........",
  "....yyvvvvvvyy........",
  "..yyyyyyyyyyyyyyyy....",
  ".yyyyyyyyyyyyyyyyyy...",
  ".yyyyyyyyyyyyyyyyyy...",
  ".kyyyyyyyyyyyyyyyyk...",
  "..kkk........kkk......",
  ".kkkkk......kkkkk.....",
  ".kkwkk......kkwkk.....",
  ".kkkkk......kkkkk.....",
  "..kkk........kkk......",
];
const P_TAXI = { y: "#ffc93c", v: "#dff4ff", k: "#241a2e", w: "#ffffff" };

const BUS = [   // la combi que se lo lleva al siguiente distrito (24 × 14)
  "...cccccccccccccccccc...",
  "..cccccccccccccccccccc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cccccccccccccccccccc..",
  "..cyyccccccccccccccyyc..",
  "..cccccccccccccccccccc..",
  "..crrccccccccccccccrrc..",
  "..CCCCCCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCCCCwwCCCC..",
  "...kkk........kkk.......",
  "...kkk........kkk.......",
  "....k..........k........",
  "........................",
];
const P_BUS = { c: "#38bdf8", C: "#0e7fb8", v: "#dff4ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };

const BANDERA = [   // checkpoint (12 × 16)
  "..bggggggg..",
  "..bgggggg...",
  "..bggggg....",
  "..bgggg.....",
  "..bggg......",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  ".bbb........",
  "bbbbb.......",
];
const META = [      // arco de meta (16 × 16)
  "rrrrrrrrrrrrrrrr",
  "rwwwwwwwwwwwwwwr",
  "rwrrrrrrrrrrrrwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
];

const GUITARRA = [   // guitarra de peña: confunde el PBI nominal con el real (12 × 12)
  "............",
  ".....kk.....",
  ".....kk.....",
  ".....kk.....",
  "....wwww....",
  "...wwwwww...",
  "...wwkkww...",
  "...wwwwww...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
];
const P_GUITARRA = { w: "#c98a5e", k: "#3b2a1a" };

const AEROSOL = [   // aerosol de los murales: pinta el deflactor donde va el IPC (12 × 12)
  "............",
  ".....y......",
  "....kkk.....",
  "....kkk.....",
  "...rrrrr....",
  "...rwwwr....",
  "...rwwwr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "............",
];
const P_AEROSOL = { r: "#e0396b", w: "#f2f6ff", k: "#241a2e", y: "#8ef2c0" };

const CAJON = [   // cajón peruano: le suena igual el nivel que la tasa (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwkkwww..",
  "..wwwkkwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..k......k..",
  "............",
];
const P_CAJON = { w: "#b5651d", k: "#241a2e" };

const BOHEMIO = [  // jefe de Barranco: el bohemio del Puente de los Suspiros (Eco 2) (20 × 16)
  "....kkkkkkkkkk......",
  "...kkkkkkkkkkkk.....",
  "......kkkkkk........",
  "......cccccc........",
  ".....cccccccc.......",
  ".....ckkccckkc......",
  ".....cccccccc.......",
  "......cckkcc........",
  ".....cccccccc.......",
  "....rrrrrrrrrr......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn....nnnn.....",
  "...nnnn....nnnn.....",
  "..kkkkk...kkkkk.....",
];
const P_BOHEMIO = { k: "#241a2e", c: "#f7d9bd", n: "#5b4a7a", r: "#e0562f" };
const BOTE = [   // bote del muelle: rema con el PBI nominal creyendo que crece (14 × 12)
  "..............",
  "......k.......",
  "......kww.....",
  "......kwwww...",
  "......kwwwww..",
  "......k.......",
  ".rrrrrrrrrrrr.",
  ".ryyyyyyyyyyr.",
  ".rrrrrrrrrrrr.",
  "..rrrrrrrrrr..",
  "...rrrrrrrr...",
  "....rrrrrr....",
];
const P_BOTE = { r: "#c9553f", y: "#f0c987", w: "#f2f6ff", k: "#5b4630" };

const RED = [   // red de pesca: junta a todos de un tirón, sin tramos (12 × 12)
  "..y..y..y...",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
  "............",
];
const P_RED = { w: "#8fa6b8", y: "#e0a03c" };

const PELICANO = [   // pelícano del muelle: cree que todos entran al mismo precio (13 × 12)
  ".............",
  "....kkkk.....",
  "...kwwwwk....",
  "...kwkwwk....",
  "...kwwwwkyy..",
  "...kwwwwkyyy.",
  "....wwwww....",
  "...wwwwwww...",
  "..wwwwwwwww..",
  "...wwwwwww...",
  "....y...y....",
  "...yy...yy...",
];
const P_PELICANO = { w: "#f2f6ff", k: "#6b7683", y: "#e0a03c" };

const PESCADOR = [  // jefe de Chorrillos: el pescador que mide mal su propia pesca (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "....kkkkkkkkkkkk....",
  "......cccccccc......",
  ".....cccccccccc.....",
  ".....cckkcckkcc.....",
  ".....cccccccccc.....",
  "......cckkkkcc......",
  ".....cccccccccc.....",
  "....aayyyyyyyyaa....",
  "...aaayyyyyyyyaaa...",
  "...aaayyyyyyyyaaa...",
  "...aaaaaaaaaaaaaa...",
  "...aaaa......aaaa...",
  "...aaaa......aaaa...",
  "..kkkkk....kkkkk....",
];
const P_PESCADOR = { k: "#3b4a5c", c: "#e8b98d", a: "#2f5f7a", y: "#e0b23c" };
const FAJO = [   // el fajo de los cambistas de Ocoña: solo mira el número de afuera (13 × 12)
  ".............",
  "..ooooooooo..",
  ".ogggggkggggo",
  ".ogwwwwkwwwgo",
  ".oggyygkggggo",
  ".ogwwwwkwwwgo",
  ".oggggykggggo",
  ".ogwwwwkwwwgo",
  ".ogggggkggggo",
  "..ooooooooo..",
  ".............",
  ".............",
];
const P_FAJO = { o: "#2b6b45", g: "#4aa06b", w: "#eef4e8", y: "#e8b13c", k: "#b5503a" };

const SELLO = [   // el sello de los tramitadores de Azángaro: grava y se olvida (13 × 12)
  ".............",
  "....kkkkk....",
  "....kkkkk....",
  "....kkkkk....",
  "..mmmmmmmmm..",
  ".mmmmmmmmmmm.",
  ".mwwwwwwwwwm.",
  ".mmmmmmmmmmm.",
  "rrrrrrrrrrrrr",
  "rrrrrrrrrrrrr",
  "..r.r.r.r.r..",
  ".............",
];
const P_SELLO = { k: "#2e2115", m: "#b5813f", w: "#f0dcae", r: "#d92b4e" };

const BONO = [   // el bono con su lacre: nunca sabe de qué lado del mostrador está (14 × 12)
  "..............",
  "..............",
  ".wwwwwwwwwwww.",
  ".wkkkkkkkkkkw.",
  ".wkwwwwwwwwkw.",
  ".wkwyywwwwwkw.",
  ".wkwwwwwwwwkw.",
  ".wkwwwwrrwwkw.",
  ".wkkkkkkkkkkw.",
  ".wwwwwwwwwwww.",
  "......rr......",
  "......rr......",
];
const P_BONO = { w: "#f2ead8", k: "#8a7460", y: "#e8b13c", r: "#c2264a" };

const BANQUERO = [  // jefe del Cercado: el banquero de Jirón Lampa (20 × 16)
  "......kkkkkk........",
  ".....kkkkkkkk.......",
  "....kkkkkkkkkk......",
  "......cccccc........",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....wwwwwwww.......",
  "....nnnwwwwnnn......",
  "...nnnnwwwwnnnn.....",
  "...nnnnnnnnnnyy.....",
  "...nnnnnnnnnnyy.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
];
const P_BANQUERO = { k: "#241a2e", c: "#e8b98d", m: "#5c4632", n: "#2f3550", w: "#f2f6ff", y: "#e8b13c" };

const JABA = [   // jaba de fruta del mayorista: se corre por el pasillo y cree que se movió el mercado (13 × 12)
  ".............",
  ".............",
  "...rrr.rrr...",
  "..rrrrrrrrr..",
  ".ccccccccccc.",
  ".ckckckckckc.",
  ".ccccccccccc.",
  ".ckckckckckc.",
  ".ccccccccccc.",
  ".............",
  ".............",
  ".............",
];
const P_JABA = { r: "#e0562f", c: "#3f8fc4", k: "#1f5a80" };

const BALANZA = [   // la balanza del puesto: cree que el precio se mueve solo (14 × 12)
  "..............",
  "....wwwwww....",
  "...wwwwwwww...",
  "...wwwkwwww...",
  "...wwkkkwww...",
  "...wwwwwwww...",
  "....wwwwww....",
  "......kk......",
  "..kkkkkkkkkk..",
  "...kkkkkkkk...",
  "...mmmmmmmm...",
  "..............",
];
const P_BALANZA = { w: "#f2ead8", k: "#5c5c66", m: "#c2264a" };

const SACO = [   // el saco de papas: todo depende de en qué termine ese dinerito (13 × 12)
  ".............",
  ".....kkk.....",
  "....mmmmm....",
  "...mmmmmmm...",
  "..mmmmmmmmm..",
  "..mmmmmmmmm..",
  ".mmmmmmmmmmm.",
  ".mmmwwwwwmmm.",
  ".mmmmmmmmmmm.",
  ".mmmmmmmmmmm.",
  "..mmmmmmmmm..",
  ".............",
];
const P_SACO = { k: "#8a6a2c", m: "#c9a877", w: "#f2ead8" };

const CAMION = [  // jefe de Santa Anita: el camión que se para en la bahía y no deja sitio (20 × 16)
  "....................",
  "..cccccccccc........",
  ".cccccccccccc..nnnn.",
  ".cccccccccccc.nnnnnn",
  ".cccccccccccc.nnvvvn",
  ".cwwwwwwwwwwc.nnnnnn",
  ".cccccccccccc.nnnnnn",
  ".cccccccccccc.nnnnnn",
  ".cccccccccccc.nnnnnn",
  "kkkkkkkkkkkkkkkkkkkk",
  "..kk......kk...kk...",
  ".kkkk....kkkk.kkkk..",
  ".kkkk....kkkk.kkkk..",
  "..kk......kk...kk...",
  "....................",
  "....................",
];
const P_CAMION = { c: "#c9a877", w: "#e0562f", n: "#2f6b8f", v: "#bde8ff", k: "#241a2e" };

const EXPEDIENTE = [   // el expediente del MEF: cuadra la caja y se olvida de una hoja (13 × 12)
  ".............",
  ".............",
  "..wwwwwwwww..",
  ".wwwwwwwwwww.",
  "mmmmmmmmmmmmm",
  "mkkkkkkkkkkkm",
  "mmmmmmmmmmmmm",
  "mkkkkkkkkkkkm",
  "mmmmmmmmmmmmm",
  "...rrrrrrr...",
  ".............",
  ".............",
];
const P_EXPEDIENTE = { w: "#f2ead8", m: "#c9a877", k: "#8a7460", r: "#c2264a" };

const BICICLETA = [   // la bici de la ciclovía de San Borja: va y viene y nunca saca el neto (14 × 12)
  "..............",
  "..............",
  ".........rr...",
  "....rrrrrrr...",
  "...r...r...r..",
  "..r....r....r.",
  ".kkk..r...kkk.",
  "kk.kk.r..kk.kk",
  "kk.kk.r..kk.kk",
  ".kkk..r...kkk.",
  "..............",
  "..............",
];
const P_BICICLETA = { k: "#3b3b44", r: "#c2264a" };

const CANDADO = [   // el candado: le quiere poner un nivel fijo a un tipo de cambio que flota (12 × 12)
  "............",
  "....kkkk....",
  "...k....k...",
  "...k....k...",
  "...k....k...",
  ".yyyyyyyyyy.",
  ".yyyyyyyyyy.",
  ".yyyykkyyyy.",
  ".yyyykkyyyy.",
  ".yyyyyyyyyy.",
  ".yyyyyyyyyy.",
  "............",
];
const P_CANDADO = { k: "#5c5c66", y: "#e8b13c" };

const MINISTRO = [  // jefe de San Borja: el ministro que firma la medida y te la deja de tarea (20 × 16)
  "......gggggg........",
  ".....gggggggg.......",
  "....gggggggggg......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cccccc........",
  ".....wwwwwwww.......",
  "....nnnwrwnnn.......",
  "...nnnnwrwnnnn......",
  "...nnnnnnnnnnn......",
  "...nnnnnnnnnyyy.....",
  "...nnnnnnnnnyyy.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
];
const P_MINISTRO = { k: "#241a2e", g: "#9aa0a6", c: "#e8b98d", n: "#2b3550", w: "#f2f6ff", r: "#c2264a", y: "#e8b13c" };

const BRUJULA = [   // la brújula del malecón: apunta al revés cuando sube el tipo de cambio (13 × 12)
  ".............",
  "...kkkkkkk...",
  "..kwwwwwwwk..",
  ".kwwwwrwwwwk.",
  ".kwwwwrwwwwk.",
  ".kwwrrrrrwwk.",
  ".kwwwwnwwwwk.",
  ".kwwwwnwwwwk.",
  "..kwwwwwwwk..",
  "...kkkkkkk...",
  ".............",
  ".............",
];
const P_BRUJULA = { k: "#8a7460", w: "#f2ead8", r: "#c2264a", n: "#2b3550" };

const VELA = [   // la vela del velero del Club de Regatas: navega en contra (13 × 12)
  ".............",
  "......k......",
  "......kw.....",
  "......kww....",
  "......kwww...",
  "......kwwww..",
  "......kwwwww.",
  "......k......",
  "..nnnnnnnnn..",
  "...nnnnnnn...",
  ".............",
  ".............",
];
const P_VELA = { k: "#5c4632", w: "#f2f6ff", n: "#2f6b8f" };

const CARACOLA = [   // la caracola de la orilla: solo escucha lo que entra (12 × 12)
  "............",
  "....ccc.....",
  "...cwwcc....",
  "..cwwwwcc...",
  "..cwrrwwcc..",
  ".cwrrrrwwcc.",
  ".cwwrrwwwcc.",
  ".ccwwwwwccc.",
  "..cccccccc..",
  "...cccccc...",
  "............",
  "............",
];
const P_CARACOLA = { c: "#d9a95c", w: "#f2ead8", r: "#c9764a" };

const CAPITAN = [  // jefe de La Punta: el capitán que ve salir barcos y nunca los que entran (20 × 16)
  ".....wwwwwwww.......",
  "....wwwwwwwwww......",
  "....wwnnnnnnww......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....wwwwwwww.......",
  "....nnnwwwwnnn......",
  "...nnnnwwwwnnnn.....",
  "...nnyynnnnyynn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..wwwww..wwwww......",
  "..kkkkk..kkkkk......",
];
const P_CAPITAN = { w: "#f2f6ff", n: "#2b3550", c: "#e8b98d", k: "#241a2e", m: "#5c4632", y: "#e8b13c" };

const PIZARRA = [   // la pizarra de precios del puesto: explica lo de hoy con la regla de mañana (14 × 12)
  "..............",
  ".mmmmmmmmmmmm.",
  ".mkkkkkkkkkkm.",
  ".mkwwwwkwwwkm.",
  ".mkkkkkkkkkkm.",
  ".mkwwkwwwwwkm.",
  ".mkkkkkkkkkkm.",
  ".mkwwwwwkwwkm.",
  ".mkkkkkkkkkkm.",
  ".mmmmmmmmmmmm.",
  "...mm....mm...",
  "...mm....mm...",
];
const P_PIZARRA = { m: "#8a6a48", k: "#2e3238", w: "#f2ead8" };

const CANASTA = [   // la canasta del mercado: mete soles y dolares juntos sin convertir (13 × 12)
  ".............",
  "...vv...rr...",
  "..vvvv.rrrr..",
  "..vvvvrrrrr..",
  ".mmmmmmmmmmm.",
  ".mwmwmwmwmwm.",
  ".mmmmmmmmmmm.",
  ".mwmwmwmwmwm.",
  ".mmmmmmmmmmm.",
  "..mmmmmmmmm..",
  "...mmmmmmm...",
  ".............",
];
const P_CANASTA = { m: "#b5813f", w: "#e0c48a", v: "#3f8f55", r: "#c2264a" };

const PALTA = [   // la palta del puesto: se confunde de lado cuando suben los precios de afuera (12 × 12)
  "............",
  ".....kk.....",
  "....vvvv....",
  "...vvvvvv...",
  "..vvvvvvvv..",
  "..vvvvvvvv..",
  ".vvvvvvvvvv.",
  ".vvvvhhvvvv.",
  ".vvvvhhvvvv.",
  "..vvvvvvvv..",
  "...vvvvvv...",
  "............",
];
const P_PALTA = { v: "#4f7d3a", h: "#8a6a2c", k: "#5c4632" };

const CASERITA = [  // jefe de Surquillo: la casera que sostiene dos precios para lo mismo (20 × 16)
  ".....kkkkkkkk.......",
  "....kkkkkkkkkk......",
  "....kkcccccckk......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cccccc........",
  "....wwwwwwwwww......",
  "...wwrrrrrrrrww.....",
  "...wwrrrrrrrrww.....",
  "...wwwwwwwwwwww.....",
  "...wwyywwwwyyww.....",
  "...wwwwwwwwwwww.....",
  "....wwww..wwww......",
  "....wwww..wwww......",
  "....kkkk..kkkk......",
  "...kkkkk..kkkkk.....",
];
const P_CASERITA = { k: "#2e2418", c: "#e0b48a", w: "#f2ead8", r: "#c2264a", y: "#e8b13c" };

const MALETA = [   // la maleta que se sube al andén equivocado (14 × 12)
  "..............",
  ".....kkkk.....",
  "....k....k....",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  ".mmwwwwwwwwmm.",
  ".mmmmmmmmmmmm.",
  ".mmwwwwwwwwmm.",
  ".mmmmmmmmmmmm.",
  "..mmmmmmmmmm..",
  "...kk....kk...",
  "..............",
];
const P_MALETA = { m: "#8a5c3a", w: "#c9945c", k: "#3b2a1a" };

const LETRERO = [   // el letrero de destino del bus: lee el plazo que no era (14 × 12)
  "..............",
  "..............",
  ".kkkkkkkkkkkk.",
  ".kwwwwwwwwwwk.",
  ".kwyyyywyyywk.",
  ".kwwwwwwwwwwk.",
  ".kwyywyyyywwk.",
  ".kwwwwwwwwwwk.",
  ".kkkkkkkkkkkk.",
  "...kk....kk...",
  "...kk....kk...",
  "..............",
];
const P_LETRERO = { k: "#3b3550", w: "#1c2440", y: "#e8c15a" };

const TIMON = [   // el timón del chofer: gira la curva entera cuando solo cambió la tasa (12 × 12)
  "............",
  "...kkkkkk...",
  "..kkwwwwkk..",
  ".kkw....wkk.",
  ".kw..kk..wk.",
  "kkw.kkkk.wkk",
  "kkw.kkkk.wkk",
  ".kw..kk..wk.",
  ".kkw....wkk.",
  "..kkwwwwkk..",
  "...kkkkkk...",
  "............",
];
const P_TIMON = { k: "#2e2418", w: "#8a6a48" };

const CHOFER = [  // jefe de El Agustino: el chofer que grita crowding out en toda esquina (20 × 16)
  ".....nnnnnnnn.......",
  "....nnnnnnnnnn......",
  "....nnwwwwwwnn......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....wwwwwwww.......",
  "....wwnnnnnnww......",
  "...wwwnnnnnnwww.....",
  "...wwwnnnnnnwww.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_CHOFER = { n: "#2b4a6b", c: "#c9945c", k: "#241a2e", m: "#3b2a1a", w: "#f2f6ff" };

const TANQUE = [   // el tanque de reserva: jura que las RIN no deberían moverse nunca (13 × 12)
  ".............",
  "...wwwwwww...",
  "..wwwwwwwww..",
  ".wwwwwwwwwww.",
  ".wkkkkkkkkkw.",
  ".wwwwwwwwwww.",
  ".wwwwwwwwwww.",
  ".wkkkkkkkkkw.",
  ".wwwwwwwwwww.",
  ".wwwwwwwwwww.",
  ".kkkkkkkkkkk.",
  ".............",
];
const P_TANQUE = { w: "#dce4e8", k: "#8a929c" };

const VALVULA = [   // la válvula de la tubería: solo deja pasar las exportaciones netas (13 × 12)
  ".............",
  ".....rrr.....",
  "....r...r....",
  "...r.....r...",
  "...r..k..r...",
  "....r.k.r....",
  ".....rkr.....",
  "..mmmmkmmmm..",
  ".mmmmmmmmmmm.",
  "..mmmmmmmmm..",
  ".............",
  ".............",
];
const P_VALVULA = { r: "#c2264a", k: "#5c5c66", m: "#8a929c" };

const BARRIL = [   // el barril del corto plazo: capital golondrino que se va cuando quiere (12 × 12)
  "............",
  "..kkkkkkkk..",
  ".kkkkkkkkkk.",
  ".nnnnnnnnnn.",
  ".nyyyyyyyyn.",
  ".nnnnnnnnnn.",
  ".nnnnnnnnnn.",
  ".nyyyyyyyyn.",
  ".nnnnnnnnnn.",
  ".kkkkkkkkkk.",
  "..kkkkkkkk..",
  "............",
];
const P_BARRIL = { k: "#5c5c66", n: "#2f5f7a", y: "#e8c15a" };

const INGENIERO = [  // jefe de Ventanilla: el que confunde el ahorro externo con la cuenta corriente (20 × 16)
  "......yyyyyy........",
  ".....yyyyyyyy.......",
  "....yyyyyyyyyy......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....nnnnnnnn.......",
  "....nnnnnnnnnn.wwww.",
  "...nnnaaaannn..wwww.",
  "...nnnaaaannn..wwww.",
  "...nnnnnnnnnnn......",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_INGENIERO = { y: "#e8c15a", c: "#d9a679", k: "#241a2e", m: "#5c4632", n: "#2f6b8f", a: "#ff8c1a", w: "#f2ead8" };

const CHAKANA = [   // la chakana descuadrada: le sale distinto el PBI según el método que use (15 × 15)
  "...............",
  ".....lllll.....",
  ".....ccccc.....",
  ".....ccccc.....",
  ".lllllccclllll.",
  ".ccccccccccccc.",
  ".ccccc...ccccc.",
  ".cccc.....cccc.",
  ".ccccc...ccccc.",
  ".ccccccccccccc.",
  ".dddddcccddddd.",
  ".....ccccc.....",
  ".....ccccc.....",
  ".....ddddd.....",
  "...............",
];
const P_CHAKANA = { c: "#9a8f7e", l: "#c2b8a4", d: "#6e6558" };

const PIEDRA = [   // la piedra de los doce ángulos: si una cara no encaja, la identidad no cierra (15 × 12)
  "...............",
  "..kkkkkkkkkkk..",
  ".kgggggggggggk.",
  "kgggggggggggggk",
  "kgggggggggggggk",
  "kggggggggggggg.",
  ".ggggggggggggg.",
  ".kggggggggggggk",
  "kgggggggggggggk",
  ".kgggggggggggk.",
  "..kkkkkkkkkkk..",
  "...............",
];
const P_PIEDRA = { g: "#5a6270", k: "#2f3540" };

const QERO = [   // el qero que se llena dos veces: el doble conteo de toda la vida (12 × 13)
  "............",
  ".mmmmmmmmmm.",
  ".mrrrrrrrrm.",
  ".mmmmmmmmmm.",
  ".mggggggggm.",
  ".mmmmmmmmmm.",
  "..mmmmmmmm..",
  "..mmmmmmmm..",
  "...mmmmmm...",
  "...mmmmmm...",
  "..mmmmmmmm..",
  ".mmmmmmmmmm.",
  "............",
];
const P_QERO = { m: "#8a5a2e", r: "#c2264a", g: "#e8c15a" };

const GUIA = [  // jefe del Cusco: te resume los dos exámenes en diez minutos y mezcla todo (20 × 16)
  ".....kkkkkkk........",
  "....kkkkkkkkk.......",
  "....ccccccccc.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....ccrrcc.........",
  "....vvvvvvvv...m....",
  "..ccvvvvvvvvcc.mfff.",
  "..ccvvvvvvvvcc.mff..",
  "..ccvvvvvvvvcc.m....",
  "...vvvvvvvvvv..m....",
  "....vvvvvvvv...m....",
  "....nnnn.nnnn.......",
  "....nnnn.nnnn.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_GUIA = { k: "#241a2e", c: "#c9945c", v: "#1f7a5a", r: "#c2264a", n: "#3b3630", m: "#8a8478", f: "#e8c15a" };

const LINGOTE = [   // el lingote del rescate: cree que el dinero es solo lo que el BCR imprime (16 × 11)
  "................",
  "................",
  "....oooooooo....",
  "...oooooooooo...",
  "..oooooooooooo..",
  ".oooooooooooooo.",
  ".ooaaooaaooaaoo.",
  ".oooooooooooooo.",
  ".oooooooooooooo.",
  "..kkkkkkkkkkkk..",
  "................",
];
const P_LINGOTE = { o: "#e8c15a", a: "#f4dc94", k: "#a88a34" };

const VENTANILLA = [   // la ventanilla del banco: presta todo y se olvida de apartar el encaje (14 × 13)
  "..............",
  ".pppppppppppp.",
  ".pkkkkkkkkkkp.",
  ".pkwwwwwwwwkp.",
  ".pkwwwwwwwwkp.",
  ".pkwwwwwwwwkp.",
  ".pkkkkkkkkkkp.",
  ".pppppppppppp.",
  ".pmmmmmmmmmmp.",
  ".pppppppppppp.",
  "..p........p..",
  "..p........p..",
  "..............",
];
const P_VENTANILLA = { p: "#9a7a4a", k: "#3b3025", w: "#a8c4d4", m: "#cfc4a8" };

const SOMBRERO = [   // el sombrero cajamarquino al revés: cree que más encaje da más dinero (16 × 11)
  "................",
  ".....pppppp.....",
  "....pppppppp....",
  "....pppppppp....",
  "....pnnnnnnp....",
  "...pppppppppp...",
  "..pppppppppppp..",
  ".pppppppppppppp.",
  "pppppppppppppppp",
  ".kkkkkkkkkkkkkk.",
  "................",
];
const P_SOMBRERO = { p: "#e8d8a8", n: "#8a5a2e", k: "#c2b088" };

const TESORERO = [  // jefe de Cajamarca: llena el cuarto una vez y no entiende cómo hay más dinero (20 × 16)
  ".....kkkkkkk........",
  "....kkkkkkkkk.......",
  "....ckkkkkkkc.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....ccrrcc.........",
  "....nnnnnnnn........",
  "..ccnnnnnnnncc......",
  "..ccnnnnnnnncc.oo...",
  "..ccnnnnnnnncc.oo...",
  "...nnnnnnnnnn.......",
  "....nnnnnnnn........",
  "....mmmm.mmmm.......",
  "....mmmm.mmmm.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_TESORERO = { k: "#241a2e", c: "#c9945c", r: "#c2264a", n: "#5c3d6b", m: "#3b3630", o: "#e8c15a" };


const RESORTE = [  // trampolín: se pisa y sale disparado mucho más alto (14 × 9)
  "..............",
  "..pppppppppp..",
  "..pppppppppp..",
  "..kkkkkkkkkk..",
  "...mmmmmmmm...",
  "....mmmmmm....",
  "...mmmmmmmm...",
  ".kkkkkkkkkkkk.",
  "..............",
];
const P_RESORTE = { p: "#e8504f", k: "#2a2438", m: "#cdd3da" };

/* =========================================================
   HUARAZ — la laguna turquesa, la Cordillera Blanca y la
   compuerta que regula el caudal del valle. El fondo es
   turquesa, roca y verde, así que acá todo va oscuro, blanco
   o muy saturado.
   ========================================================= */
const GLACIAR = [  // el bloque de hielo desprendido: cree que la chamba del BCR es el tipo de cambio (16 × 13)
  "................",
  "......wwwww.....",
  "....wwwwwwwww...",
  "...wwwwwwwwwww..",
  "..wwwwhhwwwwwww.",
  "..wwwwhhwwwwwww.",
  ".wwwwwhhwwwwwwww",
  ".wwwwwhhwwwhhwww",
  ".wwwwwwwwwwhhwww",
  "..wwwwwwwwwhhww.",
  "..wwwwwwwwwwww..",
  "...wwwwwwwwww...",
  "................",
];
const P_GLACIAR = { w: "#e8f4fb", h: "#1f4a8a" };

const COMPUERTA = [ // la compuerta al revés: para expandir la oferta anuncia que SUBIRÁ la tasa de referencia (16 × 15)
  "................",
  "......rrrr......",
  ".....r.rr.r.....",
  ".....rrrrrr.....",
  ".....r.rr.r.....",
  "......rrrr......",
  ".......mm.......",
  "..mmmmmmmmmmmm..",
  "..mkkkkkkkkkkm..",
  "..mkmmmmmmmmkm..",
  "..mkmkkkkkkmkm..",
  "..mkmkkkkkkmkm..",
  "..mkmmmmmmmmkm..",
  "..mmmmmmmmmmmm..",
  "................",
];
const P_COMPUERTA = { m: "#4a5560", k: "#232c34", r: "#c2264a" };

const CANAL = [    // el canal de doble sentido: confunde qué operación inyecta y cuál esteriliza (18 × 12)
  "..................",
  "..cccccccccccccc..",
  "..caaaaaaaaaaaac..",
  "..caaaaaaaaaaaac..",
  "..cwwwwwwwwwwwwc..",
  ".fcwfffwwwfffwcf..",
  ".ffcwwwwwwwwwcff..",
  "..cwwwwwwwwwwwwc..",
  "..caaaaaaaaaaaac..",
  "..caaaaaaaaaaaac..",
  "..cccccccccccccc..",
  "..................",
];
const P_CANAL = { c: "#4f524c", a: "#2aa89a", w: "#bff0e6", f: "#f2ead8" };

const PUYA = [     // la Puya de Raimondi: cree que el encaje mueve la base monetaria y no el multiplicador (14 × 17)
  "..............",
  "......ff......",
  ".....ffff.....",
  "......ff......",
  ".....ffff.....",
  "......ff......",
  ".....ffff.....",
  "......ff......",
  "......ff......",
  "...v..ff..v...",
  "..vv..ff..vv..",
  ".vvvv.ff.vvvv.",
  "vvvvvvvvvvvvvv",
  ".vvvvvvvvvvvv.",
  "..vvvvvvvvvv..",
  "...vvvvvvvv...",
  "..............",
];
const P_PUYA = { v: "#9ab0a4", f: "#f4eed6" };

const CONDOR = [   // el cóndor que sobrevuela todo: cree que el BCR también controla lo que deciden familias y bancos (22 × 12)
  "......................",
  "...kk..........kk.....",
  "..kkkk........kkkk....",
  ".kkkkkk......kkkkkk...",
  "kkkkkkkkk..kkkkkkkkk..",
  "kkkkkkkkkwwkkkkkkkkk..",
  ".kkkkkkkwwwwkkkkkkk...",
  "..kkkkk.wkkw.kkkkk....",
  "........wkkw..........",
  ".........kk...........",
  ".........yy...........",
  "......................",
];
const P_CONDOR = { k: "#241a2e", w: "#f7efe0", y: "#e8a53c" };

const GUARDIAN = [ // jefe de Huaraz: abre y cierra la compuerta a destiempo, y el valle o se inunda o se seca (18 × 17)
  ".....yyyyyyyy.....",
  "....yyyyyyyyyy....",
  ".....ssssssss.....",
  ".....skssskss.....",
  ".....ssmmmmss.....",
  "......ssssss......",
  "....nnnnnnnnnn....",
  "...nnooooooonn....",
  "..snnooooooonns...",
  "..snnooooooonns...",
  "...nnooooooonn....",
  "....nnnnnnnnnn....",
  "....gggg..gggg....",
  "....gggg..gggg....",
  "....gggg..gggg....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_GUARDIAN = { y: "#f0c341", s: "#c9945c", k: "#241a2e", m: "#8a3a2e", n: "#2f5a3a", o: "#e8742c", g: "#3b4250" };

/* =========================================================
   CHICLAYO — el Mercado Modelo y la Calle Balta. El fondo es
   toldo apagado, ladrillo y algarrobo, así que acá todo va
   oscuro o muy saturado.
   ========================================================= */
const CAMBISTA = [ // el cambista de la esquina: confunde la tasa nominal con la real y nunca usa Fisher (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  ".....ssssssss.....",
  ".....sksssksss....",
  ".....ssmmmmss.....",
  "......ssssss......",
  "...vvvvvvvvvvv....",
  "..vvvwwwwwwvvvv...",
  "..vvwwwwwwwwvvv...",
  "..vvwwwwwwwwvvv...",
  "..vvvwwwwwwvvvv.ww",
  "...vvvvvvvvvvv..ww",
  "....jjjj..jjjj....",
  "....jjjj..jjjj....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_CAMBISTA = { k: "#241a2e", s: "#c9945c", m: "#8a3a2e", v: "#2f9a52", w: "#f2f7ea", j: "#2f3a5e" };

const BILLETE = [  // el billete guardado bajo el colchón: jura que la velocidad no tiene nada que ver con la tasa (20 × 12)
  "....................",
  ".gggggggggggggggggg.",
  ".gwwwwwwwwwwwwwwwwg.",
  ".gwggggggggggggggwg.",
  ".gwgg.gghhgg.gggg.g.",
  ".gwg.gghhhhgg.ggg.g.",
  ".gwg.gghhhhgg.ggg.g.",
  ".gwgg.gghhgg.gggg.g.",
  ".gwggggggggggggggwg.",
  ".gwwwwwwwwwwwwwwwwg.",
  ".gggggggggggggggggg.",
  "....................",
];
const P_BILLETE = { g: "#1f6b4a", w: "#cfe8d6", h: "#e8c15a" };

const KINGKONG = [ // el King Kong de precio doble: le suben el precio y jura que cambió la demanda REAL (16 × 12)
  "................",
  "..gggggggggggg..",
  "..gwwwwwwwwwwg..",
  "..gggggggggggg..",
  "..mmmmmmmmmmmm..",
  "..gggggggggggg..",
  "..gwwwwwwwwwwg..",
  "..gggggggggggg..",
  "..mmmmmmmmmmmm..",
  "..gggggggggggg..",
  "..cccccccccccc..",
  "................",
];
const P_KINGKONG = { g: "#f0ddb0", w: "#fff6e2", m: "#c2503c", c: "#d9b877" };

const TUMI = [     // el tumi de Íllimo: pasa la ecuación cuantitativa a variaciones con los signos cambiados (14 × 17)
  "......yy......",
  ".....yyyy.....",
  "....yykkyy....",
  "....yykkyy....",
  "...yyyyyyyy...",
  "..yyyyyyyyyy..",
  "..yykkyykkyy..",
  "..yyyyyyyyyy..",
  "...yyyyyyyy...",
  "....yyyyyy....",
  ".....yyyy.....",
  "......yy......",
  "......yy......",
  ".yyyyyyyyyyyy.",
  "yyyyyyyyyyyyyy",
  ".yyyyyyyyyyyy.",
  "...yyyyyyyy...",
];
const P_TUMI = { y: "#e8b93c", k: "#3a2a14" };

const GALLINAZO = [ // el gallinazo del mercado: confunde moverse a lo largo de la curva con desplazarla (20 × 12)
  "....................",
  "..kk............kk..",
  ".kkkk..........kkkk.",
  "kkkkkk........kkkkkk",
  "kkkkkkkk....kkkkkkkk",
  ".kkkkkkkkppkkkkkkkk.",
  "..kkkkkkppppkkkkkk..",
  "....kkkkpkkppkkkk...",
  "........pkkp........",
  ".........yy.........",
  ".........kk.........",
  "....................",
];
const P_GALLINAZO = { k: "#221c24", p: "#8a6a5c", y: "#d8a03c" };

const CURANDERO = [ // jefe de Chiclayo: te adivina la tasa a punta de hierbas en vez de igualar oferta con demanda (20 × 17)
  ".....rrrrrrrrrr.....",
  "....rrrrrrrrrrrr....",
  "......ssssssss......",
  "......sksssksss.....",
  "......ssmmmmss......",
  ".......ssssss.......",
  "....pppppppppppp....",
  "...ppphhhhhhhppp....",
  "..sppphhhhhhhppps...",
  "..sppphhhhhhhppps...",
  "...ppphhhhhhhppp....",
  "....pppppppppppp....",
  "....yyyyyyyyyyyy....",
  "....pppp....pppp....",
  "....pppp....pppp....",
  "...kkkkk....kkkkk...",
  "....................",
];
const P_CURANDERO = { r: "#b0202c", s: "#c9945c", k: "#241a2e", m: "#8a3a2e", p: "#5a3f6b", h: "#4f8f3a", y: "#e8b93c" };

/* =========================================================
   HUANCAVELICA — la mina de Santa Bárbara y la Villa Rica de
   Oropesa. El fondo es roca gris, adobe y socavón, así que acá
   todo va muy saturado o muy claro.
   ========================================================= */
const VALE = [     // el vale de la mina: cree que el billete de hoy vale por el metal que lo respalda (18 × 11)
  "..................",
  ".pppppppppppppppp.",
  ".pwwwwwwwwwwwwwwp.",
  ".pwppppppppppppwp.",
  ".pwp.yyy..yyy.pwp.",
  ".pwp.y.y..y.y.pwp.",
  ".pwp.yyy..yyy.pwp.",
  ".pwppppppppppppwp.",
  ".pwwwwwwwwwwwwwwp.",
  ".pppppppppppppppp.",
  "..................",
];
const P_VALE = { p: "#8a5a2e", w: "#f4e8cc", y: "#c2264a" };

const AZOGUE = [   // el azogue, el metal más líquido de todos: ordena mal la escala de liquidez (16 × 12)
  "................",
  "....pppppppp....",
  "...pmmmmmmmmp...",
  "..pmmmmmmmmmmp..",
  "..pmmwwmmwwmmp..",
  "..pmmmmmmmmmmp..",
  "..pmmmmmmmmmmp..",
  "...pmmmmmmmmp...",
  "....pppppppp....",
  ".....mmmmmm.....",
  "......mmmm......",
  "................",
];
const P_AZOGUE = { p: "#4f5560", m: "#c8d4dc", w: "#f6fbff" };

const SOCAVON = [  // la boca del socavón: cree que las funciones se pierden de la primera a la última (16 × 14)
  "................",
  "..rrrrrrrrrrrr..",
  ".rrrrrrrrrrrrrr.",
  ".rrrkkkkkkkkrrr.",
  ".rrkkkkkkkkkkrr.",
  ".rkkkkkkkkkkkkr.",
  ".rkkkyykkyykkkr.",
  ".rkkkkkkkkkkkkr.",
  ".rkkkkkkkkkkkkr.",
  ".rkkkkkkkkkkkkr.",
  ".rkkkkkkkkkkkkr.",
  ".rkkkkkkkkkkkkr.",
  ".rrrrrrrrrrrrrr.",
  "................",
];
const P_SOCAVON = { r: "#7a6a58", k: "#241e28", y: "#e8b93c" };

const SUELA = [    // la suela gastada: confunde el costo de suela de zapato con el costo de menú (18 × 12)
  "..................",
  ".....cccccccc.....",
  "....cccccccccc....",
  "...ccccccccccccc..",
  "..ccccccccccccccc.",
  "..ccccccccccccccc.",
  ".sssssssssssssssss",
  ".sswwsswwsswwsswws",
  ".sssssssssssssssss",
  "..ssssssssssssss..",
  "..................",
  "..................",
];
const P_SUELA = { c: "#5a3f2e", s: "#d9a03c", w: "#3b2a1a" };

const MURCIELAGO = [ // el murciélago del socavón: jura que el dinero guarda su valor igual con inflación (22 × 11)
  "......................",
  "..kk..............kk..",
  ".kkkk............kkkk.",
  "kkkkkkk........kkkkkkk",
  "kkkkkkkkk....kkkkkkkkk",
  ".kkkkkkkkkkkkkkkkkkkk.",
  "..kkkkkkkkrrkkkkkkkkk.",
  "....kkkkkkrrkkkkkkk...",
  ".......kkkwwkkkk......",
  "..........kk..........",
  "......................",
];
const P_MURCIELAGO = { k: "#2e2438", r: "#c2264a", w: "#f4e8cc" };

const AZOGUERO = [ // jefe de Huancavelica: sigue creyendo que el billete vale por el metal del cerro (20 × 17)
  "......nnnnnnnn......",
  ".....nnnnnnnnnn.....",
  "......ssssssss......",
  "......skssskss......",
  "......ssmmmmss......",
  ".......ssssss.......",
  "....ppppppppppp.....",
  "...pppwwwwwwppp.....",
  "..sppwwwwwwwwpps..yy",
  "..sppwwwwwwwwpps..yy",
  "...pppwwwwwwppp..yy.",
  "....ppppppppppp.yy..",
  "....yyyyyyyyyyy.....",
  "....pppp...pppp.....",
  "....pppp...pppp.....",
  "...kkkkk...kkkkk....",
  "....................",
];
const P_AZOGUERO = { n: "#3b2a1a", s: "#c9945c", k: "#241a2e", m: "#8a3a2e", p: "#5a4a7a", w: "#e8e2d0", y: "#e8b93c" };

/* =========================================================
   LA OROYA — el nudo de caminos y el ferrocarril más alto del
   mundo. El fondo es roca gris, riel y ladera pelada, así que
   acá todo va muy saturado o muy claro.
   ========================================================= */
const RIEL = [     // el riel suelto: usa la demanda sin haber hallado antes el producto (20 × 10)
  "....................",
  "..mmmmmmmmmmmmmmmm..",
  "..mmmmmmmmmmmmmmmm..",
  "...dddddddddddddd...",
  "..mmmmmmmmmmmmmmmm..",
  "..mmmmmmmmmmmmmmmm..",
  ".cc..cc..cc..cc..cc.",
  ".cc..cc..cc..cc..cc.",
  "....................",
  "....................",
];
const P_RIEL = { m: "#9aa4ae", d: "#4a5058", c: "#6b4a2e" };

const CHIMENEA = [ // la chimenea de la fundición: iguala la oferta NOMINAL con la demanda REAL (14 × 17)
  "..............",
  "....hhhhhh....",
  "...hhhhhhhh...",
  "....hhhhhh....",
  ".....ffff.....",
  ".....ffff.....",
  "....ffffff....",
  "....frrrrf....",
  "....ffffff....",
  "....ffffff....",
  "....frrrrf....",
  "....ffffff....",
  "...ffffffff...",
  "...ffffffff...",
  "..ffffffffff..",
  "..ffffffffff..",
  "..............",
];
const P_CHIMENEA = { f: "#b5563a", r: "#f2e2c4", h: "#8a9098" };

const AGUJA = [    // la aguja del cambio de vía: deja la tasa REAL donde iba la nominal (18 × 12)
  "..................",
  "...........mmmmmm.",
  "........mmmm......",
  ".....mmmm.........",
  "..mmmm............",
  "..mmmmmmmmmmmmmmm.",
  "..mmmmmmmmmmmmmmm.",
  "..dd..............",
  "..dd..............",
  "..dd..............",
  ".ddddd............",
  "..................",
];
const P_AGUJA = { m: "#9aa4ae", d: "#c2264a" };

const VAGON = [    // el vagón de mineral: confunde el multiplicador de M1 con el de M2 (20 × 13)
  "....................",
  "..gggggggggggggggg..",
  "..gwwgwwgwwgwwgwwg..",
  "..gggggggggggggggg..",
  "..gggggggggggggggg..",
  "..gggggggggggggggg..",
  "..gggggggggggggggg..",
  "..gggggggggggggggg..",
  "...gggggggggggggg...",
  "..kkkk......kkkk....",
  "..kkkk......kkkk....",
  "...kk........kk.....",
  "....................",
];
const P_VAGON = { g: "#3f6b8a", w: "#e8c15a", k: "#241a2e" };

const HUMO = [     // la bocanada de humo: confunde la elasticidad con la pendiente (18 × 12)
  "..................",
  ".....nnnnnn.......",
  "...nnnnnnnnnn.....",
  "..nnnnnnnnnnnnn...",
  ".nnnnnwwnnnnnnnn..",
  ".nnnnwwwwnnnnnnn..",
  "nnnnnnwwnnnnnnnnn.",
  ".nnnnnnnnnnnnnnn..",
  "..nnnnnnnnnnnnn...",
  "...nnnnnnnnnn.....",
  ".....nnnnnn.......",
  "..................",
];
const P_HUMO = { n: "#b9c46a", w: "#f6faE0" };

const MAQUINISTA = [ // jefe de La Oroya: arranca en el cruce sin fijarse si las dos vías se juntan ahí (20 × 17)
  "......bbbbbbbb......",
  ".....bbbbbbbbbb.....",
  ".....bwwwwwwwwb.....",
  "......ssssssss......",
  "......skssskss......",
  "......ssmmmmss......",
  ".......ssssss.......",
  "....vvvvvvvvvvv.....",
  "...vvvwwwwwwvvv.....",
  "..svvvwwwwwwvvvs..dd",
  "..svvvwwwwwwvvvs..dd",
  "...vvvwwwwwwvvv..dd.",
  "....vvvvvvvvvvv.dd..",
  "....vvvv...vvvv.....",
  "....vvvv...vvvv.....",
  "...kkkkk...kkkkk....",
  "....................",
];
const P_MAQUINISTA = { b: "#2f4a7a", w: "#f2ead8", s: "#c9945c", k: "#241a2e", m: "#8a3a2e", v: "#3a4450", d: "#c2264a" };

/* =========================================================
   LYON — la Croix-Rousse de los canuts. El fondo son fachadas OCRE y
   tejas de terracota, así que acá los bichos van oscuros o fríos:
   madera quemada, azul pizarra, verde botella y plata. Nada ocre.
   ========================================================= */
const TELAR = [        // el telar Jacquard: el capital fijo del taller, y el bicho que no multiplica por el precio (18 x 14)
  "..................",
  ".kk............kk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kkcccccccccccckk.",
  ".kkcccccccccccckk.",
  ".kk............kk.",
  ".kk.w.w.w.w.w..kk.",
  ".kk.w.w.w.w.w..kk.",
  ".kkwwwwwwwwwwwwkk.",
  ".kkwwwwwwwwwwwwkk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kk............kk.",
  ".kk............kk.",
  "..................",
];
const P_TELAR = { k: "#3a2a1c", c: "#e8dcc0", w: "#a8324a" };

const LANZADERA = [    // la lanzadera del canut: cree que los primeros obreros son los mas capacitados (18 x 10)
  "..................",
  "......kkkkkk......",
  "....kkkkkkkkkk....",
  "..kkkkkkkkkkkkkk..",
  "kkkkkwwrrrrwwkkkkk",
  "kkkkkwwrrrrwwkkkkk",
  "..kkkkkkkkkkkkkk..",
  "....kkkkkkkkkk....",
  "......kkkkkk......",
  "..................",
];
const P_LANZADERA = { k: "#4a3524", w: "#e8e4d8", r: "#a8324a" };

const CAPATAZ = [      // el capataz del taller: sigue contratando aunque el aporte ya no pague el salario (16 × 17)
  ".....kkkkkk.....",
  ".....kkkkkk.....",
  ".....kkkkkk.....",
  "....kkkkkkkk....",
  "......ssss......",
  ".....sksskss....",
  ".....ssmmss.....",
  "......ssss......",
  "....cccccccc....",
  "...cccccccccc...",
  "..sccccccccccs..",
  "..sccwwwwccccs..",
  "...cccccccccc...",
  "....cccccccc....",
  "....jjj..jjj....",
  "...kkkk..kkkk...",
  "................",
];
const P_CAPATAZ = { k: "#1e1a16", s: "#d9a273", c: "#2f4a5c", w: "#e8e4d8", m: "#8a3a2e", j: "#3b3630" };

const FRANCO = [       // la moneda: confunde el salario nominal con el salario real (14 × 14)
  "..............",
  "....gggggg....",
  "..gggggggggg..",
  ".gggyyyyyyggg.",
  ".ggyyyyyyyygg.",
  "gggyyyykyyyggg",
  "gggyyykkkyyggg",
  "gggyyyykyyyggg",
  ".ggyyyyyyyygg.",
  ".gggyyyyyyggg.",
  "..gggggggggg..",
  "....gggggg....",
  "..............",
  "..............",
];
const P_FRANCO = { g: "#5e636e", y: "#c0c4cc", k: "#2e3138" };

const PANCARTA = [     // la pancarta del tarif de 1831: jura que subir el mínimo crea más empleo (16 × 16)
  "................",
  "...kkkkkkkkkk...",
  "...kwwwwwwwwk...",
  "...kwkkkkkkwk...",
  "...kwkwwwwkwk...",
  "...kwkwrrwkwk...",
  "...kwkwrrwkwk...",
  "...kwkwwwwkwk...",
  "...kwkkkkkkwk...",
  "...kwwwwwwwwk...",
  "...kkkkkkkkkk...",
  "......kk........",
  "......kk........",
  "......kk........",
  "......kk........",
  "................",
];
const P_PANCARTA = { k: "#1f2228", w: "#e4dfd2", r: "#a8324a" };

const SEDERO = [       // jefe: el sedero de la Croix-Rousse, que no sabe hasta dónde contratar (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "....kkkkkkkkkk....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....oooooooooo....",
  "...oocccccccoo....",
  "..ooccrrrrccoo....",
  "..ooccrwwrccoo....",
  "...occcccccco.....",
  "....oooooooooo....",
  "....oooo..oooo....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_SEDERO = { k: "#1a1f2e", s: "#d9a273", o: "#1f2e26", c: "#44654f", r: "#a8324a", w: "#e8e4d8", m: "#8a3a2e", j: "#30322c" };

const FUNICULAR = [    // «la ficelle», el funicular de Lyon, que es la salida del distrito (32 × 14)
  "...rrrrrrrrrrrrrrrrrrrrrrrrrr...",
  "..rrrrrrrrrrrrrrrrrrrrrrrrrrrr..",
  ".rrrwwwwwwwwwwwwwwwwwwwwwwwwrrr.",
  ".rrwbbbbwwwbbbbwwwbbbbwwwbbbbrr.",
  ".rrwbbbbwwwbbbbwwwbbbbwwwbbbbrr.",
  ".rrwbbbbwwwbbbbwwwbbbbwwwbbbbrr.",
  ".rrwwwwwwwwwwwwwwwwwwwwwwwwwwrr.",
  ".rrrrrrrrrrrrrrrrrrrrrrrrrrrrrr.",
  ".rrrryyyyyrrrrrrrrrryyyyyrrrrrr.",
  ".rrrrrrrrrrrrrrrrrrrrrrrrrrrrrr.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kk..kk............kk..kk....",
  "................................",
];
const P_FUNICULAR = { r: "#8e2f2f", w: "#f2efe4", b: "#44586a", y: "#e0b24a", k: "#2a2620" };

/* =========================================================
   NUEVA ZELANDA — el fiordo de Milford: paredes negras, agua oscura,
   pasto verde y cielo lechoso. Como el fondo es OSCURO en la mitad de
   arriba y VERDE en la de abajo, acá los bichos van en crema, lana
   blanca y rojo pohutukawa, con contorno negro. Nada verde pasto.
   ========================================================= */
const MOCHILA = [      // la mochila del que va a trabajar: confunde el salario de reserva con el mínimo (14 × 15)
  "..............",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  ".kkrrrrrrrrkk.",
  ".krrrrrrrrrrk.",
  ".krrkkkkkkrrk.",
  ".krrkccccrrrk.",
  ".krrkccccrrrk.",
  ".krrkkkkkkrrk.",
  ".krrrrrrrrrrk.",
  ".krrrrrrrrrrk.",
  ".kkrrrrrrrrkk.",
  "..kkkkkkkkkk..",
  "..............",
];
const P_MOCHILA = { k: "#1c1a18", r: "#c2423a", c: "#e8e2d2" };

const ESQUILADORA = [  // la tijera de esquilar: no sabe sacar la pendiente de la oferta (18 x 12)
  "..................",
  ".rr............rr.",
  ".rww..........wwr.",
  "..kww........wwk..",
  "...kwww....wwwk...",
  "....kwwwwwwwwk....",
  "....kwwwwwwwwk....",
  "...kwww....wwwk...",
  "..kww........wwk..",
  ".rww..........wwr.",
  ".rr............rr.",
  "..................",
];
const P_ESQUILADORA = { r: "#c2423a", w: "#dfe4e8", k: "#1c1a18" };

const OVEJA = [        // la oveja: no mira dónde está el equilibrio antes de opinar del mínimo (18 × 13)
  "..................",
  "....wwwwwwwww.....",
  "..wwwwwwwwwwwww...",
  ".wwwwwwwwwwwwwwkk.",
  "wwwwwwwwwwwwwwkkkk",
  "wwwwwwwwwwwwwkkykk",
  "wwwwwwwwwwwwwkkkkk",
  "wwwwwwwwwwwwwwkkk.",
  ".wwwwwwwwwwwwwww..",
  "..wwwwwwwwwwwww...",
  "...kk..kk..kk.kk..",
  "...kk..kk..kk.kk..",
  "..................",
];
const P_OVEJA = { w: "#eceade", k: "#2a2824", y: "#c9a23c" };

const TOPE = [         // el tope de arriba: cree que un salario máximo funciona igual que un mínimo (18 × 12)
  "..................",
  "kkkkkkkkkkkkkkkkkk",
  "kkkkkkkkkkkkkkkkkk",
  "..k............k..",
  "..k............k..",
  "....kk....kk......",
  ".....kk..kk.......",
  "......kkkk........",
  ".......kk.........",
  "......kkkk........",
  "....kk....kk......",
  "..................",
];
const P_TOPE = { k: "#c2423a" };

const KIWI = [         // el kiwi que cuenta mal: resta al reves los ofertantes y los demandantes (18 x 14)
  "..................",
  "..............cccc",
  "............cccc..",
  "..........cccc....",
  ".......kkkkkk.....",
  "....kkkbbbbbbk....",
  "..kkbbbbbbbbbk....",
  ".kkbbbkbbbbbbk....",
  ".kbbbbbbbbbbbk....",
  ".kbbbbbbbbbbk.....",
  "..kbbbbbbbbk......",
  "...kbbbbbbk.......",
  "....kk..kk........",
  "..................",
];
const P_KIWI = { c: "#e8e2d2", k: "#2a2420", b: "#c9a06a" };

const ARBITRO = [      // jefe: el árbitro de 1894, que no sabe cuándo su laudo cambia algo (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....nnnnnnnnnn....",
  "...nnnnnnnnnnnn...",
  "..snncccccccnns...",
  "..snncccccccnns...",
  "...nncccccccnn....",
  "....nnnnnnnnnn....",
  "....nnnnnnnnnn....",
  "....nnnn..nnnn....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_ARBITRO = { k: "#17161c", s: "#d9a273", n: "#23262e", c: "#e8e2d2", m: "#7a3326", j: "#2a2620" };

const CATAMARAN = [    // el catamarán del fiordo, que es la salida del distrito (32 × 14)
  "................................",
  "..............kk................",
  "..............kk................",
  "........wwwwwwwwwwwwww..........",
  "......wwwwwwwwwwwwwwwwww........",
  "......wbbbwwwbbbwwwbbbww........",
  "......wbbbwwwbbbwwwbbbww........",
  "......wwwwwwwwwwwwwwwwww........",
  "...wwwwwwwwwwwwwwwwwwwwwwww.....",
  "..wwwwwwwwwwwwwwwwwwwwwwwwww....",
  "..nnnnnnnnnnnnnnnnnnnnnnnnnn....",
  "...nnnnnnnnnnnnnnnnnnnnnnnn.....",
  "....tttttttttttttttttttttt......",
  "................................",
];
const P_CATAMARAN = { k: "#2a2824", w: "#eceade", b: "#3f6f84", n: "#23262e", t: "#2f5a62" };

const VALIJA = [     // la valija que no sabe si se movió: confunde el movimiento a lo largo de la curva con el desplazamiento (18 × 14)
  "..................",
  ".......kkkk.......",
  ".......k..k.......",
  "..kkkkkkkkkkkkkk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkppppkkuuk..",
  "..kuubkppppkbuuk..",
  "..kuukkppppkkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_VALIJA = { k: "#231b14", u: "#8a5a34", p: "#e8e0c8", b: "#c9a24a" };

const RECIBO = [     // el recibo al revés: cree que un impuesto al trabajador contrae la oferta, cuando la expande (18 × 14)
  "..................",
  "..kkkkkkkkkkkkkk..",
  "..kppppppppppppk..",
  "..kpkkkkkkkkkkpk..",
  "..kppppppppppppk..",
  "..kpggggggggpppk..",
  "..kppppppppppppk..",
  "..kpggggggggpppk..",
  "..kpppppppkkkkkk..",
  "..kpggggggkrprkk..",
  "..kpppppppkrprkk..",
  "..kpppppppkkkkkk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_RECIBO = { k: "#231b14", p: "#e8e4d4", g: "#9a9484", r: "#a8324a" };

const MOLINETE = [   // el molinete del subte: no ve que si baja el pasaje baja el salario de reserva (18 × 14)
  "..................",
  "..................",
  ".......kkkk.......",
  ".......kvvk.......",
  ".......kkkk.......",
  ".......kssk.......",
  ".sskkkkksskkkkkss.",
  ".kkkkkkksskkkkkkk.",
  ".......kssk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
];
const P_MOLINETE = { k: "#231b14", s: "#8e9aa0", v: "#5ac46e" };

const CHANGUITO = [  // el changuito que llega tarde: no sabe que la demanda laboral es DERIVADA de la demanda de bienes (18 × 14)
  "..................",
  "............kkkkk.",
  "..............kk..",
  "..............kk..",
  "..............kk..",
  "..kkkkkkkkkkkkkk..",
  "..kmmmkmmkmmkmmk..",
  "...kmmkmmkmmkmk...",
  "....kmkmmkmmkk....",
  "....kkkkkkkkkk....",
  "......k....k......",
  ".....kk...kk......",
  ".....kk...kk......",
  "..................",
];
const P_CHANGUITO = { k: "#231b14", m: "#9aa2a8" };

const BANDONEON = [  // el bandoneón desafinado: confunde el PRECIO del bien con el SALARIO del mercado laboral (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkk.k.k.k.kkkkk.",
  ".knnkkfkfkfkfknnk.",
  ".kbnkffffffffkbnk.",
  ".knnkffffffffknnk.",
  ".knbkffffffffknbk.",
  ".knnkffffffffknnk.",
  ".kbnkffffffffkbnk.",
  ".knnkkfkfkfkfknnk.",
  ".kkkk.k.k.k.kkkkk.",
  "..................",
  "..................",
];
const P_BANDONEON = { k: "#231b14", n: "#2f2a3a", f: "#7a4436", b: "#d8cfae" };

const GANCHO = [     // el gancho del frigorífico: no distingue si la máquina COMPLEMENTA o SUSTITUYE al trabajador (18 × 14)
  "..................",
  "ssssssssssssssssss",
  "kkkkkkkkkkkkkkkkkk",
  "........kkkk......",
  "........kssk......",
  "........kkkk......",
  ".........sk.......",
  ".........sk.......",
  ".........sk.......",
  ".........kk.......",
  ".......kkkk.......",
  "......kkkk........",
  "......kk..........",
  ".......kkk........",
];
const P_GANCHO = { k: "#231b14", s: "#aab2b6" };

const OFICIAL = [    // jefe: el oficial del Hotel de Inmigrantes, que sella llegadas sin fijarse cuál de las dos curvas se movió (18 × 17)
  ".....kkkkkkkk.....",
  "....kkbbbbbbkk....",
  ".....kkkkkkkk.....",
  ".....kckcckck.....",
  ".....kcccccck.....",
  ".....kckkkkck.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...knnnnbbnnnnk...",
  "...knnnnbbkkkkk...",
  "...knnnnbbkpppk...",
  "...knnnnbbkpppk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_OFICIAL = { k: "#231b14", c: "#d9a273", n: "#2c3a4e", b: "#c9a24a", p: "#e8e4d4" };

const COLECTIVO = [  // el colectivo, que es la salida del distrito (32 × 16)
  "................................",
  "................................",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmmmmmmmmmmmmmmk..",
  ".kmmkkkkmkkkkmkkkkmkkkkmkkvvvk..",
  ".ammkvvkmkvvkmkvvkmkvvkmkvvvvk..",
  ".ammkvvkmkvvkmkvvkmkvvkmkvvvvk..",
  ".ammkkkkmkkkkmkkkkmkkkkmkkvvvk..",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrk..",
  ".kmmmmmmmmmmmmmmmmmmmmmmmmmmmk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".....kkkkk...........kkkkk......",
  "....kksskkk.........kksskkk.....",
  "....kksskkk.........kksskkk.....",
  ".....kkkkk...........kkkkk......",
];
const P_COLECTIVO = { k: "#231b14", m: "#c9a24a", v: "#cfe0e4", r: "#a8324a", a: "#e8e4d4", s: "#8e9aa0" };

const PINGUINO = [     // el pingüino que cuenta a los pichones: mete en el PET a gente que todavía no tiene edad para trabajar (18 × 14)
  "..................",
  ".....kkkkkkkk.....",
  ".....kkkkkkkk.....",
  ".....kkpkkpkk.....",
  ".....kpkppkpk.....",
  ".....kppooppk.....",
  "...kkkppooppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  ".....kppppppk.....",
  ".....kppppppk.....",
  ".....oookkooo.....",
];
const P_PINGUINO = { k: "#20201c", p: "#eeeadc", o: "#e0912a" };

const VUVUZELA = [     // la vuvuzela que solo oye a los que gritan: cuenta como desempleado solo al que busca, y se olvida del desempleo oculto (18 × 14)
  "..................",
  "................k.",
  ".............kkka.",
  "..........kkkaaaa.",
  ".......kkkaaaaaaa.",
  "....kkkaaaaaaaaaa.",
  "kkkkaaaaaaaaaaaaa.",
  "kcckaaaaaaaaacccc.",
  "kkkkaaaaaaaaaaaaa.",
  "....kkkaaaaaaaaaa.",
  ".......kkkaaaaaaa.",
  "..........kkkaaaa.",
  ".............kkka.",
  "................k.",
];
const P_VUVUZELA = { k: "#20201c", a: "#e0912a", c: "#f6e2a8" };

const CASCO = [        // el casco sin estrenar: confunde al cesante, que ya trabajó antes, con el aspirante, que busca por primera vez (18 × 14)
  "..................",
  "..................",
  "..................",
  ".....kkkkkkkk.....",
  "....kyyynnyyyk....",
  ".kkkkyyynnyyyyk...",
  "ckcckyyynnyyyyk...",
  "ckcckyyynnyyyyk...",
  ".kkkkyyynnyyyyk...",
  ".kkkkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
  "..................",
];
const P_CASCO = { k: "#20201c", y: "#e0b32a", n: "#a8801c", c: "#f6f0cc" };

const PROTEA = [       // la protea que quiere y no puede: se olvida de que el subempleo visible pide querer Y PODER trabajar más horas (18 × 14)
  "..................",
  ".......rrr........",
  "...rrr.rkr..rrr...",
  "...rkrkkkkkkrkr...",
  "..rrrrkppppkrrrrr.",
  "..rkr.kpkkpk..rkr.",
  "..rrrrkppppkrrrrr.",
  "...rkrkkkkkkrkr...",
  "...rrr..rkr.rrr...",
  "........rrr.......",
  "........tt........",
  "....tttttttttt....",
  "........tt........",
  "........tt........",
];
const P_PROTEA = { k: "#20201c", t: "#4e7a3a", r: "#d4566a", p: "#f6d8c0" };

const CABRIA = [       // el cabria de la mina: se le cruzan la tasa de participación y la de ocupación, que van las dos sobre el PET (18 × 14)
  "..................",
  "..................",
  ".....kkkkkkkk.....",
  ".....kkkkkkkk.....",
  ".....ss....ss.....",
  "....ss..oo..ss....",
  "....ssssoossss....",
  "...ss........ss...",
  "...ss........ss...",
  "..ssssssssssssss..",
  "..ss..........ss..",
  ".ss............ss.",
  "..kkkkkkkkkkkkkk..",
  "..kkkkkkkkkkkkkk..",
];
const P_CABRIA = { k: "#20201c", s: "#b5603a", o: "#e8c24a" };

const RAND = [         // el rand mal dividido: divide entre el PET lo que va entre el PEA, y mete al desempleo oculto donde no entra (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kvvvvvvvvvvvvvok.",
  ".kvkkkkkvvkkkkkvk.",
  ".kvkccckvvvvvvvvk.",
  ".kvkcnnkvvkkkkkvk.",
  ".kvkcnnkvvvvvvvvk.",
  ".kvkkkkkvvkkkvvvk.",
  ".kovvvvvvvvvvvvvk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_RAND = { k: "#20201c", v: "#7aa86a", c: "#e8e4cc", n: "#4e7a3a", o: "#e0912a" };

const ESTADISTICO = [  // jefe: el estadístico de las dos tasas, que tiene las dos cifras en el tablero y nunca sabe cuál contar (18 × 17)
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
  ".....kcckkcck.....",
  ".....kppppppk.....",
  ".....kppkkppk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kkkkkknnnnnk...",
  "...kkoooknnkknk...",
  "...kkoovknnkknk...",
  "...kkkkkknnnnnk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_ESTADISTICO = { k: "#20201c", p: "#d9a273", c: "#e8f0f4", n: "#6a6a4a", v: "#e8e4cc", o: "#d4566a" };

const TELEFERICO = [   // el teleférico de la Montaña de la Mesa, que es la salida del distrito (32 × 16)
  "................................",
  "ssssssssssssssssssssssssssssssss",
  ".............kkkkkk.............",
  ".............kkkkkk.............",
  "...............kk...............",
  "...............kk...............",
  "...............kk...............",
  ".......kkkkkkkkkkkkkkkkkk.......",
  ".....kvvvvvvvvvvvvvvvvvvvvk.....",
  "....kvvvvvvvvvvvvvvvvvvvvvvk....",
  "....kccckcccckcccckcccckccck....",
  "....kccckcccckcccckcccckccck....",
  "....kvvvvvvvvvvvvvvvvvvvvvvk....",
  ".....kvoooooooooooooooooovk.....",
  ".......kkkkkkkkkkkkkkkkkk.......",
  "................................",
];
const P_TELEFERICO = { k: "#20201c", s: "#8a9298", v: "#c8502c", c: "#dceaf0", o: "#e0b32a" };

const HORNO = [       // el horno que no sabe su tope: confunde el PBI potencial con el récord histórico (18 × 14)
  "............hh....",
  "...........kkkk...",
  "...........kkkk...",
  "...........kkkk...",
  ".kkkkkkkkkkkkkkkk.",
  ".kmpppppppmmmmmmk.",
  ".kmpppppppmmmmmmk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kmmkkkkkkkkkkmmk.",
  ".kmmkffffffffkmmk.",
  ".kkkkfoooooofkkkk.",
  ".kmmkfoooooofkmmk.",
  ".kmmkkkkkkkkkkmmk.",
  ".kkkkkkkkkkkkkkkk.",
];
const P_HORNO = { k: "#201c18", m: "#a5553a", f: "#3a2a22", o: "#e8923a", p: "#e0cfa4", h: "#b9c0bc" };

const GIRALDILLO = [  // el giraldillo que gira al revés: cree que la tasa de desempleo sube cuando sube el PBI real (18 × 14)
  "..................",
  "............kkkkk.",
  ".....kkkkkkkkoook.",
  ".....kboooobk.....",
  "..oookboooobk.....",
  "..kkkkboooobk.....",
  ".....kkkkkkkk.....",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  ".....kkkkkkkk.....",
];
const P_GIRALDILLO = { k: "#201c18", b: "#7a6a3a", o: "#c9a23c" };

const CASETA = [      // la caseta sin invitación: el puesto existe y la persona existe, pero no se encuentran — eso es el desempleo friccional (18 × 14)
  "..................",
  "..................",
  "..................",
  "krrkkrrkkrrkkrrkkk",
  "kkkkkkkkkkkkkkkkkk",
  ".kkrvvrvvrvvrvvkk.",
  ".kkrvvrvvrvvrvvkk.",
  ".kkrvvkkkkkkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkfffokrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkkkkkkrvvkk.",
];
const P_CASETA = { k: "#201c18", r: "#c0392b", v: "#e8e4d8", f: "#3a3028", o: "#c9a23c" };

const ANDAMIO = [     // el andamio de la burbuja: el oficio dejó de pedirse y eso ya no se arregla esperando, es desempleo estructural (18 × 14)
  "..................",
  "..kk....kk....kk..",
  "..ss....ss....ss..",
  "..ssssssssssssss..",
  "..stttttss....ss..",
  "..stttttss....ss..",
  "..ssooo.ss....ss..",
  "..sskkk.ss....ss..",
  "..ssssssssssssss..",
  "..ss....stttttss..",
  "..ss....stttttss..",
  "..ss....ss....ss..",
  "..ss....ss....ss..",
  "..kksssskksssskk..",
];
const P_ANDAMIO = { k: "#201c18", s: "#8a9298", t: "#9a6a3a", o: "#c9a23c" };

const NARANJA = [     // la naranja de temporada: la campaña termina y suelta a toda su gente, que es el desempleo cíclico (18 × 14)
  "..................",
  "...........vvvv...",
  "...vvvv...vkkkkv..",
  "..vvvvvvttvvvvvv..",
  "..vvvvvvttk.......",
  "......kkoookk.....",
  ".....kkaooookk....",
  ".....kaaaooook....",
  "....kooaooooook...",
  "....koooooooook...",
  "....koooooooook...",
  ".....koooooook....",
  ".....kkoooookk....",
  "......kkoookk.....",
];
const P_NARANJA = { k: "#201c18", o: "#e8822a", a: "#f8d8a0", t: "#6a4a28", v: "#4a7a3a" };

const PEINETA = [     // la peineta del pleno empleo: cree que pleno empleo quiere decir cero desempleo, y se olvida de la tasa natural (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kkckckckkk....",
  "...kckckckckckk...",
  "...kckckckckckc...",
  "..kkckckckckckck..",
  "..ckckckckckckck..",
  "..kkkkkkkkkkkkkk..",
  "..kcccccccccccck..",
  "..kkkkkkkkkkkkkk..",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
];
const P_PEINETA = { k: "#201c18", c: "#e8dcc4" };

const APAREJADOR = [  // jefe: el aparejador de la burbuja, que cree que todo paro es pasajero y se arregla esperando (18 × 17)
  ".....oooooooo.....",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kvvvvvvkkkkk...",
  "...kaaaaaakcckk...",
  "...kvvvvvvkcckk...",
  "...kaaaaaakkkkk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_APAREJADOR = { k: "#201c18", p: "#d9a273", v: "#e8822a", a: "#e8dcc4", c: "#8fb4cc", o: "#c9a23c" };

const TRANVIA = [     // el tranvía de la Avenida, que es la salida del distrito (32 × 16)
  "ssssssssssssssssssssssssssssssss",
  "..............kkkk..............",
  "..............kkkk..............",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".kvvvvvvvvvvvvvvvvvvvvvvvvvccck.",
  "aavkkkkkvkkkkkvkkkkkvkkkkkvccck.",
  "aavkccckvkccckvkccckvkccckvccck.",
  "aavkccckvkccckvkccckvkccckvccck.",
  ".kvkkkkkvkkkkkvkkkkkvkkkkkvccck.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvvvvvvvvvvvvvvvvvvvvvvvvvvk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".....kkkkk....kkkkk....kkkkk....",
  "....kkkkkkk..kkkkkkk..kkkkkkk...",
  ".....kkkkk....kkkkk....kkkkk....",
];
const P_TRANVIA = { k: "#201c18", v: "#e8e4d8", c: "#8fb4cc", r: "#c0392b", a: "#f8e8b0", s: "#8a9298" };

const GINSENG = [    // la raíz de ginseng: cree que con un solo recurso la economía crece sola (18 × 14)
  "....vvv.vv.vvv....",
  "....vvvvvvvvvv....",
  ".....vvvvvvvv.....",
  "......kkkkkk......",
  "......kuuuuk......",
  "......kukkuk......",
  "......kuuuuk......",
  "......kuuuuk......",
  ".....kkkkkkkk.....",
  ".....k.ku.kkk.....",
  "....kk.ku.kkkkk...",
  "....kk.ku.kk.kk...",
  "....kk.ku.kk.kk...",
  ".......kk.........",
];
const P_GINSENG = { k: "#1f1b16", u: "#d8b06a", v: "#4a7a3a" };

const TAMBOR = [     // el tambor descompensado: le pone a los exponentes dos números que no suman 1 (18 × 14)
  "..................",
  "............kkkkkk",
  "kkkkkk......kcccck",
  "kcccck......kcccck",
  "kcccckr.r.r.kcccck",
  "kcccckkkkkkkkcccck",
  "kcccckmmmmmmkcccck",
  "kcccckmmmmmmkcccck",
  "kcccckkkkkkkkcccck",
  "kcccckr.r.r.kcccck",
  "kcccck......kcccck",
  "kkkkkk......kcccck",
  "............kkkkkk",
  "..................",
];
const P_TAMBOR = { k: "#1f1b16", c: "#e4d8be", m: "#8a4a2c", r: "#c0392b" };

const BANDEJA = [    // la bandeja que no reparte: olvida dividir entre L y se queda en variables totales (18 × 14)
  "..................",
  "..................",
  "..kkkkkkkkkkkkkk..",
  "..kmmmmmmmmmmmmk..",
  "..................",
  "kkkkkkkkkkkkkkkkkk",
  "kmmmmmmmmmmmmmmmmk",
  "kmkkkmkkkmkkkmkkkk",
  "kmkckmkckmkckmkckk",
  "kmkrkmkvkmkrkmkvkk",
  "kmkkkmkkkmkkkmkkkk",
  "kmmmmmmmmmmmmmmmmk",
  "kkkkkkkkkkkkkkkkkk",
  "..kkkkkkkkkkkkkk..",
];
const P_BANDEJA = { k: "#1f1b16", m: "#8a4a2c", c: "#e4d8be", r: "#c0392b", v: "#4a7a3a" };

const POSTE = [      // el poste del descampado: no entiende que donde no había nada, una unidad más rinde muchísimo (18 × 14)
  "..................",
  "....kkkkkkkkkkk...",
  "....kafffffffak...",
  "....kafffffffak...",
  "....kkkkkkkkkkk...",
  ".....f..ksk.f.....",
  "......f.kskf......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  ".....kkkkkkkkk....",
];
const P_POSTE = { k: "#1f1b16", s: "#8a9298", a: "#4a4e52", f: "#f6e28a" };

const GRUA = [       // la grúa del milagro: no entiende por qué el país que lo perdió todo crece más rápido (18 × 14)
  ".kkkk.............",
  ".kkkkkkkkkkkkkkkk.",
  "..koooooooooooook.",
  ".......kkk...k....",
  ".......kok...k....",
  ".......kkk...k....",
  ".......kok...k....",
  ".......kok..kkk...",
  ".......kkk..kkk...",
  ".......kok..kkk...",
  ".......kok........",
  ".......kkk........",
  ".......kok........",
  "....kkkkkkkkk.....",
];
const P_GRUA = { k: "#1f1b16", o: "#e0912a" };

const ENGRANAJE = [  // el engranaje gastado: descuenta la depreciación y se olvida del crecimiento de la población (18 × 14)
  ".......kkk........",
  "..kkk..kkk..kkk...",
  "..kkkkkkkkkkkkk...",
  "..krkkkssskkkkk...",
  "...kkssssssskk....",
  "...kkskkkkkskk....",
  "kkkksskkkkksskkkk.",
  "kkkksskkkkksskkkk.",
  "kkkksskkkkksskkkk.",
  "...kkskkkkkskk....",
  "...kkssssssskk....",
  "..kkkkkssskkkkk...",
  "..kkkkkkkkkkkrk...",
  "..kkk..kkk..kkk...",
];
const P_ENGRANAJE = { k: "#1f1b16", s: "#8a9298", r: "#b5542c" };

const CHAEBOL = [    // jefe: el presidente del chaebol, convencido de que ahorrando cada vez más se crece para siempre (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  ".....kkkkkkkk.....",
  ".....ksskkssk.....",
  ".....kppppppk.....",
  ".....kppkkppk.....",
  ".....kkkkkkkk.....",
  "...kkkkcccckkkk...",
  "...knnnccccnnnk...",
  "...knnncrrkkkkk...",
  "...knnnnrrkookk...",
  "...knnnnrrkookk...",
  "...kkkkkrrkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_CHAEBOL = { k: "#1f1b16", p: "#d9a273", n: "#2c3142", c: "#e8e8e0", r: "#c0392b", s: "#9fb4c0", o: "#8a6a3a" };

const KTX = [        // el KTX, el tren bala que es la salida del distrito (32 × 16)
  "................................",
  "................................",
  "................................",
  "................................",
  ".............kkkkkkkkkkkkkkkkkk.",
  "..........kccccccccccccccccccck.",
  ".......vkccccckkkkcckkkkcckkkkk.",
  ".....vvvvvcccckvvkcckvvkcckvvkk.",
  ".....vvvvvcccckkkkcckkkkcckkkkk.",
  "....kccccccccccccccccccccccccck.",
  "....krrrrrrrrrrrrrrrrrrrrrrrrrk.",
  "....kccccccccccccccccccccccccck.",
  "....kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "....kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "........kkkkk...kkkkk...kkkkk...",
  ".........kkk.....kkk.....kkk....",
];
const P_KTX = { k: "#1f1b16", c: "#e4e8ec", r: "#c0392b", v: "#5f8296" };

const PIZZA = [    // la pizza mal repartida: se olvida de que el gráfico de Solow va todo dividido entre la gente (18 × 14)
  ".....kkkkkkkk.....",
  "...kkmmmmmmmmkk...",
  "..kmmmqqqqqqmmmk..",
  ".kmmqppqqqqqqqmmk.",
  "kmmqqppqqqqppqqmmk",
  "kmmqqqqqqqqppqqmmk",
  "kmqqqqqqqqqqqqqqmk",
  "kmqqqqqqqppqqqqqmk",
  "kmmqppqqqppqqqqmmk",
  "kmmqppqqqqqqqppmmk",
  ".kmmqqqqqqqqqppmk.",
  "..kmmmqppqqqmmmk..",
  "...kkmmppmmmmkk...",
  ".....kkkkkkkk.....",
];
const P_PIZZA = { k: "#2a1a12", q: "#e8c45a", m: "#c0682c", p: "#b5302a" };

const VESPA = [    // la Vespa que anda a lo largo del camino: confunde moverse sobre la curva con que la curva se mude (18 × 14)
  ".kkkkkk...........",
  "knnnnnnk..........",
  ".kkcckk....kkkkk..",
  "..kcck....knnnnnk.",
  ".kkcck....kccccck.",
  "kfcccck...kccccck.",
  "kfcccck..kccccccck",
  ".kcccck..kccccccck",
  ".kcccckkkkccccccck",
  ".kcgngcccccccgngck",
  ".kgnnngcccccgnnngk",
  ".knnnnncccccnnnnnk",
  ".kgnnngkkkkkgnnngk",
  "..kgngk.....kgngk.",
];
const P_VESPA = { k: "#1a1a1c", c: "#57b4c6", n: "#2e2e34", f: "#f2e6a0", g: "#9a9aa2" };

const TORRE = [    // la torre que no sabe quién la inclina: a la recta de depreciación solo la inclinan n, delta y g (18 × 14)
  "......kssssssk....",
  ".....kwwwwwwwwk...",
  ".....kssssssssk...",
  "....kwwwwwwwwk....",
  "....kssssssssk....",
  "....kwwwwwwwwk....",
  "....kssssssssk....",
  "...kwwwwwwwwk.....",
  "...kssssssssk.....",
  "...kwwwwwwwwk.....",
  "...kssssssssk.....",
  "..kwwwwwwwwk......",
  "..kssssssssk......",
  ".kssssssssssk.....",
];
const P_TORRE = { k: "#4e473c", w: "#f4eede", s: "#8a8070" };

const GELATO = [    // el gelato que no quiere derretirse: cree que más depreciación sube el capital de estado estacionario (18 × 14)
  ".....kvvvvvk......",
  "....kvvvvvvvk.....",
  "....kvvvvvvvk.....",
  ".....kkkkkkk......",
  "....kwwwwwwwk.....",
  "....kwwwwwwwk.....",
  "....kkkkkkkkk.....",
  "...krrrrrrrrrk....",
  "...krrrrrrrrrk....",
  "..kcccccccccck....",
  "...kcccccccck.....",
  "....kcdcdcdk......",
  ".....kdcdkdk......",
  "......kkk.k.......",
];
const P_GELATO = { k: "#2a1a12", v: "#4a9a4a", w: "#f6f1e4", r: "#c0392b", c: "#c98a3c", d: "#9a6626" };

const ESPRESSO = [    // el espresso del crecimiento eterno: cree que subir el ahorro acelera para siempre, y es un golpe de nivel (18 × 14)
  "......h...h.......",
  "......h....h......",
  ".......h...h......",
  "....kkkkkkkkk.....",
  "...kwwwwwwwwwkkk..",
  "...kwbbbbbbbwwwwk.",
  "...kwbbbbbbbwkkwk.",
  "...kwwwwwwwwwkkwk.",
  "...kwwwwwwwwwwwwk.",
  "...kwwwwwwwwwkkk..",
  "..kkwwwwwwwwwkkk..",
  ".kwwwwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwwwwk.",
  "..kkkkkkkkkkkkkk..",
];
const P_ESPRESSO = { k: "#2a1a12", w: "#f4efe0", b: "#4a2c18", h: "#c9c4b4" };

const COLISEO = [    // el coliseo: cree que acumulando capital nomás se crece en el largo plazo (18 × 14)
  "..................",
  ".......kkkkkkkkkk.",
  "......kssssssssssk",
  ".....ksssssssssssk",
  "....ksaassaassaask",
  "...kssaassaassaask",
  "..kassaassaassaask",
  ".kaassaassaassaask",
  ".ksssssssssssssssk",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "kssssssssssssssssk",
];
const P_COLISEO = { k: "#4e473c", s: "#d8ccb0", a: "#4a443a" };

const NONNO = [    // jefe: el nonno que vivió el milagro y no entiende por qué el país se frenó solo (18 × 17)
  "...kggggggggggk...",
  "...kggggggggggk...",
  "..kggggggggggggk..",
  "...kkppppppppkk...",
  "....kpkppppkpk....",
  "....kppppppppk....",
  "....kpwwwwwwpk....",
  "....kppwwwwppk....",
  "..kkvvvwwwwvvvkk..",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  "..kkknnnkknnnkkk..",
  "....knnnkknnnk....",
  "....knnnkknnnk....",
];
const P_NONNO = { k: "#231a14", g: "#6b5a44", p: "#d9a273", w: "#efe9da", v: "#4a5a3a", n: "#3a3a44" };

const CINQUECENTO = [    // el autito redondo que motorizó al país, y acá es el vehículo de salida (32 × 16)
  "................................",
  "..............kkkk..............",
  "............kkcccckk............",
  "..........kkcccccccckk..........",
  ".........kvvvvvvcvvvvvk.........",
  "........kcvvvvvvcvvvvvck........",
  "....kkkkccvvvvvvcvvvvvcckkkk....",
  "..kkcccccccccccccccccccccccckk..",
  ".kffccccccccccccccccccccccccffk.",
  ".kffccccgggcccccccccccgggcccffk.",
  "..kccccgnnngcccccccccgnnngccck..",
  "..kcnngnnnnngnnnnnnngnnnnngnck..",
  "..kcnngnnnnngnnnnnnngnnnnngnck..",
  "...kkkgnnnnngkkkkkkkgnnnnngkk...",
  "......kgnnngk.......kgnnngk.....",
  ".......kgggk.........kgggk......",
];
const P_CINQUECENTO = { k: "#1a1a1c", c: "#c6b268", v: "#9fc2cc", n: "#2e2e34", f: "#f2e6a0", g: "#9a9aa2" };

const HAMBURGUESA = [    // la hamburguesa: cree que el PBI potencial es un récord a superar y no un ritmo sostenible (18 × 14)
  ".....kkkkkkkk.....",
  "...kkppppspppkk...",
  "..kppspppppppppk..",
  ".kpppppsppppspppk.",
  "kppppppppppppppppk",
  "kppppppppppppppppk",
  "kvvvvvvvvvvvvvvvvk",
  "kvvvvvvvvvvvvvvvvk",
  "kcccccccccccccccck",
  "kcccccccccccccccck",
  "kcccccccccccccccck",
  ".kqqqqqqqqqqqqqqk.",
  "kppppppppppppppppk",
  "kppppppppppppppppk",
];
const P_HAMBURGUESA = { k: "#2e1a0e", p: "#d9a24a", s: "#f2e4c0", v: "#5f9a3a", c: "#7a4426", q: "#e8b43c" };

const CARRITO = [    // el carrito: arma la demanda agregada sin restar las importaciones (18 × 14)
  "rrrk..............",
  "rrrk..............",
  "krrkkkkkkkkkkkkk..",
  ".kkrmmmmmmmmmmmmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmkkmkkmkkmkkmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmkkmkkmkkmkkmk.",
  "..kmmmmmmmmmmmmmk.",
  "...kmmmmmmmmmmmk..",
  "...kmmmmmmmmmmmk..",
  "....knnnkkkknnnk..",
  "....knnnk..knnnk..",
];
const P_CARRITO = { k: "#1e2a34", m: "#c6d2dc", n: "#2e3a44", r: "#c0392b" };

const BEISBOL = [    // la pelota: cree que si falla una de las tres razones, la demanda agregada se vuelve horizontal (18 × 14)
  ".......kkkk.......",
  "...kkkkbbbbkkkk...",
  "..krrbbbbbbbbrrk..",
  "...krbbbbbbbbrk...",
  "..kbbrrbbbbrrbbk..",
  "..kbbbrbbbbrbbbk..",
  ".kbbbbrrbbrrbbbbk.",
  ".kbbbbrbbbbrbbbbk.",
  ".kbbbbrrbbrrbbbbk.",
  "..kbbbrbbbbrbbbk..",
  "..kbbrrbbbbrrbbk..",
  "...krbbbbbbbbrk...",
  "..krrbbbbbbbbrrk..",
  "...kkkkbbbbkkkk...",
];
const P_BEISBOL = { k: "#2a2420", b: "#f4f1e8", r: "#c0392b" };

const COHETE = [    // el cohete: no distingue qué DESPLAZA la demanda agregada de qué solo mueve el punto (18 × 14)
  "........kk........",
  ".......krrk.......",
  "......krrrrk......",
  ".....krrrrrrk.....",
  "....krwwaawwrk....",
  ".....kwwaawwk.....",
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
  ".....krwwwwrk.....",
  "....krrwwwwrrk....",
  "...krrrwwwwrrrk...",
  "..krrrrnnnnrrrrk..",
  ".krrrrrkffkrrrrrk.",
  "..kkkkkffffkkkkk..",
];
const P_COHETE = { k: "#1e1a24", r: "#c0392b", w: "#f0ece0", a: "#3f7fc0", n: "#4a4a52", f: "#f0a83c" };

const DOLAR = [    // el dólar: cree que imprimir dinero hace crecer el PBI real (18 × 14)
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  "kggggggggggggggggk",
  "kgddddddwwddddddgk",
  "kgdgdwwwwwwwddgdgk",
  "kgdddwddwwddddddgk",
  "kgdddwwwwwwwddddgk",
  "kgddddddwwdwddddgk",
  "kgdgdwwwwwwwddgdgk",
  "kgddddddwwddddddgk",
  "kggggggggggggggggk",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
];
const P_DOLAR = { k: "#1e2a1e", g: "#5f9a6a", d: "#2e5a3a", w: "#e2f0dc" };

const FICHADOR = [    // el fichador: se olvida de que en el corto plazo el salario está trabado por contrato (18 × 14)
  "..kkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmooeeoommmmk.",
  ".kmmmoeekeeeommmk.",
  ".kmmmoeekeeeommmk.",
  ".kmmmoeekkkkommmk.",
  ".kmmmoeeeeeeommmk.",
  ".kmmmoeeeeeeommmk.",
  ".kmmmmooeeoommmmk.",
  ".kmmmnnnnnnnnmmmk.",
  ".kmmmnwwwwwwnmmmk.",
  ".kmmmnnnnnnnnmmmk.",
  ".kmmmmmmmmmmmmmmk.",
  "..kkkkkkkkkkkkkk..",
];
const P_FICHADOR = { k: "#231a14", m: "#8a6a4a", e: "#f0ece0", o: "#c2a05a", n: "#3a2e24", w: "#e8e2d2" };

const AGUILA = [    // jefe: el águila, que confunde el corto con el largo plazo en cada respuesta (18 × 17)
  "..................",
  "......kkkkkk......",
  ".....kwwwwwwk.....",
  ".....kwkwwkwk.....",
  "kkkkkkwwwwwwkkkkkk",
  "ndnndnwwoowwndnndn",
  "dnndnnwoooowdnndnn",
  "nndnndknoonknndnnd",
  "kdnndnnnnnnnndnndk",
  "knndnnnnnnnnnnndnk",
  ".kkkknnnnnnnnkkkk.",
  "....knnnnnnnnk....",
  "....knnnnnnnnk....",
  "....knnnnnnnnk....",
  ".....knnnnnnk.....",
  ".....koonnook.....",
  ".....kookkook.....",
];
const P_AGUILA = { k: "#1a1612", n: "#5a4430", d: "#44321f", w: "#f2ece0", o: "#e8b43c" };

const BUSAMARILLO = [    // el bus escolar amarillo, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  "................................",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "..kaaaaaaaaaaaaaaaaaaaaaaaaaak..",
  "kkaaavvvvvavvvvvavvvvvavvvvvvvk.",
  "rraaavvvvvavvvvvavvvvvavvvvvvvk.",
  "rraaavvvvvavvvvvavvvvvavvvvvvvk.",
  "kknnnnnnnnnnnnnnnnnnnnnnnnnnnnk.",
  ".knnnnnnnnnnnnnnnnnnnnnnnnnnnnkk",
  "kknnnnngnnnnnnnnnnnnnnnngnnnnnrr",
  "aaaaagnnngaaaaaaaaaaaagnnngaaarr",
  "aaaaannnnnaaaaaaaaaaaannnnnaaakk",
  "aaaagnnnnngaaaaaaaaaagnnnnngaak.",
  "kkkkknnnnnkkkkkkkkkkkknnnnnkkk..",
  "....kgnnngk..........kgnnngk....",
  ".....kkgkk............kkgkk.....",
];
const P_BUSAMARILLO = { k: "#1e1a10", a: "#e8b41c", n: "#2a2620", v: "#9fc2cc", r: "#c0392b", g: "#9a9aa2" };

const SAMOVAR = [    // el samovar: arma la demanda agregada sin despejar la Y que aparece de los dos lados (18 × 14)
  ".....kooooook.....",
  ".....kooooook.....",
  "......kooook......",
  ".....kkmmmmkk.....",
  "....kmmmmmmmmk....",
  "..kkddddddddddkk..",
  ".kommmmmmmmmmmmok.",
  ".koommmmmmmmooook.",
  ".koommmmmmmmooook.",
  ".koodddddddddoook.",
  "..kkkmmmmmmmmokk..",
  "...kmmmmmmmmmmk...",
  "..kooooooooooook..",
  "..kooooooooooook..",
];
const P_SAMOVAR = { k: "#2e2014", m: "#c2922c", o: "#8a6a24", d: "#9a7420" };

const OSO = [    // el oso: se olvida de que la demanda de trabajo ES el producto marginal (18 × 14)
  "....k..kkkk..k....",
  "...knkknnnnkknk...",
  "..knnnnnnnnnnnnk..",
  ".knnnnnnnnnnnnnnk.",
  "..knnnknnnnknnnk..",
  "...knnnnnnnnnnk...",
  "...knnnhhhhnnnk...",
  "...knnhhkkhhnnk...",
  "....knnhhhhnnk....",
  "....kknnnnnnkk....",
  "...knnnnhhnnnnk...",
  "..knnnhhhhhhnnnk..",
  "..knnnhhhhhhnnnk..",
  "..knnnhhhhhhnnnk..",
];
const P_OSO = { k: "#231a12", n: "#7a5434", h: "#b5906a" };

const MATRIOSHKA = [    // la matrioshka: una dentro de la otra, igual que el corto plazo dentro del largo (18 × 14)
  "....kaaaaaaaak....",
  "....kaaaaaaaak....",
  "...kaaarppraaak...",
  "...kaaappppaaak...",
  "...kaaakppkaaak...",
  "...krrppccpprrk...",
  "..krrrrrpprrrrrk..",
  "..krrrwwwwwwrrrk..",
  "..krrrwwaawwrrrk..",
  "..krrrwwaawwrrrk..",
  "..krrrwwaawwrrrk..",
  "...krrwwwwwwrrk...",
  "....krrrrrrrrk....",
  ".....krrrrrrk.....",
];
const P_MATRIOSHKA = { k: "#2a1a18", r: "#c0392b", p: "#e8c4a0", a: "#e8b43c", w: "#f2ece0", c: "#d9736a" };

const TERMOMETRO = [    // el termómetro: no distingue una brecha recesiva de una inflacionaria (18 × 14)
  "......kvvvvk......",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "......kvrrvk......",
  ".....kvvvvvvk.....",
  ".....kvrrrrvk.....",
  ".....kvrrrrvk.....",
  ".....kvrrrrvk.....",
  ".....kvvvvvvk.....",
];
const P_TERMOMETRO = { k: "#2a2a30", v: "#dfe6ea", r: "#c0392b", e: "#8a929a" };

const AJEDREZ = [    // la torre: no sabe cuánto hay que mover el gasto para llegar al punto de quiebre (18 × 14)
  "..kmmkkmkkmkkmmk..",
  "..kmmkkmkkmkkmmk..",
  "..kmmmmmmmmmmmmk..",
  "...kmmmmmmmmmmk...",
  "...kmmmmmmmmmmk...",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "...kmmmmmmmmmmk...",
  "...kmmmmmmmmmmk...",
  "..kmmmmmmmmmmmmk..",
];
const P_AJEDREZ = { k: "#0e0e12", m: "#3a3a44", d: "#22222a" };

const SPUTNIK = [    // el sputnik: no sabe cuánto dinero tiene que soltar el banco central (18 × 14)
  ".k...............k",
  "kakk...........kka",
  ".kaakk.......kkaak",
  "..kkaakkkkkkkaakk.",
  "....kkadmmddakk...",
  "....kdmbbmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kkadmmddakk...",
  "..kkaakkkkkkkaakk.",
  ".kaakk.......kkaak",
  "kakk...........kka",
];
const P_SPUTNIK = { k: "#0e0e14", m: "#5a6470", d: "#38404a", a: "#8a96a4", b: "#cfd8e0" };

const ZAR = [    // jefe: el zar, que decreta la respuesta en vez de explicar de dónde sale (18 × 17)
  "....kroorooork....",
  "....kooooooook....",
  "...kfoooooooofk...",
  "...kffffffffffk...",
  "...kffffffffffk...",
  "....kkppppppkk....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  "...kkkppppppkkk...",
  "..krrrwwwwwwrrrk..",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  "..krrowwwwwwrrrk..",
  "..krrorrrrorrrrk..",
  "..krrorrrrorrrrk..",
];
const P_ZAR = { k: "#1e1612", f: "#5a4430", o: "#e8c45a", p: "#d9a273", w: "#f2ece0", r: "#8a2a3a" };

const TROIKA = [    // la troika, que es el vehículo de salida del distrito (32 × 16)
  ".........kcccckk................",
  ".........kcccccck...............",
  "........knnncckck...............",
  "........knnnccccck...........kk.",
  "........knnnccccck..........kmmk",
  "..kkkkkkknnnckkkk...........kmmk",
  ".knncccccnnnck...kkkkkkkkkkkkmmk",
  ".knnccccccccckk.koooooooooooommk",
  ".knnccccccccnnnkkmmmmmmmmmmmmmmk",
  ".knncccccccckkknnnmmmmmmmmmmmmk.",
  "..kccccccccck..kkmmmmmmmmmmmmmk.",
  "...kckckkckck.knnmmmmmmmmmmmmmkk",
  "...kckckkckck.knnnnnnnnnnnnnnnnn",
  "...kckckkckck..knnnnnnnnnnnnnnnn",
  "...kckckkckck...kkkkkkkkkkkkkkkk",
  "....k.k..k.k....................",
];
const P_TROIKA = { k: "#1e1a16", c: "#8a6a4a", n: "#3a2e24", m: "#8a2a3a", o: "#e8c45a" };

const AEROSTATO = [    // el aerostato: no sabe qué tres cosas desplazan la demanda agregada entera (18 × 14)
  ".....kkaaaakk.....",
  "....kaaaaaaaak....",
  "...krrrrrrrrrrk...",
  "..kaaaaaaaaaaaak..",
  "..kvvvvvvvvvvvvk..",
  "..kaaaaaaaaaaaak..",
  "..krrrrrrrrrrrrk..",
  "..kaaaaaaaaaaaak..",
  "...kvvvvvvvvvvk...",
  "....kaaaaaaaak....",
  ".....knnnnnnk.....",
  ".....knkkkknk.....",
  ".....kcccccck.....",
  ".....kcccccck.....",
];
const P_AEROSTATO = { k: "#2a1a1a", a: "#e8c45a", r: "#c0392b", v: "#2f7fb5", n: "#5a4a3a", c: "#8a6a3a" };

const ALFOMBRA = [    // la alfombra: cree que sumar trabajadores desplaza la función de producción (18 × 14)
  "..k.k.k.k.k.k.k...",
  ".kfkfkfkfkfkfkfk..",
  ".kfkfkfkfkfkfkfk..",
  ".krrrrrrrrrrrrrrk.",
  ".kraaaaaaaaaaaark.",
  ".kraaaaaaaaaaaark.",
  ".kraarrrvrrrraark.",
  ".kraarvrvvrrvaark.",
  ".kraarrrrrvrraark.",
  ".kraaaaaaaaaaaark.",
  ".krrrrrrrrrrrrrrk.",
  ".kfkfkfkfkfkfkfk..",
  ".kfkfkfkfkfkfkfk..",
  "..k.k.k.k.k.k.k...",
];
const P_ALFOMBRA = { k: "#2a1414", r: "#a8302a", a: "#2f6f8a", v: "#e8c45a", f: "#d9c8a0" };

const LAMPARA = [    // la lámpara: no ubica el factor que mueve SOLO a la oferta de corto plazo (18 × 14)
  "..................",
  "..................",
  ".......kk.......k.",
  "......kook.....kfk",
  "..kk.kooook...kfkk",
  ".kookkoooomkkkkkmm",
  "kookmmmmmmmmmmmmmm",
  "koomdmdmdmdmdmdmdm",
  "koommmmmmmmmmmkkkk",
  "koommmmmmmmmmmk...",
  ".kkmmmmmmmmmmmk...",
  "..kmmmmmmmmmmmk...",
  "...kkoooooookk....",
  ".....kkkkkkk......",
];
const P_LAMPARA = { k: "#2a2014", m: "#c9a23c", o: "#8a6a24", d: "#a8872c", f: "#f0a83c" };

const ROMANA = [    // la romana del bazar: confunde un shock de costos con un cambio en la inversión (18 × 14)
  "......kmmmmk......",
  ".......kmmk.......",
  ".kkkkkkkmmkkkkkkk.",
  "kmmmmmmmmmmmmmmmmk",
  "kmmmmmmmmmmmmmmmmk",
  ".kkmkkmkkmkkmkmmk.",
  "..kmk.k..k.koooook",
  "..kmk......koooook",
  ".kkmkk......kkmkk.",
  "kpppppk....kpppppk",
  "pppppppk..kppppppp",
  "kpppppk....kpppppk",
  ".kkkkk......kkkkk.",
  "..................",
];
const P_ROMANA = { k: "#231a14", m: "#9a8a6a", p: "#c9a23c", o: "#6b5a3a" };

const DERVICHE = [    // el derviche: gira y vuelve al mismo punto, igual que el ajuste automático (18 × 14)
  "......kffffk......",
  "......kffffk......",
  "......kffffk......",
  "......kffffk......",
  ".....kffffffk.....",
  "......kppppk......",
  "......kpkkpk......",
  "..kkkkkppppkkkkk..",
  ".kppppwwwwwwppppk.",
  "..kkkkwwwwwwkkkk..",
  "...kkwwwwwwwwkk...",
  ".kkwdwwwdwwwdwwkk.",
  "kwwwdwwwdwwwdwwwdk",
  "dwwwdwwwdwwwdwwwdw",
];
const P_DERVICHE = { k: "#2a2420", f: "#8a6a4a", p: "#d9a273", w: "#f2ece0", d: "#cfc6b4" };

const VASO = [    // el vaso de té: no sabe calcular la política que lleva la demanda al quiebre (18 × 14)
  "....kkkkkkkkkk....",
  "...kvvvvvvvvvvk...",
  "...kvvvvvvvvvvk...",
  "....kvvvvvvvvkkk..",
  "....kttttttttkook.",
  "....kttttttttkook.",
  ".....kttttttkkook.",
  "....kttttttttkook.",
  "....kttttttttkook.",
  "....kttttttttkkk..",
  "...kttttttttttk...",
  "..kppppppppppppk..",
  ".kppppppppppppppk.",
  ".kppppppppppppppk.",
];
const P_VASO = { k: "#2a1a14", v: "#dfe6ea", t: "#a8502a", p: "#c9a23c", o: "#9aa4ae" };

const SULTAN = [    // jefe: el sultán, que confunde cuánto se corre la curva con cuánto sube el producto (18 × 17)
  "....kkdwwdwrok....",
  "...kwwdwwdwrrwk...",
  "...kwwdwwdwrrwk...",
  "...kwwdwwdwwdwk...",
  "....kwdwwdwwdk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  "....kkppppppkk....",
  "..kkrrrnnnnrrrkk..",
  ".kppprrnnnnrrpppk.",
  ".kpppornnnnrrpppk.",
  ".kpppornnnnrrpppk.",
  "..kkrornnnnrrokk..",
  "...krorrrorrrok...",
  "...krorrrorrrok...",
  "...krorrrorrrok...",
];
const P_SULTAN = { k: "#1e1612", w: "#f2ece0", d: "#cfc6b4", p: "#d9a273", n: "#3a2e28", r: "#2f6f5a", o: "#e8c45a" };

const FERRY = [    // el ferry del Bósforo, que es el vehículo de salida del distrito (32 × 16)
  "..........kkkhhhhhkkkk..........",
  ".........knnnhhhhhhhhhkkkk......",
  ".........krrrrkkkhhhhhhhhhk.....",
  ".........krrrrk..kkkkhhhhhk.....",
  ".....kkkkkrrrrkkkkkkkkkkkk......",
  "....kwwwwwrrrrwwwwwwwwwwwwkk....",
  "....kwwvvvwvvvwvvvwvvvwvvvwwk...",
  "....kwwvvvwvvvwvvvwvvvwvvvwwk...",
  "....kwwwwwwwwwwwwwwwwwwwwwwwk...",
  "..kkkwwwwwwwwwwwwwwwwwwwwwwwkk..",
  ".kooooooooooooooooooooooooooook.",
  "kcccccccccccccccccccccccccccccck",
  "kcccccccccccccccccccccccccccccck",
  "kcccccccccccccccccccccccccccccck",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "................................",
];
const P_FERRY = { k: "#1e1a18", c: "#2f5a74", o: "#e8c45a", w: "#f2ece0", v: "#7fb0c4", r: "#a8302a", n: "#2a2420", h: "#c6ccd2" };

const RICKSHAW = [    // el rickshaw: no ve que el multiplicador es la suma de la cadena de gasto (18 × 14)
  ".....kkkkkkkkkk...",
  "....knnnnnnnnnnk..",
  "...kknnnnnnnnnnk..",
  "..knnnaaaaaaaaak..",
  "..knnnavvvvvvaak..",
  ".kaaaaavvvvvvaak..",
  ".kfaaaavvvvvvaak..",
  ".kaaaaaaaaaaaaak..",
  ".kaaaaaaaaaaaaak..",
  ".kaaaaaaaaaaaaak..",
  "..kgngnnnnnngngnk.",
  ".kgnnngkkkkgnnngk.",
  ".kgnnngk..kgnnngk.",
  "..kgngk....kgngk..",
];
const P_RICKSHAW = { k: "#1e2014", a: "#3f8a4a", n: "#2a2a24", v: "#e8e2cc", f: "#f2d24a", g: "#9a9a92" };

const ELEFANTE = [    // el elefante: confunde el PBI final con la VARIACIÓN del PBI (18 × 14)
  "..................",
  ".............kkkk.",
  "............kyyyyk",
  "...........koeyyek",
  "..........koooeeee",
  "..kkkkkkkkkoooekee",
  ".keyrryrryroooeeee",
  ".keyrryrryroooeeee",
  ".keeeeeeeeeeoeeddk",
  ".keeeeeeeeeeekkddk",
  ".keeeeeeeeeeekkddk",
  ".keeeeeeeeeeekkddk",
  "..kddkddkddkk.kddk",
  "..kddkddkddk..kddd",
];
const P_ELEFANTE = { k: "#241e1c", e: "#a09aa6", d: "#726c7c", o: "#c45a7a", r: "#c0392b", y: "#e8b43c" };

const VACA = [    // la vaca: olvida que el multiplicador es 1 sobre la propensión a ahorrar (18 × 14)
  "..................",
  "..................",
  "..................",
  "............kk.kk.",
  "..kkkkkkkkkkookook",
  ".kwwwwwwwwwoookook",
  ".knwnnwwwwwowwwwwk",
  ".knwnnwnnnwowwkwwk",
  "knwwwwwnnnwowwwppp",
  "knwwwwwwwwwowwwppp",
  "nkwwwwwwwwwowwwppp",
  "k.kwwkkkwwkkkkkkkk",
  "..kwwk.kwwk.......",
  "..knnk.knnk.......",
];
const P_VACA = { k: "#2a2420", w: "#f0ece0", n: "#8a6a4a", o: "#e8923c", p: "#d8a090" };

const BARRILETE = [    // el barrilete: no junta las Y de un lado para despejar el multiplicador (18 × 14)
  "........kkk.......",
  "......kkrkakk.....",
  ".....krrrkaaak....",
  "....krrrrkaaaak...",
  "...krrrrrkaaaaak..",
  "..kkkkkkkkkkkkkkk.",
  "..krrrrrrkaaaaaak.",
  "...kkrrrrkaaaakk..",
  ".....krrrkaaak....",
  "......krrkaak.....",
  ".......krkak......",
  ".......kkkk.......",
  "....kkkyyk........",
  "...kvvkkk.........",
];
const P_BARRILETE = { k: "#2a1a24", r: "#c0392b", a: "#3f7fc0", y: "#e8b43c", v: "#4a9a5a" };

const SAMOSA = [    // la samosa: cree que el multiplicador no cambia con la propensión a consumir (18 × 14)
  ".........k........",
  "........kok.......",
  ".......komk.......",
  ".......kommk......",
  "......kommmmk.....",
  "......kommmbk.....",
  ".....kommmmmmk....",
  "....kmombmmmmmk...",
  "....kommmmmmbmk...",
  "...kmommmmmmmmmk..",
  "..kmombmmmmmmmmmk.",
  "..kmommmmmmmmbmmk.",
  ".kmommommommommomk",
  ".kmommommommommomk",
];
const P_SAMOSA = { k: "#3a2410", m: "#d9a24a", o: "#a8702a", b: "#f0c878" };

const COLADOR = [    // el colador del chai: no ve que impuestos e importaciones filtran la cadena (18 × 14)
  "..................",
  "..................",
  ".............kkkkk",
  ".kkkkkkkkkkkkwwwww",
  "ksssssssssssswwwww",
  "khmmhmmhmmhmmhkkkk",
  ".kmmjmmhjmhmmk....",
  ".kmmhmjhmmjmmk....",
  "..kmhmmhmmhmk.....",
  "...khmmhmmhk......",
  "....kkmhmkk.......",
  "...kttkttkkk......",
  "....kkkttkttk.....",
  "......kttkkk......",
];
const P_COLADOR = { k: "#231a14", m: "#c4ccd4", h: "#707880", s: "#e4eaf0", w: "#8a5a2a", j: "#3f5a2a", t: "#c8641e" };

const MAHARAJA = [    // jefe: el marajá, que reparte transferencias creyendo que pegan igual que el gasto (18 × 17)
  ".....kkorrokk.....",
  "....kttorrottk....",
  "...kottottottok...",
  "...kottottottok...",
  "....kttottottk....",
  "....kttottottk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....knnnnnnk.....",
  "....kkppppppkk....",
  "..kkrrrwwwwrrrkk..",
  ".kppprrwwwwrrpppk.",
  ".kppprrwwwwropppk.",
  ".kppprowwwworpppk.",
  "..kkrorwwwwrrrkk..",
  "...korrwwwwrrrk...",
];
const P_MAHARAJA = { k: "#1e1612", t: "#f0e8d4", o: "#e8b43c", p: "#c98a4e", n: "#3a2e28", r: "#8a2a6a", w: "#f4eee2" };

const TREN = [    // el tren pintado, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  "..........................kkk...",
  "...................kkkkkkknnnk..",
  "..................krrrrrrknnnk..",
  "..................krvvvvrknnnk..",
  ".kkkkkkkkkkkkkkkkkkrvvvvrknnnkk.",
  "koooooooooooooooookrvvvvoonnnook",
  "koooooooooooooooookrrrrrrrrrrffk",
  "kavvvavvvavvvavvvakrrrrrrrrrrffk",
  "kavvvavvvavvvavvvakrrrrrrrrrrrrk",
  "kavvvavvvavvvavvvakrrrrrrrrrrrrk",
  "kaaaaaaaaaaaaaaaaakrrrrrrrrrrrrk",
  "knnnnnnnnnnnnnnnnnnnnnnnnngngnnk",
  ".kknnnkkknnnkknnnkkknnnkkgnnngk.",
  "..knnnk.knnnkknnnk.knnnkkgnnngk.",
  "..kgngk.kgngkkgngk.kgngk.knnnk..",
];
const P_TREN = { k: "#1e1a14", a: "#3f7fa0", o: "#e8b43c", v: "#e8e2cc", r: "#a8302a", n: "#2a2620", f: "#f2d24a", g: "#9a9a92" };

const PARAGUAS = [    // el paraguas: cree que la IS sube, cuando la tasa y el producto van al revés (18 × 14)
  "........kk........",
  ".....kkknnkkk.....",
  "...kknnnnnnnnkk...",
  "..knnnnnnnnnnnnk..",
  ".knnwwnnnnnnwwnnk.",
  ".knnwknnnnnnwknnk.",
  "knnnnnnkkkknnnnnnk",
  "knnnnnnnnnnnnnnnnk",
  "kkknnkkknnkkknnkkk",
  "........kh........",
  "........kh........",
  "........kh........",
  ".....kh.kh........",
  "......khhk........",
];
const P_PARAGUAS = { k: "#14161e", n: "#3a4466", w: "#ffffff", h: "#9a6a3a" };

const TETERA = [    // la tetera: no sabe hacia dónde se corre la IS cuando sube el gasto o baja el impuesto (18 × 14)
  "........kk........",
  ".......kbbk.......",
  ".....kkkkkkkk.....",
  "....kwwwwwwwwk....",
  "...kwwbbwwbbwwk...",
  "...kwwkwwwwkwwkkk.",
  "kk.kwwwwwwwwwwk.k.",
  "kwkkwwwkkkkwwwk.k.",
  ".kwwwwwwwwwwwwkk..",
  "..kwbbwwbbwwbbk...",
  "...kwwwwwwwwwk....",
  "....kwwwwwwwk.....",
  "....kkkkkkkkk.....",
  ".....kbbbbbbk.....",
];
const P_TETERA = { k: "#1e2230", w: "#f2f0ea", b: "#3a6ab0" };

const CABINA = [    // la cabina roja: confunde lo que CORRE la IS con lo que la ECHA (18 × 14)
  "......kkkkkk......",
  ".....krrrrrrk.....",
  "....krrrrrrrrk....",
  "....kkkkkkkkkk....",
  "....krwwwwwwrk....",
  "....kkkkkkkkkk....",
  "....krvvrrvvrk....",
  "....krvkrrvkrk....",
  "....krvvrrvvrk....",
  "....krrrrrrrrk....",
  "....krrkkkkrrk....",
  "....krrrrrrrrk....",
  "...kkkkkkkkkkkk...",
  "...kddddddddddk...",
];
const P_CABINA = { k: "#1e1414", r: "#c8262a", w: "#f4efe4", v: "#bfe0f0", d: "#5a3a3a" };

const BUZON = [    // el buzón: manda la LM de bajada, cuando más producto pide más dinero y sube la tasa (18 × 14)
  "......kkkkkk......",
  ".....kddddddk.....",
  "....kddddddddk....",
  "....kkkkkkkkkk....",
  ".....krrrrrrk.....",
  ".....kwkrrkwk.....",
  ".....krrrrrrk.....",
  ".....kkkkkkkk.....",
  ".....krrrrrrk.....",
  ".....kryyyyrk.....",
  ".....krrrrrrk.....",
  ".....krrrrrrk.....",
  "....kkkkkkkkkk....",
  "....kddddddddk....",
];
const P_BUZON = { k: "#1e1414", d: "#8a1a1e", r: "#d0302c", w: "#ffffff", y: "#e8b43c" };

const TAXINEGRO = [    // el taxi negro: maneja al revés y corre la LM para el lado equivocado cuando sube πᵉ (18 × 14)
  "..................",
  "..................",
  "..................",
  "......kkkkkk......",
  ".....knnyynnk.....",
  "....knvvnnvvnk....",
  "...knnvvnnvvnnk...",
  ".kknnnnnnnnnnnnkk.",
  "kfnnwknnnnnnwknnnk",
  "knnnnnkkkknnnnnnrk",
  "kgggnnnnnnnnnngggk",
  ".knnk........knnk.",
  ".kggk........kggk.",
  "..kk..........kk..",
];
const P_TAXINEGRO = { k: "#0c0c10", n: "#2e2e3a", v: "#9fc4d8", y: "#f2d24a", f: "#fff2b0", w: "#ffffff", g: "#9a9a92", r: "#c0392b" };

const GUARDIA = [    // el guardia del palacio: no ve que fuera de la curva sobra o falta algo (18 × 14)
  ".......kkkk.......",
  "......knnnnk......",
  ".....knnnnnnk.....",
  ".....knnnnnnk.....",
  ".....knnnnnnk.....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppkkppk.....",
  "....kkrrrrrrkk....",
  "...krrryyyyrrrk...",
  "...krrrryyrrrrk...",
  "....kwwwwwwwwk....",
  "....knnnkknnnk....",
  "....kkkk..kkkk....",
];
const P_GUARDIA = { k: "#141418", n: "#2a2a36", p: "#e8b896", r: "#c8262a", y: "#e8b43c", w: "#f4f2ea" };

const RELOJ = [    // jefe: el reloj de la torre, con la IS y la LM de agujas cruzándose al centro (18 × 17)
  "........kk........",
  ".......kook.......",
  "......kooook......",
  ".....kssssssk.....",
  "....kssssssssk....",
  "...kkkkkkkkkkkk...",
  "...kowwwwwwwwok...",
  "..kowbwwwwwwrwok..",
  "..kowwbwwwwrwwok..",
  "..kowwwbwwrwwwok..",
  "..kowwwwkkwwwwok..",
  "..kowwwrwwbwwwok..",
  "..kowwrwwwwbwwok..",
  "...kowwwwwwwwok...",
  "...kkkkkkkkkkkk...",
  "...kssksssskssk...",
  "..kssssssssssssk..",
];
const P_RELOJ = { k: "#1a1612", o: "#d8a43c", s: "#b8a07a", w: "#f4ecd8", b: "#2f6ab8", r: "#c8262a" };

const DOSPISOS = [    // el bus rojo de dos pisos, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kyyyyyyyyyyyyyyyyyyyyyyyyyyyyk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kfrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "...knnnk...............knnnk....",
  "...kngnk...............kngnk....",
  "....kkk.................kkk.....",
];
const P_DOSPISOS = { k: "#1a1210", r: "#d02a26", v: "#bfe0f0", y: "#e8c84a", f: "#fff2b0", n: "#2a2620", g: "#9a9a92" };

const KOINOBORI = [    // la carpa: cree que el BCR puede inyectar dinero para siempre, aunque la tasa ya no baje más (18 × 12)
  "..................",
  "....iiiiiiiiii....",
  "..iiiiiiiiiiiiii..",
  ".iikiiiiiiiiiiiii.",
  "iiokiiiiiiiiiiiiii",
  "iiiiiiiiiiiiiiiiii",
  "iiokiiiiiiiiiiiiii",
  ".iikiiiiiiiiiiiii.",
  "..iiiiiiiiiiiiii..",
  "....iiiiiiiiii....",
  "..................",
  "..................",
];
const P_KOINOBORI = { i: "#2b3f7a", k: "#141a2e", o: "#e0b24a" };

const ABANICO = [      // el abanico: cree que si la demanda de dinero no reacciona a la tasa, la LM se acuesta (18 × 13)
  "..................",
  ".....oooooooo.....",
  "...oooooooooooo...",
  "..oookoookoookoo..",
  ".oookoookoookoooo.",
  "ooookoookoookooooo",
  "ooookoookoookooooo",
  ".oookoookoookoooo.",
  "..oookoookoookoo..",
  "...oooooooooooo...",
  ".....kkkkkkkk.....",
  ".......kkkk.......",
  "..................",
];
const P_ABANICO = { o: "#d9a93c", k: "#3a2a1c" };

const DARUMA = [       // el daruma: mira el mercado de dinero para saber si la IS es parada o echada (14 × 15)
  "..............",
  "....iiiiii....",
  "..iiiiiiiiii..",
  ".iiiiiiiiiiii.",
  ".iiwwiiiiwwii.",
  ".iwwkwiiwwwwi.",
  ".iiwwiiiiwwii.",
  ".iiiiikkiiiii.",
  ".iiiikkkkiiii.",
  "iiiiiiiiiiiiii",
  "iiiiiiiiiiiiii",
  ".iiiiiiiiiiii.",
  "..iiiiiiiiii..",
  "....iiiiii....",
  "..............",
];
const P_DARUMA = { i: "#2b3f7a", w: "#f2efe4", k: "#141a2e" };

const LINTERNA = [     // la linterna: no sabe en qué país la IS es más echada (14 x 15)
  "..............",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  ".kkkkkkkkkkkk.",
  "....kkkkkk....",
  "...kggggggk...",
  "..kkgyyyygkk..",
  "..kkgyyyygkk..",
  "...kggggggk...",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  ".kkkkkkkkkkkk.",
  "..............",
];
const P_LINTERNA = { k: "#4a4e48", g: "#2a2e2a", y: "#f0d08a" };

const ROBOT = [        // el robot: aplica la política a la curva equivocada (16 × 16)
  "................",
  "......kkkk......",
  ".....kkkkkk.....",
  "....kkkkkkkk....",
  "....kooookoo....",
  "....kkkkkkkk....",
  "...kkkkkkkkkk...",
  "..kkkkkkkkkkkk..",
  "..kkkoookkkkkk..",
  "..kkkoookkkkkk..",
  "..kkkkkkkkkkkk..",
  "...kkkkkkkkkk...",
  "....kkk..kkk....",
  "....kkk..kkk....",
  "...kkkk..kkkk...",
  "................",
];
const P_ROBOT = { k: "#38424e", o: "#e0b24a" };

const GRABADOR = [     // jefe: el banquero de la década perdida, que junta crowding out, inseguridad y curvas paradas (18 × 17)
  "......kkkkkk......",
  ".....kkkkkkkk.....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....iiiiiiiiii....",
  "...iiiiiiiiiiii...",
  "..siiiiiiiiiiiis..",
  "..siiwwwwwwiiiis..",
  "...iiwwwwwwiiii...",
  "....iiwwwwiiii....",
  "....iiiiiiiiii....",
  "....iiii..iiii....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_GRABADOR = { k: "#141a2e", s: "#d9a273", i: "#2b3f7a", w: "#e8e2cc", m: "#8a3a2e", j: "#2a2d33" };

const SHINKANSEN = [   // el tren bala, que es la salida del distrito (32 × 12)
  "................................",
  "......wwwwwwwwwwwwwwwwwwwwwww...",
  "....wwwwwwwwwwwwwwwwwwwwwwwwww..",
  "..wwwwwwwwwwwwwwwwwwwwwwwwwwwww.",
  ".wwwbbbbwwwwbbbbwwwwbbbbwwwwwwww",
  "wwwwbbbbwwwwbbbbwwwwbbbbwwwwwwww",
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  "wwwaaaaaaaaaaaaaaaaaaaaaaaaaawww",
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "...kk..kk............kk..kk.....",
  "................................",
];
const P_SHINKANSEN = { w: "#eef0f2", b: "#2b3f7a", a: "#2f6bb8", k: "#2a2e36" };

const ALIEN = [    // el marciano: cree que la colonia pone su propia tasa, cuando la manda la Tierra (18 × 14)
  "....k........k....",
  ".....k......k.....",
  "......kggggggk....",
  "....kggggggggggk..",
  "...kgggwwggwwgggk.",
  "...kggwkkggkkwggk.",
  "...kgggwwggwwgggk.",
  "....kggggggggggk..",
  ".....kgggkkgggk...",
  "......kggggggk....",
  "....kkgggggggkk...",
  "...kgk.kgggk.kgk..",
  "...kk..kg.gk..kk..",
  ".......kk.kk......",
];
const P_ALIEN = { k: "#14201a", g: "#6ad06a", w: "#f4f8f0" };

const OVNI = [    // el ovni: no sabe qué es devaluar y qué es depreciar (18 × 14)
  "..................",
  "......kkkkkk......",
  ".....kccccccck....",
  "....kcwccccccck...",
  "....kccccccccck...",
  "..kkkkkkkkkkkkkkk.",
  ".kmmmmmmmmmmmmmmmk",
  "kmmymmmymmmymmmymk",
  ".kmmmmmmmmmmmmmmk.",
  "..kkkkkkkkkkkkkk..",
  "....k..k..k..k....",
  "...yy.yy..yy.yy...",
  "..................",
  "..................",
];
const P_OVNI = { k: "#141420", c: "#9fe0f0", w: "#ffffff", m: "#8a92a6", y: "#f2d24a" };

const ASTRONAUTA = [    // el astronauta: cree que el tipo de cambio real no tiene nada que ver con las exportaciones (18 × 14)
  "......kkkkkk......",
  ".....kwwwwwwk.....",
  "....kwwkkkkwwk....",
  "....kwkoooobkk....",
  "....kwkoooobwk....",
  "....kwwkkkkwwk....",
  ".....kwwwwwwk.....",
  "...kkwwwrrwwwkk...",
  "..kwwkwwrrwwkwwk..",
  "..kwk.kwwwwwk.kwk.",
  "..kk..kwwwwwk..kk.",
  "......kwwkwwk.....",
  "......kwwkwwk.....",
  ".....kkkk.kkkk....",
];
const P_ASTRONAUTA = { k: "#1a1a22", w: "#eef0f4", o: "#f0a83c", b: "#ffe2a8", r: "#c0392b" };

const SATELITE = [    // el satélite: cree que el BCR puede vender dólares para siempre (18 × 14)
  "..................",
  "kkkkk........kkkkk",
  "kbbbk........kbbbk",
  "kbbbk...kk...kbbbk",
  "kbbbkkkkmmkkkkbbbk",
  "kbbbk..kmmk..kbbbk",
  "kbbbk..kmmk..kbbbk",
  "kkkkk..kmmk..kkkkk",
  "........kk........",
  ".......k..k.......",
  "......k....k......",
  ".....ky....yk.....",
  "..................",
  "..................",
];
const P_SATELITE = { k: "#141420", b: "#3a6ab0", m: "#c6ccd6", y: "#f2d24a" };

const METEORITO = [    // el meteorito: cree que con tipo de cambio fijo la política fiscal no sirve (18 × 14)
  "..................",
  "..o...............",
  "...oo....kkkkk....",
  "....ooo.kmmmmmk...",
  ".....oookmdmmmmk..",
  "......okmmmmdmmmk.",
  ".......kmwkmmwkmk.",
  ".......kmmmmmmmmk.",
  ".......kmdmkkmmdk.",
  "........kmmmmmmk..",
  ".........kmmdmk...",
  "..........kkkk....",
  "..................",
  "..................",
];
const P_METEORITO = { k: "#1a1410", m: "#8a5a3a", d: "#5a3a26", o: "#f0a83c", w: "#ffffff" };

const ROBOTIN = [    // el robotín: cree que si suben los precios se corre la DA (18 × 14)
  "........kk........",
  "........kr........",
  "....kkkkkkkkkk....",
  "....kmmmmmmmmk....",
  "....kmcckmcckk....",
  "....kmmmmmmmmk....",
  "....kmkkkkkkmk....",
  "....kkkkkkkkkk....",
  "..kkkmmmmmmmmkkk..",
  "..kmkmyymmyymkmk..",
  "..kmkmmmmmmmmkmk..",
  "....kmmmmmmmmk....",
  "....kmk....kmk....",
  "...kkkk....kkkk...",
];
const P_ROBOTIN = { k: "#141420", m: "#a8b2c2", c: "#5ae0f0", r: "#e83a3a", y: "#f2d24a" };

const EMPERADOR = [    // jefe: el emperador de la Tierra, que sube la tasa y arrastra a toda la galaxia (18 × 17)
  "....y..y..y..y....",
  "....yyyyyyyyyy....",
  "....yryyyryyyy....",
  "....kkkkkkkkkk....",
  "...kppppppppppk...",
  "...kpkkppppkkpk...",
  "...kpwkppppwkpk...",
  "...kppppppppppk...",
  "....kpppkkpppk....",
  ".....kppppppk.....",
  "...kkvvvvvvvvkk...",
  "..kvvvvyyyyvvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kpvvvvvyyvvvvvpk.",
  ".kpkvvvvvvvvvvkpk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_EMPERADOR = { k: "#14101a", y: "#f2c84a", r: "#e83a5a", p: "#8ad0a0", w: "#ffffff", v: "#6a3ab0" };

const NAVE = [    // la nave, que es el vehículo de salida del planeta (32 × 16)
  "................................",
  "................................",
  "..........kkkkkk................",
  ".........kccccccck..............",
  "........kcwccccccck.............",
  ".kkkkkkkkkkkkkkkkkkkkkkkkk......",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmkk....",
  "kmrrmmmmmmmmmmmmmmmmmmmmmmmmkk..",
  "kmmmmmyymmmyymmmyymmmyymmmmmmmk.",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmmmmkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kmmk..........kmmk..........",
  "...kmmmmk........kmmmmk.........",
  "..oooooooo......oooooooo........",
  "...oyyyyo........oyyyyo.........",
  "....oooo..........oooo..........",
];
const P_NAVE = { k: "#141420", m: "#c6ccd6", c: "#9fe0f0", w: "#ffffff", r: "#c0392b", y: "#f2d24a", o: "#f0a83c" };

const ANILLO = [    // el anillo: cree que los precios solo mueven la LM, como en economía cerrada (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kkooooookk....",
  "...kooywwooyook...",
  ".kkkooykkooykookkk",
  "kppkoooooooookpppk",
  "kpppkkkkkkkkkkpppk",
  ".kkppppppppppppkk.",
  "...kkkooooooookk..",
  "....kooookkoook...",
  ".....kooooooook...",
  "......kkkkkkkk....",
  "..................",
  "..................",
];
const P_ANILLO = { k: "#1a1420", o: "#e8b86a", y: "#fff2c0", w: "#ffffff", p: "#c49a5a" };

const SONDA = [    // la sonda: cree que la FED no mueve la MC (18 × 14)
  "........kk........",
  "........kr........",
  ".......kkkk.......",
  "......kmmmmk......",
  "..kkkkmmccmmkkkk..",
  "..kbbkmmccmmkbbk..",
  "..kbbkmmmmmmkbbk..",
  "..kkkkmmmmmmkkkk..",
  "......kmmmmk......",
  ".......kmmk.......",
  "......kk..kk......",
  ".....ky....yk.....",
  "..................",
  "..................",
];
const P_SONDA = { k: "#141420", r: "#ff4a4a", m: "#c6ccd6", c: "#5ae0f0", b: "#e8a83a", y: "#f2d24a" };

const ASTEROIDE = [    // el asteroide: cree que si la tasa sube el bono vale más (18 × 14)
  "..................",
  ".......kkkkk......",
  ".....kkgggggkk....",
  "....kgggdggggk....",
  "...kggwkggwkggk...",
  "...kgggggggggdk...",
  "..kgdgggkkgggggk..",
  "..kggggggggdgggk..",
  "...kgggdgggggggk..",
  "...kgggggggdggk...",
  "....kkgggggggk....",
  "......kkkkkkk.....",
  "..................",
  "..................",
];
const P_ASTEROIDE = { k: "#141418", g: "#8a8a96", d: "#5a5a66", w: "#ffffff" };

const CRISTAL = [    // el cristal de hielo: confunde la brecha recesiva con la inflacionaria (18 × 14)
  "........kk........",
  ".......kcck.......",
  "......kcwcck......",
  ".....kccwccck.....",
  "....kcccccccck....",
  "...kccwkcckwcck...",
  "...kcccccccccck...",
  "....kcccckkccck...",
  ".....kcccccccck...",
  "......kcccccck....",
  ".......kcccck.....",
  "........kcck......",
  ".........kk.......",
  "..................",
];
const P_CRISTAL = { k: "#142030", c: "#9ad8f0", w: "#ffffff" };

const GUSANO = [    // el gusano espacial: cree que la política sirve igual para todo objetivo (18 × 14)
  "..................",
  "..................",
  "............kkkk..",
  "...........kvvvvk.",
  "..........kvwkvwk.",
  "..........kvvvvvk.",
  "..kkkk...kvvvvvk..",
  ".kvvvvk.kvvvvvk...",
  "kvvvvvvkvvvvvk....",
  "kvvkvvvvvvvvk.....",
  ".kvvvvvvvvvk......",
  "..kkvvvvvkk.......",
  "....kkkkk.........",
  "..................",
];
const P_GUSANO = { k: "#14201a", v: "#b06ad0", w: "#ffffff" };

const MEDUSA = [    // la medusa del vacío: cree que la incertidumbre no mueve nada (18 × 14)
  "......kkkkkk......",
  "....kkppppppkk....",
  "...kppwppppwppk...",
  "..kppwkppppwkppk..",
  "..kppppppppppppk..",
  "..kppppkkkkppppk..",
  "...kkkkkkkkkkkk...",
  "...k.p.k.p.k.p.k..",
  "...p.k.p.k.p.k.p..",
  "...k.p.k.p.k.p.k..",
  "...p...p...p...p..",
  "..................",
  "..................",
  "..................",
];
const P_MEDUSA = { k: "#201428", p: "#e870b0", w: "#ffffff" };

const REYSATURNO = [    // jefe: el rey de los anillos, que reparte comentes de examen (18 × 17)
  "....y..y..y..y....",
  "....yyyyyyyyyy....",
  "....ycyyyyyycy....",
  "....kkkkkkkkkk....",
  "...koooooooooook..",
  "...kokkoooookkok..",
  "...kowkoooooowkk..",
  "...koooooooooook..",
  "kkkkkooookkoookkkk",
  "kppppkoooooookpppk",
  ".kkkpppkkkkkpppkk.",
  "...kvvvvvvvvvvk...",
  "..kvvvyyyyyyvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kvvvvvvyyvvvvvvk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_REYSATURNO = { k: "#1a1420", y: "#f2c84a", c: "#5ae0f0", o: "#e8b86a", w: "#ffffff", p: "#c49a5a", v: "#3a5ab0" };


/* ---------------------------------------------------------------
   LOS QUE LE FALTABAN AL CALLAO (14 × 12)
   El Callao tenía tres bichos para siete preguntas, así que tres errores
   distintos compartían cara. Estos cuatro cierran la cuenta. El submarino
   y el chaleco vienen del Callao de Eco 1, que usa este mismísimo puerto:
   el fondo es idéntico byte a byte en los dos repos, así que sus colores
   ya estaban peleados contra él.
   --------------------------------------------------------------- */
const BOYA = [    // la boya: marca dónde termina el territorio que el PBI cuenta (14 × 12)
  ".....kllk.....",
  ".....kmmk.....",
  "....kvvvvk....",
  "....kbbbbk....",
  "....kbbbbk....",
  "...kbbbbbbk...",
  "..kbbbbbbbbk..",
  "..kvvvvvvvvk..",
  "..kvvvvvvvvk..",
  "...kbbbbbbk...",
  "....kbbbbk....",
  ".....kkkk.....",
];
const P_BOYA = { k: "#0b2a1a", b: "#2fc96e", v: "#0e4a2b", m: "#14472e", l: "#ffd84a" };

const MONTACARGAS = [    // el montacargas: levanta la misma carga dos veces y la suma dos veces (14 × 12)
  "........kk....",
  ".......kdbk...",
  "..kkkkkkdbk...",
  ".kbbbbbkdbk...",
  ".kbgggbkdbk...",
  ".kbgggbkdbk...",
  "kbbbbbbbdbk...",
  "kbbbbbbbdbkkk.",
  "kbbbbbbbdbdddk",
  "kbbbbbbbdbdddk",
  "ktttktttkkkkk.",
  ".kkk.kkk......",
];
const P_MONTACARGAS = { k: "#0a2224", b: "#28bdbd", d: "#123a3d", g: "#bcd9ea", t: "#15181d" };

const SUBMARINO = [    // el submarino (el Abtao): suma los empates en vez de tomar una sola alternativa (14 × 12)
  ".......kkk....",
  "......kyyyk...",
  ".....kkykk....",
  "....kyyyyyk...",
  "....kykykyk...",
  "....kyyyyyk...",
  "kkkkhyyyyyhkk.",
  "yyhhhhhhhhhhhk",
  "yyhwwhhhhhhwhk",
  "yydddddddddddk",
  "kkkkdddddddkk.",
  "....kkkkkkk...",
];
const P_SUBMARINO = { k: "#14161c", h: "#2e333c", d: "#1c2026", y: "#d8e04a", w: "#9fd8e8" };

const CHALECO = [    // el chaleco: cree que ganar plata y decidir bien son lo mismo (14 × 12)
  ".koook..koook.",
  ".koook..koook.",
  "kooook..kooook",
  "koooookkoooook",
  "kooooooooooook",
  "kookooooookook",
  "kooooooooooook",
  "kssssssssssssk",
  "kooooooooooook",
  "koooooppoooook",
  "kppppppppppppk",
  ".kkkkkkkkkkkk.",
];
const P_CHALECO = { k: "#20240e", o: "#b4d62e", p: "#7a9418", s: "#3c4a20" };

/* ---------------------------------------------------------------
   REGISTRO Y COCINADO
   --------------------------------------------------------------- */

const P_BALANCIN = { k: "#070f2e", b: "#2b4fd8", a: "#9fb4ff", d: "#0a1f6b" };
const BALANCIN = [    // la balanza comercial: X de un lado, M del otro (14 × 12)
  "..............",
  "..............",
  ".kk...........",
  "kaakkk........",
  "kbbbbbkkk.....",
  "kbbbbbbbbkkkk.",
  ".kkkkbbbbbbbbk",
  ".....kddbbbbbk",
  ".....kddkkkaak",
  ".....kddk..kk.",
  "....kddddk....",
  "....kddddk....",
];

const P_SOBRE = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const SOBRE = [    // el bono: mueve plata, no producción (14 × 12)
  "..............",
  "..kkkkkkkkkk..",
  ".kaaaaaaaaaak.",
  ".kbaaaaaaaabk.",
  ".kbbaaaaaabbk.",
  ".kbbbaaaabbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbddaaddbbk.",
  ".kbbddaaddbbk.",
  ".kbbbbbbbbbbk.",
  "..kkkkkkkkkk..",
];

const P_PLANILLA = { k: "#042a28", b: "#17d1c0", d: "#07554f", v: "#5ce8d6" };
const PLANILLA = [    // los sueldos privados, que no se suman aparte (14 × 12)
  "..kkkddddkkk..",
  ".kbbbddddbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbdbbbbbbbbk.",
  ".kbdvvvvvvbbk.",
  ".kbdbbbbbbbbk.",
  ".kbdvvvvvvbbk.",
  ".kbdbbbbbbbbk.",
  ".kbdvvvvbbbbk.",
  ".kbdbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
];

const P_CAMARA = { k: "#1b0b2e", b: "#8c25f4", l: "#c9a0ff", p: "#f2e9ff" };
const CAMARA = [    // el turista extranjero, que para el Perú es exportación (14 × 12)
  "....kkkkk.....",
  "...kbbbbbkkkk.",
  "..kkbbbbbkpppk",
  ".kbbbbbbbbpppk",
  "kbbbbllllbbbbk",
  "kbbblkkkklbbbk",
  "kbbblkllklbbbk",
  "kbbblkkkklbbbk",
  "kbbblkkkklbbbk",
  "kbbbbllllbbbbk",
  "kbbbbbbbbbbbbk",
  ".kbbbbbbbbbbk.",
];

const P_PASAPORTE = { k: "#070f2e", b: "#2b4fd8", a: "#6f8aff", d: "#0a1f6b" };
const PASAPORTE = [    // el PNF: quién cruza la frontera y para qué lado (14 × 12)
  ".kbbbbbbbbbbk.",
  ".kbddddddddddk",
  ".kbddaaaaddddk",
  ".kbddaaaaddddk",
  ".kbddaaaaddddk",
  ".kbddaaaaddddk",
  ".kbddddddddddk",
  ".kbdaaaaaadddk",
  ".kbddddddddddk",
  ".kbdaaaaaadddk",
  ".kbddddddddddk",
  ".kbbbbbbbbbbk.",
];

const P_SOMBRILLA = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const SOMBRILLA = [    // al PNB le da igual lo que les pase a los extranjeros (14 × 12)
  "...kkbbbbkk...",
  ".kkbbbbbbbbkk.",
  "kbbbaabbaabbbk",
  "kbbbaabbaabbbk",
  "kbbbaabbaabbbk",
  "kddddddddddddk",
  ".kkkkkddkkkkk.",
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
];

const P_ESCOBA = { k: "#042a28", b: "#17d1c0", a: "#5ce8d6", d: "#07554f" };
const ESCOBA = [    // el «− M» no baja el PBI, lo limpia (14 × 12)
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
  ".....kddk.....",
  "....kkddkk....",
  "...kbbbbbbk...",
  "..kkbbbbbbkk..",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  "..kaakaakaak..",
];

const P_CHANCHITO = { k: "#1b0b2e", b: "#8c25f4", a: "#c9a0ff", d: "#4a0e8f" };
const CHANCHITO = [    // el final de la escalera: lo que queda en el bolsillo (14 × 12)
  "......kkk.....",
  "...kkkaaakk...",
  "..kbbkaaabbk..",
  ".kbbbbbbbbbbk.",
  "kkbbbbbbbbbbk.",
  "ddbbkkbbbbbbk.",
  "ddbbkkbbbbbbk.",
  "kbbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  "..kddkkkkddk..",
  "..kddk..kddk..",
];
const DEFINICIONES = {
  jose_quieto:  [JOSE_QUIETO, P_JOSE],
  jose_paso_a:  [JOSE_PASO_A, P_JOSE],
  jose_paso_b:  [JOSE_PASO_B, P_JOSE],
  jose_salta:   [JOSE_SALTA, P_JOSE],
  gaviota:      [GAVIOTA, P_GAVIOTA],
  ancla:        [ANCLA, P_ANCLA],
  contenedor:   [CONTENEDOR, P_CONTE],
  pulpo:        [PULPO, P_PULPO],
  boya:         [BOYA, P_BOYA],
  montacargas:  [MONTACARGAS, P_MONTACARGAS],
  submarino:    [SUBMARINO, P_SUBMARINO],
  chaleco:      [CHALECO, P_CHALECO],
  paloma:       [PALOMA, P_PALOMA],
  cometa:       [COMETA, P_COMETA],
  cono:         [CONO, P_CONO],
  pasaporte:    [PASAPORTE, P_PASAPORTE],
  sombrilla:    [SOMBRILLA, P_SOMBRILLA],
  escoba:       [ESCOBA, P_ESCOBA],
  chanchito:    [CHANCHITO, P_CHANCHITO],
  balancin:     [BALANCIN, P_BALANCIN],
  sobre:        [SOBRE, P_SOBRE],
  planilla:     [PLANILLA, P_PLANILLA],
  camara:       [CAMARA, P_CAMARA],
  combi:        [COMBI, P_COMBI],
  moneda_a:     [MONEDA_A, P_OBJ],
  moneda_b:     [MONEDA_B, P_OBJ],
  bloque:       [BLOQUE, P_OBJ],
  bloque_usado: [BLOQUE_USADO, P_OBJ],
  resorte:      [RESORTE, P_RESORTE],
  glaciar:      [GLACIAR, P_GLACIAR],
  compuerta:    [COMPUERTA, P_COMPUERTA],
  canal:        [CANAL, P_CANAL],
  puya:         [PUYA, P_PUYA],
  condor:       [CONDOR, P_CONDOR],
  guardian:     [GUARDIAN, P_GUARDIAN],
  cambista:     [CAMBISTA, P_CAMBISTA],
  billete:      [BILLETE, P_BILLETE],
  kingkong:     [KINGKONG, P_KINGKONG],
  tumi:         [TUMI, P_TUMI],
  gallinazo:    [GALLINAZO, P_GALLINAZO],
  curandero:    [CURANDERO, P_CURANDERO],
  vale:         [VALE, P_VALE],
  azogue:       [AZOGUE, P_AZOGUE],
  socavon:      [SOCAVON, P_SOCAVON],
  suela:        [SUELA, P_SUELA],
  murcielago:   [MURCIELAGO, P_MURCIELAGO],
  azoguero:     [AZOGUERO, P_AZOGUERO],
  riel:         [RIEL, P_RIEL],
  chimenea:     [CHIMENEA, P_CHIMENEA],
  aguja:        [AGUJA, P_AGUJA],
  vagon:        [VAGON, P_VAGON],
  humo:         [HUMO, P_HUMO],
  maquinista:   [MAQUINISTA, P_MAQUINISTA],
  pua:          [PUA, P_OBJ],
  bandera:      [BANDERA, P_OBJ],
  meta:         [META, P_OBJ],
  item_vida:    [ITEM_VIDA, P_OBJ],
  item_estrella:[ITEM_ESTRELLA, P_OBJ],
  item_ceviche: [ITEM_CEVICHE, P_OBJ],
  item_rayo:    [ITEM_RAYO, P_OBJ],
  item_foco:    [ITEM_FOCO, P_OBJ],
  bus:          [BUS, P_BUS],
  mototaxi:     [MOTOTAXI, P_MOTO],
  limosina:     [LIMOSINA, P_LIMO],
  taxi:         [TAXI, P_TAXI],
  cuy:          [CUY, P_CUY],
  farol:        [FAROL, P_FAROL],
  torito:       [TORITO, P_TORITO],
  flor:         [FLOR, P_FLOR],
  banca:        [BANCA, P_BANCA],
  ardilla:      [ARDILLA, P_ARDILLA],
  monumento:    [MONUMENTO, P_MONUMENTO],
  globo:        [GLOBO, P_GLOBO],
  diana:        [DIANA, P_DIANA],
  algodon:      [ALGODON, P_ALGODON],
  payaso:       [PAYASO, P_PAYASO],
  maletin:      [MALETIN, P_MALETIN],
  corbata:      [CORBATA, P_CORBATA],
  cafe:         [CAFE, P_CAFE],
  ejecutivo:    [EJECUTIVO, P_EJECUTIVO],
  parapente:    [PARAPENTE, P_PARAPENTE],
  tabla:        [TABLA, P_TABLA],
  cangrejo:     [CANGREJO, P_CANGREJO],
  gato:         [GATO, P_GATO],
  guitarra:     [GUITARRA, P_GUITARRA],
  aerosol:      [AEROSOL, P_AEROSOL],
  cajon:        [CAJON, P_CAJON],
  bohemio:      [BOHEMIO, P_BOHEMIO],
  bote:         [BOTE, P_BOTE],
  red:          [RED, P_RED],
  pelicano:     [PELICANO, P_PELICANO],
  pescador:     [PESCADOR, P_PESCADOR],
  fajo:         [FAJO, P_FAJO],
  sello:        [SELLO, P_SELLO],
  bono:         [BONO, P_BONO],
  banquero:     [BANQUERO, P_BANQUERO],
  jaba:         [JABA, P_JABA],
  balanza:      [BALANZA, P_BALANZA],
  saco:         [SACO, P_SACO],
  camion:       [CAMION, P_CAMION],
  expediente:   [EXPEDIENTE, P_EXPEDIENTE],
  bicicleta:    [BICICLETA, P_BICICLETA],
  candado:      [CANDADO, P_CANDADO],
  ministro:     [MINISTRO, P_MINISTRO],
  brujula:      [BRUJULA, P_BRUJULA],
  vela:         [VELA, P_VELA],
  caracola:     [CARACOLA, P_CARACOLA],
  capitan:      [CAPITAN, P_CAPITAN],
  pizarra:      [PIZARRA, P_PIZARRA],
  canasta:      [CANASTA, P_CANASTA],
  palta:        [PALTA, P_PALTA],
  caserita:     [CASERITA, P_CASERITA],
  maleta:       [MALETA, P_MALETA],
  letrero:      [LETRERO, P_LETRERO],
  timon:        [TIMON, P_TIMON],
  chofer:       [CHOFER, P_CHOFER],
  tanque:       [TANQUE, P_TANQUE],
  valvula:      [VALVULA, P_VALVULA],
  barril:       [BARRIL, P_BARRIL],
  ingeniero:    [INGENIERO, P_INGENIERO],
  chakana:      [CHAKANA, P_CHAKANA],
  piedra:       [PIEDRA, P_PIEDRA],
  qero:         [QERO, P_QERO],
  guia:         [GUIA, P_GUIA],
  lingote:      [LINGOTE, P_LINGOTE],
  ventanilla:   [VENTANILLA, P_VENTANILLA],
  sombrero:     [SOMBRERO, P_SOMBRERO],
  tesorero:     [TESORERO, P_TESORERO],
  telar:        [TELAR, P_TELAR],
  lanzadera:    [LANZADERA, P_LANZADERA],
  capataz:      [CAPATAZ, P_CAPATAZ],
  franco:       [FRANCO, P_FRANCO],
  pancarta:     [PANCARTA, P_PANCARTA],
  sedero:       [SEDERO, P_SEDERO],
  funicular:    [FUNICULAR, P_FUNICULAR],
  mochila:      [MOCHILA, P_MOCHILA],
  esquiladora:  [ESQUILADORA, P_ESQUILADORA],
  oveja:        [OVEJA, P_OVEJA],
  tope:         [TOPE, P_TOPE],
  kiwi:         [KIWI, P_KIWI],
  arbitro:      [ARBITRO, P_ARBITRO],
  catamaran:    [CATAMARAN, P_CATAMARAN],
  valija:       [VALIJA, P_VALIJA],
  recibo:       [RECIBO, P_RECIBO],
  molinete:     [MOLINETE, P_MOLINETE],
  changuito:    [CHANGUITO, P_CHANGUITO],
  bandoneon:    [BANDONEON, P_BANDONEON],
  gancho:       [GANCHO, P_GANCHO],
  oficial:      [OFICIAL, P_OFICIAL],
  colectivo:    [COLECTIVO, P_COLECTIVO],
  pinguino:     [PINGUINO, P_PINGUINO],
  vuvuzela:     [VUVUZELA, P_VUVUZELA],
  casco:        [CASCO, P_CASCO],
  protea:       [PROTEA, P_PROTEA],
  cabria:       [CABRIA, P_CABRIA],
  rand:         [RAND, P_RAND],
  estadistico:  [ESTADISTICO, P_ESTADISTICO],
  teleferico:   [TELEFERICO, P_TELEFERICO],
  horno:        [HORNO, P_HORNO],
  giraldillo:   [GIRALDILLO, P_GIRALDILLO],
  caseta:       [CASETA, P_CASETA],
  andamio:      [ANDAMIO, P_ANDAMIO],
  naranja:      [NARANJA, P_NARANJA],
  peineta:      [PEINETA, P_PEINETA],
  aparejador:   [APAREJADOR, P_APAREJADOR],
  tranvia:      [TRANVIA, P_TRANVIA],
  ginseng:      [GINSENG, P_GINSENG],
  tambor:       [TAMBOR, P_TAMBOR],
  bandeja:      [BANDEJA, P_BANDEJA],
  poste:        [POSTE, P_POSTE],
  grua:         [GRUA, P_GRUA],
  engranaje:    [ENGRANAJE, P_ENGRANAJE],
  chaebol:      [CHAEBOL, P_CHAEBOL],
  ktx:          [KTX, P_KTX],
  pizza:        [PIZZA, P_PIZZA],
  vespa:        [VESPA, P_VESPA],
  torre:        [TORRE, P_TORRE],
  gelato:       [GELATO, P_GELATO],
  espresso:     [ESPRESSO, P_ESPRESSO],
  coliseo:      [COLISEO, P_COLISEO],
  nonno:        [NONNO, P_NONNO],
  cinquecento:  [CINQUECENTO, P_CINQUECENTO],
  hamburguesa:  [HAMBURGUESA, P_HAMBURGUESA],
  carrito:      [CARRITO, P_CARRITO],
  beisbol:      [BEISBOL, P_BEISBOL],
  cohete:       [COHETE, P_COHETE],
  dolar:        [DOLAR, P_DOLAR],
  fichador:     [FICHADOR, P_FICHADOR],
  aguila:       [AGUILA, P_AGUILA],
  busamarillo:  [BUSAMARILLO, P_BUSAMARILLO],
  samovar:      [SAMOVAR, P_SAMOVAR],
  oso:          [OSO, P_OSO],
  matrioshka:   [MATRIOSHKA, P_MATRIOSHKA],
  termometro:   [TERMOMETRO, P_TERMOMETRO],
  ajedrez:      [AJEDREZ, P_AJEDREZ],
  sputnik:      [SPUTNIK, P_SPUTNIK],
  zar:          [ZAR, P_ZAR],
  troika:       [TROIKA, P_TROIKA],
  aerostato:    [AEROSTATO, P_AEROSTATO],
  alfombra:     [ALFOMBRA, P_ALFOMBRA],
  lampara:      [LAMPARA, P_LAMPARA],
  romana:       [ROMANA, P_ROMANA],
  derviche:     [DERVICHE, P_DERVICHE],
  vaso:         [VASO, P_VASO],
  sultan:       [SULTAN, P_SULTAN],
  ferry:        [FERRY, P_FERRY],
  rickshaw:     [RICKSHAW, P_RICKSHAW],
  elefante:     [ELEFANTE, P_ELEFANTE],
  vaca:         [VACA, P_VACA],
  barrilete:    [BARRILETE, P_BARRILETE],
  samosa:       [SAMOSA, P_SAMOSA],
  colador:      [COLADOR, P_COLADOR],
  maharaja:     [MAHARAJA, P_MAHARAJA],
  tren:         [TREN, P_TREN],
  paraguas:     [PARAGUAS, P_PARAGUAS],
  tetera:       [TETERA, P_TETERA],
  cabina:       [CABINA, P_CABINA],
  buzon:        [BUZON, P_BUZON],
  taxinegro:    [TAXINEGRO, P_TAXINEGRO],
  guardia:      [GUARDIA, P_GUARDIA],
  reloj:        [RELOJ, P_RELOJ],
  dospisos:     [DOSPISOS, P_DOSPISOS],
  koinobori:    [KOINOBORI, P_KOINOBORI],
  abanico:      [ABANICO, P_ABANICO],
  daruma:       [DARUMA, P_DARUMA],
  linterna:     [LINTERNA, P_LINTERNA],
  robot:        [ROBOT, P_ROBOT],
  grabador:     [GRABADOR, P_GRABADOR],
  shinkansen:   [SHINKANSEN, P_SHINKANSEN],
  alien:        [ALIEN, P_ALIEN],
  ovni:         [OVNI, P_OVNI],
  astronauta:   [ASTRONAUTA, P_ASTRONAUTA],
  satelite:     [SATELITE, P_SATELITE],
  meteorito:    [METEORITO, P_METEORITO],
  robotin:      [ROBOTIN, P_ROBOTIN],
  emperador:    [EMPERADOR, P_EMPERADOR],
  nave:         [NAVE, P_NAVE],
  anillo:       [ANILLO, P_ANILLO],
  sonda:        [SONDA, P_SONDA],
  asteroide:    [ASTEROIDE, P_ASTEROIDE],
  cristal:      [CRISTAL, P_CRISTAL],
  gusano:       [GUSANO, P_GUSANO],
  medusa:       [MEDUSA, P_MEDUSA],
  reysaturno:   [REYSATURNO, P_REYSATURNO],
};

const cocidos = {};   // nombre -> { canvas, ancho, alto } (ya escalados)
const espejos = {};   // versiones volteadas horizontalmente

/** Pinta una definición en un lienzo fuera de pantalla. */
function cocinar(filas, paleta, escala) {
  const ancho = filas[0].length, alto = filas.length;
  const c = document.createElement("canvas");
  c.width = ancho * escala; c.height = alto * escala;
  const g = c.getContext("2d");
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < filas[y].length; x++) {
      const color = paleta[filas[y][x]];
      if (!color) continue;                    // "." o letra no definida = transparente
      g.fillStyle = color;
      g.fillRect(x * escala, y * escala, escala, escala);
    }
  }
  return { canvas: c, ancho: c.width, alto: c.height };
}

function voltear(sprite) {
  const c = document.createElement("canvas");
  c.width = sprite.ancho; c.height = sprite.alto;
  const g = c.getContext("2d");
  g.translate(sprite.ancho, 0); g.scale(-1, 1);
  g.drawImage(sprite.canvas, 0, 0);
  return { canvas: c, ancho: c.width, alto: c.height };
}

/** Cocina todos los sprites. Devuelve la lista de problemas encontrados (vacía si todo bien). */
export function prepararSprites(escala = 2) {
  const problemas = [];
  for (const [nombre, [filas, paleta]] of Object.entries(DEFINICIONES)) {
    const ancho = filas[0].length;
    filas.forEach((f, i) => {
      if (f.length !== ancho) problemas.push(`${nombre}: la fila ${i} mide ${f.length} y debería medir ${ancho}`);
    });
    cocidos[nombre] = cocinar(filas, paleta, escala);
    espejos[nombre] = voltear(cocidos[nombre]);
  }
  return problemas;
}

/**
 * Dibuja un sprite con su esquina superior izquierda en (x, y).
 * Con `escala` se puede agrandar (por ejemplo, José en modo grande).
 */
export function pintar(ctx, nombre, x, y, mirandoIzquierda = false, escala = 1) {
  const s = (mirandoIzquierda ? espejos : cocidos)[nombre];
  if (!s) return;
  if (escala === 1) {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y));
  } else {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y),
      Math.round(s.ancho * escala), Math.round(s.alto * escala));
  }
}

/** Tamaño ya escalado de un sprite, útil para centrarlo sobre una caja. */
export function medida(nombre) {
  const s = cocidos[nombre];
  return s ? { ancho: s.ancho, alto: s.alto } : { ancho: 0, alto: 0 };
}

/** Copia de un sprite en un canvas suelto (para mostrarlo dentro del HTML). */
export function miniatura(nombre, escala = 3) {
  const [filas, paleta] = DEFINICIONES[nombre] || DEFINICIONES.gaviota;
  return cocinar(filas, paleta, escala).canvas;
}
