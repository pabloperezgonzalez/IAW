---
title: 🔀 UP6.5. Seguridad en el acceso a bases de datos desde PHP - CE6.f)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| f) Se han aplicado criterios de seguridad en el acceso de los usuarios. | Práctico | 15% |

### 1. Introducción

<!-- 


# RA6. Desarrollo de aplicaciones web con acceso a bases de datos

## CE6.f) Se han aplicado criterios de seguridad en el acceso de los usuarios

### 1. Introducción a la seguridad en el acceso a bases de datos

Las aplicaciones web que trabajan con bases de datos almacenan información que puede ser sensible: datos personales, contraseñas, pedidos, productos, facturas, etc.

Por este motivo, no basta con conseguir que PHP se conecte correctamente a MariaDB. También debemos garantizar que **solamente los usuarios autorizados puedan acceder a la información y realizar las operaciones que les corresponden**.

La seguridad en el acceso a una base de datos debe contemplar diferentes aspectos:

- Identificar a los usuarios que intentan acceder.
- Comprobar que tienen permiso para realizar una operación.
- Limitar los privilegios de cada usuario.
- Proteger las contraseñas y las credenciales de conexión.
- Evitar accesos no autorizados a través de la aplicación web.
- Registrar y controlar los accesos cuando sea necesario.

En este criterio trabajaremos con PHP y MariaDB, utilizando el entorno instalado en la UP1:

- Ubuntu Server.
- Apache como servidor web.
- PHP como lenguaje de programación del servidor.
- MariaDB como sistema gestor de bases de datos.

Debemos distinguir dos niveles de seguridad:

1. **Seguridad de MariaDB:** controla qué usuarios pueden conectarse al gestor y qué operaciones pueden realizar sobre las bases de datos.
2. **Seguridad de la aplicación web:** controla qué usuarios pueden acceder a las diferentes funcionalidades de la aplicación.

Ambos niveles deben trabajar conjuntamente.

### 2. Usuarios y privilegios en MariaDB

MariaDB permite crear diferentes cuentas de usuario y asignar a cada una determinados privilegios.

No todos los usuarios deben tener los mismos permisos. Por ejemplo, una cuenta utilizada por una aplicación web no debería disponer de los mismos privilegios que una cuenta administradora.

Para consultar los usuarios existentes podemos ejecutar:

```sql
SELECT User, Host FROM mysql.user;
```

Para crear un usuario utilizamos `CREATE USER`:

```sql
CREATE USER 'usuario_web'@'localhost'
IDENTIFIED BY 'ClaveSegura123!';
```

En este ejemplo:

- `usuario_web` es el nombre de la cuenta.
- `localhost` indica que solamente podrá conectarse desde el propio servidor.
- `IDENTIFIED BY` establece su contraseña.

El campo `Host` es importante porque MariaDB diferencia las cuentas según el usuario y el origen desde el que se conectan.

Por ejemplo:

```sql
'usuario_web'@'localhost'
```

y

```sql
'usuario_web'@'%'
```

son cuentas diferentes. La segunda permite conexiones desde cualquier host, siempre que la configuración de red y otros controles lo permitan.

Para consultar los privilegios de una cuenta podemos utilizar:

```sql
SHOW GRANTS FOR 'usuario_web'@'localhost';
```

### 3. Asignación de privilegios y principio de mínimo privilegio

Una de las principales medidas de seguridad consiste en aplicar el **principio de mínimo privilegio**.

Este principio establece que cada usuario debe disponer únicamente de los permisos necesarios para realizar su trabajo.

MariaDB permite asignar diferentes privilegios mediante la instrucción `GRANT`.

Algunos de los privilegios más habituales son:

| Privilegio | Función |
|---|---|
| `SELECT` | Consultar información. |
| `INSERT` | Insertar nuevos registros. |
| `UPDATE` | Modificar registros existentes. |
| `DELETE` | Eliminar registros. |
| `CREATE` | Crear tablas y otros objetos. |
| `ALTER` | Modificar la estructura de las tablas. |
| `DROP` | Eliminar tablas o bases de datos. |
| `ALL PRIVILEGES` | Conceder todos los privilegios disponibles en el ámbito indicado. |

Por ejemplo, podemos permitir que el usuario de una aplicación consulte, inserte y modifique información en la base de datos `tecnomarket`:

