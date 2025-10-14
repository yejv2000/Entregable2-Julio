const catalogoDeProductos = [
        { Nombre: 'Celular', Precio: 300, Marca: 'Samsung' },
        { Nombre: 'Audifonos (cable)', Precio: 40, Marca: 'Cubitt' },
        { Nombre: 'Cargadores', Precio: 8, Marca: 'Samsung' },
        { Nombre: 'Bateria', Precio: 20, Marca: 'LG' },
        { Nombre: 'Memoria (SD)', Precio: 12, Marca: 'Kingston' },
        { Nombre: 'Pantalla', Precio: 30, Marca: 'Samsung' },
        { Nombre: 'Funda', Precio: 15, Marca: 'Samsung' },
        { Nombre: 'Protector de pantalla', Precio: 5, Marca: 'Clean' },
        { Nombre: 'Audifonos (inalambricos)', Precio: 60, Marca: 'Redmi' },
    ];

   
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

   
    const catalogoContainer = document.getElementById('catalogo-productos');
    const carritoContainer = document.getElementById('carrito-items');
    const costoProductoElement = document.getElementById('total-compra');
    const IvaIvaElement= document.getElementById('iva-iva');
    const totalConIvaElement = document.getElementById('total-con-iva');
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

    function mostrarCatalogo() {
        catalogoDeProductos.forEach(producto => {
            const productoDiv = document.createElement('div');
            productoDiv.classList.add('producto');
            productoDiv.innerHTML = `
                <h3>${producto.Nombre}</h3>
                <p>Marca: ${producto.Marca}</p>
                <p>Precio: $${producto.Precio}</p>
                <button class="btn-agregar" data-nombre="${producto.Nombre}">Agregar al Carrito</button>
            `;
            catalogoContainer.appendChild(productoDiv);
        });
    }

    
    function mostrarCarrito() {
        
        carritoContainer.innerHTML = '';

        if (carrito.length === 0) {
            carritoContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
            costoProductoElement.textContent = '';
            IvaIvaElement.textContent = '';
            totalConIvaElement.textContent = '';
            return;
        }

        
        carrito.forEach((producto, index) => {
            const carritoItemDiv = document.createElement('div');
            carritoItemDiv.classList.add('carrito-item');
            carritoItemDiv.innerHTML = `
                <span>${producto.Nombre} - $${producto.Precio}</span>
                <button class="btn-quitar" data-index="${index}">Quitar</button>
            `;
            carritoContainer.appendChild(carritoItemDiv);
        });


        const costoProducto = carrito.reduce((total, producto) => total + producto.Precio, 0);
        const iva = costoProducto * 0.16;
        const totalFinal = costoProducto + iva;
        
        costoProductoElement.textContent = `Total: $${costoProducto.toFixed(2)}`;
        
        IvaIvaElement.textContent = `IVA (16%): $${iva.toFixed(2)}`;
        
        totalConIvaElement.textContent = `Sub-total a pagar: $${totalFinal.toFixed(2)}`;

        
      
    }

   
    function agregarAlCarrito(nombreProducto) {
        const productoEncontrado = catalogoDeProductos.find(p => p.Nombre === nombreProducto);
        if (productoEncontrado) {
            carrito.push(productoEncontrado);
            guardarCarritoEnStorage();
            mostrarCarrito();
        }
    }

    
    function quitarDelCarrito(index) {
        if (index > -1) {
            carrito.splice(index, 1);
            guardarCarritoEnStorage();
            mostrarCarrito();
        }
    }

   
    function guardarCarritoEnStorage() {
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }


    function vaciarCarrito() {
        carrito = [];
        guardarCarritoEnStorage();
        mostrarCarrito();
    }

   

    
    catalogoContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-agregar')) {
            const nombre = e.target.getAttribute('data-nombre');
            agregarAlCarrito(nombre);
        }
    });

    
    carritoContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-quitar')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            quitarDelCarrito(index);
        }
    });

   
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);

    
    mostrarCatalogo();
    mostrarCarrito();





