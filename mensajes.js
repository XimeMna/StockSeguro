//===================== Mandar a inicio

const inicio = document.getElementById ('boton_inicio');

inicio.addEventListener('click', () =>{
    window.location.href = "index.html";
});


//===================== Mostrar mensajes

const listaMensajes = document.getElementById('lista_mensajes');
let notificaciones = JSON.parse(localStorage.getItem('notificaciones')) || [];

// se invierte el array para que la última notificación salga arriba 
notificaciones.reverse().forEach(notificacion => {
    const mensaje = document.createElement('div');
    mensaje.className = 'alerta-stock'; 

    mensaje.innerHTML = `
        <h3>${notificacion.mensaje}</h3>
        <small>${notificacion.fecha}</small>
    `;

    listaMensajes.appendChild(mensaje);
});

console.log(notificaciones);



//===================== Borrar mensajes
const borrar = document.getElementById('borrar_mensajes');

borrar.addEventListener('click', () => {
    localStorage.removeItem('notificaciones');
   listaMensajes.innerHTML = '<p>No hay notificaciones pendientes.</p>';
}); 

