---
title: 🚀 UP5.9. Aislamiento y seguridad del entorno de cada usuario - CE5.i)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| i) Se ha verificado el aislamiento del entorno específico de cada usuario. | Práctico | 5 % |

### 1. Introducción
<!-- 


# UP5.9. Aislamiento del entorno específico de cada usuario mediante PHP

## 1. Introducción al aislamiento de usuarios en aplicaciones web

Cuando desarrollamos una aplicación web en la que pueden acceder diferentes usuarios, debemos garantizar que cada uno disponga de un entorno propio y que no pueda consultar ni modificar la información privada de los demás.

Por ejemplo, imaginemos una aplicación web en la que diferentes personas pueden:

- Registrar sus propias solicitudes.
- Guardar documentos personales.
- Consultar sus datos de perfil.
- Modificar sus preferencias.
- Consultar el historial de sus operaciones.

Cada usuario debe poder trabajar con su propia información sin interferir en la de los demás.

### 1.1. ¿Qué significa aislar el entorno de cada usuario?

El aislamiento consiste en separar los datos, recursos y operaciones que pertenecen a cada usuario.

Por ejemplo, si tenemos tres usuarios:

| Identificador | Usuario | Información privada |
|---:|---|---|
| 1 | ana | Solicitudes y documentos de Ana |
| 2 | carlos | Solicitudes y documentos de Carlos |
| 3 | maria | Solicitudes y documentos de María |

Ana debe poder consultar sus solicitudes y documentos, pero no los de Carlos ni los de María.

Este aislamiento debe aplicarse tanto a la consulta de información como a su creación, modificación y eliminación.

### 1.2. Elementos que debemos aislar

En una aplicación web podemos encontrar diferentes elementos que deben mantenerse separados:

| Elemento | Ejemplo |
|---|---|
| Datos personales | Nombre, correo y teléfono |
| Registros | Solicitudes, comentarios o tareas |
| Documentos | Archivos PDF o imágenes privadas |
| Preferencias | Idioma, configuración o apariencia |
| Sesiones | Información de autenticación de cada usuario |
| Operaciones | Modificación y eliminación de recursos propios |

### 1.3. Diferencia entre autenticación y aislamiento

La autenticación permite comprobar quién es el usuario.

El aislamiento garantiza que ese usuario solamente pueda acceder a los recursos que le corresponden.

Por tanto, no es suficiente con comprobar que alguien ha iniciado sesión.

Por ejemplo:

1. Ana inicia sesión correctamente.
2. Ana accede a una solicitud identificada con el número 25.
3. La aplicación comprueba que la solicitud pertenece a Ana.
4. Si pertenece a Carlos, la aplicación deniega el acceso.

La aplicación debe comprobar siempre la propiedad de los recursos.

### 1.4. Aislamiento en nuestro entorno de trabajo

Trabajaremos con el entorno instalado durante la UP1:

- Ubuntu Server como sistema operativo.
- Apache como servidor web.
- PHP como lenguaje de guiones de servidor.
- MariaDB como sistema gestor de bases de datos.
- PDO para realizar las consultas desde PHP.

No necesitamos crear un sistema operativo independiente para cada usuario. El aislamiento se realizará principalmente mediante la aplicación PHP, las sesiones, las consultas a la base de datos y los permisos del sistema de archivos.

---

## 2. Identificación del usuario y relación con su información

Para conseguir el aislamiento necesitamos conocer qué usuario está realizando cada petición.

En la unidad anterior hemos trabajado con la identificación, autenticación y autorización de usuarios. Ahora utilizaremos esa información para garantizar que cada persona accede exclusivamente a sus propios recursos.

### 2.1. Identificador único de usuario

Cada usuario debe tener un identificador único en la base de datos.

Por ejemplo:

| id | usuario | rol |
|---:|---|---|
| 1 | ana | usuario |
| 2 | carlos | usuario |
| 3 | maria | administrador |

El identificador permite relacionar los registros de otras tablas con su propietario.

No debemos utilizar el nombre de usuario como único mecanismo de relación, ya que puede cambiar. Es preferible utilizar un identificador numérico estable.

### 2.2. Almacenar el identificador en la sesión

Cuando un usuario inicia sesión correctamente, PHP puede guardar su identificador en la variable superglobal `$_SESSION`.

Por ejemplo:

```php
<?php

session_start();

$_SESSION["usuario_id"] = 1;
$_SESSION["usuario"] = "ana";
$_SESSION["rol"] = "usuario";

```

En una aplicación real, estos valores deben obtenerse de la cuenta autenticada en la base de datos.

A partir de ese momento, los documentos PHP pueden consultar el identificador del usuario autenticado.

```php
<?php

session_start();

$usuarioId = $_SESSION["usuario_id"] ?? null;

if ($usuarioId === null) {

    exit("Usuario no autenticado");

}

echo "Identificador del usuario: " . $usuarioId;

```

### 2.3. No confiar en identificadores enviados por el navegador

Una práctica incorrecta sería recibir el identificador del usuario mediante GET:

```text
mis_datos.php?usuario_id=1
```

El usuario podría modificar la dirección:

```text
mis_datos.php?usuario_id=2
```

Si la aplicación utiliza directamente ese valor para consultar información, podría mostrar los datos de otra persona.

La solución es obtener siempre el identificador del usuario autenticado desde la sesión:

```php
$usuarioId = $_SESSION["usuario_id"];
```

El navegador no debe decidir a qué usuario pertenecen los datos que está consultando.

### 2.4. Cada petición debe comprobar el acceso

No basta con comprobar la sesión cuando el usuario inicia sesión.

Cada documento privado debe verificar que existe una sesión válida.

Creamos un archivo reutilizable:

