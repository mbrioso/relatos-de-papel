// src/data/mockBooks.js

const COVER_PALETTE = [
  '#1b365d', // Azul marino editorial
  '#8b3226', // Terracota / granate
  '#274937', // Verde bosque
  '#4a321f', // Marrón cálido
  '#174954', // Azul petróleo
  '#6b2d3c', // Borgoña
  '#2d3b55', // Azul pizarra
  '#3c4a2a'  // Verde oliva oscuro
];

const BASE_BOOKS = [
  {
    id: 'bk-001',
    title: 'La sombra del viento',
    author: 'Carlos Ruiz Zafón',
    genre: 'Ficción Histórica',
    category: 'Ficción Histórica',
    price: 19.95,
    rating: 4.9,
    stock: 12,
    coverColor: '#1b365d',
    isbn: '978-84-08-05799-8',
    format: 'Tapa blanda',
    pages: 576,
    year: 2001,
    synopsis: 'Un amanecer de 1945, un muchacho es conducido por su padre a un misterioso lugar oculto en el corazón de la ciudad vieja: El Cementerio de los Libros Olvidados.'
  },
  {
    id: 'bk-002',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    genre: 'Realismo Mágico',
    category: 'Realismo Mágico',
    price: 21.50,
    rating: 4.9,
    stock: 15,
    coverColor: '#8b3226',
    isbn: '978-84-376-0494-7',
    format: 'Tapa dura',
    pages: 471,
    year: 1967,
    synopsis: 'La saga de la familia Buendía a lo largo de siete generaciones en el pueblo ficticio de Macondo, entre lo cotidiano y lo prodigioso.'
  },
  {
    id: 'bk-003',
    title: 'El nombre de la rosa',
    author: 'Umberto Eco',
    genre: 'Misterio Histórico',
    category: 'Misterio Histórico',
    price: 18.90,
    rating: 4.8,
    stock: 9,
    coverColor: '#274937',
    isbn: '978-84-264-1341-7',
    format: 'Tapa blanda',
    pages: 512,
    year: 1980,
    synopsis: 'En el invierno de 1327, el franciscano Guillermo de Baskerville investiga una serie de muertes inexplicables en una abadía benedictina.'
  },
  {
    id: 'bk-004',
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    genre: 'Cuento Filosófico',
    category: 'Cuento Filosófico',
    price: 15.20,
    rating: 4.9,
    stock: 14,
    coverColor: '#4a321f',
    isbn: '978-84-206-3311-2',
    format: 'Tapa blanda',
    pages: 218,
    year: 1944,
    synopsis: 'Colección de relatos donde bibliotecas infinitas, laberintos temporales y espejos desafían los límites de la realidad y la literatura.'
  },
  {
    id: 'bk-005',
    title: 'Rayuela',
    author: 'Julio Cortázar',
    genre: 'Narrativa Experimental',
    category: 'Narrativa Experimental',
    price: 20.00,
    rating: 4.7,
    stock: 8,
    coverColor: '#2d3b55',
    isbn: '978-84-376-0457-2',
    format: 'Tapa blanda',
    pages: 635,
    year: 1963,
    synopsis: 'Una contranovela que invita al lector a elegir su propio orden de lectura entre el París bohemio y el Buenos Aires de Horacio Oliveira.'
  },
  {
    id: 'bk-006',
    title: 'Pedro Páramo',
    author: 'Juan Rulfo',
    genre: 'Realismo Mágico',
    category: 'Realismo Mágico',
    price: 13.95,
    rating: 4.8,
    stock: 16,
    coverColor: '#5a3825',
    isbn: '978-84-376-0179-3',
    format: 'Tapa blanda',
    pages: 128,
    year: 1955,
    synopsis: 'Juan Preciado viaja al pueblo fantasma de Comala en busca de su padre, descubriendo un territorio habitado por murmullos y memorias.'
  },
  {
    id: 'bk-007',
    title: 'Los detectives salvajes',
    author: 'Roberto Bolaño',
    genre: 'Novela Contemporánea',
    category: 'Novela Contemporánea',
    price: 22.90,
    rating: 4.8,
    stock: 10,
    coverColor: '#223142',
    isbn: '978-84-339-1459-0',
    format: 'Tapa blanda',
    pages: 609,
    year: 1998,
    synopsis: 'Dos jóvenes poetas realvisceralistas recorren México, Europa y África tras el rastro de la misteriosa escritora Cesárea Tinajero.'
  },
  {
    id: 'bk-008',
    title: 'El aleph',
    author: 'Jorge Luis Borges',
    genre: 'Cuento',
    category: 'Cuento',
    price: 14.80,
    rating: 4.9,
    stock: 11,
    coverColor: '#4c301c',
    isbn: '978-84-206-3312-9',
    format: 'Tapa blanda',
    pages: 192,
    year: 1949,
    synopsis: 'Relatos memorables que giran en torno a un punto del espacio que contiene todos los puntos del universo simultáneamente.'
  },
  {
    id: 'bk-009',
    title: 'La casa de los espíritus',
    author: 'Isabel Allende',
    genre: 'Ficción Histórica',
    category: 'Ficción Histórica',
    price: 19.50,
    rating: 4.8,
    stock: 13,
    coverColor: '#782924',
    isbn: '978-84-01-33720-2',
    format: 'Tapa blanda',
    pages: 448,
    year: 1982,
    synopsis: 'Cuatro generaciones de la familia Trueba atraviesan pasiones, secretos familiares y las convulsiones políticas del siglo XX.'
  },
  {
    id: 'bk-010',
    title: 'Crónica de una muerte anunciada',
    author: 'Gabriel García Márquez',
    genre: 'Novela Corta',
    category: 'Novela Corta',
    price: 12.95,
    rating: 4.8,
    stock: 18,
    coverColor: '#174954',
    isbn: '978-84-397-2263-2',
    format: 'Tapa blanda',
    pages: 122,
    year: 1981,
    synopsis: 'La reconstrucción periodística y literaria de un crimen que todo el pueblo conocía antes de que ocurriera, salvo su propia víctima.'
  },
  {
    id: 'bk-011',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Ciencia Ficción',
    category: 'Ciencia Ficción',
    price: 24.00,
    rating: 4.8,
    stock: 11,
    coverColor: '#3b4a5e',
    isbn: '978-84-663-5335-9',
    format: 'Tapa blanda',
    pages: 704,
    year: 1965,
    synopsis: 'En el desértico planeta Arrakis, única fuente de la especia melange, el joven Paul Atreides enfrenta intrigas imperiales y un destino mesiánico.'
  },
  {
    id: 'bk-012',
    title: '1984',
    author: 'George Orwell',
    genre: 'Ciencia Ficción',
    category: 'Ciencia Ficción',
    price: 14.95,
    rating: 4.9,
    stock: 20,
    coverColor: '#2c3e50',
    isbn: '978-84-9989-094-4',
    format: 'Tapa blanda',
    pages: 326,
    year: 1949,
    synopsis: 'Bajo la vigilancia omnipresente del Gran Hermano, Winston Smith intenta preservar su pensamiento libre en una sociedad totalitaria.'
  }
];

