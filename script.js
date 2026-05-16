// ====================================================
// DATOS DE LOS PRODUCTOS
// Un "array" (lista) de objetos con la info de cada producto
// ====================================================

const productos = [
    {
        id: 1,
        nombre: "Mate Calabaza",
        descripcion: "El clásico mate artesanal",
        precio: 1500,
        emoji: "🧉"
    },
    {
        id: 2,
        nombre: "Mate de Madera",
        descripcion: "Tallado a mano, único",
        precio: 2200,
        emoji: "🪵"
    },
    {
        id: 3,
        nombre: "Mate de Acero",
        descripcion: "Moderno y duradero",
        precio: 3500,
        emoji: "⚙️"
    },
    {
        id: 4,
        nombre: "Yerba Premium",
        descripcion: "Yerba seleccionada, 1 kg",
        precio: 800,
        emoji: "🌿"
    },
    {
        id: 5,
        nombre: "Bombilla Alpaca",
        descripcion: "Filtrado perfecto",
        precio: 600,
        emoji: "🥢"
    },
    {
        id: 6,
        nombre: "Termo Stanley",
        descripcion: "Mantiene el calor 24hs",
        precio: 5500,
        emoji: "🫙"
    }
];

// ====================================================
// ESTADO DEL CARRITO
// Un array donde vamos guardando los productos elegidos
// ====================================================

let carrito = [];

// ====================================================
// FUNCIÓN: renderizarProductos
// Crea las tarjetas de producto en el HTML
// ====================================================

function renderizarProductos() {
    const grid = document.getElementById('grid-productos');

    // .map() recorre cada producto y devuelve un string HTML
    // .join('') une todos los strings en uno solo
    grid.innerHTML = productos.map(producto => `
        <div class="tarjeta-producto">
            <span class="producto-emoji">${producto.emoji}</span>
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <span class="precio">$${producto.precio.toLocaleString('es-AR')}</span>
            <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                Agregar al Carrito 🛒
            </button>
        </div>
    `).join('');
}

// ====================================================
// FUNCIÓN: agregarAlCarrito
// Agrega un producto o aumenta su cantidad
// ====================================================

function agregarAlCarrito(id) {
    // .find() busca el primer elemento que cumple la condición
    const producto = productos.find(p => p.id === id);
    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        // Si ya está en el carrito, sumamos 1
        itemExistente.cantidad++;
    } else {
        // Si no está, lo agregamos con cantidad 1
        // El spread operator "..." copia todas las propiedades del objeto
        carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarrito();
    mostrarNotificacion(`${producto.emoji} ${producto.nombre} agregado al carrito`);
    abrirCarrito();
}

// ====================================================
// FUNCIÓN: eliminarDelCarrito
// Quita un producto del carrito por su id
// ====================================================

function eliminarDelCarrito(id) {
    // .filter() devuelve un nuevo array sin el elemento que no queremos
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

// ====================================================
// FUNCIÓN: actualizarCarrito
// Redibuja el carrito con los datos actuales
// ====================================================

function actualizarCarrito() {
    const itemsDiv    = document.getElementById('carrito-items');
    const contador    = document.getElementById('contador-carrito');
    const totalPrecio = document.getElementById('total-precio');

    // .reduce() acumula un valor recorriendo el array
    const totalItems = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    const total      = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

    contador.textContent  = totalItems;
    totalPrecio.textContent = total.toLocaleString('es-AR');

    if (carrito.length === 0) {
        itemsDiv.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío 🧉</p>';
    } else {
        itemsDiv.innerHTML = carrito.map(item => `
            <div class="item-carrito">
                <span class="emoji">${item.emoji}</span>
                <div class="item-info">
                    <h4>${item.nombre} x${item.cantidad}</h4>
                    <p>$${(item.precio * item.cantidad).toLocaleString('es-AR')}</p>
                </div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">🗑️</button>
            </div>
        `).join('');
    }
}

// ====================================================
// FUNCIONES: abrir / cerrar carrito
// ====================================================

function toggleCarrito() {
    document.getElementById('carrito-sidebar').classList.toggle('abierto');
    document.getElementById('overlay').classList.toggle('activo');
}

function abrirCarrito() {
    document.getElementById('carrito-sidebar').classList.add('abierto');
    document.getElementById('overlay').classList.add('activo');
}

// ====================================================
// FUNCIÓN: finalizarCompra
// ====================================================

function finalizarCompra() {
    if (carrito.length === 0) {
        alert('¡Tu carrito está vacío! Agregá algún producto primero.');
        return;
    }

    const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    alert(`✅ ¡Gracias por tu compra!\nTotal: $${total.toLocaleString('es-AR')}\n\n¡Tu mate está en camino! 🧉`);

    carrito = [];
    actualizarCarrito();
    toggleCarrito();
}

// ====================================================
// FUNCIÓN: mostrarNotificacion
// Muestra un mensaje flotante temporal
// ====================================================

function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');

    // Aplicamos estilos directamente por JavaScript
    notif.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #2d6a4f;
        color: white;
        padding: 1rem 2rem;
        border-radius: 30px;
        z-index: 999;
        font-size: 1rem;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    notif.textContent = '✅ ' + mensaje;
    document.body.appendChild(notif);

    // Después de 2.5 segundos, eliminamos la notificación
    setTimeout(() => notif.remove(), 2500);
}

// ====================================================
// INICIO: llamamos a renderizarProductos cuando
// el archivo se carga por primera vez
// ====================================================

renderizarProductos();
