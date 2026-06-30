# 06 - Informe de correcciones aplicadas

Este informe resume las correcciones realizadas despues del diagnostico QA y la coevaluacion.

## 1. Resumen del proyecto

- Nombre del proyecto: Sistema de registro y dashboard de bugs
- Integrantes: Ana
- Fecha: 26/06/2026

## 2. Errores mas importantes detectados

1. El dashboard mostraba conteo incorrecto de bugs corregidos y pendientes.
2. El botón eliminar borraba bugs sin pedir confirmación.
3. El formulario permitía registrar evidencias sin validar la ruta o formato correcto.

## 3. Correcciones aplicadas

| Error | Correccion | Archivo modificado | Evidencia |
|---|---|---|---|
| Conteo incorrecto en dashboard | Se ajustó la lógica para contar solo estados válidos y se añadieron colores al gráfico | src/js/dashboard.js | evidencias/incremento/dashboard_conteo_corregido.png |
| Eliminación sin confirmación | Se implementó SweetAlert2 para mostrar alerta antes de borrar | src/js/qa.js | evidencias/incremento/eliminacion_con_alerta.png |
| Validación insuficiente de evidencias | Se agregó validación con expresión regular para exigir rutas válidas | src/js/validaciones.js | evidencias/consola/consola_sin_errores.png |

## 4. Decisiones tecnicas tomadas

> Se eligió usar **SweetAlert2** porque es una librería ligera y fácil de integrar, asegurando confirmaciones claras para el usuario.  
> Para las validaciones, se optó por expresiones regulares ya que permiten verificar rutas de evidencia de forma precisa.  
> En el dashboard, se corrigió la lógica de conteo directamente en el código para garantizar métricas confiables sin depender de datos externos.

## 5. Resultado final

> El proyecto ahora muestra métricas correctas en el dashboard, valida adecuadamente las evidencias y protege la eliminación de datos con confirmación. La consola está limpia y el sistema funciona de forma estable tanto en escritorio como en vista móvil.

## 6. Preparacion para exposicion

> Durante la exposición se mostrarán las capturas **antes y después** de cada corrección, explicando cómo se detectó el error, qué decisión técnica se tomó y cuál fue el beneficio obtenido. Esto permitirá demostrar el proceso completo de QA y la evolución del proyecto hacia una versión más confiable y profesional.