const TITLE_PREFIXES = [
  'El mapa de',
  'Las cartas de',
  'Crónica de',
  'El jardín de',
  'La memoria de',
  'Los días de',
  'El secreto de',
  'La arquitecta de',
  'El cuaderno de',
  'La frontera de',
  'El último tren hacia',
  'Los guardianes de',
  'La biblioteca de',
  'El relojero de',
  'La travesía de',
  'El eco de',
  'Las horas de',
  'El invierno en',
  'La promesa de',
  'El laberinto de',
  'Los pasajeros de',
  'La niebla sobre',
  'El manuscrito de',
  'La estación de',
  'El espejo de',
  'Las voces de',
  'El horizonte de',
  'La noche de',
  'El oficio de',
  'La herencia de'
];

const TITLE_SUFFIXES = [
  'los espejos rotos',
  'la ciudad sumergida',
  'Valparaíso',
  'los astros antiguos',
  'la lluvia eterna',
  'cartógrafo olvidado',
  'las mareas altas',
  'San Telmo',
  'los relojes de arena',
  'la montaña silenciosa',
  'los navegantes',
  'la casa junto al río',
  'los libros prohibidos',
  'la isla de cristal',
  'los días sin nombre',
  'la torre del norte',
  'los viajeros del alba',
  'la memoria perdida',
  'los puentes de piedra',
  'la última primavera'
];

const EDITION_TAGS = [
  'Edición revisada',
  'Segunda parte',
  'Archivo inédito',
  'Crónica ampliada'
];

const FIRST_NAMES = [
  'Elena', 'Martín', 'Lucía', 'Andrés', 'Sofía', 'Diego', 'Clara', 'Mateo',
  'Valeria', 'Sebastián', 'Camila', 'Julián', 'Mariana', 'Nicolás', 'Paula', 'Gabriel',
  'Inés', 'Tomás', 'Beatriz', 'Rodrigo', 'Alba', 'Fernando', 'Nora', 'Emilio'
];

