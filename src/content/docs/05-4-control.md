---
title: 🚀 UP5.4. Estructuras de control en PHP - CE5.d)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| d) Se han utilizado estructuras de control del lenguaje. | Práctico | 15 % |

<!--

**⚠️⚠️ Guarden los móviles, cierren las ventanas del navegador que os distraigan y abróchense los cinturones, porque lo que vamos a ver en esta unidad es el ABC del PHP. Si esta UP no la entendéis, dad por suspendidos los RA5 y RA6 ⚠️⚠️.**

### 1. Introducción
Las estructuras de control permiten modificar el orden de ejecución de las instrucciones de un programa. Gracias a ellas, PHP puede tomar decisiones, repetir operaciones y ejecutar diferentes bloques de código dependiendo de determinadas condiciones.

Hasta ahora hemos trabajado con los elementos básicos del lenguaje PHP:

- Variables y constantes.
- Tipos de datos.
- Operadores aritméticos y lógicos.
- Cadenas de texto.
- Arrays.
- Expresiones.

Estos elementos permiten almacenar y manipular información, pero las aplicaciones necesitan realizar operaciones diferentes dependiendo de los datos recibidos o de las circunstancias en las que se ejecutan.

Por ejemplo, una aplicación puede necesitar:

- Comprobar si una persona es mayor de edad.
- Determinar si una calificación corresponde a un aprobado o suspenso.
- Mostrar un mensaje dependiendo del estado de un servicio.
- Repetir una operación un número determinado de veces.
- Recorrer todos los elementos de un array.
- Finalizar una repetición cuando se cumple una condición.

PHP dispone de diferentes estructuras de control para realizar estas operaciones.

Podemos clasificarlas en tres grandes grupos:

| Tipo | Estructuras | Finalidad |
|---|---|---|
| Condicionales | `if`, `elseif`, `else`, `switch`, `match` | Tomar decisiones |
| Repetitivas | `while`, `do...while`, `for`, `foreach` | Repetir instrucciones |
| Control de ejecución | `break`, `continue`, `return` | Modificar o finalizar la ejecución |

En esta unidad aprenderemos a utilizar estas estructuras mediante ejemplos independientes y prácticos, ejecutados en PHP sobre Ubuntu Server con Apache.

## 2. Expresiones y condiciones en PHP

Antes de estudiar las estructuras condicionales, es necesario comprender cómo se construyen las condiciones que utilizan.

Una condición es una expresión cuyo resultado es un valor lógico: `true` o `false`.

### 2.1. Operadores de comparación

Los operadores de comparación permiten comparar dos valores.

| Operador | Significado | Ejemplo |
|---|---|---|
| `==` | Igualdad de valores | `$a == $b` |
| `===` | Igualdad de valor y tipo | `$a === $b` |
| `!=` | Diferente | `$a != $b` |
| `!==` | Diferente valor o tipo | `$a !== $b` |
| `>` | Mayor que | `$a > $b` |
| `<` | Menor que | `$a < $b` |
| `>=` | Mayor o igual que | `$a >= $b` |
| `<=` | Menor o igual que | `$a <= $b` |

Ejemplo:

```php
<?php

$edad = 20;

var_dump($edad >= 18);
var_dump($edad === 20);

```

Ambas expresiones devuelven `true`.

Es importante diferenciar entre `==` y `===`:

```php
<?php

$numero = 10;
$texto = "10";

var_dump($numero == $texto);
var_dump($numero === $texto);

```

El primer resultado será `true`, porque PHP considera equivalentes los valores.

El segundo será `false`, porque las variables tienen tipos diferentes.

Es recomendable utilizar comparaciones estrictas cuando necesitamos evitar conversiones automáticas de tipos.

### 2.2. Operadores lógicos

Los operadores lógicos permiten combinar varias condiciones.

| Operador | Nombre | Descripción |
|---|---|---|
| `&&` | AND | Ambas condiciones deben cumplirse |
| `||` | OR | Debe cumplirse al menos una condición |
| `!` | NOT | Invierte el resultado de una condición |

Ejemplo utilizando AND:

```php
<?php

$edad = 25;
$tiene_carnet = true;

$puede_conducir = ($edad >= 18) && ($tiene_carnet === true);

var_dump($puede_conducir);

```

El resultado será `true`, porque se cumplen las dos condiciones.

Ejemplo utilizando OR:

```php
<?php

$es_estudiante = true;
$es_profesor = false;

$tiene_acceso = ($es_estudiante === true) || ($es_profesor === true);

var_dump($tiene_acceso);

```

