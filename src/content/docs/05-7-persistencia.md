---
title: 🚀 UP5.7. Persistencia de información mediante sesiones y cookies - CE5.g)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| g) Se han establecido y utilizado mecanismos para asegurar la persistencia de la información entre distintos documentos Web relacionados. | Teórico-práctico | 15 % |

### 1. Introducción
<!-- 


# UP5.7. Mecanismos para asegurar la persistencia de la información entre documentos web relacionados mediante PHP

## 1. Introducción a la persistencia de información en aplicaciones web

Cuando un usuario navega por una aplicación web, puede acceder a diferentes documentos y realizar distintas operaciones.

Por ejemplo, una aplicación puede estar formada por varias páginas:

- `inicio.php`: página principal.
- `preferencias.php`: configuración de las preferencias del usuario.
- `perfil.php`: información personal.
- `resumen.php`: resumen de los datos introducidos.
- `procesar.php`: documento encargado de procesar determinadas operaciones.

Uno de los problemas de las aplicaciones web es que el protocolo HTTP no conserva automáticamente la información entre distintas peticiones.

Esto significa que, cuando un usuario accede a otro documento PHP, el servidor no conoce necesariamente los datos que había introducido anteriormente.

### 1.1. El protocolo HTTP no mantiene el estado

HTTP es un protocolo sin estado (*stateless*).

Cada petición HTTP se procesa de manera independiente. El servidor no conserva automáticamente la información de una petición anterior para utilizarla en la siguiente.

Por ejemplo:

1. El usuario accede a `inicio.php`.
2. Introduce su nombre.
3. Envía el formulario a `perfil.php`.
4. Accede posteriormente a `resumen.php`.

Si no establecemos ningún mecanismo de persistencia, `resumen.php` no tendrá automáticamente acceso al nombre introducido anteriormente.

### 1.2. ¿Qué es la persistencia de información?

La persistencia consiste en conservar información para que pueda recuperarse y utilizarse posteriormente.

En las aplicaciones web podemos necesitar conservar:

- Datos introducidos en formularios.
- Preferencias de navegación.
- Información de una operación en curso.
- Datos de identificación del usuario.
- Elementos seleccionados.
- Información necesaria para continuar un proceso.

### 1.3. Mecanismos disponibles en PHP

PHP permite establecer diferentes mecanismos para conservar información entre documentos web:

| Mecanismo | Funcionamiento | Duración habitual |
|---|---|---|
| Parámetros GET | Transmiten datos mediante la URL | Una petición y las URL donde se incluyan |
| Formularios POST | Transmiten datos en el cuerpo de una petición | Una petición |
| Campos ocultos | Incluyen datos en formularios | Hasta que se envía el formulario |
| Cookies | Guardan pequeños datos en el navegador | Según su caducidad |
| Sesiones PHP | Conservan información en el servidor asociada a una sesión | Mientras la sesión siga vigente |
| Bases de datos | Almacenan información de forma persistente | Hasta que se modifique o elimine |

En esta unidad estudiaremos estos mecanismos y aprenderemos a utilizarlos desde diferentes documentos PHP.

## 2. Persistencia mediante parámetros GET

El método GET permite transmitir información entre documentos web utilizando parámetros incluidos en la URL.

Es uno de los mecanismos más sencillos para compartir información entre páginas.

### 2.1. Transmisión de información mediante GET

Podemos incluir parámetros en una dirección web utilizando el símbolo `?`.

Por ejemplo:

```text
http://servidor/destino.php?nombre=Ana&ciudad=Valencia
```

En este caso, estamos transmitiendo dos parámetros:

- `nombre`, cuyo valor es `Ana`.
- `ciudad`, cuyo valor es `Valencia`.

Los parámetros se separan mediante el carácter `&`.

### 2.2. Envío de información desde un documento PHP

Podemos crear un enlace desde `inicio.php` hacia `destino.php`:

```php
<?php

$nombre = "Ana";
$ciudad = "Valencia";

$url = "destino.php?nombre=" . urlencode($nombre);
$url .= "&ciudad=" . urlencode($ciudad);

?>

<a href="<?= htmlspecialchars($url, ENT_QUOTES, "UTF-8") ?>">
    Consultar información
</a>
```

La función `urlencode()` permite codificar los valores para que puedan transmitirse correctamente en una URL.

### 2.3. Recuperación de información en otro documento

En `destino.php` podemos recuperar los parámetros mediante `$_GET`.

```php
<?php

$nombre = $_GET["nombre"] ?? "";
$ciudad = $_GET["ciudad"] ?? "";

?>

<h1>Información recibida</h1>

<p>
    Nombre:
    <?= htmlspecialchars($nombre, ENT_QUOTES, "UTF-8") ?>
</p>

<p>
    Ciudad:
    <?= htmlspecialchars($ciudad, ENT_QUOTES, "UTF-8") ?>
</p>
```

La variable superglobal `$_GET` contiene los parámetros recibidos mediante el método GET.

### 2.4. Ventajas e inconvenientes

**Ventajas:**

- Es sencillo de implementar.
- Permite compartir información mediante enlaces.
- Las URL pueden guardarse en favoritos.
- Facilita la creación de páginas de consulta y filtros.

**Inconvenientes:**

- Los datos aparecen en la URL.
- La longitud de la URL está limitada.
- No es adecuado para transmitir contraseñas o información sensible.
- Los valores pueden modificarse fácilmente.

Por tanto, GET debe utilizarse principalmente para transmitir información de consulta y no para operaciones que modifiquen datos importantes.

## 3. Persistencia mediante formularios POST y campos ocultos

El método POST permite transmitir información entre documentos web utilizando el cuerpo de una petición HTTP.

