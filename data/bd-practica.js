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
torneo: [
"CREATE TABLE jugadores (id_jugador INTEGER PRIMARY KEY, nick VARCHAR(20) NOT NULL UNIQUE, pais VARCHAR(20), equipo VARCHAR(20), puntos INTEGER, partidas INTEGER, fecha_alta DATE);",
"INSERT INTO jugadores VALUES (1,'Zarza','España','Lobos',1840,52,'2025-02-11'),(2,'Kiwi','Portugal','Halcones',1720,47,'2025-05-03'),(3,'Nébula','España','Halcones',2010,61,'2024-11-20'),(4,'Pixel88','Francia',NULL,1500,20,'2026-01-15'),(5,'Zeta','España','Lobos',1655,38,'2025-09-09'),(6,'Brisa','Italia','Cometas',1930,58,'2024-08-30'),(7,'Orca','Portugal','Cometas',1410,15,'2026-03-02'),(8,'Zumo','España',NULL,1210,9,'2026-06-18'),(9,'Rayo','Francia','Lobos',1785,44,'2025-07-27'),(10,'Lince','España','Halcones',1990,66,'2024-10-05');"
].join("\n")
};
