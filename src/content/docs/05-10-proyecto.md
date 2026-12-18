---
title: 🚀 Proyecto RA5 - Desarrollo de una tienda informática online con PHP
---

### 1. Descripción general del proyecto

Durante este RA5 vamos a desarrollar una aplicación web para gestionar una tienda informática online. La aplicación permitirá a los usuarios consultar un catálogo de productos, buscar artículos, añadir productos a un carrito de compra, registrarse mediante un sistema de acceso y consultar su información personal. El proyecto se desarrollará progresivamente. En cada criterio de evaluación incorporaremos nuevas funcionalidades a la misma aplicación.

**Tecnologías que utilizaremos:**
- Ubuntu Server como sistema operativo del servidor.
- Apache como servidor web.
- PHP como lenguaje de programación del servidor.
- HTML para estructurar las páginas web.
- CSS para mejorar su presentación.

Durante este RA5 no utilizaremos bases de datos. Los productos y usuarios se almacenarán inicialmente mediante estructuras de PHP y archivos. En el RA6 incorporaremos MariaDB para gestionar la información de forma permanente.

### 2. Organización del proyecto
Todas las actividades se realizarán sobre el mismo proyecto, que tendrá inicialmente esta estructura:

```text
tienda_informatica/
│
├── index.php
├── catalogo.php
├── producto.php
├── carrito.php
├── login.php
├── logout.php
├── perfil.php
│
├── includes/
│   ├── cabecera.php
│   ├── menu.php
│   ├── pie.php
│   ├── funciones.php
│   └── productos.php
│
├── admin/
│   └── panel.php
│
├── css/
│   └── estilos.css
│
├── datos/
│   └── usuarios.json
│
└── privado/
```

No es necesario crear todos los archivos desde el principio. En cada actividad se indicará cuáles hay que crear y cuáles hay que modificar.

### 3. Actividad RA5.b: Creación de la estructura de la tienda informática
La empresa ya ha seleccionado PHP y necesita una primera versión de su tienda informática. La aplicación deberá disponer de una página principal, un menú de navegación y una página donde se muestren los productos disponibles.

#### Tareas
**Tarea 1. Crear la estructura del proyecto**
En el directorio web de Apache, crea una carpeta llamada `tienda_informatica`. Dentro de ella, crea los siguientes archivos y directorios:

```text
tienda_informatica/
│
├── index.php
├── catalogo.php
│
├── includes/
│   ├── cabecera.php
│   ├── menu.php
│   └── pie.php
│
└── css/
    └── estilos.css
```

**Tarea 2. Crear la cabecera de la tienda**
En `includes/cabecera.php`, incorpora:
- El nombre comercial de la tienda: `TecnoMarket`.
- Un título para la página.
- La referencia al archivo CSS.
- La estructura HTML necesaria para comenzar el documento.

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>TecnoMarket - Tienda informática</title>

    <meta name="description" content="TecnoMarket, tu tienda online de informática y tecnología.">

    <link rel="stylesheet" href="/tienda_informatica/css/estilos.css">
</head>
<body>

    <header class="cabecera">
        <div class="contenedor">
            <h1>TecnoMarket</h1>
            <p>Tu tienda online de informática y tecnología</p>
        </div>
    </header>
```

**Tarea 3. Crear el menú de navegación**
En `includes/menu.php`, crea un menú con los siguientes enlaces:

- Inicio.
- Catálogo.
- Carrito.
- Contacto.

```html
<nav class="menu">
    <div class="contenedor">
        <ul>
            <li>
                <a href="/tienda_informatica/index.php">Inicio</a>
            </li>
            <li>
                <a href="/tienda_informatica/catalogo.php">Catálogo</a>
            </li>
            <li>
                <a href="/tienda_informatica/carrito.php">Carrito</a>
            </li>
            <li>
                <a href="/tienda_informatica/contacto.php">Contacto</a>
            </li>
        </ul>
    </div>
</nav>
```

De momento, los enlaces que todavía no tengan página funcional pueden apuntar a archivos que crearás en actividades posteriores.

**Tarea 4. Crear el pie de página**
En `includes/pie.php`, incorpora:
- El nombre de la tienda.
- Un texto de copyright.
- El año actual obtenido mediante PHP.

```html
    <footer class="pie">
        <div class="contenedor">
            <p>&copy; <?php echo date("Y"); ?> TecnoMarket.</p>
            <p>Tu tienda online de informática y tecnología.</p>
        </div>
    </footer>

