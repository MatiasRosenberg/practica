// ====================================================
// TEXTOS: descripción de cada lenguaje
// ====================================================

const infoLenguajes = {
    html: "📄 HTML - HyperText Markup Language: Define la ESTRUCTURA de la página. Son como los ladrillos de una casa.",
    css:  "🎨 CSS - Cascading Style Sheets: Define el DISEÑO visual. Son como la pintura y decoración de la casa.",
    js:   "⚡ JavaScript: Define el COMPORTAMIENTO interactivo. Hace que la página responda a las acciones del usuario."
};

// ====================================================
// CONCEPTOS CLAVE POR LENGUAJE
// Se muestran en el panel de explicación
// ====================================================

const explicaciones = {
    html: {
        titulo: "📚 Conceptos clave de HTML",
        conceptos: [
            { termino: "&lt;etiqueta&gt;contenido&lt;/etiqueta&gt;", desc: "Las etiquetas envuelven el contenido y le dan significado a la página" },
            { termino: "&lt;h1&gt; ... &lt;h6&gt;",                  desc: "Títulos. <code>h1</code> es el más grande e importante, <code>h6</code> el más pequeño" },
            { termino: "&lt;p&gt;",                                   desc: "Párrafo de texto" },
            { termino: "&lt;div&gt;",                                 desc: "Contenedor genérico para agrupar elementos" },
            { termino: "class=\"nombre\"",                            desc: "Atributo para aplicar estilos CSS al elemento" },
            { termino: "id=\"nombre\"",                               desc: "Identificador único del elemento, usado desde JavaScript con <code>getElementById</code>" },
            { termino: "onclick=\"funcion()\"",                       desc: "Llama a una función de JavaScript cuando el usuario hace clic" },
        ]
    },
    css: {
        titulo: "📚 Conceptos clave de CSS",
        conceptos: [
            { termino: ".clase { propiedad: valor; }",  desc: "Regla CSS: selecciona elementos con esa clase y les aplica estilos" },
            { termino: "color:",                        desc: "Color del texto. Ej: <code>color: green</code> o <code>color: #2d6a4f</code>" },
            { termino: "background-color:",             desc: "Color de fondo del elemento" },
            { termino: "font-size:",                    desc: "Tamaño de la letra. Ej: <code>font-size: 24px</code>" },
            { termino: "padding:",                      desc: "Espacio interior entre el contenido y el borde del elemento" },
            { termino: "border-radius:",                desc: "Redondea las esquinas. Ej: <code>border-radius: 10px</code>" },
            { termino: "box-shadow:",                   desc: "Sombra debajo del elemento. Ej: <code>box-shadow: 0 4px 10px rgba(0,0,0,0.1)</code>" },
        ]
    },
    js: {
        titulo: "📚 Conceptos clave de JavaScript",
        conceptos: [
            { termino: "let nombre = valor",                 desc: "Declara una variable: un 'cajón' donde guardamos datos" },
            { termino: "function nombre() { ... }",          desc: "Define una función: un bloque de código que podemos reusar" },
            { termino: "document.getElementById('id')",      desc: "Busca y devuelve un elemento HTML por su <code>id</code>" },
            { termino: ".textContent = 'texto'",             desc: "Cambia el texto visible de un elemento HTML" },
            { termino: ".style.color = 'green'",             desc: "Cambia el estilo de un elemento directamente desde JavaScript" },
            { termino: "alert('mensaje')",                   desc: "Muestra un cuadro de diálogo con un mensaje" },
            { termino: "if (condición) { ... }",             desc: "Ejecuta código solo si la condición es verdadera" },
        ]
    }
};

// ====================================================
// EJERCICIOS POR LENGUAJE
// ====================================================

