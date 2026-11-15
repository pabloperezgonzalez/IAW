---
title: 🚀 UP5.8. Autenticación y control de acceso de usuarios - CE5.h)
---

### RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| h) Se ha identificado y asegurado a los usuarios que acceden al documento Web. | Práctico | 15 % |

### 1. Introducción
<!-- 


# UP5.8. Identificación y control de acceso de usuarios en documentos web mediante PHP

## 1. Introducción a la identificación y autenticación de usuarios

En muchas aplicaciones web no todos los usuarios deben tener acceso a los mismos documentos ni realizar las mismas operaciones.

Por ejemplo, una aplicación puede disponer de:

- Una zona pública, accesible para cualquier visitante.
- Una zona privada, accesible únicamente para usuarios registrados.
- Una zona de administración, reservada a usuarios con permisos especiales.

Para controlar estos accesos necesitamos identificar a los usuarios, comprobar su identidad y determinar qué recursos pueden utilizar.

### 1.1. Conceptos fundamentales

Es importante diferenciar tres conceptos:

| Concepto | Significado | Ejemplo |
|---|---|---|
| Identificación | El usuario indica quién es | Introduce su nombre de usuario |
| Autenticación | El sistema comprueba su identidad | Introduce su contraseña |
| Autorización | El sistema determina qué puede hacer | Puede consultar documentos, pero no administrarlos |

Estos tres procesos forman parte del control de acceso de una aplicación web.

### 1.2. Funcionamiento general

El proceso habitual de acceso a una aplicación privada es:

1. El usuario accede a un documento web.
2. El servidor comprueba si existe una sesión autenticada.
3. Si no existe, solicita las credenciales.
4. El usuario introduce su nombre de usuario y contraseña.
5. PHP comprueba las credenciales.
6. Si son correctas, se inicia una sesión autenticada.
7. El usuario puede acceder a los documentos autorizados.
8. Cuando finaliza su actividad, cierra la sesión.

### 1.3. Responsabilidades de cada tecnología

En nuestro entorno de trabajo utilizaremos:

| Tecnología | Responsabilidad |
|---|---|
| HTML | Presenta los formularios de identificación |
| PHP | Procesa credenciales, sesiones y permisos |
| Apache | Recibe las peticiones HTTP y ejecuta los documentos PHP |
| MariaDB | Almacena los datos de los usuarios registrados |
| HTTPS | Protege la comunicación entre el navegador y el servidor |

En esta unidad trabajaremos exclusivamente con PHP como lenguaje de guiones de servidor.

El entorno será Ubuntu Server con Apache y PHP instalados durante la UP1.

## 2. Identificación de usuarios y almacenamiento de sus datos

Para que una aplicación pueda identificar a sus usuarios, necesita disponer de un sistema de registro y almacenamiento de cuentas.

Normalmente, esta información se conserva en una base de datos.

### 2.1. Datos de un usuario

Una cuenta de usuario puede contener diferentes campos:

| Campo | Descripción |
|---|---|
| `id` | Identificador único |
| `nombre` | Nombre de la persona |
| `usuario` | Nombre utilizado para identificarse |
| `correo` | Dirección de correo electrónico |
| `password` | Hash de la contraseña |
| `rol` | Tipo de permisos asignados |
| `activo` | Indica si la cuenta está habilitada |

No debemos almacenar las contraseñas originales. Debemos guardar un hash seguro de cada contraseña.

### 2.2. Identificador de usuario

Cada usuario debe disponer de un identificador único.

Por ejemplo:

| id | usuario | rol |
|---:|---|---|
| 1 | ana | usuario |
| 2 | carlos | administrador |
| 3 | maria | usuario |

El campo `id` permite identificar internamente cada cuenta sin depender del nombre de usuario.

### 2.3. Diferencia entre usuario y rol

El usuario identifica una cuenta concreta.

El rol agrupa los permisos que tiene esa cuenta.

Por ejemplo:

- Un usuario normal puede consultar sus propios datos.
- Un administrador puede gestionar determinadas cuentas.
- Un usuario sin permisos no puede acceder a la zona privada.

No debemos confundir la autenticación con la autorización: que una persona haya iniciado sesión no significa que tenga permiso para acceder a cualquier documento.

### 2.4. Cuentas de usuario y cuentas de base de datos

Debemos distinguir dos tipos de cuentas:

- **Usuarios de la aplicación:** son las personas que acceden a nuestra página web.
- **Usuarios de MariaDB:** son las cuentas que permiten a PHP conectarse al sistema gestor de bases de datos.