```sql
GRANT SELECT, INSERT, UPDATE
ON tecnomarket.*
TO 'usuario_web'@'localhost';
```

Si queremos permitir también la eliminación de registros:

```sql
GRANT SELECT, INSERT, UPDATE, DELETE
ON tecnomarket.*
TO 'usuario_web'@'localhost';
```

La expresión `tecnomarket.*` indica que los permisos se aplican a todas las tablas de esa base de datos.

No es recomendable utilizar `ALL PRIVILEGES` para una cuenta de aplicación si no necesita todos esos permisos.

Para retirar privilegios utilizamos `REVOKE`:

```sql
REVOKE DELETE
ON tecnomarket.*
FROM 'usuario_web'@'localhost';
```

De esta forma, el usuario dejará de poder eliminar registros, aunque conservará los demás privilegios que tenga concedidos.

### 4. Protección de las credenciales de conexión desde PHP

Para conectarse a MariaDB, PHP necesita conocer determinados datos:

- Servidor de base de datos.
- Nombre de usuario.
- Contraseña.
- Nombre de la base de datos.

Estas credenciales no deben estar disponibles para los visitantes de la aplicación web.

Una mala práctica sería guardar las credenciales en un archivo accesible directamente desde el navegador o publicarlas en un repositorio público.

Por ejemplo, podemos guardar la configuración en un archivo PHP situado fuera del directorio público de Apache.

En Ubuntu Server podemos crear un directorio privado:

```bash
sudo mkdir -p /var/www/privado_tecnomarket
```

Creamos el archivo:

```bash
sudo nano /var/www/privado_tecnomarket/conexion.php
```

Su contenido podría ser:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "ClaveSegura123!";
$baseDatos = "tecnomarket";

$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos
);

if ($conexion->connect_error) {
    die("No se ha podido conectar con la base de datos.");
}

$conexion->set_charset("utf8mb4");

?>
```

Desde una página PHP situada dentro del directorio público podemos cargar la conexión:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

?>
```

De esta manera, el archivo que contiene las credenciales no se encuentra dentro del directorio público de Apache.

También debemos restringir los permisos del sistema de archivos:

```bash
sudo chown root:www-data /var/www/privado_tecnomarket
sudo chmod 750 /var/www/privado_tecnomarket

sudo chown root:www-data /var/www/privado_tecnomarket/conexion.php
sudo chmod 640 /var/www/privado_tecnomarket/conexion.php
```

Así, el usuario `www-data`, utilizado habitualmente por Apache, podrá leer el archivo, pero otros usuarios no tendrán acceso mediante los permisos ordinarios del sistema.

En un entorno real, las contraseñas también deben gestionarse mediante mecanismos adecuados de configuración y no incluirse directamente en repositorios de código.

### 5. Autenticación de usuarios en una aplicación web

La autenticación es el proceso mediante el cual una aplicación comprueba la identidad de un usuario.

En una aplicación web, normalmente se realiza mediante un formulario en el que el usuario introduce su nombre de usuario o correo electrónico y su contraseña.

La aplicación debe:

1. Recibir los datos del formulario.
2. Buscar al usuario en la base de datos.
3. Comprobar la contraseña introducida.
4. Permitir el acceso si las credenciales son correctas.
5. Rechazar el acceso si las credenciales no son válidas.

Las contraseñas **nunca deben almacenarse directamente en texto plano**.

Para protegerlas, PHP dispone de las funciones `password_hash()` y `password_verify()`.

**Almacenar una contraseña de forma segura**

```php
<?php

$password = "MiClaveSegura123!";

$hash = password_hash($password, PASSWORD_DEFAULT);

echo $hash;

?>
```

La función `password_hash()` genera un hash de la contraseña. El resultado es lo que debemos guardar en la base de datos, no la contraseña original.

**Comprobar una contraseña**

Cuando el usuario intenta iniciar sesión, recuperamos el hash almacenado y utilizamos:

```php
<?php

$passwordIntroducida = "MiClaveSegura123!";

$hashGuardado = "$2y$10$ejemploDeHashGuardadoEnLaBaseDeDatos";

if (password_verify($passwordIntroducida, $hashGuardado)) {
    echo "Contraseña correcta.";
} else {
    echo "Contraseña incorrecta.";
}

?>
```

En una aplicación real, `$hashGuardado` se obtendría de la base de datos.