El resultado será `true`, porque al menos una condición se cumple.

Ejemplo utilizando NOT:

```php
<?php

$servidor_activo = false;

var_dump(!$servidor_activo);

```

El resultado será `true`, porque el operador `!` invierte el valor lógico.

### 2.3. Agrupación de condiciones

Los paréntesis permiten agrupar expresiones y controlar el orden en el que se evalúan.

```php
<?php

$edad = 22;
$autorizacion = true;
$es_menor_acompanado = false;

$acceso = ($edad >= 18 && $autorizacion) || $es_menor_acompanado;

var_dump($acceso);

```

En este caso, el acceso se permite si la persona es mayor de edad y está autorizada, o si es menor y está acompañada.

## 3. Estructuras condicionales: if, elseif y else

La estructura `if` permite ejecutar un bloque de instrucciones cuando se cumple una condición.

Es una de las estructuras de control más utilizadas en programación.

### 3.1. Estructura if

**Sintaxis:**

```php
if (condicion) {
    // Instrucciones que se ejecutan si la condición es verdadera
}
```

Ejemplo:

```php
<?php

$temperatura = 35;

if ($temperatura > 30) {

    echo "Temperatura elevada";

}

```

Como la temperatura es superior a 30, PHP ejecutará la instrucción `echo`.

Si la condición no se cumple, el bloque no se ejecuta.

### 3.2. Estructura if...else

La estructura `else` permite establecer un bloque alternativo cuando la condición del `if` es falsa.

**Sintaxis:**

```php
if (condicion) {

    // Instrucciones si se cumple la condición

} else {

    // Instrucciones si no se cumple

}
```

Ejemplo:

```php
<?php

$edad = 16;

if ($edad >= 18) {

    echo "Mayor de edad";

} else {

    echo "Menor de edad";

}

```

En este caso, como la edad es inferior a 18, se ejecutará el bloque `else`.

### 3.3. Estructura if...elseif...else

Cuando existen varias posibilidades, podemos utilizar `elseif` para evaluar diferentes condiciones.

**Sintaxis:**

```php
if (condicion1) {

    // Primer bloque

} elseif (condicion2) {

    // Segundo bloque

} elseif (condicion3) {

    // Tercer bloque

} else {

    // Bloque alternativo

}
```

Ejemplo:

```php
<?php

$nota = 8;

if ($nota >= 9) {

    echo "Sobresaliente";

} elseif ($nota >= 7) {

    echo "Notable";

} elseif ($nota >= 5) {

    echo "Aprobado";

} else {

    echo "Suspenso";

}

```

PHP evalúa las condiciones de arriba hacia abajo. Cuando encuentra la primera condición verdadera, ejecuta su bloque y omite los siguientes.

Por este motivo, es importante ordenar correctamente las condiciones.

### 3.4. Condiciones anidadas

Una estructura condicional puede contener otra estructura `if` en su interior.

```php
<?php

$edad = 22;
$documentacion = true;

if ($edad >= 18) {

    if ($documentacion === true) {

        echo "Acceso permitido";

    } else {

        echo "Falta documentación";

    }

} else {

    echo "Edad insuficiente";

}

```

Las estructuras anidadas permiten realizar comprobaciones más complejas, aunque es recomendable no abusar de ellas para mantener el código legible.

## 4. Estructuras de selección: switch y match

Cuando necesitamos comparar una variable con diferentes valores concretos, podemos utilizar `switch` o `match`.

### 4.1. Estructura switch

La estructura `switch` permite seleccionar un bloque de instrucciones dependiendo del valor de una expresión.

**Sintaxis:**

```php
switch ($variable) {

    case valor1:
        // Instrucciones
        break;

    case valor2:
        // Instrucciones
        break;

    default:
        // Instrucciones si no coincide ningún caso

}
```

Ejemplo:

```php
<?php

$dia = 3;

switch ($dia) {

    case 1:
        echo "Lunes";
        break;

    case 2:
        echo "Martes";
        break;

    case 3:
        echo "Miércoles";
        break;

    case 4:
        echo "Jueves";
        break;

    case 5:
        echo "Viernes";
        break;

    default:
        echo "Día no válido";

}

```

El programa mostrará `Miércoles`.

La instrucción `break` finaliza la ejecución del bloque `switch` cuando se encuentra una coincidencia.

