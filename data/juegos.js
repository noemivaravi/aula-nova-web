/* Juegos para practicar. Originales de Aula NOVA (inspirados en el tipo de juegos online de práctica)
   más los dos juegos propios del departamento. Todo funciona sin conexión salvo los enlaces externos. */
window.AULA_JUEGOS = [
 {id:"estacion-nova", modulos:["Bases de Datos","Gestión de Bases de Datos","Lenguajes de Marcas","Digitalización","Transformación del Sistema Productivo"], titulo:"Estación NOVA · aventura 3D", tipo:"aventura",
  descripcion:"Recorre en 3D una estación espacial a oscuras con el robot Bit. Cada terminal es un reto de tu módulo: resuélvelos para encender los núcleos y abrir la compuerta.", icono:"🛰️"},
 {id:"flex-orbital", modulos:["Lenguajes de Marcas"], titulo:"Operación FLEX · Rescate orbital", tipo:"externo", url:"juegos/Operacion_FLEX_Rescate_Orbital.html",
  descripcion:"33 misiones para dominar Flexbox. Juego del departamento.", icono:"🚀"},
 {id:"selectores", modulos:["Lenguajes de Marcas"], titulo:"Cazaselectores", tipo:"selectores",
  descripcion:"Escribe el selector CSS que atrapa justo los elementos que parpadean. 14 niveles, de lo básico a :nth-child.", icono:"🎯"},
 {id:"misterio-sql", modulos:["Bases de Datos","Gestión de Bases de Datos"], titulo:"El misterio de la biblioteca", tipo:"externo", url:"juegos/El_misterio_de_la_biblioteca.html",
  descripcion:"Resuelve un misterio a base de consultas SQL. Juego del departamento.", icono:"🔎"},
 {id:"sql-bd", modulos:["Bases de Datos"], titulo:"SQL contrarreloj · BiciNOVA", tipo:"serie", cronometro:"total", bd:"bicinova",
  descripcion:"8 consultas seguidas contra el reloj sobre la base de datos del taller. Cuanto antes y con menos fallos, más puntos.", icono:"⏱️",
  pasos:[
   {tipo:"sql", enunciado:"Marca y año de todas las bicis.", bd:"bicinova", reglas:"bd", esperado:"SELECT marca, anio FROM bicis"},
   {tipo:"sql", enunciado:"Nombre de los clientes de Salamanca.", bd:"bicinova", reglas:"bd", esperado:"SELECT nombre FROM clientes WHERE ciudad = 'Salamanca'"},
   {tipo:"sql", enunciado:"id_bici y año de las bicis anteriores a 2020, de la más antigua a la más nueva.", bd:"bicinova", reglas:"bd", orden:true, esperado:"SELECT id_bici, anio FROM bicis WHERE anio < 2020 ORDER BY anio"},
   {tipo:"sql", enunciado:"¿Cuántas reparaciones hay pendientes? (un solo número)", bd:"bicinova", reglas:"bd", esperado:"SELECT COUNT(*) FROM reparaciones WHERE estado = 'pendiente'"},
   {tipo:"sql", enunciado:"Marcas distintas que hay en el taller.", bd:"bicinova", reglas:"bd", esperado:"SELECT DISTINCT marca FROM bicis"},
   {tipo:"sql", enunciado:"Cuántas bicis hay de cada tipo (tipo y número).", bd:"bicinova", reglas:"bd", esperado:"SELECT tipo, COUNT(*) FROM bicis GROUP BY tipo"},
   {tipo:"sql", enunciado:"Nombre del mecánico y precio de cada reparación de más de 50 €.", bd:"bicinova", reglas:"bd", esperado:"SELECT m.nombre, r.precio FROM mecanicos m, reparaciones r WHERE m.id_mecanico = r.id_mecanico AND r.precio > 50"},
   {tipo:"sql", enunciado:"Nombre de los clientes con más de una bici.", bd:"bicinova", reglas:"bd", esperado:"SELECT c.nombre FROM clientes c, bicis b WHERE c.id_cliente = b.id_cliente GROUP BY c.nombre HAVING COUNT(*) > 1"}
  ]},
 {id:"sql-gbd", modulos:["Gestión de Bases de Datos"], titulo:"SQL contrarreloj · Torneo", tipo:"serie", cronometro:"total", bd:"torneo",
  descripcion:"8 consultas de una tabla contra el reloj: WHERE, LIKE, IN, NULL, ORDER BY y LIMIT.", icono:"⏱️",
  pasos:[
   {tipo:"sql", enunciado:"Nick y equipo de todos los jugadores.", bd:"torneo", reglas:"gbd", esperado:"SELECT nick, equipo FROM jugadores"},
   {tipo:"sql", enunciado:"Nick de los jugadores de Francia.", bd:"torneo", reglas:"gbd", esperado:"SELECT nick FROM jugadores WHERE pais = 'Francia'"},
   {tipo:"sql", enunciado:"Nick de los jugadores con más de 1800 puntos.", bd:"torneo", reglas:"gbd", esperado:"SELECT nick FROM jugadores WHERE puntos > 1800"},
   {tipo:"sql", enunciado:"Nick de los jugadores del equipo Lobos o Cometas.", bd:"torneo", reglas:"gbd", esperado:"SELECT nick FROM jugadores WHERE equipo IN ('Lobos','Cometas')"},
   {tipo:"sql", enunciado:"Nick de los jugadores cuyo nick contiene una «a».", bd:"torneo", reglas:"gbd", esperado:"SELECT nick FROM jugadores WHERE nick LIKE '%a%'"},
   {tipo:"sql", enunciado:"Nick y partidas, de menos a más partidas.", bd:"torneo", reglas:"gbd", orden:true, esperado:"SELECT nick, partidas FROM jugadores ORDER BY partidas"},
   {tipo:"sql", enunciado:"Nick de los jugadores que sí tienen equipo.", bd:"torneo", reglas:"gbd", esperado:"SELECT nick FROM jugadores WHERE equipo IS NOT NULL"},
   {tipo:"sql", enunciado:"Nick y fecha de alta de los 2 jugadores más recientes.", bd:"torneo", reglas:"gbd", orden:true, esperado:"SELECT nick, fecha_alta FROM jugadores ORDER BY fecha_alta DESC LIMIT 2"}
  ]},
 {id:"quiz-bd", modulos:["Bases de Datos","Gestión de Bases de Datos"], titulo:"Quiz relámpago · Bases de datos", tipo:"serie", cronometro:"pregunta", segundos:20,
  descripcion:"Preguntas rápidas con 20 segundos cada una. Cuanto antes aciertes, más puntos.", icono:"⚡",
  pasos:[
   {tipo:"test", enunciado:"¿Qué garantiza una clave primaria?", opciones:["Que cada fila se identifica de forma única","Que la tabla está ordenada","Que el campo es numérico","Que hay una relación con otra tabla"], correcta:0},
   {tipo:"test", enunciado:"Una clave ajena…", opciones:["Hace referencia a la clave primaria de otra tabla","Siempre es única","No puede repetirse nunca","Solo existe en relaciones 1:1"], correcta:0},
   {tipo:"test", enunciado:"¿Qué sentencia quita filas de una tabla?", opciones:["DELETE","DROP","ALTER","REMOVE"], correcta:0},
   {tipo:"test", enunciado:"¿Qué cláusula filtra grupos después de un GROUP BY?", opciones:["HAVING","WHERE","ORDER BY","LIMIT"], correcta:0},
   {tipo:"test", enunciado:"¿Qué devuelve COUNT(*)?", opciones:["El número de filas","La suma de una columna","El valor máximo","La media"], correcta:0},
   {tipo:"test", enunciado:"Para buscar nombres que empiezan por «Al» usas…", opciones:["LIKE 'Al%'","= 'Al*'","LIKE '%Al'","IN ('Al')"], correcta:0},
   {tipo:"test", enunciado:"Una relación N:M al pasar a tablas…", opciones:["Genera una tabla nueva","Desaparece","Se convierte en un atributo","Pasa a 1:1"], correcta:0},
   {tipo:"test", enunciado:"Un campo con varios teléfonos separados por comas incumple…", opciones:["La 1FN","La 2FN","La 3FN","Ninguna"], correcta:0},
   {tipo:"test", enunciado:"¿Qué tipo de sentencia es GRANT?", opciones:["DCL","DDL","DML","TCL"], correcta:0},
   {tipo:"test", enunciado:"¿Cómo se comprueba que un campo está vacío (sin valor)?", opciones:["IS NULL","= NULL","= ''","EMPTY()"], correcta:0}
  ]},
 {id:"quiz-lm", modulos:["Lenguajes de Marcas"], titulo:"Quiz relámpago · HTML y CSS", tipo:"serie", cronometro:"pregunta", segundos:20,
  descripcion:"Preguntas rápidas de HTML, CSS y Flexbox con 20 segundos cada una.", icono:"⚡",
  pasos:[
   {tipo:"test", enunciado:"¿Qué etiqueta es el título más importante?", opciones:["<h1>","<h6>","<title>","<header>"], correcta:0},
   {tipo:"test", enunciado:"¿Qué atributo lleva el enlace de <a>?", opciones:["href","src","link","url"], correcta:0},
   {tipo:"test", enunciado:"¿Qué selector elige el elemento con id «menu»?", opciones:["#menu",".menu","menu","*menu"], correcta:0},
   {tipo:"test", enunciado:"¿Qué propiedad cambia el color del texto?", opciones:["color","font-color","text-color","background"], correcta:0},
   {tipo:"test", enunciado:"En Flexbox, ¿qué propiedad reparte en el eje principal?", opciones:["justify-content","align-items","flex-wrap","order"], correcta:0},
   {tipo:"test", enunciado:"Para que los elementos pasen a otra línea si no caben:", opciones:["flex-wrap: wrap","flex-direction: column","align-content: wrap","display: block"], correcta:0},
   {tipo:"test", enunciado:"¿Qué hace flex-direction: column?", opciones:["Coloca los elementos uno debajo de otro","Los centra","Los oculta","Los pone en fila al revés"], correcta:0},
   {tipo:"test", enunciado:"¿Qué es el padding?", opciones:["El espacio interior entre el contenido y el borde","El espacio exterior","El grosor del borde","El ancho total"], correcta:0},
   {tipo:"test", enunciado:"¿Dónde va el CSS externo?", opciones:["<link rel=\"stylesheet\" href=\"estilos.css\"> dentro de <head>","<style src=\"estilos.css\"> en el body","<css>estilos.css</css>","<script href=\"estilos.css\">"], correcta:0},
   {tipo:"test", enunciado:"¿Qué etiqueta HTML5 es para la navegación principal?", opciones:["<nav>","<menu>","<navigation>","<ul>"], correcta:0}
  ]},
 {id:"clasifica-dig", modulos:["Digitalización"], titulo:"Clasifica a contrarreloj · Digitalización", tipo:"serie", cronometro:"total",
  descripcion:"Cuatro rondas de tarjetas: lineal o circular, modelos cloud, tecnologías habilitadoras y fases del plan.", icono:"🗂️",
  desdeReto:"Digitalización", tiposReto:["clasifica","ordena"]},
 {id:"quiz-dig", modulos:["Digitalización"], titulo:"Quiz relámpago · Digitalización", tipo:"serie", cronometro:"pregunta", segundos:20,
  descripcion:"Preguntas rápidas de economía circular, industria 4.0, cloud y tecnologías habilitadoras.", icono:"⚡",
  pasos:[
   {tipo:"test", enunciado:"¿Qué es la economía circular?", opciones:["Un modelo que mantiene los recursos en uso el mayor tiempo posible","Comprar y tirar","Producir solo en círculos","Fabricar más rápido"], correcta:0},
   {tipo:"test", enunciado:"¿Qué significa IoT?", opciones:["Internet de las cosas","Internet de los ordenadores","Inteligencia de objetos técnicos","Interfaz de operaciones totales"], correcta:0},
   {tipo:"test", enunciado:"Un gemelo digital es…", opciones:["Una réplica virtual de un sistema real con sus datos","Un ordenador duplicado","Una copia de seguridad","Un robot con dos brazos"], correcta:0},
   {tipo:"test", enunciado:"¿Qué es SaaS?", opciones:["Software que usas como servicio, por internet","Servidores que montas tú","Un lenguaje de programación","Un tipo de cable"], correcta:0},
   {tipo:"test", enunciado:"La fabricación aditiva también se llama…", opciones:["Impresión 3D","Fresado","Soldadura","Montaje en cadena"], correcta:0},
   {tipo:"test", enunciado:"¿Qué tecnología permite ver información digital sobre el mundo real a través de la cámara?", opciones:["Realidad aumentada","Realidad virtual","Big data","Blockchain"], correcta:0},
   {tipo:"test", enunciado:"Un objetivo SMART debe ser…", opciones:["Específico, medible, alcanzable, relevante y con plazo","Muy ambicioso y sin fecha","Secreto","Solo económico"], correcta:0},
   {tipo:"test", enunciado:"Usar la IA sin perder autonomía significa…", opciones:["Pensar tú primero y usarla para mejorar, comprobando lo que dice","Que haga toda la tarea","No usarla nunca","Creer todo lo que responde"], correcta:0}
  ]},
 {id:"clasifica-tsp", modulos:["Transformación del Sistema Productivo"], titulo:"Clasifica a contrarreloj · TSP", tipo:"serie", cronometro:"total",
  descripcion:"Rondas de tarjetas: sectores, tecnologías emergentes, tipos de innovación, PDCA y desperdicios Lean.", icono:"🗂️",
  desdeReto:"Transformación del Sistema Productivo", tiposReto:["clasifica","ordena"]},
 {id:"quiz-tsp", modulos:["Transformación del Sistema Productivo"], titulo:"Quiz relámpago · TSP", tipo:"serie", cronometro:"pregunta", segundos:20,
  descripcion:"Preguntas rápidas de transformación productiva, innovación, Lean, Kanban y sostenibilidad.", icono:"⚡",
  pasos:[
   {tipo:"test", enunciado:"¿Qué es Lean?", opciones:["Una forma de trabajar que elimina desperdicios para aportar más valor","Un lenguaje de programación","Un tipo de nube","Una red social"], correcta:0},
   {tipo:"test", enunciado:"WIP en Kanban significa…", opciones:["Trabajo en curso","Trabajo importante pendiente","Ventana de integración","Proceso web"], correcta:0},
   {tipo:"test", enunciado:"La primera fase del ciclo PDCA es…", opciones:["Planificar","Hacer","Comprobar","Actuar"], correcta:0},
   {tipo:"test", enunciado:"Una innovación de proceso cambia…", opciones:["Cómo se produce o se entrega","El producto que se vende","Solo el logo","El nombre de la empresa"], correcta:0},
   {tipo:"test", enunciado:"¿Qué sector presta servicios?", opciones:["Terciario","Primario","Secundario","Ninguno"], correcta:0},
   {tipo:"test", enunciado:"¿Qué es la eficiencia?", opciones:["Conseguir el objetivo con los mínimos recursos","Conseguir el objetivo cueste lo que cueste","Trabajar más horas","Tener más empleados"], correcta:0},
   {tipo:"test", enunciado:"Los ODS son…", opciones:["17 objetivos de desarrollo sostenible de la ONU para 2030","Normas de programación","Un sistema operativo","Indicadores de una empresa concreta"], correcta:0},
   {tipo:"test", enunciado:"La resistencia al cambio se reduce sobre todo…", opciones:["Comunicando, formando e implicando a las personas","Con sanciones","Sin explicar nada","Cambiando todo de golpe"], correcta:0}
  ]}
];