```bash
sudo nano /var/www/includes/requiere_login.php
```

Contenido:

```php
<?php

if (session_status() !== PHP_SESSION_ACTIVE) {

    session_start();

}

if (empty($_SESSION["usuario_id"])) {

    header("Location: /login.php");

    exit;

}

header("Cache-Control: no-store, private");

```

Este archivo:

- Inicia la sesión si todavía no está iniciada.
- Comprueba que existe un identificador de usuario.
- Redirige al formulario de acceso si no hay autenticación.
- Indica que el contenido privado no debe almacenarse en cachés compartidas.

Podemos incluirlo en todos los documentos que necesiten autenticación:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

```

**Importante:** las sesiones permiten identificar al usuario dentro de una sesión de navegador. Dos navegadores diferentes pueden mantener sesiones independientes para la misma cuenta. Para probar el aislamiento entre cuentas, conviene utilizar perfiles de navegador diferentes o cerrar sesión antes de cambiar de usuario.

---

## 3. Diseño de una base de datos que permita aislar la información

La base de datos debe permitir relacionar cada registro con el usuario que lo ha creado.

Para ello utilizaremos claves primarias y claves foráneas.

### 3.1. Relacionar los datos con su propietario

Imaginemos una aplicación en la que los usuarios pueden registrar solicitudes.

Cada solicitud debe estar relacionada con el usuario que la ha creado.

La estructura lógica sería:

```text
USUARIOS
--------
id
nombre
usuario
correo
password
rol

        1
        |
        | tiene
        |
        N

SOLICITUDES
-----------
id
usuario_id
descripcion
fecha
estado
```

La relación indica que un usuario puede tener muchas solicitudes, pero cada solicitud pertenece a un único usuario.

### 3.2. Crear la tabla de solicitudes

Partimos de la tabla `usuarios` creada en la unidad anterior.

Creamos una nueva tabla:

```sql
CREATE TABLE solicitudes (

    id INT AUTO_INCREMENT PRIMARY KEY,

    usuario_id INT NOT NULL,

    descripcion VARCHAR(500) NOT NULL,

    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    estado VARCHAR(30) NOT NULL DEFAULT 'pendiente',

    CONSTRAINT fk_solicitudes_usuarios
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)

        ON DELETE CASCADE

);
```

El campo más importante para el aislamiento es:

```sql
usuario_id INT NOT NULL
```

Este campo identifica al propietario de cada solicitud.

La clave foránea garantiza que el usuario relacionado exista en la tabla `usuarios`.

La opción `ON DELETE CASCADE` hace que, al eliminar un usuario, también se eliminen sus solicitudes. Esta política debe elegirse conscientemente según las necesidades de la aplicación y sus obligaciones de conservación de datos.

### 3.3. Ejemplo de registros

La tabla podría contener los siguientes datos:

| id | usuario_id | descripcion | estado |
|---:|---:|---|---|
| 1 | 1 | Revisar una instalación | pendiente |
| 2 | 2 | Consultar una incidencia | resuelta |
| 3 | 1 | Solicitar información | pendiente |
| 4 | 3 | Revisar documentación | en proceso |

Observamos que:

- Ana, identificada con el número 1, tiene dos solicitudes.
- Carlos, identificado con el número 2, tiene una solicitud.
- María, identificada con el número 3, tiene una solicitud.

Cada usuario debe consultar exclusivamente las filas que tengan su identificador.

### 3.4. Crear un índice para mejorar las consultas

Como vamos a realizar muchas consultas utilizando `usuario_id`, podemos crear un índice:

```sql
CREATE INDEX idx_solicitudes_usuario
ON solicitudes(usuario_id);
```

Este índice puede mejorar el rendimiento cuando la tabla contiene muchos registros y se realizan búsquedas frecuentes por propietario.

### 3.5. Regla fundamental

Todas las tablas que almacenen información privada deben disponer de algún mecanismo para identificar a su propietario.

Por ejemplo:

- `solicitudes`: campo `usuario_id`.
- `documentos`: campo `usuario_id`.
- `preferencias`: campo `usuario_id`.
- `comentarios`: campo `usuario_id`.

En cada operación PHP debemos comprobar que el registro pertenece al usuario autenticado.

---

## 4. Consultar exclusivamente los datos del usuario autenticado

Una de las operaciones más importantes es la consulta de información.

Si una aplicación muestra todos los registros sin aplicar ningún filtro, cualquier usuario podría visualizar información privada de otras personas.

### 4.1. Consulta incorrecta

Imaginemos que queremos mostrar las solicitudes registradas.

Una consulta incorrecta sería:

```php
<?php

$sql = "SELECT * FROM solicitudes";

$consulta = $conexion->query($sql);

$solicitudes = $consulta->fetchAll();

```

Esta consulta recupera todas las solicitudes de todos los usuarios.

No existe ninguna condición que permita separar la información.

### 4.2. Consulta correcta utilizando el identificador del propietario

La consulta debe filtrar los resultados por el identificador del usuario autenticado.

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

$usuarioId = $_SESSION["usuario_id"];

$sql = "SELECT id, descripcion, fecha, estado
        FROM solicitudes
        WHERE usuario_id = :usuario_id
        ORDER BY fecha DESC";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "usuario_id" => $usuarioId
]);

$solicitudes = $consulta->fetchAll();

```

La condición:

```sql
WHERE usuario_id = :usuario_id
```

garantiza que la consulta solamente recupera los registros del usuario autenticado.

Además, utilizamos una consulta preparada mediante PDO.

### 4.3. Mostrar los resultados

Podemos recorrer los registros recuperados:

