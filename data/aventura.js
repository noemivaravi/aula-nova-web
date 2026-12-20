/* Estación NOVA · aventura 3D. Historia y sectores (uno por módulo).
   Los retos de cada terminal salen del reto integrador del módulo (data/retos.js). */
window.AULA_AVENTURA = {
  titulo: "Estación NOVA",
  intro: [
    "Bit: ¡Por fin despiertas! Soy Bit, el robot de mantenimiento de la Estación NOVA.",
    "Bit: Una tormenta solar ha frito los sistemas. Las puertas están bloqueadas y nadie puede salir del sector.",
    "Bit: Cada terminal que brilla en naranja guarda un núcleo de energía. Resuelve su reto y el núcleo vuelve a funcionar.",
    "Bit: Con todos los núcleos encendidos se abre la compuerta del fondo. ¡Vamos allá!"
  ],
  controles: "Muévete con WASD o las flechas (en el móvil, con el joystick). Gira arrastrando. Acércate a un terminal y pulsa E o el botón Usar.",
  sectores: {
    "Bases de Datos": {
      nombre: "Sector Archivo", color: "#3b82f6",
      historia: "Bit: Este es el Archivo. Aquí la estación guarda los datos del taller de bicis BiciNOVA, que está en la cubierta 3. Sin él, nadie sabe qué bicis hay que reparar.",
      terminales: ["Almacén de datos", "Mesa de diseño E/R", "Normalizador", "Forja de tablas", "Consola de consultas", "Informes del taller"],
      final: "Bit: ¡El Archivo vuelve a responder! Los datos del taller están a salvo."
    },
    "Gestión de Bases de Datos": {
      nombre: "Sector Torneo", color: "#f97316",
      historia: "Bit: En este sector se organiza el torneo de e-sports de la estación. La tabla de jugadores está bloqueada y hay que recuperarla.",
      terminales: ["Registro de equipos", "Ampliación de fichas", "Filtro de jugadores", "Ranking", "Buscador", "Marcador final"],
      final: "Bit: ¡La clasificación vuelve a estar en pantalla! Que empiece el torneo."
    },
    "Lenguajes de Marcas": {
      nombre: "Sector Festival", color: "#38bdf8",
      historia: "Bit: Aquí se hacen las pantallas del festival de la estación. La tormenta ha descolocado toda la web: etiquetas, estilos y cajas flex.",
      terminales: ["Esqueleto HTML", "Etiquetas", "Pintor CSS", "Caja flexible", "Cartelera", "Pie de pantalla"],
      final: "Bit: ¡La web del festival brilla otra vez en todas las pantallas!"
    },
    "Digitalización": {
      nombre: "Sector Taller Conectado", color: "#14b8a6",
      historia: "Bit: El taller conectado fabrica las piezas de la estación. Hay que volver a poner en marcha sus sensores, su nube y su plan digital.",
      terminales: ["Economía circular", "Tecnologías", "Nube", "Sensores", "Plan digital", "Datos del taller"],
      final: "Bit: ¡El taller vuelve a producir y no se tira nada!"
    },
    "Transformación del Sistema Productivo": {
      nombre: "Sector Empresa", color: "#8b5cf6",
      historia: "Bit: Este sector es la empresa que gestiona la estación. Sus procesos se han desordenado y hay que organizarlos de nuevo.",
      terminales: ["Organigrama", "Procesos", "Tablero Kanban", "Calidad", "Costes", "Plan de mejora"],
      final: "Bit: ¡La empresa vuelve a funcionar como un reloj!"
    }
  }
};
