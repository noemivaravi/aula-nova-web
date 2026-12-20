/* Aula NOVA · BLOG DE NOTICIAS (lo lee comunidad.html y el recuadro «Noticias» de cada aula).

   CÓMO AÑADIR UNA NOTICIA (para quien lleve las noticias):
   1. Copia una entrada de las de abajo y pégala la PRIMERA de la lista "entradas".
   2. Cambia los campos. No borres las antiguas: el blog las agrupa solo por semanas
      y las semanas anteriores quedan en el archivo.
   3. Cambia "actualizado" a la fecha de hoy.

   Campos:
   - id: único, sin espacios. Recomendado: fecha + palabra clave ("2026-12-19-gemini").
   - fecha: "AAAA-MM-DD" (día de la noticia). Decide en qué semana sale.
   - categoria: texto corto ("Noticias IA", "Programación", "Ciberseguridad", "Bases de datos"…).
   - cursos: ["todos"] o los que toque: "dam", "asir", "daw", "smr".
   - titulo y resumen: en español, claros y cortos (2-3 frases). Sin datos de alumnos.
   - porque (opcional): una frase de «por qué te interesa».
   - fuente: nombre del medio. Si está en inglés, añade "(en inglés)".
   - url: enlace a la noticia, siempre https://
   - video (opcional): enlace https://www.youtube.com/watch?v=… para mostrar su miniatura.
   - comentarios: [] (los añade la profesora tras moderarlos).
   Nunca: enlaces al Drive personal, nombres de alumnos, contenido no apto para menores. */