Son independientes.

Por ejemplo, un usuario llamado `ana` puede iniciar sesión en la aplicación, mientras que PHP utiliza una cuenta técnica de MariaDB para consultar la información.

La contraseña de conexión a MariaDB nunca debe solicitarse al usuario final ni mostrarse en las páginas web.

## 3. Formularios de registro e identificación

Para identificar a los usuarios necesitamos formularios que permitan introducir sus credenciales.

Normalmente, estos formularios utilizan el método POST para enviar la información al servidor.

### 3.1. Formulario de identificación

Creamos un documento llamado `login.php`:

```php
<?php
session_start();

if (!empty($_SESSION["usuario_id"])) {
    header("Location: privado.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Acceso de usuarios</title>
</head>

<body>

    <h1>Identificación de usuario</h1>

    <form action="autenticar.php" method="post">

        <p>
            <label for="usuario">Nombre de usuario:</label>

            <input
                type="text"
                id="usuario"
                name="usuario"
                maxlength="50"
                required
            >
        </p>

        <p>
            <label for="password">Contraseña:</label>

            <input
                type="password"
                id="password"
                name="password"
                required
            >
        </p>

        <button type="submit">Acceder</button>

    </form>

</body>

</html>
```

El formulario solicita:

- Nombre de usuario.
- Contraseña.

Los datos se envían mediante POST al documento `autenticar.php`.

### 3.2. Por qué utilizar POST

Las credenciales no deben enviarse mediante parámetros GET porque podrían aparecer en la URL, el historial del navegador o determinados registros.

POST evita que aparezcan como parámetros de la URL, pero no cifra la información.

Para proteger las credenciales durante la transmisión debemos utilizar HTTPS.

### 3.3. Registro de usuarios

Una aplicación también puede permitir que los usuarios creen sus propias cuentas.

El formulario de registro puede solicitar:

- Nombre.
- Nombre de usuario.
- Correo electrónico.
- Contraseña.
- Confirmación de contraseña.

El servidor debe comprobar que los datos son válidos y que el nombre de usuario no está registrado previamente.

Las contraseñas deben almacenarse utilizando `password_hash()`, nunca en texto plano.

### 3.4. No confiar en las comprobaciones del navegador

Los atributos HTML como `required`, `maxlength` o `type="email"` mejoran la experiencia del usuario, pero no garantizan que los datos sean válidos.

Cualquier usuario puede modificar una petición HTTP.

Por eso, todas las comprobaciones importantes deben realizarse en PHP.

## 4. Almacenamiento seguro de contraseñas mediante PHP

Las contraseñas son uno de los datos más sensibles de una aplicación web.

Nunca debemos guardarlas directamente en una base de datos.

PHP proporciona funciones específicas para almacenarlas y verificarlas de forma segura.

### 4.1. Función password_hash()

La función `password_hash()` genera un hash seguro de una contraseña.

Ejemplo:

```php
<?php

$contrasena = "ClaveSegura123";

$hash = password_hash($contrasena, PASSWORD_DEFAULT);

echo $hash;

```

El resultado es una cadena que representa el hash de la contraseña.

No se trata de un cifrado reversible: no podemos recuperar la contraseña original a partir del hash.

`PASSWORD_DEFAULT` permite utilizar el algoritmo predeterminado recomendado por PHP y facilita futuras actualizaciones.

### 4.2. Almacenar el hash

El hash generado debe guardarse en la base de datos.

Por ejemplo:

```php
$hash = password_hash($contrasena, PASSWORD_DEFAULT);
```

La columna destinada a almacenar el hash debe tener suficiente longitud. Una definición habitual es:

```sql
password VARCHAR(255) NOT NULL
```

No debemos almacenar:

```text
ClaveSegura123
```

Debemos almacenar el resultado de `password_hash()`.

### 4.3. Función password_verify()

Cuando el usuario intenta iniciar sesión, necesitamos comprobar si la contraseña introducida coincide con el hash almacenado.

Para ello utilizamos `password_verify()`.

```php
<?php

$contrasenaIntroducida = "ClaveSegura123";

$hashGuardado = '$2y$...';

if (password_verify($contrasenaIntroducida, $hashGuardado)) {

    echo "Contraseña correcta";

} else {

    echo "Contraseña incorrecta";

}

```

El ejemplo del hash es ilustrativo: en una aplicación real recuperaremos el hash completo desde la base de datos.

