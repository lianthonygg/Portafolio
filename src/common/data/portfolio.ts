export type Locale = "en" | "es";

export type Project = {
  slug: string;
  name: string;
  kind: { en: string; es: string };
  status: { en: string; es: string };
  statusTone: "live" | "beta" | "building";
  summary: { en: string; es: string };
  challenge: { en: string; es: string };
  solution: { en: string; es: string };
  features: { en: string[]; es: string[] };
  architecture: { en: string; es: string };
  stack: string[];
  image: string;
  demo?: string;
  ownership: { en: string; es: string };
};

export const projects: Project[] = [
  {
    slug: "ultra-technick",
    name: "Ultra Technick",
    kind: { en: "Client platform", es: "Plataforma para cliente" },
    status: { en: "Live", es: "En línea" },
    statusTone: "live",
    summary: {
      en: "A digital platform for an automotive workshop in Matanzas, bringing services, spare parts and business management together.",
      es: "Una plataforma digital para un taller automotriz de Matanzas que reúne servicios, repuestos y gestión del negocio.",
    },
    challenge: {
      en: "The workshop needed one online destination to present its services, showcase spare parts and manage business information. The team also needed to keep content up to date without depending on a developer for every change.",
      es: "El taller necesitaba un único lugar en internet para presentar sus servicios, mostrar sus repuestos y gestionar la información del negocio. También necesitaba mantener el contenido actualizado sin depender de un programador para cada cambio.",
    },
    solution: {
      en: "A complete platform with a public-facing website and an administration system. Customers can explore workshop services and browse a mobile-friendly spare-parts catalogue, while the team manages services and products from its own panel.",
      es: "Una plataforma completa con un sitio público y un sistema de administración. Los clientes pueden consultar los servicios del taller y explorar un catálogo de repuestos adaptado a móviles, mientras el equipo gestiona servicios y productos desde su propio panel.",
    },
    features: {
      en: [
        "Workshop service presentation",
        "Mobile-friendly spare-parts catalogue",
        "Business management panel",
        "Responsive experience across devices",
        "Backend API connected to the public website",
      ],
      es: [
        "Presentación de los servicios del taller",
        "Catálogo de repuestos adaptado a móviles",
        "Panel de gestión del negocio",
        "Experiencia adaptable a distintos dispositivos",
        "API backend conectada con el sitio público",
      ],
    },
    architecture: {
      en: "The platform is split into two main layers: a .NET backend that stores and serves business data, and a Next.js website that presents it to customers.",
      es: "La plataforma se divide en dos capas principales: un backend en .NET que almacena y sirve los datos del negocio, y un sitio web en Next.js que los presenta a los clientes.",
    },
    stack: [".NET", "Next.js"],
    image: "/projects/ultra-technick/inicio.webp",
    demo: "https://utksparts.com",
    ownership: { en: "Client project", es: "Proyecto para cliente" },
  },
  {
    slug: "vitalcuba",
    name: "VitalCuba",
    kind: {
      en: "Mobile product · Own product",
      es: "Producto móvil · Producto propio",
    },
    status: { en: "Public in Google Play", es: "Público en Google Play" },
    statusTone: "beta",
    summary: {
      en: "A personal fitness and nutrition companion with tailored plans, guided workouts and daily health tracking.",
      es: "Un compañero de entrenamiento y nutrición con planes personalizados, rutinas guiadas y seguimiento diario.",
    },
    challenge: {
      en: "People often split their fitness routine across several apps: one for workouts, another for food tracking and another for body measurements. Those tools rarely work together, and generic plans do not account for each person's goals, level or training environment.",
      es: "Muchas personas reparten su rutina entre varias aplicaciones: una para entrenar, otra para registrar comidas y otra para anotar medidas corporales. Esas herramientas casi nunca trabajan juntas y los planes genéricos no tienen en cuenta los objetivos, el nivel ni el lugar donde entrena cada persona.",
    },
    solution: {
      en: "VitalCuba starts by understanding the person. It uses their goal, experience level and training location to create a plan and explain why it is recommended. The app then brings workouts, meals, macros, hydration and body progress into one daily experience.",
      es: "VitalCuba empieza por conocer a la persona. Utiliza su objetivo, nivel y lugar de entrenamiento para crear un plan y explicar por qué lo recomienda. Después reúne entrenamientos, comidas, macronutrientes, hidratación y evolución corporal en una sola experiencia diaria.",
    },
    features: {
      en: [
        "Personalized training and nutrition plans",
        "Step-by-step guided routines",
        "Meal and macronutrient tracking",
        "Daily hydration tracking",
        "Body measurements and progress history",
        "Streaks, levels and achievements",
      ],
      es: [
        "Planes personalizados de entrenamiento y nutrición",
        "Rutinas guiadas paso a paso",
        "Registro de comidas y macronutrientes",
        "Seguimiento diario de hidratación",
        "Medidas corporales e historial de progreso",
        "Rachas, niveles y logros",
      ],
    },
    architecture: {
      en: "Built with Kotlin Multiplatform, sharing core application logic between Android and iOS. Android is the first platform moving through the release process. Sign-in supports email and Google accounts.",
      es: "Desarrollada con Kotlin Multiplatform, compartiendo la lógica principal entre Android e iOS. Android es la primera plataforma en avanzar por el proceso de publicación. El acceso admite correo electrónico y cuentas de Google.",
    },
    stack: ["Kotlin Multiplatform", "Android", "Google Sign-In"],
    image: "/projects/vitalcuba/inicio.webp",
    demo: "https://vitalcuba.fluqore.com",
    ownership: {
      en: "Product built at Fluqore",
      es: "Producto desarrollado en Fluqore",
    },
  },
  {
    slug: "qvazo-market",
    name: "Qvazo Market",
    kind: {
      en: "Marketplace · Own product",
      es: "Marketplace · Producto propio",
    },
    status: { en: "In development", es: "En desarrollo" },
    statusTone: "building",
    summary: {
      en: "A marketplace connecting buyers and sellers through a coordinated website, mobile app and administration panel.",
      es: "Un marketplace que conecta compradores y vendedores mediante un sitio web, una aplicación móvil y un panel administrativo.",
    },
    challenge: {
      en: "Buying and selling online requires more than a product listing. The experience needs to connect the public marketplace, seller activity and platform operations without fragmenting the product across disconnected tools.",
      es: "Comprar y vender en línea requiere algo más que publicar productos. La experiencia debe conectar el marketplace público, la actividad de los vendedores y la operación de la plataforma sin fragmentar el producto en herramientas desconectadas.",
    },
    solution: {
      en: "Qvazo Market is being developed as three coordinated parts: a browser-based marketplace, a mobile application and an administration panel. They share a common product foundation so activity across the experience can stay connected.",
      es: "Qvazo Market se está desarrollando como tres piezas coordinadas: un marketplace web, una aplicación móvil y un panel de administración. Comparten una misma base de producto para mantener conectada la actividad entre las distintas experiencias.",
    },
    features: {
      en: [
        "Public marketplace website",
        "Mobile application experience",
        "Administration panel",
        "Connected buyer and seller workflows",
      ],
      es: [
        "Sitio web público del marketplace",
        "Experiencia mediante aplicación móvil",
        "Panel de administración",
        "Flujos conectados para compradores y vendedores",
      ],
    },
    architecture: {
      en: "The product is organized around three connected surfaces: web, app and administration. The implementation is in progress; specific framework and infrastructure details are intentionally not published here yet.",
      es: "El producto se organiza alrededor de tres superficies conectadas: web, aplicación y administración. La implementación sigue en curso; por eso todavía no publicamos aquí detalles concretos de frameworks e infraestructura.",
    },
    stack: ["Web", "Mobile app", "Admin panel"],
    image: "/projects/qvazo-market/inicio.webp",
    demo: "https://qvazomarket.com",
    ownership: {
      en: "Product built at Fluqore",
      es: "Producto desarrollado en Fluqore",
    },
  },
];

