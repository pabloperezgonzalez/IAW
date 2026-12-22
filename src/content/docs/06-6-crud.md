---
title: 🔀 UP6.6. Consulta, inserción, modificación y eliminación de datos con PHP - CE6.e)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| e) Se ha obtenido y actualizado la información almacenada en bases de datos. | Práctico | 25% |

### 1. Introducción

<!-- 


# RA6. Desarrollo de aplicaciones web con acceso a bases de datos

## CE6.e) Se ha obtenido y actualizado la información almacenada en bases de datos

### 1. Introducción al acceso y manipulación de información

En los criterios anteriores hemos aprendido a conectar PHP con MariaDB, crear bases de datos y tablas, y aplicar medidas de seguridad para controlar el acceso de los usuarios.

Ahora vamos a aprender a trabajar con la información almacenada en esas tablas: **consultar registros, insertar nuevos datos, modificar información existente y eliminar registros**.

Estas operaciones son fundamentales en cualquier aplicación web que utilice una base de datos.

Por ejemplo, en una tienda online como TecnoMarket necesitamos poder:

- Consultar los productos disponibles.
- Mostrar los detalles de un producto.
- Registrar nuevos productos.
- Modificar precios y existencias.
- Eliminar productos que ya no se comercializan.
- Consultar los pedidos realizados por los clientes.

Para realizar estas operaciones utilizaremos SQL desde PHP, mediante la extensión MySQLi.

Trabajaremos en el entorno instalado en la UP1:

- Ubuntu Server.
- Apache como servidor web.
- PHP como lenguaje de programación del servidor.
- MariaDB como sistema gestor de bases de datos.

### 2. Consultar información mediante SELECT

La instrucción SQL `SELECT` permite recuperar información almacenada en una o varias tablas.

Su sintaxis básica es:

```sql
SELECT campos
FROM tabla;
```

Por ejemplo, para consultar todos los productos de TecnoMarket:

```sql
SELECT * FROM productos;
```

El carácter `*` indica que queremos obtener todos los campos de la tabla.

También podemos seleccionar únicamente los campos que necesitamos:

```sql
SELECT nombre, precio
FROM productos;
```

Esto permite recuperar solamente el nombre y el precio de cada producto.

**Filtrar resultados con WHERE**

La cláusula `WHERE` permite establecer condiciones para seleccionar determinados registros.

```sql
SELECT *
FROM productos
WHERE categoria_id = 2;
```

Esta consulta devuelve los productos cuya categoría tiene el identificador 2.

Podemos utilizar diferentes operadores:

| Operador | Significado |
|---|---|
| `=` | Igual |
| `!=` o `<>` | Distinto |
| `>` | Mayor que |
| `<` | Menor que |
| `>=` | Mayor o igual |
| `<=` | Menor o igual |
| `LIKE` | Buscar coincidencias en textos |
| `BETWEEN` | Buscar valores dentro de un intervalo |

Por ejemplo, para consultar los productos con un precio inferior a 100 euros:

```sql
SELECT nombre, precio
FROM productos
WHERE precio < 100;
```

Para buscar productos cuyo nombre contenga la palabra «monitor»:

```sql
SELECT *
FROM productos
WHERE nombre LIKE '%monitor%';
```

El símbolo `%` representa cualquier secuencia de caracteres.

### 3. Ordenar y limitar los resultados

Cuando consultamos información, puede resultar útil ordenar los resultados o limitar el número de registros que recuperamos.

**Ordenar con ORDER BY**

La cláusula `ORDER BY` permite ordenar los resultados según uno o varios campos.

```sql
SELECT nombre, precio
FROM productos
ORDER BY precio ASC;
```

En este ejemplo, los productos se muestran ordenados por precio de menor a mayor.

Podemos utilizar:

- `ASC`: orden ascendente.
- `DESC`: orden descendente.

Por ejemplo, para mostrar primero los productos más caros:

```sql
SELECT nombre, precio
FROM productos
ORDER BY precio DESC;
```

**Limitar resultados con LIMIT**

