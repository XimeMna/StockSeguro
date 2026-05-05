
//===================== Mandar a inicio
const home = document.getElementById('boton_inicio');

home.addEventListener('click', () =>{
    window.location.href = 'index.html';
});



//=====================  Obtener Id del producto
const parametros = new URLSearchParams(window.location.search);
const idProducto = parametros.get('id');
let productos = JSON.parse(localStorage.getItem('productos')) || [];
const producto = productos.find(
    producto => producto.id === idProducto
);



//===================== Promedio de ventas
if (!producto.ventas) {
    producto.ventas = [];
}

let promedioVenta = 0;

if (producto.ventas.length > 0) {
    let sumaVentas = producto.ventas.reduce(
        (acumulador, venta) => acumulador + venta,
        0
    );

    promedioVenta = sumaVentas / producto.ventas.length;
}

document.getElementById('promedio_venta').textContent =
Math.round(promedioVenta) + " por día";


//=====================  Duracion estimada

let duracionEstimada = 0;

if (promedioVenta > 0) {
    duracionEstimada = parseInt(producto.stock) / promedioVenta;
}

document.getElementById('duracion_estimada').textContent =
Math.ceil(duracionEstimada) + " días";




//======

console.log(producto);



//===================== Botones para venta y agregar
document.getElementById('nombre_producto').textContent = producto.nombre;
document.getElementById('stock_actual').textContent = producto.stock;


const venta = document.getElementById('boton_venta');
const agregar = document.getElementById('boton_agregar');

const contenedorVenta = document.getElementById('contenedor_venta');
const contenedorAgregar = document.getElementById('contenedor_agregar');

venta.addEventListener('click', () => {
    contenedorAgregar.style.display = "none";
    contenedorVenta.style.display = "block";
});

agregar.addEventListener('click', () => {
    contenedorVenta.style.display = "none";
    contenedorAgregar.style.display = "block";
});

const botonesCancelar = document.querySelectorAll('.boton_cancelar_producto');

botonesCancelar.forEach(boton => {
    boton.addEventListener('click', () => {
        contenedorVenta.style.display = "none";
        contenedorAgregar.style.display = "none";
    });
});




//=====================  Guardar los datos de venta

const inputVenta = document.getElementById('input_venta');
const inputAgregar = document.getElementById('input_agregar');

const botonGuardarVenta = document.getElementById('boton_guardar_venta');
const botonGuardarAgregar = document.getElementById('boton_guardar_agregar');


botonGuardarVenta.addEventListener('click', () => {
    let cantidadVendida = parseInt(inputVenta.value);

    if (isNaN(cantidadVendida)) {
        alert("Ingresa una cantidad válida");
        return;
    }

    // Validar stock suficiente
    if (cantidadVendida > parseInt(producto.stock)) {
        alert("No hay suficiente stock");
        return;
    }

    producto.stock = parseInt(producto.stock) - cantidadVendida;

    producto.ventas.push(cantidadVendida);

    localStorage.setItem('productos', JSON.stringify(productos));

    console.log("Nuevo stock:", producto.stock);

    location.reload();
});



//===================== Guardar datos de agregar

botonGuardarAgregar.addEventListener('click', () => {
    let cantidadAgregada = parseInt(inputAgregar.value);

    if (isNaN(cantidadAgregada)) {
        alert("Ingresa una cantidad válida");
        return;
    }

    producto.stock = parseInt(producto.stock) + cantidadAgregada;

    localStorage.setItem('productos', JSON.stringify(productos));

    location.reload();
});


// ======================== Enviar notifiaciones de bajo stock
function crearNotificacion(producto) {
    let notificaciones = JSON.parse(localStorage.getItem('notificaciones')) || [];

    const existe = notificaciones.find(n => n.productoId === producto.id && !n.leida);

    if (!existe) {
        const nuevaNotificacion = {
            id: Date.now(),
            productoId: producto.id,
            mensaje: `El producto "${producto.nombre}" tiene stock bajo (${producto.stock} unidades)`,
            fecha: new Date().toLocaleString(),
            leida: false
        };

        notificaciones.push(nuevaNotificacion);
        localStorage.setItem('notificaciones', JSON.stringify(notificaciones));
    }
}

// Enviar valores numeros
if (Number(producto.stock) <= Number(producto.cantidad_minima)) {
    crearNotificacion(producto);
}