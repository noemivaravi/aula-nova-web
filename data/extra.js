/* Practica más: ejercicios adicionales por módulo. Voluntarios, sin nota y sin entrega.
   Mismo formato de pasos que data/retos.js. Se corrigen en el navegador y no se envía nada. */
window.AULA_EXTRA = {

"Bases de Datos": [
 {id:"extra-bd-1", nivel:"Básico", titulo:"El refugio: una tabla",
  intro:"El refugio de animales Huellas NOVA te pide listados sencillos. Todo sale de una sola tabla: WHERE, ORDER BY, BETWEEN, LIKE, DISTINCT e IS NULL.",
  pasos:[
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre y la raza de todos los perros.", bd:"refugio", reglas:"bd",
    esperado:"SELECT nombre, raza FROM animales WHERE especie = 'perro'", pista:"La especie está guardada en minúsculas y en singular: 'perro'."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre y el peso de los animales que pesan más de 10 kg, del más pesado al más ligero.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT nombre, peso FROM animales WHERE peso > 10 ORDER BY peso DESC", pista:"Para ordenar de mayor a menor se añade DESC."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre y el año de nacimiento de los animales nacidos entre 2020 y 2022, los dos años incluidos.", bd:"refugio", reglas:"bd",
    esperado:"SELECT nombre, anio_nacimiento FROM animales WHERE anio_nacimiento BETWEEN 2020 AND 2022", pista:"BETWEEN incluye los dos extremos."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"¿Qué especies distintas hay en el refugio? Cada una debe salir una sola vez.", bd:"refugio", reglas:"bd",
    esperado:"SELECT DISTINCT especie FROM animales", pista:"DISTINCT va justo detrás de SELECT."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre y la especie de los animales cuyo nombre empieza por L.", bd:"refugio", reglas:"bd",
    esperado:"SELECT nombre, especie FROM animales WHERE nombre LIKE 'L%'", pista:"LIKE con el comodín %: representa cualquier texto que venga después."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre y la especie de los animales que todavía no tienen adoptante.", bd:"refugio", reglas:"bd",
    esperado:"SELECT nombre, especie FROM animales WHERE id_adoptante IS NULL", pista:"Un dato vacío no se busca con = NULL, sino con IS NULL.",
    explica:"Con = NULL la consulta no falla, pero no devuelve ninguna fila."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre, la especie y el peso de los perros y gatos que pesan menos de 5 kg.", bd:"refugio", reglas:"bd",
    esperado:"SELECT nombre, especie, peso FROM animales WHERE (especie = 'perro' OR especie = 'gato') AND peso < 5", pista:"Si mezclas OR y AND, usa paréntesis. También puedes usar IN.",
    explica:"Sin paréntesis saldrían también perros que pesan más de 5 kg, porque AND se evalúa antes que OR."},
   {tipo:"sql", tema:"UT7 · Una tabla", enunciado:"Muestra el nombre, la especie y la fecha de entrada de los animales sin adoptante que llegaron en 2026. Ordénalos por especie y, dentro de cada especie, por fecha de entrada.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT nombre, especie, fecha_entrada FROM animales WHERE id_adoptante IS NULL AND fecha_entrada >= '2026-01-01' ORDER BY especie, fecha_entrada", pista:"Las fechas van entre comillas, como '2026-01-01'. En ORDER BY puedes poner dos columnas separadas por una coma."}
  ],
  sinAyuda:"Inventa tres preguntas que haría la persona que atiende el refugio y escribe sus consultas."},

 {id:"extra-bd-2", nivel:"Medio", titulo:"El refugio: dos tablas",
  intro:"Ahora los datos están repartidos. Pon las dos tablas en el FROM y únelas en el WHERE por la clave que comparten.",
  pasos:[
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra el nombre de cada animal adoptado y el nombre de su adoptante.", bd:"refugio", reglas:"bd",
    esperado:"SELECT a.nombre, d.nombre FROM animales a, adoptantes d WHERE a.id_adoptante = d.id_adoptante", pista:"Las dos tablas tienen una columna nombre: usa un alias de tabla para distinguirlas, como a.nombre y d.nombre.",
    explica:"Los animales sin adoptante no aparecen, porque su clave ajena está vacía y no coincide con nadie."},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra el nombre del animal y el nombre del adoptante, solo de los adoptantes de Zamora.", bd:"refugio", reglas:"bd",
    esperado:"SELECT a.nombre, d.nombre FROM animales a, adoptantes d WHERE a.id_adoptante = d.id_adoptante AND d.ciudad = 'Zamora'", pista:"Primero la unión de las tablas y después, con AND, el filtro de la ciudad."},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra el nombre del animal, la fecha y el motivo de todas las visitas al veterinario, de la más reciente a la más antigua.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT a.nombre, v.fecha, v.motivo FROM animales a, visitas v WHERE a.id_animal = v.id_animal ORDER BY v.fecha DESC", pista:"La columna común es id_animal."},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra el nombre del animal y el coste de las visitas de más de 40 €.", bd:"refugio", reglas:"bd",
    esperado:"SELECT a.nombre, v.coste FROM animales a, visitas v WHERE a.id_animal = v.id_animal AND v.coste > 40"},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"¿Qué gatos han ido a vacunarse? Muestra el nombre y la fecha de la visita.", bd:"refugio", reglas:"bd",
    esperado:"SELECT a.nombre, v.fecha FROM animales a, visitas v WHERE a.id_animal = v.id_animal AND a.especie = 'gato' AND v.motivo = 'vacuna'", pista:"Hay un filtro en cada tabla: la especie en ANIMALES y el motivo en VISITAS."},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra las ciudades de las personas que han adoptado algún perro, sin repetir ninguna.", bd:"refugio", reglas:"bd",
    esperado:"SELECT DISTINCT d.ciudad FROM animales a, adoptantes d WHERE a.id_adoptante = d.id_adoptante AND a.especie = 'perro'", pista:"Necesitas DISTINCT, porque dos adoptantes pueden vivir en la misma ciudad."},
   {tipo:"test", tema:"UT7 · Dos tablas", enunciado:"Una compañera escribe SELECT a.nombre, d.nombre FROM animales a, adoptantes d; y le salen muchísimas filas. ¿Qué ha pasado?",
    opciones:["Falta unir las tablas en el WHERE, así que cada animal sale con todos los adoptantes","La tabla ANIMALES tiene filas repetidas","Falta ORDER BY, así que las filas se duplican","Los alias a y d no se pueden usar en el SELECT"], correcta:0,
    explica:"Es un producto cartesiano: 14 animales por 6 adoptantes dan 84 filas."},
   {tipo:"sql", tema:"UT7 · Dos tablas", enunciado:"Muestra el nombre del animal, el motivo y el coste de las visitas del último trimestre de 2026 de animales que siguen sin adoptante. Ordena por coste, de mayor a menor.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT a.nombre, v.motivo, v.coste FROM animales a, visitas v WHERE a.id_animal = v.id_animal AND a.id_adoptante IS NULL AND v.fecha BETWEEN '2026-10-01' AND '2026-12-31' ORDER BY v.coste DESC", pista:"El último trimestre va del 1 de octubre al 31 de diciembre."}
  ],
  sinAyuda:"Dibuja las tres tablas en papel, une con flechas las claves ajenas y explica con tus palabras qué hace cada condición de tu última consulta."},

 {id:"extra-bd-3", nivel:"Avanzado", titulo:"El refugio: contar y agrupar",
  intro:"El refugio necesita recuentos para su memoria anual. Usa COUNT, GROUP BY y HAVING, con una y con dos tablas.",
  pasos:[
   {tipo:"sql", tema:"UT7 · COUNT", enunciado:"¿Cuántos animales siguen sin adoptante? Muestra un solo número.", bd:"refugio", reglas:"bd",
    esperado:"SELECT COUNT(*) FROM animales WHERE id_adoptante IS NULL"},
   {tipo:"sql", tema:"UT7 · GROUP BY", enunciado:"Muestra cada especie y cuántos animales hay de ella.", bd:"refugio", reglas:"bd",
    esperado:"SELECT especie, COUNT(*) FROM animales GROUP BY especie", pista:"Agrupa por la misma columna que muestras."},
   {tipo:"sql", tema:"UT7 · HAVING", enunciado:"Muestra las especies que tienen más de 2 animales y cuántos tienen.", bd:"refugio", reglas:"bd",
    esperado:"SELECT especie, COUNT(*) FROM animales GROUP BY especie HAVING COUNT(*) > 2", pista:"Para filtrar grupos se usa HAVING, detrás de GROUP BY."},
   {tipo:"test", tema:"UT7 · WHERE o HAVING", enunciado:"Quieres las especies con más de 2 animales, contando solo los que no tienen adoptante. ¿Dónde va cada condición?",
    opciones:["«Sin adoptante» en WHERE y «más de 2» en HAVING","Las dos en WHERE","Las dos en HAVING","«Más de 2» en WHERE y «sin adoptante» en HAVING"], correcta:0,
    explica:"WHERE filtra filas antes de agrupar. HAVING filtra los grupos ya hechos."},
   {tipo:"sql", tema:"UT7 · Dos tablas y COUNT", enunciado:"Muestra el nombre de cada adoptante y cuántos animales ha adoptado.", bd:"refugio", reglas:"bd",
    esperado:"SELECT d.nombre, COUNT(*) FROM adoptantes d, animales a WHERE d.id_adoptante = a.id_adoptante GROUP BY d.id_adoptante, d.nombre", pista:"Une las dos tablas en el WHERE y agrupa por adoptante."},
   {tipo:"sql", tema:"UT7 · Dos tablas y HAVING", enunciado:"Muestra el nombre de los animales con 2 visitas o más al veterinario y cuántas llevan. Ordena de más a menos visitas y, si empatan, por nombre.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT a.nombre, COUNT(*) FROM animales a, visitas v WHERE a.id_animal = v.id_animal GROUP BY a.id_animal, a.nombre HAVING COUNT(*) >= 2 ORDER BY COUNT(*) DESC, a.nombre", pista:"El orden es WHERE, GROUP BY, HAVING y ORDER BY."},
   {tipo:"sql", tema:"UT7 · Dos tablas y HAVING", enunciado:"Muestra las ciudades en las que se han adoptado al menos 2 animales y cuántos han sido.", bd:"refugio", reglas:"bd",
    esperado:"SELECT d.ciudad, COUNT(*) FROM adoptantes d, animales a WHERE d.id_adoptante = a.id_adoptante GROUP BY d.ciudad HAVING COUNT(*) >= 2", pista:"Aquí no agrupas por persona, sino por ciudad."},
   {tipo:"sql", tema:"UT7 · Reto final", enunciado:"Cuenta las visitas de más de 20 € de cada especie. Muestra la especie y el número, solo si son 2 o más, de más a menos.", bd:"refugio", reglas:"bd", orden:true,
    esperado:"SELECT a.especie, COUNT(*) FROM animales a, visitas v WHERE a.id_animal = v.id_animal AND v.coste > 20 GROUP BY a.especie HAVING COUNT(*) >= 2 ORDER BY COUNT(*) DESC", pista:"El coste es una condición de cada visita: va en WHERE. El «2 o más» es del grupo: va en HAVING."}
  ],
  sinAyuda:"Escribe una consulta que diga cuántas visitas ha habido por cada motivo y explica por qué no necesitas la tabla ANIMALES."}
]

};