Si se omite, PHP puede continuar ejecutando las instrucciones de los siguientes casos. Este comportamiento se conoce como *fall-through*.

### 4.2. Agrupación de casos

Es posible agrupar varios valores para ejecutar las mismas instrucciones.

```php
<?php

$dia = 7;

switch ($dia) {

    case 6:
    case 7:
        echo "Fin de semana";
        break;

    default:
        echo "Día laborable";

}

```

En este ejemplo, los valores 6 y 7 producen el mismo resultado.

### 4.3. Utilización de default

La opción `default` se ejecuta cuando ningún caso coincide con el valor evaluado.

No es obligatoria, pero resulta recomendable cuando necesitamos contemplar valores no previstos.

### 4.4. Expresión match

A partir de PHP 8 se dispone de `match`, una expresión que permite obtener un resultado dependiendo de una coincidencia.

```php
<?php

$codigo = 404;

$mensaje = match ($codigo) {

    200 => "Petición correcta",
    301 => "Redirección permanente",
    403 => "Acceso prohibido",
    404 => "Recurso no encontrado",
    500 => "Error interno del servidor",

    default => "Código desconocido"

};

echo $mensaje;

```

En este caso, el resultado será `Recurso no encontrado`.

### 4.5. Diferencias entre switch y match

| Característica | switch | match |
|---|---|---|
| Disponible desde | Versiones antiguas de PHP | PHP 8 |
| Comparación | No estricta en los casos habituales | Estricta |
| Devuelve un valor | No directamente | Sí |
| Necesita break | Habitualmente sí | No |
| Opción default | Opcional | Opcional |
| Uso | Ejecutar diferentes bloques | Obtener un valor según una coincidencia |

`match` es especialmente útil cuando queremos asignar un valor a una variable dependiendo de diferentes posibilidades.

## 5. Estructuras repetitivas: while y do...while

Las estructuras repetitivas permiten ejecutar un bloque de instrucciones varias veces.

Se utilizan cuando necesitamos realizar una operación de manera reiterada.

### 5.1. Estructura while

La estructura `while` repite un bloque de código mientras una condición sea verdadera.

**Sintaxis:**

```php
while (condicion) {

    // Instrucciones que se repiten

}
```

Ejemplo:

```php
<?php

$contador = 1;

while ($contador <= 5) {

    echo "Número: $contador <br>";

    $contador++;

}

```

El resultado será:

```text
Número: 1
Número: 2
Número: 3
Número: 4
Número: 5
```

En cada repetición se comprueba si el contador es inferior o igual a 5.

La instrucción `$contador++` incrementa su valor en una unidad.

**Importante:** si la variable utilizada en la condición no cambia y la condición siempre es verdadera, podemos generar un bucle infinito.

### 5.2. Estructura do...while

La estructura `do...while` es similar a `while`, pero comprueba la condición después de ejecutar las instrucciones.

**Sintaxis:**

```php
do {

    // Instrucciones que se ejecutan

} while (condicion);
```

Ejemplo:

```php
<?php

$numero = 10;

do {

    echo "Número: $numero";

    $numero++;

} while ($numero <= 5);

```

Aunque la condición no se cumple inicialmente, el mensaje se muestra una vez.

### 5.3. Diferencias entre while y do...while

| Característica | while | do...while |
|---|---|---|
| Comprobación de la condición | Antes de ejecutar | Después de ejecutar |
| Puede no ejecutarse | Sí | No |
| Ejecución mínima | 0 veces | 1 vez |
| Uso habitual | Repeticiones condicionadas | Cuando debe ejecutarse al menos una vez |

### 5.4. Ejemplo práctico: cuenta atrás

```php
<?php

$contador = 10;

while ($contador >= 0) {

    echo "$contador <br>";

    $contador--;

}

echo "Fin de la cuenta atrás";

```

Este ejemplo realiza una cuenta atrás desde 10 hasta 0.

## 6. Estructura repetitiva for

La estructura `for` permite repetir instrucciones cuando conocemos el número de iteraciones o podemos establecer una variable de control.

**Sintaxis:**

```php
for (inicializacion; condicion; incremento) {

    // Instrucciones que se repiten

}
```

La estructura `for` contiene tres elementos:

1. **Inicialización:** establece el valor inicial de la variable de control.
2. **Condición:** determina si se debe continuar ejecutando el bucle.
3. **Incremento:** modifica la variable de control después de cada repetición.

### 6.1. Ejemplo básico

