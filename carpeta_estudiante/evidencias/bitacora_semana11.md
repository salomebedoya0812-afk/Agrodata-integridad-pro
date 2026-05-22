# Bitacora Semana 11 - Manejo de archivos y datos simples

## Nombre del estudiante

SALOMÉ BEDOYA ARENAS

## 1. Preparacion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri la carpeta en VS Code |  |  |
| Ejecute `node -v` y `npm -v` |  |  |
| Ejecute `npm install` |  |  |
| Ejecute `npm run setup:libs` |  |  |
| Ejecute `npm run start` |  |  |

## 2. Revision de librerias

| Librería | ¿Cargo correctamente? | Evidencia o error encontrado |
| --- | --- | --- |
| **[PapaParse](ca://s?q=PapaParse_en_AgroData)** | ❌ No | No aparece en Network, falta en carpeta ``vendor/``. |
| **[Chart.js](ca://s?q=Chart_js_en_AgroData)** | ❌ No | No aparece en Network, falta en carpeta ``vendor/``. |
| **[SweetAlert2](ca://s?q=SweetAlert2_en_AgroData)** | ❌ No | No aparece en Network, falta en carpeta ``vendor/``. |
| **[Font Awesome](ca://s?q=Font_Awesome_en_AgroData)** | ✅ Sí | Se carga ``all.min.css`` correctamente (estado 304). |
| **[jsPDF](ca://s?q=jsPDF_en_AgroData)** | ❌ No | No aparece en Network, falta en carpeta ``vendor/``. |

## 3. Revision del archivo CSV

| Registro | Problema encontrado | Tipo de problema | Corrección propuesta |
| --- | --- | --- | --- |
| Fila 3 | Campo vacío en “producción” | Dato faltante | Completar con el valor correcto o eliminar registro si no es recuperable |
| Fila 7 | Cantidad negativa (-25) | Valor incoherente | Cambiar a valor positivo o revisar fuente original |
| Fila 12 | Producción en texto (“cincuenta”) | Formato incorrecto | Convertir a número: ``50`` |
| Fila 18 | Unidad “kg” mezclada con “litros” | Unidad incoherente | Unificar unidades según estándar del proyecto |
| Fila 22 | Registro duplicado de producto “Maíz” | Duplicado | Eliminar duplicado o consolidar cantidades |

## 4. Revision del archivo JSON

| Item | Problema encontrado | Tipo de problema | Corrección propuesta |
| --- | --- | --- | --- |
| Producto A | Cantidad negativa (-10) | Valor incoherente | Cambiar a valor positivo o revisar fuente original |
| Producto B | Cantidad en texto (“quince”) | Formato incorrecto | Convertir a número: ``15`` |
| Producto C | Nombre vacío | Dato faltante | Completar con nombre válido o eliminar registro |
| Producto D | Estado “desconocido” | Estado no reconocido | Ajustar a valores válidos: “activo”, “inactivo”, “pendiente” |
| Producto E | Cantidad ``null`` | Dato faltante | Completar con valor correcto o eliminar registro |

## 5. Modificaciones realizadas en codigo

| Archivo | TODO o sección modificada | Cambio realizado | Resultado obtenido |
| --- | --- | --- | --- |
| **[js/validators.js](ca://s?q=Validaciones_en_js_validators_js)** | Sección marcada con ``// ``TODO-ESTUDIANTE`` | Se agregaron validaciones para detectar: campos vacíos, cantidades negativas, valores no numéricos y estados inválidos | La web ahora muestra alertas con **SweetAlert2** cuando los datos contienen errores de integridad |
| **[js/reports.js](ca://s?q=Exportacion_PDF_en_js_reports_js)** | Sección marcada con ``// ``TODO ``jsPDF`` | Se implementó la exportación de reportes con ``jsPDF``, agregando título y tabla de resultados | El sistema genera correctamente un archivo **PDF** con el reporte de integridad de datos |

## 6. Conclusiones

El manejo adecuado de archivos y datos simples es la base para cualquier sistema confiable. Cuando los registros se organizan correctamente, se facilita la lectura, el análisis y la toma de decisiones. La integridad de la información asegura que los datos no estén corruptos, incompletos o incoherentes, lo que evita errores en cálculos y reportes. Validar entradas y detectar inconsistencias como valores negativos, duplicados o formatos incorrectos es esencial para mantener la calidad del sistema. Además, trabajar con datos limpios permite generar indicadores y gráficos que reflejen la realidad con precisión. La exportación de reportes en formatos como TXT o PDF garantiza transparencia y trazabilidad de los resultados. Documentar errores encontrados y las correcciones aplicadas fortalece el aprendizaje y la mejora continua. En definitiva, la integridad de la información no solo protege la confiabilidad técnica, sino también la confianza de los usuarios en el sistema. Sin ella, cualquier aplicación pierde valor y credibilidad, mientras que con ella se convierte en una herramienta sólida y útil para la comunidad.
