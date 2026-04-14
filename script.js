const productos = [
    {
        nombre: "Audífonos",
        precio: 25,
        descripcion: "Sonido de alta calidad",
        imagen: "https://via.placeholder.com/150"
    },
    {
        nombre: "Mouse Gamer",
        precio: 18,
        descripcion: "Precisión y velocidad",
        imagen: "https://via.placeholder.com/150"
    },
    {
        nombre: "Teclado RGB",
        precio: 35,
        descripcion: "Iluminación personalizable",
        imagen: "https://via.placeholder.com/150"
    },
    {
        nombre: "Monitor",
        precio: 120,
        descripcion: "Pantalla Full HD",
        imagen: "https://via.placeholder.com/150"
    }
];

let carrito = [];
let total = 0;

/* Mostrar productos */
function mostrarProductos(lista) {
    const contenedor = document.getElementById("productos");
    contenedor.innerHTML = "";

    lista.forEach((prod, index) => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${prod.imagen}">
                <h3>${prod.nombre}</h3>
                <p>${prod.descripcion}</p>
                <p>$${prod.precio}</p>
                <button onclick="agregarCarrito(${index})">Agregar</button>
            </div>
        `;
    });
}

/* Agregar */
function agregarCarrito(index) {
    carrito.push(productos[index]);
    total += productos[index].precio;
    actualizarCarrito();
}

/* Actualizar carrito */
function actualizarCarrito() {
    document.getElementById("contador").innerText = carrito.length;
    document.getElementById("total").innerText = total;

    const lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";

    carrito.forEach((item, i) => {
        lista.innerHTML += `
            <li>
                ${item.nombre} - $${item.precio}
                <button onclick="eliminar(${i})">Eliminar</button>
            </li>
        `;
    });

    document.getElementById("totalCarrito").innerText = total;
}

/* Eliminar */
function eliminar(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarCarrito();
}

/* Mostrar carrito */
function toggleCarrito() {
    document.getElementById("carritoPanel").classList.toggle("oculto");
}

/* Buscador */
document.getElementById("buscador").addEventListener("input", function() {
    const texto = this.value.toLowerCase();
    const filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(filtrados);
});

/* Pagar */
function pagar() {
    let metodo = document.getElementById("metodoPago").value;

    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    if (metodo === "") {
        alert("Selecciona un método de pago");
        return;
    }

    document.getElementById("mensajePago").innerText =
        "Pago seleccionado: " + metodo + " | Total: $" + total;

    alert("Compra realizada correctamente");

    carrito = [];
    total = 0;
    actualizarCarrito();
}

/* Inicial */
mostrarProductos(productos);