Es especialmente útil cuando necesitamos enviar información introducida por el usuario.

### 3.1. Envío de información mediante POST

Creamos un formulario en `datos.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Datos personales</title>
</head>

<body>

    <h1>Introducción de datos</h1>

    <form action="recibir.php" method="post">

        <label for="nombre">Nombre:</label>

        <input type="text" id="nombre" name="nombre" required>

        <br><br>

        <label for="ciudad">Ciudad:</label>

        <input type="text" id="ciudad" name="ciudad" required>

        <br><br>

        <button type="submit">Enviar</button>

    </form>

</body>

</html>
```

Cuando el usuario envía el formulario, los datos se transmiten a `recibir.php`.

### 3.2. Recuperación de los datos

En `recibir.php` podemos recuperar la información mediante `$_POST`.

```php
<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nombre = $_POST["nombre"] ?? "";
    $ciudad = $_POST["ciudad"] ?? "";

    echo "Nombre: " . htmlspecialchars($nombre, ENT_QUOTES, "UTF-8");

    echo "<br>";

    echo "Ciudad: " . htmlspecialchars($ciudad, ENT_QUOTES, "UTF-8");

} else {

    echo "Petición no válida";

}

```

Debemos comprobar siempre que la petición utiliza el método esperado y validar los datos recibidos.

### 3.3. Limitación de POST

Los datos enviados mediante POST no se conservan automáticamente cuando el usuario accede a otro documento.

Por ejemplo, si `recibir.php` recibe un nombre y posteriormente el usuario accede a `resumen.php`, este último documento no tendrá automáticamente acceso a los datos anteriores.

Para mantenerlos podemos utilizar otros mecanismos, como sesiones, cookies o almacenamiento en bases de datos.

### 3.4. Campos ocultos

Los campos ocultos permiten transportar información de un formulario a otro documento sin mostrarla visualmente.

Ejemplo:

```html
<form action="resumen.php" method="post">

    <input type="hidden" name="nombre" value="Ana">

    <input type="hidden" name="ciudad" value="Valencia">

    <button type="submit">Continuar</button>

</form>
```

En `resumen.php` podemos recuperar los datos:

```php
<?php

$nombre = $_POST["nombre"] ?? "";
$ciudad = $_POST["ciudad"] ?? "";

echo htmlspecialchars($nombre, ENT_QUOTES, "UTF-8");

echo "<br>";

echo htmlspecialchars($ciudad, ENT_QUOTES, "UTF-8");

```

Los campos ocultos son útiles para transportar información entre pasos de un formulario.

**Importante:** que un campo sea oculto no significa que sea seguro. El usuario puede modificar su valor desde el navegador. Nunca debemos confiar en un campo oculto para determinar permisos, precios, identidades o información que deba ser validada por el servidor.

## 4. Persistencia mediante cookies

Las cookies son pequeños datos que una aplicación web puede almacenar en el navegador del usuario.

Cuando el navegador realiza nuevas peticiones al mismo sitio, puede enviar las cookies correspondientes al servidor.

PHP permite crear, consultar y eliminar cookies.

### 4.1. ¿Para qué sirven las cookies?

Las cookies pueden utilizarse para conservar información entre diferentes documentos web.

Algunos ejemplos son:

- Idioma preferido.
- Tema visual seleccionado.
- Preferencias de navegación.
- Identificadores de sesión.
- Configuraciones sencillas del usuario.

No son apropiadas para almacenar grandes cantidades de información ni datos sensibles sin las protecciones adecuadas.

### 4.2. Crear una cookie mediante PHP

Para crear una cookie utilizamos la función `setcookie()`.

Ejemplo en `guardar_preferencia.php`:

```php
<?php

setcookie(
    "idioma",
    "es",
    [
        "expires" => time() + 86400 * 30,
        "path" => "/",
        "secure" => true,
        "httponly" => true,
        "samesite" => "Lax"
    ]
);

header("Location: preferencias.php");

exit;

```

En este ejemplo:

- `idioma`: nombre de la cookie.
- `es`: valor almacenado.
- `expires`: fecha de caducidad expresada mediante una marca temporal.
- `path`: rutas del sitio a las que se enviará la cookie.
- `secure`: indica que solo debe enviarse mediante HTTPS.
- `httponly`: impide que JavaScript pueda acceder directamente a la cookie.
- `samesite`: establece restricciones sobre el envío de la cookie en peticiones desde otros sitios.

**Nota:** el ejemplo utiliza `secure => true`, por lo que requiere HTTPS. En un entorno local de pruebas que utilice HTTP puede establecerse temporalmente en `false`, pero no debe mantenerse así en una aplicación publicada que utilice HTTPS.

### 4.3. Recuperar una cookie

En otro documento PHP podemos consultar su valor mediante `$_COOKIE`.

Documento `preferencias.php`:

```php
<?php

$idioma = $_COOKIE["idioma"] ?? "no definido";

?>

<h1>Preferencias</h1>

<p>
    Idioma seleccionado:
    <?= htmlspecialchars($idioma, ENT_QUOTES, "UTF-8") ?>
</p>
```

La variable superglobal `$_COOKIE` contiene las cookies recibidas en la petición actual.

Hay que tener en cuenta que, después de crear una cookie mediante `setcookie()`, normalmente no estará disponible en `$_COOKIE` hasta la siguiente petición del navegador.

### 4.4. Modificar una cookie

Para modificar una cookie podemos volver a utilizar `setcookie()` con el mismo nombre y ruta.

Por ejemplo:

```php
<?php

setcookie(
    "idioma",
    "val",
    [
        "expires" => time() + 86400 * 30,
        "path" => "/",
        "secure" => true,
        "httponly" => true,
        "samesite" => "Lax"
    ]
);

header("Location: preferencias.php");

exit;

```

