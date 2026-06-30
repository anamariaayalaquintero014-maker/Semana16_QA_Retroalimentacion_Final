# 01 - Registro de bugs final

Completa esta tabla con los errores encontrados durante la revision QA del proyecto. No escribas solamente "error corregido". Debes explicar que paso, donde paso y como lo corregiste.

| ID     | Error encontrado                                                                 | Area        | Prioridad | Evidencia antes                          | Correccion aplicada                                                                                  | Archivo modificado         | Estado     |
|--------|----------------------------------------------------------------------------------|-------------|-----------|------------------------------------------|------------------------------------------------------------------------------------------------------|----------------------------|------------|
| BUG-001| El dashboard mostraba conteo incorrecto de bugs corregidos y pendientes.          | Dashboard   | Alta      | evidencias/antes/dashboard_conteo_incorrecto.png | Se ajustó la lógica para contar solo los bugs con estado "Corregido" y "Pendiente". Se añadieron colores al gráfico. | src/js/dashboard.js        | Corregido  |
| BUG-002| El botón eliminar borraba bugs sin pedir confirmación.                            | QA / UI     | Alta      | evidencias/antes/eliminacion_sin_confirmacion.png | Se implementó confirmación con SweetAlert2 antes de eliminar. Ahora el usuario debe aceptar o cancelar la acción. | src/js/qa.js               | Corregido  |
| BUG-003| El formulario permitía registrar evidencias sin validar la ruta o formato correcto.| Validaciones| Media     | evidencias/antes/consola_con_errores.png (si aplica) | Se agregó validación con expresión regular para exigir rutas válidas (ej: evidencias/antes/bug-001.png). | src/js/validaciones.js     | Corregido  |

## Como definir la prioridad

- **Alta:** afecta una funcion principal del proyecto.
- **Media:** afecta usabilidad, documentacion, presentacion o experiencia.
- **Baja:** detalle visual, mejora menor o ajuste no critico.

## Reflexion breve

El bug más importante fue el **BUG-001 (dashboard con conteo incorrecto)** porque afectaba directamente la visualización de métricas del proyecto. Si no se corregía, los resultados del QA podían ser interpretados de forma errónea y afectar la entrega final.
