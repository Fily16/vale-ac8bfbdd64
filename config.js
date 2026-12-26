// TODO lo que quieras cambiar está aquí: textos, fotos e Instagram.
window.CONFIG = {
  // Tu usuario de Instagram, sin la @. Con él se abre directo tu chat;
  // vacío, se abre su bandeja de mensajes y ella busca tu chat.
  instagram: '',

  portada: {
    saludo: 'Hola, tú:',
    titulo: 'Vale por una\ncola de Godzilla\no unos makis',
    detalle: 'Incluye una cita conmigo.',
    pregunta: '¿Aceptas la cita?',
    si: 'Sí',
    no: 'No',
    pensar: 'Déjame pensarlo',
    // Cada vez que pide pensarlo: cuántos segundos le das, qué dice y cómo termina
    pensadas: [
      { segundos: 3, dice: 'Claro, piénsalo con calma. Tienes 3 segundos.', fin: 'Ya, es mucho tiempo. Ahora elige.' },
      { segundos: 1, dice: '¿Más? Bueno, te doy uno.', fin: 'Listo, ya pensaste demasiado. Elige.' },
    ],
    // Lo que pasa cada vez que intenta tocar el No
    intentos: [
      'Uy, el No se resbaló. Mucha salsa de soya.',
      'El No se encogió. El Sí, en cambio, está guapísimo.',
      'Se lo llevaron los palitos. Ahora es un maki.',
      'Pasó Godzilla y barrió el No con la cola. Ya solo queda el Sí.',
    ],
    siTambien: 'Sí, haz clic aquí',
    aceptado: 'Aceptada',
    trasAceptar: 'Sabía que dirías que sí.',
    trasInsistir: 'Dijiste que sí. Los palitos y Godzilla son testigos.',
    seguir: 'Haz clic aquí, hay más cosas',
  },

  // Botones para pasar a la siguiente parte
  siguiente: 'Siguiente',
  continuar: 'Continuar',

  makis: {
    titulo: 'Primero fueron los makis',
    texto: 'Nuestra primera salida. De ese día no tenemos foto, así que esta es prestada. No me hace falta: lo recuerdo igual.',
    foto: 'img/makis.jpg',
    alt: 'Un maki de salmón sostenido con palitos',
  },

  cola: {
    titulo: 'Después, la cola de dragón',
    texto: 'Ese día me atreví a robarte un beso y a demostrarte que te quiero.',
    fotos: [
      { src: 'img/cola-antes.jpg', alt: 'La cola de dragón entera, entre dos manos', pie: 'Antes del primer mordisco' },
      { src: 'img/cola-despues.jpg', alt: 'La misma cola de dragón, ya mordida', pie: 'Unos mordiscos después' },
    ],
  },

  beso: [
    'Más o menos fue así.',
    'Yo, haciéndome el distraído.',
    'Un poquito más cerca.',
    'Beso robado.',
    'Y desde ese día, el robado soy yo.',
  ],

  terminos: {
    titulo: 'Términos y condiciones',
    intro: 'Léelos despacio. Ya dijiste que sí, pero igual.',
    lista: [
      'Este vale se canjea por una cita para comer makis, cola de Godzilla o cola de dragón.',
      'La cita viene llena de besitos. No hay límite por persona, porque la persona eres tú.',
      'Los abracitos son de cortesía y duran lo que tú quieras.',
      'Y más: me reservo el derecho de mirarte bonito mientras comes.',
      'El último maki es tuyo. No se discute.',
      'Tú pones el día, pero este vale solo dura hasta que termine enero.',
    ],
    acepto: 'Acepto los besitos, los abracitos y más',
    pregunta: '¿Qué se te antoja?',
    opciones: ['Makis', 'Cola de Godzilla', 'Cola de dragón', 'Todo, tengo hambre'],
    lugar: 'Las colas nos esperan en Wakamono, Av. Dos de Mayo 1340, San Isidro.',
    enviar: 'Enviarle mi respuesta a Fily',
    copiada: 'Ya copié tu respuesta. Solo pégala en nuestro chat y envíala.',
    noCopiada: 'Mantén presionado el texto, cópialo y pégalo en nuestro chat.',
    abrir: 'Abrir Instagram',
    faltaAcepto: 'Falta aceptar los besitos.',
    faltaOpcion: 'Falta elegir qué comemos.',
  },

  final: {
    titulo: 'Nos vemos ahí',
    texto: 'Despacio, que no hay apuro.',
    credito: 'Foto de makis: Tim Reckmann, CC BY 2.0',
  },

  // Mensaje que ella te manda por Instagram
  mensaje: (comida, intentos, pensadas) =>
    `Acepto la cita. Se me antoja: ${comida}.\n` +
    'Leí los términos y condiciones: acepto los besitos, los abracitos y más.' +
    (pensadas ? '\n(Pedí pensarlo y me dieron 3 segundos.)' : '') +
    (intentos ? `\n(Toqué el No ${intentos} ${intentos === 1 ? 'vez' : 'veces'} y no me dejó.)` : ''),
};
