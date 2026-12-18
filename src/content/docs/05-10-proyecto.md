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

### 3. Actividad CE5.b): Creación de la estructura de la tienda informática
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

### 4. Actividad CE5.c): Incorporación de productos mediante variables PHP
El catálogo contiene productos escritos directamente en HTML. La empresa quiere que los productos se almacenen mediante estructuras de PHP para facilitar su modificación y posterior integración con una base de datos.

#### Tareas
**Tarea 1. Crear el archivo de productos**
Crea el archivo:

```text
includes/productos.php
```

En este archivo definirás un array llamado `$productos` que contendrá los siguientes productos:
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

#### Comprobación final
Comprueba que:
- Aparecen los productos en el catálogo.
- Los precios se muestran correctamente.

#### Resultado esperado
El catálogo ya no dependerá de contenido HTML escrito manualmente. Los productos estarán definidos en estructuras de PHP y se mostrarán dinámicamente.

### 5. Actividad CE5.d): Utilización de estructuras de control en PHP
El catálogo de TecnoMarket ya almacena los productos mediante arrays asociativos. La empresa quiere mejorar su funcionamiento para que la información se muestre automáticamente y se puedan tomar decisiones dependiendo de las características de cada producto.

#### Tareas
**Tarea 1. Mostrar todos los productos mediante foreach**
Modifica `catalogo.php` para recorrer el array `$productos` utilizando la estructura `foreach`. Cada producto deberá mostrarse en una tarjeta con su nombre, descripción, categoría, precio y stock.

```php
<?php
    require_once "includes/cabecera.php";
    require_once "includes/menu.php";
    require_once "includes/productos.php";
?>

<main class="contenedor">

    <h2>Catálogo de productos</h2>

    <div class="productos">

        <?php foreach ($productos as $producto): ?>

            <div class="producto">

                <h3><?php echo $producto["nombre"]; ?></h3>

                <p><?php echo $producto["descripcion"]; ?></p>

                <p>
                    <strong>Categoría:</strong>
                    <?php echo $producto["categoria"]; ?>
                </p>

                <p class="precio">
                    <?php echo number_format($producto["precio"], 2, ",", "."); ?> €
                </p>

                <p>
                    <strong>Stock:</strong>
                    <?php echo $producto["stock"]; ?> unidades
                </p>

            </div>

        <?php endforeach; ?>

    </div>

</main>

<?php
    require_once "includes/pie.php";
?>
```

Comprueba que aparecen los seis productos sin necesidad de escribir manualmente cada tarjeta.

**Tarea 2. Mostrar la disponibilidad de los productos**
Modifica las tarjetas para que indiquen si un producto está disponible o agotado. Utiliza una estructura `if ... else` que compruebe el valor del stock:
- Si el stock es superior a cero, muestra «Producto disponible».
- Si el stock es igual a cero, muestra «Producto agotado».

**Tarea 3. Identificar productos con pocas unidades**
Amplía la condición anterior utilizando `elseif`. La tienda quiere distinguir tres situaciones:
- Stock igual a cero: producto agotado.
- Stock entre 1 y 5: últimas unidades.
- Stock superior a 5: producto disponible.

**Tarea 4. Clasificar los productos según su precio**
Incorpora otra estructura condicional para clasificar los productos:
- Precio inferior a 50 €: producto económico.
- Precio entre 50 € y 200 €: precio intermedio.
- Precio superior a 200 €: producto de precio elevado.

Muestra la clasificación debajo del precio de cada producto.

**Tarea 5. Identificar las categorías mediante switch**
Utiliza la estructura `switch` para mostrar una descripción diferente según la categoría del producto:
- Ordenadores: equipos informáticos.
- Periféricos: accesorios informáticos.
- Monitores: pantallas.
- Componentes: componentes informáticos.

Añade esta información a cada tarjeta del catálogo.

**Tarea 6. Mostrar un resumen del catálogo**
Al final de `catalogo.php`, incorpora un apartado que muestre el número total de productos registrados. Utiliza la función `count()` para obtener el número de elementos del array y una estructura `while` para realizar un contador desde cero hasta alcanzar ese número. El resultado deberá indicar, por ejemplo: `Número total de productos: 6`

