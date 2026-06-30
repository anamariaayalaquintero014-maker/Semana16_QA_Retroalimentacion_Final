# 04 - Plan de mejora final

El plan de mejora final explica como podria evolucionar el proyecto despues de la entrega. No debe ser una lista superficial; cada mejora debe estar justificada.

| Mejora propuesta | Problema o necesidad que atiende | Prioridad | Como se implementaria? | Beneficio esperado |
|---|---|---|---|---|
| Validación estricta de evidencias | El sistema permitía rutas incorrectas o vacías en las evidencias | Alta | Se agregó validación con expresiones regulares en `validaciones.js` para exigir rutas válidas (ej: evidencias/antes/bug-001.png) | Garantiza que las evidencias sean claras, organizadas y útiles para la revisión QA |
| Confirmación al eliminar bugs | El botón eliminar borraba registros sin pedir confirmación | Alta | Se implementó SweetAlert2 en `qa.js` para mostrar alerta de confirmación antes de borrar | Evita pérdida accidental de datos y aumenta la seguridad del sistema |
| Corrección del conteo en dashboard | El dashboard mostraba métricas incorrectas de bugs corregidos y pendientes | Alta | Se ajustó la lógica en `dashboard.js` para contar solo estados válidos y se añadieron colores al gráfico | Mejora la confiabilidad de las métricas y la presentación visual |
| Mejora responsive en menú y secciones | En pantallas pequeñas el menú y las vistas no se adaptaban bien | Media | Se ajustaron estilos en `styles.css` con media queries y flexbox | Asegura que el proyecto sea usable en dispositivos móviles |
| Documentación clara del plan de mejora | La entrega final requería justificar cambios y mejoras | Media | Se redactó en `docs/04-plan-mejora-final.md` cada mejora con su justificación | Facilita la evaluación y demuestra profesionalismo en la entrega |

## Mejora mas importante

La primera mejora que implementaría es la **corrección del conteo en el dashboard**, porque afecta directamente la interpretación de resultados del QA. Si las métricas no son confiables, todo el proceso de revisión pierde valor. Con esta corrección, el proyecto muestra datos reales y útiles para la toma de decisiones.
