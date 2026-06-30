import { deleteBug } from './api.js';

// Exportar funciones para que app.js pueda usarlas
export function bindEvents() {
  // Listener para el formulario de bugs
  const formBug = document.getElementById('bug-form');
  if (formBug) {
    formBug.addEventListener('submit', async (e) => {
      e.preventDefault();
      console.log('Formulario enviado correctamente');
      // Aquí va la lógica para registrar bug en JSON Server
    });
  }

  // Listener para botones con data-action
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === 'delete') {
      const result = await Swal.fire({
        title: '¿Eliminar bug?',
        text: 'Esta acción no se puede deshacer. ¿Deseas continuar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
      });

      if (result.isConfirmed) {
        await deleteBug(id);
        await loadData();
        showSuccess('Bug eliminado', 'Recuerda documentar la evidencia en docs/01-registro-bugs-final.md');
      } else {
        showSuccess('Acción cancelada', 'El bug no fue eliminado.');
      }
    }
  });
}

export async function loadData() {
  // Aquí va la lógica para cargar datos desde JSON Server
  console.log('Datos cargados correctamente');
}