No debemos comparar directamente la contraseña introducida con el hash.

### 4.4. Actualizar hashes de contraseñas

PHP también proporciona `password_needs_rehash()`.

Esta función permite comprobar si el hash almacenado necesita actualizarse porque ha cambiado el algoritmo o su configuración.

Ejemplo:

```php
<?php

if (password_needs_rehash($hashGuardado, PASSWORD_DEFAULT)) {

    $nuevoHash = password_hash($contrasenaIntroducida, PASSWORD_DEFAULT);

    // Guardar el nuevo hash en la base de datos.

}

```

La actualización debe realizarse después de verificar correctamente la contraseña.

### 4.5. Buenas prácticas con las contraseñas

Debemos seguir estas recomendaciones:

- Nunca almacenar contraseñas en texto plano.
- Utilizar `password_hash()` para generar los hashes.
- Utilizar `password_verify()` para comprobar las contraseñas.
- No mostrar contraseñas en las páginas web.
- No incluir contraseñas en archivos de registro.
- Utilizar conexiones HTTPS.
- Limitar los intentos de acceso.
- Permitir contraseñas suficientemente largas.
- No utilizar algoritmos de hash rápidos como MD5 o SHA-1 para almacenar contraseñas.

## 5. Conexión con MariaDB y consulta de usuarios mediante PHP

Para comprobar la identidad de un usuario necesitamos consultar sus datos almacenados.

En nuestro entorno utilizaremos MariaDB como sistema gestor de bases de datos y PDO como mecanismo de conexión desde PHP.

### 5.1. Crear la base de datos

Accedemos a MariaDB desde Ubuntu Server:

```bash
sudo mariadb
```

Creamos una base de datos:

```sql
CREATE DATABASE usuarios_web
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Seleccionamos la base de datos:

```sql
USE usuarios_web;
```

### 5.2. Crear la tabla de usuarios

Creamos una tabla para almacenar las cuentas:

```sql
CREATE TABLE usuarios (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nombre VARCHAR(100) NOT NULL,

    usuario VARCHAR(50) NOT NULL UNIQUE,

    correo VARCHAR(150) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL,

    rol ENUM('usuario', 'administrador')
        NOT NULL DEFAULT 'usuario',

    activo TINYINT(1) NOT NULL DEFAULT 1

);
```

Los campos más importantes son:

- `id`: identificador único.
- `usuario`: nombre de acceso.
- `password`: hash de la contraseña.
- `rol`: permisos asignados.
- `activo`: permite habilitar o deshabilitar cuentas.

### 5.3. Crear un usuario técnico para la aplicación

No es recomendable que PHP se conecte a MariaDB utilizando la cuenta `root`.

Creamos una cuenta específica:

```sql
CREATE USER 'app_web'@'localhost'
IDENTIFIED BY 'CAMBIAR_POR_UNA_CLAVE_SEGURA';
```

Concedemos únicamente los permisos necesarios para consultar e insertar usuarios:

```sql
GRANT SELECT, INSERT, UPDATE
ON usuarios_web.*
TO 'app_web'@'localhost';
```

Los permisos deben adaptarse a las operaciones que realmente necesite realizar la aplicación.

Podemos consultar los permisos:

```sql
SHOW GRANTS FOR 'app_web'@'localhost';
```

Salimos de MariaDB:

```sql
EXIT;
```

La cuenta técnica de MariaDB es independiente de las cuentas de usuario de la aplicación.

### 5.4. Crear el archivo de conexión

Creamos un directorio para los archivos internos de la aplicación:

```bash
sudo mkdir -p /var/www/includes
```

Creamos el archivo:

```bash
sudo nano /var/www/includes/conexion.php
```

Contenido:

```php
<?php

$host = "localhost";
$baseDatos = "usuarios_web";
$usuario = "app_web";
$contrasena = "CAMBIAR_POR_UNA_CLAVE_SEGURA";

$dsn = "mysql:host=$host;dbname=$baseDatos;charset=utf8mb4";

