# 09 - Preguntas para defensa del proyecto

Prepara respuestas para estas preguntas antes de la exposicion final.

1. **Que problema resuelve tu proyecto?**  
   → Digitaliza el registro de bugs y mejoras en un proyecto web, evitando el uso de papel y mejorando la organización de evidencias y métricas.

2. **Cual es la funcionalidad principal?**  
   → Registrar bugs, mostrar métricas en el dashboard y documentar correcciones con evidencias antes y después.

3. **Que tecnologias usaste y por que?**  
   → HTML, CSS y Bootstrap para la interfaz; JavaScript para la lógica; JSON Server para simular la base de datos; Vite para ejecutar rápido el proyecto; SweetAlert2 para mensajes claros y confirmaciones.

4. **Como comprobaste que JSON Server funciona?**  
   → Revisando la ruta `http://localhost:3001/bugs` y mostrando los datos guardados en formato JSON. Se tomó evidencia en `json_server_activo.png`.

5. **Que bug fue mas importante y como lo corregiste?**  
   → El conteo incorrecto en el dashboard. Se corrigió ajustando la lógica en `dashboard.js` para contar solo estados válidos y se añadieron colores al gráfico.

6. **Que evidencia demuestra que aplicaste correcciones?**  
   → Capturas antes y después: `dashboard_conteo_incorrecto.png` vs `dashboard_conteo_corregido.png`, y `eliminacion_sin_confirmacion.png` vs `eliminacion_con_alerta.png`.

7. **Que retroalimentacion recibiste?**  
   → Que el proyecto estaba bien organizado, pero debía validar mejor las evidencias y pedir confirmación al eliminar bugs.

8. **Que mejora futura implementarias primero?**  
   → Autenticación de usuarios, para controlar quién puede registrar o eliminar datos. Esto aumentaría la seguridad del sistema.

9. **Como mejoraste la usabilidad o la claridad del proyecto?**  
   → Añadiendo confirmaciones con SweetAlert2, validaciones más estrictas en formularios y colores en el dashboard para diferenciar prioridades.

10. **Que aprendiste del proceso de QA y mejora continua?**  
    → Que validar y corregir errores no solo mejora la calidad técnica, sino también la confianza en el sistema. Además, que documentar cada paso con evidencias facilita la exposición y demuestra profesionalismo.