</body>
</html>
```

**Tarea 5. Crear la página principal**
En `index.php`:
1. Incorpora la cabecera mediante `require`.
2. Incorpora el menú.
3. Añade un título de bienvenida.
4. Incluye una breve descripción de la tienda.
5. Añade un apartado con tres categorías: ordenadores, periféricos y componentes.
6. Incorpora el pie de página.

La página deberá combinar HTML y PHP.

```html
<?php
    require_once "includes/cabecera.php";
    require_once "includes/menu.php";
?>

<main class="contenedor">
    <h2>Bienvenido a TecnoMarket</h2>

    <p>
        Descubre nuestro catálogo de productos informáticos
        y encuentra todo lo que necesitas.
    </p>

    <p>
        En nuestra tienda encontrarás ordenadores,
        componentes, periféricos y accesorios.
    </p>
</main>

<?php
    require_once "includes/pie.php";
?>
```

**Tarea 6. Crear el catálogo inicial**
En `catalogo.php`:
1. Incorpora la misma cabecera.
2. Añade el menú de navegación.
3. Introduce 6 productos mediante contenido HTML.
4. Añade el pie de página.

```html
<?php
    require_once "includes/cabecera.php";
    require_once "includes/menu.php";
?>

<main class="contenedor">

    <h2>Catálogo de productos</h2>

    <p>
        Bienvenido al catálogo de TecnoMarket.
        Descubre nuestros productos informáticos y encuentra
        todo lo que necesitas.
    </p>

    <div class="productos">

        <!-- Producto 1 -->
        <div class="producto">

            <h3>Ordenador portátil HP</h3>

            <p>
                Portátil con procesador Intel Core i5,
                16 GB de memoria RAM y disco SSD de 512 GB.
            </p>

            <p><strong>Categoría:</strong> Ordenadores</p>

            <p class="precio">699,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

        <!-- Producto 2 -->
        <div class="producto">

            <h3>Ordenador de sobremesa</h3>

            <p>
                Equipo de sobremesa con procesador Intel Core i7,
                16 GB de memoria RAM y disco SSD de 1 TB.
            </p>

            <p><strong>Categoría:</strong> Ordenadores</p>

            <p class="precio">849,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

        <!-- Producto 3 -->
        <div class="producto">

            <h3>Teclado mecánico RGB</h3>

            <p>
                Teclado mecánico con interruptores de alta precisión
                e iluminación RGB personalizable.
            </p>

            <p><strong>Categoría:</strong> Periféricos</p>

            <p class="precio">59,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

        <!-- Producto 4 -->
        <div class="producto">

            <h3>Ratón inalámbrico Logitech</h3>

            <p>
                Ratón inalámbrico ergonómico con sensor óptico
                de alta precisión y conexión USB.
            </p>

            <p><strong>Categoría:</strong> Periféricos</p>

            <p class="precio">24,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

        <!-- Producto 5 -->
        <div class="producto">

            <h3>Monitor Samsung 27"</h3>

            <p>
                Monitor Full HD de 27 pulgadas con tecnología
                LED y frecuencia de actualización de 75 Hz.
            </p>

            <p><strong>Categoría:</strong> Monitores</p>

            <p class="precio">179,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

        <!-- Producto 6 -->
        <div class="producto">

            <h3>Disco SSD Kingston 1 TB</h3>

            <p>
                Unidad de almacenamiento SSD de 1 TB
                con conexión SATA para ordenadores.
            </p>

            <p><strong>Categoría:</strong> Componentes</p>

            <p class="precio">89,99 €</p>

            <a href="#" class="boton">Ver producto</a>

        </div>

    </div>

</main>

<?php
    require_once "includes/pie.php";
?>
```

**Tarea 7. Aplicar estilos CSS**
En `css/estilos.css`, define al menos:
1. Una configuración general.
2. Un diseño para la cabecera.
3. Un diseño para el menú.
4. Un diseño para el contenido general.
5. Un diseño para las tarjetas de productos.
6. Un diseño para el pie.

```css
/* =========================================
   1. CONFIGURACIÓN GENERAL
   ========================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f4f6f9;
    color: #333333;
    line-height: 1.6;
}

.contenedor {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
}


/* =========================================
   2. CABECERA
   ========================================= */

.cabecera {
    background-color: #172b4d;
    color: white;
    padding: 30px 0;
    text-align: center;
}

.cabecera h1 {
    font-size: 36px;
    margin-bottom: 5px;
}

.cabecera p {
    color: #dce6f5;
    font-size: 16px;
}