try {

    $conexion = new PDO(
        $dsn,
        $usuario,
        $contrasena,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    exit("No se ha podido establecer la conexión con el sistema.");

}

```

En este ejemplo:

- `PDO` establece la conexión con MariaDB.
- `ERRMODE_EXCEPTION` permite gestionar los errores mediante excepciones.
- `FETCH_ASSOC` devuelve los resultados como arrays asociativos.
- `EMULATE_PREPARES` desactiva las consultas preparadas emuladas.

**Importante:** la contraseña del ejemplo es un marcador que debe sustituirse por una contraseña segura. En un entorno real, las credenciales deben mantenerse fuera del directorio público y no deben subirse a repositorios de código.

### 5.5. Consultar un usuario

Para buscar una cuenta utilizaremos una consulta preparada.

```php
<?php

require_once "/var/www/includes/conexion.php";

$usuario = "ana";

$sql = "SELECT id, usuario, password, rol, activo
        FROM usuarios
        WHERE usuario = :usuario";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "usuario" => $usuario
]);

$datosUsuario = $consulta->fetch();

if ($datosUsuario) {

    echo "Usuario encontrado";

} else {

    echo "Usuario inexistente";

}

```

Las consultas preparadas permiten separar la estructura SQL de los valores proporcionados por el usuario y ayudan a prevenir inyecciones SQL.

No debemos construir consultas SQL concatenando directamente los datos recibidos desde formularios.

## 6. Implementación del proceso de autenticación con PHP

Una vez creada la base de datos y configurada la conexión, podemos desarrollar el proceso de autenticación.

Este proceso comprobará si las credenciales introducidas corresponden a una cuenta registrada y activa.

### 6.1. Crear el documento de autenticación

Creamos:

```bash
sudo nano /var/www/html/autenticar.php
```

Contenido:

```php
<?php

session_start();

require_once "/var/www/includes/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    exit("Método no permitido");

}

$usuario = trim($_POST["usuario"] ?? "");

$password = $_POST["password"] ?? "";

if (
    !is_string($usuario) ||
    !is_string($password) ||
    $usuario === "" ||
    $password === "" ||
    strlen($usuario) > 50
) {

    header("Location: login.php?error=1");

    exit;

}

// Consultar la cuenta.

$sql = "SELECT id, usuario, password, rol, activo
        FROM usuarios
        WHERE usuario = :usuario";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "usuario" => $usuario
]);

$datosUsuario = $consulta->fetch();

// Comprobar las credenciales.

if (
    !$datosUsuario ||
    (int) $datosUsuario["activo"] !== 1 ||
    !password_verify($password, $datosUsuario["password"])
) {

    header("Location: login.php?error=1");

    exit;

}

// Regenerar el identificador de sesión.

session_regenerate_id(true);

// Guardar información de autenticación.

$_SESSION["usuario_id"] = (int) $datosUsuario["id"];

$_SESSION["usuario"] = $datosUsuario["usuario"];

$_SESSION["rol"] = $datosUsuario["rol"];

// Redirigir a la zona privada.

header("Location: privado.php");

exit;

```

### 6.2. Explicación del proceso

El documento realiza las siguientes operaciones:

1. Inicia o recupera la sesión.
2. Comprueba que la petición utiliza POST.
3. Recupera el nombre de usuario y la contraseña.
4. Comprueba que los datos son válidos.
5. Consulta la cuenta en MariaDB.
6. Comprueba que el usuario existe y está activo.
7. Verifica la contraseña mediante `password_verify()`.
8. Regenera el identificador de sesión.
9. Almacena los datos necesarios en `$_SESSION`.
10. Redirige al usuario a la zona privada.

La contraseña original no se almacena en la sesión.

### 6.3. Evitar revelar qué credencial es incorrecta

Si el usuario introduce datos incorrectos, es preferible mostrar un mensaje genérico:

```text
El usuario o la contraseña no son correctos.
```

No debemos indicar si el nombre de usuario existe o si únicamente falla la contraseña.

Así evitamos proporcionar información innecesaria a posibles atacantes.

### 6.4. Limitar los intentos de acceso

Una aplicación real debe controlar los intentos fallidos de autenticación.

Podemos aplicar medidas como:

- Limitar el número de intentos.
- Introducir esperas progresivas.
- Registrar los intentos fallidos.
- Aplicar restricciones temporales.
- Utilizar mecanismos adicionales de verificación cuando sea necesario.

No debemos confiar únicamente en una variable de sesión para controlar intentos, ya que un atacante puede crear nuevas sesiones.

Para un control más sólido podemos registrar los intentos en la base de datos, utilizando criterios adecuados y evitando bloqueos permanentes que puedan facilitar ataques de denegación de servicio.

## 7. Control de acceso a documentos web mediante sesiones

Una vez autenticado el usuario, debemos impedir que otros visitantes accedan a los documentos privados.

Para ello utilizaremos las variables almacenadas en `$_SESSION`.

### 7.1. Comprobar si existe una sesión autenticada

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

```