export const copy = {
  en: {
    nav: ["About", "Selected work", "Experience", "Contact"],
    availability: "Open to opportunities",
    heroKicker: "Full Stack Developer · Product-minded Engineer",
    heroLine1: "Engineering",
    heroLine2: "digital",
    heroLine3: "experiences.",
    heroDescription:
      "I design and build digital products — from intuitive interfaces to the systems and APIs that power them.",
    workCta: "Explore selected work",
    contactCta: "Let's talk",
    scroll: "Scroll to explore",
    introKicker: "A little about me",
    introTitle: "I care about how it works — and how it feels.",
    introBody:
      "I'm Li Anthony, a Full Stack Developer focused on building useful digital products. I enjoy moving between product thinking, interface design and engineering: understanding a problem, shaping a clear experience and building the technology behind it.",
    introNote:
      "Currently studying Computer Science Engineering at UCI, while continuing to build real products.",
    projectsKicker: "Selected work",
    projectsTitle: "A few things I've been building.",
    projectsBody:
      "Client work and independent products — each with a real problem to solve.",
    viewCase: "Explore case study",
    experienceKicker: "Experience",
    experienceTitle: "From interface to infrastructure.",
    experienceBody:
      "I work across the stack, collaborating on user-facing experiences and the systems behind them.",
    exp1Role: "Full Stack Developer",
    exp1Company: "Ultra Technick · Client project",
    exp1Body:
      "Building a connected digital platform for an automotive business, combining a Next.js experience with a .NET backend and business management capabilities.",
    exp2Role: "Frontend Developer",
    exp2Company: "NUXXO Luxury Rental",
    exp2Body:
      "Working on frontend experience, interface flows, authentication and session handling for a luxury vehicle rental platform.",
    stackKicker: "Toolkit",
    stackTitle: "Tools I use to turn ideas into products.",
    stackBody:
      "A practical toolkit across frontend, backend, mobile and delivery.",
    contactKicker: "Have something in mind?",
    contactTitle: "Let's build something that matters.",
    contactBody:
      "If you're looking for someone who can think through the product and build the technology, I'd be glad to hear about it.",
    email: "Send me an email",
    footer: "Designed and built by Li Anthony.",
    statusLive: "Live",
    statusBeta: "Closed testing",
    statusBuilding: "In development",
  },
  es: {
    nav: ["Sobre mí", "Proyectos", "Experiencia", "Contacto"],
    availability: "Abierto a oportunidades",
    heroKicker: "Desarrollador Full Stack · Ingeniero orientado al producto",
    heroLine1: "Ingeniería de",
    heroLine2: "experiencias",
    heroLine3: "digitales.",
    heroDescription:
      "Diseño y desarrollo productos digitales: desde interfaces intuitivas hasta los sistemas y las APIs que las hacen funcionar.",
    workCta: "Explorar proyectos",
    contactCta: "Hablemos",
    scroll: "Desliza para explorar",
    introKicker: "Un poco sobre mí",
    introTitle: "Me importa cómo funciona y cómo se siente.",
    introBody:
      "Soy Li Anthony, desarrollador Full Stack enfocado en construir productos digitales útiles. Me gusta moverme entre la visión de producto, el diseño de interfaces y la ingeniería: entender un problema, crear una experiencia clara y desarrollar la tecnología que hay detrás.",
    introNote:
      "Actualmente estudio Ingeniería en Ciencias Informáticas en la UCI, mientras continúo construyendo productos reales.",
    projectsKicker: "Proyectos seleccionados",
    projectsTitle: "Algunas cosas que estoy construyendo.",
    projectsBody:
      "Proyectos para clientes y productos propios, cada uno con un problema real que resolver.",
    viewCase: "Ver caso de estudio",
    experienceKicker: "Experiencia",
    experienceTitle: "De la interfaz a la infraestructura.",
    experienceBody:
      "Trabajo en distintas capas del stack, combinando experiencias para usuarios con los sistemas que las hacen posibles.",
    exp1Role: "Desarrollador Full Stack",
    exp1Company: "Ultra Technick · Proyecto para cliente",
    exp1Body:
      "Desarrollo de una plataforma digital conectada para un negocio automotriz, combinando una experiencia en Next.js con un backend en .NET y herramientas de gestión.",
    exp2Role: "Desarrollador Frontend",
    exp2Company: "NUXXO Luxury Rental",
    exp2Body:
      "Trabajo en la experiencia frontend, flujos de interfaz, autenticación y gestión de sesiones para una plataforma de alquiler de vehículos de lujo.",
    stackKicker: "Herramientas",
    stackTitle: "Tecnologías para convertir ideas en productos.",
    stackBody:
      "Un conjunto práctico de herramientas para frontend, backend, móvil y despliegue.",
    contactKicker: "¿Tienes algo en mente?",
    contactTitle: "Construyamos algo que valga la pena.",
    contactBody:
      "Si buscas a alguien que pueda pensar el producto y construir la tecnología, me encantará conocer tu idea.",
    email: "Escríbeme",
    footer: "Diseñado y desarrollado por Li Anthony.",
    statusLive: "En línea",
    statusBeta: "Prueba cerrada",
    statusBuilding: "En desarrollo",
  },
};
