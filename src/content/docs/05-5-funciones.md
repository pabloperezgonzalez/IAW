---
title: 🚀 UP5.5. Funciones y organización del código PHP - CE5.e)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| e) Se han definido y utilizado funciones. | Práctico | 10 % |

### 1. Introducción
<!-- 
**⚠️⚠️ Guarden los móviles, cierren las ventanas del navegador que os distraigan y abróchense los cinturones, porque lo que vamos a ver en esta unidad es el ABC del PHP. Si esta UP no la entendéis, dad por suspendidos los RA5 y RA6 ⚠️⚠️.**


# UP5.5. Definición y utilización de funciones en PHP

## 1. Introducción a las funciones en PHP

Una función es un bloque de código que realiza una tarea específica y que puede ejecutarse tantas veces como sea necesario desde diferentes partes de un programa.

Las funciones permiten organizar el código, evitar repeticiones y facilitar el mantenimiento de las aplicaciones.

En PHP podemos definir nuestras propias funciones y utilizar las que proporciona el propio lenguaje.

Por ejemplo, en una aplicación web podemos necesitar realizar operaciones como:

- Calcular el precio final de un producto aplicando un descuento.
- Convertir una temperatura de grados Celsius a Fahrenheit.
- Calcular la media de varias calificaciones.
- Comprobar si una dirección IP tiene un formato válido.
- Obtener la fecha y hora actuales.
- Transformar una cadena de texto.
- Calcular el tamaño de un archivo.

En lugar de escribir las mismas instrucciones cada vez que necesitamos realizar una operación, podemos definir una función y llamarla cuando sea necesario.

**Ventajas principales de utilizar funciones:**

- **Reutilización:** permiten utilizar el mismo código en diferentes partes de una aplicación.
- **Organización:** dividen un programa en bloques independientes.
- **Mantenimiento:** facilitan la localización y corrección de errores.
- **Legibilidad:** hacen que el código sea más sencillo de comprender.
- **Modularidad:** permiten separar las distintas responsabilidades de una aplicación.
- **Escalabilidad:** facilitan ampliar una aplicación sin duplicar código.

En esta unidad trabajaremos con funciones PHP utilizando el entorno Ubuntu Server con Apache y PHP instalado durante la UP1.

## 2. Definición y llamada de funciones

Para crear una función en PHP utilizamos la palabra reservada `function`, seguida del nombre de la función y unos paréntesis.

**Sintaxis básica:**

```php
function nombreFuncion() {

    // Instrucciones que ejecutará la función

}
```

Una vez definida, podemos ejecutar la función escribiendo su nombre seguido de paréntesis.

A esta operación se le denomina llamada o invocación de la función.

### 2.1. Primera función

```php
<?php

function mostrarMensaje() {

    echo "Bienvenido al módulo de IAW";

}

mostrarMensaje();

```

En este ejemplo:

1. Se define una función llamada `mostrarMensaje`.
2. Dentro de la función se encuentra una instrucción `echo`.
3. Se llama a la función mediante `mostrarMensaje()`.
4. PHP ejecuta las instrucciones contenidas en ella.

Si no llamamos a una función, su código no se ejecuta simplemente por haberla definido.

### 2.2. Funciones con varias instrucciones

Una función puede contener tantas instrucciones como sean necesarias.

```php
<?php

function mostrarInformacion() {

    echo "Servidor: Ubuntu Server <br>";
    echo "Servicio web: Apache <br>";
    echo "Lenguaje: PHP <br>";

}

mostrarInformacion();

```

### 2.3. Nombres de las funciones

Para definir nombres de funciones debemos respetar determinadas reglas:

- Deben comenzar por una letra o un guion bajo.
- Pueden contener letras, números y guiones bajos.
- No pueden contener espacios.
- No deben coincidir con nombres de funciones ya existentes.
- Es recomendable utilizar nombres descriptivos que indiquen claramente su finalidad.

Ejemplos:

```php
<?php

function calcularMedia() {
    // Código
}

function convertirTemperatura() {
    // Código
}

function comprobarDireccionIP() {
    // Código
}

```

En PHP, los nombres de las funciones no distinguen entre mayúsculas y minúsculas, aunque es recomendable mantener siempre la misma escritura.

## 3. Parámetros y argumentos

Las funciones pueden recibir información para realizar sus operaciones.