const ejercicios = {
    html: [
        {
            titulo: "1. Renombrá la tienda",
            desc:   "Encontrá la línea con el <h1> y cambiá 'MateCraft' por el nombre de tu propia tienda.",
            pista:  "Buscá: <h1 id=\"titulo-principal\">🧉 MateCraft</h1>"
        },
        {
            titulo: "2. Agregá un segundo producto",
            desc:   "Copiá el bloque <div class=\"tarjeta\"> completo y pegalo debajo con un producto diferente.",
            pista:  "Podés poner Mate de Madera, Termo, Yerba Premium, etc."
        },
        {
            titulo: "3. Agregá más información al producto",
            desc:   "Dentro de la tarjeta, antes del precio, agregá <p>⭐ 4.9 estrellas · Envío gratis</p>",
            pista:  "Colocá esa línea entre el <h2> del nombre y el <p> del precio."
        }
    ],
    css: [
        {
            titulo: "1. Cambiá el color de fondo",
            desc:   "En el selector body, cambiá background-color a otro color.",
            pista:  "Probá: background-color: #e8f5e9; (verde claro) o background-color: #fff3e0; (naranja claro)"
        },
        {
            titulo: "2. Agrandá el título",
            desc:   "En el selector h1, aumentá el valor de font-size.",
            pista:  "Probá: font-size: 60px; o font-size: 80px;"
        },
        {
            titulo: "3. Cambiá el color del botón",
            desc:   "En el selector button, cambiá background-color a otro color.",
            pista:  "Probá: background-color: #9b59b6; (violeta) o background-color: #e44d26; (naranja)"
        }
    ],
    js: [
        {
            titulo: "1. Cambiá el texto del mensaje del carrito",
            desc:   "En la función comprar(), cambiá el string del mensaje por algo más divertido.",
            pista:  "Buscá la línea que contiene '🛒 Carrito: ' y cambiá ese texto."
        },
        {
            titulo: "2. Cambiá el color del mensaje",
            desc:   "En comprar(), cambiá el color de mensaje.style.color a tu color favorito.",
            pista:  "Probá: mensaje.style.color = '#9b59b6'; (violeta)"
        },
        {
            titulo: "3. Mostrá un alert al cargar la página",
            desc:   "Al final del archivo, fuera de las funciones, escribí: alert('¡Bienvenido a mi tienda!');",
            pista:  "Escribilo en la última línea del archivo."
        }
    ]
};

// ====================================================
// NIVELES PROGRESIVOS CON VERIFICACIÓN AUTOMÁTICA
// Cada nivel tiene: instruccion, pista y una función
// verificar() que inspecciona el iframe o el código
// ====================================================