/* =========================================
   3. MENÚ
   ========================================= */

.menu {
    background-color: #243f68;
}

.menu ul {
    list-style: none;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

.menu li {
    margin: 0;
}

.menu a {
    display: block;
    color: white;
    text-decoration: none;
    padding: 15px 25px;
    transition: background-color 0.3s;
}

.menu a:hover {
    background-color: #3478c8;
}


/* =========================================
   4. CONTENIDO PRINCIPAL
   ========================================= */

main {
    min-height: 400px;
    padding: 40px 0;
}

main h2 {
    color: #172b4d;
    margin-bottom: 20px;
    font-size: 28px;
}

main p {
    margin-bottom: 15px;
}


/* =========================================
   5. TARJETAS DE PRODUCTOS
   ========================================= */

.productos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 25px;
    margin-top: 25px;
}

.producto {
    background-color: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.producto h3 {
    color: #172b4d;
    margin-bottom: 10px;
}

.producto p {
    margin-bottom: 10px;
}

.producto .precio {
    color: #187a45;
    font-size: 22px;
    font-weight: bold;
    margin: 15px 0;
}

/* =========================================
   6. PIE
   ========================================= */

.pie {
    background-color: #172b4d;
    color: white;
    text-align: center;
    padding: 25px 0;
    margin-top: 30px;
}

.pie p {
    margin: 5px 0;
}
```

#### Comprobación final
Accede desde el navegador a: `http://localhost/tienda_informatica/` y comprueba que:
- Se muestra la página principal.
- El menú aparece correctamente.
- Puedes acceder al catálogo.
- Las páginas comparten cabecera, menú y pie de página.
- El contenido HTML generado por PHP se visualiza correctamente.

#### Resultado esperado
Dispondrás de una primera versión visual de TecnoMarket con dos páginas funcionales: inicio y catálogo.

### 4. Actividad RA5.c: Incorporación de productos mediante variables PHP
El catálogo contiene productos escritos directamente en HTML. La empresa quiere que los productos se almacenen mediante estructuras de PHP para facilitar su modificación y posterior integración con una base de datos.

#### Tareas
**Tarea 1. Crear el archivo de productos**
Crea el archivo:

```text
includes/productos.php
```

En este archivo definirás un array llamado `$productos` que contendrá los siguientes cinco productos:
| ID | Nombre | Categoría | Precio | Stock |
|---:|---|---|---:|---:|
| 1 | Ordenador portátil HP | Ordenadores | 699,99 | 10 |
| 2 | Ordenador de sobremesa | Ordenadores | 849,99 | 5 |
| 3 | Teclado mecánico RGB | Periféricos | 59,99 | 12 |
| 4 | Ratón inalámbrico Logitech | Periféricos | 24,99 | 20 |
| 5 | Monitor Samsung 27" | Monitores | 179,99 | 8 |
| 6 | Disco SSD Kingston 1 TB | Componentes | 89,99 | 15 |

Cada producto deberá tener los siguientes campos:
- `id`
- `nombre`
- `descripcion`
- `categoria`
- `precio`
- `stock`

**Tarea 2. Crear los arrays de productos**
Representa los productos mediante arrays asociativos. Cada producto tendrá su propio array y todos ellos estarán agrupados en `$productos`.

**Tarea 3. Incorporar el catálogo al proyecto**
Modifica `catalogo.php` para incluir el archivo `productos.php`. De momento, puedes mostrar el nombre de los productos utilizando `echo` y acceder a sus datos mediante sus índices asociativos.

**Tarea 4. Mostrar la ficha de cada producto**
Modifica el contenido de cada tarjeta del catálogo para mostrar:
- Nombre.
- Descripción.
- Categoría.
- Precio.
- Unidades disponibles.

Los precios deberán mostrarse con dos decimales y el símbolo del euro.

**Tarea 5. Crear una página de detalles**
Crea el archivo `producto.php`. Esta página recibirá el identificador de un producto mediante un parámetro GET.

Por ejemplo:

```text
producto.php?id=2
```

Deberá localizar el producto correspondiente y mostrar toda su información. Si el identificador no corresponde a ningún producto, deberá mostrar un mensaje indicando que el producto no existe.

**Tarea 6. Incorporar enlaces desde el catálogo**
Modifica `catalogo.php` para que cada producto tenga un enlace «Ver detalles» que abra su correspondiente ficha.

#### Comprobación final
Comprueba que:
- Aparecen los cinco productos en el catálogo.
- Los precios se muestran correctamente.
- Cada producto tiene una ficha individual.
- Al cambiar el identificador de la URL se muestra el producto correspondiente.
- Si se introduce un identificador inexistente, se muestra un mensaje de error.

Recuerda que:
- productos.php: contiene el array con todos los productos.
- producto.php: muestra la ficha individual de un producto.

#### Resultado esperado
El catálogo ya no dependerá de contenido HTML escrito manualmente. Los productos estarán definidos en estructuras de PHP y se mostrarán dinámicamente.

### 5. Actividad RA5.d: Incorporación de estructuras de control

**Criterio:** Se han utilizado estructuras de control del lenguaje.

#### Situación inicial

El catálogo ya muestra productos mediante PHP, pero necesita incorporar lógica para controlar su disponibilidad, destacar determinados artículos y calcular importes.

#### Tareas

**Tarea 1. Mostrar todos los productos mediante un bucle**

Modifica `catalogo.php` para recorrer el array `$productos` mediante un bucle `foreach`.

Cada producto deberá mostrarse dentro de una tarjeta HTML.

No escribas manualmente una tarjeta diferente para cada producto.

**Tarea 2. Controlar las existencias**

Incorpora una estructura condicional `if` para comprobar el stock.

La tienda deberá mostrar:

- «Disponible» cuando haya más de cinco unidades.
- «Últimas unidades» cuando haya entre una y cinco unidades.
- «Agotado» cuando no queden unidades.

**Tarea 3. Destacar productos económicos**

Si el precio de un producto es inferior a 50 €, muestra un mensaje:

```text
¡Oferta!
```

Si el precio es igual o superior a 50 €, no muestres ese mensaje.

**Tarea 4. Controlar la ficha del producto**

Modifica `producto.php` para que:

- Si el producto existe, muestre sus datos.
- Si no existe, muestre un mensaje de error.
- Si el producto está agotado, indique que no se puede comprar.
- Si tiene existencias, permita continuar con la compra.

**Tarea 5. Calcular el importe de una selección de productos**

Crea un pequeño bloque en `catalogo.php` que permita calcular el precio total de una selección de productos.

Utiliza un array con varios identificadores y recorre los productos para sumar sus precios.

Por ejemplo, selecciona:

- Dos teclados mecánicos.
- Un ratón inalámbrico.
- Un disco SSD.

El resultado deberá mostrar el importe total.

**Tarea 6. Incorporar un contador de productos**

Muestra en el catálogo:

- El número total de productos.
- El número de productos disponibles.
- El número de productos agotados.

Utiliza variables auxiliares y estructuras de control.

#### Comprobación final

Comprueba que:

- Todos los productos aparecen automáticamente.
- Los mensajes de disponibilidad cambian según el stock.
- Los productos inferiores a 50 € muestran el distintivo de oferta.
- Los productos agotados no permiten continuar con la compra.
- Los cálculos de precios son correctos.

#### Resultado esperado

El catálogo tendrá lógica de funcionamiento y podrá reaccionar ante las características de cada producto.

### 6. Actividad RA5.e: Organización del código mediante funciones

**Criterio:** Se han utilizado funciones para optimizar el código.

#### Situación inicial

El proyecto empieza a tener bastante código repetido.

Por ejemplo, la información de los productos se muestra en el catálogo y en las fichas individuales. También necesitamos calcular precios y comprobar existencias en diferentes páginas.

Vamos a organizar estas operaciones mediante funciones.

#### Tareas

**Tarea 1. Crear el archivo de funciones**

Crea:

```text
includes/funciones.php
```

Este archivo contendrá las funciones generales de la tienda.

**Tarea 2. Crear una función para buscar productos**

Desarrolla una función llamada:

```php
buscarProducto($id)
```

La función deberá:

1. Recibir el identificador de un producto.
2. Recorrer el array `$productos`.
3. Buscar el producto cuyo identificador coincida.
4. Devolver el producto encontrado.
5. Devolver `null` si no existe.

**Tarea 3. Crear una función para comprobar el stock**

Desarrolla:

```php
hayStock($id, $cantidad)
```

La función recibirá el identificador de un producto y las unidades solicitadas.

Deberá devolver:

- `true` si existe el producto y tiene suficientes unidades.
- `false` si no existe o no hay suficientes unidades.

**Tarea 4. Crear una función para calcular precios**

Desarrolla:

```php
calcularSubtotal($precio, $cantidad)
```

La función deberá multiplicar el precio por las unidades solicitadas y devolver el resultado.

**Tarea 5. Crear una función para mostrar productos**

Desarrolla:

```php
mostrarProducto($producto)
```

La función recibirá un producto y generará su tarjeta HTML con:

- Nombre.
- Precio.
- Categoría.
- Stock.
- Enlace a los detalles.

Utiliza esta función desde `catalogo.php`.

**Tarea 6. Reutilizar las funciones**

Modifica los archivos `catalogo.php` y `producto.php` para utilizar las funciones creadas.

Evita repetir código que pueda resolverse mediante una función.

**Tarea 7. Organizar las inclusiones**

Incluye `productos.php` y `funciones.php` en los archivos que los necesiten.

Asegúrate de que las funciones tienen acceso a los datos que necesitan y evita declarar dos veces la misma función.

#### Comprobación final

Comprueba que:

- Puedes buscar productos por su identificador.
- La comprobación de stock funciona.
- Los cálculos de subtotales son correctos.
- El catálogo utiliza una función para mostrar cada producto.
- Las diferentes páginas reutilizan las mismas funciones.

#### Resultado esperado

El código de la tienda estará mejor organizado y será más sencillo de ampliar y mantener.

### 7. Actividad RA5.f: Incorporación de formularios

**Criterio:** Se han utilizado formularios para introducir información.

#### Situación inicial

Los usuarios ya pueden consultar los productos, pero necesitan interactuar con la tienda.

Vamos a incorporar formularios para buscar productos y seleccionar las unidades que desean comprar.

#### Tareas

**Tarea 1. Crear un formulario de búsqueda**

Modifica `catalogo.php`.

Añade un formulario con:

- Un campo de texto para introducir el nombre del producto.
- Un botón «Buscar».
- Un botón «Mostrar todos».

El formulario enviará los datos mediante GET.

Por ejemplo:

```text
catalogo.php?buscar=teclado
```

En PHP deberás recuperar el valor y mostrar únicamente los productos cuyo nombre contenga el texto introducido.

La búsqueda no deberá distinguir entre mayúsculas y minúsculas.

**Tarea 2. Incorporar un formulario de compra**

Modifica `producto.php`.

Añade un formulario que contenga:

- Un campo oculto con el identificador del producto.
- Un campo numérico para indicar las unidades.
- Un botón «Añadir al carrito».

El formulario enviará los datos mediante POST a `carrito.php`.

**Tarea 3. Validar las unidades solicitadas**

En el archivo que recibe el formulario, comprueba:

1. Que se ha recibido un identificador.
2. Que el identificador corresponde a un producto existente.
3. Que la cantidad es un número entero.
4. Que la cantidad es mayor que cero.
5. Que no supera el stock disponible.

No debes confiar únicamente en el atributo `min` del campo HTML. La validación debe realizarse también en PHP.

**Tarea 4. Mostrar mensajes de respuesta**

Si los datos son correctos, muestra:

```text
Producto añadido correctamente.
```

Si la cantidad no es válida, muestra un mensaje explicativo.

Si no hay existencias suficientes, indica que no se puede completar la operación.

**Tarea 5. Incorporar un formulario de contacto**

En `index.php`, incorpora un formulario sencillo para que los visitantes puedan solicitar información.

Deberá contener:

- Nombre.
- Correo electrónico.
- Asunto.
- Mensaje.
- Botón «Enviar».

Al recibirlo, PHP deberá comprobar que los campos obligatorios están cumplimentados y que el correo tiene un formato válido.

De momento, el formulario solamente mostrará una confirmación. No es necesario enviar correos electrónicos.

#### Comprobación final

Comprueba que:

- Puedes buscar productos por su nombre.
- Puedes recuperar el catálogo completo.
- Puedes seleccionar las unidades de un producto.
- No se aceptan cantidades negativas o superiores al stock.
- Los mensajes de error y confirmación se muestran correctamente.
- El formulario de contacto valida los datos introducidos.

#### Resultado esperado

Los usuarios podrán interactuar con la tienda mediante formularios procesados por PHP.

### 8. Actividad RA5.g: Persistencia de información entre documentos

**Criterio:** Se han utilizado mecanismos de persistencia de información entre documentos.

#### Situación inicial

Un usuario puede seleccionar un producto, pero al cambiar de página necesitamos conservar su selección.

La tienda necesita un carrito que mantenga los productos mientras el usuario navega por el catálogo, las fichas y las demás páginas.

Para ello utilizaremos sesiones PHP.

#### Tareas

**Tarea 1. Iniciar las sesiones**

En los archivos que necesiten acceder a la sesión, incorpora `session_start()` al principio del documento, antes de generar cualquier salida HTML.

Comprueba que puedes acceder a `$_SESSION`.

**Tarea 2. Crear el carrito**

Cuando un usuario añada su primer producto, crea la variable de sesión:

```php
$_SESSION['carrito']
```

El carrito almacenará los identificadores de los productos y las cantidades seleccionadas.

Por ejemplo:

```php
$_SESSION['carrito'] = [
    1 => 2,
    2 => 1,
    4 => 3
];
```

Esto significa que el usuario tiene:

- Dos unidades del producto 1.
- Una unidad del producto 2.
- Tres unidades del producto 4.

No es necesario almacenar de nuevo el nombre y el precio si podemos recuperarlos desde el catálogo.

**Tarea 3. Añadir productos al carrito**

Modifica el procesamiento del formulario de compra.

Cuando se reciba una petición válida:

1. Comprueba que el producto existe.
2. Comprueba que hay stock suficiente.
3. Comprueba si ya está en el carrito.
4. Si ya está, suma las nuevas unidades.
5. Si no está, incorpora una nueva entrada.

Comprueba el stock teniendo en cuenta las unidades que el usuario ya tiene en el carrito.

**Tarea 4. Crear la página del carrito**

Crea o modifica `carrito.php`.

La página deberá mostrar:

| Producto | Precio unitario | Unidades | Subtotal |
|---|---:|---:|---:|
| Teclado mecánico | 59,90 € | 2 | 119,80 € |
| Ratón inalámbrico | 24,50 € | 1 | 24,50 € |

Los datos deberán obtenerse del array de productos y de la sesión.

**Tarea 5. Calcular el importe total**

Utiliza las funciones creadas en el criterio anterior para calcular:

- El subtotal de cada producto.
- El importe total del carrito.

Muestra el resultado al final de la página.

**Tarea 6. Modificar las unidades**

Añade un formulario que permita cambiar las unidades de cada producto.

Al actualizar la cantidad:

- Comprueba que sea un entero positivo.
- Comprueba que no supere las existencias.
- Actualiza el carrito.
- Vuelve a mostrar los importes.

**Tarea 7. Eliminar productos**

Añade un enlace o formulario para eliminar un producto del carrito.

También incorpora un botón para vaciar completamente el carrito.

**Tarea 8. Mostrar el número de productos en el menú**

Modifica `includes/menu.php`.

Junto al enlace «Carrito», muestra el número total de unidades que hay en él.

Por ejemplo:

```text
Carrito (3)
```

#### Comprobación final

Realiza estas pruebas:

1. Añade un teclado al carrito.
2. Vuelve al catálogo.
3. Añade un ratón.
4. Accede al carrito.
5. Comprueba que aparecen ambos productos.
6. Cambia las unidades del teclado.
7. Elimina el ratón.
8. Vacía el carrito.
9. Comprueba que el menú refleja los cambios.

#### Resultado esperado

El carrito mantendrá su información mientras el usuario navega por las diferentes páginas de la tienda.

### 9. Actividad RA5.h: Identificación y seguridad de los usuarios

**Criterio:** Se han identificado y asegurado los usuarios que acceden a los documentos web.

#### Situación inicial

La tienda ya dispone de un catálogo y de un carrito de compra.

Ahora necesitamos que los usuarios puedan identificarse para acceder a su perfil y que los administradores puedan gestionar determinadas funcionalidades.

Durante esta actividad trabajaremos con usuarios de prueba almacenados provisionalmente en un archivo JSON. En el RA6 utilizaremos MariaDB para gestionar los usuarios de forma permanente.

#### Tareas

**Tarea 1. Crear el archivo de usuarios**

Crea el archivo:

```text
datos/usuarios.json
```

Inicialmente tendrá tres usuarios de prueba:

| ID | Nombre | Correo | Rol |
|---:|---|---|---|
| 1 | Ana López | ana@ejemplo.com | cliente |
| 2 | Luis Pérez | luis@ejemplo.com | cliente |
| 3 | Administrador | admin@ejemplo.com | admin |

Cada usuario tendrá también una contraseña almacenada mediante un hash generado con `password_hash()`.

No guardes contraseñas en texto plano.

**Tarea 2. Crear la página de inicio de sesión**

Crea o modifica `login.php`.

El formulario deberá solicitar:

- Correo electrónico.
- Contraseña.

El formulario enviará los datos mediante POST.

**Tarea 3. Comprobar las credenciales**

Al recibir el formulario:

1. Recupera el correo y la contraseña.
2. Comprueba que ambos campos tienen un formato válido.
3. Busca el usuario correspondiente en el archivo JSON.
4. Comprueba la contraseña mediante `password_verify()`.
5. Si las credenciales son correctas, inicia la sesión del usuario.
6. Si son incorrectas, muestra un mensaje de error.

**Tarea 4. Guardar la identidad del usuario**

Cuando el inicio de sesión sea correcto, almacena en la sesión:

- El identificador del usuario.
- Su nombre.
- Su correo electrónico.
- Su rol.

Regenera el identificador de sesión mediante `session_regenerate_id(true)` después de autenticar correctamente al usuario.

**Tarea 5. Crear el perfil del usuario**

Crea `perfil.php`.

Esta página solamente estará disponible para usuarios autenticados.

Deberá mostrar:

- Nombre.
- Correo electrónico.
- Tipo de usuario.

Si alguien intenta acceder sin haber iniciado sesión, deberá ser redirigido a `login.php`.

**Tarea 6. Crear el cierre de sesión**

Crea `logout.php`.

Al cerrar sesión:

1. Elimina los datos de autenticación de la sesión.
2. Destruye la sesión cuando corresponda.
3. Redirige al usuario a la página principal.

**Tarea 7. Diferenciar clientes y administradores**

Crea:

```text
admin/panel.php
```

Esta página solamente estará disponible para usuarios cuyo rol sea `admin`.

Los clientes normales no podrán acceder.

Si un cliente intenta entrar directamente escribiendo la dirección en el navegador, deberá recibir un mensaje de acceso denegado o ser redirigido.

**Tarea 8. Modificar el menú de navegación**

Modifica `includes/menu.php`.

Cuando el usuario no esté autenticado, muestra:

- Inicio.
- Catálogo.
- Carrito.
- Iniciar sesión.

Cuando esté autenticado, muestra:

- Inicio.
- Catálogo.
- Carrito.
- Mi perfil.
- Cerrar sesión.

Si es administrador, añade también:

- Panel de administración.

#### Comprobación final

Realiza estas pruebas:

1. Intenta iniciar sesión con un correo inexistente.
2. Introduce una contraseña incorrecta.
3. Inicia sesión con Ana.
4. Comprueba que puede acceder a su perfil.
5. Comprueba que no puede acceder al panel de administración.
6. Cierra sesión.
7. Inicia sesión con el administrador.
8. Comprueba que puede acceder al panel de administración.
9. Intenta acceder al perfil sin iniciar sesión.

#### Resultado esperado

La tienda dispondrá de un sistema de autenticación y autorización que diferenciará entre clientes y administradores.

### 10. Actividad RA5.i: Aislamiento del entorno específico de cada usuario

**Criterio:** Se ha verificado el aislamiento del entorno específico de cada usuario.

#### Situación inicial

La tienda ya identifica a los usuarios y diferencia sus permisos.

Ahora debemos comprobar que cada usuario trabaja con su propia información y que no puede consultar o modificar los datos privados de otras personas.

No es suficiente con que dos usuarios tengan nombres de usuario diferentes: debemos comprobar que la aplicación mantiene sus datos separados.

#### Tareas

**Tarea 1. Comprobar la independencia de las sesiones**

Utiliza dos navegadores diferentes o una ventana normal y otra de navegación privada.

Realiza las siguientes operaciones:

1. En el primer navegador, inicia sesión con Ana.
2. En el segundo navegador, inicia sesión con Luis.
3. Comprueba que cada navegador mantiene su propia identidad.
4. Comprueba que cerrar la sesión de Ana no cierra la sesión de Luis.
5. Comprueba que cada uno puede navegar por la tienda sin modificar la sesión del otro.

**Tarea 2. Aislar los carritos de compra**

Modifica el proyecto para que cada usuario autenticado tenga su propio carrito.

Realiza estas pruebas:

1. Ana añade un teclado y un ratón.
2. Luis añade un monitor.
3. Ana accede a su carrito.
4. Luis accede a su carrito.
5. Comprueba que Ana solamente ve sus productos y Luis solamente los suyos.

Para conseguirlo, identifica al usuario mediante su identificador de sesión y organiza los datos de forma que cada carrito esté asociado a un único usuario.

Los visitantes no autenticados podrán disponer de un carrito provisional asociado a su sesión, pero no deberán poder consultar el carrito de otro visitante.

**Tarea 3. Proteger los perfiles de usuario**

Comprueba que cada cliente solamente puede consultar su propio perfil.

Para ello:

1. Inicia sesión con Ana.
2. Accede a `perfil.php`.
3. Comprueba que aparece la información de Ana.
4. Modifica manualmente los parámetros de la URL para intentar consultar el perfil de Luis.
5. Comprueba que la aplicación no permite acceder a los datos de Luis.

La aplicación debe utilizar el identificador del usuario autenticado en la sesión para determinar qué perfil se muestra. No debe confiar en un identificador enviado libremente desde el navegador.

**Tarea 4. Proteger los archivos privados**

Comprueba que los archivos que contienen información de usuarios no pueden descargarse directamente desde el navegador.

Realiza las siguientes operaciones:

1. Identifica dónde se encuentra `usuarios.json`.
2. Comprueba si es posible acceder a él mediante una URL.
3. Si está dentro del directorio público de Apache, reorganiza el proyecto para situarlo fuera del directorio público.
4. Comprueba que PHP puede seguir leyendo el archivo mediante una ruta interna del servidor.
5. Revisa los permisos del archivo y del directorio.

Por ejemplo, los datos privados podrían almacenarse en:

```text
/var/www/privado_tienda/usuarios.json
```

En lugar de:

```text
/var/www/html/tienda_informatica/datos/usuarios.json
```

Asegúrate de que el usuario del servicio Apache puede leer el archivo cuando sea necesario, pero que no tenga permisos de escritura innecesarios.

**Tarea 5. Comprobar el aislamiento del panel de administración**

Realiza las siguientes pruebas:

1. Inicia sesión como Ana.
2. Intenta acceder a `admin/panel.php`.
3. Comprueba que el acceso está denegado.
4. Inicia sesión como administrador.
5. Comprueba que el panel está disponible.
6. Cierra sesión.
7. Intenta acceder de nuevo al panel.

La comprobación de permisos debe realizarse en PHP en cada página protegida, no solamente ocultando enlaces en el menú.

**Tarea 6. Comprobar el aislamiento de las sesiones**

Revisa cómo se utilizan las sesiones en las diferentes páginas.

Comprueba que:

- No se reutiliza información de autenticación de otro usuario.
- El cierre de sesión elimina los datos de autenticación.
- Se regenera el identificador de sesión después del inicio de sesión.
- No se permite acceder a páginas privadas utilizando una sesión que ya no está autenticada.
- Los carritos de usuarios diferentes no se mezclan.

**Tarea 7. Elaborar una batería de pruebas**

Realiza las siguientes comprobaciones y anota si el resultado es correcto:

| Prueba | Resultado esperado |
|---|---|
| Ana inicia sesión | Accede a su perfil |
| Luis inicia sesión | Accede a su perfil |
| Ana consulta el perfil de Luis | Acceso denegado |
| Ana accede al panel de administración | Acceso denegado |
| Administrador accede al panel | Acceso permitido |
| Ana cierra sesión | Se eliminan sus datos de autenticación |
| Luis continúa conectado | Su sesión sigue activa |
| Ana consulta su carrito | Solo aparecen sus productos |
| Luis consulta su carrito | Solo aparecen sus productos |
| Usuario intenta descargar usuarios.json | Acceso directo no permitido |

Corrige todos los problemas que detectes.

#### Comprobación final

La tienda deberá cumplir estas condiciones:

- Cada usuario dispone de su propia sesión.
- Cada usuario tiene su propio carrito.
- Los clientes solamente pueden consultar su propia información.
- Los usuarios normales no pueden acceder a las funciones administrativas.
- Los archivos privados no están disponibles directamente desde el navegador.
- El cierre de sesión funciona correctamente.
- Los datos de diferentes usuarios no se mezclan.

#### Resultado esperado

La aplicación tendrá un aislamiento básico entre usuarios y permitirá trabajar con diferentes cuentas sin que unas puedan acceder a la información privada de otras.

# Resultado final del proyecto RA5

Al terminar las actividades, cada alumno dispondrá de una primera versión funcional de **TecnoMarket**, una tienda informática online desarrollada con PHP.

La aplicación deberá incorporar:

- Página principal.
- Catálogo de productos.
- Fichas individuales.
- Búsqueda de productos.
- Control de existencias.
- Funciones reutilizables.
- Formularios de búsqueda, compra y contacto.
- Carrito de compra.
- Persistencia mediante sesiones.
- Inicio y cierre de sesión.
- Perfiles de usuario.
- Diferenciación entre clientes y administradores.
- Protección de páginas privadas.
- Aislamiento de los datos de cada usuario.