Los **parámetros** son las variables que aparecen en la definición de la función.

Los **argumentos** son los valores que proporcionamos cuando llamamos a la función.

### 3.1. Funciones con un parámetro

```php
<?php

function mostrarNombre($nombre) {

    echo "El usuario es $nombre";

}

mostrarNombre("Carlos");

```

En este ejemplo:

- `$nombre` es el parámetro.
- `"Carlos"` es el argumento.
- La función utiliza el valor recibido para generar el mensaje.

### 3.2. Funciones con varios parámetros

Una función puede recibir varios parámetros separados por comas.

```php
<?php

function calcularSuma($numero1, $numero2) {

    echo $numero1 + $numero2;

}

calcularSuma(15, 25);

```

El resultado será `40`.

### 3.3. Parámetros con valores predeterminados

Podemos establecer valores por defecto para los parámetros.

Si no proporcionamos un argumento al llamar a la función, se utilizará el valor predeterminado.

```php
<?php

function mostrarSaludo($nombre = "Invitado") {

    echo "Hola, $nombre";

}

mostrarSaludo();
echo "<br>";

mostrarSaludo("Laura");

```

El resultado será:

```text
Hola, Invitado
Hola, Laura
```

Cuando se utilizan parámetros opcionales, los parámetros con valores predeterminados deben situarse después de los parámetros obligatorios.

### 3.4. Argumentos con nombre

Desde PHP 8 podemos indicar el nombre del parámetro al proporcionar el argumento.

```php
<?php

function presentarPersona($nombre, $edad, $ciudad) {

    echo "$nombre tiene $edad años y vive en $ciudad";

}

presentarPersona(
    ciudad: "Valencia",
    nombre: "Ana",
    edad: 24
);

```

Esta característica permite mejorar la legibilidad cuando una función recibe varios parámetros.

## 4. Devolución de valores mediante return

Las funciones pueden realizar operaciones y devolver un resultado mediante la instrucción `return`.

Es importante diferenciar entre mostrar información y devolver un valor.

- `echo` muestra información en la salida generada por PHP.
- `return` devuelve un resultado al lugar desde el que se ha llamado a la función y finaliza su ejecución.

### 4.1. Función que devuelve un resultado

```php
<?php

function calcularCuadrado($numero) {

    return $numero * $numero;

}

$resultado = calcularCuadrado(5);

echo $resultado;

```

El resultado será `25`.

En este ejemplo, la función calcula el cuadrado de un número y devuelve el resultado.

Posteriormente, ese resultado se almacena en la variable `$resultado`.

### 4.2. Utilizar el resultado en diferentes operaciones

El valor devuelto por una función puede almacenarse, mostrarse o utilizarse en otras operaciones.

```php
<?php

function calcularAreaRectangulo($base, $altura) {

    return $base * $altura;

}

$area = calcularAreaRectangulo(10, 5);

echo "Área: $area <br>";

$doble = $area * 2;

echo "Doble del área: $doble";

```

### 4.3. Finalización de una función

Cuando PHP encuentra una instrucción `return`, finaliza inmediatamente la ejecución de esa función.

```php
<?php

function obtenerMensaje() {

    return "Operación completada";

    echo "Este mensaje no se mostrará";

}

echo obtenerMensaje();

```

La segunda instrucción `echo` de la función nunca se ejecutará.

### 4.4. Funciones sin return

No todas las funciones necesitan devolver un resultado.

Podemos definir funciones que simplemente realicen una tarea, como mostrar un mensaje o generar una salida HTML.

```php
<?php

function mostrarFechaActual() {

    echo date("d/m/Y");

}

mostrarFechaActual();

```

En este caso, la función muestra la fecha, pero no devuelve explícitamente un valor.

## 5. Tipos de datos y declaración de tipos en funciones

PHP es un lenguaje de tipado dinámico, pero permite declarar los tipos de los parámetros y de los valores devueltos por las funciones.

Esta característica ayuda a evitar errores y facilita comprender qué información necesita una función.

### 5.1. Declaración del tipo de los parámetros

Podemos indicar el tipo de dato que debe recibir cada parámetro.

```php
<?php

function calcularDoble(int $numero) {

    return $numero * 2;

}

echo calcularDoble(8);

```

En este ejemplo, el parámetro `$numero` se declara como entero mediante `int`.

Algunos tipos habituales son:

| Tipo | Descripción |
|---|---|
| `int` | Número entero |
| `float` | Número decimal |
| `string` | Cadena de texto |
| `bool` | Valor lógico |
| `array` | Array |
| `object` | Objeto |
| `mixed` | Cualquier tipo de dato |
| `void` | La función no devuelve un valor |

### 5.2. Declaración del tipo de retorno

Podemos indicar qué tipo de dato devuelve una función utilizando `:` después de los paréntesis.

```php
<?php

function calcularMedia(float $nota1, float $nota2): float {

    return ($nota1 + $nota2) / 2;

}

$resultado = calcularMedia(7, 9);

echo $resultado;

```

La función declara que devuelve un valor de tipo `float`.

### 5.3. Funciones que no devuelven valores

Cuando una función no debe devolver ningún valor, podemos declarar el tipo de retorno `void`.

```php
<?php

function mostrarAviso(): void {

    echo "Proceso finalizado";

}

mostrarAviso();

```

Una función declarada como `void` no debe devolver un valor mediante `return`.

### 5.4. Tipado estricto

PHP permite activar el modo de tipado estricto mediante `declare(strict_types=1)`.

Debe colocarse al principio del archivo PHP, antes de cualquier otra instrucción ejecutable.

```php
<?php

declare(strict_types=1);

function calcularDoble(int $numero): int {

    return $numero * 2;

}

echo calcularDoble(5);

```

Con el tipado estricto, PHP exige mayor precisión al pasar argumentos y devolver valores en las llamadas realizadas desde ese archivo.

Esto ayuda a detectar errores relacionados con los tipos de datos.

## 6. Ámbito de las variables y paso de parámetros

El ámbito de una variable determina desde qué partes del programa puede utilizarse.

En PHP es importante diferenciar entre las variables locales y las variables globales.

### 6.1. Variables locales

Una variable declarada dentro de una función es local a esa función.

Solo puede utilizarse directamente dentro de ella.

```php
<?php

function mostrarEdad() {

    $edad = 25;

    echo $edad;

}

mostrarEdad();

```

La variable `$edad` se crea dentro de la función y no está disponible directamente fuera de ella.

### 6.2. Variables globales

Una variable declarada fuera de una función tiene ámbito global.

No está disponible automáticamente dentro de una función.

```php
<?php

$nombre = "María";

function mostrarNombre() {

    global $nombre;

    echo $nombre;

}

mostrarNombre();

```

La palabra reservada `global` permite acceder a la variable global desde el interior de la función.

Aunque es posible utilizar variables globales, es recomendable evitarlas cuando no sean necesarias. Es preferible pasar la información mediante parámetros.

### 6.3. Paso de parámetros por valor

Por defecto, PHP pasa los argumentos a las funciones por valor.

Esto significa que la función recibe una copia del valor y las modificaciones realizadas sobre el parámetro no cambian la variable original.

```php
<?php

function duplicarNumero($numero) {

    $numero = $numero * 2;

    echo "Dentro de la función: $numero <br>";

}

$valor = 10;

duplicarNumero($valor);

echo "Fuera de la función: $valor";

```

El resultado será:

```text
Dentro de la función: 20
Fuera de la función: 10
```

### 6.4. Paso de parámetros por referencia

Si necesitamos modificar directamente la variable original, podemos utilizar el operador `&` en la definición del parámetro.

```php
<?php

function incrementarNumero(&$numero) {

    $numero++;

}

$valor = 10;

incrementarNumero($valor);

echo $valor;

```

El resultado será `11`.

La función modifica directamente la variable original.

El paso por referencia debe utilizarse cuando exista una necesidad concreta de modificar el valor recibido. En general, es preferible devolver un resultado mediante `return`.

## 7. Funciones predefinidas de PHP

PHP incorpora una gran cantidad de funciones que permiten realizar operaciones habituales sin necesidad de programarlas desde cero.

Estas funciones se denominan funciones predefinidas o funciones internas.

Podemos utilizarlas directamente desde nuestros programas.

### 7.1. Funciones matemáticas