const niveles = {

    html: [
        {
            id: 1,
            titulo: "Renombrá la tienda",
            instruccion: "Encontrá el &lt;h1&gt; y cambiá 'MateCraft' por el nombre de tu propia tienda.",
            pista: "Buscá: <h1 id=\"titulo-principal\">🧉 MateCraft</h1> y cambiá el texto.",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                const h1  = doc.querySelector('#titulo-principal');
                return h1 !== null && h1.textContent.trim() !== '🧉 MateCraft';
            }
        },
        {
            id: 2,
            titulo: "Agregá un segundo producto",
            instruccion: "Copiá el bloque &lt;div class=\"tarjeta\"&gt; completo y pegalo debajo con un producto diferente.",
            pista: 'Seleccioná desde <div class="tarjeta"> hasta el </div> que lo cierra, duplicalo y cambiá el contenido.',
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelectorAll('.tarjeta').length >= 2;
            }
        },
        {
            id: 3,
            titulo: "Agregá una lista de características",
            instruccion: "Dentro de alguna tarjeta, agregá una lista &lt;ul&gt; con al menos 3 ítems &lt;li&gt;.",
            pista: "Ejemplo: <ul><li>Envío gratis</li><li>Stock disponible</li><li>⭐ 4.9 estrellas</li></ul>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelectorAll('li').length >= 3;
            }
        },
        {
            id: 4,
            titulo: "Agregá un footer",
            instruccion: "Al final del &lt;body&gt;, agregá un elemento &lt;footer&gt; con el nombre de tu tienda y el año.",
            pista: "Ejemplo: <footer>© 2025 Mi Tienda de Mates</footer> — ponelo justo antes del </body>",
            verificar() {
                const doc    = document.getElementById('preview').contentDocument;
                const footer = doc.querySelector('footer');
                return footer !== null && footer.textContent.trim().length > 0;
            }
        },
        {
            id: 5,
            titulo: "Agregá un enlace",
            instruccion: "Agregá un enlace con &lt;a href=\"...\"&gt; que lleve a otra página. Por ejemplo un botón que diga 'Ir a la tienda'.",
            pista: "Ejemplo: <a href=\"index.html\">Ir a la tienda principal</a> — el atributo href es la dirección a donde lleva.",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelectorAll('a').length >= 1;
            }
        },
        {
            id: 6,
            titulo: "Agregá una imagen",
            instruccion: "Agregá una imagen con la etiqueta &lt;img src=\"...\" alt=\"...\"&gt;. El atributo alt describe la imagen para accesibilidad.",
            pista: "Ejemplo: <img src=\"https://via.placeholder.com/150\" alt=\"Foto de mate\"> — podés usar cualquier URL de imagen.",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('img') !== null;
            }
        },
        {
            id: 7,
            titulo: "Usá negrita e itálica",
            instruccion: "Marcá una palabra en negrita con &lt;strong&gt; y otra en itálica con &lt;em&gt; dentro de algún párrafo o descripción.",
            pista: "Ejemplo: <p>El <strong>mejor</strong> mate, <em>totalmente</em> artesanal.</p>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('strong') !== null && doc.querySelector('em') !== null;
            }
        },
        {
            id: 8,
            titulo: "Creá un formulario de contacto",
            instruccion: "Agregá un &lt;form&gt; con al menos un &lt;input&gt; (por ejemplo de email) y un botón de envío para suscribirse a novedades.",
            pista: "Ejemplo: <form><input type=\"email\" placeholder=\"Tu email\"><button type=\"submit\">Suscribirse</button></form>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('form') !== null && doc.querySelector('input') !== null;
            }
        },
        {
            id: 9,
            titulo: "Creá una tabla de precios",
            instruccion: "Agregá una tabla con &lt;table&gt;, encabezados &lt;th&gt; y al menos 2 filas de productos con nombre y precio.",
            pista: "Ejemplo: <table><thead><tr><th>Producto</th><th>Precio</th></tr></thead><tbody><tr><td>Mate</td><td>$1500</td></tr><tr><td>Yerba</td><td>$800</td></tr></tbody></table>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('table') !== null && doc.querySelectorAll('tr').length >= 2;
            }
        },
        {
            id: 10,
            titulo: "Usá HTML semántico",
            instruccion: "Envolvé el contenido principal en un &lt;main&gt; y organizá las secciones con &lt;section&gt;. Los elementos semánticos describen el propósito del contenido.",
            pista: "Ejemplo: <main><section><h2>Nuestros Productos</h2>...</section><section><h2>Contacto</h2>...</section></main>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('main') !== null || doc.querySelector('section') !== null;
            }
        },
        {
            id: 11,
            titulo: "Creá un acordeón con details",
            instruccion: "Usá &lt;details&gt; y &lt;summary&gt; para crear una pregunta frecuente. Al hacer clic en el summary, el contenido aparece y desaparece sin JavaScript.",
            pista: "Ejemplo: <details><summary>¿Hacen envíos?</summary><p>Sí, enviamos a todo el país.</p></details>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('details') !== null && doc.querySelector('summary') !== null;
            }
        },
        {
            id: 12,
            titulo: "Creá una barra de navegación",
            instruccion: "Agregá un elemento &lt;nav&gt; con al menos 3 enlaces &lt;a href=\"#seccion\"&gt; para navegar entre secciones de tu página.",
            pista: "Ejemplo: <nav><a href=\"#inicio\">Inicio</a> <a href=\"#productos\">Productos</a> <a href=\"#contacto\">Contacto</a></nav>",
            verificar() {
                const doc = document.getElementById('preview').contentDocument;
                return doc.querySelector('nav') !== null && doc.querySelectorAll('nav a').length >= 2;
            }
        }
    ],

    css: [
        {
            id: 1,
            titulo: "Cambiá el color de fondo",
            instruccion: "En el selector body, cambiá background-color a un color distinto al beige original.",
            pista: "Probá: background-color: #e8f5e9; (verde claro) o background-color: #e3f2fd; (azul claro)",
            verificar() {
                const iframe = document.getElementById('preview');
                const bg = iframe.contentWindow.getComputedStyle(iframe.contentDocument.body).backgroundColor;
                return bg !== 'rgb(245, 240, 232)';
            }
        },
        {
            id: 2,
            titulo: "Agrandá el título h1",
            instruccion: "En el selector h1, aumentá el valor de font-size por encima de 40px.",
            pista: "Probá: font-size: 60px; o font-size: 80px;",
            verificar() {
                const iframe = document.getElementById('preview');
                const h1     = iframe.contentDocument.querySelector('h1');
                if (!h1) return false;
                return parseFloat(iframe.contentWindow.getComputedStyle(h1).fontSize) > 40;
            }
        },
        {
            id: 3,
            titulo: "Agregá un borde a .tarjeta",
            instruccion: "En el selector .tarjeta, agregá una propiedad border para que la tarjeta tenga borde visible.",
            pista: "Ejemplo: border: 2px solid #2d6a4f;  o  border: 3px dashed #e44d26;",
            verificar() {
                const iframe  = document.getElementById('preview');
                const tarjeta = iframe.contentDocument.querySelector('.tarjeta');
                if (!tarjeta) return false;
                return parseFloat(iframe.contentWindow.getComputedStyle(tarjeta).borderTopWidth) > 0;
            }
        },
        {
            id: 4,
            titulo: "Cambiá la tipografía",
            instruccion: "En el selector body, cambiá font-family a una tipografía distinta a Arial.",
            pista: "Ejemplo: font-family: Georgia, serif;  o  font-family: 'Courier New', monospace;",
            verificar() {
                // getComputedStyle de font-family varía por OS; buscamos en el código directamente
                const css = codigos.css.toLowerCase();
                return css.includes('font-family') &&
                       !css.includes('font-family: arial') &&
                       !css.includes("font-family:'arial'") &&
                       !css.includes('font-family:"arial"');
            }
        },
        {
            id: 5,
            titulo: "Cambiá el color del texto del título",
            instruccion: "En el selector h1, cambiá la propiedad color a un color diferente al verde original (#2d6a4f).",
            pista: "Probá: color: #e44d26; (naranja) o color: #9b59b6; (violeta) o color: #c0392b; (rojo oscuro)",
            verificar() {
                const iframe = document.getElementById('preview');
                const h1     = iframe.contentDocument.querySelector('h1');
                if (!h1) return false;
                return iframe.contentWindow.getComputedStyle(h1).color !== 'rgb(45, 106, 79)';
            }
        },
        {
            id: 6,
            titulo: "Agregá sombra al texto del título",
            instruccion: "En el selector h1, usá la propiedad text-shadow para darle sombra al título y hacerlo más llamativo.",
            pista: "Ejemplo: text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);  — los valores son: desplazamiento X, Y, difuminado y color.",
            verificar() {
                return codigos.css.includes('text-shadow');
            }
        },
        {
            id: 7,
            titulo: "Agregá transiciones suaves",
            instruccion: "En el selector button, agregá la propiedad transition para que los cambios de color al hacer hover sean animados y suaves.",
            pista: "Ejemplo: transition: all 0.3s ease;  — 'all' anima todas las propiedades, '0.3s' es la duración.",
            verificar() {
                return codigos.css.includes('transition');
            }
        },
        {
            id: 8,
            titulo: "Usá un gradiente de fondo",
            instruccion: "En el selector body, reemplazá background-color por la función linear-gradient() para crear un fondo degradé.",
            pista: "Ejemplo: background: linear-gradient(135deg, #e8f5e9, #c8e6c9);  — el ángulo (135deg) define la dirección del degradé.",
            verificar() {
                return codigos.css.includes('linear-gradient');
            }
        },
        {
            id: 9,
            titulo: "Efecto de elevación en tarjetas al hover",
            instruccion: "Creá el selector .tarjeta:hover y usá transform: translateY() para que las tarjetas se eleven al pasar el mouse.",
            pista: "Ejemplo: .tarjeta:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.2); }",
            verificar() {
                return codigos.css.includes('transform') && codigos.css.includes(':hover');
            }
        },
        {
            id: 10,
            titulo: "Usá variables CSS",
            instruccion: "Definí al menos una variable CSS personalizada en :root y usala en algún selector con la función var().",
            pista: "Ejemplo: :root { --mi-color: #2d6a4f; }  — luego en cualquier selector: color: var(--mi-color);",
            verificar() {
                return codigos.css.includes('--') && codigos.css.includes('var(');
            }
        },
        {
            id: 11,
            titulo: "Creá una animación con @keyframes",
            instruccion: "Definí una animación con la regla @keyframes y aplicala a algún elemento con la propiedad animation.",
            pista: "Ejemplo: @keyframes pulsar { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }  y luego: h1 { animation: pulsar 2s infinite; }",
            verificar() {
                return codigos.css.includes('@keyframes');
            }
        },
        {
            id: 12,
            titulo: "Organizá el contenido con CSS Grid",
            instruccion: "Primero agregá class=\"grilla\" a un &lt;div&gt; que contenga varias tarjetas en HTML. Luego en CSS creá el selector .grilla con display: grid.",
            pista: ".grilla { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }  — también necesitás <div class=\"grilla\"> en HTML.",
            verificar() {
                return codigos.css.includes('display: grid') || codigos.css.includes('display:grid');
            }
        }
    ],

    js: [
        {
            id: 1,
            titulo: "Cambiá el texto del carrito",
            instruccion: "En la función comprar(), cambiá el string del mensaje por algo más divertido.",
            pista: "Buscá la línea con '🛒 Carrito: ' y cambiá ese texto. Ejemplo: '¡Agregado! 🎉 Tenés '",
            verificar() {
                // ejecutarCodigo() ya fue llamado en verificarNivel() antes de llegar aquí
                const doc = document.getElementById('preview').contentDocument;
                const btn = doc.querySelector('button');
                if (!btn) return false;
                btn.click();
                const msg = doc.getElementById('mensaje');
                return msg !== null && msg.textContent.length > 0 && !msg.textContent.includes('🛒 Carrito:');
            }
        },
        {
            id: 2,
            titulo: "Cambiá el color del mensaje",
            instruccion: "En comprar(), cambiá mensaje.style.color al color que más te guste.",
            pista: "Probá: mensaje.style.color = '#9b59b6'; (violeta) o cualquier color hex.",
            verificar() {
                const iframe = document.getElementById('preview');
                const doc    = iframe.contentDocument;
                const btn    = doc.querySelector('button');
                if (!btn) return false;
                btn.click();
                const msg = doc.getElementById('mensaje');
                if (!msg) return false;
                return iframe.contentWindow.getComputedStyle(msg).color !== 'rgb(45, 106, 79)';
            }
        },
        {
            id: 3,
            titulo: "Usá un condicional if",
            instruccion: "Agregá un if dentro de comprar(). Por ejemplo, mostrá un mensaje especial cuando el contador llegue a 5.",
            pista: "Ejemplo: if (cantidadCarrito >= 5) { mensaje.textContent = '¡Carrito lleno! 🎯'; }",
            verificar() {
                return codigos.js.includes('if (') || codigos.js.includes('if(');
            }
        },
        {
            id: 4,
            titulo: "Creá una nueva función",
            instruccion: "Agregá una función nueva (además de comprar y cambiarTitulo) que haga algo a tu elección.",
            pista: "Ejemplo: function limpiarCarrito() { cantidadCarrito = 0; mensaje.textContent = 'Vaciado'; }",
            verificar() {
                // El código inicial tiene exactamente 2 funciones. Verificamos que haya más de 2.
                const matches = codigos.js.match(/\bfunction\s+\w+/g);
                return matches !== null && matches.length > 2;
            }
        },
        {
            id: 5,
            titulo: "Agregá un else",
            instruccion: "Al if que ya tenés, agregá un bloque else con un mensaje diferente para cuando la condición NO se cumple.",
            pista: "Ejemplo: if (cantidadCarrito >= 5) { mensaje.textContent = '¡Carrito lleno! 🎯'; } else { mensaje.textContent = 'Seguí comprando...'; }",
            verificar() {
                return codigos.js.includes('else');
            }
        },
        {
            id: 6,
            titulo: "Usá un array de mensajes",
            instruccion: "Creá un array con al menos 3 frases y hacé que cada clic muestre una diferente usando el índice del contador.",
            pista: "Ejemplo: let frases = ['¡Primero!', '¡Segundo!', '¡Tercero!']; mensaje.textContent = frases[cantidadCarrito % frases.length];",
            verificar() {
                const m = codigos.js.match(/(?:let|const|var)\s+\w+\s*=\s*\[/);
                return m !== null;
            }
        },
        {
            id: 7,
            titulo: "Usá un bucle for",
            instruccion: "Creá una función que use un bucle for para generar texto que muestre los números del 1 al valor actual del contador.",
            pista: "Ejemplo: let lista = ''; for (let i = 1; i <= cantidadCarrito; i++) { lista += i + ' '; } mensaje.textContent = lista;",
            verificar() {
                return codigos.js.includes('for (') || codigos.js.includes('for(');
            }
        },
        {
            id: 8,
            titulo: "Modificá múltiples elementos a la vez",
            instruccion: "Usá document.querySelectorAll() para seleccionar todos los botones de la página y modificá su estilo con forEach().",
            pista: "Ejemplo: let botones = document.querySelectorAll('button'); botones.forEach(btn => btn.style.background = '#9b59b6');",
            verificar() {
                return codigos.js.includes('querySelectorAll') || codigos.js.includes('forEach');
            }
        },
        {
            id: 9,
            titulo: "Creá un elemento dinámicamente",
            instruccion: "Usá document.createElement() para crear un nuevo elemento HTML desde cero y agregarlo a la página con appendChild().",
            pista: "Ejemplo: let div = document.createElement('p'); div.textContent = '🎉 ¡Novedad!'; document.body.appendChild(div);",
            verificar() {
                return codigos.js.includes('createElement') && codigos.js.includes('appendChild');
            }
        },
        {
            id: 10,
            titulo: "Guardá datos con localStorage",
            instruccion: "Usá localStorage para guardar el contador del carrito. Así el valor se recuerda aunque el usuario recargue la página.",
            pista: "Para guardar: localStorage.setItem('carrito', cantidadCarrito);  Para leer al inicio: let guardado = localStorage.getItem('carrito');",
            verificar() {
                return codigos.js.includes('localStorage');
            }
        },
        {
            id: 11,
            titulo: "Usá setTimeout para un mensaje diferido",
            instruccion: "Usá setTimeout() para mostrar automáticamente un mensaje de bienvenida 3 segundos después de que la página carga.",
            pista: "Ejemplo: setTimeout(function() { alert('¡Bienvenido a la tienda! 🧉'); }, 3000);  — los 3000 son milisegundos (3 segundos).",
            verificar() {
                return codigos.js.includes('setTimeout');
            }
        },
        {
            id: 12,
            titulo: "Creá un objeto con propiedades",
            instruccion: "Creá un objeto que represente un producto con al menos 3 propiedades (nombre, precio, descripcion) y mostrá sus valores en pantalla.",
            pista: "Ejemplo: let producto = { nombre: 'Mate Calabaza', precio: 1500, descripcion: 'El clásico' }; mensaje.textContent = producto.nombre + ' - $' + producto.precio;",
            verificar() {
                const m = codigos.js.match(/(?:let|const|var)\s+\w+\s*=\s*\{[\s\S]*?\w+\s*:/);
                return m !== null;
            }
        }
    ]
};

// Estado de progreso por lenguaje (persiste mientras la página está abierta)
const estadoNiveles = {
    html: { actual: 0, completados: [] },
    css:  { actual: 0, completados: [] },
    js:   { actual: 0, completados: [] }
};

// ====================================================
// CÓDIGO INICIAL QUE APARECE EN CADA TAB
// ====================================================

const codigosIniciales = {
    html: `<!DOCTYPE html>
<html lang="es">
  <head>
    <!-- El head tiene configuración de la página -->
    <title>Mi Tienda de Mates</title>
  </head>

  <body>
    <!-- El body tiene todo lo visible en pantalla -->

    <!-- TÍTULO PRINCIPAL -->
    <h1 id="titulo-principal">🧉 MateCraft</h1>
    <p>El mejor mate, a tu medida</p>

    <!-- TARJETA DE PRODUCTO -->
    <div class="tarjeta">
      <h2>Mate Calabaza</h2>
      <p>El clásico mate artesanal</p>
      <p class="precio">$1.500</p>
      <button onclick="comprar()">
        Agregar al Carrito 🛒
      </button>
    </div>

    <!-- Este div muestra mensajes de JavaScript -->
    <div id="mensaje"></div>

    <!-- Este botón llama a otra función de JavaScript -->
    <button onclick="cambiarTitulo()">
      Cambiar Título ✏️
    </button>

  </body>
</html>`,

    css: `/* ============================
   ESTILOS GENERALES
   ============================ */

body {
  font-family: Arial, sans-serif;
  background-color: #f5f0e8;
  text-align: center;
  padding: 30px;
}

/* ============================
   TÍTULO PRINCIPAL
   ============================ */

h1 {
  color: #2d6a4f;
  font-size: 40px;
}

p {
  color: #666;
}

/* ============================
   TARJETA DEL PRODUCTO
   ============================ */

.tarjeta {
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  max-width: 300px;
  margin: 20px auto;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.tarjeta h2 {
  color: #6b4226;
  font-size: 22px;
  margin-bottom: 8px;
}

/* ============================
   PRECIO
   ============================ */

.precio {
  color: #2d6a4f;
  font-size: 24px;
  font-weight: bold;
}

/* ============================
   BOTONES
   ============================ */

button {
  background-color: #2d6a4f;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  margin: 5px;
}

button:hover {
  background-color: #52b788;
}

/* ============================
   MENSAJE DE JAVASCRIPT
   ============================ */

#mensaje {
  font-size: 20px;
  margin: 15px;
  font-weight: bold;
}`,

    js: `// ============================================
// VARIABLES
// Guardamos datos que vamos a usar más tarde
// ============================================

let cantidadCarrito = 0;


// ============================================
// FUNCIÓN: comprar
// Se ejecuta cuando apretamos "Agregar al Carrito"
// ============================================

function comprar() {

  // Sumamos 1 al contador del carrito
  cantidadCarrito = cantidadCarrito + 1;

  // Buscamos el elemento con id="mensaje" en el HTML
  let mensaje = document.getElementById("mensaje");

  // Cambiamos su texto para mostrar el contador
  mensaje.textContent = "🛒 Carrito: " + cantidadCarrito + " producto(s)";

  // Cambiamos su color a verde
  mensaje.style.color = "#2d6a4f";
}


// ============================================
// FUNCIÓN: cambiarTitulo
// Se ejecuta cuando apretamos "Cambiar Título"
// ============================================

function cambiarTitulo() {

  // Buscamos el elemento con id="titulo-principal"
  let titulo = document.getElementById("titulo-principal");

  // Cambiamos su texto
  titulo.textContent = "🎉 ¡Gracias por visitar!";

  // Cambiamos su color a naranja
  titulo.style.color = "#e44d26";
}`
};

// ====================================================
// ESTADO: guardamos el código de los 3 lenguajes
// ====================================================

let tabActual = 'html';
let codigos = {
    html: codigosIniciales.html,
    css:  codigosIniciales.css,
    js:   codigosIniciales.js
};

// ====================================================
// GENERAR EL HTML COMPLETO PARA EL IFRAME
// Combina el HTML del editor con el CSS y el JS actuales
// ====================================================

function generarPreviewHTML() {
    let html = codigos.html;
    const css = codigos.css;
    const js  = codigos.js;

    // Inyectamos el CSS dentro del <head>
    if (html.includes('</head>')) {
        html = html.replace('</head>', `  <style>\n${css}\n  </style>\n</head>`);
    } else {
        html = `<style>${css}</style>` + html;
    }

    // Inyectamos el JS justo antes del </body>
    // Nota: usamos <\/script> para evitar que el navegador
    // confunda este string con el cierre del script actual
    if (html.includes('</body>')) {
        html = html.replace('</body>', `  <script>\n${js}\n  <\/script>\n</body>`);
    } else {
        html = html + `<script>${js}<\/script>`;
    }

    return html;
}

// ====================================================
// FUNCIÓN: cambiarTab
// Cambia entre HTML, CSS y JavaScript
// ====================================================

function cambiarTab(lang) {
    // Guardamos el código del tab actual antes de cambiar
    codigos[tabActual] = document.getElementById('editor-codigo').value;

    tabActual = lang;

    // Actualizamos qué tab está marcado como activo
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('activo'));
    document.querySelector(`.tab[data-lang="${lang}"]`).classList.add('activo');

    // Cargamos el código del nuevo tab
    document.getElementById('editor-codigo').value = codigos[lang];

    // Actualizamos el banner de info del lenguaje
    document.getElementById('info-lenguaje').textContent = infoLenguajes[lang];

    // Actualizamos los paneles laterales
    actualizarExplicaciones(lang);
    actualizarEjercicios(lang);

    sincronizarNumeros();
    ejecutarCodigo();
}

