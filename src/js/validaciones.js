export function limpiarTexto(value) {
  return String(value || '').trim();
}

export function validarBug(formData) {
  const errores = [];

  if (!limpiarTexto(formData.titulo)) {
    errores.push('Describe el error encontrado.');
  }

  if (!limpiarTexto(formData.area)) {
    errores.push('Selecciona el area del bug.');
  }

  if (!limpiarTexto(formData.prioridad)) {
    errores.push('Selecciona una prioridad.');
  }

  if (!limpiarTexto(formData.correccion)) {
    errores.push('Explica la correccion aplicada o propuesta.');
  }

  // Mejora aplicada por estudiante:
  // Validar que la ruta de evidencia sea real y siga el formato esperado.
  // Ejemplo: evidencias/antes/bug-004.png
  const evidencia = limpiarTexto(formData.evidencia);
  if (!evidencia || !/^evidencias\/(antes|despues|consola|json-server|responsive|coevaluacion|plan-mejora)\/.+\.(png|jpg|jpeg)$/i.test(evidencia)) {
    errores.push('Agrega una ruta de evidencia válida (ej: evidencias/antes/bug-001.png).');
  }

  return errores;
}

export function validarCoevaluacion(formData) {
  const errores = [];
  if (!limpiarTexto(formData.revisor)) errores.push('Escribe el nombre del revisor o equipo.');
  if (!limpiarTexto(formData.proyectoRevisado)) errores.push('Indica el proyecto revisado.');
  if (limpiarTexto(formData.fortaleza).length < 10) errores.push('La fortaleza debe ser mas especifica.');
  if (limpiarTexto(formData.mejora).length < 10) errores.push('La recomendacion de mejora debe ser mas especifica.');
  
  // Mejora aplicada por estudiante:
  // Validar que se incluya al menos una evidencia de coevaluación.
  if (!limpiarTexto(formData.evidencia)) {
    errores.push('Debes adjuntar evidencia de la coevaluacion (ej: evidencias/coevaluacion/coevaluacion_recibida.png).');
  }

  return errores;
}

export function validarMejora(formData) {
  const errores = [];
  if (!limpiarTexto(formData.titulo)) errores.push('Escribe el titulo de la mejora.');
  if (!limpiarTexto(formData.prioridad)) errores.push('Selecciona la prioridad.');
  if (limpiarTexto(formData.justificacion).length < 15) errores.push('Justifica mejor la mejora propuesta.');
  if (limpiarTexto(formData.implementacion).length < 15) errores.push('Explica como se podria implementar.');

  // Mejora aplicada por estudiante:
  // Validar que se adjunte evidencia del plan de mejora.
  const evidencia = limpiarTexto(formData.evidencia);
  if (!evidencia || !/^evidencias\/plan-mejora\/.+\.(png|jpg|jpeg)$/i.test(evidencia)) {
    errores.push('Agrega una evidencia del plan de mejora (ej: evidencias/plan-mejora/plan_mejora_documentado.png).');
  }

  return errores;
}