**Tarea 7. Calcular el valor del inventario**
Añade al resumen anterior el valor económico total de las existencias. Utiliza un bucle `foreach` y una variable acumuladora. En cada repetición, multiplica el precio del producto por las unidades disponibles y suma el resultado al acumulado. Muestra el resultado con dos decimales y el símbolo del euro.

#### Comprobación final
Comprueba que:
- Los seis productos aparecen automáticamente.
- Los mensajes de disponibilidad cambian según el stock.
- Los productos se clasifican correctamente según su precio.
- Cada producto muestra la descripción correspondiente a su categoría.
- El resumen indica el número correcto de productos.
- El valor del inventario se calcula correctamente.

#### Resultado esperado
El catálogo de TecnoMarket utilizará estructuras condicionales y bucles para mostrar información dinámica, clasificar los productos y calcular datos generales del inventario.

### 6. Actividad CE5.e): Creación y utilización de funciones en PHP
El código de TecnoMarket empieza a crecer. Para evitar repetir instrucciones en diferentes páginas, la empresa quiere organizar las operaciones habituales mediante funciones.

#### Tareas
**Tarea 1. Crear el archivo de funciones**
Crea el archivo `includes/funciones.php`.

**Tarea 2. Crear una función para buscar productos**
Implementa una función llamada `buscarProducto()` que reciba un identificador y el array de productos. La función deberá recorrer los productos y devolver el que tenga el identificador indicado. Si no encuentra ninguno, devolverá `null`.

**Tarea 3. Crear una función para comprobar el stock**
Implementa `hayStock()`, que recibirá un producto y una cantidad. Deberá devolver `true` si hay unidades suficientes y `false` en caso contrario.

**Tarea 4. Crear una función para calcular importes**
Implementa `calcularSubtotal()`, que recibirá un precio y una cantidad y devolverá el importe correspondiente.

**Tarea 5. Incorporar las funciones al proyecto**
Incluye `funciones.php` en las páginas que necesiten estas operaciones. Modifica la ficha del producto para utilizar `buscarProducto()` y mostrar la información del artículo seleccionado. De momento, utiliza un identificador definido directamente en el código.

#### Comprobación final
Comprueba que las funciones permiten buscar productos, verificar existencias y calcular importes correctamente.

#### Resultado esperado
TecnoMarket dispondrá de un archivo centralizado de funciones reutilizables para gestionar las operaciones habituales de la tienda.

### 7. Actividad CE5.f): Utilización de formularios para introducir información
La empresa quiere que los clientes puedan buscar productos y seleccionar las unidades que desean comprar.

#### Tareas
**Tarea 1. Crear un formulario de búsqueda**
Modifica `producto.php` para incorporar un formulario que solicite el identificador del producto.

**Tarea 2. Procesar los datos del formulario**
Utiliza el método GET para recibir el identificador enviado y la función `buscarProducto()` para localizar el artículo. Si el producto existe, muestra su información. Si no existe, muestra un mensaje indicando que no se ha encontrado.

**Tarea 3. Crear el formulario de compra**
En la ficha del producto, incorpora un formulario que permita introducir la cantidad de unidades que se desean comprar. Utiliza el método POST y envía el identificador del producto y la cantidad solicitada a `carrito.php`.

**Tarea 4. Procesar la solicitud de compra**
En `carrito.php`, recupera los datos recibidos y comprueba:
- Que se ha recibido un identificador válido.
- Que la cantidad solicitada es superior a cero.
- Que el producto existe.
- Que hay stock suficiente.

Utiliza las funciones creadas en el criterio anterior para buscar el producto, comprobar el stock y calcular el importe. Muestra el producto seleccionado, la cantidad y el subtotal de la operación. Todavía no guardaremos los productos en un carrito permanente; eso se realizará en el siguiente criterio.

#### Comprobación final
Realiza búsquedas de productos existentes e inexistentes y prueba solicitudes de compra con cantidades válidas y no válidas.

#### Resultado esperado
TecnoMarket permitirá introducir información mediante formularios y procesarla utilizando PHP.

### 8. Actividad CE5.g): Mantenimiento del estado mediante sesiones
La empresa quiere que los productos seleccionados por los clientes permanezcan en el carrito aunque cambien de página.

#### Tareas
**Tarea 1. Iniciar sesiones**
Incorpora `session_start()` al principio de las páginas que necesiten utilizar sesiones, antes de generar cualquier contenido HTML.