En este caso, estamos cambiando el idioma almacenado a valenciano.

### 4.5. Eliminar una cookie

Para eliminar una cookie podemos establecer su caducidad en el pasado.

```php
<?php

setcookie(
    "idioma",
    "",
    [
        "expires" => time() - 3600,
        "path" => "/",
        "secure" => true,
        "httponly" => true,
        "samesite" => "Lax"
    ]
);

header("Location: preferencias.php");

exit;

```

Es importante utilizar los mismos atributos de identificación, especialmente el nombre y la ruta, que se utilizaron al crearla.

### 4.6. Características y limitaciones de las cookies

| Característica | Descripción |
|---|---|
| Almacenamiento | En el navegador |
| Tamaño | Reducido, habitualmente unos pocos KB por cookie |
| Caducidad | Puede establecerse una fecha |
| Envío | El navegador las incluye en las peticiones correspondientes |
| Modificación | El usuario puede modificar o eliminar cookies no protegidas |
| Seguridad | Depende de los atributos y del uso que se haga de ellas |

Nunca debemos almacenar directamente contraseñas, datos bancarios o información privada en cookies.

## 5. Persistencia mediante sesiones PHP

Las sesiones permiten conservar información en el servidor y compartirla entre diferentes documentos PHP.

Son uno de los mecanismos más utilizados para mantener el estado de una aplicación web.

### 5.1. ¿Qué es una sesión?

Una sesión es un espacio de almacenamiento asociado a un usuario o navegador.

Cuando se inicia una sesión, PHP utiliza normalmente una cookie para identificarla mediante un identificador de sesión.

El navegador envía ese identificador en las siguientes peticiones y PHP lo utiliza para recuperar los datos almacenados en el servidor.

De esta forma, distintos documentos PHP pueden acceder a la misma información de sesión.

### 5.2. Iniciar una sesión

Para iniciar o recuperar una sesión utilizamos:

```php
<?php

session_start();

```

Esta instrucción debe ejecutarse antes de enviar contenido al navegador, porque puede necesitar enviar cabeceras HTTP.

Debe incluirse en todos los documentos PHP que necesiten acceder a los datos de la sesión.

### 5.3. Guardar información en una sesión

Una vez iniciada, podemos almacenar información en el array superglobal `$_SESSION`.

Documento `guardar.php`:

```php
<?php

session_start();

$_SESSION["nombre"] = "Ana";

$_SESSION["ciudad"] = "Valencia";

$_SESSION["idioma"] = "es";

echo "Información guardada en la sesión";

```

Los datos quedan almacenados en el servidor asociados a la sesión actual.

### 5.4. Recuperar información en otro documento

Desde otro documento PHP podemos acceder a los mismos datos.

Documento `consultar.php`:

```php
<?php

session_start();

$nombre = $_SESSION["nombre"] ?? "Desconocido";

$ciudad = $_SESSION["ciudad"] ?? "No indicada";

?>

<h1>Información de la sesión</h1>

<p>
    Nombre:
    <?= htmlspecialchars($nombre, ENT_QUOTES, "UTF-8") ?>
</p>

<p>
    Ciudad:
    <?= htmlspecialchars($ciudad, ENT_QUOTES, "UTF-8") ?>
</p>
```

Aunque el usuario haya cambiado de documento, los datos siguen disponibles porque ambos documentos utilizan la misma sesión.

### 5.5. Modificar información de la sesión

Podemos actualizar los valores almacenados.

Documento `modificar.php`:

```php
<?php

session_start();

$_SESSION["ciudad"] = "Alicante";

echo "Ciudad modificada correctamente";

```

El cambio estará disponible en los siguientes documentos que accedan a esa sesión.

### 5.6. Eliminar una variable de sesión

Si queremos eliminar un dato concreto utilizamos `unset()`.

```php
<?php

session_start();

unset($_SESSION["ciudad"]);

echo "La ciudad se ha eliminado de la sesión";

```

El resto de variables de sesión continuarán disponibles.

### 5.7. Destruir una sesión

Cuando queremos finalizar una sesión podemos utilizar `session_destroy()`.

```php
<?php

session_start();

$_SESSION = [];

session_destroy();

echo "Sesión finalizada";

```

`session_destroy()` elimina los datos de la sesión en el servidor, pero no elimina por sí sola la cookie del navegador.

En aplicaciones reales también debemos invalidar la cookie de sesión utilizando los parámetros correspondientes y teniendo en cuenta su configuración.

### 5.8. Diferencias entre cookies y sesiones

| Característica | Cookies | Sesiones |
|---|---|---|
| Almacenamiento principal | Navegador | Servidor |
| Capacidad | Reducida | Depende de los recursos del servidor |
| Identificación | Por nombre y dominio/ruta | Mediante un identificador de sesión |
| Duración | Según caducidad | Según configuración y actividad |
| Acceso desde PHP | `$_COOKIE` | `$_SESSION` |
| Seguridad | El usuario puede modificar su contenido | El usuario no accede directamente a los datos almacenados en el servidor |

Las sesiones suelen ser más apropiadas para conservar información temporal y sensible, aunque también requieren medidas de seguridad.

## 6. Configuración y seguridad de las sesiones

El uso de sesiones permite mantener información entre diferentes documentos, pero debemos configurarlas y utilizarlas correctamente.

### 6.1. Configurar los parámetros de la cookie de sesión

Antes de llamar a `session_start()`, podemos establecer los parámetros de seguridad de la cookie de sesión.

Ejemplo:

```php
<?php

session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "secure" => true,
    "httponly" => true,
    "samesite" => "Lax"
]);

session_start();

```

En este ejemplo:

- `lifetime`: duración de la cookie. El valor `0` indica que es una cookie de sesión del navegador.
- `path`: rutas en las que se enviará.
- `secure`: exige HTTPS.
- `httponly`: impide el acceso directo desde JavaScript.
- `samesite`: ayuda a reducir determinados ataques CSRF.

Los parámetros deben configurarse antes de iniciar la sesión.

### 6.2. Regenerar el identificador de sesión

Cuando un usuario inicia sesión correctamente en una aplicación, debemos regenerar el identificador de sesión.

Esto ayuda a prevenir ataques de fijación de sesión (*Session Fixation*).

Ejemplo:

```php
<?php

session_start();

// Después de comprobar correctamente las credenciales:

session_regenerate_id(true);

$_SESSION["autenticado"] = true;

```

La regeneración debe realizarse después de verificar las credenciales del usuario.

### 6.3. Evitar almacenar información innecesaria

No debemos guardar en `$_SESSION` información que no sea necesaria.

Por ejemplo, es razonable almacenar:

```php
$_SESSION["usuario_id"] = 25;
$_SESSION["nombre"] = "Ana";
$_SESSION["rol"] = "usuario";
```

No es recomendable almacenar:

- Contraseñas en texto plano.
- Datos bancarios completos.
- Información personal innecesaria.
- Grandes cantidades de información que puedan recuperarse desde una base de datos.

### 6.4. Controlar el tiempo de inactividad

Podemos registrar la última actividad del usuario y comprobar cuánto tiempo ha pasado desde entonces.

Ejemplo:

```php
<?php

session_start();

$tiempoMaximo = 1800;

if (isset($_SESSION["ultima_actividad"])) {

    $inactividad = time() - $_SESSION["ultima_actividad"];

    if ($inactividad > $tiempoMaximo) {

        $_SESSION = [];

        session_destroy();

        exit("La sesión ha caducado. Vuelve a iniciar el proceso.");

    }

}

$_SESSION["ultima_actividad"] = time();

```

En este ejemplo, se establece un límite de 30 minutos de inactividad.

Para una aplicación real, también habría que eliminar la cookie de sesión y gestionar correctamente la redirección o el nuevo acceso.

### 6.5. Evitar ataques CSRF

Las sesiones pueden utilizarse para implementar mecanismos de protección CSRF.

Podemos guardar un token aleatorio en la sesión:

```php
<?php

session_start();

if (empty($_SESSION["csrf_token"])) {

    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));

}

```

En el formulario:

```php
<input
    type="hidden"
    name="csrf_token"
    value="<?= htmlspecialchars($_SESSION["csrf_token"], ENT_QUOTES, "UTF-8") ?>"
>
```

Al recibir el formulario:

```php
<?php

session_start();

$token = $_POST["csrf_token"] ?? "";

if (
    !is_string($token) ||
    !hash_equals($_SESSION["csrf_token"] ?? "", $token)
) {

    exit("Solicitud no válida");

}

```

El token debe comprobarse antes de ejecutar cualquier operación que modifique información.

### 6.6. Diferentes usuarios y sesiones

Cada navegador mantiene normalmente su propia cookie de sesión.

Esto significa que dos usuarios que acceden desde navegadores o perfiles diferentes tendrán sesiones independientes.

Por ejemplo:

- Ana inicia una sesión desde un navegador.
- Carlos inicia otra sesión desde otro navegador.
- Cada uno tendrá sus propios datos en `$_SESSION`.

Si dos personas utilizan el mismo perfil del navegador, compartirán la cookie de sesión activa. Por eso, para probar sesiones independientes debemos utilizar perfiles o navegadores separados.

## 7. Persistencia mediante archivos y bases de datos

Las sesiones y cookies permiten conservar información durante la navegación, pero no siempre son suficientes.

En ocasiones necesitamos almacenar datos de forma permanente para recuperarlos incluso después de cerrar el navegador o finalizar la sesión.

Para ello podemos utilizar archivos o sistemas gestores de bases de datos.

### 7.1. Persistencia mediante archivos

PHP permite escribir información en archivos del servidor.

Por ejemplo, podemos guardar un comentario en un archivo de texto.

Documento `guardar_comentario.php`:

```php
<?php

$comentario = trim($_POST["comentario"] ?? "");

if ($comentario === "") {

    exit("El comentario no puede estar vacío");

}

$ruta = "/var/www/datos/comentarios.txt";

$resultado = file_put_contents(
    $ruta,
    $comentario . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

if ($resultado === false) {

    echo "No se ha podido guardar el comentario";

} else {

    echo "Comentario guardado correctamente";

}

```

En este ejemplo:

- `file_put_contents()` escribe información en un archivo.
- `FILE_APPEND` permite añadir información sin sobrescribir el contenido anterior.
- `LOCK_EX` solicita un bloqueo exclusivo durante la escritura.
- `PHP_EOL` añade un salto de línea.

El directorio `/var/www/datos/` debe existir y el usuario con el que se ejecuta PHP debe tener los permisos necesarios.

### 7.2. Recuperar información de un archivo

Podemos utilizar `file_get_contents()` para recuperar el contenido.

```php
<?php

$ruta = "/var/www/datos/comentarios.txt";

if (file_exists($ruta)) {

    $contenido = file_get_contents($ruta);

    echo nl2br(
        htmlspecialchars($contenido, ENT_QUOTES, "UTF-8")
    );

} else {

    echo "Todavía no existen comentarios";

}

```

Es importante guardar los archivos con información privada fuera del directorio público de Apache, para evitar que puedan descargarse directamente mediante una URL.

