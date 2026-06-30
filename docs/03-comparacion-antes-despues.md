# 03 - Comparacion antes y despues

Usa este documento para demostrar que aplicaste correcciones reales. Debes incluir minimo dos comparaciones.

| Correccion | Antes | Despues | Archivo modificado | Por que mejora el proyecto? |
|---|---|---|---|---|
| Conteo incorrecto en dashboard | evidencias/antes/dashboard_conteo_incorrecto.png | evidencias/despues/dashboard_conteo_corregido.png | src/js/dashboard.js | El dashboard ahora muestra métricas confiables de bugs corregidos y pendientes, evitando confusión en la revisión QA. |
| Eliminación sin confirmación | evidencias/antes/eliminacion_sin_confirmacion.png | evidencias/despues/eliminacion_con_alerta.png | src/js/qa.js | Se agregó confirmación con SweetAlert2 antes de eliminar, lo que mejora la usabilidad y evita pérdida accidental de datos. |
| Validación insuficiente de evidencias | evidencias/antes/consola_con_errores.png | evidencias/despues/consola_sin_errores.png | src/js/validaciones.js | Las rutas de evidencia ahora se validan correctamente, garantizando que las capturas estén organizadas y sean útiles para la revisión. |

## Ejemplo de buena justificacion

> Antes el botón eliminaba un bug sin pedir confirmación, lo cual podía causar pérdida accidental de información. Después se agregó una alerta de confirmación con SweetAlert2. Esto mejora la usabilidad y reduce errores del usuario.