**Tarea 2. Guardar productos en el carrito**
Modifica `carrito.php` para almacenar los productos seleccionados en `$_SESSION["carrito"]`. Cada elemento deberá guardar el identificador del producto y la cantidad solicitada. Si el cliente añade nuevamente un producto que ya está en el carrito, se actualizará su cantidad.

**Tarea 3. Mostrar el contenido del carrito**
Utiliza un bucle para recorrer los productos almacenados en la sesión. Muestra el nombre, precio, cantidad y subtotal de cada artículo, además del importe total del carrito.

**Tarea 4. Vaciar el carrito**
Incorpora una opción para vaciar el carrito de compra utilizando las sesiones.

#### Comprobación final
Comprueba que los productos permanecen en el carrito al navegar entre las páginas, que las cantidades se actualizan y que es posible vaciarlo.

#### Resultado esperado
TecnoMarket dispondrá de un carrito de compra que mantiene su información durante la navegación mediante sesiones PHP.

### 9. Actividad CE5.h): Identificación y protección de usuarios
TecnoMarket necesita identificar a sus clientes y administradores para controlar el acceso a determinadas partes de la aplicación.

#### Tareas
**Tarea 1. Crear el archivo de usuarios**
Prepara un archivo `usuarios.json` con varios usuarios de prueba. Cada usuario tendrá un identificador, nombre, correo electrónico, contraseña cifrada y rol. El archivo deberá almacenarse fuera del directorio público de Apache.

**Tarea 2. Crear el formulario de inicio de sesión**
Modifica `login.php` para solicitar el correo electrónico y la contraseña del usuario.

**Tarea 3. Comprobar las credenciales**
Procesa los datos del formulario y comprueba las credenciales con los usuarios almacenados en el archivo JSON. Las contraseñas deberán almacenarse mediante `password_hash()` y comprobarse mediante `password_verify()`.

**Tarea 4. Guardar la identidad del usuario**
Cuando el acceso sea correcto, almacena en la sesión los datos necesarios para identificar al usuario: identificador, nombre, correo electrónico y rol.

**Tarea 5. Proteger el panel de administración**
Modifica `admin/panel.php` para permitir el acceso únicamente a usuarios autenticados con rol de administrador. Los clientes no podrán acceder a esta página.

**Tarea 6. Implementar el cierre de sesión**
Modifica `logout.php` para cerrar la sesión del usuario y permitir que vuelva a identificarse.

#### Comprobación final
Prueba el acceso con credenciales correctas e incorrectas. Comprueba también que un cliente no puede acceder al panel de administración y que un administrador sí puede hacerlo.

#### Resultado esperado
TecnoMarket dispondrá de un sistema de identificación de usuarios y protección de páginas según sus permisos.

### 10. Actividad CE5.i): Aislamiento del entorno de cada usuario
La empresa quiere garantizar que cada cliente pueda consultar su propia información sin acceder a los datos privados de otros usuarios.

#### Tareas
**Tarea 1. Crear los directorios privados**
Crea un directorio para almacenar la información privada de los usuarios fuera del directorio público de Apache. Cada usuario deberá disponer de un directorio propio, identificado mediante su ID.

**Tarea 2. Asociar el directorio al usuario autenticado**
Modifica `perfil.php` para obtener el identificador del usuario desde la sesión y utilizarlo para localizar su directorio privado. No se deberá utilizar un identificador proporcionado directamente por el navegador para seleccionar el directorio.

**Tarea 3. Guardar información personal**
Permite almacenar un pequeño archivo de texto con información personal de cada usuario dentro de su directorio privado.

**Tarea 4. Comprobar el aislamiento**
Accede con diferentes usuarios y comprueba que cada uno consulta únicamente la información almacenada en su propio directorio. Comprueba también que modificar el identificador de un usuario desde el navegador no permite acceder a los archivos de otra persona.

**Tarea 5. Configurar los permisos**
Establece los permisos adecuados en los directorios privados para que Apache pueda acceder a los archivos necesarios, evitando conceder permisos innecesarios a otros usuarios del sistema.

#### Comprobación final
Comprueba que cada usuario dispone de su propio espacio privado y que no puede consultar ni modificar la información de otros usuarios.

#### Resultado esperado
TecnoMarket garantizará el aislamiento de la información privada de cada usuario mediante directorios independientes, comprobaciones de acceso y permisos adecuados.