```php
<?php

foreach ($solicitudes as $solicitud) {

    echo "<h2>Solicitud " .
        (int) $solicitud["id"] .
        "</h2>";

    echo "<p>" .
        htmlspecialchars(
            $solicitud["descripcion"],
            ENT_QUOTES,
            "UTF-8"
        ) .
        "</p>";

    echo "<p>Estado: " .
        htmlspecialchars(
            $solicitud["estado"],
            ENT_QUOTES,
            "UTF-8"
        ) .
        "</p>";

}

```

Utilizamos `htmlspecialchars()` para evitar que los datos almacenados puedan introducir contenido HTML o JavaScript no deseado al mostrarlos.

### 4.4. Consultar un registro concreto

También debemos comprobar la propiedad cuando se consulta un único registro.

Imaginemos que el usuario accede a:

```text
ver_solicitud.php?id=25
```

No debemos consultar únicamente por el identificador de la solicitud.

La consulta correcta debe comprobar simultáneamente el identificador y el propietario:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

$id = filter_var(
    $_GET["id"] ?? null,
    FILTER_VALIDATE_INT
);

if ($id === false || $id === null || $id <= 0) {

    http_response_code(400);

    exit("Identificador no válido");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "SELECT id, descripcion, fecha, estado
        FROM solicitudes
        WHERE id = :id
        AND usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "id" => $id,
    "usuario_id" => $usuarioId
]);

$solicitud = $consulta->fetch();

if (!$solicitud) {

    http_response_code(404);

    exit("No se ha encontrado la solicitud.");

}

echo htmlspecialchars(
    $solicitud["descripcion"],
    ENT_QUOTES,
    "UTF-8"
);

```

Aunque el usuario modifique el identificador de la URL, no podrá consultar un registro que pertenezca a otra cuenta.

### 4.5. Evitar el acceso directo mediante URL

No debemos confiar en que el usuario acceda a los documentos únicamente a través de los enlaces que aparecen en la aplicación.

Puede escribir directamente una URL o modificar sus parámetros.

Por eso, cada documento debe comprobar:

1. Que existe una sesión autenticada.
2. Que el identificador recibido es válido.
3. Que el recurso existe.
4. Que el recurso pertenece al usuario.
5. Que el usuario dispone de los permisos necesarios.

---

## 5. Aislamiento en la creación, modificación y eliminación de datos

El aislamiento no solamente afecta a las consultas.

También debemos impedir que un usuario cree registros en nombre de otra persona o modifique y elimine información ajena.

### 5.1. Crear un registro asociado al usuario autenticado

Cuando un usuario crea una solicitud, el propietario debe obtenerse desde la sesión.

Ejemplo:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$descripcion = trim($_POST["descripcion"] ?? "");

if (
    !is_string($descripcion) ||
    $descripcion === "" ||
    strlen($descripcion) > 500
) {

    exit("Descripción no válida");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "INSERT INTO solicitudes
        (usuario_id, descripcion)
        VALUES (:usuario_id, :descripcion)";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "usuario_id" => $usuarioId,
    "descripcion" => $descripcion
]);

header("Location: mis_solicitudes.php");

exit;

```

Observa que el formulario no envía el identificador del propietario.

El valor se obtiene directamente de:

```php
$usuarioId = $_SESSION["usuario_id"];
```

Así evitamos que un usuario intente crear una solicitud asignándola a otra cuenta.

### 5.2. Modificar un registro propio

Para modificar una solicitud debemos comprobar que pertenece al usuario autenticado.

Ejemplo:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$id = filter_var(
    $_POST["id"] ?? null,
    FILTER_VALIDATE_INT
);

$descripcion = trim($_POST["descripcion"] ?? "");

if (
    $id === false ||
    $id === null ||
    $id <= 0 ||
    !is_string($descripcion) ||
    $descripcion === "" ||
    strlen($descripcion) > 500
) {

    exit("Datos no válidos");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "UPDATE solicitudes
        SET descripcion = :descripcion
        WHERE id = :id
        AND usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "descripcion" => $descripcion,
    "id" => $id,
    "usuario_id" => $usuarioId
]);

echo "Operación procesada.";

```

La condición `usuario_id = :usuario_id` impide modificar solicitudes pertenecientes a otras cuentas.

El mensaje final es deliberadamente genérico: que la consulta se haya ejecutado no demuestra por sí solo que se haya modificado una fila, ya que el registro podría no existir, no pertenecer al usuario o contener ya el mismo valor.

### 5.3. Eliminar un registro propio

Para eliminar una solicitud aplicamos el mismo principio:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$id = filter_var(
    $_POST["id"] ?? null,
    FILTER_VALIDATE_INT
);

if ($id === false || $id === null || $id <= 0) {

    exit("Identificador no válido");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "DELETE FROM solicitudes
        WHERE id = :id
        AND usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "id" => $id,
    "usuario_id" => $usuarioId
]);

header("Location: mis_solicitudes.php");

exit;

```

De esta manera, aunque un usuario intente enviar el identificador de una solicitud ajena, la consulta no podrá eliminarla.

### 5.4. Diferencia entre autenticación y propiedad

Debemos recordar que estas comprobaciones son diferentes:

```php
require_once "/var/www/includes/requiere_login.php";
```

Comprueba que el usuario está autenticado.

En cambio:

```sql
AND usuario_id = :usuario_id
```

Comprueba que el registro pertenece al usuario autenticado.

Necesitamos ambas medidas para proteger correctamente los datos.

### 5.5. Protección de operaciones mediante POST y CSRF

Las operaciones que modifican información deben utilizar POST y mecanismos de protección frente a CSRF.

Por ejemplo, podemos generar un token al iniciar una sesión autenticada:

```php
<?php

if (empty($_SESSION["csrf_token"])) {

    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));

}

```

El formulario debe incluirlo:

```php
<input
    type="hidden"
    name="csrf_token"
    value="<?= htmlspecialchars(
        $_SESSION["csrf_token"],
        ENT_QUOTES,
        "UTF-8"
    ) ?>"
>
```

Y el documento que procesa la operación debe comprobarlo:

```php
<?php

$token = $_POST["csrf_token"] ?? "";

if (
    !is_string($token) ||
    !hash_equals($_SESSION["csrf_token"], $token)
) {

    http_response_code(403);

    exit("Petición no válida");

}

```

El token debe comprobarse antes de realizar la operación.

La protección CSRF no sustituye a la comprobación de propiedad: ambas son necesarias.

---

## 6. Aislamiento de archivos y documentos privados

Además de los datos almacenados en MariaDB, muchas aplicaciones permiten que los usuarios suban archivos.

Por ejemplo:

- Documentos PDF.
- Fotografías.
- Informes.
- Justificantes.
- Archivos personales.

Estos documentos también deben estar aislados.

No debemos permitir que un usuario acceda directamente a los archivos privados de otra persona.

### 6.1. No almacenar archivos privados en el directorio público

El directorio habitual de publicación de Apache en Ubuntu es:

```text
/var/www/html/
```

Si almacenamos los documentos privados dentro de este directorio, podrían quedar accesibles directamente mediante una URL.

Por ejemplo:

```text
https://servidor/documentos/ana/informe.pdf
```

Aunque intentemos ocultar los enlaces, el usuario podría conocer o adivinar la dirección.

La solución es almacenar los archivos privados fuera del directorio público.

### 6.2. Crear un directorio privado

Creamos un directorio para almacenar los documentos:

```bash
sudo install -d \
-o www-data \
-g www-data \
-m 700 \
/var/lib/aplicacion/documentos
```

El directorio:

- Está fuera de `/var/www/html/`.
- Pertenece al usuario del servicio Apache.
- Permite el acceso únicamente a su propietario.
- No puede publicarse directamente mediante una URL de Apache.

El proceso PHP debe disponer de los permisos necesarios para guardar y leer los archivos.

### 6.3. Guardar los archivos con nombres internos aleatorios

No debemos utilizar directamente el nombre original del archivo como ruta de almacenamiento.

Es preferible generar un nombre interno aleatorio:

```php
<?php

$nombreInterno = bin2hex(random_bytes(16)) . ".pdf";

```

De esta manera evitamos depender de nombres proporcionados por el usuario y reducimos el riesgo de colisiones.

El nombre original puede conservarse en MariaDB como dato descriptivo, pero nunca debe utilizarse directamente para construir rutas del sistema de archivos.

### 6.4. Relacionar los archivos con sus propietarios

Podemos crear una tabla para registrar los documentos:

```sql
CREATE TABLE documentos (

    id INT AUTO_INCREMENT PRIMARY KEY,

    usuario_id INT NOT NULL,

    nombre_original VARCHAR(255) NOT NULL,

    nombre_interno VARCHAR(100) NOT NULL UNIQUE,

    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_documentos_usuarios
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)

        ON DELETE CASCADE

);
```

Cada documento queda asociado a un usuario mediante `usuario_id`.

El campo `nombre_interno` almacena el nombre aleatorio utilizado en el sistema de archivos.

### 6.5. Controlar las descargas mediante PHP

Para descargar un documento debemos comprobar primero que pertenece al usuario autenticado.

Creamos `descargar.php`:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

$id = filter_var(
    $_GET["id"] ?? null,
    FILTER_VALIDATE_INT
);

if ($id === false || $id === null || $id <= 0) {

    http_response_code(400);

    exit("Identificador no válido");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "SELECT nombre_original, nombre_interno
        FROM documentos
        WHERE id = :id
        AND usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "id" => $id,
    "usuario_id" => $usuarioId
]);

$documento = $consulta->fetch();

if (!$documento) {

    http_response_code(404);

    exit("Documento no encontrado");

}

// Directorio privado de almacenamiento.

$directorio = "/var/lib/aplicacion/documentos";

// Construir la ruta a partir del nombre interno.

$ruta = $directorio . "/" . $documento["nombre_interno"];

$rutaReal = realpath($ruta);

$directorioReal = realpath($directorio);

// Comprobar que el archivo existe y está dentro
// del directorio privado autorizado.

if (
    $rutaReal === false ||
    $directorioReal === false ||
    !is_file($rutaReal) ||
    !is_readable($rutaReal) ||
    strpos(
        $rutaReal,
        $directorioReal . DIRECTORY_SEPARATOR
    ) !== 0
) {

    http_response_code(404);

    exit("Documento no disponible");

}

// Enviar el archivo al navegador.

header("Content-Type: application/octet-stream");

header("Content-Disposition: attachment; filename*=UTF-8''" .
    rawurlencode($documento["nombre_original"])
);

header("Content-Length: " . filesize($rutaReal));

header("X-Content-Type-Options: nosniff");

readfile($rutaReal);

exit;