Este archivo comprueba que el usuario tiene una sesión autenticada.

Si no existe, redirige al formulario de acceso.

### 7.2. Proteger un documento privado

Creamos:

```bash
sudo nano /var/www/html/privado.php
```

Contenido:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Zona privada</title>

</head>

<body>

    <h1>Zona privada</h1>

    <p>
        Bienvenido,
        <?= htmlspecialchars($_SESSION["usuario"], ENT_QUOTES, "UTF-8") ?>
    </p>

    <p>Has accedido correctamente a la aplicación.</p>

    <a href="salir.php">Cerrar sesión</a>

</body>

</html>
```

La primera instrucción carga el archivo de control de acceso.

Si el usuario no está autenticado, no podrá visualizar el contenido privado.

### 7.3. Proteger todos los documentos necesarios

El archivo `requiere_login.php` puede reutilizarse desde diferentes documentos.

Por ejemplo:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

// Contenido privado del documento.

```

De esta forma evitamos repetir el mismo código en todas las páginas.

### 7.4. No basta con ocultar enlaces

Una medida de seguridad incorrecta sería ocultar los enlaces privados a los usuarios no autenticados.

Por ejemplo, no es suficiente con no mostrar:

```html
<a href="privado.php">Zona privada</a>
```

Un usuario podría escribir directamente la URL en el navegador.

La comprobación debe realizarse en el propio documento PHP, antes de mostrar su contenido o ejecutar operaciones protegidas.

### 7.5. Control de acceso a recursos concretos

La autenticación no significa que todos los usuarios puedan acceder a todos los recursos.

Por ejemplo, un usuario puede estar autenticado, pero no tener permiso para consultar un documento perteneciente a otra persona.

Por tanto, además de comprobar la sesión, debemos comprobar los permisos correspondientes a cada operación.

## 8. Autorización mediante roles y permisos

En una aplicación web podemos necesitar diferentes niveles de acceso.

Para ello utilizamos roles y comprobaciones de autorización.

### 8.1. ¿Qué es un rol?

Un rol es una categoría que agrupa los permisos de un usuario.

Por ejemplo:

| Rol | Permisos |
|---|---|
| Usuario | Consultar y modificar sus propios datos |
| Administrador | Gestionar usuarios y determinadas configuraciones |

Los roles deben almacenarse y comprobarse en el servidor.

Nunca debemos confiar en un rol enviado desde un formulario o almacenado en un campo oculto.

### 8.2. Comprobar el rol del usuario

Podemos crear un archivo para proteger los documentos de administración.

Creamos:

```bash
sudo nano /var/www/includes/requiere_admin.php
```

Contenido:

```php
<?php

require_once "/var/www/includes/requiere_login.php";

if (($_SESSION["rol"] ?? "") !== "administrador") {

    http_response_code(403);

    exit("No tienes permisos para acceder a este documento.");

}

```

Este documento realiza dos comprobaciones:

1. Comprueba que el usuario está autenticado.
2. Comprueba que su rol es `administrador`.

El código HTTP `403 Forbidden` indica que el servidor entiende la petición, pero no permite el acceso al recurso.

### 8.3. Proteger un documento de administración

Creamos:

```bash
sudo nano /var/www/html/administracion.php
```

Contenido:

```php
<?php

require_once "/var/www/includes/requiere_admin.php";

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>Administración</title>

</head>

<body>

    <h1>Panel de administración</h1>

    <p>Acceso permitido para administradores.</p>

</body>

</html>
```

Si el usuario tiene el rol adecuado podrá acceder.

Si es un usuario normal, recibirá una respuesta de acceso prohibido.

### 8.4. Comprobar permisos sobre recursos propios

Imaginemos que cada usuario puede consultar sus propias solicitudes.

La tabla podría incluir:

| Campo | Descripción |
|---|---|
| `id` | Identificador de la solicitud |
| `usuario_id` | Usuario propietario |
| `descripcion` | Descripción de la solicitud |

Cuando un usuario consulta una solicitud, no basta con comprobar que está autenticado.

También debemos comprobar que la solicitud le pertenece.

Ejemplo:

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

$sql = "SELECT id, descripcion
        FROM solicitudes
        WHERE id = :id
        AND usuario_id = :usuario_id";

$consulta = $conexion->prepare($sql);