const LAST_NAMES = [
  'Montenegro', 'Salgado', 'Mendoza', 'Valdivia', 'Herrera', 'Castellanos',
  'Benítez', 'Ocampo', 'Villalobos', 'Soler', 'Arriaga', 'Paredes',
  'Cárdenas', 'Lozano', 'Escobar', 'Fuentes', 'Delgado', 'Serrano',
  'Rivas', 'Alarcón', 'Bautista', 'Castañeda', 'Galindo', 'Peñaloza', 'Zamora'
];

const GENRES = [
  'Ficción Histórica',
  'Ciencia Ficción',
  'Misterio Histórico',
  'Clásicos Universales',
  'Ensayo y Filosofía',
  'Fantasía Épica',
  'Realismo Mágico',
  'Novela Contemporánea'
];

const FORMATS = ['Tapa blanda', 'Tapa dura', 'Edición bolsillo'];

const SYNOPSIS_TEMPLATES = [
  (title, author, genre) =>
    `En «${title}», ${author} construye una trama envolvente de ${genre.toLowerCase()} donde un hallazgo inesperado obliga a sus protagonistas a reconstruir el pasado.`,
  (title, author, genre) =>
    `Ambientada entre archivos olvidados y ciudades portuarias, esta obra de ${author} explora la lealtad, la memoria y los dilemas morales del ser humano.`,
  (title, author, genre) =>
    `Una mirada lúcida y apasionante dentro de ${genre.toLowerCase()}. ${author} entrelaza varias vidas separadas por décadas hasta un desenlace inolvidable.`,
  (title, author, genre) =>
    `Cuando una serie de pistas aparentemente inconexas sale a la luz, los personajes de «${title}» descubren que cada decisión deja una huella irreversible.`,
  (title, author, genre) =>
    `Con una prosa precisa y evocadora, ${author} entrega una historia sobre la búsqueda de identidad, los viajes interiores y el poder transformador de las palabras.`
];

function generateUniqueBooks(baseBooks, totalTarget = 500) {
  const books = [...baseBooks];
  const usedTitles = new Set(baseBooks.map((b) => b.title.toLowerCase()));

  let step = 0;
  let guard = 0;
  const maxGuard = totalTarget * 20;

  while (books.length < totalTarget && guard < maxGuard) {
    guard += 1;

    const pIdx = step % TITLE_PREFIXES.length;
    const sIdx = Math.floor(step / TITLE_PREFIXES.length) % TITLE_SUFFIXES.length;
    const cycle = Math.floor(step / (TITLE_PREFIXES.length * TITLE_SUFFIXES.length));
    step += 1;

    const baseTitle = `${TITLE_PREFIXES[pIdx]} ${TITLE_SUFFIXES[sIdx]}`;
    const title =
      cycle === 0
        ? baseTitle
        : `${baseTitle} (${EDITION_TAGS[(cycle - 1) % EDITION_TAGS.length]}${cycle > EDITION_TAGS.length ? ` ${Math.ceil(cycle / EDITION_TAGS.length)}` : ''})`;

    if (usedTitles.has(title.toLowerCase())) {
      continue;
    }
    usedTitles.add(title.toLowerCase());

    const currentNumber = books.length + 1;
    const id = `bk-${String(currentNumber).padStart(3, '0')}`;

    const firstName = FIRST_NAMES[(currentNumber * 7) % FIRST_NAMES.length];
    const lastName = LAST_NAMES[(currentNumber * 11) % LAST_NAMES.length];
    const author = `${firstName} ${lastName}`;

    const genre = GENRES[currentNumber % GENRES.length];
    const coverColor = COVER_PALETTE[currentNumber % COVER_PALETTE.length];
    const price = Number((11.5 + ((currentNumber * 1.73) % 24.5)).toFixed(2));
    const rating = Number((3.9 + ((currentNumber * 3) % 11) / 10).toFixed(1));
    const stock = 2 + (currentNumber % 18);
    const pages = 140 + ((currentNumber * 37) % 480);
    const year = 1950 + (currentNumber % 76);
    const format = FORMATS[currentNumber % FORMATS.length];
    const isbn = `978-84-${String(100 + (currentNumber % 899)).padStart(3, '0')}-${String(1000 + ((currentNumber * 73) % 8999)).padStart(4, '0')}-${currentNumber % 10}`;

    const buildSynopsis = SYNOPSIS_TEMPLATES[currentNumber % SYNOPSIS_TEMPLATES.length];
    const synopsis = buildSynopsis(title, author, genre);

    books.push({
      id,
      title,
      author,
      genre,
      category: genre,
      price,
      rating,
      stock,
      coverColor,
      isbn,
      format,
      pages,
      year,
      synopsis
    });
  }

  return books;
}

export const MOCK_BOOKS = generateUniqueBooks(BASE_BOOKS, 500);
export const mockBooks = MOCK_BOOKS;
