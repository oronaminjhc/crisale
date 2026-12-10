export type Locale = "es" | "en"

const es = {
  skip: "Saltar al contenido",
  languageLabel: "Cambiar idioma. Idioma actual: español.",
  languageCode: "ES",
  soon: "Enlace pendiente",
  nav: {
    collection: "Colección",
    about: "Nosotros",
    instagram: "Instagram",
    preorder: "Preventa",
    menu: "Menú",
    close: "Cerrar",
  },
  hero: {
    index: "001",
    manifesto:
      "Trabajamos con denim que ya tuvo una vida. Lo abrimos, lo volvemos a trazar y lo dejamos listo para otra.",
    line1: "La moda",
    line2: "no termina.",
    line3: "Se transforma.",
    collection: "Colección 001",
    city: "Bogotá, Colombia",
    cta: "Ver colección",
    alt: "Campaña de Crisalé: modelo con la chaqueta bicolor y el bolso de denim, ambos visibles.",
  },
  collection: {
    index: "Colección 001",
    title: "Cuatro piezas.",
    lede: "El mismo denim, otra forma.",
    preorder: "Preordenar",
    interest: "Me interesa",
    status: {
      preorder: "Preventa abierta",
      coming_soon: "Próximamente",
    },
  },
  next: {
    index: "Colección 002",
    name: "Reimagined Workwear",
    status: "Próximamente — en desarrollo",
    headline: "Del trabajo a otra vida.",
    body: "Estamos explorando la transformación de uniformes de trabajo y prendas de protección en nuevas piezas de moda y accesorios. La propuesta se encuentra en fase de discusión y diseño.",
    caption: "Imagen conceptual. Diseño sujeto a cambios.",
    trousers: "Pantalón utilitario",
    bag: "Bolso utilitario",
    trousersAlt:
      "Pantalón utilitario de patchwork en índigo y gris, colgado en una percha. Imagen conceptual de la Colección 002.",
    bagAlt:
      "Bolso utilitario de patchwork en índigo y gris, con cierre y correa. Imagen conceptual de la Colección 002.",
  },
  story: {
    index: "La marca",
    line1: "Una prenda",
    line2: "que ya existía.",
    line3: "Una forma",
    line4: "que todavía no.",
    body: "Crisalé diseña a partir de prendas que ya existen. El denim se abre, se lee y se vuelve a cortar. Cambia la silueta. Permanecen el grano, el desgaste y la costura que ya vivió.",
    imageAlt:
      "Manos guiando denim bajo la aguja de una máquina de coser, durante el trabajo de taller.",
    statementKicker: "Hecho en Bogotá",
    statement:
      "Cada pieza sale de una prenda anterior. No buscamos que parezca nueva. Buscamos que vuelva a ser deseada.",
    statementAlt:
      "Campaña de Crisalé: chaqueta de denim clara, estudio, Bogotá en el origen de la marca.",
  },
  process: {
    index: "El proceso",
    steps: {
      raw: {
        title: "Materia prima",
        body: "Denim que ya tuvo uso. Elegimos las prendas por la tela, la caída y lo que el tiempo dejó visible.",
        alt: "Brazos sosteniendo una pila de jeans doblados, en varios lavados de denim.",
      },
      open: {
        title: "Deconstrucción",
        body: "Descosemos con calma. Cada panel se separa para entender cómo fue construido.",
        alt: "Jeans de distintos lavados colgados en perchas de madera.",
      },
      redesign: {
        title: "Rediseño",
        body: "Un patrón nuevo sobre una tela conocida. La forma cambia. El material sigue siendo el mismo.",
        alt: "Manos guiando denim bajo la aguja, durante el rediseño.",
      },
      final: {
        title: "Pieza final",
        body: "Una prenda terminada, lista para otra etapa. Misma fibra, distinta presencia.",
        alt: "Detalle de la chaqueta de denim de la Colección 001.",
      },
    },
  },
  marquee: {
    pause: "Pausar",
    play: "Continuar",
    label: "Frase en movimiento",
  },
  stitch: {
    message: "Una nueva historia.",
  },
  footer: {
    rights: "Crisalé, Bogotá",
  },
  whatsapp: {
    label: "Escribir por WhatsApp",
    general: "Hola. Quiero información sobre Crisalé.",
  },
  modal: {
    close: "Cerrar",
    size: "Talla",
    quantity: "Cantidad",
    chooseSize: "Elige una talla.",
    decrease: "Disminuir cantidad",
    increase: "Aumentar cantidad",
    message: "Mensaje",
    submitPreorder: "Continuar en WhatsApp",
    submitInterest: "Avisar por WhatsApp",
    preorderNote: "La preventa se confirma por WhatsApp. No hay pago en línea.",
    interestNote: "Esto no reserva la pieza. Solo deja tu interés.",
    earlyNote: "Preventa anticipada. La disponibilidad se confirma por WhatsApp.",
  },
  messages: {
    preorder: (fields: OrderFields) =>
      [
        "Hola. Quiero preordenar una pieza de Crisalé.",
        "",
        "Colección: 001",
        `Producto: ${fields.product}`,
        fields.size ? `Talla: ${fields.size}` : null,
        `Cantidad: ${fields.quantity}`,
        "",
        "Quedo pendiente de la confirmación.",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    interest: (fields: OrderFields) =>
      [
        "Hola. Me interesa una pieza de Crisalé.",
        "",
        "Colección: 001",
        `Producto: ${fields.product}`,
        fields.size ? `Talla: ${fields.size}` : null,
        `Cantidad: ${fields.quantity}`,
        "",
        "¿Me avisan cuando abra la preventa?",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
  },
}

export type OrderFields = {
  product: string
  size?: string
  quantity: number
}

const en: typeof es = {
  skip: "Skip to content",
  languageLabel: "Change language. Current language: English.",
  languageCode: "EN",
  soon: "Link pending",
  nav: {
    collection: "Collection",
    about: "About",
    instagram: "Instagram",
    preorder: "Pre-order",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    index: "001",
    manifesto:
      "We work with denim that has already lived. We open it, trace it again, and leave it ready to be worn once more.",
    line1: "Fashion",
    line2: "does not end.",
    line3: "It transforms.",
    collection: "Collection 001",
    city: "Bogotá, Colombia",
    cta: "View collection",
    alt: "Crisalé campaign: a model wearing the two-tone jacket and the denim bag, both fully visible.",
  },
  collection: {
    index: "Collection 001",
    title: "Four pieces.",
    lede: "The same denim, another form.",
    preorder: "Pre-order",
    interest: "Register interest",
    status: {
      preorder: "Pre-order open",
      coming_soon: "Coming soon",
    },
  },
  next: {
    index: "Collection 002",
    name: "Reimagined Workwear",
    status: "Coming soon — in development",
    headline: "From work into another life.",
    body: "We are exploring how work uniforms and protective garments can become new fashion pieces and accessories. The proposal is still in discussion and design.",
    caption: "Conceptual image. The design may change.",
    trousers: "Utility trousers",
    bag: "Utility bag",
    trousersAlt:
      "Conceptual utility trousers in indigo and grey patchwork, hanging on a hanger for Collection 002.",
    bagAlt:
      "Conceptual utility bag in indigo and grey patchwork, with a zip and a wrist strap, for Collection 002.",
  },
  story: {
    index: "The house",
    line1: "A garment",
    line2: "that already existed.",
    line3: "A form",
    line4: "still waiting.",
    body: "Crisalé designs from clothes that already exist. Denim is opened, read, and cut again. The silhouette changes. The grain, the wear, and the stitch that has already lived stay.",
    imageAlt:
      "Hands guiding denim under a sewing-machine needle in the studio.",
    statementKicker: "Made in Bogotá",
    statement:
      "Every piece begins as a garment that came before it. We are not trying to make it look new. We want it to be wanted again.",
    statementAlt:
      "Crisalé campaign: a light denim jacket, studio portrait.",
  },
  process: {
    index: "The process",
    steps: {
      raw: {
        title: "Raw material",
        body: "Denim that has already been worn. Pieces are chosen for the cloth, the drape, and what time left visible.",
        alt: "Arms holding a stack of folded jeans in several denim washes.",
      },
      open: {
        title: "Deconstruction",
        body: "Seams come apart slowly. Each panel is separated to understand how it was built.",
        alt: "Jeans in different washes hanging on wooden hangers.",
      },
      redesign: {
        title: "Redesign",
        body: "A new pattern on a known cloth. The form changes. The material does not.",
        alt: "Hands guiding denim under the needle while the piece is redesigned.",
      },
      final: {
        title: "Final piece",
        body: "A finished garment, ready for another stage. Same fiber, a different presence.",
        alt: "Detail of the Collection 001 denim jacket.",
      },
    },
  },
  marquee: {
    pause: "Pause",
    play: "Play",
    label: "Moving phrase",
  },
  stitch: {
    message: "A new story.",
  },
  footer: {
    rights: "Crisalé, Bogotá",
  },
  whatsapp: {
    label: "Message on WhatsApp",
    general: "Hello. I would like to know more about Crisalé.",
  },
  modal: {
    close: "Close",
    size: "Size",
    quantity: "Quantity",
    chooseSize: "Choose a size.",
    decrease: "Decrease quantity",
    increase: "Increase quantity",
    message: "Message",
    submitPreorder: "Continue on WhatsApp",
    submitInterest: "Send interest on WhatsApp",
    preorderNote: "The pre-order is confirmed on WhatsApp. There is no online payment.",
    interestNote: "This does not reserve the piece. It only registers your interest.",
    earlyNote: "Early pre-order. Availability is confirmed on WhatsApp.",
  },
  messages: {
    preorder: (fields) =>
      [
        "Hello. I would like to pre-order a Crisalé piece.",
        "",
        "Collection: 001",
        `Product: ${fields.product}`,
        fields.size ? `Size: ${fields.size}` : null,
        `Quantity: ${fields.quantity}`,
        "",
        "I will wait for confirmation.",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    interest: (fields) =>
      [
        "Hello. I am interested in a Crisalé piece.",
        "",
        "Collection: 001",
        `Product: ${fields.product}`,
        fields.size ? `Size: ${fields.size}` : null,
        `Quantity: ${fields.quantity}`,
        "",
        "Please let me know when the pre-order opens.",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
  },
}

export const dictionary = { es, en }

export type Dictionary = typeof es