// ====================================================
// FUNCIÓN: actualizarExplicaciones
// ====================================================

function actualizarExplicaciones(lang) {
    const data = explicaciones[lang];

    document.getElementById('explicacion-titulo').innerHTML =
        `<h3>${data.titulo}</h3>`;

    document.getElementById('lista-conceptos').innerHTML = data.conceptos
        .map(c => `
            <div class="concepto">
                <strong><code>${c.termino}</code></strong>
                ${c.desc}
            </div>`)
        .join('');
}

// ====================================================
// FUNCIÓN: actualizarEjercicios → delega al nuevo sistema
// ====================================================

function actualizarEjercicios(lang) {
    renderizarNiveles(lang);
}

// ====================================================
// FUNCIÓN: renderizarNiveles
// Genera toda la UI del panel de niveles en #lista-ejercicios
// ====================================================

function renderizarNiveles(lang) {
    const lista       = document.getElementById('lista-ejercicios');
    const estado      = estadoNiveles[lang];
    const nivelesLang = niveles[lang];
    const total       = nivelesLang.length;
    const completados = estado.completados.length;
    const pct         = Math.round((completados / total) * 100);

    const barraHTML = `
        <div class="nivel-progreso">
            <div class="nivel-progreso-barra">
                <div class="nivel-progreso-fill" style="width:${pct}%"></div>
            </div>
            <span class="nivel-progreso-texto">Nivel ${estado.actual + 1} de ${total}</span>
        </div>`;

    const indicadoresHTML = `
        <div class="nivel-indicadores">
            ${nivelesLang.map((_, i) => {
                if (estado.completados.includes(i))
                    return `<span class="nivel-dot completado" title="Nivel ${i+1} completado">✓</span>`;
                if (i === estado.actual)
                    return `<span class="nivel-dot activo" title="Nivel ${i+1} actual">●</span>`;
                return `<span class="nivel-dot bloqueado" title="Nivel ${i+1} bloqueado">🔒</span>`;
            }).join('')}
        </div>`;

    const todosCompletos = completados === total;
    const nivelObj       = nivelesLang[estado.actual];

    const tarjetaHTML = todosCompletos
        ? `<div class="nivel-tarjeta completado-all">
               <p class="nivel-felicitacion">🏆 ¡Completaste todos los niveles de ${lang.toUpperCase()}!</p>
           </div>`
        : `<div class="nivel-tarjeta">
               <p class="nivel-nombre">🎯 Nivel ${nivelObj.id}: ${nivelObj.titulo}</p>
               <p class="nivel-instruccion">${nivelObj.instruccion}</p>
               <div class="nivel-botones">
                   <button class="btn-pista"     onclick="mostrarPista('${lang}')">💡 Pista</button>
                   <button class="btn-verificar" onclick="verificarNivel('${lang}')">▶ Verificar</button>
               </div>
               <div id="nivel-feedback" class="nivel-feedback oculto"></div>
           </div>`;

    lista.innerHTML = barraHTML + indicadoresHTML + tarjetaHTML;
}

