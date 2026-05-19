const listaPantalla = document.getElementById('lista-de-tareas');
const urlServidor = 'https://jsonplaceholder.typicode.com/todos?_limit=5';
function cargarTareas() {
    fetch(urlServidor)
        .then(response => response.json())
        .then(tareas => {
            listaPantalla.innerHTML = '';
            tareas.forEach(tarea => {
                const nuevoItem = document.createElement('li');
                nuevoItem.textContent = tarea.title;
                listaPantalla.appendChild(nuevoItem);
            });
        });
}
window.addEventListener('DOMContentLoaded', cargarTareas);