### 7.3. Limitaciones del almacenamiento en archivos

Los archivos pueden resultar útiles para almacenar información sencilla, pero presentan limitaciones:

- No facilitan la búsqueda de información compleja.
- No permiten realizar consultas relacionales.
- Pueden producir problemas de concurrencia si varios usuarios escriben simultáneamente.
- Requieren controlar manualmente la estructura de los datos.
- No proporcionan por sí solos mecanismos avanzados de integridad y gestión de usuarios.

Para aplicaciones con muchos datos resulta más adecuado utilizar una base de datos.

### 7.4. Persistencia mediante bases de datos

Una base de datos permite almacenar información de forma organizada y recuperarla desde diferentes documentos PHP.

Por ejemplo, podemos almacenar los datos de solicitudes recibidas mediante un formulario.

Una tabla `solicitudes` podría contener:

| Campo | Tipo | Finalidad |
|---|---|---|
| `id` | INT | Identificador único |
| `nombre` | VARCHAR(100) | Nombre de la persona |
| `correo` | VARCHAR(150) | Correo electrónico |
| `mensaje` | TEXT | Contenido de la solicitud |
| `fecha` | DATETIME | Fecha de registro |

PHP puede conectarse a una base de datos mediante PDO y recuperar la información desde diferentes documentos.

### 7.5. Diferencias entre los mecanismos de persistencia

| Mecanismo | Almacenamiento | Persistencia | Uso habitual |
|---|---|---|---|
| GET | URL | Mientras se conserve el enlace o la petición | Consultas y filtros |
| POST | Petición HTTP | Durante el procesamiento de la petición | Envío de formularios |
| Campos ocultos | Formulario del navegador | Hasta el envío del formulario | Transportar datos entre pasos |
| Cookies | Navegador | Según caducidad | Preferencias |
| Sesiones | Servidor | Mientras se mantenga la sesión | Datos temporales del usuario |
| Archivos | Servidor | Hasta su modificación o eliminación | Información sencilla |
| Bases de datos | Servidor de bases de datos | Hasta su modificación o eliminación | Información estructurada y permanente |

La elección dependerá del tipo de información, del tiempo que necesitemos conservarla y de los requisitos de seguridad.

## 8. Aplicación práctica: formulario multipágina con sesiones PHP

Vamos a desarrollar una pequeña aplicación que permita introducir datos personales en un primer documento y consultarlos desde otros documentos PHP.

El objetivo es comprobar cómo una sesión permite compartir información entre diferentes páginas sin tener que enviarla continuamente mediante formularios.

La aplicación estará formada por:

```text
/var/www/html/
│
├── inicio.php
├── guardar.php
├── perfil.php
├── modificar.php
├── resumen.php
└── finalizar.php
```

### 8.1. Crear el documento de inicio

Creamos el archivo:

```bash
sudo nano /var/www/html/inicio.php
```

Contenido:

```php
<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Registro de preferencias</title>

</head>

<body>

    <h1>Registro de información personal</h1>

    <form action="guardar.php" method="post">

        <p>

            <label for="nombre">Nombre:</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                maxlength="100"
                required
            >

        </p>

        <p>

            <label for="ciudad">Ciudad:</label>

            <input
                type="text"
                id="ciudad"
                name="ciudad"
                maxlength="100"
                required
            >

        </p>

        <p>

            <label for="idioma">Idioma preferido:</label>

            <select id="idioma" name="idioma" required>

                <option value="es">Castellano</option>

                <option value="val">Valenciano</option>

                <option value="en">Inglés</option>

            </select>

        </p>

        <button type="submit">Guardar información</button>

    </form>

</body>

</html>
```

Este documento presenta el formulario que utilizará el usuario para introducir sus datos.

### 8.2. Guardar la información en la sesión

Creamos `guardar.php`:

```bash
sudo nano /var/www/html/guardar.php
```

Contenido:

```php
<?php

session_start();

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$nombre = trim($_POST["nombre"] ?? "");

$ciudad = trim($_POST["ciudad"] ?? "");

$idioma = $_POST["idioma"] ?? "";

$idiomasPermitidos = ["es", "val", "en"];

$errores = [];

if ($nombre === "" || strlen($nombre) > 100) {

    $errores[] = "El nombre no es válido";

}

if ($ciudad === "" || strlen($ciudad) > 100) {

    $errores[] = "La ciudad no es válida";

}

if (!is_string($idioma) || !in_array($idioma, $idiomasPermitidos, true)) {

    $errores[] = "El idioma seleccionado no es válido";

}

if (count($errores) > 0) {

    foreach ($errores as $error) {

        echo htmlspecialchars($error, ENT_QUOTES, "UTF-8") . "<br>";

    }

    echo '<a href="inicio.php">Volver</a>';

    exit;

}

$_SESSION["nombre"] = $nombre;

$_SESSION["ciudad"] = $ciudad;

$_SESSION["idioma"] = $idioma;

header("Location: perfil.php");

exit;

```

En este documento:

1. Iniciamos la sesión.
2. Comprobamos que la petición utiliza POST.
3. Recuperamos los datos del formulario.
4. Validamos los valores recibidos.
5. Guardamos la información en `$_SESSION`.
6. Redirigimos al usuario a `perfil.php`.

La redirección se realiza mediante `header()` y `exit`, antes de enviar contenido al navegador.

### 8.3. Consultar los datos desde otro documento

Creamos `perfil.php`:

```bash
sudo nano /var/www/html/perfil.php
```

Contenido:

```php
<?php

session_start();

if (!isset($_SESSION["nombre"])) {

    header("Location: inicio.php");

    exit;

}

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Perfil</title>

</head>

<body>

    <h1>Información personal</h1>

    <p>
        Nombre:
        <?= htmlspecialchars($_SESSION["nombre"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        Ciudad:
        <?= htmlspecialchars($_SESSION["ciudad"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        Idioma:
        <?= htmlspecialchars($_SESSION["idioma"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        <a href="modificar.php">Modificar información</a>
    </p>

    <p>
        <a href="resumen.php">Consultar resumen</a>
    </p>

    <p>
        <a href="finalizar.php">Finalizar</a>
    </p>

</body>

</html>
```

Este documento no necesita recibir nuevamente los datos del formulario.

Simplemente recupera la información almacenada en la sesión.

### 8.4. Modificar los datos almacenados

Creamos `modificar.php`:

```bash
sudo nano /var/www/html/modificar.php
```

Contenido:

```php
<?php

session_start();

if (!isset($_SESSION["nombre"])) {

    header("Location: inicio.php");

    exit;

}

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Modificar información</title>

</head>

<body>

    <h1>Modificar información personal</h1>

    <form action="guardar.php" method="post">

        <p>

            <label for="nombre">Nombre:</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                value="<?= htmlspecialchars($_SESSION["nombre"], ENT_QUOTES, "UTF-8") ?>"
                required
            >

        </p>

        <p>

            <label for="ciudad">Ciudad:</label>

            <input
                type="text"
                id="ciudad"
                name="ciudad"
                value="<?= htmlspecialchars($_SESSION["ciudad"], ENT_QUOTES, "UTF-8") ?>"
                required
            >

        </p>

        <p>

            <label for="idioma">Idioma:</label>

            <select id="idioma" name="idioma">

                <option value="es" <?= $_SESSION["idioma"] === "es" ? "selected" : "" ?>>
                    Castellano
                </option>

                <option value="val" <?= $_SESSION["idioma"] === "val" ? "selected" : "" ?>>
                    Valenciano
                </option>

                <option value="en" <?= $_SESSION["idioma"] === "en" ? "selected" : "" ?>>
                    Inglés
                </option>

            </select>

        </p>

        <button type="submit">Guardar cambios</button>

    </form>

</body>

</html>
```

Este documento recupera los valores de la sesión y los muestra como valores iniciales del formulario.

Al enviar los cambios, se vuelve a ejecutar `guardar.php`, que valida y actualiza los datos.

En una aplicación real, las operaciones que modifican información deberían incorporar también protección CSRF.

### 8.5. Consultar un resumen desde otro documento

Creamos `resumen.php`:

```bash
sudo nano /var/www/html/resumen.php
```

Contenido:

```php
<?php

session_start();

if (!isset($_SESSION["nombre"])) {

    header("Location: inicio.php");

    exit;

}

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Resumen</title>

</head>

<body>

    <h1>Resumen de información</h1>

    <p>
        Nombre:
        <?= htmlspecialchars($_SESSION["nombre"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        Ciudad:
        <?= htmlspecialchars($_SESSION["ciudad"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        Idioma:
        <?= htmlspecialchars($_SESSION["idioma"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <a href="perfil.php">Volver al perfil</a>

</body>

</html>
```

Podemos comprobar que `resumen.php` recupera la misma información almacenada anteriormente, aunque no haya recibido ningún formulario.

### 8.6. Finalizar la sesión

Creamos `finalizar.php`:

```bash
sudo nano /var/www/html/finalizar.php
```

Contenido:

```php
<?php

session_start();

$_SESSION = [];

if (ini_get("session.use_cookies")) {

    $parametros = session_get_cookie_params();

    setcookie(
        session_name(),
        "",
        [
            "expires" => time() - 42000,
            "path" => $parametros["path"],
            "domain" => $parametros["domain"],
            "secure" => $parametros["secure"],
            "httponly" => $parametros["httponly"],
            "samesite" => $parametros["samesite"]
        ]
    );

}

session_destroy();

header("Location: inicio.php");

exit;

```

Este documento:

1. Inicia o recupera la sesión.
2. Vacía las variables almacenadas.
3. Elimina la cookie de sesión.
4. Destruye los datos de la sesión en el servidor.
5. Redirige al usuario al formulario inicial.

### 8.7. Comprobar el funcionamiento

Desde el navegador accedemos a:

```text
http://DIRECCION_IP_DEL_SERVIDOR/inicio.php
```

Realizamos las siguientes pruebas:

1. Introducir los datos personales.
2. Enviar el formulario.
3. Comprobar que aparece el documento `perfil.php`.
4. Acceder a `resumen.php`.
5. Comprobar que los datos siguen disponibles.
6. Volver al perfil.
7. Modificar la ciudad y el idioma.
8. Consultar nuevamente el resumen.
9. Finalizar la sesión.
10. Intentar acceder directamente a `perfil.php` y comprobar que se vuelve al formulario inicial.

Con esta práctica comprobamos cómo diferentes documentos PHP pueden compartir información utilizando sesiones.

## 9. Buenas prácticas y selección del mecanismo de persistencia

No todos los mecanismos de persistencia son adecuados para cualquier situación.

Debemos elegir el más apropiado según la información que necesitemos conservar.

### 9.1. Elegir GET para consultas

Utilizaremos GET cuando necesitemos transmitir información que no modifique el estado de la aplicación.

Ejemplos:

- Buscar una ciudad.
- Consultar una noticia.
- Filtrar resultados.
- Seleccionar una categoría.

No debemos utilizar GET para enviar contraseñas ni para ejecutar operaciones que modifiquen información.

### 9.2. Elegir POST para enviar información

Utilizaremos POST cuando necesitemos enviar datos mediante formularios.

Ejemplos:

- Enviar un comentario.
- Registrar una solicitud.
- Modificar preferencias.
- Enviar información personal.

POST no proporciona persistencia por sí mismo: para conservar los datos entre documentos debemos almacenarlos en sesiones, archivos o bases de datos.

### 9.3. Elegir cookies para preferencias sencillas

Las cookies son apropiadas para almacenar pequeñas preferencias que pueden permanecer en el navegador.

Ejemplos:

- Idioma.
- Tema visual.
- Preferencias de visualización.

Debemos configurar correctamente sus atributos y no guardar información sensible directamente en ellas.

### 9.4. Elegir sesiones para información temporal

Las sesiones son adecuadas cuando necesitamos compartir información entre diferentes documentos PHP durante la navegación.

Ejemplos:

- Datos de un formulario multipágina.
- Información de un usuario autenticado.
- Preferencias temporales.
- Datos de una operación que todavía no ha finalizado.

Debemos iniciar la sesión antes de acceder a `$_SESSION` y proteger correctamente el identificador de sesión.

### 9.5. Elegir archivos para información sencilla

Los archivos pueden utilizarse para almacenar información sencilla que no requiera consultas complejas.

Ejemplos:

- Registros de actividad propios de una aplicación.
- Configuraciones sencillas.
- Datos de texto.
- Información temporal.

Los archivos con información privada deben almacenarse fuera del directorio público de Apache.

### 9.6. Elegir bases de datos para información permanente

Las bases de datos son apropiadas cuando necesitamos conservar información estructurada y consultarla desde diferentes documentos.

Ejemplos:

- Usuarios registrados.
- Solicitudes recibidas.
- Comentarios.
- Historial de operaciones.
- Datos de configuración compartidos.

En PHP podemos acceder a ellas mediante PDO, utilizando consultas preparadas para los valores recibidos de los usuarios.

### 9.7. Comparación de los mecanismos

| Necesidad | Mecanismo recomendado |
|---|---|
| Consultar información mediante una URL | GET |
| Enviar datos de un formulario | POST |
| Transportar datos entre pasos de un formulario | Campos ocultos y POST |
| Recordar el idioma del navegador | Cookie |
| Compartir información entre documentos PHP | Sesión |
| Guardar datos sencillos en el servidor | Archivo |
| Conservar información de forma estructurada y permanente | Base de datos |

### 9.8. Errores habituales que debemos evitar

- Pensar que HTTP conserva automáticamente los datos.
- Utilizar `$_POST` en otro documento esperando recuperar una petición anterior.
- Almacenar contraseñas en cookies o sesiones sin necesidad.
- Utilizar campos ocultos como mecanismo de seguridad.
- No llamar a `session_start()` antes de acceder a `$_SESSION`.
- Enviar cabeceras después de haber generado contenido.
- Mostrar datos recibidos sin utilizar `htmlspecialchars()` cuando se insertan en HTML.
- Confiar únicamente en las validaciones del navegador.
- No destruir correctamente una sesión cuando el usuario finaliza su actividad.
- Guardar archivos privados dentro del directorio público de Apache.

La persistencia debe diseñarse teniendo en cuenta la duración de los datos, su sensibilidad y las necesidades de la aplicación.

## 10. Actividades propuestas

Las siguientes actividades permitirán practicar los diferentes mecanismos de persistencia de información mediante PHP.

Todas se realizarán utilizando Ubuntu Server con Apache y PHP instalados durante la UP1.

Cada actividad deberá desarrollarse mediante documentos PHP independientes y, cuando sea necesario, formularios HTML.

### Actividad 1. Transmisión de datos mediante GET

Crea dos documentos:

- `inicio.php`
- `destino.php`

Desde `inicio.php`, genera un enlace que transmita los siguientes parámetros:

- Nombre.
- Ciudad.
- Edad.

En `destino.php` deberás:

1. Recuperar los parámetros mediante `$_GET`.
2. Comprobar que existen.
3. Mostrar los datos recibidos.
4. Escapar correctamente la información antes de mostrarla.
5. Comprobar cómo aparecen los parámetros en la URL.

### Actividad 2. Formulario multipágina mediante POST

Crea dos documentos:

- `datos.html`
- `recibir.php`

El formulario deberá solicitar:

- Nombre.
- Apellidos.
- Correo electrónico.
- Fecha de nacimiento.

Envía la información mediante POST.

En el documento PHP deberás recuperar los datos, comprobar que se han recibido y mostrarlos de forma segura.

### Actividad 3. Transporte de información mediante campos ocultos

Crea un formulario dividido en dos documentos.

En el primero, el usuario deberá introducir:

- Nombre.
- Ciudad.

Al pulsar continuar, los datos se enviarán a un segundo documento mediante POST.

En el segundo documento:

1. Recupera los datos.
2. Muéstralos como valores iniciales de un nuevo formulario.
3. Añade un campo oculto que transporte el nombre.
4. Permite introducir un teléfono de contacto.
5. Envía toda la información a un tercer documento.

Comprueba que los datos se mantienen entre los diferentes pasos.

Explica por qué los campos ocultos no deben utilizarse para almacenar información de seguridad.

### Actividad 4. Gestión de cookies

Desarrolla una pequeña aplicación que permita seleccionar el idioma preferido.

Crea los siguientes documentos:

- `preferencias.php`
- `guardar_idioma.php`
- `eliminar_idioma.php`

La aplicación deberá:

1. Mostrar un formulario con tres idiomas.
2. Guardar la preferencia mediante una cookie.
3. Establecer una duración de 30 días.
4. Mostrar el idioma seleccionado en `preferencias.php`.
5. Permitir eliminar la cookie.
6. Comprobar qué sucede cuando la cookie caduca.