| Función | Descripción | Ejemplo |
|---|---|---|
| `abs()` | Valor absoluto | `abs(-15)` |
| `round()` | Redondea un número | `round(4.678, 2)` |
| `ceil()` | Redondea hacia arriba | `ceil(4.2)` |
| `floor()` | Redondea hacia abajo | `floor(4.8)` |
| `max()` | Devuelve el valor máximo | `max(5, 8, 2)` |
| `min()` | Devuelve el valor mínimo | `min(5, 8, 2)` |
| `sqrt()` | Calcula la raíz cuadrada | `sqrt(25)` |
| `pow()` | Calcula una potencia | `pow(2, 3)` |

Ejemplo:

```php
<?php

$numero = -25;

echo abs($numero);

echo "<br>";

echo round(12.567, 2);

echo "<br>";

echo sqrt(144);

```

### 7.2. Funciones para cadenas de texto

| Función | Descripción |
|---|---|
| `strlen()` | Devuelve la longitud en bytes |
| `strtoupper()` | Convierte a mayúsculas |
| `strtolower()` | Convierte a minúsculas |
| `trim()` | Elimina espacios al principio y al final |
| `str_replace()` | Sustituye una parte del texto |
| `strpos()` | Busca una cadena dentro de otra |
| `substr()` | Extrae una parte de una cadena |
| `ucfirst()` | Convierte en mayúscula la primera letra |

Ejemplo:

```php
<?php

$texto = "   programacion web con php   ";

$texto = trim($texto);

$texto = strtoupper($texto);

echo $texto;

```

Resultado:

```text
PROGRAMACION WEB CON PHP
```

Para trabajar correctamente con caracteres UTF-8, como las letras acentuadas, podemos utilizar funciones de la extensión `mbstring`, por ejemplo `mb_strlen()`.

### 7.3. Funciones para arrays

| Función | Descripción |
|---|---|
| `count()` | Cuenta los elementos |
| `array_push()` | Añade elementos al final |
| `array_pop()` | Elimina el último elemento |
| `array_merge()` | Combina arrays |
| `array_keys()` | Devuelve las claves |
| `array_values()` | Devuelve los valores |
| `in_array()` | Comprueba si existe un valor |
| `sort()` | Ordena un array |
| `array_reverse()` | Invierte el orden |

Ejemplo:

```php
<?php

$numeros = [10, 20, 30];

array_push($numeros, 40);

echo count($numeros);

echo "<br>";

var_dump($numeros);

```

### 7.4. Funciones para fechas y horas

PHP incorpora funciones para consultar y manipular fechas.

| Función | Descripción |
|---|---|
| `date()` | Formatea una fecha |
| `time()` | Devuelve la marca de tiempo actual |
| `strtotime()` | Convierte una fecha textual en marca de tiempo |
| `checkdate()` | Comprueba si una fecha es válida |

Ejemplo:

```php
<?php

echo date("d/m/Y");

echo "<br>";

echo date("H:i:s");

```

Podemos establecer la zona horaria del programa mediante `date_default_timezone_set()`.

```php
<?php

date_default_timezone_set("Europe/Madrid");

echo date("d/m/Y H:i:s");

```

### 7.5. Funciones para comprobar variables

| Función | Descripción |
|---|---|
| `isset()` | Comprueba si una variable está definida y no es `null` |
| `empty()` | Comprueba si una variable está vacía según las reglas de PHP |
| `is_string()` | Comprueba si es una cadena |
| `is_int()` | Comprueba si es un entero |
| `is_float()` | Comprueba si es un decimal |
| `is_array()` | Comprueba si es un array |
| `is_numeric()` | Comprueba si un valor es numérico |

Ejemplo:

```php
<?php

$edad = 25;

if (is_int($edad)) {

    echo "La edad es un número entero";

}

```

## 8. Organización y reutilización de funciones en diferentes archivos

En una aplicación web es habitual utilizar muchas funciones. Para mantener el código organizado, podemos guardar las funciones en archivos independientes y utilizarlas desde otros documentos PHP.

PHP dispone de varias instrucciones para incorporar archivos externos.

### 8.1. Instrucción include

`include` permite incorporar el contenido de otro archivo PHP.

Si el archivo no existe o no puede cargarse, PHP genera una advertencia y continúa la ejecución del programa.

Ejemplo:

Archivo `mensajes.php`:

```php
<?php

function mostrarBienvenida() {

    echo "Bienvenido a nuestra aplicación";

}

```

Archivo `inicio.php`:

```php
<?php

include "mensajes.php";

mostrarBienvenida();

```

Cuando se ejecuta `inicio.php`, PHP incorpora el código de `mensajes.php` y puede utilizar la función definida en él.

