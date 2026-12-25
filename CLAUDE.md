# Torredonjimeno en 3D

Paseo en primera persona por Torredonjimeno (Jaén) en el navegador. Página estática: módulos ES sin compilar, sin npm y sin dependencias externas. three.js 0.186.0 va incluido en el repositorio.

Responde y escribe los textos del juego en español. El código, los nombres y los comentarios también están en español.

## Reglas del proyecto

- **Todo se dibuja con código.** No añadir fotos, modelos 3D, texturas descargadas ni archivos de sonido.
- **Solo datos públicos:** Catastro, IGN, OpenStreetMap y Overture Maps. No usar Google Maps ni Street View como fuente.
- Mantener los créditos de `index.html` y `README.md`. Si se añade una fuente, añadir también su crédito.
- Rótulos de negocios: solo el nombre, con letra dibujada. Sin logotipos, teléfonos ni nombres de particulares. Tampoco personas identificables ni matrículas.
- Prioridad: realismo de calles y edificios, y fluidez en todos los navegadores, también en el móvil.
- De serie van apagados las personas y el contador de imágenes por segundo; el resto de opciones, encendido.
- Aceras de cuadros rojos y blancos en todo el pueblo, salvo los sitios que ya tienen otro suelo.
- Farolas en las paredes; de pie, solo en parques, plazas y sitios así.
- La plaza de Pablo Casals (`js/lugares/lugares.js`) está aprobada: no cambiarla sin que se pida.
- Rutas siempre relativas (`./archivo.js`, `../base/piezas.js`), para que funcione en una subcarpeta o en la raíz de un dominio.
- No crear ni cambiar un archivo `CNAME` ni tocar la configuración del dominio sin que se pida expresamente.
- No subir ni fusionar nada en `main` sin que el dueño lo pida expresamente en ese momento.

## Ramas

Este repositorio es la única copia de referencia del juego. Se trabaja desde más de un sitio, así que hay que traer y subir a menudo.

- `pruebas`: aquí se hacen todos los cambios. No se publica como web, pero el repositorio es público y cualquiera puede leerla.
- `main`: solo lo que se publica. Lo que llega aquí sale en la web.

Al empezar:

```
git switch pruebas
git pull
```

Al terminar un cambio ya probado: `git add` de los archivos tocados, `git commit` con un mensaje corto en español y `git push`. Si `git push` se rechaza porque hay cambios nuevos, `git pull --rebase`, volver a probar y subir. No forzar nunca la subida (`--force`).

Para publicar, solo cuando el dueño lo pida:

```
git switch main
git pull
git merge --ff-only origin/pruebas
git push
git switch pruebas
```

Si `--ff-only` falla es que `main` tiene algo que no está en `pruebas`: parar, contarlo y no forzarlo. No hacer cambios directamente en `main`.

## Probar en local

```
python3 -m http.server 8000
```

En Windows puede ser `python` o `py`. Abrir http://localhost:8000 (con `file://` no funciona) y mirar que la consola no dé errores. Tras un cambio, recargar sin caché (Ctrl+F5).

En la consola del navegador, `juego` da acceso a la partida:

- `juego.S`: estado (`x`, `y`, `yaw`, `pit`...). `[juego.S.x, juego.S.y]` da la posición actual.
- `juego.viaja(x, y)`: ir a un punto.
- `juego.hora(0)`, `(1)`, `(2)`: cambiar la hora; `2` es la noche.
- `juego.W.alto(x, -y)`: altura del suelo. `juego.W.queEs(x, y)`: qué hay en ese punto.
- `juego.R.info.render`: triángulos y llamadas de dibujo del último fotograma.

Antes de dar por bueno un cambio: verlo de día y de noche, andar por la zona para comprobar que no se atraviesan muros ni se queda atascado, y comparar triángulos y llamadas con los de antes.

## Coordenadas

Metros desde el Ayuntamiento (origen EPSG:25830 415548.34, 4180257.81). En los datos y en casi todas las funciones, `x` = este e `y` = norte. En three.js, `x` = este, `y` = altura y `z` = −norte: por eso se llama a `alto(x, -y)`.

## Archivos

En la base solo van `index.html`, la documentación y la configuración de git. Cada archivo nuevo, en su carpeta. En el resto de este documento los archivos se citan solo por su nombre.

