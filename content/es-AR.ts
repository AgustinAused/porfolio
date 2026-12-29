export const profile = {
  firstName: "Agustín",
  lastName: "Aused",
  city: "Buenos Aires",
  country: "Argentina",
  email: "agus.aused@gmail.com",
  intro:
    "Trabajo con sistemas bancarios en mainframe. Fuera del banco, desarrollo software y estoy aprendiendo electrónica.",
  education: "Estudio Desarrollo de Software en la UADE.",
  interests:
    "Me interesa investigar cómo combinar software y electrónica para diseñar dispositivos que les den más autonomía a personas con discapacidad.",
  socials: [
    { name: "GitHub", url: "https://github.com/AgustinAused" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/agustinaused" },
  ],
};

export const name = `${profile.firstName} ${profile.lastName}`;

export const projects = [
  {
    name: "propuesta.lat",
    description: "Una herramienta para convertir los requerimientos de un cliente en propuestas comerciales mediante inteligencia artificial.",
    url: "https://propuesta.lat/",
    destination: "Visitar el sitio",
  },
  {
    name: "LearnHub",
    description: "Desarrollé junto a un compañero una plataforma para publicar, contratar y calificar servicios educativos.",
    url: "https://github.com/AgustinAused/LearnHub",
    destination: "Ver el código en GitHub",
  },
];

export const experience = [
  {
    organization: "Banco Galicia",
    role:
      "Me dedico principalmente al soporte de CICS. También trabajo con z/OS Connect y colaboro en tareas de sistema operativo, almacenamiento y automatización.",
    period: "Sep 2024 – presente",
  },
  {
    organization: "HSBC Argentina",
    role: "Pasantía en el equipo de mainframe y operaciones.",
    period: "Abr 2023 – sep 2024",
  },
  {
    organization: "Arcos Dorados",
    role: "Atención al público en McDonald’s.",
    period: "Dic 2021 – abr 2023",
  },
];

export const labels = {
  home: "Volver al inicio",
  navigation: "Navegación principal",
  skip: "Saltar al contenido",
  projects: "Proyectos",
  experience: "Recorrido",
  contact: "Contacto",
  signature: "Una letra, dos códigos",
  compactSignature: "Dos A, un bit de diferencia",
  signatureExplanation:
    "Mis dos iniciales son la letra A. Entre su representación en EBCDIC, usado en mainframe, y en ASCII cambia un solo bit.",
};
