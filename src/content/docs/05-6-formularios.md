---
title: 🚀 UP5.6. Formularios HTML y procesamiento de datos con PHP - CE5.f)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| f) Se han utilizado formularios para introducir información. | Práctico | 10 % |

### 1. Introducción
<!-- 

# UP5.6. Utilización de formularios para introducir información mediante PHP

## 1. Introducción a los formularios en aplicaciones web

Los formularios HTML permiten introducir información en una página web y enviarla al servidor para que pueda ser procesada mediante PHP.

Son uno de los mecanismos fundamentales de comunicación entre el usuario y una aplicación web.

A través de los formularios podemos recoger información como:

- Nombre y apellidos.
- Dirección de correo electrónico.
- Edad y fecha de nacimiento.
- Dirección postal.
- Comentarios y mensajes.
- Preferencias de configuración.
- Datos necesarios para realizar operaciones.

El funcionamiento básico de un formulario web es el siguiente:

1. El usuario accede a una página web que contiene un formulario.
2. El navegador muestra los campos disponibles.
3. El usuario introduce la información.
4. Al pulsar el botón de envío, el navegador transmite los datos al servidor.
5. Apache recibe la petición HTTP y entrega el documento PHP correspondiente.
6. PHP recoge los datos enviados y los procesa.
7. El servidor genera una respuesta que se devuelve al navegador.

Es importante diferenciar las responsabilidades de cada tecnología:

| Tecnología | Responsabilidad |
|---|---|
| HTML | Define la estructura del formulario y sus campos |
| PHP | Recibe, valida y procesa la información |
| Apache | Recibe las peticiones HTTP y ejecuta PHP mediante su integración |
| Navegador | Muestra el formulario y permite introducir los datos |

En esta unidad trabajaremos con formularios HTML procesados exclusivamente mediante PHP, utilizando Ubuntu Server con Apache y PHP instalados durante la UP1.

## 2. Estructura básica de un formulario HTML

Para crear un formulario utilizamos la etiqueta HTML `<form>`.

Esta etiqueta agrupa los campos que el usuario debe completar y establece cómo se enviará la información al servidor.

### 2.1. Etiqueta form

Los dos atributos principales son:

- `action`: indica el documento del servidor al que se enviarán los datos.
- `method`: establece el método HTTP utilizado para transmitirlos.

Ejemplo:

```html
<form action="procesar.php" method="post">

    <!-- Campos del formulario -->
<!-- 
    <button type="submit">Enviar</button>

</form>
```

Cuando el usuario pulsa el botón de envío, el navegador transmite los datos a `procesar.php` mediante una petición POST.

Si el atributo `action` se omite o está vacío, los datos se envían al documento actual.

### 2.2. Etiqueta label

La etiqueta `<label>` permite asociar un texto descriptivo a un campo del formulario.

```html
<label for="nombre">Nombre:</label>

<input type="text" id="nombre" name="nombre">
```

El atributo `for` debe coincidir con el `id` del campo.

Esto mejora la accesibilidad y facilita la interacción con el formulario.

### 2.3. Atributo name

El atributo `name` es especialmente importante porque identifica cada dato cuando se envía al servidor.

```html
<input type="text" name="nombre">
```

En este caso, PHP podrá recuperar la información utilizando:

```php
$_POST["nombre"]
```

Es importante no confundir los atributos:

| Atributo | Finalidad |
|---|---|
| `id` | Identifica el elemento dentro del documento HTML |
| `name` | Identifica el dato que se enviará al servidor |
| `value` | Establece el valor inicial del campo |

Si un campo no tiene atributo `name`, normalmente no se incluirá en los datos enviados.

### 2.4. Ejemplo de formulario completo

```html
<form action="procesar.php" method="post">

    <label for="nombre">Nombre:</label>
    <input type="text" id="nombre" name="nombre">

    <br><br>

    <label for="correo">Correo electrónico:</label>
    <input type="email" id="correo" name="correo">

    <br><br>

    <button type="submit">Enviar información</button>

</form>
```

Este formulario permite introducir un nombre y una dirección de correo electrónico.

Los datos serán enviados al documento `procesar.php`.

## 3. Tipos de campos disponibles en los formularios

HTML dispone de diferentes tipos de campos para recoger información.

La elección del campo adecuado facilita la introducción de datos y permite establecer algunas restricciones en el navegador.

### 3.1. Campos de texto

El campo `text` permite introducir cadenas de texto.

```html
<label for="nombre">Nombre:</label>
<input type="text" id="nombre" name="nombre">
```

También podemos limitar la longitud del contenido:

```html
<input type="text" name="nombre" maxlength="50">
```

### 3.2. Contraseñas

El campo `password` permite introducir contraseñas ocultando visualmente los caracteres.

```html
<label for="clave">Contraseña:</label>
<input type="password" id="clave" name="clave">
```