- `index.html`, `css/estilo.css`: página, menús, ayuda y créditos. `fuentes/`: tipografías.
- `datos/pueblo.json`: calles, edificios y relieve. Se carga con `fetch` desde `juego.js`, con la ruta relativa a `index.html`.
- `lib/three/`: three.js y su licencia. Se importa como `'three'` gracias al `importmap` de `index.html`.
- `js/`:
  - `juego.js`: control, cámara, menús, opciones y bucle. Incluye el tutorial de entrada (`#guia` en `index.html`): sale la primera vez, se salta con un botón o con Esc y se reabre desde el menú. Los textos con clase `pc` se ven en ordenador y los de clase `tactil`, en móvil. Al añadir un control, una fiesta o una opción, actualizar también el tutorial y el README.
  - `mundo.js`: convierte `pueblo.json` en geometría y llama a todos los lugares.
  - `ruta.js`: textos y posiciones de los 21 puntos de información (`PARADAS`), orden de la ruta (`ORDEN`) e historia del tesoro (`TESORO`). Los capítulos salen en el orden en que se encuentran las piezas y tiene que haber tantos como paradas: al añadir una parada, añadir su capítulo y su sitio en `ORDEN`.
  - `vida.js`: vecinos, pájaros, coches y luz de farolas. `sonido.js`: sonido sintetizado.
- `js/base/`:
  - `materiales.js`: sombreadores de muros, tejados, suelo, rejas y vegetación.
  - `piezas.js`, `taller.js`: piezas y herramientas compartidas.
- `js/datos/`:
  - `fachadas.js`: fachadas reales, descritas una a una por referencia catastral.
  - `saltos.js`: setos, bancos, bolardos y muretes que se pueden saltar, con su altura. Lo genera `herramientas/saltos.js`; no editarlo a mano. Repetirlo al añadir, mover o quitar obstáculos: el modo de uso está al principio de ese archivo. Lo que no está en la lista cierra el paso siempre.
  - `tierra.js`, `paisaje-datos.js`: tono del terreno, pasos de peatones, señales y tendido eléctrico.
- `js/edificios/`:
  - `vanos.js`: relieve y detalle de cerca de las fachadas de `fachadas.js`.
  - `casas.js`: reglas para las casas sin fachada descrita.
  - `balcones.js`: esquina de piedra, balcones y tejado de la Casa de los Balcones.
  - `monumentos.js`: fachadas de los sitios con punto de información.
- `js/entorno/`: `paisaje.js` y `mobiliario.js`: campo, señales, contenedores, cables y bancos.
- `js/lugares/`: un archivo por lugar: `parque.js`, `lorca.js`, `castillo.js`, `cobos.js`, `santamaria.js`, `sanpedro.js`, `ranal.js`, `china.js`, `arrabalas.js`, `mayo.js`, `navas.js`, `cultura.js`, `soportales.js`, `unicaja.js`, `quebradas.js`, `viaverde.js`, `matias.js`, `ninos.js`, `peri.js`, `afuera.js`, `rincones.js`, `pilar.js`, `egisipa.js`, `sanroque.js`, `lugares.js`.
  - `terrazas.js`: terrazas cubiertas de Cachorro, El Olivo y Patín, en la calzada. Medidas, mesas y colores a ojo.
  - `servicios.js`: IES Acebuche, colegio Toxiria, La Ranita, centro de salud, tanatorio, Repsol y Galp de la avenida de Jaén. `parte` cambia sus plantas del Catastro; las ventanas van en `fachadas.js` y las letras de marquesinas y cancela, en `ROTULOS`. Alturas y cierres a ojo.
  - `mercadillo.js`: puestos de la explanada del parque y del apeadero del autobús, casi todos de ropa. Mientras están, los coches aparcados allí desaparecen. Salen los domingos de 9 a 14 h según el reloj del jugador; en Opciones se pueden ver todos los días o nunca. Se montan la primera vez que hacen falta.
  - `estacion.js`: nave de mercancías y muelle de la antigua estación, en la Vía Verde. Lo monta `viaverde.js`; se sube al muelle por la rampa del sur o saltando.
  - `sanjose.js`: iglesia y entrada de San José de la Montaña. `parte` divide en trozos la manzana, que en el Catastro es una sola pieza.
  - `fiestas.js`: alumbrado de Navidad, árbol y tren en la plaza (28 de noviembre a 6 de enero) y chisco de San Antón junto al puente (16 a 18 de enero). Se eligen también en Opciones, «Fiestas». Las calles con luces y sus dibujos son orientativos. Para añadir otra fiesta: una entrada en `FIESTAS`, su fecha en `cual` y una función que devuelva `{g,muros}`.
  - `ayto.js`: plaza del Ayuntamiento: plataforma con murete y barandilla, jardineras, fuente de chorros, palmeras y farolas. Salidas con escalones al Bar Regina y al Ayuntamiento; a pie llano frente a la fuente, en las dos esquinas del este y hacia Kutxabank.
  - `celadas.js`: parque entre las calles Celadas y Norte: isletas con esculturas, estanque, paseo, juegos, gimnasia y pista. El césped va elevado (`altura`) sobre la calle Celadas. Sin nombre: no consta en fuentes públicas.
  - `semanasanta.js`: la Virgen de los Dolores. Viernes de Dolores: andando, con banda y flores. Viernes Santo: se corre, sin banda y con candelería. Sale de Santa María por la Plaza de los Dolores y sigue por Carrera de los Dolores, Parras Baja y Don Diego; vuelve por Navas. `VIA` es el recorrido, `CORRE` los tramos corridos y `PARA` las paradas, en metros. La vuelta, los tramos, el número de personas y el toque son aproximados. Figuras sin rostro, que no representan a nadie.
  - `pizarras.js`: pizarras de los bares, con la comida de cada época del año según la fecha (`platos`).