Es importante recordar que el hash no se puede utilizar para recuperar la contraseña original. La aplicación comprueba si la contraseña introducida coincide con el hash almacenado.

### 6. Protección frente a inyecciones SQL

Una de las vulnerabilidades más habituales en las aplicaciones web es la **inyección SQL**.

Se produce cuando un atacante introduce instrucciones SQL maliciosas en los datos recibidos por la aplicación y consigue alterar la consulta que ejecuta PHP.

Por ejemplo, imaginemos que una aplicación consulta un usuario mediante una consulta construida concatenando directamente los datos recibidos:

```php
<?php

$usuario = $_POST["usuario"];

$sql = "SELECT * FROM usuarios
        WHERE nombre = '$usuario'";

$resultado = $conexion->query($sql);

?>
```

Si no se controlan los datos introducidos, un atacante podría manipular la consulta SQL.

Para evitarlo debemos utilizar **consultas preparadas** (prepared statements).

Con MySQLi podemos hacerlo de la siguiente manera:

```php
<?php

$usuario = $_POST["usuario"];

$sql = "SELECT * FROM usuarios WHERE nombre = ?";

$consulta = $conexion->prepare($sql);

$consulta->bind_param("s", $usuario);

$consulta->execute();

$resultado = $consulta->get_result();

?>
```

En este ejemplo:

- `prepare()` prepara la consulta SQL.
- El signo `?` representa un valor que se proporcionará posteriormente.
- `bind_param()` asocia el valor recibido con el parámetro.
- `"s"` indica que el parámetro es una cadena de texto.
- `execute()` ejecuta la consulta.

Las consultas preparadas separan las instrucciones SQL de los datos introducidos por los usuarios, dificultando que estos puedan modificar la estructura de la consulta.

También debemos validar los datos recibidos y no confiar nunca en que los usuarios introduzcan información correcta.

### 7. Control de acceso mediante sesiones y roles

Una vez autenticado un usuario, la aplicación necesita recordar que ha iniciado sesión mientras navega por sus diferentes páginas.

PHP dispone de las sesiones para mantener información asociada a un usuario entre diferentes peticiones HTTP.

Para iniciar una sesión utilizamos:

```php
<?php

session_start();

?>
```

Podemos guardar información del usuario después de comprobar sus credenciales:

```php
<?php

session_start();

$_SESSION["usuario"] = "ana";
$_SESSION["rol"] = "administrador";

?>
```

En las páginas protegidas podemos comprobar si existe una sesión:

```php
<?php

session_start();

if (!isset($_SESSION["usuario"])) {
    die("Debes iniciar sesión para acceder.");
}

?>
```

También podemos controlar el acceso según el rol del usuario.

Por ejemplo, una aplicación puede disponer de los siguientes roles:

| Rol | Permisos |
|---|---|
| Administrador | Gestionar usuarios, productos y pedidos. |
| Empleado | Gestionar productos y consultar pedidos. |
| Cliente | Consultar productos y gestionar sus pedidos. |

Para proteger una página exclusiva para administradores:

```php
<?php

session_start();

if (!isset($_SESSION["rol"]) ||
    $_SESSION["rol"] !== "administrador") {

    die("No tienes permiso para acceder a esta página.");
}

echo "Bienvenido al panel de administración.";

?>
```

No basta con ocultar los enlaces o botones de administración. La comprobación de permisos debe realizarse también en el servidor, en cada página o acción protegida.

Cuando el usuario cierra sesión debemos eliminar la información almacenada:

```php
<?php

session_start();

session_unset();

session_destroy();

?>
```

### 8. Otras medidas para proteger el acceso a la aplicación

Además de la autenticación, las consultas preparadas y la gestión de privilegios, existen otras medidas que debemos aplicar.

**1. Utilizar HTTPS**

La comunicación entre el navegador y Apache debe estar cifrada mediante HTTPS.

Esto evita que las credenciales y otros datos transmitidos puedan ser leídos fácilmente por terceros que intercepten la comunicación.

**2. Validar los datos recibidos**

Debemos comprobar que los datos introducidos cumplen el formato esperado.

Por ejemplo, si esperamos un identificador numérico, debemos verificar que realmente sea un número entero.

```php
<?php

$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);

if ($id === false || $id === null) {
    die("Identificador no válido.");
}

?>
```

**3. Evitar mostrar errores internos**

No debemos mostrar a los visitantes errores que revelen contraseñas, consultas SQL, rutas del servidor o información de configuración.

