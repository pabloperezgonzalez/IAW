---
title: 🚀 UP5.3. Sintaxis básica de PHP y gestión de datos - CE5.c)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| c) Se ha reconocido la sintaxis básica de un lenguaje de guiones concreto. | Práctico | 15 % |

**⚠️⚠️ Guarden los móviles, cierren las ventanas del navegador que os distraigan y abróchense los cinturones, porque lo que vamos a ver en esta unidad es el ABC del PHP. Si esta UP no la entendéis, dad por suspendidos los RA5 y RA6 ⚠️⚠️.**

### 1. Introducción
PHP (*PHP: Hypertext Preprocessor*) es un lenguaje de programación diseñado principalmente para desarrollar aplicaciones web que se ejecutan en el servidor. A diferencia de HTML, que describe la estructura y el contenido de una página web, PHP permite generar contenido dinámico y realizar operaciones en el servidor.

Cuando un usuario solicita una página PHP:

1. El navegador envía una petición HTTP al servidor.
2. Apache recibe la petición y la deriva al intérprete de PHP.
3. PHP ejecuta el código incluido en el archivo.
4. El servidor devuelve el resultado generado, normalmente HTML.
5. El navegador recibe e interpreta ese HTML.

**Características principales de PHP:**

- Es un lenguaje interpretado.
- Su código se ejecuta en el servidor.
- Puede integrarse directamente en documentos HTML.
- Es multiplataforma.
- Permite trabajar con archivos, bases de datos y otros recursos del servidor.
- Es compatible con Apache mediante los módulos o configuraciones correspondientes.

En esta unidad trabajaremos con PHP utilizando el entorno Ubuntu Server con Apache y PHP instalado durante la UP1.

### 2. Estructura básica de un archivo PHP
Los archivos PHP utilizan la extensión `.php`. El código PHP se escribe entre las etiquetas de apertura `<?php` y cierre `?>`. Ejemplo:

```php
<?php
echo "Hola, mundo";
?>
```

La instrucción `echo` permite mostrar información en la salida generada por PHP. Cuando PHP procesa este archivo, el navegador recibe:

```html
Hola, mundo
```

No recibe el código PHP original, sino el resultado de su ejecución.

#### 2.1. Integración de PHP con HTML
PHP puede incluirse dentro de un documento HTML para generar contenido dinámico.

```php
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Mi primera página PHP</title>
</head>
<body>

    <h1>Mi primera aplicación web</h1>

    <?php
    echo "Esta información ha sido generada por PHP";
    ?>

</body>
</html>
```

Es habitual omitir la etiqueta de cierre `?>` cuando un archivo contiene exclusivamente código PHP. Así se evitan posibles espacios o caracteres accidentales después del cierre.

#### 2.2. Comentarios en PHP
Los comentarios permiten documentar el código sin que sean ejecutados.

```php
<?php

// Comentario de una línea

# También se puede utilizar esta sintaxis

/*
Comentario
de varias líneas
*/

echo "Aplicación de prueba";

```

Es recomendable utilizar comentarios para explicar las partes importantes del código, especialmente cuando se trabaja en proyectos con varios archivos.

### 3. Variables y constantes
Las variables permiten almacenar información durante la ejecución de un programa. En PHP, todas las variables comienzan con el símbolo `$`.

#### 3.1. Declaración de variables
No es necesario indicar previamente el tipo de dato de una variable. PHP lo determina a partir del valor asignado.

```php
<?php

$nombre = "Teclado mecánico";
$precio = 49.95;
$unidades = 15;
$disponible = true;

echo $nombre;

```

#### 3.2. Reglas para nombrar variables
- Deben comenzar con `$`.
- Después del símbolo `$`, el nombre debe comenzar por una letra o un guion bajo.
- No pueden comenzar por un número.
- Pueden contener letras, números y guiones bajos.
- No pueden contener espacios.
- Distinguen entre mayúsculas y minúsculas.

Por ejemplo:

```php
<?php

$producto = "Ratón";
$Producto = "Monitor";

echo $producto;
echo $Producto;

```

Aunque los nombres se parecen, son dos variables diferentes.

#### 3.3. Asignación y modificación
El operador `=` permite asignar un valor a una variable.

```php
<?php

$stock = 20;

$stock = 15;

echo $stock;

```

El resultado será `15`, porque el segundo valor sustituye al primero. También es posible modificar el valor utilizando operadores de asignación:

```php
<?php

$stock = 20;

$stock += 5;
$stock -= 3;

echo $stock;

```

El resultado será `22`.

