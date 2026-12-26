// TODO lo que quieras cambiar está aquí: textos, fotos y WhatsApp.
window.CONFIG = {
  // Déjalo vacío para que WhatsApp pregunte a quién enviar. Si pones tu número
  // (51 + número, sin espacios) se abre directo tu chat, pero quedará público en GitHub.
  whatsapp: '',

  portada: {
    saludo: 'Hola, tú:',
    titulo: 'Vale por una cita',
    detalle: 'Canjeable por makis o por una cola de Godzilla. Conmigo incluido.',
    pregunta: '¿Aceptas la cita?',
    si: 'Sí',
    no: 'No',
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
      'El próximo beso no será robado. Será tuyo, cuando tú quieras.',
      'Tú pones el día. Este vale no vence.',
    ],
    acepto: 'Acepto los besitos, los abracitos y más',
    pregunta: '¿Qué se te antoja?',
    opciones: ['Makis', 'Cola de Godzilla', 'Cola de dragón', 'Todo, tengo hambre'],
    lugar: 'Las colas nos esperan en Wakamono, Av. Dos de Mayo 1340, San Isidro.',
    enviar: 'Enviarle mi respuesta a Fily',
    faltaAcepto: 'Falta aceptar los besitos.',
    faltaOpcion: 'Falta elegir qué comemos.',
  },

  final: {
    titulo: 'Nos vemos ahí',
    texto: 'Despacio, que no hay apuro.',
    credito: 'Foto de makis: Tim Reckmann, CC BY 2.0',
  },

  // Mensaje que ella te manda por WhatsApp
  mensaje: (comida, intentos) =>
    `Acepto la cita. Se me antoja: ${comida}.\n` +
    'Leí los términos y condiciones: acepto los besitos, los abracitos y más.' +
    (intentos ? `\n(Toqué el No ${intentos} ${intentos === 1 ? 'vez' : 'veces'} y no me dejó.)` : ''),
};