/* Niveles de Cazaselectores. «objetivo» es el selector que marca los elementos a atrapar. */
window.AULA_SELECTORES = [
 {titulo:"Por etiqueta", objetivo:"p", html:"<div><h2>Grupos</h2><p>Ritmo</p><p>Eco</p><span>Pulso</span></div>", pista:"Escribe solo el nombre de la etiqueta."},
 {titulo:"Por clase", objetivo:".vip", html:"<div><p class=\"vip\">Ana</p><p>Luis</p><p class=\"vip\">Sara</p><span class=\"vip\">Rubén</span></div>", pista:"Las clases empiezan por punto."},
 {titulo:"Por id", objetivo:"#escenario", html:"<div><section id=\"escenario\">Escenario</section><section>Barra</section><section>Puerta</section></div>", pista:"Los id empiezan por #."},
 {titulo:"Etiqueta y clase", objetivo:"p.vip", html:"<div><p class=\"vip\">Entrada A</p><span class=\"vip\">Entrada B</span><p>Entrada C</p><p class=\"vip\">Entrada D</p></div>", pista:"Junta la etiqueta y la clase sin espacio."},
 {titulo:"Descendiente", objetivo:"nav a", html:"<div><nav><a>Inicio</a><ul><li><a>Grupos</a></li></ul></nav><footer><a>Contacto</a></footer></div>", pista:"Con un espacio: los a que están en algún lugar dentro de nav."},
 {titulo:"Hijo directo", objetivo:"ul > li", html:"<div><ul><li>Uno<ol><li>Uno.a</li></ol></li><li>Dos</li></ul><ol><li>Tres</li></ol></div>", pista:"El símbolo > solo baja un nivel."},
 {titulo:"Agrupar", objetivo:"h2, span", html:"<div><h2>Horarios</h2><p>Viernes</p><span>18:00</span><p>Sábado</p><span>20:00</span></div>", pista:"Separa varios selectores con coma."},
 {titulo:"Atributo", objetivo:"img[alt]", html:"<div><img alt=\"Cartel\" src=\"a.png\"><img src=\"b.png\"><img alt=\"Logo\" src=\"c.png\"></div>", pista:"Los corchetes buscan elementos que tienen un atributo."},
 {titulo:"Valor de atributo", objetivo:"input[type=\"email\"]", html:"<form><input type=\"text\"><input type=\"email\"><input type=\"password\"><input type=\"email\"></form>", pista:"[atributo=\"valor\"]"},
 {titulo:"Primer hijo", objetivo:"li:first-child", html:"<div><ul><li>Oro</li><li>Plata</li><li>Bronce</li></ul><ul><li>Primero</li><li>Segundo</li></ul></div>", pista:"Una pseudoclase empieza por dos puntos."},
 {titulo:"Último hijo", objetivo:"li:last-child", html:"<ul><li>Ritmo</li><li>Eco</li><li>Pulso</li><li>Nova Trío</li></ul>", pista:"Lo contrario de :first-child."},
 {titulo:"Pares", objetivo:"tr:nth-child(even)", html:"<table><tbody><tr><td>1</td></tr><tr><td>2</td></tr><tr><td>3</td></tr><tr><td>4</td></tr><tr><td>5</td></tr><tr><td>6</td></tr></tbody></table>", pista:":nth-child(even) o :nth-child(2n)."},
 {titulo:"Hermano siguiente", objetivo:"h2 + p", html:"<div><h2>Viernes</h2><p>Abre Ritmo</p><p>Después Eco</p><h2>Sábado</h2><p>Abre Pulso</p></div>", pista:"El + elige el hermano que va justo detrás."},
 {titulo:"Negación", objetivo:"button:not(.off)", html:"<div><button>Comprar</button><button class=\"off\">Agotado</button><button>Reservar</button><button class=\"off\">Cerrado</button></div>", pista:":not(.clase) excluye lo que lleva esa clase."}
];