#### 3.4. Constantes
Las constantes almacenan valores que no deben modificarse durante la ejecución. Se pueden declarar mediante `define()` o utilizando `const`.

```php
<?php

define("IVA", 0.21);

const NOMBRE_TIENDA = "Informática ASIR";

echo NOMBRE_TIENDA;
echo IVA;

```

Por convención, los nombres de las constantes suelen escribirse en mayúsculas.

### 4. Tipos de datos en PHP
PHP dispone de diferentes tipos de datos que permiten representar información.

#### 4.1. Tipos escalares

| Tipo | Descripción | Ejemplo |
|---|---|---|
| `string` | Cadena de caracteres | `"Ordenador"` |
| `int` | Número entero | `25` |
| `float` | Número decimal | `799.99` |
| `bool` | Valor lógico | `true` o `false` |

Ejemplo:

```php
<?php

$producto = "Portátil";
$unidades = 12;
$precio = 899.99;
$disponible = true;

```

#### 4.2. Otros tipos de datos

| Tipo | Descripción | Ejemplo |
|---|---|---|
| `array` | Colección de valores | `["ratón", "teclado"]` |
| `object` | Instancia de una clase | `$producto` |
| `null` | Ausencia de valor | `null` |

#### 4.3. Comprobar el tipo de una variable
PHP permite consultar el tipo de una variable mediante `gettype()`.

```php
<?php

$precio = 49.95;

echo gettype($precio);

```

El resultado será:

```text
double
```

También se puede utilizar `var_dump()` para mostrar el tipo y el valor de una variable.

```php
<?php

$producto = "Monitor";
$precio = 199.99;

var_dump($producto);
var_dump($precio);

```

#### 4.4. Conversión de tipos
PHP puede convertir automáticamente algunos valores entre diferentes tipos de datos. También podemos realizar conversiones explícitas.

```php
<?php

$unidades = "25";

$unidades = (int) $unidades;

var_dump($unidades);

```

En este ejemplo, la cadena `"25"` se convierte en un número entero. Es importante controlar los tipos de datos cuando se realizan operaciones matemáticas o se procesan datos procedentes de fuentes externas.

### 5. Operadores en PHP
Los operadores permiten realizar operaciones matemáticas, comparaciones y operaciones lógicas.

#### 5.1. Operadores aritméticos

| Operador | Operación | Ejemplo |
|---|---|---|
| `+` | Suma | `$a + $b` |
| `-` | Resta | `$a - $b` |
| `*` | Multiplicación | `$a * $b` |
| `/` | División | `$a / $b` |
| `%` | Módulo o resto | `$a % $b` |
| `**` | Potencia | `$a ** $b` |

Ejemplo:

```php
<?php

$precio = 100;
$unidades = 3;

$total = $precio * $unidades;

echo $total;

```

El resultado será `300`.

#### 5.2. Operadores de asignación

| Operador | Equivalencia |
|---|---|
| `=` | `$a = 10` |
| `+=` | `$a = $a + 10` |
| `-=` | `$a = $a - 10` |
| `*=` | `$a = $a * 10` |
| `/=` | `$a = $a / 10` |

#### 5.3. Operadores de comparación
Permiten comparar dos valores y obtener un resultado lógico.

| Operador | Significado |
|---|---|
| `==` | Igualdad de valores |
| `===` | Igualdad de valor y tipo |
| `!=` | Distinto |
| `!==` | Distinto valor o tipo |
| `>` | Mayor que |
| `<` | Menor que |
| `>=` | Mayor o igual |
| `<=` | Menor o igual |

Es importante diferenciar `==` de `===`.

```php
<?php

$a = 10;
$b = "10";

var_dump($a == $b);
var_dump($a === $b);

```

El primer resultado será `true`, porque los valores son equivalentes. El segundo será `false`, porque los tipos de datos son diferentes.

#### 5.4. Operadores lógicos

| Operador | Significado |
|---|---|
| `&&` | AND: ambas condiciones deben cumplirse |
| `||` | OR: al menos una condición debe cumplirse |
| `!` | NOT: invierte el valor lógico |

#### 5.5. Operador de concatenación
El operador `.` permite unir cadenas de texto.

```php
<?php

$marca = "Logitech";
$modelo = "MX Master";

$producto = $marca . " " . $modelo;

echo $producto;

```

El resultado será:

```text
Logitech MX Master
```

También se puede utilizar `.=` para añadir contenido a una cadena existente.

```php
<?php

$mensaje = "Producto: ";
$mensaje .= "Teclado";

echo $mensaje;

```