La cláusula `LIMIT` permite indicar cuántos registros queremos recuperar.

```sql
SELECT *
FROM productos
LIMIT 5;
```

Esta consulta devuelve como máximo cinco productos.

También podemos combinar varias cláusulas:

```sql
SELECT nombre, precio
FROM productos
WHERE precio > 50
ORDER BY precio DESC
LIMIT 3;
```

Esta consulta muestra los tres productos más caros cuyo precio supera los 50 euros.

### 4. Consultar información de varias tablas con JOIN

En las bases de datos relacionales, la información suele estar distribuida en varias tablas relacionadas.

Por ejemplo, en TecnoMarket tenemos:

- `categorias`: almacena las categorías de los productos.
- `productos`: almacena los productos y el identificador de su categoría.

Si queremos consultar el nombre de cada producto junto con el nombre de su categoría, necesitamos relacionar ambas tablas.

Para ello utilizamos `JOIN`.

```sql
SELECT
    productos.nombre,
    productos.precio,
    categorias.nombre AS categoria
FROM productos
INNER JOIN categorias
ON productos.categoria_id = categorias.id;
```

La cláusula `INNER JOIN` combina los registros de ambas tablas cuando existe una coincidencia entre los campos relacionados.

En este ejemplo:

- `productos.categoria_id` contiene el identificador de la categoría.
- `categorias.id` es la clave primaria de la tabla de categorías.
- `ON` establece la condición que permite relacionar las tablas.

También podemos utilizar alias para simplificar las consultas:

```sql
SELECT
    p.nombre,
    p.precio,
    c.nombre AS categoria
FROM productos AS p
INNER JOIN categorias AS c
ON p.categoria_id = c.id;
```

Los alias `p` y `c` representan las tablas `productos` y `categorias`.

Esta operación resulta especialmente útil cuando queremos mostrar información relacionada que está almacenada en diferentes tablas.

### 5. Insertar nuevos registros mediante INSERT

La instrucción SQL `INSERT INTO` permite añadir nuevos registros a una tabla.

Su sintaxis general es:

```sql
INSERT INTO tabla (campo1, campo2, campo3)
VALUES (valor1, valor2, valor3);
```

Por ejemplo, para añadir un producto a TecnoMarket:

```sql
INSERT INTO productos
(nombre, descripcion, precio, stock, categoria_id)
VALUES
('Teclado mecánico', 'Teclado RGB', 59.99, 12, 2);
```

No es necesario indicar el campo `id` si está definido como `AUTO_INCREMENT`, porque MariaDB genera automáticamente su valor.

También podemos insertar varios registros en una misma instrucción:

```sql
INSERT INTO productos
(nombre, precio, stock, categoria_id)
VALUES
('Ratón inalámbrico', 24.99, 20, 2),
('Monitor Samsung', 179.99, 8, 3),
('Disco SSD Kingston', 89.99, 15, 4);
```

Es importante respetar los tipos de datos y las restricciones definidas en la tabla.

Por ejemplo, no podremos insertar un producto con una categoría que no exista si el campo `categoria_id` tiene una clave externa que lo impide.

### 6. Modificar registros mediante UPDATE y eliminar mediante DELETE

Además de consultar e insertar información, una aplicación web necesita actualizar y eliminar registros.

**Modificar información con UPDATE**

La instrucción `UPDATE` permite modificar los valores de uno o varios registros.

Su sintaxis es:

```sql
UPDATE tabla
SET campo1 = valor1,
    campo2 = valor2
WHERE condicion;
```

Por ejemplo, para cambiar el precio de un producto:

```sql
UPDATE productos
SET precio = 64.99
WHERE id = 3;
```

Podemos modificar varios campos simultáneamente:

```sql
UPDATE productos
SET precio = 64.99,
    stock = 15
WHERE id = 3;
```

**Eliminar información con DELETE**

La instrucción `DELETE` permite eliminar registros de una tabla.

```sql
DELETE FROM productos
WHERE id = 3;
```

Esta consulta elimina el producto cuyo identificador es 3.

