
// ======================== Redirigir a otra pagina
const botonAgregar = document.getElementById('boton_agregar_nuevo');
const boton2Agregar = document.getElementById('icono_añadir');
const mensajes = document.getElementById('notificaciones');
  
    botonAgregar.addEventListener('click', () => {
      window.location.href = 'nuevo_producto.html';
    });

    boton2Agregar.addEventListener('click', () => {
      window.location.href = 'nuevo_producto.html';
    });

    mensajes.addEventListener('click', () =>{
      window.location.href = "mensajes.html";
    });


// ======================== Mostrar productos
const lista = document.getElementById('lista_productos');
const btnOrdenar = document.getElementById('ordenar');

let productos = JSON.parse(localStorage.getItem('productos')) || [];
let ordenUrgenciaActivo = false;


function renderizarProductos() {
    lista.innerHTML = "";

    productos.forEach(producto => {
        const fila = document.createElement('div');
        fila.classList.add('fila-producto');

        fila.addEventListener('click', () => {
            window.location.href = `producto.html?id=${producto.id}`;
        });

        let stock = parseInt(producto.stock);
        let minimo = parseInt(producto.cantidad_minima);

        let estadoClase = "";

        if (stock <= minimo) {
            estadoClase = "rojo";
        } else if (stock <= minimo + 5) {
            estadoClase = "amarillo";
        } else {
            estadoClase = "verde";
        }

        fila.innerHTML = `
            <span>${producto.id}</span>
            <span>${producto.nombre}</span>
            <span>${producto.stock}</span>
            <div class="estado ${estadoClase}"></div>
            <img src="img/basura.png" class="btn-eliminar" data-id="${producto.id}">
        `;

        lista.appendChild(fila);
    });
}


// ======================== Ordenar productos de urgencia

btnOrdenar.addEventListener('click', () => {
    if (!ordenUrgenciaActivo) {
        productos.sort((a, b) =>
            (a.stock / a.cantidad_minima) -
            (b.stock / b.cantidad_minima)
        );

        ordenUrgenciaActivo = true;
    } else {
        productos.sort((a, b) =>
            parseInt(a.id) - parseInt(b.id)
        );

        ordenUrgenciaActivo = false;
    }

    renderizarProductos();
});

renderizarProductos();


// ======================== Eliminar Productos

const botonesEliminar = document.querySelectorAll('.btn-eliminar');

botonesEliminar.forEach(boton => {
    boton.addEventListener('click', () => {
       event.stopPropagation();

        const idProducto = boton.dataset.id;
        let productos = JSON.parse(localStorage.getItem('productos')) || [];

        productos = productos.filter(producto => producto.id !== idProducto);

        localStorage.setItem('productos', JSON.stringify(productos));

        location.reload();
    });
});