### 6. Cadenas de texto y manipulación de información
Las cadenas de texto (`string`) permiten almacenar nombres, descripciones, mensajes y cualquier otra información textual. PHP ofrece diferentes herramientas para trabajar con ellas.

#### 6.1. Delimitación de cadenas
Se pueden utilizar comillas simples o dobles.

```php
<?php

$producto = 'Ordenador';
$mensaje = "El producto seleccionado es $producto";

echo $mensaje;

```

Las comillas dobles permiten interpretar variables dentro de la cadena. Con comillas simples, las variables no se sustituyen por su contenido:

```php
<?php

$producto = "Ordenador";

echo 'Producto: $producto';

```

El resultado será:

```text
Producto: $producto
```

#### 6.2. Caracteres especiales
Se pueden utilizar caracteres especiales mediante secuencias de escape.

| Secuencia | Significado |
|---|---|
| `\n` | Salto de línea |
| `\t` | Tabulación |
| `\"` | Comilla doble |
| `\\` | Barra invertida |

#### 6.3. Funciones habituales para cadenas
PHP incorpora herramientas para consultar y transformar cadenas.

| Función | Descripción |
|---|---|
| `strlen()` | Devuelve la longitud en bytes |
| `strtoupper()` | Convierte a mayúsculas |
| `strtolower()` | Convierte a minúsculas |
| `trim()` | Elimina espacios al principio y al final |
| `str_replace()` | Sustituye partes de una cadena |
| `strpos()` | Busca la posición de una cadena dentro de otra |
| `substr()` | Extrae una parte de una cadena |

Ejemplo:

```php
<?php

$producto = "  teclado mecanico  ";

$producto = trim($producto);
$producto = strtoupper($producto);

echo $producto;

```

El resultado será:

```text
TECLADO MECANICO
```

Para trabajar correctamente con caracteres UTF-8, como las letras acentuadas, es conveniente utilizar las funciones de la extensión `mbstring`, por ejemplo `mb_strlen()`.

#### 6.4. Interpolación de variables
También se pueden insertar variables directamente en cadenas de texto.

```php
<?php

$producto = "Monitor";
$precio = 199.99;

echo "El producto $producto cuesta $precio euros";

```

### 7. Arrays: almacenamiento de colecciones de datos
Un array permite almacenar varios valores dentro de una única variable. Resulta especialmente útil para representar listas de productos, categorías, usuarios o cualquier conjunto de información relacionada.

#### 7.1. Arrays indexados
Los arrays indexados utilizan posiciones numéricas que comienzan normalmente en cero.

```php
<?php

$productos = [
    "Teclado",
    "Ratón",
    "Monitor",
    "Impresora"
];

echo $productos[0];
echo $productos[2];

```

El resultado será:

```text
Teclado
Monitor
```

#### 7.2. Arrays asociativos
Los arrays asociativos utilizan claves con nombre en lugar de posiciones numéricas.

```php
<?php

$producto = [
    "nombre" => "Portátil",
    "precio" => 899.99,
    "stock" => 10
];

echo $producto["nombre"];
echo $producto["precio"];

```

Son especialmente útiles para representar registros con diferentes propiedades.

#### 7.3. Arrays multidimensionales
Un array multidimensional contiene otros arrays.

```php
<?php

$productos = [
    [
        "nombre" => "Teclado",
        "precio" => 35.50
    ],
    [
        "nombre" => "Ratón",
        "precio" => 19.99
    ],
    [
        "nombre" => "Monitor",
        "precio" => 149.99
    ]
];

echo $productos[0]["nombre"];
echo $productos[2]["precio"];

```

#### 7.4. Operaciones habituales con arrays

| Función | Descripción |
|---|---|
| `count()` | Cuenta los elementos |
| `array_push()` | Añade elementos al final |
| `array_pop()` | Elimina el último elemento |
| `array_keys()` | Devuelve las claves |
| `array_values()` | Devuelve los valores |
| `in_array()` | Comprueba si existe un valor |
| `sort()` | Ordena un array |
| `array_merge()` | Combina arrays |

Ejemplo:

```php
<?php

$categorias = ["Informática", "Periféricos"];

array_push($categorias, "Componentes");

echo count($categorias);

```

El resultado será `3`.

### 8. Expresiones, precedencia y conversión de valores
Una expresión es una combinación de valores, variables y operadores que produce un resultado. Por ejemplo:

```php
<?php

$precio = 100;
$unidades = 3;
$descuento = 15;

$total = ($precio * $unidades) - $descuento;

echo $total;

```

El resultado será `285`.

