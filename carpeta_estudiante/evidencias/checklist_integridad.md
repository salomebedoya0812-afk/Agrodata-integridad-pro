# Checklist de integridad de informacion

Marca cada criterio despues de probar el proyecto.

## Organizacion del proyecto

- [ ] La carpeta del proyecto abre correctamente en VS Code.
- [ ] Los archivos HTML, CSS y JS estan separados.
- [ ] Los datos estan en la carpeta `data/`.
- [ ] Las evidencias estan en la carpeta `evidencias/`.
- [ ] Las librerias estan en la carpeta `vendor/` despues de ejecutar el setup.

## Datos CSV

- [ ] El CSV tiene encabezados claros.
- [ ] No hay campos obligatorios vacios.
- [ ] No hay cantidades negativas sin detectar.
- [ ] No hay cantidades no numericas sin detectar.
- [ ] Las unidades son coherentes con los productos.
- [ ] Se detectan duplicados o posibles duplicados.

## Datos JSON

- [ ] El JSON tiene estructura valida.
- [ ] Todos los productos tienen nombre.
- [ ] Las cantidades son numericas.
- [ ] No hay cantidades negativas sin detectar.
- [ ] Los estados son reconocibles.

## Funcionamiento de la web

- [ ] La pagina carga correctamente.
- [ ] La consola no muestra errores criticos despues de instalar librerias.
- [ ] Los KPIs se actualizan.
- [ ] El grafico se muestra correctamente.
- [ ] El reporte TXT se descarga.
- [ ] El reporte PDF se descarga.
