# Torredonjimeno en 3D

Paseo en primera persona por Torredonjimeno (Jaén) desde el navegador. Todo se dibuja con código: no carga fotos ni modelos 3D.

Es una página estática. Para probarla en el ordenador: `python3 -m http.server` en esta carpeta y abrir http://localhost:8000. Usa rutas relativas, así que funciona en una subcarpeta o en la raíz de un dominio.

## Carpetas

- `index.html`: la página. `css/` y `fuentes/`: estilo y tipografías.
- `js/`: arranque y juego (`juego.js`), montaje del pueblo (`mundo.js`), vecinos y coches (`vida.js`), sonido y ruta de monumentos.
  - `js/base/`: materiales y piezas de dibujo compartidas.
  - `js/edificios/`: casas, huecos de fachada y monumentos.
  - `js/entorno/`: paisaje y mobiliario urbano.
  - `js/lugares/`: un fichero por plaza, parque o rincón.
  - `js/datos/`: datos en forma de módulo (fachadas, terreno, señales).
- `datos/`: `pueblo.json`, con calles, edificios y relieve.
- `lib/three/`: three.js y su licencia.

## Datos y licencias

- Relieve MDT05 y ortofoto PNOA: © Instituto Geográfico Nacional, CC BY 4.0, scne.es. Datos transformados.
- Edificios: Dirección General del Catastro. Datos transformados.
- Calles, nombres y monumentos: © colaboradores de OpenStreetMap, ODbL, vía Overture Maps. `datos/pueblo.json` contiene datos derivados de OpenStreetMap y se ofrece bajo la misma licencia ODbL 1.0.
- Locales con rótulo: Overture Maps Foundation, overturemaps.org, versión 2026-12-16.0, con datos de Meta y Microsoft (CDLA-Permissive-2.0) y Foursquare (Copyright 2024 Foursquare Labs, Inc., Apache-2.0; datos seleccionados y modificados), contrastados con directorios públicos. Las marcas pertenecen a sus dueños y el juego no tiene relación con ellas.
- three.js: MIT (`lib/three/LICENCIA-three.txt`).
- Tipografías Alegreya y Alegreya Sans: SIL Open Font License (`fuentes/`).

Las fachadas son aproximadas. Proyecto no oficial.