```php
<?php

for ($i = 1; $i <= 5; $i++) {

    echo "Iteración número $i <br>";

}

```

El resultado mostrará cinco líneas.

El funcionamiento es el siguiente:

- Se inicializa `$i` con el valor 1.
- Se comprueba si `$i` es menor o igual a 5.
- Se ejecuta el bloque de instrucciones.
- Se incrementa `$i`.
- Se vuelve a comprobar la condición.

El proceso termina cuando la condición deja de cumplirse.

### 6.2. Incrementos diferentes

El incremento no tiene por qué ser siempre de una unidad.

```php
<?php

for ($i = 0; $i <= 20; $i += 5) {

    echo "$i <br>";

}

```

El resultado será:

```text
0
5
10
15
20
```

### 6.3. Decrementos

También podemos utilizar un contador descendente.

```php
<?php

for ($i = 10; $i >= 0; $i--) {

    echo "$i <br>";

}

```

### 6.4. Bucles anidados

Un bucle puede contener otro bucle en su interior.

```php
<?php

for ($fila = 1; $fila <= 3; $fila++) {

    for ($columna = 1; $columna <= 4; $columna++) {

        echo "Fila $fila - Columna $columna <br>";

    }

}

```

En este ejemplo se generan doce posiciones, organizadas en tres filas y cuatro columnas.

Los bucles anidados son útiles para trabajar con matrices, tablas y datos organizados en filas y columnas.

## 7. Recorrido de arrays mediante foreach

La estructura `foreach` permite recorrer los elementos de un array sin necesidad de gestionar manualmente sus posiciones.

Es especialmente útil cuando trabajamos con colecciones de datos.

### 7.1. Recorrer arrays indexados

```php
<?php

$ciudades = [
    "Valencia",
    "Madrid",
    "Sevilla",
    "Barcelona",
    "Bilbao"
];

foreach ($ciudades as $ciudad) {

    echo "$ciudad <br>";

}

```

En cada iteración, la variable `$ciudad` recibe el siguiente elemento del array.

No necesitamos conocer previamente cuántos elementos contiene.

### 7.2. Recorrer arrays asociativos

También podemos obtener simultáneamente la clave y el valor de cada elemento.

```php
<?php

$usuario = [
    "nombre" => "Ana",
    "edad" => 24,
    "ciudad" => "Valencia",
    "perfil" => "Administrador"
];

foreach ($usuario as $clave => $valor) {

    echo "$clave: $valor <br>";

}

```

En cada repetición:

- `$clave` contiene el nombre de la propiedad.
- `$valor` contiene el dato asociado.

### 7.3. Recorrer arrays multidimensionales

Podemos utilizar `foreach` para recorrer arrays que contienen otros arrays.

```php
<?php

$alumnos = [

    [
        "nombre" => "Ana",
        "nota" => 8
    ],

    [
        "nombre" => "Carlos",
        "nota" => 6
    ],

    [
        "nombre" => "Lucía",
        "nota" => 9
    ]

];

foreach ($alumnos as $alumno) {

    echo "Alumno: " . $alumno["nombre"] . "<br>";

    echo "Nota: " . $alumno["nota"] . "<br>";

}

```

Esta estructura resulta muy útil para mostrar información organizada en registros.

### 7.4. Modificación de valores durante el recorrido

Por defecto, la variable que recibe cada elemento contiene una copia de su valor.

Si necesitamos modificar directamente los elementos del array, podemos utilizar referencias mediante `&`.

```php
<?php

$numeros = [1, 2, 3, 4];

foreach ($numeros as &$numero) {

    $numero = $numero * 2;

}

unset($numero);

var_dump($numeros);

```

El resultado será un array con los valores `[2, 4, 6, 8]`.

Después de utilizar una referencia en `foreach`, es recomendable eliminarla con `unset()` para evitar modificaciones accidentales posteriores.

## 8. Control de la ejecución: break y continue

PHP dispone de instrucciones que permiten modificar el comportamiento de los bucles y de las estructuras de selección.

Las más utilizadas son `break` y `continue`.

### 8.1. Instrucción break

La instrucción `break` permite finalizar inmediatamente un bucle o una estructura `switch`.

Ejemplo:

```php
<?php

for ($i = 1; $i <= 10; $i++) {

    if ($i === 6) {

        break;

    }

    echo "$i <br>";

}

```

La ejecución termina cuando `$i` alcanza el valor 6.

El resultado mostrará los números del 1 al 5.

### 8.2. Instrucción continue

