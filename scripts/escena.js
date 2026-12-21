/**
 * escena.js — las partes cinematográficas del juego.
 *
 *  - introJefe(): viñetas estilo manga antes de pelear con el jefe del distrito.
 *  - animarPortada(): la escena que corre sola en la pantalla de inicio.
 *  - galeriaPersonajes(): las tarjetas con los bichos que el alumno va a encontrar.
 *
 * Nada de esto afecta a la lógica del juego: si se quita, el juego sigue andando.
 */
import { pintar, miniatura, medida } from "./sprites.js";
import { Audio } from "./audio.js";

/* ==============================================================
   1. VIÑETAS DEL JEFE
   ============================================================== */
const capa = document.getElementById("manga");

export function introJefe({ nombre, sprite, distrito, retos }, alTerminar) {
  let cerrado = false;
  const cerrar = () => {
    if (cerrado) return;
    cerrado = true;
    capa.classList.remove("visible");
    capa.hidden = true;
    capa.innerHTML = "";
    clearTimeout(temporizador);
    alTerminar();
  };

  capa.innerHTML = `
    <div class="manga-tiras">
      <div class="vineta v1">
        <div class="lineas"></div>
        <span class="texto">Algo grande se mueve al final de ${distrito}…</span>
      </div>
      <div class="vineta v2">
        <div class="lineas rapidas"></div>
        <span class="retrato" id="manga-jefe"></span>
        <span class="nombre">${nombre}</span>
      </div>
      <div class="vineta v3">
        <span class="retrato chico" id="manga-jose"></span>
        <span class="texto">«${retos} preguntas y cae.»</span>
      </div>
      <div class="estampa">¡A PELEAR!</div>
    </div>
    <button class="saltar">Saltar ▸</button>`;

  capa.querySelector("#manga-jefe").appendChild(miniatura(sprite, 5));
  capa.querySelector("#manga-jose").appendChild(miniatura("jose_quieto", 5));
  capa.hidden = false;
  setTimeout(() => capa.classList.add("visible"), 16);   // deja que aplique la transición

  // golpes de sonido acompañando cada viñeta
  [0, 550, 1100].forEach((ms, i) => setTimeout(() => Audio.tono(160 + i * 90, 0.18, "square", 0.05), ms));
  setTimeout(() => Audio.golpe(), 1750);

  capa.addEventListener("click", cerrar, { once: true });
  const temporizador = setTimeout(cerrar, 2900);
}

/* ==============================================================
   2. ESCENA ANIMADA DE LA PORTADA
   ============================================================== */
export function animarPortada(lienzo) {
  const ctx = lienzo.getContext("2d");
  const A = lienzo.width, H = lienzo.height;
  const SUELO = H - 26;
  let t = 0, corriendo = true;

  // objetos que cruzan la escena
  const monedas = [0, 1, 2].map((i) => ({ x: 180 + i * 260, y: SUELO - 74 }));
  const bichos = [
    { x: 320, sprite: "gaviota" },
    { x: 700, sprite: "cono" },
  ];

  function cuadro() {
    if (!corriendo) return;
    t++;
    const desp = t * 1.7;   // la escena se desplaza sola

    // cielo del amanecer
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1b2b52"); g.addColorStop(0.6, "#4a6ea8"); g.addColorStop(1, "#f0b26b");
    ctx.fillStyle = g; ctx.fillRect(0, 0, A, H);

    // cerros y grúas al fondo
    for (let i = 0; i < 8; i++) {
      const x = (i * 190 - (desp * 0.25) % 190 + A + 190) % (A + 380) - 190;
      ctx.fillStyle = "#243b56";
      ctx.fillRect(x + 30, SUELO - 96, 7, 96);
      ctx.fillRect(x + 30, SUELO - 100, 74, 6);
      ctx.fillStyle = "#2f6b8f";
      ctx.fillRect(x + 110, SUELO - 34, 40, 20);
      ctx.fillStyle = "#c14a22";
      ctx.fillRect(x + 110, SUELO - 54, 40, 20);
    }

    // piso
    ctx.fillStyle = "#5d6b78"; ctx.fillRect(0, SUELO, A, H - SUELO);
    ctx.fillStyle = "#8fa3b0"; ctx.fillRect(0, SUELO, A, 5);
    for (let i = 0; i < 30; i++) {
      const x = (i * 61 - desp % 61 + A) % (A + 61) - 30;
      ctx.fillStyle = "rgba(0,0,0,.16)";
      ctx.fillRect(x, SUELO + 12, 9, 5);
    }

    // monedas girando
    monedas.forEach((m, i) => {
      const x = (m.x - desp % (A + 300) + A + 300) % (A + 300) - 60;
      const gira = Math.floor((t + i * 9) / 9) % 4;
      pintar(ctx, gira === 2 ? "moneda_b" : "moneda_a", x, m.y + Math.sin((t + i * 20) / 20) * 3);
    });

    // bichos con su globito
    bichos.forEach((b, i) => {
      const x = (b.x - desp % (A + 400) + A + 400) % (A + 400) - 60;
      const flota = Math.sin((t + i * 30) / 16) * 2;
      pintar(ctx, b.sprite, x, SUELO - 26 + flota, true);
      ctx.fillStyle = "rgba(18,16,42,.85)";
      ctx.fillRect(x + 8, SUELO - 44 + flota, 14, 12);
      ctx.fillStyle = "#ffd166";
      ctx.font = "bold 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("?", x + 15, SUELO - 34 + flota);
      ctx.textAlign = "left";
    });

    // José corriendo en el sitio, con saltitos cada cierto rato
    const cicloSalto = t % 200;
    const salto = cicloSalto < 40 ? -Math.sin((cicloSalto / 40) * Math.PI) * 54 : 0;
    const enAire = salto < -1;
    const sprite = enAire ? "jose_salta" : (Math.floor(t / 6) % 2 ? "jose_paso_a" : "jose_paso_b");
    const m = medida(sprite);
    pintar(ctx, sprite, 96, SUELO - m.alto + salto);

    // garúa
    ctx.strokeStyle = "rgba(200,225,255,.30)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = (i * 137 + t * 2.4) % (A + 40) - 20;
      const y = (i * 71 + t * 7) % H;
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
    }
    ctx.stroke();

    requestAnimationFrame(cuadro);
  }
  cuadro();

  return () => { corriendo = false; };
}