### 8.2. Instrucción require

`require` también permite incorporar archivos externos.

La diferencia principal es que, si el archivo no puede cargarse, PHP genera un error y detiene la ejecución del programa.

```php
<?php

require "configuracion.php";

```

Es recomendable utilizar `require` cuando el archivo sea imprescindible para que la aplicación funcione.

Por ejemplo:

- Archivo de configuración.
- Archivo con funciones esenciales.
- Archivo de conexión a una base de datos.

### 8.3. Instrucciones include_once y require_once

Estas instrucciones evitan que un mismo archivo se incorpore varias veces durante una ejecución.

```php
<?php

require_once "funciones.php";

```

Es especialmente útil cuando diferentes archivos incorporan dependencias comunes.

### 8.4. Organización de un proyecto PHP

Podemos organizar una aplicación mediante diferentes directorios:

```text
/var/www/html/
│
├── index.php
│
├── paginas/
│   ├── contacto.php
│   └── informacion.php
│
├── includes/
│   ├── funciones.php
│   ├── cabecera.php
│   └── pie.php
│
└── css/
    └── estilos.css
```

En `includes/funciones.php` podemos definir las funciones que se utilizarán en diferentes documentos.

Por ejemplo:

```php
<?php

function calcularMedia($nota1, $nota2, $nota3) {

    return ($nota1 + $nota2 + $nota3) / 3;

}

function convertirCelsiusAFahrenheit($celsius) {

    return ($celsius * 9 / 5) + 32;

}

```

Desde `index.php` podemos utilizar esas funciones:

```php
<?php

require_once __DIR__ . "/includes/funciones.php";

$media = calcularMedia(7, 8, 9);

$temperatura = convertirCelsiusAFahrenheit(25);

echo "Media: " . round($media, 2) . "<br>";

echo "Temperatura: $temperatura ºF";

```

La constante mágica `__DIR__` devuelve el directorio del archivo actual y permite construir rutas de inclusión más fiables.

### 8.5. Buenas prácticas de organización

- Agrupar las funciones relacionadas en archivos independientes.
- Utilizar nombres descriptivos.
- Evitar duplicar definiciones.
- Utilizar `require_once` cuando sea necesario.
- Separar las funciones de la presentación HTML.
- No incluir archivos mediante rutas proporcionadas directamente por usuarios.
- Mantener los archivos internos fuera del acceso público cuando sea posible.

## 9. Aplicación práctica en Ubuntu Server con Apache y PHP

Vamos a desarrollar un pequeño conjunto de funciones y comprobar su funcionamiento utilizando el entorno instalado durante la UP1.

Los archivos PHP se guardarán en el directorio habitual de publicación de Apache:

```text
/var/www/html/
```

### 9.1. Comprobar el entorno

Comprobamos la versión de PHP:

```bash
php -v
```

Comprobamos que Apache está funcionando:

```bash
sudo systemctl status apache2
```

Si el servicio está detenido:

```bash
sudo systemctl start apache2
```

### 9.2. Crear el archivo de funciones

Creamos un directorio para almacenar las funciones:

```bash
sudo mkdir -p /var/www/html/includes
```

Creamos el archivo:

```bash
sudo nano /var/www/html/includes/funciones.php
```

Introducimos el siguiente código:

```php
<?php

function calcularMedia($nota1, $nota2, $nota3): float {

    return ($nota1 + $nota2 + $nota3) / 3;

}

function convertirCelsiusAFahrenheit($celsius): float {

    return ($celsius * 9 / 5) + 32;

}

function calcularAreaCirculo($radio): float {

    return pi() * ($radio ** 2);

}

function obtenerClasificacion($nota): string {

    if ($nota >= 9) {

        return "Sobresaliente";

    } elseif ($nota >= 7) {

        return "Notable";

    } elseif ($nota >= 5) {

        return "Aprobado";

    } else {

        return "Suspenso";

    }

}

```

### 9.3. Crear el documento principal

Creamos el archivo:

```bash
sudo nano /var/www/html/funciones.php
```

Introducimos:

```php
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Funciones PHP</title>
</head>
<body>

    <h1>Ejemplos de funciones PHP</h1>

    <?php

    require_once __DIR__ . "/includes/funciones.php";

    $media = calcularMedia(7, 8, 9);

    $temperatura = convertirCelsiusAFahrenheit(25);

    $area = calcularAreaCirculo(5);

    $nota = 8;

    $clasificacion = obtenerClasificacion($nota);

    echo "<h2>Media de calificaciones</h2>";
    echo "La media es: " . round($media, 2);

    echo "<h2>Conversión de temperatura</h2>";
    echo "25 ºC equivalen a $temperatura ºF";

    echo "<h2>Área de un círculo</h2>";
    echo "El área es: " . round($area, 2);

    echo "<h2>Clasificación académica</h2>";
    echo "La nota $nota corresponde a: $clasificacion";

    ?>

</body>
</html>
```

### 9.4. Acceder desde el navegador

Desde un equipo con acceso al servidor, introducimos:

```text
http://DIRECCION_IP_DEL_SERVIDOR/funciones.php
```

Sustituimos `DIRECCION_IP_DEL_SERVIDOR` por la dirección IP real del servidor Ubuntu.

Apache ejecutará el archivo PHP y mostrará los resultados generados por las funciones.

### 9.5. Comprobar errores de sintaxis

Podemos comprobar los archivos desde el terminal:

```bash
php -l /var/www/html/funciones.php
```

También podemos comprobar el archivo que contiene las funciones:

```bash
php -l /var/www/html/includes/funciones.php
```

Si no hay errores, PHP indicará que no se han detectado errores de sintaxis.

Para consultar los errores registrados por Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

### 9.6. Buenas prácticas de seguridad

Al trabajar con funciones PHP debemos tener en cuenta:

- Validar los datos recibidos antes de utilizarlos.
- No confiar en que los argumentos siempre contienen valores correctos.
- Evitar utilizar `eval()` para ejecutar código generado dinámicamente.
- No incluir archivos utilizando rutas proporcionadas directamente por usuarios.
- No mostrar mensajes internos de errores en aplicaciones públicas.
- Utilizar `htmlspecialchars()` cuando se muestre en HTML información textual que pueda contener datos no confiables.
- Comprobar que las funciones realizan las operaciones para las que han sido diseñadas.
- Evitar que una función dependa innecesariamente de variables globales.

## 10. Actividades propuestas

Las siguientes actividades permitirán practicar la definición y utilización de funciones en PHP utilizando Ubuntu Server y Apache.

Todos los ejercicios se realizarán mediante archivos `.php` independientes, sin desarrollar una aplicación completa.

### Actividad 1. Función de bienvenida

Crea un archivo `actividad1.php`.

Define una función llamada `mostrarBienvenida()` que muestre un mensaje de bienvenida al módulo de Implantación de Aplicaciones Web.

Llama a la función desde el programa principal.

A continuación, modifica la función para que muestre también el nombre del ciclo formativo.

### Actividad 2. Función para calcular una suma

Crea un archivo `actividad2.php`.

Define una función llamada `calcularSuma()` que reciba dos números como parámetros y devuelva el resultado de sumarlos.

Realiza las siguientes pruebas:

- Suma de 10 y 20.
- Suma de 150 y 350.
- Suma de dos números decimales.

Muestra los resultados mediante `echo`.

### Actividad 3. Función para calcular una media

Crea un archivo `actividad3.php`.

Define una función llamada `calcularMedia()` que reciba tres calificaciones y devuelva su media aritmética.

Realiza varias llamadas utilizando diferentes valores.

Almacena el resultado en una variable y muestra la media con dos decimales.

### Actividad 4. Función para convertir temperaturas

Crea un archivo `actividad4.php`.

Define dos funciones:

- `celsiusAFahrenheit()`: convierte grados Celsius a Fahrenheit.
- `fahrenheitACelsius()`: convierte grados Fahrenheit a Celsius.

Utiliza las siguientes fórmulas:

- Fahrenheit = (Celsius × 9 / 5) + 32.
- Celsius = (Fahrenheit - 32) × 5 / 9.

Prueba ambas funciones con diferentes temperaturas.

### Actividad 5. Función para calcular áreas

Crea un archivo `actividad5.php`.

Define tres funciones:

- `calcularAreaCuadrado()`: recibe el lado y devuelve el área.
- `calcularAreaRectangulo()`: recibe la base y la altura.
- `calcularAreaCirculo()`: recibe el radio y utiliza la constante matemática pi.

Todas las funciones deberán devolver el resultado mediante `return`.