La instrucción `continue` omite el resto de instrucciones de la iteración actual y pasa a la siguiente.

Ejemplo:

```php
<?php

for ($i = 1; $i <= 5; $i++) {

    if ($i === 3) {

        continue;

    }

    echo "$i <br>";

}

```

El resultado será:

```text
1
2
4
5
```

El número 3 no se muestra porque esa iteración se ha omitido.

### 8.3. Diferencias entre break y continue

| Instrucción | Comportamiento |
|---|---|
| `break` | Finaliza el bucle o estructura |
| `continue` | Omite la iteración actual |
 
### 8.4. Utilización en bucles anidados

Cuando existen bucles dentro de otros bucles, `break` y `continue` actúan por defecto sobre el nivel más interno.

PHP permite indicar el número de niveles que queremos abandonar.

```php
<?php

for ($fila = 1; $fila <= 3; $fila++) {

    for ($columna = 1; $columna <= 4; $columna++) {

        if ($fila === 2 && $columna === 3) {

            break 2;

        }

        echo "Fila $fila - Columna $columna <br>";

    }

}

```

La instrucción `break 2` finaliza los dos bucles.

Esta posibilidad resulta útil, aunque conviene utilizarla con moderación para mantener la claridad del programa.

## 9. Aplicación práctica en Ubuntu Server con Apache y PHP

Vamos a trabajar con las estructuras de control utilizando el entorno instalado durante la UP1.

Los archivos PHP se guardarán en el directorio habitual de publicación de Apache:

```text
/var/www/html/
```

### 9.1. Comprobar la instalación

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

### 9.2. Crear un archivo PHP

Creamos un archivo llamado `estructuras.php`:

```bash
sudo nano /var/www/html/estructuras.php
```

Introducimos el siguiente contenido:

```php
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Estructuras de control PHP</title>
</head>
<body>

    <h1>Ejemplos de estructuras de control</h1>

    <h2>Condicional if</h2>

    <?php

    $temperatura = 35;

    if ($temperatura > 30) {

        echo "Temperatura elevada";

    } else {

        echo "Temperatura moderada";

    }

    ?>

    <h2>Selección switch</h2>

    <?php

    $estado = 2;

    switch ($estado) {

        case 1:
            echo "Activo";
            break;

        case 2:
            echo "Pendiente";
            break;

        default:
            echo "Desconocido";

    }

    ?>

    <h2>Bucle for</h2>

    <?php

    for ($i = 1; $i <= 5; $i++) {

        echo "Número $i <br>";

    }

    ?>

    <h2>Recorrido foreach</h2>

    <?php

    $ciudades = ["Valencia", "Madrid", "Sevilla"];

    foreach ($ciudades as $ciudad) {

        echo "$ciudad <br>";

    }

    ?>

</body>
</html>
```

### 9.3. Acceder desde el navegador

Desde un equipo con acceso al servidor, introducimos:

```text
http://DIRECCION_IP_DEL_SERVIDOR/estructuras.php
```

Sustituimos `DIRECCION_IP_DEL_SERVIDOR` por la dirección IP real del servidor Ubuntu.

Apache ejecutará el archivo PHP y devolverá el documento HTML generado.

### 9.4. Comprobar errores de sintaxis

Podemos comprobar el archivo desde el terminal:

```bash
php -l /var/www/html/estructuras.php
```

Si no hay errores, PHP indicará que no se han detectado errores de sintaxis.

Para consultar los errores registrados por Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

### 9.5. Buenas prácticas

Al desarrollar aplicaciones PHP debemos tener en cuenta:

- Utilizar nombres de variables descriptivos.
- Indentar correctamente los bloques de código.
- Evitar bucles infinitos.
- Comprobar las condiciones antes de ejecutar operaciones.
- Utilizar comparaciones estrictas cuando sea necesario.
- Ordenar correctamente las condiciones de las estructuras `if`.
- Utilizar `foreach` cuando necesitemos recorrer arrays.
- Evitar repetir código innecesariamente.
- No abusar de los bucles anidados.
- Comprobar los errores antes de publicar una aplicación.
- No mostrar información técnica sensible en las páginas públicas.

## 10. Actividades propuestas

Las siguientes actividades permitirán practicar las estructuras de control de PHP en Ubuntu Server con Apache.

Todos los ejercicios se realizarán mediante archivos `.php` independientes, utilizando ejemplos variados.

### Actividad 1. Comprobación de mayoría de edad

Crea un archivo `actividad1.php`.

