// Ruta de monumentos: [nombre, este, norte, época y estilo, historia]. Metros desde el Ayuntamiento: punto junto a la puerta o la entrada, donde va el marcador.
// El índice identifica la pieza guardada en cada navegador: añadir siempre al final y ordenar en ORDEN.
// Datos: web del Ayuntamiento (tosiria.com), Jaén Paraíso Interior, andalucia.com y Cuadernos de Arte de la Universidad de Granada (Pilar de Martingordo), BOE del 24 de febrero de 1995, La Contra de Jaén y web del escultor Manuel López (doña Egisipa). Textos propios.
export const PARADAS=[
['Ayuntamiento',5.4,6.2,'Siglo XVII, manierista','Se terminó en 1642 y no solo fue casa del Cabildo: abajo a la derecha estaba la cárcel y a la izquierda el pósito, donde se guardaba el grano. Cuenta los arcos de la galería: son once, sobre columnas dobles.'],
['Iglesia de San Pedro',-31.2,-67.3,'Siglo XVI, Renacimiento','Ocupa el solar de un templo medieval. Francisco del Castillo empezó la obra hacia 1560 y se consagró en 1594. Dentro, ocho grandes columnas toscanas separan tres naves cubiertas con madera de tradición mudéjar.'],
['Castillo',-57.9,-75.9,'Siglos XII y XIII, almohade y calatravo','Nació como fortaleza almohade y la Orden de Calatrava lo amplió. Conserva la Torre Norte y un techo mudéjar pintado. En su antigua almazara se exponen réplicas de todo el tesoro visigodo.'],
['Iglesia de Santa María',95.2,196.9,'Hacia 1509, gótico final','Tiene una sola nave con bóvedas de estrella y la torre a los pies. En su esquina norte hay una piedra mucho más antigua que el templo: la base de un monumento funerario romano.'],
['Convento de la Victoria',-54,227,'Siglo XVII','El convento llenaba toda la manzana hasta que cerró hacia 1840, con la desamortización. Solo quedó la iglesia, y de la obra original se conservan las bóvedas y los laterales.'],
['Convento de la Piedad',174.4,-38.3,'Hacia 1540, gótico y renacentista','Jerónimo de Padilla, caballero de Santiago, lo fundó para monjas dominicas, como colegio de doncellas y como panteón familiar. Por eso la iglesia está llena de conchas de Santiago. Sigue siendo de clausura.'],
['Teatro Municipal',383.9,-61.4,'Siglo XXI','La obra empezó en 1995 y el telón no se levantó hasta enero de 2011. Desde 2017 lleva el nombre del alcalde Miguel Anguita. Caben 293 espectadores.'],
['Calvario y ermita de San Cristóbal',-183.6,-273.1,'Cerro del vía crucis','Este cerro de pinos es uno de los pulmones del pueblo. El Lunes Santo, al anochecer, el vía crucis sube por el camino. A sus pies está la fuente de Afuera, quizá la más antigua de Torredonjimeno.'],
['Ermita de San Cosme y San Damián',363.8,-807.5,'1584, Renacimiento','Se cree que nació de una epidemia: la peste golpeó el pueblo en 1580 y la ermita se inauguró el 26 de septiembre de 1584. Está dedicada a los santos patronos, los dos médicos.'],
['Mercado de Abastos',823,-202.9,'La despensa del pueblo','Hay catorce puestos: fruta, carne, pescado, pan y hasta una freiduría de patatas a la vista del público. Los lunes cierra.'],
['Parque de las Quebradas',-152,138,'Resto de la muralla medieval','Hacia 1369 una muralla rodeaba Torredonjimeno, y aquí se recuperó un tramo. Sus puertas siguen en el callejero: Puerta de Martos, Postiguillo, la Cerca. En este parque se encienden las lumbres de San Antón.'],
['Parque municipal',803,-178,'Jardín hecho entre vecinos','Los propios vecinos ayudaron a construirlo con su trabajo. Se pensó también como jardín botánico: fuera del paseo central, los árboles se plantaron por parejas de cada especie.'],
['Ermita de Consolación',-2068.9,729.4,'Siglos XV a XVII, gótico y barroco','Has salido del pueblo, entre olivos. La tradición une esta ermita a la victoria de 1471, cuando las tropas del marqués de Villena rechazaron un ataque granadino. La sacristía gótica es de época de los Reyes Católicos.'],
['Puente de San Sebastián',-198.6,-98.2,'Siglo XVI, Renacimiento','Muchos lo llaman el puente romano, y puede que antes hubiera otro, pero el que ves es una obra renacentista: un solo arco de piedra sobre el arroyo Salado. Salía de la desaparecida Puerta de Martos. Al encauzar el arroyo quedó medio enterrado.'],
['Fuente de Afuera',-237.6,-136.8,'Al pie del Calvario','Quizá sea la fuente más antigua de Torredonjimeno. Cuatro caños llenan un pilar largo, pegado a un muro de piedra que sujeta la ladera. Desde aquí sube el camino del vía crucis.'],
['Pilar de Martingordo',146.1,-320.7,'De 1490, rehecho en 1791','La Orden de Calatrava mandó hacer esta fuente en 1490, a la salida hacia Martos. La gente llenaba los cántaros en los tres caños del pasillo y los animales bebían aparte, en el pilón. La baranda se puso en 1877, porque algún vecino acababa en el agua.'],
['Estatua de doña Egisipa',254.9,82.2,'Bronce, 2023','Egisipa Tirao Gómez (1903-1996) dedicó su vida a atender a los vecinos que lo pasaban mal. En 1995 recibió la Cruz de Oro de la Solidaridad Social, que el Ayuntamiento pidió con el apoyo de 4.442 vecinos. La escultura es de Manuel López y está aquí desde octubre de 2023.'],
['Casa de los Balcones',-42.9,223.9,'Principios del siglo XX, ecléctica','La levantó una familia acomodada del aceite. Cuenta los balcones: son veintiocho, de hierro colado y aire modernista, repartidos entre las dos calles que se juntan en su esquina redonda. La calle Navas sigue el trazado de la antigua muralla, y la casa se apoya en él.'],
['Pilar de San Roque',-436.4,361.6,'De fecha desconocida','Antes lo llamaban pilar de Blasco. Más que una fuente para llenar cántaros era un abrevadero: aquí paraban a beber los animales. No sabemos cuándo se hizo. Hoy queda recogido en una placita ajardinada, entre las calles Cristóbal Colón y Consolación.'],
['Antigua estación del Tren del Aceite',1290.6,-429.5,'1893, almacén de mercancías','Por aquí pasaba la línea de Linares a Puente Genil. Llevaba tanto aceite en vagones cisterna que todos la llamaban el Tren del Aceite. Dejó de funcionar a mediados de los años ochenta. Las vías se levantaron y hoy son la Vía Verde; quedan esta nave y su muelle de carga, que guardan lo necesario para cuidar el camino.'],
['San José de la Montaña, el Asilo',426.6,-28.7,'Iglesia de 1930','En el pueblo es «el Asilo»: abrió en enero de 1917 para acoger a ancianos, y hoy también es colegio. La iglesia se inauguró el 30 de diciembre de 1930. Mezcla varios estilos: la torre y la fachada, de ladrillo visto y cerámica vidriada, miran al mudéjar, y la cúpula, al barroco levantino.']];
export const ORDEN=[0,1,2,13,14,7,15,10,18,4,17,3,16,5,6,20,11,9,19,8,12];
// La historia del tesoro visigodo, en capítulos: cada pieza encontrada cuenta el siguiente, sea cual sea la parada. Tiene que haber uno por parada.
// Datos: Turismo de Torredonjimeno (turismodetorredonjimeno.com/tesoro), Diario Jaén (reportaje de 2016) y Wikipedia. Textos propios.
export const TESORO=[
['Un hallazgo en el olivar','En 1926, un trabajador del campo dio por casualidad con algo enterrado en los Majanos de Garañón, a unos dos kilómetros del pueblo y cerca de la ermita de Consolación.'],
['La caja','Bajo tierra había una caja hecha de piedra y cal. Dentro, piezas de metal dorado con piedras de colores. Nadie sabía qué eran.'],
['En un saco','El hombre se las llevó en un saco y las enseñó a los dueños del olivar. Tampoco ellos supieron qué tenían delante.'],
['«Esto no es oro»','Un farmacéutico miró las piezas y dijo que aquello no era oro. Se equivocaba, y su respuesta salió muy cara.'],
['Canicas de mil años','Como no valían nada, las gemas acabaron en manos de los niños, que jugaban con ellas a las canicas.'],
['Perdidas entre la tierra','Algunas de aquellas piedras se perdieron en los montones de tierra del colegio de San Roque, que entonces estaba en obras.'],
['El trapero','Quien sí sospechó lo que valían fue un trapero. Compró unas cuantas piezas y después volvió con otros compradores.'],
['Cortadas a propósito','El tesoro salió del pueblo a trozos. Muchas piezas se partieron a propósito, y por eso hoy se ven cruces y coronas incompletas.'],
['Años sin rastro','Durante años nadie supo dónde estaba. En los años cuarenta empezaron a aparecer fragmentos, cada uno por su lado.'],
['La pista de las cruces','A Bellas Artes llegó la noticia de que circulaban unas cruces muy antiguas. Tirando de ese hilo se supo de dónde venían.'],
['Tres ciudades','Los museos arqueológicos de Córdoba, Barcelona y Madrid compraron lo que fue apareciendo. Por eso el tesoro sigue repartido entre los tres.'],
['Qué había en la caja','Se conservan alrededor de cien piezas: coronas, cruces, cadenas y letras colgantes.'],
['Oro y vidrio','Sí que era oro. Los orfebres lo adornaron con gemas de colores y con pasta de vidrio.'],
['Coronas que nadie se puso','Las coronas eran votivas: no se hacían para la cabeza de un rey, sino para regalarlas a una iglesia y colgarlas en ella.'],
['Las letras','De las coronas colgaban letras sueltas que formaban las dedicatorias. Gracias a ellas se sabe a quién se ofrecieron.'],
['Justa y Rufina','Las ofrendas eran para las santas Justa y Rufina. Primero se pensó en una iglesia de Sevilla; ahora se cree que el templo estaba cerca de aquí.'],
['Tiempo de visigodos','Se hicieron en la segunda mitad del siglo VII. El otro gran tesoro visigodo, el de Guarrazar, es de la misma época.'],
['Por qué se enterró','Lo más probable es que alguien lo escondiera hacia el año 711, para ponerlo a salvo. Nadie volvió a por él.'],
['De vuelta, en réplica','Desde 2010, el castillo enseña réplicas de las piezas.'],
['Los dos juntos','En octubre de 2021 el tesoro se mostró por primera vez junto al de Guarrazar.'],
['Cien años','En 2026 se cumplen cien años del hallazgo. Ya tienes las piezas reunidas y la historia entera, algo que al tesoro de verdad todavía le falta.']];
export const FINAL='¡Tesoro completo! Has reunido todas las piezas. La historia entera está en la ruta de monumentos.';

// La muralla medieval no se ve, pero sigue en el callejero: aviso al pisar esas calles, una vez por partida.
// El sitio exacto de cada puerta no consta, así que solo se habla del nombre de la calle.
const pm='Puerta de Martos: esta calle recuerda la muralla que rodeaba el pueblo hacia 1369',pj='Puerta de Jaén: esta calle recuerda la muralla que rodeaba el pueblo hacia 1369',ad='Adarvejo viene de adarve, el camino que corría por lo alto de la muralla',ce='La Cerca: así se llamaba también al muro que cerraba el pueblo';
export const MURALLA={'Calle Puerta de Martos':pm,'Travesía Puerta de Martos':pm,'Calle Puerta de Jaén':pj,'Travesía Puerta de Jaén':pj,'Calle Adarvejo':ad,'Calle Cerca':ce,'Calle Cerca Baja':ce,'Calle Muralla':'Calle Muralla: por esta parte pasaba el muro medieval. Queda un tramo en las Quebradas','Calle Postiguillo':'Postiguillo: un postigo era una puerta pequeña de la muralla','Calle Navas':'La calle Navas sigue el trazado de la antigua muralla'};