/* ==============================================================
   3. TARJETAS DE PERSONAJES
   ============================================================== */
const FICHAS = [
  { sprite: "jose_quieto", nombre: "José", texto: "Tú. Corre, salta y responde." },
  { sprite: "gaviota", nombre: "La Gaviota que Cuenta Todo lo que Ve", texto: "Cree que el PBI suma todo lo que se vende. El PBI mide producción, y solo la final." },
  { sprite: "contenedor", nombre: "El Contenedor que Confunde el Peso Bruto con el Neto", texto: "Lleva los dos pesos estampados en el costado y usa el que no es. Bruto = neto + depreciación." },
  { sprite: "submarino", nombre: "El Submarino que Pasa sin Registro", texto: "Entra por debajo y sin boleta. Lo informal existe, pero no se puede contabilizar." },
  { sprite: "chaleco", nombre: "El Chaleco que Solo Cuenta el Trabajo que se Paga", texto: "El mismo trabajo suma cuando pasa por el mercado y no suma cuando se hace gratis en casa." },
  { sprite: "ancla", nombre: "El Ancla que Cuenta Dos Veces lo Usado", texto: "Sube del fondo algo que ya se contó en su primera venta y pretende volver a sumarlo." },
  { sprite: "montacargas", nombre: "El Montacargas que Suma el Insumo y el Producto", texto: "Levanta la papa y después la papita, y las cuenta las dos. Es la doble contabilidad." },
  { sprite: "boya", nombre: "La Boya que No Sabe Dónde Termina el País", texto: "El PBI va por territorio, no por nacionalidad: lo producido pasando la boya no es PBI peruano." },
  { sprite: "pulpo", nombre: "El Pulpo que Cuenta lo Viejo como Nuevo", texto: "Jefe del puerto: mete al PBI de este año lo que se produjo en otro." },
  { sprite: "paloma", nombre: "Paloma Repetida", texto: "Suma dos veces la misma cuenta del cuadro." },
  { sprite: "combi", nombre: "La Combi Doble Cuenta", texto: "Jefa del malecón: cobra dos veces el mismo pasaje." },
  { sprite: "cuy", nombre: "Cuy Nacional", texto: "Se fue del país y cree que ya no cuenta en ningún lado." },
  { sprite: "torito", nombre: "El Torito de las Cuentas", texto: "Jefe de la plaza: confunde el PBI con el PNB." },
  { sprite: "flor", nombre: "La Flor Informal", texto: "Vende sin boleta y jura que igual entra al PBI." },
  { sprite: "ardilla", nombre: "La Ardilla Acaparadora", texto: "Guarda la producción del año pasado para contarla este año." },
  { sprite: "monumento", nombre: "El Monumento al Doble Conteo", texto: "Jefe de Jesús María: suma el insumo y el producto final." },
  { sprite: "globo", nombre: "El Globo Retenido", texto: "Mete las utilidades retenidas en el Ingreso Nacional." },
  { sprite: "diana", nombre: "La Diana de la Reventa", texto: "Revende entradas y jura que eso es producción." },
  { sprite: "payaso", nombre: "El Payaso de Ida y Vuelta", texto: "Jefe de Lince: se pierde entre el método del gasto y el del ingreso." },
  { sprite: "maletin", nombre: "El Maletín del Año Base", texto: "Calcula el IPC y se le olvida cuál era el año base." },
  { sprite: "corbata", nombre: "La Corbata Desinflada", texto: "Cree que si la inflación baja, los precios bajan." },
  { sprite: "ejecutivo", nombre: "El Ejecutivo de Laspeyres", texto: "Jefe de San Isidro: mezcla las cantidades del año base con las del actual." },
  { sprite: "parapente", nombre: "El Parapente Exportado", texto: "Mete en la canasta de consumo lo que se va al extranjero." },
  { sprite: "tabla", nombre: "La Tabla Sustituta", texto: "No se entera de que el consumidor ya se cambió de producto." },
  { sprite: "gato", nombre: "El Gato de las Canastas", texto: "Jefe de Miraflores: multiplica la inflación promedio por los años." },
  { sprite: "guitarra", nombre: "La Guitarra Nominal", texto: "Celebra que el PBI subió sin fijarse en que solo subieron los precios." },
  { sprite: "aerosol", nombre: "El Aerosol Deflactado", texto: "Pinta el deflactor donde va el IPC, como si midieran la misma canasta." },
  { sprite: "bohemio", nombre: "El Bohemio de los Índices", texto: "Jefe de Barranco: no distingue a Laspeyres de Paasche ni del deflactor." },
  { sprite: "bote", nombre: "El Bote de Agua Dulce", texto: "Como la playa: el nombre promete dulce y el agua es salada. Le pasa igual con el PBI nominal." },
  { sprite: "red", nombre: "La Red de la Caleta", texto: "Echa todos los años a la misma red y suma las inflaciones en vez de componerlas." },
  { sprite: "pelicano", nombre: "El Pelícano Importado", texto: "Se traga lo que sea, venga de donde venga, y mete lo importado al deflactor." },
  { sprite: "pescador", nombre: "El Pescador del Morro", texto: "Jefe de Chorrillos: desde el Morro ve toda Lima y aun así pesa la canasta equivocada." },
  { sprite: "fajo", nombre: "El Fajo de Ocoña", texto: "Canta la tasa nominal a gritos y nunca le descuenta la inflación." },
  { sprite: "sello", nombre: "El Sello de Azángaro", texto: "Sella el impuesto y después consume sobre el ingreso entero, como si nunca lo hubiera cobrado." },
  { sprite: "bono", nombre: "El Bono de Jirón Lampa", texto: "Cambia de mano toda la cuadra y ya no sabe quién presta y quién pide prestado." },
  { sprite: "banquero", nombre: "El Banquero de Jirón Lampa", texto: "Jefe del Cercado: cuadra la caja con el ahorro de las familias y deja al gobierno fuera del libro." },
  { sprite: "jaba", nombre: "La Jaba del Movimiento", texto: "Se corre dos puestos por el pasillo y jura que se movió el mercado entero." },
  { sprite: "balanza", nombre: "La Balanza de la Tasa", texto: "Cree que la tasa de interés se mueve sola y arrastra a las curvas con ella." },
  { sprite: "saco", nombre: "El Saco sin Destino", texto: "Nadie sabe si lo que lleva adentro se va a consumir o a invertir, y de eso depende todo." },
  { sprite: "camion", nombre: "El Camión del Déficit", texto: "Jefe de Santa Anita: se para en media bahía de carga y deja a los chicos sin sitio para descargar." },
  { sprite: "expediente", nombre: "El Expediente sin Ahorro Público", texto: "Cuadra el ahorro nacional con lo de las familias y se le traspapela el (T − G)." },
  { sprite: "bicicleta", nombre: "La Bicicleta de Ida y Vuelta", texto: "Los capitales entran y salen, y ella nunca se queda con el NETO." },
  { sprite: "candado", nombre: "El Candado del Tipo de Cambio", texto: "Ve al BCRP comprando dólares y ya cree que le pusieron candado a un tipo de cambio que flota." },
  { sprite: "ministro", nombre: "El Ministro de la Torre", texto: "Jefe de San Borja: firma la medida, arma el gráfico y te lo deja de práctica calificada." },
  { sprite: "brujula", nombre: "La Brújula Volteada", texto: "Sube el tipo de cambio y ella canta «se apreció el sol»: apunta justo al revés." },
  { sprite: "vela", nombre: "La Vela en Contra", texto: "Jura que si el tipo de cambio real sube, las exportaciones netas caen." },
  { sprite: "caracola", nombre: "La Caracola de un Solo Lado", texto: "Solo escucha los capitales que entran y nunca los que salen, así que no le sale el neto." },
  { sprite: "capitan", nombre: "El Capitán de la Punta", texto: "Jefe de La Punta: ve al gobierno endeudarse y grita crowding out sin fijarse si está entrando ahorro externo." },
  { sprite: "pizarra", nombre: "La Pizarra de la Semana Pasada", texto: "Explica lo que pasó hace siete días con una regla que solo vale en el largo plazo." },
  { sprite: "canasta", nombre: "La Canasta de Dos Monedas", texto: "Echa soles y dólares a la misma canasta y los compara sin convertir nada." },
  { sprite: "palta", nombre: "La Palta al Revés", texto: "Suben los precios en USA y ella jura que el que se deprecia es el sol." },
  { sprite: "caserita", nombre: "La Casera de los Dos Precios", texto: "Jefa de Surquillo: vende lo mismo a dos precios según de qué lado de la vía estés, y jura que eso dura para siempre." },
  { sprite: "maleta", nombre: "La Maleta del Andén Equivocado", texto: "Le preguntan por el mercado de préstamos y ella se sube al bus del mercado cambiario." },
  { sprite: "letrero", nombre: "El Letrero de Largo Plazo", texto: "Saca el gráfico del ROR*, que es de corto plazo, para responder una pregunta de años." },
  { sprite: "timon", nombre: "El Timón que Desplaza", texto: "Cambió la tasa local y él gira la curva entera, cuando solo tocaba moverse a lo largo de ella." },
  { sprite: "chofer", nombre: "El Chofer del Crowding Out", texto: "Jefe de El Agustino: grita crowding out en cada esquina sin mirar si puede entrar ahorro externo." },
  { sprite: "tanque", nombre: "El Tanque que No Varía", texto: "Cree que las RIN deberían quedarse quietas para dar confianza, y por eso nunca entiende la balanza de pagos." },
  { sprite: "valvula", nombre: "La Válvula de un Solo Flujo", texto: "Solo deja pasar las exportaciones netas y se olvida de la renta de factores y las transferencias." },
  { sprite: "barril", nombre: "El Barril del Corto Plazo", texto: "Capital golondrino: entra, se pasea y se va, pero él lo cuenta como si fuera una fábrica nueva." },
  { sprite: "ingeniero", nombre: "El Ingeniero del Signo Cambiado", texto: "Jefe de Ventanilla: confunde el ahorro externo con la cuenta corriente y se le pierde el menos." },
  { sprite: "chakana", nombre: "La Chakana Descuadrada", texto: "Le sale un PBI distinto según el método que use, cuando los tres tienen que dar lo mismo." },
  { sprite: "piedra", nombre: "La Piedra que no Encaja", texto: "Mete al PBI cosas que no van: reventas, insumos y producción de años anteriores." },
  { sprite: "qero", nombre: "El Qero que se Llena Dos Veces", texto: "Cuenta el insumo y después el producto final, y termina con el doble conteo de siempre." },
  { sprite: "guia", nombre: "El Guía de la Plaza", texto: "Jefe del Cusco: te resume los dos exámenes en diez minutos y termina mezclando el IPC con el deflactor." },
  { sprite: "lingote", nombre: "El Lingote del Banco Central", texto: "Cree que el dinero de la economía es solo lo que el BCR llegó a imprimir." },
  { sprite: "ventanilla", nombre: "La Ventanilla sin Encaje", texto: "Presta todo lo que recibe y se olvida de apartar el encaje antes de soltar el préstamo." },
  { sprite: "sombrero", nombre: "El Sombrero al Revés", texto: "Jura que si sube la tasa de encaje sube la oferta monetaria, cuando es justo al revés." },
  { sprite: "tesorero", nombre: "El Tesorero del Rescate", texto: "Jefe de Cajamarca: llena el cuarto una sola vez y no entiende cómo puede haber más dinero del que entró." },
  { sprite: "glaciar", nombre: "El Glaciar del Tipo de Cambio", texto: "Huaraz: jura que la finalidad del BCR es preservar la estabilidad del tipo de cambio, cuando es la de los precios." },
  { sprite: "compuerta", nombre: "La Compuerta al Revés", texto: "Para expandir la oferta anuncia que SUBIRÁ la tasa de referencia, que es justo lo que la contrae." },
  { sprite: "canal", nombre: "El Canal de Doble Sentido", texto: "Confunde qué operación suelta soles y cuál los recoge: mezcla la OMA venta con la OMA compra." },
  { sprite: "puya", nombre: "La Puya que Mueve la Base", texto: "Cree que el encaje afecta la base monetaria, cuando lo que mueve es el multiplicador bancario." },
  { sprite: "condor", nombre: "El Cóndor que Todo lo Controla", texto: "Desde arriba cree que el BCR también decide cuánto depositan las familias y cuánto prestan los bancos." },
  { sprite: "guardian", nombre: "El Guardián de la Laguna", texto: "Jefe de Huaraz: abre y cierra la compuerta a destiempo, y por eso el valle o se inunda o se seca." },
  { sprite: "cambista", nombre: "El Cambista sin Fisher", texto: "Chiclayo: te canta la tasa nominal como si fuera lo que de verdad ganas, sin descontarle nunca la inflación." },
  { sprite: "billete", nombre: "El Billete Guardado", texto: "Se queda quieto debajo del colchón y jura que la velocidad de circulación no tiene nada que ver con la tasa de interés." },
  { sprite: "kingkong", nombre: "El King Kong de Precio Doble", texto: "Le suben el precio y jura que ahora la demanda REAL de dinero cambió, cuando el precio solo mueve la nominal." },
  { sprite: "tumi", nombre: "El Tumi que Corta al Revés", texto: "Pasa la ecuación cuantitativa a variaciones con los signos cambiados y termina restando lo que había que sumar." },
  { sprite: "gallinazo", nombre: "El Gallinazo que Confunde el Vuelo", texto: "Confunde moverse a lo largo de la curva de demanda con desplazarla entera." },
  { sprite: "curandero", nombre: "El Curandero de la Sección Brujos", texto: "Jefe de Chiclayo: te adivina la tasa de interés a punta de hierbas, en vez de igualar la oferta con la demanda." },
  { sprite: "vale", nombre: "El Vale de la Mina", texto: "Huancavelica: cree que el billete de hoy vale por el metal que lo respalda, cuando lo que le da valor es la ley." },
  { sprite: "azogue", nombre: "El Azogue Mal Ordenado", texto: "Es el metal más líquido que hay y aun así ordena al revés la escala de liquidez del dinero." },
  { sprite: "socavon", nombre: "El Socavón al Revés", texto: "Jura que las funciones del dinero se pierden de la primera a la última, cuando se caen de la última a la primera." },
  { sprite: "suela", nombre: "La Suela sin Gastar", texto: "Confunde el costo de suela de zapato con el costo de menú: uno es del que va al banco, el otro del que cambia los precios." },
  { sprite: "murcielago", nombre: "El Murciélago del Depósito", texto: "Cuelga su plata en el socavón y jura que con inflación alta el dinero igual guarda su valor." },
  { sprite: "azoguero", nombre: "El Azoguero de Santa Bárbara", texto: "Jefe de Huancavelica: sigue creyendo que el billete vale por el metal que queda en el cerro." },
  { sprite: "riel", nombre: "El Riel sin Producto", texto: "La Oroya: se lanza a la demanda de dinero sin haber calculado antes el Y con la función de producción." },
  { sprite: "chimenea", nombre: "La Chimenea Nominal", texto: "Iguala la oferta NOMINAL con la demanda REAL: se olvida de dividir entre el nivel de precios." },
  { sprite: "aguja", nombre: "La Aguja sin Fisher", texto: "La demanda le viene con la tasa REAL y él la iguala igual, sin pasarla a nominal." },
  { sprite: "vagon", nombre: "El Vagón de los Dos Multiplicadores", texto: "Mezcla el multiplicador de M1 con el de M2, y de paso el encaje sobre depósitos con el implícito." },
  { sprite: "humo", nombre: "El Humo de la Elasticidad", texto: "Canta la pendiente como si fuera la elasticidad, sin multiplicarla por Y sobre la cantidad demandada." },
  { sprite: "ginseng", nombre: "La Raíz de Ginseng", texto: "Corea del Sur: cree que con un solo recurso la economía crece sola. Los determinantes son cuatro y el crecimiento sale de combinarlos." },
  { sprite: "tambor", nombre: "El Tambor Descompensado", texto: "Le pone a la Cobb-Douglas dos exponentes que no suman 1. Con retornos a escala constantes tienen que sumar exactamente uno." },
  { sprite: "bandeja", nombre: "La Bandeja que No Reparte", texto: "Se olvida de dividir entre L y sigue trabajando en variables totales, cuando el bienestar se mira per cápita." },
  { sprite: "poste", nombre: "El Poste del Descampado", texto: "No ve que donde no había nada, una unidad más de capital rinde muchísimo. Esa es la convergencia condicionada." },
  { sprite: "grua", nombre: "La Grúa del Milagro", texto: "No entiende por qué el país que lo perdió todo en la guerra crece más rápido que el que quedó intacto." },
  { sprite: "engranaje", nombre: "El Engranaje Gastado", texto: "Descuenta la depreciación y se olvida del crecimiento de la población: son DOS las cosas que comen capital per cápita." },
  { sprite: "chaebol", nombre: "El Presidente del Chaebol", texto: "Jefe de Corea del Sur: está convencido de que ahorrando cada vez más se crece para siempre, y no: eso solo sube el nivel del estado estacionario." },
  { sprite: "horno", nombre: "El Horno que No Sabe su Tope", texto: "España: confunde el PBI potencial con el récord histórico. El potencial es lo que se SOSTIENE sin recalentar ni enfriar." },
  { sprite: "giraldillo", nombre: "El Giraldillo que Gira al Revés", texto: "Cree que la tasa de desempleo sube cuando sube el PBI real. Es al revés: la tasa de desempleo es CONTRACÍCLICA." },
  { sprite: "caseta", nombre: "La Caseta sin Invitación", texto: "El puesto existe y la persona existe, pero no se encuentran. Eso es desempleo FRICCIONAL, y se arregla con mejor información, no capacitando." },
  { sprite: "andamio", nombre: "El Andamio de la Burbuja", texto: "Su oficio dejó de pedirse y él espera a que pase el bache. Eso es ESTRUCTURAL: se arregla recapacitando, que sube el VPMgL." },
  { sprite: "naranja", nombre: "La Naranja de Temporada", texto: "Termina la campaña y suelta a toda su gente de golpe. Ese es el desempleo CÍCLICO, el único que se va solo cuando vuelve el PBI." },
  { sprite: "peineta", nombre: "La Peineta del Pleno Empleo", texto: "Cree que pleno empleo quiere decir cero desempleo. En pleno empleo el cíclico es 0, pero queda la TASA NATURAL." },
  { sprite: "aparejador", nombre: "El Aparejador de la Burbuja", texto: "Jefe de España: para él todo paro es pasajero y se arregla esperando, así que nunca receta la política que corresponde." },
  { sprite: "pinguino", nombre: "El Pingüino que Cuenta a los Pichones", texto: "Sudáfrica: mete dentro del PET a gente que todavía no tiene edad para trabajar, y después le salen mal todos los niveles de abajo." },
  { sprite: "vuvuzela", nombre: "La Vuvuzela que Solo Oye a los que Gritan", texto: "Cuenta como desempleado solo al que anda buscando, y deja afuera al que se cansó de buscar: ese es el desempleo OCULTO, y vive en el NO PEA." },
  { sprite: "casco", nombre: "El Casco sin Estrenar", texto: "Confunde al CESANTE, que ya trabajó antes y tiene experiencia, con el ASPIRANTE, que está buscando su primera vez." },
  { sprite: "protea", nombre: "La Protea que Quiere y No Puede", texto: "Se olvida de la mitad de la definición: el subempleo visible pide trabajar menos de 35 horas y querer Y PODER trabajar más." },
  { sprite: "cabria", nombre: "El Cabria de la Mina", texto: "Se le cruzan la tasa de participación y la de ocupación, que son distintas aunque las dos se dividan entre el PET." },
  { sprite: "rand", nombre: "El Rand Mal Dividido", texto: "Divide entre el PET lo que va entre el PEA, y encima le suma el desempleo oculto a la tasa de desempleo, donde no entra." },
  { sprite: "estadistico", nombre: "El Estadístico de las Dos Tasas", texto: "Jefe de Sudáfrica: tiene en el tablero la tasa oficial y la ampliada, y nunca sabe a cuál de las dos hacerle caso." },
  { sprite: "valija", nombre: "La Valija que No Sabe si se Movió", texto: "Argentina: confunde moverse A LO LARGO de la curva con que la curva entera se desplace. Lo único que te mueve sobre la curva es el salario." },
  { sprite: "recibo", nombre: "El Recibo al Revés", texto: "Cree que un impuesto al trabajador contrae la oferta. Es al revés: como te queda menos en la mano, tenés que ofrecer más trabajo." },
  { sprite: "molinete", nombre: "El Molinete del Subte", texto: "No ve que si baja el pasaje baja el salario de reserva, y con él baja el intercepto de la oferta y la curva se corre a la derecha." },
  { sprite: "changuito", nombre: "El Changuito que Llega Tarde", texto: "Contrata sin mirar primero cuánto va a vender. La demanda laboral es DERIVADA: primero se decide cuánto producir y recién ahí a cuántos tomar." },
  { sprite: "bandoneon", nombre: "El Bandoneón Desafinado", texto: "Confunde el PRECIO del bien que vende la empresa con el SALARIO del mercado laboral, que son dos ejes de dos mercados distintos." },
  { sprite: "gancho", nombre: "El Gancho del Frigorífico", texto: "Compra máquinas y no sabe si le van a sumar o a restar trabajadores: depende de si son complementarias o sustitutas del trabajo." },
  { sprite: "oficial", nombre: "El Oficial del Hotel de Inmigrantes", texto: "Jefe de Argentina: sella llegadas todo el día sin fijarse cuál de las dos curvas se movió, así que nunca sabe qué pasó con el salario." },
  { sprite: "mochila", nombre: "La Mochila del Salario de Reserva", texto: "Nueva Zelanda: cree que el salario de reserva lo pone el gobierno, cuando lo decide la familia según lo que le cuesta ir a trabajar." },
  { sprite: "esquiladora", nombre: "La Tijera sin Pendiente", texto: "Le dan cuánto sube el sueldo y cuánta gente más se ofrece, y no sabe que la pendiente es la variación del salario entre la del empleo." },
  { sprite: "oveja", nombre: "La Oveja que No Mira el Equilibrio", texto: "Opina del salario mínimo sin fijarse primero dónde está el de equilibrio, que es lo único que decide si el mínimo muerde o no." },
  { sprite: "tope", nombre: "El Tope al Revés", texto: "Cree que un salario máximo funciona igual que un mínimo. Es al revés: el máximo solo hace efecto si queda POR DEBAJO del equilibrio." },
  { sprite: "kiwi", nombre: "El Kiwi que Cuenta Mal", texto: "Para el desempleo resta al revés: son los ofertantes menos los demandantes, reemplazando el mismo salario en las dos ecuaciones." },
  { sprite: "arbitro", nombre: "El Árbitro de 1894", texto: "Jefe de Nueva Zelanda: firma laudos de salario sin revisar si quedan por encima o por debajo del equilibrio, así que no sabe cuáles cambian algo." },
  { sprite: "telar", nombre: "El Telar sin Precio", texto: "Lyon: cuenta cuántas piezas teje el obrero y se olvida de multiplicar por el precio, que es lo que da el VPMgL." },
  { sprite: "lanzadera", nombre: "La Lanzadera del Más Capacitado", texto: "Cree que el aporte cae porque los primeros obreros son mejores, cuando la causa es que los telares son los que son." },
  { sprite: "capataz", nombre: "El Capataz que Contrata de Más", texto: "Sigue metiendo gente al taller aunque lo que aporta el último ya no alcance para pagarle el salario." },
  { sprite: "franco", nombre: "El Franco Confundido", texto: "Mira el monto del sueldo y cree que eso es el salario real, sin dividirlo entre el nivel de precios." },
  { sprite: "pancarta", nombre: "La Pancarta del Tarif", texto: "Jura que subir el salario mínimo crea más empleo, y además que mueve la curva de la demanda laboral." },
  { sprite: "sedero", nombre: "El Sedero de la Croix-Rousse", texto: "Jefe de Lyon: tiene los pedidos y los telares, pero no sabe hasta qué trabajador le conviene contratar." },
  { sprite: "maquinista", nombre: "El Maquinista del Nudo", texto: "Jefe de La Oroya: llega al cruce y arranca sin fijarse si las dos vías se juntan justo ahí." },
  { sprite: "pizza", nombre: "La Pizza que No Se Reparte", texto: "Italia: dibuja el gráfico de Solow con los totales del país. Todo el gráfico va DIVIDIDO entre la gente: más comensales, porción más chica." },
  { sprite: "vespa", nombre: "La Vespa que Confunde Moverse con Mudarse", texto: "Anda a lo largo del camino y cree que movió el camino: un cambio en K o en L te corre SOBRE las curvas, no las cambia de sitio." },
  { sprite: "torre", nombre: "La Torre que No Sabe Quién la Inclina", texto: "A la recta de depreciación solo la inclinan n, delta y g, que son las tres que están sumando en su pendiente." },
  { sprite: "gelato", nombre: "El Gelato que No Quiere Derretirse", texto: "Jura que más depreciación deja el capital de estado estacionario más alto. Al revés: la recta se empina y el cruce se viene a la izquierda." },
  { sprite: "espresso", nombre: "El Espresso del Crecimiento Eterno", texto: "Cree que ahorrar más acelera para siempre. Es un golpe de nivel: te sube el escalón una vez y después el crecimiento vuelve a cero." },
  { sprite: "coliseo", nombre: "El Coliseo que Sigue Apilando Piedras", texto: "Apila capital creyendo que así se crece en el largo plazo. Sin progreso técnico se llega al estado estacionario y ahí se para todo." },
  { sprite: "nonno", nombre: "El Nonno del Milagro Italiano", texto: "Jefe de Italia: vivió el milagro y no entiende por qué el país se frenó solo. Es la convergencia: la brecha con el estado estacionario se cerró." },
  { sprite: "hamburguesa", nombre: "La Hamburguesa del Récord a Superar", texto: "Estados Unidos: cree que el PBI potencial es una marca a romper. Es el ritmo que el horno aguanta: por encima se quema (inflación) y por debajo sobra capacidad." },
  { sprite: "carrito", nombre: "El Carrito que No Resta las Importaciones", texto: "Arma la demanda agregada sumando todo. Las exportaciones netas son X menos M: lo que se importa RESTA, no suma." },
  { sprite: "beisbol", nombre: "La Pelota de las Tres Razones", texto: "Cree que si falla una de las tres razones —riqueza, tasa de interés y tipo de cambio— la demanda agregada se vuelve horizontal. Quedan las otras dos." },
  { sprite: "cohete", nombre: "El Cohete que Mueve la Curva de Más", texto: "No distingue lo que DESPLAZA la demanda agregada (expectativas, política fiscal y monetaria, economía mundial) de lo que solo corre el punto sobre ella: el precio." },
  { sprite: "dolar", nombre: "El Dólar que Se Cree Riqueza", texto: "Cree que imprimir dinero hace crecer el PBI real. Con MV = PQ y la velocidad constante, duplicar M solo duplica P: el dinero es neutral en el largo plazo." },
  { sprite: "fichador", nombre: "El Fichador del Contrato Olvidado", texto: "Se olvida de que en el corto plazo el salario nominal está trabado. Si el precio cae y W no se mueve, el salario REAL sube y aparece desempleo." },
  { sprite: "aguila", nombre: "El Águila que Confunde Corto con Largo", texto: "Jefe de Estados Unidos: contesta con la oferta vertical cuando le preguntan por el corto plazo, y con la inclinada cuando le preguntan por el largo." },
  { sprite: "samovar", nombre: "El Samovar que No Despeja la Y", texto: "Rusia: arma la demanda agregada sumando los componentes y se queda ahí. La Y aparece a los dos lados: hay que despejarla y dividir todo entre (1 − c)." },
  { sprite: "oso", nombre: "El Oso que Olvida el Producto Marginal", texto: "Se traba en el mercado laboral porque no se acuerda de que la DEMANDA de trabajo es el producto marginal del trabajo: w/p = PMgL." },
  { sprite: "matrioshka", nombre: "La Matrioshka del Salario Rígido", texto: "Una muñeca dentro de la otra, igual que el corto plazo dentro del largo. Con el salario clavado solo se usa la demanda laboral, y el L queda en función de P." },
  { sprite: "termometro", nombre: "El Termómetro de las Dos Brechas", texto: "Mira el precio para decidir la brecha. Lo que la define es el PRODUCTO: por debajo del potencial es recesiva, por encima es inflacionaria." },
  { sprite: "ajedrez", nombre: "La Torre que No Mide el Gasto", texto: "Para la política fiscal hay que copiar la demanda agregada dejando el G como incógnita, meter el P e Y del quiebre y despejar. Recién ahí se resta el gasto inicial." },
  { sprite: "sputnik", nombre: "El Sputnik del Dinero Mal Contado", texto: "Confunde la cantidad total de dinero que debe quedar con lo que el banco central tiene que inyectar. Lo segundo es la diferencia con lo que ya había." },
  { sprite: "zar", nombre: "El Zar que Decreta la Respuesta", texto: "Jefe de Rusia: decreta que la oferta de corto plazo sube, pero no sabe decir por cuál de las tres teorías — salarios rígidos, costo de menú o percepciones." },
  { sprite: "aerostato", nombre: "El Aerostato de los Tres Factores", texto: "Turquía: no ubica las tres cosas que corren la demanda agregada entera — las expectativas, la política fiscal y monetaria, y la economía mundial." },
  { sprite: "alfombra", nombre: "La Alfombra que Se Mueve de Más", texto: "Cree que sumar trabajadores desplaza la función de producción. No: sobre ella solo se MUEVE a lo largo. Lo que sí corre es la oferta de largo plazo." },
  { sprite: "lampara", nombre: "La Lámpara del Costo Pasajero", texto: "No ubica el factor que mueve SOLO a la oferta de corto plazo: los costos de producción que cambian de forma temporal, como el petróleo." },
  { sprite: "romana", nombre: "La Romana que Pesa Mal el Shock", texto: "Pesa en la demanda lo que va en la oferta. La pregunta que desempata es si la noticia habla de COMPRAR maquinaria o de PRODUCIR más." },
  { sprite: "derviche", nombre: "El Derviche del Ajuste Automático", texto: "Gira y vuelve al mismo punto, igual que la economía: con el tiempo los contratos se renegocian y el producto regresa solo al potencial." },
  { sprite: "vaso", nombre: "El Vaso que No Mide la Política", texto: "Calcula el gasto que hace falta y se queda ahí. La política es la VARIACIÓN: el gasto nuevo menos el que ya había." },
  { sprite: "sultan", nombre: "El Sultán que Confunde Correr con Subir", texto: "Jefe de Turquía: cree que si la demanda se corre 100, el producto sube 100. Depende de con qué oferta se cruce — y en el largo plazo sube cero." },
  { sprite: "rickshaw", nombre: "El Rickshaw que No Suma la Cadena", texto: "India: cree que el multiplicador cuenta por cuántas manos pasa la plata. Es la SUMA de la cadena: con c = 0,8, los 40 del gobierno se vuelven 200." },
  { sprite: "elefante", nombre: "El Elefante que Mira el PBI Final", texto: "Divide el PBI final entre el gasto. Arriba va la VARIACIÓN: si el producto pasó de 3000 a 5000 con un ΔG de 1500, el multiplicador es 2000/1500 = 1,33." },
  { sprite: "vaca", nombre: "La Vaca que Se Olvida del Ahorro", texto: "Se acuerda de 1/(1−c) pero no de qué es ese 1−c: la propensión marginal a AHORRAR. Lo que manda abajo es lo que se ESCAPA de la rueda." },
  { sprite: "barrilete", nombre: "El Barrilete que No Junta las Y", texto: "De Y = 20 + 2(0,3Y + 50) agarra el 2 de afuera y lo canta como multiplicador. Hay que juntar las Y: 0,4Y = 120, e Y = 300 con k = 1/0,4 = 2,5." },
  { sprite: "samosa", nombre: "La Samosa que Cree que Todo Da Igual", texto: "Dice que el mismo gasto rinde lo mismo en cualquier país. Con una PMgC de 0,9 el multiplicador es 10; con una de 0,3, apenas 1,43." },
  { sprite: "colador", nombre: "El Colador que No Cuenta las Filtraciones", texto: "Deja pasar los impuestos y las importaciones como si no se escapara nada. Con c = 0,8 el multiplicador era 5; con un impuesto del 25% cae a 2,5." },
  { sprite: "maharaja", nombre: "El Marajá que Reparte y No Rinde", texto: "Jefe de India: reparte transferencias creyendo que pegan igual que el gasto. El gasto entra entero y levanta 200; la transferencia pasa por el bolsillo y levanta 160." },
  { sprite: "paraguas", nombre: "El Paraguas que Pone la IS de Subida", texto: "Reino Unido: cree que la IS sube. Si la tasa baja, el préstamo se abarata, sube la inversión y sube el producto: van al revés, así que la IS BAJA." },
  { sprite: "tetera", nombre: "La Tetera que No Sabe Hacia Dónde Correr", texto: "Sube el gasto, baja el impuesto, y ella no sabe para dónde va la IS. Los dos están en el desplazamiento: la IS se EXPANDE y suben r e Y." },
  { sprite: "cabina", nombre: "La Cabina que Confunde Correrse con Echarse", texto: "Cree que si la inversión se vuelve más sensible a la tasa, la IS se corre. I₁ está en la pendiente: la IS no se mueve, se ECHA." },
  { sprite: "buzon", nombre: "El Buzón que Manda la LM de Bajada", texto: "Más producto pide más dinero para comprar; con la oferta fija, la tasa sube. La LM tiene pendiente POSITIVA, no negativa." },
  { sprite: "taxinegro", nombre: "El Taxi que Maneja la LM al Revés", texto: "Si sube la inflación esperada, él contrae la LM. Por Fisher, para la misma i la r es menor: la LM se EXPANDE." },
  { sprite: "guardia", nombre: "El Guardia que No Ve que Sobra", texto: "Parado fuera de la curva, cree que todo está en equilibrio. A la derecha de la IS hay sobreproducción; a la derecha de la LM falta dinero." },
  { sprite: "reloj", nombre: "El Reloj de las Dos Agujas", texto: "Jefe del Reino Unido: sus agujas son la IS y la LM. Pide armar las dos curvas con números y leer qué pasa fuera de ellas." },
  { sprite: "koinobori", nombre: "La Carpa que Inyecta para Siempre", texto: "Japón: cree que el BCR puede inyectar sin fin. Cuando la tasa queda muy bajita cae en la trampa de liquidez y el dinero ya no mueve el producto." },
  { sprite: "abanico", nombre: "El Abanico que Acuesta la LM", texto: "Si la demanda de dinero es insensible a la tasa, la LM se PARA: es vertical. Horizontal es la trampa de liquidez." },
  { sprite: "daruma", nombre: "El Daruma que Mira el Mercado Equivocado", texto: "La forma de la IS la da la sensibilidad de la inversión y del consumo a la tasa, no el mercado de dinero." },
  { sprite: "linterna", nombre: "La Linterna que No Ve la Sensibilidad", texto: "Con sensibilidad 100 contra 0,001, la IS más echada es la de 100: más sensible, más echada." },
  { sprite: "robot", nombre: "El Robot que Empuja la Curva Echada", texto: "La política efectiva es la que mueve la curva más vertical. Con la LM vertical, la monetaria." },
  { sprite: "paraguas", nombre: "El Paraguas que No Ve Caer la Inversión", texto: "Si los inversionistas se vuelven reacios, la IS se contrae y bajan la tasa y el producto." },
  { sprite: "grabador", nombre: "El Banquero de la Década Perdida", texto: "Jefe de Japón: pide el crowding out, el efecto de la inseguridad y qué pasa al inyectar dinero con la IS vertical." },
  { sprite: "alien", nombre: "El Marciano que Cree que Pone su Propia Tasa", texto: "Marte: la colonia es una economía pequeña y abierta. Con perfecta movilidad de capitales, su tasa termina igual a la de la Tierra: r = r*." },
  { sprite: "ovni", nombre: "El Ovni que Confunde Devaluar con Depreciar", texto: "Con tipo de cambio fijo, si sube el e se dice devaluación; con flexible, depreciación. Si baja: revaluación y apreciación." },
  { sprite: "astronauta", nombre: "El Astronauta que No Ve el Tipo de Cambio Real", texto: "q = e·P*/P. Si sube e, los bienes nacionales se abaratan afuera: sube q y suben las exportaciones netas." },
  { sprite: "satelite", nombre: "El Satélite que Vende Dólares sin Fin", texto: "Para defender un tipo de cambio fijo, el BCR vende dólares y bajan las RIN. No puede hacerlo para siempre." },
  { sprite: "meteorito", nombre: "El Meteorito que Cae en el Régimen Equivocado", texto: "FIFI: la fiscal es efectiva con tipo de cambio FIjo. MOFLE: la monetaria es efectiva con tipo de cambio FLExible." },
  { sprite: "robotin", nombre: "El Robotín que Corre la Curva por los Precios", texto: "Si suben los precios, la IS y la LM se contraen, pero en la DA solo hay un movimiento a lo largo de la curva." },
  { sprite: "emperador", nombre: "El Emperador de la Tierra", texto: "Jefe de Marte: cuando la Tierra sube su tasa, salen capitales. Con flexible, Y sube; con fijo, el BCR esteriliza y Y baja." },
  { sprite: "anillo", nombre: "El Anillo que Mueve Solo la LM", texto: "Saturno: en economía abierta, si sube P se contraen la IS (por el tipo de cambio real y las XN) y la LM. En cerrada, solo la LM." },
  { sprite: "sonda", nombre: "La Sonda que No Ve Subir la MC", texto: "La MC (o BP) la mueve la FED: si sube r*, la MC sube. Si la economía fuera grande, ya no dependería de r*." },
  { sprite: "asteroide", nombre: "El Asteroide que Cree que el Bono Sube", texto: "La tasa y el precio del bono van al revés: si la tasa sube, el bono viejo pierde valor." },
  { sprite: "cristal", nombre: "El Cristal que Confunde las Brechas", texto: "Brecha recesiva: el producto real está por debajo del potencial. Inflacionaria: por encima, y presiona los precios." },
  { sprite: "gusano", nombre: "El Gusano que Usa la Política sin Objetivo", texto: "La efectividad depende de qué quieres mover: con flexible, la fiscal expansiva no mueve Y y encima baja las XN." },
  { sprite: "medusa", nombre: "La Medusa que No Siente la Incertidumbre", texto: "Con más incertidumbre cae la inversión: la IS se contrae; con tipo de cambio flexible, e se deprecia y suben las XN." },
  { sprite: "reysaturno", nombre: "El Rey de los Anillos", texto: "Jefe de Saturno: pide comparar la fiscal en economía cerrada y abierta, y leer la suba de r* con régimen fijo." },
];

export function galeriaPersonajes(contenedor) {
  contenedor.innerHTML = "";
  FICHAS.forEach((f, i) => {
    const t = document.createElement("figure");
    t.className = "ficha";
    t.style.animationDelay = `${i * 90}ms`;
    t.appendChild(miniatura(f.sprite, 3));
    t.insertAdjacentHTML("beforeend",
      `<figcaption><b>${f.nombre}</b><span>${f.texto}</span></figcaption>`);
    contenedor.appendChild(t);
  });
}