El campo oculta los caracteres en pantalla, pero esto no cifra ni protege por sí mismo la información transmitida. Para protegerla durante el envío debe utilizarse HTTPS.

### 3.3. Correo electrónico

El campo `email` permite introducir direcciones de correo electrónico.

```html
<label for="correo">Correo:</label>
<input type="email" id="correo" name="correo">
```

El navegador puede comprobar que el formato tiene una estructura de correo electrónico, pero PHP también debe validar el dato recibido.

### 3.4. Números

El campo `number` permite introducir valores numéricos.

```html
<label for="edad">Edad:</label>
<input type="number" id="edad" name="edad" min="0" max="120">
```

Los atributos `min`, `max` y `step` permiten establecer límites y saltos.

### 3.5. Fechas

El campo `date` permite seleccionar una fecha.

```html
<label for="nacimiento">Fecha de nacimiento:</label>
<input type="date" id="nacimiento" name="nacimiento">
```

### 3.6. Áreas de texto

La etiqueta `textarea` permite introducir textos de varias líneas.

```html
<label for="comentario">Comentario:</label>

<textarea id="comentario" name="comentario" rows="5" cols="40"></textarea>
```

Se utiliza habitualmente para recoger opiniones, incidencias o descripciones.

### 3.7. Casillas de verificación

El campo `checkbox` permite seleccionar una o varias opciones.

```html
<p>Servicios de interés:</p>

<input type="checkbox" id="web" name="servicios[]" value="Web">
<label for="web">Desarrollo web</label>

<input type="checkbox" id="redes" name="servicios[]" value="Redes">
<label for="redes">Administración de redes</label>

<input type="checkbox" id="seguridad" name="servicios[]" value="Seguridad">
<label for="seguridad">Ciberseguridad</label>
```

El uso de `servicios[]` permite enviar varias selecciones como un array.

### 3.8. Botones de opción

El campo `radio` permite seleccionar una única opción dentro de un grupo.

```html
<p>Turno preferido:</p>

<input type="radio" id="manana" name="turno" value="Mañana">
<label for="manana">Mañana</label>

<input type="radio" id="tarde" name="turno" value="Tarde">
<label for="tarde">Tarde</label>
```

Los campos deben compartir el mismo atributo `name` para formar parte del mismo grupo.

### 3.9. Listas desplegables

La etiqueta `select` permite seleccionar una opción de una lista.

```html
<label for="provincia">Provincia:</label>

<select id="provincia" name="provincia">

    <option value="Valencia">Valencia</option>
    <option value="Alicante">Alicante</option>
    <option value="Castellon">Castellón</option>

</select>
```

### 3.10. Campo oculto

El campo `hidden` permite enviar un valor que no se muestra visualmente en el formulario.

```html
<input type="hidden" name="origen" value="contacto">
```

Aunque el usuario no lo vea directamente en la página, puede modificarlo utilizando las herramientas del navegador. Por tanto, nunca debe utilizarse para transmitir información que el servidor deba considerar fiable, como permisos, precios o identificadores de usuario autorizados.

## 4. Métodos GET y POST para enviar información

Los formularios HTML utilizan principalmente dos métodos HTTP para enviar información al servidor: GET y POST.

La elección depende del tipo de operación que queramos realizar.

### 4.1. Método GET

El método GET transmite los datos como parte de la URL.

Ejemplo:

```html
<form action="buscar.php" method="get">

    <label for="termino">Buscar:</label>

    <input type="text" id="termino" name="termino">

    <button type="submit">Buscar</button>

</form>
```

Si el usuario introduce el término `PHP`, el navegador realizará una petición similar a:

```text
http://servidor/buscar.php?termino=PHP
```

PHP puede recuperar el dato mediante `$_GET`.

**Características de GET:**

- Los datos aparecen en la URL.
- Las peticiones pueden guardarse en favoritos.
- Los parámetros pueden compartirse mediante enlaces.
- No es adecuado para transmitir contraseñas o información privada.
- Resulta apropiado para búsquedas y filtros.
- La longitud de la URL está limitada por los navegadores y servidores.

### 4.2. Método POST

El método POST transmite los datos en el cuerpo de la petición HTTP, no como parámetros de la URL.

Ejemplo:

```html
<form action="registrar.php" method="post">

    <label for="nombre">Nombre:</label>

    <input type="text" id="nombre" name="nombre">

    <button type="submit">Registrar</button>

</form>
```

PHP puede recuperar el dato mediante `$_POST`.

**Características de POST:**

- Los datos no aparecen en la URL.
- Permite enviar cantidades mayores de información que GET, dentro de los límites configurados.
- Es apropiado para operaciones que modifican información.
- Se utiliza habitualmente para registros, comentarios y solicitudes.
- No cifra los datos por sí mismo.

**Importante:** utilizar POST no significa que la información sea segura. Para proteger los datos transmitidos, especialmente contraseñas y datos personales, debemos utilizar HTTPS.

