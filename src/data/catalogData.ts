export const WHATSAPP_NUMBER = '573148246523';
export const WHATSAPP_DISPLAY = '314 824 6523';
export const PRICE_COP = '$9.000 COP';
export const REGULAR_PRICE_COP = '$45.000 COP';
export const ANCHOR_VALUE_COP = '$280.000 COP';

export const WHATSAPP_BUY_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola, quiero comprar ya el Mega Pack Musical de 2 TB por $9.000 COP. ¿Me confirmas los datos para recibir el acceso por Google Drive?'
)}`;

export const WHATSAPP_PAID_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola, acabo de realizar la transferencia de $9.000 COP para el Mega Pack Musical de 2 TB. Adjunto comprobante y mi correo Gmail para el acceso por Google Drive:'
)}`;

export const WHATSAPP_TRUST_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola, estoy interesado en el Mega Pack Musical de 2 TB ($9.000 COP). ¿Desconfío un poco, podría solicitar ver el contenido / acceso primero antes de pagar?'
)}`;

export interface PaymentAccount {
  id: string;
  method: string;
  accountNumber: string;
  accountType: string;
  note: string;
}

export const PAYMENT_ACCOUNTS: PaymentAccount[] = [
  {
    id: 'nequi',
    method: 'Nequi',
    accountNumber: '3148246523',
    accountType: 'Cuenta Nequi / Celular',
    note: 'Transferencia inmediata sin costo adicional',
  },
  {
    id: 'bre-b',
    method: 'Bre-B',
    accountNumber: '1000636440',
    accountType: 'Llave / Cuenta Bre-B',
    note: 'Acreditación instantánea entre bancos',
  },
  {
    id: 'bancolombia',
    method: 'Bancolombia',
    accountNumber: '31100138240',
    accountType: 'Cuenta Bancolombia',
    note: 'A la mano / Ahorros — Envía captura del pago',
  },
];

export interface CatalogItem {
  title: string;
  count: string;
  detail: string;
  format: string;
}

export interface CatalogArea {
  id: string;
  index: string;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  totalHighlight: string;
  image: string;
  imageAlt: string;
  items: CatalogItem[];
}

export const CATALOG_AREAS: CatalogArea[] = [
  {
    id: 'generos',
    index: '01',
    name: 'Géneros y estilos',
    shortName: 'Géneros',
    headline: 'Desde rock clásico en WAV hasta electrónica lossless y baladas',
    summary:
      'Colecciones ordenadas por género para programación radial, bares, eventos familiares o escucha audiófila en alta fidelidad.',
    totalHighlight: 'MP3 · FLAC · WAV · MP4',
    image: '/src/assets/images/catalog_vinyl_archive_1796159752766.jpg',
    imageAlt: 'Audífonos de estudio sobre tornamesa y mezclador de audio profesional',
    items: [
      {
        title: 'Música por géneros',
        count: '11.888 archivos',
        detail: '98 categorías completas para explorar estilos variados',
        format: 'MP3 / FLAC / WAV',
      },
      {
        title: 'Música norteña',
        count: '6.583 archivos',
        detail: 'Repertorio completo de regional mexicano',
        format: 'MP3 / Alta calidad',
      },
      {
        title: 'Dance y Euro',
        count: '5.100 archivos',
        detail: 'Selección Dance y Eurodance para pista en formato sin pérdida',
        format: 'FLAC',
      },
      {
        title: 'Música romántica',
        count: '1.809 archivos',
        detail: 'Clásicos románticos para ambientar momentos especiales',
        format: 'MP3',
      },
      {
        title: 'Música infantil',
        count: '454 archivos',
        detail: 'Rondas, bandas sonoras y música para los más pequeños',
        format: 'MP3',
      },
      {
        title: 'Rock en español',
        count: '261 archivos',
        detail: 'Himnos del rock en español en calidad de estudio',
        format: 'WAV',
      },
      {
        title: 'Rock clásico',
        count: '249 archivos',
        detail: 'Compilaciones esenciales de rock clásico internacional',
        format: 'MP3 / FLAC',
      },
      {
        title: 'Música latina (80s, 90s y 2000s)',
        count: '122 archivos',
        detail: 'Éxitos latinos de tres décadas doradas',
        format: 'MP3 / WAV',
      },
      {
        title: 'Música clásica',
        count: '101 archivos',
        detail: 'Grandes composiciones sinfónicas y obras maestras',
        format: 'FLAC / MP3',
      },
      {
        title: 'Soundtracks',
        count: '78 archivos',
        detail: 'Bandas sonoras cinematográficas en audio sin compresión',
        format: 'FLAC',
      },
      {
        title: 'Techno de los 90',
        count: '50 archivos',
        detail: 'Clásicos del techno noventero para revivir la pista',
        format: 'FLAC / MP3',
      },
      {
        title: 'Bajo (Videos musicales)',
        count: '43 videos',
        detail: 'Videos musicales y sesiones dedicadas al instrumento',
        format: 'MP4',
      },
      {
        title: 'Rock alternativo',
        count: '33 archivos',
        detail: 'Pistas seleccionadas de rock alternativo en estudio',
        format: 'WAV',
      },
      {
        title: 'Cuarteto y fiesta',
        count: '4 packs ZIP/RAR',
        detail: 'Paquetes comprimidos completos para celebraciones',
        format: 'Comprimido',
      },
    ],
  },
  {
    id: 'epocas',
    index: '02',
    name: 'Épocas y recopilaciones',
    shortName: 'Épocas',
    headline: 'Más de 312.000 archivos cronológicos hasta los lanzamientos recientes',
    summary:
      'Discografías organizadas por años y temporadas para que encuentres al instante el repertorio exacto de cada época.',
    totalHighlight: 'MP3 · FLAC · WAV · Comprimidos',
    image: '/src/assets/images/hero_dj_studio_1796159753335.jpg',
    imageAlt: 'Estudio de masterización con pantallas de ondas de audio en verde',
    items: [
      {
        title: 'Música 2023–2024',
        count: '250.620 archivos',
        detail: 'Colecciones, discografías completas y formatos de alta calidad',
        format: 'MP3 / FLAC / WAV',
      },
      {
        title: 'Música hasta 2022',
        count: '55.963 archivos',
        detail: 'Archivo histórico de distintas décadas y estilos musicales',
        format: 'MP3 / WAV',
      },
      {
        title: 'Actualizaciones 2022',
        count: '5.207 archivos',
        detail: 'Catálogo completo de música renovada y éxitos del año',
        format: 'MP3',
      },
      {
        title: 'Diciembre y enero 2024',
        count: '363 archivos',
        detail: 'Recopilación temporal de fin de año y temporada',
        format: 'MP3',
      },
      {
        title: 'Latinos 80s, 90s y 2000s',
        count: '122 archivos',
        detail: 'Selección de nostalgia latina lista para reproducir',
        format: 'MP3 / FLAC',
      },
      {
        title: 'Techno 90s',
        count: '50 archivos',
        detail: 'Edición especial para revivir la pista electrónica clásica',
        format: 'FLAC / MP3',
      },
      {
        title: 'Cuarteto 2018–2021',
        count: '1 pack completo',
        detail: 'Archivo comprimido de selección organizada por años',
        format: 'Comprimido',
      },
    ],
  },
  {
    id: 'regional',
    index: '03',
    name: 'Música por país y región',
    shortName: 'Países',
    headline: 'Repertorio latinoamericano masivo para fiestas, rockolas y eventos',
    summary:
      'Desde la colección Rockola México con casi 90.000 archivos hasta cumbias peruanas, colombianas, pasillos y tangos.',
    totalHighlight: 'MP3 · WAV · MP4 Karaoke',
    image: '/src/assets/images/catalog_live_concert_1796159754024.jpg',
    imageAlt: 'Escenario de concierto en vivo con luces verdes y multitud',
    items: [
      {
        title: 'Rockola México',
        count: '89.827 archivos',
        detail: 'Monumental archivo de música mexicana de todos los tiempos',
        format: 'MP3 / Video',
      },
      {
        title: 'Perú Music WAP',
        count: '34.018 archivos',
        detail: 'Biblioteca masiva de música y videoclips peruanos',
        format: 'MP3 / MP4',
      },
      {
        title: 'Música peruana',
        count: '13.514 archivos',
        detail: 'Colección en audio estándar y calidad de estudio',
        format: 'MP3 / WAV',
      },
      {
        title: 'Música norteña',
        count: '6.583 archivos',
        detail: 'Regional mexicano, corridos y norteñas clásicas',
        format: 'MP3',
      },
      {
        title: 'Perú Remix',
        count: '1.762 archivos',
        detail: 'Ediciones mezcladas para fiesta, pista y eventos',
        format: 'MP3 / WAV',
      },
      {
        title: 'Cumbia colombiana',
        count: '24 videokaraokes',
        detail: 'Clásicos de cumbia colombiana con letra para cantar y bailar',
        format: 'MP4 Karaoke',
      },
      {
        title: 'Pasillos ecuatorianos',
        count: '22 videokaraokes',
        detail: 'Selección de tradición andina con pista y letra',
        format: 'MP4 Karaoke',
      },
      {
        title: 'Tango argentino',
        count: '10 videokaraokes',
        detail: 'Clásicos inmortales del tango listos para cantar',
        format: 'MP4 Karaoke',
      },
    ],
  },
  {
    id: 'dj',
    index: '04',
    name: 'DJ, remixes y BPM',
    shortName: 'DJ & BPM',
    headline: 'Librerías profesionales 2025 en WAV y MP3 con BPM etiquetado',
    summary:
      'Diseñado para DJs móviles, discotecas y productores: intros, outros, acapellas, extendeds y backups reales de cabinas.',
    totalHighlight: 'WAV · MP3 320kbps · M4A',
    image: '/src/assets/images/hero_dj_studio_1796159753335.jpg',
    imageAlt: 'Cabina de DJ profesional con controlador Pioneer y monitores de estudio',
    items: [
      {
        title: 'Colección BDJ 2025',
        count: '19.321 archivos',
        detail: 'Respaldo profesional completo para sets de DJ actualizado 2025',
        format: 'MP3 / WAV',
      },
      {
        title: 'MegaPack BPM',
        count: '12.733 archivos',
        detail: 'Versiones extendidas para DJs, mezclas rápidas y sets en vivo',
        format: 'MP3 320kbps',
      },
      {
        title: 'BPM de todos los géneros',
        count: '8.162 archivos',
        detail: 'Temas preparados por tempo para sesiones versátiles',
        format: 'MP3',
      },
      {
        title: 'Regalos DJ Digital PE',
        count: '5.201 archivos',
        detail: 'Paquetes especiales para ampliar tu librería de cabina',
        format: 'MP3 / WAV',
      },
      {
        title: 'Librería DJ Sólido 2025',
        count: '3.076 archivos',
        detail: 'Selección profesional en audio sin compresión',
        format: 'Principalmente WAV',
      },
      {
        title: 'ExclusivemusicDJ',
        count: '+2.000 por edición',
        detail: 'Paquetes mensuales con remixes y lanzamientos exclusivos',
        format: 'MP3 / WAV',
      },
      {
        title: 'Back Up DJ Alex Contreras 2025',
        count: '1.703 archivos',
        detail: 'Respaldo de librería profesional en alta resolución',
        format: 'WAV',
      },
      {
        title: 'BPM Perú DJ 2025',
        count: '1.645 archivos',
        detail: 'Ediciones listas para mezcla latina y urbana',
        format: 'MP3 / WAV',
      },
      {
        title: 'Música por carpetas DJ',
        count: '1.113 archivos',
        detail: 'Organización por carpeta y ritmo lista para Serato/Rekordbox',
        format: 'MP3 / WAV',
      },
      {
        title: 'Solo Hits SPDJ',
        count: '1.067 archivos',
        detail: 'Éxitos comerciales y remixes listos para hora pico',
        format: 'MP3',
      },
      {
        title: 'Oliver DJ',
        count: '43 archivos',
        detail: 'Selección curada en formato de alta eficiencia Apple',
        format: 'M4A',
      },
      {
        title: 'Old Remix 2025',
        count: '35 archivos',
        detail: 'Clásicos remezclados con sonido moderno',
        format: 'MP3',
      },
      {
        title: 'Remix Ecuador',
        count: '1 pack completo',
        detail: 'Archivo comprimido dedicado a sesiones tropicales',
        format: 'Comprimido',
      },
    ],
  },
  {
    id: 'karaoke',
    index: '05',
    name: 'Karaoke y videokaraokes',
    shortName: 'Karaoke',
    headline: 'Más de 7.500 karaokes listos para proyectar desde Google Drive o PC',
    summary:
      'Ideal para bares, negocios de entretenimiento, hora loca y reuniones familiares sin depender de suscripciones mensuales.',
    totalHighlight: 'MP4 · CDG · MP3 · MPG',
    image: '/src/assets/images/catalog_karaoke_night_1796159753860.jpg',
    imageAlt: 'Micrófono profesional iluminado en lounge oscuro de karaoke',
    items: [
      {
        title: 'Pack Karaoke General',
        count: '7.336 archivos',
        detail: 'Catálogo masivo para cantar en casa, reuniones o eventos',
        format: 'MP4 / CDG / MP3',
      },
      {
        title: 'Karaoke de videoclips',
        count: 'Parte de 5.849 archivos',
        detail: 'Biblioteca híbrida de música y videokaraokes en pantalla',
        format: 'MP4 / MPG',
      },
      {
        title: 'Karaoke de rock',
        count: '63 videokaraokes',
        detail: 'Clásicos del rock con letra sincronizada en pantalla',
        format: 'MP4',
      },
      {
        title: 'Karaoke de baladas románticas',
        count: '56 videokaraokes',
        detail: 'Éxitos románticos imprescindibles para cantar',
        format: 'MP4',
      },
      {
        title: 'Karaoke de timba',
        count: '29 videokaraokes',
        detail: 'Ritmos cubanos y timba bailable con letra',
        format: 'MP4',
      },
      {
        title: 'Karaoke disco',
        count: '24 videokaraokes',
        detail: 'Clásicos disco de los 70 y 80 para fiesta',
        format: 'MP4',
      },
      {
        title: 'Karaoke de boleros',
        count: '23 videokaraokes',
        detail: 'Boleros tradicionales para serenatas y reuniones',
        format: 'MP4',
      },
      {
        title: 'Karaoke de cumbia bailable',
        count: '19 videokaraokes',
        detail: 'Cumbias alegres con letra en pantalla',
        format: 'MP4',
      },
      {
        title: 'Karaoke para hora loca',
        count: '15 videokaraokes',
        detail: 'Selección explosiva para animar la hora loca',
        format: 'MP4',
      },
      {
        title: 'Karaoke tropical',
        count: '8 videokaraokes',
        detail: 'Temas tropicales para animar cualquier pista',
        format: 'MP4',
      },
      {
        title: 'Karaoke de lambada',
        count: '6 videokaraokes',
        detail: 'Clásicos de lambada con letra incluida',
        format: 'MP4',
      },
    ],
  },
  {
    id: 'videoclips',
    index: '06',
    name: 'Videoclips y conciertos',
    shortName: 'Videos',
    headline: 'Visuales DVJ, conciertos históricos en MKV y especiales completos',
    summary:
      'Proyecta en pantallas LED, TVs o monitores de discoteca con sets DVJ y conciertos míticos sin pérdida de calidad.',
    totalHighlight: 'MP4 HD · MKV · MP3',
    image: '/src/assets/images/catalog_live_concert_1796159754024.jpg',
    imageAlt: 'Vista desde consola de sonido hacia escenario iluminado de concierto en vivo',
    items: [
      {
        title: 'Set DVJ',
        count: '6.958 videos',
        detail: 'Archivos de video mezclables para sesiones visuales de VJ/DJ',
        format: 'MP4 HD',
      },
      {
        title: 'Videoclips y música en video',
        count: '5.849 archivos',
        detail: 'Colección mixta de videoclips oficiales y audio en video',
        format: 'MP3 / MP4',
      },
      {
        title: 'Video conciertos (97 colecciones)',
        count: '1.481 archivos',
        detail: 'Shows musicales completos y presentaciones en vivo',
        format: 'MKV / MP4',
      },
      {
        title: 'Conciertos y especiales de The Beatles',
        count: '57 videos',
        detail: 'Documentales, presentaciones y especiales históricos',
        format: 'MP4',
      },
      {
        title: 'Conciertos de rock and roll',
        count: '51 videos',
        detail: 'Presentaciones legendarias de rock en alta definición',
        format: 'MKV',
      },
      {
        title: 'Live Aid 1985',
        count: '27 archivos',
        detail: 'Transmisión y conciertos históricos completos de 1985',
        format: 'MP4 / MKV',
      },
      {
        title: 'Conciertos de Therion',
        count: '23 archivos',
        detail: 'Shows sinfónicos en vivo de alta calidad audiovisual',
        format: 'MKV / MP4',
      },
      {
        title: 'Conciertos de Cradle Of Filth',
        count: '22 videos',
        detail: 'Colección de presentaciones en directo en formato MKV',
        format: 'MKV',
      },
      {
        title: 'Festival de Viña del Mar',
        count: '20 videos',
        detail: 'Presentaciones icónicas del festival latinoamericano',
        format: 'MP4',
      },
      {
        title: 'The Beatles Anthology',
        count: '16 videos',
        detail: 'Serie completa Anthology en alta definición',
        format: 'MKV',
      },
    ],
  },
  {
    id: 'actualizaciones',
    index: '07',
    name: 'Actualizaciones continuas',
    shortName: 'Actualizaciones',
    headline: 'Tu biblioteca crece cada mes y cada día sin volver a pagar',
    summary:
      'A diferencia de discos duros estáticos que se quedan desactualizados, el acceso en Google Drive recibe nuevas carpetas y colecciones 2025/2026.',
    totalHighlight: 'Google Drive en vivo · Sincronización continua',
    image: '/src/assets/images/catalog_vinyl_archive_1796159752766.jpg',
    imageAlt: 'Equipo de sonido profesional con acabado oscuro y reflejo verde esmeralda',
    items: [
      {
        title: 'Incorporación mensual de packs nuevos',
        count: 'Cada mes',
        detail: 'Agregamos nuevas carpetas musicales, remixes y videoclips al Drive compartido',
        format: 'Google Drive Live',
      },
      {
        title: 'Actualización diaria de colecciones',
        count: 'Cada día',
        detail: 'Mantenimiento continuo de enlaces, packs DJ y nuevos lanzamientos',
        format: 'Sincronización cloud',
      },
      {
        title: 'Colecciones DJ 2025 recién integradas',
        count: '25.745 archivos',
        detail: 'BDJ 2025, DJ Sólido 2025, Alex Contreras 2025, BPM Perú 2025 y Old Remix 2025',
        format: 'WAV / MP3',
      },
      {
        title: 'Ediciones mensuales ExclusivemusicDJ',
        count: '+2.000 por mes',
        detail: 'Novedades mensuales listas para descargar o reproducir al instante',
        format: 'MP3 / WAV',
      },
    ],
  },
];

export interface ValueStackRow {
  label: string;
  detail: string;
  individualValue: string;
}

export const VALUE_STACK: ValueStackRow[] = [
  {
    label: 'Biblioteca general +700.000 MP3, FLAC y WAV',
    detail: '98 categorías, épocas hasta 2024 y repertorio regional completo',
    individualValue: '$110.000 COP',
  },
  {
    label: 'Pack DJ Profesional, BPM y Backups 2025',
    detail: 'Colección BDJ 2025, DJ Sólido, Alex Contreras, MegaPack BPM y remixes',
    individualValue: '$75.000 COP',
  },
  {
    label: 'Biblioteca Karaoke + Videoclips HD y Conciertos MKV',
    detail: '7.336+ karaokes, 6.958 Set DVJ y 97 colecciones de conciertos',
    individualValue: '$60.000 COP',
  },
  {
    label: 'Acceso Drive sin límite ni consumo de tu Gmail + Actualizaciones',
    detail: 'Descarga 24/7 a máxima velocidad y recibe contenido nuevo cada mes',
    individualValue: '$35.000 COP',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  city: string;
  before: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Carlos Andrés Montoya',
    role: 'DJ de eventos privados y matrimonios',
    city: 'Medellín, Antioquia',
    before: 'Pagaba tres suscripciones de pools DJ cada mes y aun así me pedían clásicos que no tenía a la mano.',
    outcome: 'Con las carpetas BDJ 2025, DJ Sólido en WAV y Rockola México cubro cualquier evento desde el Drive por un pago único de $9.000 COP.',
  },
  {
    name: 'Paola Andrea Jiménez',
    role: 'Administradora de Karaoke Bar La Estación',
    city: 'Bogotá, D.C.',
    before: 'Dependíamos de videos con anuncios de YouTube que cortaban el ambiente en plena noche.',
    outcome: 'Ahora proyectamos los videokaraokes y Set DVJ directo desde la app de Google Drive sin publicidad y con sonido limpio.',
  },
  {
    name: 'Julián David Ospina',
    role: 'Productor audiovisual y VJ',
    city: 'Cali, Valle del Cauca',
    before: 'Buscar conciertos completos en MKV o videoclips ordenados por década me tomaba semanas en foros llenos de malware.',
    outcome: 'Descargué Live Aid 1985, The Beatles Anthology y cientos de Set DVJ limpios al 100%, sin ocupar un solo mega de mi Gmail.',
  },
  {
    name: 'Héctor Fabio Ríos',
    role: 'Coleccionista y propietario de sonido móvil',
    city: 'Bucaramanga, Santander',
    before: 'Desconfiaba de comprar packs digitales por internet y temía perder el dinero.',
    outcome: 'Escribí al WhatsApp para validar el contenido antes de pagar, revisé la organización real de carpetas y transferí por Nequi al instante.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Los 2 TB ocupan espacio en mi cuenta de Google Drive o Gmail?',
    answer:
      'No. El acceso se otorga a nuestras carpetas compartidas en Google Drive, por lo que no consume ni un megabyte de tus 15 GB gratuitos de Gmail o Google Fotos. Puedes reproducir o descargar lo que necesites cuando quieras.',
  },
  {
    question: '¿Puedo ver o comprobar el contenido antes de pagar si tengo dudas?',
    answer:
      'Sí. Sabemos que hay desconfianza al comprar en línea, por eso puedes pulsar en "¿Desconfías? Solicitar el producto primero antes de pagar" dentro del botón de compra o escribirnos directo al WhatsApp 314 824 6523 para verificar las carpetas antes de transferir.',
  },
  {
    question: '¿Necesito descargar los 2 TB completos para poder usarlos?',
    answer:
      'No es necesario. Puedes navegar por categorías y reproducir audios, videoclips o karaokes directamente en línea desde la app o web de Google Drive, o descargar únicamente las carpetas y géneros que vayas a utilizar a máxima velocidad las 24 horas.',
  },
  {
    question: '¿Los archivos son seguros y libres de virus o publicidad?',
    answer:
      'Totalmente. Todo el catálogo ha sido recopilado directamente desde fuentes originales y librerías de autores sin acortadores, sin ejecutables maliciosos y sin publicidad incrustada.',
  },
  {
    question: '¿Cómo es el pago y cuánto tarda la entrega?',
    answer:
      'El pago es único de $9.000 COP (sin mensualidades) vía Nequi (3148246523), Bre-B (1000636440) o Bancolombia (31100138240). En cuanto envíes el comprobante y tu correo Gmail por WhatsApp, recibes el acceso inmediato.',
  },
  {
    question: '¿En qué programas y dispositivos funciona el material?',
    answer:
      'Los archivos vienen en formatos estándar universales (MP3, FLAC, WAV, M4A, MP4, MKV), compatibles con Rekordbox, Serato DJ, VirtualDJ, Traktor, Smart TVs, celulares Android/iPhone, memorias USB, computadores Windows y Mac.',
  },
];