#### 8.1. Precedencia de operadores
Cuando una expresión contiene varios operadores, PHP sigue unas reglas de precedencia para determinar el orden de evaluación. Por ejemplo:

```php
<?php

$resultado = 10 + 5 * 2;

echo $resultado;

```

El resultado será `20`, porque la multiplicación se realiza antes que la suma. Si queremos cambiar el orden, utilizamos paréntesis:

```php
<?php

$resultado = (10 + 5) * 2;

echo $resultado;

```

El resultado será `30`.

#### 8.2. Conversión automática de valores
PHP puede convertir automáticamente valores cuando realiza determinadas operaciones.

```php
<?php

$precio = "50";
$unidades = 2;

$total = $precio * $unidades;

echo $total;

```

El resultado será `100`. Aunque PHP permite estas conversiones, es recomendable comprobar y convertir explícitamente los datos cuando sea necesario para evitar resultados inesperados.

#### 8.3. Valores nulos y comprobación de existencia
El valor `null` representa la ausencia de un valor.

```php
<?php

$descripcion = null;

var_dump($descripcion);

```

Para comprobar si una variable existe y contiene un valor diferente de `null`, se puede utilizar `isset()`.

```php
<?php

$producto = "Ratón";

var_dump(isset($producto));

```

El resultado será `true`. También existe `empty()`, que permite comprobar si una variable está vacía según las reglas de PHP. Hay que tener en cuenta que considera vacíos valores como `0`, `"0"`, `false`, `null` y una cadena vacía.

### 9. Configuración y ejecución de PHP en Ubuntu Server con Apache
Durante la UP1, se instaló Ubuntu Server con Apache y PHP. En esta unidad utilizaremos ese mismo entorno para crear y ejecutar nuestros primeros archivos PHP.

### 9.1. Comprobar la instalación de PHP
Desde el terminal de Ubuntu Server ejecutamos:

```bash
php -v
```

Este comando muestra la versión de PHP instalada.

Para comprobar los módulos disponibles:

```bash
php -m
```

También podemos comprobar que Apache está funcionando:

```bash
sudo systemctl status apache2
```

Si fuera necesario iniciar el servicio:

```bash
sudo systemctl start apache2
```

#### 9.2. Crear un archivo PHP
El directorio habitual de publicación de Apache en Ubuntu Server es:

```text
/var/www/html/
```

Vamos a crear nuestro primer archivo:

```bash
sudo nano /var/www/html/prueba.php
```

Introducimos el siguiente contenido:

```php
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Prueba de PHP</title>
</head>
<body>

    <h1>Mi primera página PHP</h1>

    <?php

    $nombre = "Alumno de ASIR";
    $modulo = "Implantación de Aplicaciones Web";

    echo "<p>Bienvenido, $nombre</p>";
    echo "<p>Módulo: $modulo</p>";

    ?>

</body>
</html>
```

Guardamos el archivo y salimos del editor.

#### 9.3. Consultar la página desde el navegador
Para consultar la página desde un navegador externo a la máquina virtual (configurada con **adaptador puente**) que tenga acceso al servidor, introducimos:

```text
http://DIRECCION_IP_DEL_SERVIDOR/prueba.php
```
Sustituimos `DIRECCION_IP_DEL_SERVIDOR` por la dirección IP real de nuestro Ubuntu Server.

Para consultar la página desde el navegador de la máquina virtual de Ubuntu Server, introducimos:

```text
http://localhost/prueba.php
```

Si Apache y PHP están correctamente configurados, aparecerá la página con los datos generados por PHP.

#### 9.4. Comprobar la ejecución de PHP
Podemos crear otro archivo para comprobar la información de configuración:

```bash
sudo nano /var/www/html/info.php
```

Contenido:

```php
<?php

phpinfo();

```

Accedemos desde el navegador:

```text
http://DIRECCION_IP_DEL_SERVIDOR/info.php
```

Aparecerá una página con información sobre PHP, su versión, configuración y módulos instalados.

**Importante:** `phpinfo()` muestra información sensible sobre el entorno del servidor. Debemos eliminar este archivo después de realizar las comprobaciones.

```bash
sudo rm /var/www/html/info.php
```

#### 9.5. Comprobar errores de sintaxis
PHP dispone de una herramienta para comprobar si un archivo contiene errores de sintaxis.

```bash
php -l /var/www/html/prueba.php
```

Si no hay errores, aparecerá un mensaje indicando que no se han detectado errores de sintaxis. También podemos consultar los registros de errores de Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

Esta información resulta útil para localizar problemas durante el desarrollo.

