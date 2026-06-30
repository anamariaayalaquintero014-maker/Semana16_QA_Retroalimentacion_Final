# 02 - Coevaluacion entre pares

Usa este formato para registrar la revision hecha por otro companero o equipo. La retroalimentacion debe ser respetuosa, tecnica y util.

## Datos generales

- Proyecto revisado: Sistema de registro y dashboard de bugs
- Revisor o equipo revisor: Equipo B
- Fecha: 26/06/2026

## Preguntas de coevaluacion

| Pregunta | Respuesta |
|---|---|
| Que funciona bien en el proyecto? | La estructura del dashboard y la conexión con los formularios funcionan correctamente. Se nota que los datos se actualizan en tiempo real. |
| Que error o debilidad encontraste? | El botón eliminar no tenía confirmación y podía borrar datos por accidente. |
| Que evidencia revisaste? | Capturas del dashboard y pruebas en el formulario de bugs. |
| Que recomendacion tecnica haces? | Implementar una alerta de confirmación con SweetAlert2 antes de eliminar registros. |
| El proyecto esta listo para exposicion? Por que? | Sí, porque las funciones principales están operativas. Solo faltaba mejorar la validación y la confirmación de acciones críticas. |

## Retroalimentacion recibida

Escribe aqui el comentario recibido o realizado:

> “El proyecto está bien organizado y conectado, pero sería más seguro si al eliminar un bug se pidiera confirmación. También sería útil validar mejor las rutas de evidencia.”

## Accion tomada despues de la retroalimentacion

Explica que cambiaste despues de recibir o realizar la coevaluacion:

> Después de la retroalimentación, se implementó la confirmación con SweetAlert2 en `qa.js` y se mejoraron las validaciones de evidencia en `validaciones.js`. Esto asegura que los datos no se borren por error y que las evidencias tengan rutas correctas.