**¡Atención!**

Es fundamental utilizar correctamente la cláusula `WHERE` en las instrucciones `UPDATE` y `DELETE`.

Por ejemplo:

```sql
UPDATE productos
SET precio = 0;
```

Modifica el precio de todos los productos de la tabla.

Del mismo modo:

```sql
DELETE FROM productos;
```

Elimina todos los registros de la tabla.

Antes de ejecutar operaciones de modificación o eliminación debemos comprobar cuidadosamente qué registros se verán afectados.

### 7. Conectar PHP con MariaDB para consultar información

Ahora vamos a ejecutar las consultas SQL desde PHP para mostrar los resultados en una página web.

Para ello utilizaremos el método `query()` de MySQLi.

Partimos de que ya disponemos de un archivo `conexion.php` que establece la conexión con la base de datos `tecnomarket`.

Creamos un archivo llamado `consultar_productos.php`:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

$sql = "SELECT id, nombre, precio, stock FROM productos";

$resultado = $conexion->query($sql);

if ($resultado->num_rows > 0) {

    while ($producto = $resultado->fetch_assoc()) {

        echo "<h3>" . htmlspecialchars($producto["nombre"]) . "</h3>";

        echo "<p>Precio: " . htmlspecialchars($producto["precio"]) . " €</p>";

        echo "<p>Stock: " . htmlspecialchars($producto["stock"]) . "</p>";

    }

} else {

    echo "No hay productos disponibles.";

}

$conexion->close();

?>
```

Vamos a analizar las instrucciones más importantes:

- `query()`: ejecuta la consulta SQL.
- `num_rows`: indica el número de registros obtenidos.
- `fetch_assoc()`: recupera una fila del resultado como un array asociativo.
- `while`: permite recorrer todos los registros obtenidos.
- `htmlspecialchars()`: transforma caracteres especiales para evitar que los datos se interpreten como código HTML.

En este ejemplo, PHP obtiene los productos de MariaDB y genera contenido HTML para mostrarlos en el navegador.

### 8. Insertar, modificar y eliminar información desde PHP

Para insertar, modificar y eliminar registros podemos utilizar `query()`, aunque cuando trabajamos con datos recibidos desde formularios debemos utilizar consultas preparadas.

Las consultas preparadas permiten separar las instrucciones SQL de los valores introducidos por los usuarios.

**Insertar un producto**

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

$nombre = "Teclado mecánico RGB";
$precio = 59.99;
$stock = 12;
$categoria = 2;

$sql = "INSERT INTO productos
        (nombre, precio, stock, categoria_id)
        VALUES (?, ?, ?, ?)";

$consulta = $conexion->prepare($sql);

$consulta->bind_param(
    "sdii",
    $nombre,
    $precio,
    $stock,
    $categoria
);

if ($consulta->execute()) {
    echo "Producto insertado correctamente.";
} else {
    echo "Error al insertar el producto.";
}

$consulta->close();
$conexion->close();

?>
```

En `bind_param()` indicamos el tipo de cada parámetro:

| Letra | Tipo |
|---|---|
| `s` | Cadena de texto |
| `i` | Número entero |
| `d` | Número decimal |
| `b` | Dato binario |

En este caso, `"sdii"` indica que tenemos una cadena, un decimal y dos números enteros.

**Modificar un producto**

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

$id = 3;
$precio = 64.99;

$sql = "UPDATE productos SET precio = ? WHERE id = ?";

$consulta = $conexion->prepare($sql);

$consulta->bind_param("di", $precio, $id);

if ($consulta->execute()) {
    echo "Producto actualizado correctamente.";
} else {
    echo "Error al actualizar el producto.";
}

$consulta->close();
$conexion->close();

?>
```

**Eliminar un producto**

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

$id = 3;

$sql = "DELETE FROM productos WHERE id = ?";

$consulta = $conexion->prepare($sql);

$consulta->bind_param("i", $id);

if ($consulta->execute()) {
    echo "Producto eliminado correctamente.";
} else {
    echo "Error al eliminar el producto.";
}

$consulta->close();
$conexion->close();

?>
```