En producción, los errores deben registrarse en los registros del servidor y no mostrarse directamente al usuario.

**4. Proteger las sesiones**

Es recomendable configurar las cookies de sesión con las opciones de seguridad adecuadas:

- `HttpOnly`: impide que JavaScript acceda a la cookie.
- `Secure`: hace que la cookie solamente se envíe mediante HTTPS.
- `SameSite`: ayuda a reducir determinados ataques que utilizan peticiones desde otros sitios.

También debemos regenerar el identificador de sesión después de iniciar sesión correctamente:

```php
<?php

session_regenerate_id(true);

?>
```

**5. Limitar los intentos de inicio de sesión**

La aplicación puede limitar los intentos fallidos de autenticación para dificultar los ataques de fuerza bruta.

**6. Mantener actualizado el software**

Debemos mantener actualizados Ubuntu Server, Apache, PHP y MariaDB para corregir vulnerabilidades conocidas.

**7. Realizar copias de seguridad**

Las copias de seguridad permiten recuperar la información ante pérdidas de datos, errores o incidentes de seguridad. También deben protegerse para evitar accesos no autorizados.

### 9. Resumen de las medidas de seguridad

La seguridad de una aplicación web que utiliza MariaDB depende de aplicar diferentes medidas de forma conjunta.

| Medida | Objetivo |
|---|---|
| Usuarios de MariaDB | Identificar las cuentas que acceden al gestor. |
| Privilegios (`GRANT` y `REVOKE`) | Limitar las operaciones permitidas. |
| Principio de mínimo privilegio | Evitar permisos innecesarios. |
| Protección de credenciales | Impedir que terceros obtengan los datos de conexión. |
| `password_hash()` | Almacenar contraseñas mediante hashes seguros. |
| `password_verify()` | Comprobar las contraseñas introducidas. |
| Consultas preparadas | Evitar inyecciones SQL. |
| Sesiones PHP | Mantener la autenticación del usuario. |
| Roles | Diferenciar los permisos de cada tipo de usuario. |
| HTTPS | Cifrar la comunicación entre el navegador y el servidor. |
| Validación de datos | Evitar entradas incorrectas o manipuladas. |
| Actualizaciones y copias de seguridad | Reducir riesgos y facilitar la recuperación. |

Debemos tener presente que **autenticar a un usuario no significa que tenga permiso para realizar cualquier operación**.

Por ejemplo, un cliente puede iniciar sesión correctamente y consultar sus pedidos, pero no debería poder acceder al panel de administración ni modificar los pedidos de otros clientes.

Por tanto, una aplicación segura debe comprobar tanto la identidad del usuario como sus permisos antes de permitir cualquier operación.

### 10. Ejercicios de repaso

Los siguientes ejercicios permiten practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Usuarios y privilegios en MariaDB**

Accede a MariaDB desde Ubuntu Server y realiza las siguientes operaciones:

1. Crea un usuario llamado `empleado_web` que solamente pueda conectarse desde `localhost`.
2. Asígnale una contraseña.
3. Concédele permisos `SELECT` e `INSERT` sobre la base de datos `tecnomarket`.
4. Comprueba los privilegios asignados mediante `SHOW GRANTS`.
5. Retira el permiso `INSERT` utilizando `REVOKE`.
6. Comprueba de nuevo los privilegios.

**Ejercicio 2. Protección de contraseñas en PHP**

Crea un archivo PHP que:

1. Reciba una contraseña almacenada en una variable.
2. Genere su hash mediante `password_hash()`.
3. Muestre el hash generado.
4. Compruebe una contraseña introducida utilizando `password_verify()`.
5. Muestre un mensaje indicando si la contraseña es correcta o incorrecta.

**Ejercicio 3. Control de acceso a TecnoMarket**

Imagina que TecnoMarket dispone de dos tipos de usuarios: clientes y administradores.

Diseña los fragmentos de código PHP necesarios para:

1. Guardar el nombre y el rol de un usuario en una sesión después de iniciar sesión.
2. Proteger una página para que solamente puedan acceder los usuarios autenticados.
3. Proteger el panel de administración para que solamente puedan acceder los usuarios cuyo rol sea `administrador`.
4. Cerrar la sesión de un usuario mediante `session_destroy()`.

Explica qué ocurriría si un cliente intentase acceder directamente a la dirección del panel de administración.


-->