// ====================================================
// FUNCIÓN: verificarNivel
// Comprueba si el código cumple el objetivo del nivel actual
// ====================================================

function verificarNivel(lang) {
    // Sincronizar editor y actualizar iframe ANTES de verificar
    codigos[tabActual] = document.getElementById('editor-codigo').value;
    ejecutarCodigo();

    const estado   = estadoNiveles[lang];
    const nivelObj = niveles[lang][estado.actual];
    const feedback = document.getElementById('nivel-feedback');

    let ok;
    try { ok = nivelObj.verificar(); }
    catch (e) { ok = false; }

    feedback.classList.remove('oculto', 'feedback-exito', 'feedback-error', 'feedback-pista');

    if (ok) {
        feedback.classList.add('feedback-exito');
        const siguiente = estado.actual + 1;
        const hayMas    = siguiente < niveles[lang].length;
        feedback.textContent = hayMas
            ? `✅ ¡Correcto! Nivel ${siguiente + 1} desbloqueado`
            : '✅ ¡Correcto! Completaste todos los niveles';

        if (!estado.completados.includes(estado.actual))
            estado.completados.push(estado.actual);

        mostrarCelebracion(nivelObj.id, lang, siguiente);
    } else {
        feedback.classList.add('feedback-error');
        feedback.textContent = '❌ Todavía no. Revisá la pista y volvé a intentar.';
    }
}

