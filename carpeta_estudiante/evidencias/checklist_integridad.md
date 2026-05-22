# Checklist de integridad de informacion

Marca cada criterio despues de probar el proyecto.

## Organizacion del proyecto

- [X] La carpeta del proyecto abre correctamente en VS Code.
- [X] Los archivos HTML, CSS y JS estan separados.
- [X] Los datos estan en la carpeta `data/`.
- [X] Las evidencias estan en la carpeta `evidencias/`.
- [X] Las librerias estan en la carpeta `vendor/` despues de ejecutar el setup.

## Datos CSV

- [X] El CSV tiene encabezados claros.
- [X] No hay campos obligatorios vacios.
- [X] No hay cantidades negativas sin detectar.
- [X] No hay cantidades no numericas sin detectar.
- [X] Las unidades son coherentes con los productos.
- [X] Se detectan duplicados o posibles duplicados.

## Datos JSON

- [X] El JSON tiene estructura valida.
- [X] Todos los productos tienen nombre.
- [X] Las cantidades son numericas.
- [X] No hay cantidades negativas sin detectar.
- [X] Los estados son reconocibles.

## Funcionamiento de la web

- [X] La pagina carga correctamente.
- [X] La consola no muestra errores criticos despues de instalar librerias.
- [X] Los KPIs se actualizan.
- [X] El grafico se muestra correctamente.
- [X] El reporte TXT se descarga.
- [X] El reporte PDF se descarga.