window.AULA_NOTICIAS = {
 "actualizado": "2026-12-19",
 "entradas": [
  {
   "id": "2026-12-19-gemini-helium",
   "fecha": "2026-12-19",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Google lanza Gemini Helium, un modelo rápido y barato para agentes",
   "resumen": "Google presenta Gemini Helium, pensado para programar, automatizar tareas y trabajar con agentes de IA. Según Artificial Analysis, rinde como los mejores modelos en razonamiento gastando menos tokens.",
   "porque": "Modelos más baratos y rápidos son los que acabaréis usando en las prácticas y en la empresa.",
   "fuente": "The Decoder (en inglés)",
   "url": "https://the-decoder.com/google-launches-gemini-helium-a-fast-new-ai-model-for-everyday-work-and-ai-agents/",
   "comentarios": []
  },
  {
   "id": "2026-12-19-gpt-live",
   "fecha": "2026-12-19",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "ChatGPT ya puede ver lo que enseñas a la cámara mientras habla contigo",
   "resumen": "OpenAI sustituye el modo de voz avanzado por GPT-Live-1.2, que entiende vídeo en directo y comenta lo que muestra la cámara o la pantalla compartida mientras conversa.",
   "fuente": "OpenAI (en inglés)",
   "url": "https://openai.com/index/introducing-gpt-live-1-2",
   "comentarios": []
  },
  {
   "id": "2026-12-18-quick-write",
   "fecha": "2026-12-18",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Claude permite dictar texto en casi cualquier aplicación del ordenador",
   "resumen": "Anthropic lanza en beta Quick Write: con un atajo de teclado dictas y el texto aparece en la aplicación que tengas abierta (Windows, Mac y Linux), ya limpio de muletillas.",
   "fuente": "The Verge (en inglés)",
   "url": "https://www.theverge.com/ai-artificial-intelligence/1058421/anthropic-claude-quick-write-dictation",
   "comentarios": []
  },
  {
   "id": "2026-12-17-lovable-movil",
   "fecha": "2026-12-17",
   "categoria": "Programación",
   "cursos": [
    "dam",
    "daw"
   ],
   "titulo": "Lovable ya crea apps nativas para iOS y Android sin programar",
   "resumen": "La herramienta de «vibe coding» Lovable permite crear apps móviles nativas, probarlas y enviarlas a las tiendas de Apple y Google, que siguen teniendo la última palabra para aprobarlas.",
   "porque": "Saber programar sigue siendo clave para revisar, arreglar y mantener lo que genera la IA.",
   "fuente": "TechCrunch (en inglés)",
   "url": "https://techcrunch.com/2026/12/17/lovable-now-lets-you-vibe-code-native-ios-and-android-apps/",
   "comentarios": []
  },
  {
   "id": "2026-12-17-mistral",
   "fecha": "2026-12-17",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Mistral, la IA europea, lanza dos modelos abiertos y baratos",
   "resumen": "La empresa francesa publica Nano y Flash 5, dos modelos de pesos abiertos. Mistral 5 Flash es, según los análisis, el mejor modelo abierto hecho fuera de China.",
   "porque": "Los modelos abiertos se pueden instalar en tu propio equipo o servidor, sin enviar datos fuera.",
   "fuente": "TechCrunch (en inglés)",
   "url": "https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/",
   "comentarios": []
  },
  {
   "id": "2026-12-17-titanium",
   "fecha": "2026-12-17",
   "categoria": "Ciberseguridad",
   "cursos": [
    "asir",
    "smr",
    "daw"
   ],
   "titulo": "Google crea una IA que busca fallos de seguridad y ya ha encontrado 140 en Chromium",
   "resumen": "Gemini Titanium localiza vulnerabilidades en el software, propone cómo arreglarlas y simula ataques para que los equipos de defensa se preparen.",
   "porque": "La IA ya forma parte del trabajo diario de los administradores de sistemas y de ciberseguridad.",
   "fuente": "Google (en inglés)",
   "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
   "comentarios": []
  },
  {
   "id": "2026-12-17-empleo",
   "fecha": "2026-12-17",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "¿La IA quita trabajo? Un estudio no ve efecto en el paro, pero sí menos contratos junior",
   "resumen": "Anthropic analiza el empleo en EE. UU.: de momento no hay un efecto claro en paro ni sueldos, la productividad sube en los sectores que más usan IA y se contrata menos a perfiles junior.",
   "porque": "Os afecta directamente: las prácticas y un buen portfolio marcan la diferencia para entrar.",
   "fuente": "The Decoder (en inglés)",
   "url": "https://the-decoder.com/ai-isnt-killing-us-jobs-yet-anthropic-says/",
   "comentarios": []
  },
  {
   "id": "2026-12-16-colegios",
   "fecha": "2026-12-16",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Los centros educativos podrán desactivar la IA en el buscador de Google",
   "resumen": "Tras un acuerdo con la FTC de EE. UU. sobre la privacidad de menores, Google dejará a colegios e institutos apagar las funciones de IA de la Búsqueda sin quitar el buscador.",
   "fuente": "TechCrunch (en inglés)",
   "url": "https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/",
   "comentarios": []
  },
  {
   "id": "2026-12-16-adobe",
   "fecha": "2026-12-16",
   "categoria": "Aplicaciones",
   "cursos": [
    "smr",
    "daw"
   ],
   "titulo": "Photoshop y Lightroom ya tienen un interruptor para apagar la IA generativa",
   "resumen": "Adobe añade una preferencia para desactivar las funciones generativas manteniendo herramientas como «Seleccionar sujeto». No afecta a los plugins de terceros.",
   "fuente": "Adobe (en inglés)",
   "url": "https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud",
   "comentarios": []
  },
  {
   "id": "2026-12-17-astra-privacidad",
   "fecha": "2026-12-17",
   "categoria": "Privacidad",
   "cursos": [
    "todos"
   ],
   "titulo": "El debate de la semana: una IA que adivina un PIN viendo cómo se teclea",
   "resumen": "Se ha hecho viral que GPT-6.3 Astra deduce un PIN mirando un vídeo, reconstruye documentos triturados o lee letra a mano difícil. No son técnicas nuevas, pero ahora están al alcance de cualquiera.",
   "porque": "Tapa el teclado al poner un PIN y piensa qué vídeos o fotos publicas.",
   "fuente": "The Verge (en inglés)",
   "url": "https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine",
   "comentarios": []
  },
  {
   "id": "2026-12-15-agentes-escritorio",
   "fecha": "2026-12-15",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "La IA empieza a usar el ordenador por ti: Skydive de ChatGPT y el agente de Gemini",
   "resumen": "OpenAI lanza Skydive para Mac, que sigue la pantalla en directo y ejecuta tareas que le pides. Google abre gratis el uso del ordenador de Gemini en macOS y rehace Gemini como un agente en un único hilo.",
   "fuente": "The Verge (en inglés)",
   "url": "https://www.theverge.com/ai-artificial-intelligence/1055846/openai-skydive-chatgpt-computer-use",
   "comentarios": []
  },
  {
   "id": "2026-12-16-lyria",
   "fecha": "2026-12-16",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Lyria 4: la IA musical de Google que primero diseña la estructura de la canción",
   "resumen": "Google DeepMind presenta Lyria 4, que decide antes las secciones, el tempo y los instrumentos y después genera el tema.",
   "fuente": "Google DeepMind (en inglés)",
   "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/",
   "comentarios": []
  },
  {
   "id": "2026-12-08-datagrip",
   "fecha": "2026-12-08",
   "categoria": "Bases de datos",
   "cursos": [
    "dam",
    "asir"
   ],
   "titulo": "DataGrip llega gratis a VS Code, con ayuda para agentes de IA",
   "resumen": "JetBrains lleva las herramientas de bases de datos de DataGrip a VS Code como extensión gratuita, con más de 40 bases de datos. Los agentes de IA pueden consultar el esquema y lanzar SQL, y tú apruebas o bloqueas cada operación.",
   "porque": "Una herramienta profesional y gratuita para practicar SQL desde el mismo editor.",
   "fuente": "JetBrains (en inglés)",
   "url": "https://blog.jetbrains.com/datagrip/2026/12/08/datagrip-comes-to-vs-code-database-tools-for-you-and-your-ai-agents/",
   "comentarios": []
  },
  {
   "id": "2026-12-10-github-desktop",
   "fecha": "2026-12-10",
   "categoria": "Programación",
   "cursos": [
    "dam",
    "daw",
    "asir"
   ],
   "titulo": "GitHub Desktop 4.0 propone commits con ayuda de Copilot",
   "resumen": "Copilot separa los cambios en commits pequeños y les escribe el mensaje. Además, cada cuenta de GitHub tiene su propia identidad de autor.",
   "fuente": "GitHub (en inglés)",
   "url": "https://blog.github.com/changelog/2026-12-10-github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/",
   "comentarios": []
  },
  {
   "id": "2026-12-09-posthog",
   "fecha": "2026-12-09",
   "categoria": "Ciberseguridad",
   "cursos": [
    "asir",
    "smr",
    "dam",
    "daw"
   ],
   "titulo": "Roban 329 claves de API guardadas en texto plano",
   "resumen": "Un atacante encadenó varias vulnerabilidades de PostHog y se llevó claves de Google, OpenAI, Anthropic y otros que estaban guardadas sin cifrar. La empresa las revocó y cerró sesiones.",
   "porque": "Lección práctica: nunca guardes contraseñas ni claves sin cifrar, ni las subas a un repositorio.",
   "fuente": "PostHog (en inglés)",
   "url": "https://posthog.com/blog/posthog-attack-dec-2026",
   "comentarios": []
  },
  {
   "id": "not-01",
   "fecha": "2026-12-09",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "Empresas de IA alertaron a la NSA sobre el cifrado… y otras 4 noticias de la semana",
   "resumen": "Pulso IA, semana 30 nov–6 dic 2026. En 1 minuto: alerta por el cifrado y criptografía post-cuántica; Anthropic pisa el freno; Amazon regala Ergo; cae el rompecabezas de ARC Prize.",
   "fuente": "YouTube",
   "url": "https://www.youtube.com/watch?v=CwPrhscPaz0",
   "video": "https://www.youtube.com/watch?v=CwPrhscPaz0",
   "comentarios": []
  },
  {
   "id": "not-02",
   "fecha": "2026-12-09",
   "categoria": "Noticias IA",
   "cursos": [
    "todos"
   ],
   "titulo": "OpenAI y Anthropic dicen hallar fallas en el cifrado de internet",
   "resumen": "yourNews. En 1 minuto: debilidades en el cifrado sin amenaza inmediata; YouTube recorta pagos a música totalmente artificial; jefes de la IA plantean ponerle freno.",
   "fuente": "YouTube",
   "url": "https://www.youtube.com/watch?v=ZXzmnpQA-qU",
   "video": "https://www.youtube.com/watch?v=ZXzmnpQA-qU",
   "comentarios": []
  },
  {
   "id": "not-03",
   "fecha": "2026-12-09",
   "categoria": "Noticias de informática",
   "cursos": [
    "todos"
   ],
   "titulo": "Microsoft pide una ley para regular la IA peligrosa | Tecnología Hoy",
   "resumen": "9 dic 2026. En 1 minuto: Google presenta Nano Banana 3; Samsung sube la DRAM 15–20 %; martes de parches récord de Microsoft (+1.500 fallos).",
   "fuente": "YouTube",
   "url": "https://www.youtube.com/watch?v=rPLBaJYWmsg",
   "video": "https://www.youtube.com/watch?v=rPLBaJYWmsg",
   "comentarios": []
  },
  {
   "id": "not-04",
   "fecha": "2026-12-09",
   "categoria": "Noticias de informática",
   "cursos": [
    "todos"
   ],
   "titulo": "Tecnología al Día – 8 de diciembre de 2026",
   "resumen": "En 1 minuto: Meta lanza Muse Charm; contexto portable entre agentes; día cero en Exchange y brecha de DoorDash.",
   "fuente": "YouTube",
   "url": "https://www.youtube.com/watch?v=L6-q8M_7lZ4",
   "video": "https://www.youtube.com/watch?v=L6-q8M_7lZ4",
   "comentarios": []
  },
  {
   "id": "not-05",
   "fecha": "2026-12-09",
   "categoria": "Ciberseguridad",
   "cursos": [
    "todos"
   ],
   "titulo": "Podcast Sec + IA local: NemesIIS 9,8, robo de sesión en Teams y brecha de IONOS",
   "resumen": "Vídeo sobre ciberseguridad e IA local.",
   "fuente": "YouTube",
   "url": "https://www.youtube.com/watch?v=s9WUS4jRx68",
   "video": "https://www.youtube.com/watch?v=s9WUS4jRx68",
   "comentarios": []
  }
 ]
};