// ====================================================
// FUNCIÓN: mostrarPista
// Muestra la pista del nivel actual en el área de feedback
// ====================================================

function mostrarPista(lang) {
    const nivelObj = niveles[lang][estadoNiveles[lang].actual];
    const feedback = document.getElementById('nivel-feedback');
    feedback.classList.remove('oculto', 'feedback-exito', 'feedback-error');
    feedback.classList.add('feedback-pista');
    // textContent: muestra etiquetas HTML como texto plano (ideal para ejemplos de código)
    feedback.textContent = '💡 ' + nivelObj.pista;
}

// ====================================================
// FUNCIÓN: mostrarCelebracion
// Overlay animado al completar un nivel, luego avanza al siguiente
// ====================================================

function mostrarCelebracion(numNivel, lang, siguienteIndice) {
    const overlay = document.createElement('div');
    overlay.className = 'celebracion-overlay';
    overlay.innerHTML = `
        <div class="celebracion-caja">
            <div class="celebracion-emoji">🎉</div>
            <p class="celebracion-texto">¡Nivel ${numNivel} completado!</p>
            <p class="celebracion-sub">Seguís aprendiendo 🚀</p>
        </div>`;
    document.body.appendChild(overlay);

    requestAnimationFrame(() => overlay.classList.add('visible'));

    setTimeout(() => {
        overlay.classList.remove('visible');
        setTimeout(() => {
            overlay.remove();
            if (siguienteIndice < niveles[lang].length)
                estadoNiveles[lang].actual = siguienteIndice;
            renderizarNiveles(lang);
        }, 400);
    }, 2500);
}

