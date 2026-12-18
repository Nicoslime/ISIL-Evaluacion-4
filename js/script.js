let productos = [];
let producto;
let cantidad;

function registrarProductos() {
    do {
        do {
            producto = (prompt('Ingrese el nombre del producto:') || '').trim();
            if (producto === '') {
                alert('Debe colocar un nombre válido');
            } else if (!isNaN(producto)) {
                alert('El nombre no puede ser un número');
            }
        } while (producto === '' || !isNaN(producto));

        do {
            cantidad = Number(prompt('Ingrese la cantidad del producto:'));
            if (isNaN(cantidad)) {
                alert('Debe ser un número');
            } else if (cantidad <= 0) {
                alert('La cantidad debe ser mayor a cero');
            }
        } while (isNaN(cantidad) || cantidad <= 0);

        productos.push({
            nombre: producto,
            cantidad: cantidad
        });
        alert('Producto registrado con éxito');

    } while (confirm('¿Desea continuar?'));
}

function listarProductos() {
    let lista = document.getElementById('listado');
    lista.innerHTML = '';

    for (let i = 0; i < productos.length; i++) {
        lista.innerHTML += `<li>${productos[i].nombre} - Cantidad: ${productos[i].cantidad}</li>`;
    }
}