Declara una variable `$edad` y utiliza una estructura `if...else` para mostrar:

- "Mayor de edad" cuando la edad sea igual o superior a 18.
- "Menor de edad" cuando sea inferior a 18.

Realiza varias pruebas modificando el valor de la variable.

### Actividad 2. Clasificación de temperaturas

Crea un archivo `actividad2.php`.

Declara una variable `$temperatura` y utiliza `if`, `elseif` y `else` para clasificarla:

- Menos de 10 grados: temperatura baja.
- Desde 10 hasta menos de 20 grados: temperatura moderada.
- Desde 20 hasta 30 grados: temperatura alta.
- Más de 30 grados: temperatura muy alta.

Comprueba el funcionamiento con diferentes valores.

### Actividad 3. Selección de días de la semana

Crea un archivo `actividad3.php`.

Declara una variable `$dia` con un valor entre 1 y 7.

Utiliza `switch` para mostrar el nombre del día correspondiente.

Si el valor no está comprendido entre 1 y 7, muestra un mensaje de error.

### Actividad 4. Clasificación de códigos HTTP

Crea un archivo `actividad4.php`.

Declara una variable `$codigo` y utiliza `match` para mostrar el significado de los siguientes códigos:

- 200: petición correcta.
- 301: redirección permanente.
- 403: acceso prohibido.
- 404: recurso no encontrado.
- 500: error interno del servidor.

Incluye una opción `default` para los códigos no contemplados.

Este ejercicio requiere PHP 8 o superior.

### Actividad 5. Cuenta atrás

Crea un archivo `actividad5.php`.

Utiliza un bucle `while` para realizar una cuenta atrás desde 10 hasta 0.

Muestra cada número en una línea diferente y termina mostrando el mensaje "Fin de la cuenta atrás".

### Actividad 6. Tabla de multiplicar

Crea un archivo `actividad6.php`.

Declara una variable `$numero` y utiliza un bucle `for` para mostrar su tabla de multiplicar desde el 1 hasta el 10.

Ejemplo para el número 5:

```text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
...
5 x 10 = 50
```

### Actividad 7. Recorrido de un array

Crea un archivo `actividad7.php`.

Declara un array indexado con al menos ocho nombres de ciudades españolas.

Utiliza `foreach` para mostrar todas las ciudades en el navegador.

A continuación, crea un array asociativo con los nombres de tres personas y sus edades. Recorre el array mostrando cada nombre y su edad.

### Actividad 8. Tabla de coordenadas

Crea un archivo `actividad8.php`.

Utiliza dos bucles `for` anidados para generar una tabla de coordenadas con tres filas y cuatro columnas.

Cada posición deberá mostrar su número de fila y de columna.

El resultado deberá permitir identificar las doce posiciones generadas.

### Actividad 9. Control de repeticiones

Crea un archivo `actividad9.php`.

Utiliza un bucle `for` desde el 1 hasta el 20.

Aplica las siguientes condiciones:

- Si el número es múltiplo de 3, no debe mostrarse.
- Si el número es igual a 15, debe finalizarse el bucle.
- El resto de números deben mostrarse en el navegador.

Utiliza las instrucciones `continue` y `break`.

### Actividad 10. Estadísticas de calificaciones

Crea un archivo `actividad10.php`.

Declara un array multidimensional que contenga los datos de seis alumnos. Cada alumno tendrá un nombre y una calificación.

Utiliza `foreach` para recorrer el array y mostrar los datos de cada alumno.

Para cada calificación, utiliza estructuras condicionales para mostrar su clasificación:

- Menos de 5: suspenso.
- De 5 a menos de 7: aprobado.
- De 7 a menos de 9: notable.
- De 9 a 10: sobresaliente.

Además, utiliza un bucle para calcular la suma de todas las calificaciones y obtener la media del grupo.

**Entrega de las actividades:**

El alumnado entregará un documento PDF que incluya:

1. El enunciado de cada actividad.
2. El código PHP desarrollado.
3. Capturas de pantalla del código ejecutado.
4. Capturas de los resultados obtenidos en el navegador.
5. Una explicación técnica de las estructuras utilizadas.
6. Las pruebas realizadas con diferentes valores.
7. Los errores encontrados y la solución aplicada.

Las capturas deberán ser legibles, estar centradas y acompañadas de una descripción técnica. El documento deberá demostrar que el alumnado comprende cómo funcionan las estructuras de control y es capaz de utilizarlas correctamente en PHP.