// ====================================================
// FUNCIÓN: ejecutarCodigo
// Actualiza el iframe con el resultado actual
// ====================================================

function ejecutarCodigo() {
    codigos[tabActual] = document.getElementById('editor-codigo').value;

    const iframe = document.getElementById('preview');
    const doc    = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(generarPreviewHTML());
    doc.close();
}

// ====================================================
// FUNCIÓN: resetearCodigo
// Vuelve al código inicial del tab actual
// ====================================================

function resetearCodigo() {
    if (confirm('¿Restablecer el código original de este tab?\nSe perderán los cambios que hiciste.')) {
        codigos[tabActual] = codigosIniciales[tabActual];
        document.getElementById('editor-codigo').value = codigos[tabActual];
        sincronizarNumeros();
        ejecutarCodigo();
    }
}

// ====================================================
// FUNCIONES: números de línea en el editor
// ====================================================

function sincronizarNumeros() {
    const editor    = document.getElementById('editor-codigo');
    const numeros   = document.getElementById('numeros-linea');
    const cantLineas = editor.value.split('\n').length;
    numeros.innerHTML = Array.from({ length: cantLineas }, (_, i) => i + 1).join('<br>');
}

function sincronizarScroll() {
    document.getElementById('numeros-linea').scrollTop =
        document.getElementById('editor-codigo').scrollTop;
}

// ====================================================
// INICIO: se ejecuta al cargar la página
// ====================================================

(function inicializar() {
    document.getElementById('editor-codigo').value = codigos.html;
    document.getElementById('info-lenguaje').textContent = infoLenguajes.html;
    actualizarExplicaciones('html');
    actualizarEjercicios('html');
    sincronizarNumeros();
    ejecutarCodigo();
})();