```

Este documento realiza varias comprobaciones:

1. El usuario debe estar autenticado.
2. El identificador del documento debe ser válido.
3. El documento debe existir en la base de datos.
4. El documento debe pertenecer al usuario autenticado.
5. El archivo debe existir en el directorio privado.
6. El archivo debe estar dentro del directorio autorizado.
7. El servidor envía el documento únicamente después de superar las comprobaciones.

El nombre de archivo utilizado para localizarlo procede de la base de datos, no de una ruta enviada por el navegador.

### 6.6. Seguridad en la subida de archivos

Cuando permitimos subir documentos, también debemos:

- Limitar el tamaño máximo.
- Comprobar los errores de subida.
- Verificar el tipo MIME mediante `finfo_file()`.
- Utilizar una lista de formatos permitidos.
- Generar nombres internos aleatorios.
- Evitar extensiones ejecutables.
- Guardar los archivos fuera del directorio público.
- Relacionar cada archivo con el identificador del usuario autenticado.

No debemos confiar únicamente en la extensión del archivo ni en el tipo MIME enviado por el navegador.

---

## 7. Aislamiento de preferencias, configuración y otros recursos

El aislamiento no se limita a solicitudes y documentos. También podemos necesitar que cada usuario disponga de sus propias preferencias y configuración.

### 7.1. Preferencias individuales

Imaginemos una aplicación que permite configurar:

- Idioma.
- Zona horaria.
- Número de elementos mostrados por página.
- Formato de fecha.
- Preferencias de visualización.

Podemos crear una tabla:

```sql
CREATE TABLE preferencias (

    id INT AUTO_INCREMENT PRIMARY KEY,

    usuario_id INT NOT NULL UNIQUE,

    idioma VARCHAR(10) NOT NULL DEFAULT 'es',

    elementos_pagina INT NOT NULL DEFAULT 10,

    formato_fecha VARCHAR(20) NOT NULL DEFAULT 'd/m/Y',

    CONSTRAINT fk_preferencias_usuarios
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)

        ON DELETE CASCADE

);
```

El campo `usuario_id` permite relacionar las preferencias con su propietario.

La restricción `UNIQUE` garantiza que cada usuario tenga como máximo un registro de preferencias.

### 7.2. Consultar las preferencias del usuario

La consulta debe utilizar el identificador de sesión:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

$usuarioId = $_SESSION["usuario_id"];

$sql = "SELECT idioma, elementos_pagina, formato_fecha
        FROM preferencias
        WHERE usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "usuario_id" => $usuarioId
]);

$preferencias = $consulta->fetch();

```

Nunca debemos consultar las preferencias utilizando un identificador de usuario proporcionado directamente por el navegador.

### 7.3. Modificar las preferencias

Cuando el usuario modifica su configuración, PHP debe utilizar el identificador almacenado en la sesión.

Ejemplo:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

require_once "/var/www/includes/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$idioma = $_POST["idioma"] ?? "";

$elementos = filter_var(
    $_POST["elementos_pagina"] ?? null,
    FILTER_VALIDATE_INT
);

$idiomasPermitidos = ["es", "en", "ca"];

if (
    !is_string($idioma) ||
    !in_array($idioma, $idiomasPermitidos, true) ||
    $elementos === false ||
    $elementos < 5 ||
    $elementos > 50
) {

    exit("Preferencias no válidas");

}

$usuarioId = $_SESSION["usuario_id"];

$sql = "UPDATE preferencias
        SET idioma = :idioma,
            elementos_pagina = :elementos
        WHERE usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "idioma" => $idioma,
    "elementos" => $elementos,
    "usuario_id" => $usuarioId
]);

echo "Preferencias actualizadas.";

```

En este ejemplo, el usuario solamente puede modificar sus propias preferencias.

Si queremos permitir la creación automática de preferencias cuando todavía no existen, podemos implementar una operación de inserción o actualización adaptada a MariaDB.

### 7.4. Aislar otros recursos de la aplicación

El mismo principio se aplica a cualquier información privada:

| Recurso | Mecanismo de aislamiento |
|---|---|
| Solicitudes | Campo `usuario_id` |
| Documentos | Propietario en MariaDB y almacenamiento privado |
| Preferencias | Campo `usuario_id` |
| Comentarios privados | Campo `usuario_id` |
| Historial | Campo `usuario_id` |
| Configuración personal | Registro asociado al usuario |

No debemos asumir que un recurso es privado simplemente porque su nombre o dirección sea difícil de adivinar.

La privacidad debe garantizarse mediante comprobaciones en PHP y restricciones adecuadas en la base de datos.

### 7.5. Diferentes usuarios y roles

En algunos sistemas, los administradores necesitan consultar recursos de otros usuarios.

Esto debe implementarse como una excepción explícita y controlada.

Por ejemplo:

- Un usuario normal solamente puede consultar sus propios registros.
- Un administrador puede consultar los registros de diferentes usuarios.
- Las operaciones administrativas deben comprobar el rol en el servidor.
- Las acciones realizadas por administradores deberían quedar registradas.

No debemos eliminar las comprobaciones de propiedad de manera indiscriminada. Debemos definir qué permisos corresponden a cada rol y aplicarlos en cada operación.

---

## 8. Medidas de seguridad y configuración del entorno Ubuntu Server

Para conseguir un aislamiento correcto debemos combinar las medidas de PHP con una configuración adecuada del servidor.

### 8.1. Organización de directorios

Podemos organizar nuestra aplicación de la siguiente manera:

```text
/var/www/
│
├── html/
│   │
│   ├── login.php
│   ├── registro.php
│   ├── privado.php
│   ├── mis_solicitudes.php
│   ├── descargar.php
│   └── salir.php
│
└── includes/
    │
    ├── conexion.php
    └── requiere_login.php

/var/lib/
│
└── aplicacion/
    │
    └── documentos/