Configura los atributos de seguridad de la cookie y explica la diferencia entre una cookie de sesión y una cookie persistente.

### Actividad 5. Persistencia mediante sesiones

Crea una aplicación con tres documentos:

- `inicio.php`
- `guardar.php`
- `resumen.php`

El usuario deberá introducir:

- Nombre.
- Ciudad.
- Profesión.
- Idioma preferido.

El documento `guardar.php` deberá almacenar los datos en `$_SESSION`.

El documento `resumen.php` deberá recuperar y mostrar toda la información sin recibir nuevamente el formulario.

Comprueba que los datos siguen disponibles al navegar entre documentos.

### Actividad 6. Modificación y eliminación de datos de sesión

Continúa la aplicación anterior.

Añade dos documentos:

- `modificar.php`
- `eliminar.php`

El primero permitirá modificar la ciudad y la profesión almacenadas en la sesión.

El segundo deberá eliminar únicamente la profesión, manteniendo el resto de los datos.

Comprueba que los cambios aparecen correctamente en `resumen.php`.

### Actividad 7. Control de acceso mediante sesiones

Crea una pequeña aplicación que simule el acceso a una zona privada.

Utiliza tres documentos:

- `acceso.php`
- `privado.php`
- `salir.php`

El documento `acceso.php` deberá mostrar un formulario con un nombre de usuario y una contraseña.

Para esta actividad puedes utilizar unas credenciales de prueba definidas en PHP, sin necesidad de una base de datos.

Cuando las credenciales sean correctas:

1. Inicia la sesión.
2. Regenera el identificador mediante `session_regenerate_id(true)`.
3. Almacena el nombre del usuario en `$_SESSION`.
4. Redirige a `privado.php`.

El documento `privado.php` solo permitirá el acceso si existe una sesión autenticada.

El documento `salir.php` deberá cerrar correctamente la sesión.

No almacenes contraseñas en texto plano en una aplicación real. Para un sistema de autenticación real se utilizarían hashes mediante `password_hash()` y verificaciones con `password_verify()`.

### Actividad 8. Control de inactividad de una sesión

Continúa la actividad anterior.

Implementa un control que finalice la sesión cuando el usuario permanezca inactivo durante 5 minutos.

Deberás:

1. Guardar la hora de la última actividad.
2. Calcular el tiempo transcurrido.
3. Comprobar si se ha superado el límite.
4. Destruir la sesión cuando corresponda.
5. Redirigir al usuario al documento de acceso.
6. Actualizar la última actividad cuando el usuario continúe navegando.

Realiza pruebas modificando temporalmente el límite de tiempo para comprobar el funcionamiento.

### Actividad 9. Persistencia mediante archivos

Crea una aplicación que permita registrar comentarios de usuarios.

Utiliza:

- `comentario.php`
- `guardar_comentario.php`
- `ver_comentarios.php`

El formulario deberá solicitar:

- Nombre.
- Comentario.

El documento PHP deberá:

1. Validar los campos.
2. Guardar la información en un archivo del servidor.
3. Añadir cada comentario sin sobrescribir los anteriores.
4. Evitar problemas de escritura simultánea utilizando un bloqueo.
5. Recuperar los comentarios desde otro documento.
6. Mostrar el contenido de forma segura.

El archivo deberá almacenarse fuera de `/var/www/html/`.

### Actividad 10. Desarrollo de una aplicación web multipágina

Desarrolla una aplicación web que permita registrar una solicitud de asistencia técnica y consultar su información desde diferentes documentos.

La aplicación estará formada por:

- `inicio.php`: formulario inicial.
- `guardar.php`: validación y almacenamiento de datos en sesión.
- `perfil.php`: consulta de los datos introducidos.
- `modificar.php`: modificación de la información.
- `resumen.php`: resumen de la solicitud.
- `finalizar.php`: cierre de la sesión.

El formulario deberá solicitar:

- Nombre de la persona solicitante.
- Correo electrónico.
- Tipo de solicitud: hardware, software, redes o seguridad.
- Prioridad: baja, media o alta.
- Descripción del problema.

La aplicación deberá cumplir los siguientes requisitos:

1. Recoger la información mediante POST.
2. Validar los datos en el servidor.
3. Guardar la información en una sesión PHP.
4. Permitir consultar los datos desde diferentes documentos.
5. Permitir modificar la prioridad y la descripción.
6. Mostrar un resumen completo de la solicitud.
7. Proteger las operaciones de modificación mediante un token CSRF.
8. Escapar los datos antes de mostrarlos en HTML.
9. Evitar el acceso a los documentos privados cuando no exista una sesión válida.
10. Finalizar correctamente la sesión y eliminar su cookie.

**Entrega de las actividades:**

El alumnado entregará un documento PDF que incluya:

1. El enunciado de cada actividad.
2. La estructura de archivos de cada aplicación.
3. El código PHP y HTML utilizado.
4. Capturas de pantalla de los formularios.
5. Capturas de los datos recuperados desde diferentes documentos.
6. Pruebas de creación, modificación y eliminación de información.
7. Explicación de las diferencias entre GET, POST, cookies y sesiones.
8. Explicación del mecanismo de persistencia elegido en cada actividad.
9. Los errores encontrados y las soluciones aplicadas.
10. Una explicación de las medidas de seguridad implementadas.

Las capturas deberán ser legibles, estar centradas y acompañadas de una descripción técnica.

Se valorará especialmente que el alumnado comprenda que HTTP no conserva automáticamente el estado, que sea capaz de compartir información entre diferentes documentos PHP y que seleccione correctamente el mecanismo de persistencia según las necesidades de cada aplicación.