$consulta->execute([
    "id" => $id,
    "usuario_id" => $_SESSION["usuario_id"]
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

La consulta comprueba simultáneamente:

- Que la solicitud tiene el identificador indicado.
- Que pertenece al usuario autenticado.

El identificador del usuario se obtiene de la sesión, no de un parámetro enviado por el navegador.

Esta medida evita que un usuario pueda acceder a recursos de otra persona modificando simplemente el identificador de la URL.

### 8.5. Principio de mínimo privilegio

Debemos conceder a cada usuario únicamente los permisos que necesita.

Por ejemplo:

- Un usuario normal no debe poder modificar roles.
- Un usuario normal no debe poder crear cuentas de administrador.
- Un administrador debe disponer únicamente de las funciones administrativas necesarias.
- Los documentos privados deben comprobar siempre los permisos correspondientes.

La autorización debe comprobarse en el servidor en cada operación protegida.

## 9. Cierre de sesión, seguridad y pruebas del sistema

La autenticación y autorización deben complementarse con medidas que protejan las sesiones y los documentos web.

### 9.1. Cerrar correctamente una sesión

Creamos el documento:

```bash
sudo nano /var/www/html/salir.php
```

Contenido:

```php
<?php

session_start();

// Eliminar los datos almacenados en la sesión.

$_SESSION = [];

// Eliminar la cookie de sesión.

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

// Destruir la sesión en el servidor.

session_destroy();

header("Location: login.php");

exit;

```

El cierre de sesión debe eliminar tanto los datos almacenados en el servidor como la cookie que permite identificar la sesión.

### 9.2. Configurar la seguridad de las cookies de sesión

En una aplicación que utilice HTTPS podemos configurar los parámetros de la cookie antes de iniciar la sesión:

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

Los atributos principales son:

| Atributo | Finalidad |
|---|---|
| `secure` | Solo envía la cookie mediante HTTPS |
| `httponly` | Impide el acceso directo desde JavaScript |
| `samesite` | Limita el envío de cookies en determinadas peticiones externas |
| `lifetime` | Establece la duración de la cookie |

La configuración debe realizarse antes de iniciar la sesión.

En un entorno local que utilice HTTP, `secure` deberá adaptarse temporalmente para realizar pruebas. En producción debe utilizarse HTTPS.

### 9.3. Protección frente a ataques habituales

Debemos conocer algunos de los ataques que pueden afectar a los sistemas de autenticación.

| Ataque | Descripción | Medida de protección |
|---|---|---|
| Fuerza bruta | Prueba repetida de contraseñas | Limitar intentos y aplicar esperas |
| Robo de sesión | Un atacante obtiene el identificador de sesión | HTTPS y cookies seguras |
| Fijación de sesión | Se intenta imponer un identificador de sesión conocido | Regenerar el identificador tras autenticar |
| Inyección SQL | Se manipulan consultas mediante datos de entrada | Consultas preparadas con PDO |
| XSS | Se introduce contenido que puede ejecutarse en el navegador | Escapar la salida HTML |
| CSRF | Se induce al usuario a realizar operaciones no deseadas | Tokens CSRF |
| Acceso no autorizado | Se intenta consultar un documento sin permisos | Comprobaciones de autenticación y autorización |

### 9.4. Proteger las operaciones que modifican información

Las operaciones que modifican datos deben utilizar POST y protección CSRF.

Por ejemplo:

- Cambiar la contraseña.
- Modificar el perfil.
- Eliminar una solicitud.
- Cambiar los permisos de un usuario.

No debemos realizar estas operaciones mediante simples enlaces GET.

### 9.5. Utilizar HTTPS

HTTPS protege la comunicación entre el navegador y Apache.

Es imprescindible para transmitir credenciales y cookies de autenticación de forma segura.

En un servidor de producción debemos configurar un certificado TLS válido y redirigir el tráfico HTTP a HTTPS.

### 9.6. Registrar errores sin revelar información

No debemos mostrar al usuario errores internos como:

- Consultas SQL completas.
- Rutas del sistema.
- Contraseñas.
- Mensajes detallados de excepciones.
- Información de configuración.

Los errores técnicos deben registrarse en los archivos de registro del servidor.

En Ubuntu Server podemos consultar los errores de Apache mediante:

```bash
sudo tail -f /var/log/apache2/error.log
```

### 9.7. Pruebas de funcionamiento

Debemos realizar pruebas para comprobar que el sistema controla correctamente los accesos.

| Prueba | Resultado esperado |
|---|---|
| Acceder a `privado.php` sin iniciar sesión | Redirección al login |
| Introducir credenciales correctas | Acceso permitido |
| Introducir una contraseña incorrecta | Acceso rechazado |
| Acceder con un usuario desactivado | Acceso rechazado |
| Acceder a administración con un usuario normal | Respuesta 403 |
| Acceder a administración con un administrador | Acceso permitido |
| Cerrar sesión y volver a una página privada | Se solicita autenticación |
| Modificar el identificador de una solicitud ajena | Acceso denegado |
| Enviar datos manipulados | PHP debe validarlos y rechazarlos cuando corresponda |

## 10. Actividades propuestas

Las siguientes actividades permitirán desarrollar un sistema de identificación y control de acceso mediante PHP, MariaDB, sesiones y Apache.

Todas se realizarán en Ubuntu Server utilizando el entorno instalado durante la UP1.

### Actividad 1. Crear la estructura de usuarios

Crea una base de datos llamada `usuarios_web`.

Dentro de ella, crea una tabla `usuarios` que incluya:

- Identificador.
- Nombre.
- Nombre de usuario.
- Correo electrónico.
- Hash de contraseña.
- Rol.
- Estado de la cuenta.

Establece las claves y restricciones necesarias.

El campo de nombre de usuario y el correo electrónico deberán ser únicos.

### Actividad 2. Crear un formulario de registro

Crea un documento `registro.php` que permita introducir:

- Nombre.
- Nombre de usuario.
- Correo electrónico.
- Contraseña.
- Confirmación de contraseña.

Crea también `registrar.php` para procesar los datos.

El documento PHP deberá:

1. Comprobar que se utiliza POST.
2. Validar los campos obligatorios.
3. Validar el formato del correo electrónico.
4. Comprobar que las contraseñas coinciden.
5. Comprobar que el nombre de usuario no existe.
6. Generar el hash con `password_hash()`.
7. Guardar el usuario en MariaDB mediante PDO.
8. Asignar el rol `usuario` por defecto.
9. Evitar que un usuario pueda registrarse como administrador.
10. Mostrar un mensaje de resultado.

Utiliza consultas preparadas.

### Actividad 3. Crear el formulario de identificación

Crea un documento `login.php` con los campos:

- Nombre de usuario.
- Contraseña.

Crea `autenticar.php` para procesar las credenciales.

El documento deberá:

1. Comprobar que la petición utiliza POST.
2. Recuperar las credenciales.
3. Consultar el usuario en MariaDB.
4. Comprobar que la cuenta está activa.
5. Verificar la contraseña con `password_verify()`.
6. Rechazar las credenciales incorrectas.
7. Regenerar el identificador de sesión después de autenticar.
8. Guardar el identificador y el rol del usuario en la sesión.
9. Redirigir a la zona privada.
10. No almacenar la contraseña original en la sesión.

### Actividad 4. Crear una zona privada

Crea un documento `privado.php` que solamente pueda consultarse cuando el usuario haya iniciado sesión.

El documento deberá:

- Comprobar la existencia de una sesión autenticada.
- Mostrar el nombre del usuario.
- Mostrar su rol.
- Incluir un enlace para cerrar sesión.

Si el usuario intenta acceder directamente sin autenticarse, deberá ser redirigido a `login.php`.

### Actividad 5. Crear un sistema de roles

Amplía la aplicación para disponer de dos roles:

- Usuario.
- Administrador.

Crea un documento `administracion.php` que solamente permita acceder a los usuarios con rol de administrador.

Crea un archivo reutilizable `requiere_admin.php` que compruebe los permisos.

Comprueba que:

- Un usuario no autenticado no puede acceder.
- Un usuario normal no puede acceder.
- Un administrador puede acceder.

No basta con ocultar el enlace de administración: el propio documento PHP debe comprobar los permisos.

### Actividad 6. Controlar los intentos de autenticación

Modifica el proceso de acceso para registrar los intentos fallidos.

Debes diseñar un mecanismo que:

1. Registre los intentos de acceso.
2. Identifique la cuenta sobre la que se producen.
3. Limite los intentos en un periodo de tiempo.
4. Introduzca una espera cuando se supere el límite.
5. Permita registrar los intentos fallidos para su revisión.
6. Evite bloqueos permanentes que puedan utilizarse para provocar una denegación de servicio.

El control deberá realizarse en el servidor, utilizando PHP y MariaDB.

### Actividad 7. Implementar el cierre de sesión

Crea un documento `salir.php` que permita cerrar correctamente la sesión.

Deberá:

1. Vaciar las variables de sesión.
2. Eliminar la cookie de sesión.
3. Destruir la sesión en el servidor.
4. Redirigir al formulario de acceso.

Comprueba que, después de cerrar sesión, no es posible acceder a los documentos privados sin volver a identificarse.

### Actividad 8. Controlar la propiedad de los datos

Crea una tabla `solicitudes` con los siguientes campos:

- Identificador.
- Identificador del usuario propietario.
- Descripción.
- Fecha de creación.

Permite que cada usuario consulte sus propias solicitudes.

La consulta deberá utilizar el identificador del usuario almacenado en `$_SESSION`.

Comprueba que un usuario no puede consultar las solicitudes de otro modificando el identificador recibido mediante GET.

### Actividad 9. Mejorar la seguridad del sistema

Revisa la aplicación completa y aplica las siguientes medidas:

1. Utiliza HTTPS en el entorno de publicación.
2. Configura las cookies de sesión con `secure`, `httponly` y `samesite`.
3. Regenera el identificador de sesión después de autenticar.
4. Utiliza consultas preparadas mediante PDO.
5. Escapa los datos mostrados en HTML con `htmlspecialchars()`.
6. Implementa protección CSRF en las operaciones que modifican información.
7. Controla los intentos fallidos de autenticación.
8. No almacenes contraseñas en texto plano.
9. No muestres errores internos al usuario.
10. Aplica el principio de mínimo privilegio.

Documenta las medidas que has aplicado y realiza pruebas para comprobar su funcionamiento.

### Actividad 10. Desarrollo de una aplicación web con identificación y control de acceso

Desarrolla una aplicación web que permita a los usuarios registrar y consultar solicitudes de asistencia técnica.

La aplicación deberá incluir:

**Zona pública:**

- `registro.php`: formulario de registro.
- `registrar.php`: procesamiento del registro.
- `login.php`: formulario de identificación.
- `autenticar.php`: comprobación de credenciales.

**Zona privada:**

- `privado.php`: página principal del usuario.
- `nueva_solicitud.php`: formulario para registrar solicitudes.
- `guardar_solicitud.php`: almacenamiento de solicitudes.
- `mis_solicitudes.php`: consulta de solicitudes propias.
- `salir.php`: cierre de sesión.

**Zona de administración:**

- `administracion.php`: panel de administración.
- `usuarios.php`: consulta de usuarios.
- `gestionar_solicitudes.php`: consulta y gestión de solicitudes.

La aplicación deberá cumplir los siguientes requisitos:

1. Permitir registrar usuarios con contraseñas almacenadas mediante `password_hash()`.
2. Permitir iniciar sesión mediante usuario y contraseña.
3. Comprobar las credenciales mediante `password_verify()`.
4. Utilizar sesiones PHP para mantener la autenticación.
5. Regenerar el identificador de sesión después de autenticar.
6. Diferenciar los roles de usuario y administrador.
7. Impedir el acceso a documentos privados sin autenticación.
8. Permitir que cada usuario consulte únicamente sus propias solicitudes.
9. Permitir que los administradores consulten y gestionen las solicitudes.
10. Utilizar consultas preparadas mediante PDO.
11. Implementar protección CSRF en las operaciones que modifican datos.
12. Cerrar correctamente las sesiones.
13. Escapar los datos antes de mostrarlos en HTML.
14. Mostrar mensajes de error que no revelen información interna.
15. Documentar y probar los mecanismos de seguridad implementados.

**Entrega de las actividades:**

El alumnado entregará un documento PDF que incluya:

1. El enunciado de cada actividad.
2. El diseño de la base de datos y sus tablas.
3. La estructura de archivos PHP.
4. El código utilizado para registrar usuarios.
5. El código utilizado para autenticar usuarios.
6. Las capturas de los formularios y de las zonas privadas.
7. Las pruebas de acceso con diferentes roles.
8. Las pruebas de acceso no autorizado.
9. Los errores encontrados y las soluciones aplicadas.
10. Una explicación de las medidas de seguridad implementadas.

Las capturas deberán ser legibles, estar centradas y acompañadas de una descripción técnica.

Se valorará especialmente que el alumnado comprenda la diferencia entre identificación, autenticación y autorización, que sea capaz de implementar un sistema de acceso mediante PHP y que proteja correctamente los documentos web y los datos de los usuarios.