`pueblo.json` (2,8 MB), `tierra.js`, `fachadas.js` y los `three.*.js` son grandes: buscar en ellos con grep en vez de leerlos enteros. No editar `three.*.js`. `pueblo.json` es un archivo generado; no volver a formatearlo.

## Cambiar una fachada

Cada línea de `fachadas.js` es una casa: `'REFERENCIA':{alto, pared, marco, huecos, ...}`. Los tipos de hueco, los balcones y los rótulos se explican al principio del archivo. Falta allí uno: `C`, cochera con arco. También están allí las opciones sueltas (`cota`, `raso`, `rebaja`, `sillar`, `guarda`).

- Las posiciones horizontales van de 0 a 1, de izquierda a derecha vistas desde la calle; las alturas, en metros desde la acera.
- `pared` admite un color o `'ladrillo'` con `tono`. `zocalo` y `bajo` son `[altura, color]`; `bandas`, `[altura, grosor, color]`; `corrido`, balcones largos `[desde, hasta, altura, tipo]`.
- Para una casa que aún no está hace falta además una entrada en `fach` de `pueblo.json`: `[referencia, id del edificio, [x1, y1, x2, y2]]`, con los extremos de la fachada de izquierda a derecha desde la calle. El id es el séptimo valor de su entrada en `b`.
- Una referencia acabada en `X` o `Y` es otra fachada de la misma finca.
- `vanos.js` admite hasta 4096 fachadas; ahora hay unas 3.960.

## Cambiar o añadir un lugar

Va en `js/lugares/`. Seguir el modelo de `sanpedro.js`, que es corto y completo. Exporta lo que necesita `mundo.js`: `levanta` (dibuja), `enZona` y `altura` (suelo elevado y escalones), `sinArbol`, `enPlaza` (sin coches aparcados al azar), `ARBOLES`, `FAROLAS`, `COCHES` y `calles`. Buscar `SP.` en `mundo.js` para ver dónde se conecta cada uno.

- `caja(...)` dibuja; `muroSeg(a, b)` es lo que impide el paso. Todo objeto sólido necesita las dos cosas.
- Repetir objetos con instancias (`planta`, `varas`), no con mallas sueltas. Evitar lienzos grandes, que pesan mucho en el móvil.
- Comercios: el letrero va en `rotulos` de su fachada y la entrada del plano en `js/datos/comercios.js` (nombre, tipo, x, y). Solo negocios reales, con una fuente pública que lo confirme.
- Memoria en el móvil: si crece demasiado, el navegador cierra la página y la recarga. `js/base/memoria.js` sube todo a la gráfica al terminar de cargar y suelta las copias. Por eso, después de cargar, no se pueden leer ni cambiar los datos de una malla fija ni de un lienzo ya usado. Lo que se mueva debe usar instancias. Presupuesto en móvil: unos 550 MB en total (300 de texturas); andar no debe pedir más. Dibujo en móvil a ras de calle: como mucho 380 llamadas y 950.000 triángulos por imagen; rehacer las sombras, menos de 260.000 triángulos más. Las fachadas van a 6 píxeles por metro en móvil (`PX`), porque de cerca las redibuja `vanos.js`.
- `Malla.malla` vacía sus listas al crear la malla: no leerlas después.

## Estado

Hay fachadas reales en las calles hasta unos 700 m del Ayuntamiento, en las avenidas principales y en algunas de más allá; el resto de casas se dibujan por reglas. Las medidas de plazas y parques son aproximadas.