### 10. Actividades propuestas
Las siguientes actividades permitirán practicar la sintaxis básica de PHP utilizando Ubuntu Server, Apache y PHP, sin introducir todavía estructuras de control, funciones ni formularios. Todas las actividades se realizarán mediante archivos `.php` dentro del directorio `/var/www/html/`. 

> **Importante:** Las actividades no se entregarán en Aules, solamente se utilizarán para practicar. Todos los criterios de este RA serán evaluados en un examen con papel y bolígrafo.

#### Actividad 1. Primer documento PHP
1. Crea un archivo llamado `actividad-c1.php`.
2. Incluye la estructura básica de un documento HTML.
3. Incorpora código PHP dentro del documento.
4. Utiliza `echo` para mostrar tu nombre, el ciclo formativo y el módulo.
5. Accede al documento desde el navegador.
6. Incluye una captura de pantalla del resultado.

#### Actividad 2. Variables y constantes
Crea un archivo `actividad-c2.php` que represente la ficha de un producto informático. Debes declarar las siguientes variables:

- Nombre del producto.
- Marca.
- Precio.
- Número de unidades disponibles.
- Estado de disponibilidad.

Además, declara una constante llamada `IVA` con el valor correspondiente al 21 %. Muestra todos los datos mediante `echo`.

#### Actividad 3. Tipos de datos
Crea un archivo `actividad-c3.php` donde declares cinco variables con diferentes tipos de datos:

- Una cadena de texto.
- Un número entero.
- Un número decimal.
- Un valor booleano.
- Un array.

Utiliza `gettype()` y `var_dump()` para mostrar el tipo y el contenido de cada variable.

#### Actividad 4. Operadores matemáticos
Crea un archivo `actividad-c4.php` que calcule el importe de una compra informática. Utiliza las siguientes variables:

| Concepto | Valor |
|---|---:|
| Precio del ordenador | 850 € |
| Precio del monitor | 180 € |
| Precio del teclado | 35 € |
| Precio del ratón | 20 € |
| Unidades del ordenador | 1 |
| Unidades del monitor | 2 |
| Unidades del teclado | 1 |
| Unidades del ratón | 1 |

Calcula y muestra:

- El importe de cada producto.
- El subtotal de la compra.
- El IVA correspondiente.
- El importe total.

Utiliza operadores aritméticos y variables para almacenar los resultados.

#### Actividad 5. Cadenas de texto
Crea un archivo `actividad-c5.php` que almacene la información de un producto. Realiza las siguientes operaciones:

1. Declara una variable con el nombre del producto incluyendo espacios al principio y al final.
2. Elimina los espacios mediante `trim()`.
3. Convierte el nombre a mayúsculas.
4. Muestra la longitud del nombre.
5. Sustituye una palabra del nombre utilizando `str_replace()`.
6. Construye un mensaje utilizando la concatenación de cadenas.

#### Actividad 6. Arrays de productos
Crea un archivo `actividad-c6.php` que almacene cinco productos informáticos en un array indexado. Para cada producto, muestra su posición y su contenido mediante el acceso directo a sus índices. A continuación:

- Añade un sexto producto utilizando `array_push()`.
- Elimina el último producto mediante `array_pop()`.
- Consulta el número de elementos con `count()`.
- Muestra las claves y los valores del array.

#### Actividad 7. Arrays asociativos
Crea un archivo `actividad-c7.php` que represente la ficha de un producto utilizando un array asociativo. Debe contener:

- Código del producto.
- Nombre.
- Marca.
- Categoría.
- Precio.
- Unidades disponibles.

Muestra cada uno de los valores accediendo a su clave correspondiente.

#### Actividad 8. Arrays multidimensionales
Crea un archivo `actividad-c8.php` que almacene al menos cuatro productos informáticos en un array multidimensional. Cada producto tendrá:

- Código.
- Nombre.
- Marca.
- Precio.
- Stock.

Accede directamente a los datos de cada producto utilizando sus índices y claves asociativas. Muestra el nombre y el precio de dos productos diferentes.

#### Actividad 9. Operaciones con datos
Crea un archivo `actividad-c9.php` que represente una pequeña factura. Declara variables para almacenar:

- Nombre del cliente.
- Nombre del producto.
- Precio unitario.
- Cantidad.
- Porcentaje de descuento.
- Porcentaje de IVA.

Calcula el importe bruto, el descuento, la base imponible, el IVA y el total de la factura. Utiliza operadores aritméticos, asignaciones y concatenación para generar una factura legible en el navegador.