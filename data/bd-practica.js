/* Bases de datos ficticias para practicar. Todos los datos son inventados. */
window.AULA_BD = {
bicinova: [
"CREATE TABLE clientes (id_cliente INTEGER PRIMARY KEY, nombre VARCHAR(40) NOT NULL, ciudad VARCHAR(30));",
"CREATE TABLE mecanicos (id_mecanico INTEGER PRIMARY KEY, nombre VARCHAR(40) NOT NULL, especialidad VARCHAR(30));",
"CREATE TABLE bicis (id_bici INTEGER PRIMARY KEY, marca VARCHAR(30) NOT NULL, tipo VARCHAR(20), anio INTEGER, id_cliente INTEGER NOT NULL REFERENCES clientes(id_cliente));",
"CREATE TABLE reparaciones (id_rep INTEGER PRIMARY KEY, id_bici INTEGER NOT NULL REFERENCES bicis(id_bici), id_mecanico INTEGER NOT NULL REFERENCES mecanicos(id_mecanico), fecha DATE, precio DECIMAL(6,2), estado VARCHAR(12));",
"INSERT INTO clientes VALUES (1,'Marta Llanos','Salamanca'),(2,'Iker Soto','Zamora'),(3,'Paula Vidal','Salamanca'),(4,'Dani Ruiz','Ávila'),(5,'Nerea Gil','Salamanca'),(6,'Hugo Pardo','Zamora');",
"INSERT INTO mecanicos VALUES (1,'Rosa','eléctricas'),(2,'Julián','montaña'),(3,'Amaia','carretera'),(4,'Teo','urbanas');",
"INSERT INTO bicis VALUES (1,'Orbea','montaña',2021,1),(2,'BH','eléctrica',2023,1),(3,'Trek','carretera',2019,2),(4,'Orbea','urbana',2020,3),(5,'Specialized','montaña',2022,4),(6,'BH','montaña',2018,5),(7,'Cube','eléctrica',2024,6),(8,'Giant','carretera',2021,3),(9,'Cube','urbana',2017,2);",
"INSERT INTO reparaciones VALUES (1,1,2,'2026-09-14',45.00,'terminada'),(2,2,1,'2026-09-20',120.00,'terminada'),(3,3,3,'2026-10-02',30.50,'terminada'),(4,5,2,'2026-10-05',60.00,'terminada'),(5,6,2,'2026-10-18',25.00,'terminada'),(6,7,1,'2026-11-03',95.00,'pendiente'),(7,4,4,'2026-11-10',18.00,'terminada'),(8,8,3,'2026-11-21',52.00,'pendiente'),(9,1,2,'2026-12-01',33.00,'pendiente'),(10,9,4,'2026-12-04',15.00,'terminada'),(11,2,1,'2026-12-09',80.00,'terminada'),(12,6,2,'2026-12-12',40.00,'terminada');"
].join("\n"),
refugio: [
"CREATE TABLE adoptantes (id_adoptante INTEGER PRIMARY KEY, nombre VARCHAR(40) NOT NULL, ciudad VARCHAR(30));",
"CREATE TABLE animales (id_animal INTEGER PRIMARY KEY, nombre VARCHAR(30) NOT NULL, especie VARCHAR(20), raza VARCHAR(30), anio_nacimiento INTEGER, peso DECIMAL(5,2), fecha_entrada DATE, id_adoptante INTEGER REFERENCES adoptantes(id_adoptante));",
"CREATE TABLE visitas (id_visita INTEGER PRIMARY KEY, id_animal INTEGER NOT NULL REFERENCES animales(id_animal), fecha DATE, motivo VARCHAR(20), coste DECIMAL(6,2));",
"INSERT INTO adoptantes VALUES (1,'Elsa Marcos','Salamanca'),(2,'Bruno Sanz','Zamora'),(3,'Irene Polo','Ávila'),(4,'Tomás Rey','Salamanca'),(5,'Clara Nieto','Zamora'),(6,'Joel Prada','León');",
"INSERT INTO animales VALUES (1,'Luna','perro','mestizo',2021,18.50,'2025-03-12',1),(2,'Simba','gato','europeo',2022,4.20,'2025-06-02',2),(3,'Lola','perro','podenco',2019,14.00,'2025-09-21',NULL),(4,'Copo','conejo','enano',2023,1.30,'2025-11-05',1),(5,'Thor','perro','mastín',2018,52.00,'2026-01-18',3),(6,'Misi','gato','siamés',2020,3.90,'2026-02-07',NULL),(7,'Leo','gato','europeo',2023,5.60,'2026-02-25',4),(8,'Nube','conejo','belier',2022,2.10,'2026-04-14',NULL),(9,'Rocky','perro','bóxer',2020,27.30,'2026-05-09',2),(10,'Lía','gato','persa',2017,4.80,'2026-06-30',NULL),(11,'Pipo','perro','chihuahua',2022,2.70,'2026-07-22',4),(12,'Canela','perro','mestizo',2024,9.80,'2026-09-03',NULL),(13,'Kira','gato','europeo',2025,3.10,'2026-10-11',NULL),(14,'Tito','periquito','australiano',2024,0.04,'2026-11-19',5);",
"INSERT INTO visitas VALUES (1,1,'2026-01-15','vacuna',25.00),(2,3,'2026-02-10','revisión',18.00),(3,5,'2026-02-20','cirugía',210.00),(4,6,'2026-03-04','vacuna',25.00),(5,5,'2026-03-18','revisión',18.50),(6,9,'2026-05-20','vacuna',28.00),(7,8,'2026-06-08','revisión',15.00),(8,10,'2026-07-14','dental',65.00),(9,3,'2026-10-06','vacuna',26.00),(10,12,'2026-10-15','esterilización',95.00),(11,13,'2026-10-29','vacuna',24.50),(12,3,'2026-11-12','dental',72.00),(13,7,'2026-11-20','revisión',19.00),(14,10,'2026-12-02','revisión',17.00),(15,14,'2026-12-10','revisión',12.00);"
].join("\n"),
torneo: [
"CREATE TABLE jugadores (id_jugador INTEGER PRIMARY KEY, nick VARCHAR(20) NOT NULL UNIQUE, pais VARCHAR(20), equipo VARCHAR(20), puntos INTEGER, partidas INTEGER, fecha_alta DATE);",
"INSERT INTO jugadores VALUES (1,'Zarza','España','Lobos',1840,52,'2025-02-11'),(2,'Kiwi','Portugal','Halcones',1720,47,'2025-05-03'),(3,'Nébula','España','Halcones',2010,61,'2024-11-20'),(4,'Pixel88','Francia',NULL,1500,20,'2026-01-15'),(5,'Zeta','España','Lobos',1655,38,'2025-09-09'),(6,'Brisa','Italia','Cometas',1930,58,'2024-08-30'),(7,'Orca','Portugal','Cometas',1410,15,'2026-03-02'),(8,'Zumo','España',NULL,1210,9,'2026-06-18'),(9,'Rayo','Francia','Lobos',1785,44,'2025-07-27'),(10,'Lince','España','Halcones',1990,66,'2024-10-05');"
].join("\n")
};