En los tres ejemplos hemos utilizado consultas preparadas para evitar que los valores puedan modificar la estructura de las instrucciones SQL.

Además, en una aplicación real debemos comprobar que el usuario tiene permisos para realizar cada operación y validar los datos antes de enviarlos a MariaDB.

### 9. Transacciones y buenas prácticas al actualizar información

Cuando una aplicación realiza varias operaciones relacionadas sobre una base de datos, puede ser necesario garantizar que todas se completen correctamente.

Para ello existen las **transacciones**.

Una transacción agrupa varias operaciones SQL para que se ejecuten como una única unidad lógica.

Por ejemplo, imaginemos una tienda online que registra un pedido y actualiza las existencias de un producto.

Si se registra el pedido, pero falla la actualización del stock, los datos pueden quedar incoherentes.

Las transacciones permiten evitar este problema.

Las principales instrucciones son:

| Instrucción | Función |
|---|---|
| `START TRANSACTION` | Inicia una transacción. |
| `COMMIT` | Confirma los cambios. |
| `ROLLBACK` | Deshace los cambios no confirmados. |

Ejemplo desde PHP:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

$conexion->begin_transaction();

try {

    $sql1 = "INSERT INTO pedidos (cliente_id, total)
             VALUES (1, 150.00)";

    $conexion->query($sql1);

    $sql2 = "UPDATE productos
             SET stock = stock - 1
             WHERE id = 2 AND stock > 0";

    $conexion->query($sql2);

    if ($conexion->affected_rows !== 1) {
        throw new Exception("No se ha podido actualizar el stock.");
    }

    $conexion->commit();

    echo "Pedido registrado correctamente.";

} catch (Exception $e) {

    $conexion->rollback();

    echo "No se ha podido registrar el pedido.";

}

$conexion->close();

?>
```

En este ejemplo:

- `begin_transaction()` inicia la transacción.
- `commit()` confirma las operaciones.
- `rollback()` deshace los cambios si se produce un error.

Para que las transacciones funcionen correctamente, las tablas deben utilizar un motor compatible, como InnoDB.

**Otras buenas prácticas:**

- Utilizar consultas preparadas cuando se incorporen datos externos.
- Validar los datos antes de almacenarlos.
- Comprobar el resultado de las operaciones.
- Utilizar `WHERE` en las modificaciones y eliminaciones cuando corresponda.
- Controlar los permisos de los usuarios.
- Evitar mostrar errores internos de MariaDB a los visitantes.
- Realizar copias de seguridad periódicas.

### 10. Ejercicios de repaso

Los siguientes ejercicios permiten practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Consultar información de TecnoMarket**

Utilizando la base de datos `tecnomarket`, escribe las consultas SQL necesarias para:

1. Mostrar todos los productos.
2. Mostrar únicamente el nombre y el precio de los productos.
3. Consultar los productos cuyo precio sea inferior a 100 euros.
4. Mostrar los productos ordenados de mayor a menor precio.
5. Mostrar el nombre de cada producto junto con el nombre de su categoría mediante `INNER JOIN`.

**Ejercicio 2. Gestionar productos desde PHP**

Crea tres archivos PHP que permitan practicar las operaciones de modificación de información:

1. Un archivo que inserte un producto nuevo en la tabla `productos`.
2. Un archivo que modifique el precio y el stock de un producto identificado por su `id`.
3. Un archivo que elimine un producto a partir de su `id`.

Utiliza MySQLi y consultas preparadas para las operaciones que incorporen valores.

**Ejercicio 3. Consultar y actualizar información**

Crea un archivo PHP que realice las siguientes operaciones:

1. Consulte todos los productos de TecnoMarket.
2. Muestre su nombre, precio y stock.
3. Actualice el stock de uno de los productos.
4. Vuelva a consultar los productos para comprobar que el cambio se ha realizado correctamente.

Utiliza una transacción para agrupar la operación de actualización y comprueba el resultado antes de confirmar los cambios.

-->