```

La estructura separa:

- Los documentos públicos de la aplicación.
- Los archivos internos de PHP.
- Los documentos privados de los usuarios.

Los archivos de conexión y configuración no deben estar disponibles directamente mediante HTTP.

### 8.2. Permisos del sistema de archivos

En Ubuntu Server podemos consultar los permisos mediante:

```bash
ls -ld /var/www/html
ls -ld /var/www/includes
ls -ld /var/lib/aplicacion/documentos
```

Debemos evitar conceder permisos excesivos.

No debemos utilizar:

```bash
chmod -R 777 /var/www
```

Este comando concede permisos de lectura, escritura y ejecución a todos los usuarios y puede comprometer la seguridad del servidor.

Los permisos deben ajustarse a las necesidades reales del servicio Apache y de la administración del sistema.

### 8.3. Diferenciar los usuarios del sistema y los usuarios de la aplicación

Debemos distinguir:

- Los usuarios de Ubuntu Server.
- Los usuarios de MariaDB.
- Los usuarios registrados en nuestra aplicación web.

No es necesario crear una cuenta Linux para cada persona que se registra en la aplicación.

Apache ejecuta PHP con la identidad del servicio web, habitualmente `www-data` en Ubuntu.

Por tanto, el aislamiento entre usuarios de la aplicación debe implementarse mediante sesiones, permisos, consultas y comprobaciones de propiedad.

Los permisos del sistema de archivos protegen los documentos frente a accesos no autorizados desde el propio sistema operativo y desde otros procesos.

### 8.4. Evitar la exposición de información privada

No debemos:

- Mostrar rutas internas del servidor.
- Publicar documentos privados directamente.
- Guardar contraseñas en texto plano.
- Mostrar mensajes internos de excepciones.
- Permitir que el navegador indique libremente el propietario de un registro.
- Utilizar nombres de archivo enviados por el usuario como rutas.
- Confiar en que los enlaces ocultos impiden el acceso.
- Utilizar únicamente identificadores difíciles de adivinar como mecanismo de seguridad.

### 8.5. Protección frente a accesos indebidos

Una vulnerabilidad especialmente importante es el acceso directo a objetos mediante identificadores manipulables.

Este problema suele denominarse IDOR (*Insecure Direct Object Reference*).

Por ejemplo, un usuario consulta:

```text
ver_solicitud.php?id=15
```

Si modifica el identificador a:

```text
ver_solicitud.php?id=16
```

y puede visualizar una solicitud ajena, existe un problema de control de acceso.

La solución consiste en comprobar siempre la propiedad del recurso:

```sql
WHERE id = :id
AND usuario_id = :usuario_id
```

El identificador del propietario debe obtenerse desde la sesión autenticada.

### 8.6. Registrar las operaciones importantes

Podemos registrar determinadas operaciones para facilitar la auditoría:

- Accesos a documentos privados.
- Intentos de acceso a recursos ajenos.
- Modificaciones de datos.
- Eliminaciones.
- Cambios de permisos.
- Errores de autorización.

Los registros no deben incluir contraseñas, identificadores de sesión completos ni otros secretos.

Los registros deben almacenarse con permisos adecuados y no estar disponibles públicamente.

### 8.7. No almacenar información sensible innecesaria en la sesión

En `$_SESSION` debemos guardar únicamente la información necesaria para identificar al usuario y aplicar sus permisos.

Por ejemplo:

```php
$_SESSION["usuario_id"];
$_SESSION["usuario"];
$_SESSION["rol"];
```

No debemos almacenar:

- Contraseñas originales.
- Hashes de contraseñas sin necesidad.
- Datos bancarios.
- Documentos completos.
- Información privada que pueda recuperarse de forma segura desde la base de datos.

La sesión debe contener la información mínima necesaria.

---

## 9. Verificación del aislamiento y pruebas de seguridad

No es suficiente con programar las comprobaciones. Debemos verificar que realmente funcionan.

Para ello realizaremos pruebas utilizando diferentes cuentas.

### 9.1. Preparar dos usuarios de prueba

Creamos dos cuentas:

| Usuario | Identificador | Rol |
|---|---:|---|
| ana | 1 | usuario |
| carlos | 2 | usuario |

Cada usuario debe disponer de varias solicitudes y, si trabajamos con documentos, de archivos privados.

Por ejemplo:

| Solicitud | Propietario |
|---:|---|
| 1 | Ana |
| 2 | Carlos |
| 3 | Ana |
| 4 | Carlos |

### 9.2. Comprobar el aislamiento de las consultas

Iniciamos sesión como Ana.

Accedemos a `mis_solicitudes.php`.

El resultado debe mostrar únicamente:

- Solicitud 1.
- Solicitud 3.

A continuación, iniciamos sesión como Carlos.

El resultado debe mostrar únicamente:

- Solicitud 2.
- Solicitud 4.

Si Ana puede consultar las solicitudes de Carlos, el aislamiento no funciona correctamente.

### 9.3. Comprobar la manipulación de identificadores

Iniciamos sesión como Ana y accedemos a una de sus solicitudes.

Modificamos manualmente el identificador de la URL para intentar consultar una solicitud de Carlos.

Por ejemplo:

```text
ver_solicitud.php?id=2
```

El resultado esperado es que la aplicación no muestre la información de Carlos.

La misma comprobación debe realizarse con las operaciones de modificación y eliminación.

### 9.4. Comprobar la creación de registros

Iniciamos sesión como Ana y creamos una solicitud.

Comprobamos en MariaDB que el campo `usuario_id` contiene el identificador de Ana.

Después intentamos manipular los datos enviados desde el navegador para introducir el identificador de Carlos.

El servidor debe ignorar cualquier propietario enviado por el cliente y utilizar el identificador almacenado en la sesión.

### 9.5. Comprobar el aislamiento de archivos

Subimos un documento como Ana.

Comprobamos que:

- Ana puede descargarlo.
- Carlos no puede descargarlo.
- Un usuario no autenticado no puede descargarlo.
- No existe una URL pública que permita acceder directamente al archivo.
- Modificar el identificador del documento no permite acceder a documentos ajenos.

### 9.6. Comprobar las sesiones

Realizamos las siguientes pruebas:

1. Iniciar sesión como Ana.
2. Acceder a una página privada.
3. Cerrar sesión.
4. Intentar volver a la página privada.
5. Comprobar que se solicita autenticación.
6. Iniciar sesión como Carlos en otra sesión de navegador.
7. Comprobar que no se muestran los datos de Ana.

Para probar dos usuarios simultáneamente podemos utilizar dos perfiles de navegador diferentes o una ventana privada.

### 9.7. Tabla de pruebas

Documentaremos los resultados:

| Prueba | Resultado esperado |
|---|---|
| Ana consulta sus solicitudes | Acceso permitido |
| Ana consulta una solicitud de Carlos | Acceso denegado |
| Carlos consulta sus solicitudes | Acceso permitido |
| Carlos modifica una solicitud de Ana | Operación denegada |
| Ana elimina una solicitud de Carlos | Operación denegada |
| Usuario sin sesión consulta información privada | Acceso denegado |
| Ana descarga un documento propio | Acceso permitido |
| Carlos descarga un documento de Ana | Acceso denegado |
| Ana intenta modificar el propietario de una solicitud | El servidor mantiene su identidad |
| Usuario modifica preferencias de otra cuenta | Operación denegada |

### 9.8. Verificar los registros y errores

Durante las pruebas podemos consultar los registros de Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

También debemos comprobar que:

- No aparecen errores PHP inesperados.
- No se muestran rutas internas.
- No se revelan consultas SQL.
- No se registran contraseñas.
- Los accesos denegados se gestionan correctamente.

La verificación debe demostrar que los usuarios no pueden acceder a información ajena, incluso cuando manipulan las peticiones HTTP.

---

## 10. Actividades propuestas

Las siguientes actividades permitirán implementar y verificar el aislamiento de usuarios en una aplicación web mediante PHP, MariaDB, PDO y sesiones.

Todas se realizarán sobre Ubuntu Server con Apache y PHP instalados durante la UP1.

### Actividad 1. Analizar el aislamiento de usuarios

Imagina una aplicación web utilizada por diferentes personas para registrar solicitudes.

Identifica qué información debería ser privada y qué información podría ser pública.

Elabora una tabla que incluya:

- Tipo de información.
- Usuario propietario.
- Operaciones permitidas.
- Riesgos si otro usuario accede a ella.
- Mecanismo necesario para aislarla.

Explica la diferencia entre autenticación, autorización y aislamiento.

### Actividad 2. Diseñar una base de datos con propietarios

Partiendo de la base de datos `usuarios_web` de la unidad anterior, crea las tablas necesarias para almacenar solicitudes.

La tabla `solicitudes` deberá incluir:

- Identificador.
- Identificador del propietario.
- Descripción.
- Fecha.
- Estado.

Debes:

1. Establecer una clave primaria.
2. Crear una clave foránea hacia `usuarios`.
3. Impedir que existan solicitudes sin propietario.
4. Crear un índice sobre `usuario_id`.
5. Introducir varios usuarios.
6. Introducir solicitudes de diferentes propietarios.

Incluye el código SQL y capturas de las tablas creadas.

### Actividad 3. Implementar la consulta de información propia

Crea un documento `mis_solicitudes.php`.

El documento deberá:

1. Comprobar que el usuario ha iniciado sesión.
2. Recuperar su identificador desde `$_SESSION`.
3. Consultar exclusivamente sus solicitudes.
4. Utilizar una consulta preparada mediante PDO.
5. Mostrar la descripción, fecha y estado.
6. Escapar los datos antes de mostrarlos en HTML.
7. Mostrar un mensaje cuando no existan solicitudes.

Realiza pruebas con dos usuarios diferentes.

### Actividad 4. Impedir el acceso a registros ajenos

Crea un documento `ver_solicitud.php` que permita consultar una solicitud mediante su identificador.

La aplicación deberá:

1. Validar el identificador recibido.
2. Comprobar que existe una sesión autenticada.
3. Consultar la solicitud mediante PDO.
4. Comprobar que pertenece al usuario de la sesión.
5. Mostrar la información únicamente cuando el acceso esté permitido.
6. Rechazar las peticiones de acceso a registros ajenos.

Prueba a modificar manualmente el identificador de la URL.

Incluye capturas que demuestren el funcionamiento correcto.

### Actividad 5. Aislar la creación y modificación de registros

Amplía la aplicación para permitir que los usuarios creen y modifiquen sus propias solicitudes.

Implementa:

- `nueva_solicitud.php`.
- `guardar_solicitud.php`.
- `editar_solicitud.php`.
- `actualizar_solicitud.php`.

Debes garantizar que:

1. El propietario se obtiene desde la sesión.
2. El usuario no puede elegir otro propietario.
3. Las consultas utilizan parámetros preparados.
4. Solo se pueden modificar registros propios.
5. Se validan los datos recibidos.
6. Las operaciones que modifican información utilizan POST.
7. Se implementa protección CSRF.

Comprueba que un usuario no puede crear ni modificar registros en nombre de otra persona.

### Actividad 6. Implementar la eliminación segura

Añade la posibilidad de eliminar solicitudes propias.

El documento que procesa la eliminación deberá:

1. Comprobar la autenticación.
2. Comprobar que la petición utiliza POST.
3. Validar el identificador.
4. Comprobar el token CSRF.
5. Obtener el propietario desde la sesión.
6. Ejecutar una consulta que compruebe el identificador y el propietario.
7. Redirigir al listado después de procesar la operación.

Realiza pruebas intentando eliminar solicitudes de otros usuarios.

### Actividad 7. Implementar el aislamiento de documentos

Amplía la aplicación para que los usuarios puedan almacenar documentos privados.

Debes:

1. Crear el directorio `/var/lib/aplicacion/documentos`.
2. Configurar los permisos adecuados.
3. Crear la tabla `documentos`.
4. Relacionar cada documento con su propietario.
5. Generar nombres internos aleatorios.
6. Validar los archivos subidos.
7. Almacenar los documentos fuera de `/var/www/html/`.
8. Crear un documento PHP para descargarlos.
9. Comprobar la propiedad antes de entregar cada archivo.
10. Impedir que se acceda directamente a los documentos mediante una URL pública.

Realiza pruebas con dos usuarios diferentes.

### Actividad 8. Aislar las preferencias de cada usuario

Crea una tabla `preferencias` que permita almacenar:

- Idioma.
- Número de elementos por página.
- Formato de fecha.

Desarrolla un documento `preferencias.php` que permita consultar y modificar la configuración personal.

El sistema deberá garantizar que:

- Cada usuario consulta sus propias preferencias.
- Cada usuario modifica únicamente sus preferencias.
- No se utiliza ningún identificador de propietario enviado por el navegador.
- Los valores introducidos se validan en PHP.
- Se utilizan consultas preparadas.

Comprueba que modificar las preferencias de Ana no altera las de Carlos.

### Actividad 9. Realizar una auditoría de aislamiento

Realiza una auditoría de seguridad de la aplicación desarrollada.

Debes comprobar:

1. Acceso a documentos sin iniciar sesión.
2. Manipulación de identificadores mediante GET.
3. Manipulación de datos enviados mediante POST.
4. Consulta de registros ajenos.
5. Modificación de registros ajenos.
6. Eliminación de registros ajenos.
7. Descarga de documentos de otros usuarios.
8. Manipulación de propietarios.
9. Acceso después de cerrar sesión.
10. Separación de preferencias entre usuarios.

Para cada prueba documenta:

- Objetivo.
- Procedimiento.
- Resultado esperado.
- Resultado obtenido.
- Captura de pantalla.
- Posibles errores encontrados.
- Solución aplicada.

### Actividad 10. Desarrollo de una aplicación web con aislamiento completo de usuarios

Desarrolla una aplicación web de gestión de solicitudes personales.

La aplicación deberá permitir que diferentes usuarios se registren, inicien sesión y gestionen sus propios recursos.

**Zona de acceso:**

- `registro.php`: formulario de registro.
- `registrar.php`: procesamiento del registro.
- `login.php`: formulario de identificación.
- `autenticar.php`: comprobación de credenciales.
- `salir.php`: cierre de sesión.

**Zona privada:**

- `privado.php`: página principal del usuario.
- `mis_solicitudes.php`: listado de solicitudes propias.
- `nueva_solicitud.php`: formulario de creación.
- `guardar_solicitud.php`: almacenamiento de solicitudes.
- `ver_solicitud.php`: consulta de una solicitud.
- `editar_solicitud.php`: modificación de solicitudes.
- `eliminar_solicitud.php`: eliminación de solicitudes.
- `preferencias.php`: configuración personal.
- `mis_documentos.php`: listado de documentos propios.
- `descargar.php`: descarga controlada de documentos.

**Base de datos:**

La aplicación deberá disponer de las tablas:

- `usuarios`.
- `solicitudes`.
- `preferencias`.
- `documentos`.

**Requisitos de seguridad:**

1. Cada usuario tendrá un identificador único.
2. Las contraseñas se almacenarán mediante `password_hash()`.
3. La autenticación se realizará mediante sesiones PHP.
4. El identificador del usuario se obtendrá desde la sesión.
5. Todas las consultas privadas comprobarán la propiedad del recurso.
6. Las operaciones de modificación y eliminación comprobarán el propietario.
7. Los documentos se almacenarán fuera del directorio público.
8. Las descargas comprobarán la propiedad del archivo.
9. Las operaciones que modifican información utilizarán protección CSRF.
10. Las consultas a MariaDB utilizarán PDO y consultas preparadas.
11. Los datos se validarán en PHP.
12. Los datos mostrados en HTML se escaparán correctamente.
13. Se aplicará el principio de mínimo privilegio.
14. Los errores internos no se mostrarán al usuario.
15. Se realizarán pruebas con al menos dos usuarios diferentes.

**Pruebas obligatorias:**

Debes demostrar mediante capturas que:

- Ana puede consultar sus solicitudes.
- Carlos puede consultar sus solicitudes.
- Ana no puede consultar las solicitudes de Carlos.
- Carlos no puede modificar las solicitudes de Ana.
- Ana no puede eliminar las solicitudes de Carlos.
- Cada usuario dispone de sus propias preferencias.
- Cada usuario puede descargar sus documentos.
- Un usuario no puede descargar documentos de otra persona.
- Un usuario sin sesión no puede acceder a la zona privada.
- La aplicación mantiene el aislamiento aunque se manipulen los identificadores de las URL.

**Entrega:**

El alumnado entregará un documento PDF que incluya:

1. Descripción del funcionamiento de la aplicación.
2. Diseño de la base de datos.
3. Estructura de directorios y archivos PHP.
4. Código de las consultas que garantizan el aislamiento.
5. Código de las comprobaciones de propiedad.
6. Capturas de la aplicación con diferentes usuarios.
7. Pruebas de acceso permitido y denegado.
8. Pruebas de aislamiento de documentos.
9. Errores encontrados y soluciones aplicadas.
10. Conclusiones sobre las medidas de seguridad implementadas.

Las capturas deberán estar centradas, ser legibles y estar acompañadas de una descripción técnica.

Se valorará especialmente que el alumnado sea capaz de demostrar que cada usuario dispone de un entorno independiente, que los datos se encuentran correctamente asociados a sus propietarios y que ninguna operación permite acceder o modificar recursos de otras cuentas sin autorización.
