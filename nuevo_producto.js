//===================== Mandar al inicio

const botonCancelar = document.getElementById('boton_cancelar');

botonCancelar.addEventListener('click', () => {
  window.location.href = 'index.html';
});


//===================== Crear Producto nuevo
const input_Nombre = document.getElementById('nombre_producto_nuevo');
const input_Cantidad = document.getElementById('cantidad_producto_nuevo');
const inputCantidad_Min = document.getElementById('cantidad_min_producto_nuevo');
const Guardar = document.getElementById('boton_guardar');
let productos = JSON.parse(localStorage.getItem('productos')) || [];


// Crear ID
let nuevoId = 1;

if (productos.length > 0) {
    const ultimoId = Math.max(
        ...productos.map(producto => parseInt(producto.id))
    );

    nuevoId = ultimoId + 1;
}

let id = String(nuevoId).padStart(3, '0');
document.getElementById('producto_id').textContent = id;



// Guardar producto
Guardar.addEventListener('click', () => {
  const nombre = input_Nombre.value;
  const cantidad = input_Cantidad.value;
  const cantidadMin = inputCantidad_Min.value;

  let productos = JSON.parse(localStorage.getItem('productos')) || [];

  const nuevoProducto = {
    id: id,
    nombre: nombre,
    stock: cantidad,
    cantidad_minima: cantidadMin,
    ventas: []
  };

  productos.push(nuevoProducto);

  localStorage.setItem('productos', JSON.stringify(productos));

  alert('Guardado con Exito...');
  window.location.href = 'index.html';
});