### 4.3. Comparación entre GET y POST

| Característica | GET | POST |
|---|---|---|
| Transmisión | URL | Cuerpo de la petición |
| Datos visibles en URL | Sí | No |
| Uso habitual | Consultas y búsquedas | Envío de información |
| Favoritos y enlaces | Puede guardarse | No se guarda como una URL equivalente |
| Adecuado para contraseñas | No | Sí, utilizando HTTPS |
| Modificación de información | No debería utilizarse para ello | Habitual |

### 4.4. Cuándo utilizar cada método

Utilizaremos GET cuando queramos consultar información sin modificar el estado de la aplicación.

Por ejemplo:

- Buscar una dirección.
- Consultar una noticia.
- Filtrar una lista.
- Consultar información de un registro.

Utilizaremos POST cuando queramos enviar información para procesarla o modificar el estado de la aplicación.

Por ejemplo:

- Registrar un usuario.
- Enviar un comentario.
- Solicitar una cita.
- Modificar datos personales.
- Enviar una incidencia.

## 5. Recepción de datos mediante PHP: $_GET y $_POST

Cuando un formulario envía información, PHP permite acceder a los datos mediante variables superglobales.

Las variables superglobales están disponibles en cualquier ámbito del programa sin necesidad de declararlas previamente.

Las más importantes para trabajar con formularios son:

- `$_GET`: contiene los parámetros recibidos mediante GET.
- `$_POST`: contiene los datos recibidos mediante POST.
- `$_SERVER`: contiene información sobre la petición y el entorno del servidor.
- `$_FILES`: contiene información sobre los archivos enviados mediante formularios.

### 5.1. Recuperar información mediante GET

Formulario `buscar.html`:

```html
<form action="buscar.php" method="get">

    <label for="ciudad">Ciudad:</label>

    <input type="text" id="ciudad" name="ciudad">

    <button type="submit">Buscar</button>

</form>
```

Documento `buscar.php`:

```php
<?php

if (isset($_GET["ciudad"])) {

    $ciudad = $_GET["ciudad"];

    echo "Ciudad consultada: " . htmlspecialchars($ciudad, ENT_QUOTES, "UTF-8");

} else {

    echo "No se ha indicado ninguna ciudad";

}

```

La función `isset()` comprueba que el parámetro existe y no tiene valor `null`.

La función `htmlspecialchars()` transforma determinados caracteres especiales para evitar que se interpreten como código HTML cuando se muestran en la página.

### 5.2. Recuperar información mediante POST

Formulario `contacto.html`:

```html
<form action="contacto.php" method="post">

    <label for="nombre">Nombre:</label>

    <input type="text" id="nombre" name="nombre">

    <label for="mensaje">Mensaje:</label>

    <textarea id="mensaje" name="mensaje"></textarea>

    <button type="submit">Enviar</button>

</form>
```

Documento `contacto.php`:

```php
<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nombre = $_POST["nombre"] ?? "";
    $mensaje = $_POST["mensaje"] ?? "";

    echo "Nombre: " . htmlspecialchars($nombre, ENT_QUOTES, "UTF-8");

    echo "<br>";

    echo "Mensaje: " . htmlspecialchars($mensaje, ENT_QUOTES, "UTF-8");

} else {

    echo "Método de petición no permitido";

}

```

En este ejemplo:

- `$_SERVER["REQUEST_METHOD"]` permite conocer el método HTTP utilizado.
- `$_POST` contiene los datos enviados.
- El operador `??` proporciona un valor alternativo cuando una variable o índice no está definido.
- `htmlspecialchars()` permite mostrar los datos de forma segura en HTML.

### 5.3. Comprobar la existencia de campos

No debemos suponer que todos los campos del formulario siempre estarán presentes.

Un usuario puede enviar una petición modificada manualmente o acceder directamente al documento PHP.

Por eso debemos comprobar los datos recibidos.

```php
<?php

$nombre = $_POST["nombre"] ?? null;

if ($nombre === null) {

    echo "No se ha recibido el nombre";

} else {

    echo "Nombre recibido correctamente";

}

```

### 5.4. Recuperar varias opciones de un formulario

Cuando utilizamos casillas de verificación con nombres terminados en `[]`, PHP recibe un array.

Formulario:

```html
<form action="servicios.php" method="post">

    <input type="checkbox" name="servicios[]" value="Web">
    <label>Desarrollo web</label>

    <input type="checkbox" name="servicios[]" value="Redes">
    <label>Administración de redes</label>

    <input type="checkbox" name="servicios[]" value="Seguridad">
    <label>Ciberseguridad</label>

    <button type="submit">Enviar</button>

</form>
```

Documento `servicios.php`:

```php
<?php

$servicios = $_POST["servicios"] ?? [];

if (is_array($servicios)) {

    foreach ($servicios as $servicio) {

        echo htmlspecialchars($servicio, ENT_QUOTES, "UTF-8") . "<br>";

    }

}

```

Es importante comprobar que el dato recibido tiene el tipo esperado antes de utilizarlo.

## 6. Validación de los datos recibidos mediante PHP

La validación consiste en comprobar que los datos recibidos cumplen las condiciones que necesita nuestra aplicación.

No debemos confiar exclusivamente en las comprobaciones realizadas por el navegador.

Los atributos HTML como `required`, `min`, `max` o `maxlength` mejoran la experiencia del usuario, pero pueden modificarse o evitarse.

Por tanto, PHP debe realizar sus propias comprobaciones.

### 6.1. Comprobar campos obligatorios

Podemos utilizar `trim()` para eliminar los espacios al principio y al final de una cadena.

```php
<?php

$nombre = trim($_POST["nombre"] ?? "");

if ($nombre === "") {

    echo "El nombre es obligatorio";

} else {

    echo "Nombre válido";

}

```

### 6.2. Validar una dirección de correo electrónico

PHP dispone de `filter_var()` para comprobar diferentes formatos.

```php
<?php

$correo = trim($_POST["correo"] ?? "");

if (filter_var($correo, FILTER_VALIDATE_EMAIL)) {

    echo "Correo electrónico válido";

} else {

    echo "Correo electrónico incorrecto";

}

```

Esta comprobación valida el formato, pero no garantiza que la dirección exista ni que pertenezca al usuario.

### 6.3. Validar números enteros

Podemos utilizar `FILTER_VALIDATE_INT` para comprobar si un dato es un número entero válido.

```php
<?php

$edad = filter_var(
    $_POST["edad"] ?? null,
    FILTER_VALIDATE_INT
);

if ($edad === false || $edad === null) {

    echo "La edad debe ser un número entero";

} elseif ($edad < 0 || $edad > 120) {

    echo "La edad está fuera del intervalo permitido";

} else {

    echo "Edad válida: $edad";

}

```

Es importante utilizar comparaciones estrictas con `false`, porque el valor entero `0` puede ser válido para determinados campos.

### 6.4. Validar una longitud máxima

Podemos comprobar que una cadena no supere una longitud determinada.

```php
<?php

$comentario = trim($_POST["comentario"] ?? "");

if ($comentario === "") {

    echo "El comentario no puede estar vacío";

} elseif (strlen($comentario) > 500) {

    echo "El comentario supera los 500 bytes";

} else {

    echo "Comentario válido";

}

```

`strlen()` mide bytes, no necesariamente caracteres. Para limitar caracteres en textos UTF-8 debemos utilizar `mb_strlen()` si está instalada la extensión `mbstring`.

### 6.5. Validar valores permitidos

En ocasiones, el usuario solo puede seleccionar determinados valores.

No debemos confiar en que el navegador envíe exclusivamente las opciones que hemos definido.

```php
<?php

$turnosPermitidos = ["Mañana", "Tarde"];

$turno = $_POST["turno"] ?? "";

if (in_array($turno, $turnosPermitidos, true)) {

    echo "Turno válido";

} else {

    echo "Turno no permitido";

}

```

El tercer argumento de `in_array()` establece una comparación estricta.

### 6.6. Recoger y mostrar errores de validación

En lugar de mostrar los errores de manera independiente, podemos almacenarlos en un array.

```php
<?php

$errores = [];

$nombre = trim($_POST["nombre"] ?? "");
$correo = trim($_POST["correo"] ?? "");

if ($nombre === "") {

    $errores[] = "El nombre es obligatorio";

}

if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {

    $errores[] = "El correo electrónico no es válido";

}

if (count($errores) > 0) {

    foreach ($errores as $error) {

        echo htmlspecialchars($error, ENT_QUOTES, "UTF-8") . "<br>";

    }

} else {

    echo "Todos los datos son correctos";

}

```

Este sistema permite informar al usuario de todos los errores encontrados en lugar de detenerse en el primero.

## 7. Seguridad en el procesamiento de formularios

Los formularios son una de las principales vías de entrada de información en una aplicación web.

Por eso debemos aplicar medidas de seguridad tanto en el navegador como en el servidor.

### 7.1. No confiar en los datos recibidos

Todos los datos enviados desde el navegador deben considerarse no confiables.

Un usuario puede modificar:

- Los valores de los campos.
- Los nombres de los parámetros.
- Los campos ocultos.
- Las opciones de las listas.
- El método de envío.
- La petición HTTP completa.

Por tanto, las validaciones deben realizarse siempre en PHP.

### 7.2. Evitar ataques XSS

Un ataque XSS (*Cross-Site Scripting*) puede producirse cuando una aplicación muestra información proporcionada por un usuario sin tratarla correctamente.

Por ejemplo, un usuario podría enviar:

```html
<script>alert("Ataque")</script>
```

Si la aplicación muestra directamente ese contenido como HTML, el navegador podría interpretarlo como código.

Para evitarlo, debemos escapar los datos antes de mostrarlos en HTML.

```php
<?php

$comentario = $_POST["comentario"] ?? "";

echo htmlspecialchars($comentario, ENT_QUOTES, "UTF-8");

```

Esta operación convierte caracteres especiales en entidades HTML para que se muestren como texto.

### 7.3. Protección frente a CSRF

Un ataque CSRF (*Cross-Site Request Forgery*) intenta conseguir que un usuario autenticado realice una operación sin que lo pretenda.

Para proteger los formularios que modifican información podemos utilizar tokens CSRF.

Un token CSRF es un valor aleatorio generado por el servidor y asociado a la sesión del usuario.

Ejemplo simplificado de generación del token:

```php
<?php

session_start();

if (empty($_SESSION["csrf_token"])) {

    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));

}

```

En el formulario incluimos un campo oculto:

```php
<input
    type="hidden"
    name="csrf_token"
    value="<?= htmlspecialchars($_SESSION["csrf_token"], ENT_QUOTES, "UTF-8") ?>"
>
```

Cuando se recibe el formulario, comprobamos el token:

```php
<?php

session_start();

$tokenRecibido = $_POST["csrf_token"] ?? "";

if (
    !is_string($tokenRecibido) ||
    !hash_equals($_SESSION["csrf_token"] ?? "", $tokenRecibido)
) {

    exit("Solicitud no válida");

}

```

En una aplicación real, la comprobación debe integrarse con el procesamiento del formulario y realizarse antes de ejecutar cualquier operación que modifique información.

### 7.4. Protección de contraseñas

Si un formulario recoge contraseñas, nunca debemos almacenarlas directamente en texto plano.

PHP dispone de funciones específicas para gestionar contraseñas:

- `password_hash()`: genera un hash seguro de la contraseña.
- `password_verify()`: comprueba una contraseña frente a su hash.
- `password_needs_rehash()`: permite comprobar si un hash necesita actualizarse.

Ejemplo de generación de un hash:

```php
<?php

$contrasena = "ClaveSegura123";

$hash = password_hash($contrasena, PASSWORD_DEFAULT);

echo $hash;

```

El hash es lo que debe almacenarse, nunca la contraseña original.

### 7.5. Utilizar HTTPS

Los formularios que transmiten información sensible deben utilizar HTTPS.

HTTPS protege la comunicación entre el navegador y el servidor mediante cifrado TLS.

Es especialmente importante cuando se transmiten:

- Contraseñas.
- Datos personales.
- Información privada.
- Datos de acceso.
- Información de carácter económico.

POST no cifra la información. HTTPS es el mecanismo que protege los datos durante el transporte.

### 7.6. Evitar mostrar errores internos

No debemos mostrar al usuario mensajes que revelen información técnica del servidor.

Por ejemplo, no debemos mostrar:

- Rutas internas del sistema.
- Consultas SQL.
- Contraseñas.
- Datos de configuración.
- Mensajes detallados de excepciones.

Los errores técnicos deben registrarse en los archivos de registro del servidor y mostrarse al usuario mensajes comprensibles.

## 8. Formularios avanzados: archivos y envío de información

Además de los campos habituales, HTML permite enviar archivos al servidor y transmitir conjuntos de datos más complejos.

### 8.1. Envío de archivos mediante formularios

Para enviar archivos debemos utilizar:

- El método `POST`.
- El atributo `enctype="multipart/form-data"`.
- Un campo de tipo `file`.

Ejemplo:

```html
<form action="subir.php" method="post" enctype="multipart/form-data">

    <label for="documento">Selecciona un documento:</label>

    <input type="file" id="documento" name="documento">

    <button type="submit">Enviar archivo</button>

</form>
```

El archivo se recibe mediante la variable superglobal `$_FILES`.

### 8.2. Información recibida en $_FILES

PHP proporciona diferentes datos sobre el archivo enviado.

| Índice | Información |
|---|---|
| `name` | Nombre original del archivo |
| `type` | Tipo MIME declarado por el navegador |
| `tmp_name` | Ruta temporal del archivo en el servidor |
| `error` | Código de error de la subida |
| `size` | Tamaño del archivo en bytes |

El valor `type` proporcionado por el navegador no debe considerarse fiable. El servidor debe comprobar el tipo real del archivo.

### 8.3. Ejemplo de recepción de un archivo

Documento `subir.php`:

```php
<?php

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    exit("Método no permitido");

}

if (!isset($_FILES["documento"])) {

    exit("No se ha recibido ningún archivo");

}

$archivo = $_FILES["documento"];

if ($archivo["error"] !== UPLOAD_ERR_OK) {

    exit("Se ha producido un error durante la subida");

}

$limite = 2 * 1024 * 1024;

if ($archivo["size"] > $limite) {

    exit("El archivo supera los 2 MB permitidos");

}

$finfo = new finfo(FILEINFO_MIME_TYPE);

$tipo = $finfo->file($archivo["tmp_name"]);

$tiposPermitidos = [
    "application/pdf" => "pdf",
    "image/jpeg" => "jpg",
    "image/png" => "png"
];

if (!isset($tiposPermitidos[$tipo])) {

    exit("Tipo de archivo no permitido");

}

$directorio = "/var/www/archivos/";

if (!is_dir($directorio)) {

    exit("El directorio de destino no existe");

}

$nombreFinal = bin2hex(random_bytes(16)) . "." . $tiposPermitidos[$tipo];

$rutaDestino = $directorio . $nombreFinal;

if (move_uploaded_file($archivo["tmp_name"], $rutaDestino)) {

    echo "Archivo recibido correctamente";

} else {

    echo "No se ha podido guardar el archivo";

}

```

Este ejemplo requiere que la extensión `fileinfo` esté disponible y que el usuario con el que se ejecuta PHP tenga permisos de escritura en el directorio.

El directorio de destino se encuentra fuera de `/var/www/html`, por lo que los archivos no quedan publicados directamente en la web.

En una aplicación real también debemos establecer límites de subida en PHP y Apache, comprobar permisos y evitar que los archivos puedan ejecutarse como código.

### 8.4. Configuración de PHP para subir archivos

PHP dispone de diferentes parámetros de configuración relacionados con la subida de archivos.

Podemos consultarlos mediante:

```bash
php -i | grep -E "file_uploads|upload_max_filesize|post_max_size|upload_tmp_dir"
```

Los parámetros principales son:

| Parámetro | Finalidad |
|---|---|
| `file_uploads` | Activa o desactiva la subida de archivos |
| `upload_max_filesize` | Tamaño máximo permitido por archivo |
| `post_max_size` | Tamaño máximo de los datos POST |
| `upload_tmp_dir` | Directorio temporal de los archivos |

El valor de `post_max_size` debe ser suficiente para contener el archivo y el resto de los datos del formulario.

Los cambios de configuración deben realizarse en el archivo `php.ini` correspondiente a la versión de PHP utilizada por Apache. Después de modificarlo, debemos reiniciar Apache.

## 9. Aplicación práctica en Ubuntu Server con Apache y PHP

Vamos a desarrollar un formulario de contacto que permita introducir información y procesarla mediante PHP.

Utilizaremos el entorno instalado durante la UP1.

Los archivos PHP y HTML se guardarán en el directorio habitual de publicación de Apache:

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

### 9.2. Crear el formulario

Creamos el archivo:

```bash
sudo nano /var/www/html/formulario.html
```

Introducimos el siguiente contenido:

```html
<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Formulario de contacto</title>

</head>

<body>

    <h1>Formulario de contacto</h1>

    <form action="procesar.php" method="post">

        <p>

            <label for="nombre">Nombre:</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                maxlength="50"
                required
            >

        </p>

        <p>

            <label for="correo">Correo electrónico:</label>

            <input
                type="email"
                id="correo"
                name="correo"
                required
            >

        </p>

        <p>

            <label for="edad">Edad:</label>

            <input
                type="number"
                id="edad"
                name="edad"
                min="0"
                max="120"
                required
            >

        </p>

        <p>

            <label for="asunto">Asunto:</label>

            <select id="asunto" name="asunto" required>

                <option value="">Selecciona una opción</option>

                <option value="Consulta">Consulta</option>

                <option value="Incidencia">Incidencia</option>

                <option value="Sugerencia">Sugerencia</option>

            </select>

        </p>

        <p>

            <label for="mensaje">Mensaje:</label>

            <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                maxlength="500"
                required
            ></textarea>

        </p>

        <button type="submit">Enviar formulario</button>

    </form>

</body>

</html>
```

### 9.3. Crear el documento PHP que procesa el formulario

Creamos el archivo:

```bash
sudo nano /var/www/html/procesar.php
```

Introducimos el siguiente código:

```php
<?php

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

// Recuperar los datos recibidos.

$nombre = trim($_POST["nombre"] ?? "");
$correo = trim($_POST["correo"] ?? "");
$edad = filter_var($_POST["edad"] ?? null, FILTER_VALIDATE_INT);
$asunto = $_POST["asunto"] ?? "";
$mensaje = trim($_POST["mensaje"] ?? "");

// Preparar el array de errores.

$errores = [];

// Validar el nombre.

if ($nombre === "") {

    $errores[] = "El nombre es obligatorio";

} elseif (strlen($nombre) > 50) {

    $errores[] = "El nombre supera los 50 bytes";

}

// Validar el correo.

if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {

    $errores[] = "El correo electrónico no es válido";

}

// Validar la edad.

if ($edad === false || $edad === null || $edad < 0 || $edad > 120) {

    $errores[] = "La edad debe ser un número entre 0 y 120";

}

// Validar el asunto.

$asuntosPermitidos = [
    "Consulta",
    "Incidencia",
    "Sugerencia"
];

if (!is_string($asunto) || !in_array($asunto, $asuntosPermitidos, true)) {

    $errores[] = "El asunto seleccionado no es válido";

}

// Validar el mensaje.

if ($mensaje === "") {

    $errores[] = "El mensaje es obligatorio";

} elseif (strlen($mensaje) > 500) {

    $errores[] = "El mensaje supera los 500 bytes";

}

// Mostrar errores o procesar la información.

if (count($errores) > 0) {

    echo "<h1>Se han encontrado errores</h1>";

    foreach ($errores as $error) {

        echo "<p>" . htmlspecialchars($error, ENT_QUOTES, "UTF-8") . "</p>";

    }

    echo '<p><a href="formulario.html">Volver al formulario</a></p>';

    exit;

}

// Mostrar los datos recibidos de forma segura.

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Datos recibidos</title>

</head>

<body>

    <h1>Formulario recibido correctamente</h1>

    <p>
        <strong>Nombre:</strong>
        <?= htmlspecialchars($nombre, ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        <strong>Correo:</strong>
        <?= htmlspecialchars($correo, ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        <strong>Edad:</strong>
        <?= htmlspecialchars((string) $edad, ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        <strong>Asunto:</strong>
        <?= htmlspecialchars($asunto, ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>
        <strong>Mensaje:</strong>
        <?= nl2br(htmlspecialchars($mensaje, ENT_QUOTES, "UTF-8")) ?>
    </p>

    <p>La información se ha recibido y validado correctamente.</p>

    <a href="formulario.html">Volver</a>

</body>

</html>
```

Este ejemplo valida los datos recibidos y muestra el resultado. No almacena la información de manera permanente.

### 9.4. Comprobar los permisos

Los archivos deben poder ser leídos por Apache.

Podemos establecer permisos adecuados:

```bash
sudo chown root:root /var/www/html/formulario.html
sudo chown root:root /var/www/html/procesar.php

sudo chmod 644 /var/www/html/formulario.html
sudo chmod 644 /var/www/html/procesar.php
```

No es necesario conceder permisos de escritura a Apache para este ejemplo.

### 9.5. Acceder desde el navegador

Desde un equipo con acceso al servidor, introducimos:

```text
http://DIRECCION_IP_DEL_SERVIDOR/formulario.html
```

Sustituimos `DIRECCION_IP_DEL_SERVIDOR` por la dirección IP real del servidor Ubuntu.

Introducimos diferentes datos y pulsamos el botón de envío.

Apache ejecutará `procesar.php`, que recibirá la información, comprobará los valores y generará una respuesta HTML.

### 9.6. Comprobar errores

Podemos comprobar la sintaxis del archivo PHP:

```bash
php -l /var/www/html/procesar.php
```

Para consultar los errores registrados por Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

También podemos comprobar la configuración de PHP utilizada por Apache mediante un archivo temporal con `phpinfo()`, pero debemos eliminarlo después de realizar las pruebas porque puede revelar información sensible del servidor.

## 10. Actividades propuestas

Las siguientes actividades permitirán practicar la creación, recepción y validación de formularios mediante PHP.

Todas se realizarán en Ubuntu Server con Apache y PHP, utilizando archivos independientes.

### Actividad 1. Formulario de datos personales

Crea un formulario HTML que solicite:

- Nombre.
- Apellidos.
- Edad.
- Ciudad de residencia.

Envía los datos mediante POST a un documento PHP.

El documento PHP deberá recuperar la información y mostrarla en el navegador.

### Actividad 2. Formulario de búsqueda

Crea un formulario que permita introducir el nombre de una ciudad.

Utiliza el método GET para enviar la información a `buscar.php`.

El documento PHP deberá:

- Comprobar si se ha recibido el parámetro.
- Recuperar el nombre de la ciudad.
- Mostrar el resultado de forma segura.
- Informar cuando no se haya introducido ninguna ciudad.

Comprueba cómo cambia la URL al realizar diferentes búsquedas.

### Actividad 3. Formulario de contacto

Crea un formulario que solicite:

- Nombre.
- Correo electrónico.
- Asunto.
- Mensaje.

Procesa la información mediante PHP.

Comprueba que los campos obligatorios no estén vacíos y que el correo electrónico tenga un formato válido.

Si existen errores, deberán mostrarse todos ellos.

### Actividad 4. Formulario de calificaciones

Crea un formulario que permita introducir:

- Nombre del alumno.
- Primera calificación.
- Segunda calificación.
- Tercera calificación.

Envía la información mediante POST.

En PHP deberás:

1. Comprobar que las calificaciones son numéricas.
2. Verificar que están comprendidas entre 0 y 10.
3. Calcular la media.
4. Mostrar la calificación media.
5. Indicar si el alumno ha aprobado o suspendido.

No debes realizar los cálculos si los datos no son válidos.

### Actividad 5. Formulario de selección de servicios

Crea un formulario con varias casillas de verificación:

- Desarrollo web.
- Administración de redes.
- Ciberseguridad.
- Administración de sistemas.
- Bases de datos.

El usuario podrá seleccionar varios servicios.

Envía la información mediante POST y utiliza PHP para mostrar todas las opciones seleccionadas.

Comprueba qué ocurre cuando no se selecciona ninguna opción.

### Actividad 6. Formulario de preferencias

Crea un formulario que permita seleccionar:

- Turno preferido: mañana o tarde.
- Modalidad: presencial o semipresencial.
- Provincia: Valencia, Alicante o Castellón.

Utiliza botones `radio` para el turno, una lista desplegable para la provincia y los campos adecuados para el resto de información.

En PHP comprueba que los valores recibidos pertenecen a las opciones permitidas.

### Actividad 7. Formulario de registro

Crea un formulario que solicite:

- Nombre de usuario.
- Correo electrónico.
- Contraseña.
- Confirmación de contraseña.

En PHP deberás:

1. Comprobar que todos los campos están presentes.
2. Validar el formato del correo.
3. Comprobar que la contraseña cumple una longitud mínima de 10 caracteres.
4. Comprobar que las dos contraseñas coinciden.
5. Generar un hash de la contraseña mediante `password_hash()`.

No muestres la contraseña ni el hash en la página de resultados. En esta actividad no es necesario guardar los datos en una base de datos.

### Actividad 8. Formulario de envío de archivos

Crea un formulario que permita subir un documento PDF.

El formulario deberá utilizar:

- Método POST.
- `enctype="multipart/form-data"`.
- Campo de tipo file.

El documento PHP deberá:

1. Comprobar que se ha recibido un archivo.
2. Comprobar que no se ha producido ningún error.
3. Limitar el tamaño máximo a 2 MB.
4. Comprobar que el tipo MIME real es PDF.
5. Generar un nombre de archivo aleatorio.
6. Guardar el archivo fuera del directorio público de Apache.

No debes confiar en la extensión del nombre original ni en el tipo MIME declarado por el navegador.

### Actividad 9. Protección de un formulario mediante token CSRF

Crea un formulario que permita enviar una sugerencia.

Implementa un sistema de protección CSRF mediante sesiones PHP.

Deberás:

1. Iniciar una sesión.
2. Generar un token aleatorio con `random_bytes()`.
3. Mostrar el token en un campo oculto.
4. Recuperar el token al recibir el formulario.
5. Comparar ambos valores mediante `hash_equals()`.
6. Rechazar la petición cuando el token no sea válido.

Comprueba el funcionamiento modificando o eliminando el token enviado.

### Actividad 10. Desarrollo de un sistema de recogida de incidencias

Desarrolla un pequeño sistema web para recoger incidencias técnicas.

El formulario deberá solicitar:

- Nombre de la persona que comunica la incidencia.
- Correo electrónico.
- Tipo de incidencia: hardware, software, red o seguridad.
- Prioridad: baja, media o alta.
- Fecha en la que se ha producido.
- Descripción detallada.

El documento PHP deberá:

1. Comprobar que la petición se ha enviado mediante POST.
2. Recuperar todos los campos.
3. Validar los campos obligatorios.
4. Comprobar que el correo electrónico es correcto.
5. Verificar que el tipo y la prioridad pertenecen a los valores permitidos.
6. Comprobar que la fecha tiene un formato válido.
7. Limitar la longitud de la descripción.
8. Mostrar todos los errores encontrados.
9. Mostrar los datos recibidos cuando sean correctos.
10. Escapar correctamente los datos antes de mostrarlos en HTML.

Añade un token CSRF para proteger el envío del formulario.

**Entrega de las actividades:**

El alumnado entregará un documento PDF que incluya:

1. El enunciado de cada actividad.
2. El código HTML de los formularios.
3. El código PHP utilizado para recibir y procesar los datos.
4. Capturas de pantalla de los formularios en el navegador.
5. Capturas de los resultados obtenidos.
6. Pruebas realizadas con datos correctos e incorrectos.
7. Explicación de las diferencias entre GET y POST.
8. Explicación de las validaciones realizadas.
9. Los errores encontrados y la solución aplicada.
10. Una breve explicación de las medidas de seguridad utilizadas.

Las capturas deberán ser legibles, estar centradas y acompañadas de una descripción técnica.

Se valorará especialmente que el alumnado sea capaz de crear formularios funcionales, recibir correctamente la información mediante PHP, validar los datos en el servidor y aplicar medidas básicas de seguridad.