### Actividad 6. Función para clasificar calificaciones

Crea un archivo `actividad6.php`.

Define una función llamada `clasificarNota()` que reciba una calificación y devuelva su clasificación:

- Menos de 5: suspenso.
- Desde 5 hasta menos de 7: aprobado.
- Desde 7 hasta menos de 9: notable.
- Desde 9 hasta 10: sobresaliente.

Realiza diferentes llamadas a la función y comprueba todos los resultados posibles.

Incluye una comprobación para evitar calificaciones inferiores a 0 o superiores a 10.

### Actividad 7. Funciones para trabajar con cadenas

Crea un archivo `actividad7.php`.

Define las siguientes funciones:

- `convertirMayusculas()`: recibe una cadena y devuelve su contenido en mayúsculas.
- `convertirMinusculas()`: recibe una cadena y devuelve su contenido en minúsculas.
- `limpiarTexto()`: elimina los espacios iniciales y finales.
- `contarCaracteres()`: devuelve la longitud de una cadena.

Utiliza diferentes cadenas de texto para comprobar su funcionamiento.

Ten en cuenta que `strlen()` mide bytes. Si trabajas con caracteres UTF-8, utiliza `mb_strlen()` cuando esté disponible la extensión correspondiente.

### Actividad 8. Función para analizar arrays

Crea un archivo `actividad8.php`.

Define las siguientes funciones:

- `obtenerNumeroElementos()`: recibe un array y devuelve el número de elementos.
- `obtenerValorMaximo()`: recibe un array numérico y devuelve el valor máximo.
- `obtenerValorMinimo()`: recibe un array numérico y devuelve el valor mínimo.
- `calcularMediaArray()`: recibe un array numérico y devuelve su media.

Utiliza un array con al menos diez números y comprueba los resultados.

Debes tener en cuenta que las funciones que calculan máximos, mínimos y medias necesitan recibir arrays no vacíos.

### Actividad 9. Biblioteca de funciones

Crea un directorio llamado `includes` y dentro un archivo `operaciones.php`.

Define en ese archivo cinco funciones relacionadas con operaciones matemáticas:

- Suma.
- Resta.
- Multiplicación.
- División.
- Potencia.

Crea un segundo archivo llamado `actividad9.php`.

Incluye `operaciones.php` mediante `require_once` y utiliza todas las funciones desde el segundo archivo.

En la operación de división, comprueba que el divisor no sea cero y gestiona correctamente esa situación.

### Actividad 10. Desarrollo de una biblioteca de funciones reutilizables

Crea un pequeño proyecto PHP organizado en diferentes archivos.

Estructura propuesta:

```text
/var/www/html/actividad10/
│
├── index.php
│
└── includes/
    ├── matematicas.php
    ├── texto.php
    └── fechas.php
```

En cada archivo define funciones relacionadas con su temática.

**Archivo matematicas.php:**

- Función para calcular una media.
- Función para calcular una potencia.
- Función para calcular el área de un círculo.

**Archivo texto.php:**

- Función para convertir texto a mayúsculas.
- Función para eliminar espacios iniciales y finales.
- Función para contar caracteres.

**Archivo fechas.php:**

- Función para obtener la fecha actual.
- Función para obtener la hora actual.
- Función para mostrar una fecha con formato `día/mes/año`.

En `index.php`:

1. Incluye los tres archivos mediante `require_once`.
2. Llama a todas las funciones.
3. Utiliza diferentes argumentos.
4. Almacena los resultados en variables.
5. Muestra los resultados mediante HTML.

**Entrega de las actividades:**

El alumnado entregará un documento PDF que incluya:

1. El enunciado de cada actividad.
2. El código PHP desarrollado.
3. Capturas de pantalla del código ejecutado.
4. Capturas de los resultados obtenidos en el navegador.
5. Una explicación técnica de las funciones definidas.
6. Los parámetros utilizados y los valores devueltos.
7. La explicación de los archivos externos incluidos.
8. Los errores encontrados y la solución aplicada.

Las capturas deberán ser legibles, estar centradas y acompañadas de una descripción técnica.

Se valorará especialmente que el alumnado sea capaz de definir funciones reutilizables, utilizar correctamente parámetros y valores de retorno, organizar el código en diferentes archivos y comprobar que las funciones realizan correctamente las operaciones previstas.
