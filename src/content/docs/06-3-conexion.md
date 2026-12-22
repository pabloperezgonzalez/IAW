---
title: 🔀 UP6.3. Conexión a bases de datos desde PHP mediante PDO - CE6.c)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| c) Se ha configurado en el lenguaje de guiones la conexión para el acceso al sistema gestor de base de datos. | Práctico | 15% |

### 1. Introducción

<!-- 


# RA6. Desarrollo de aplicaciones web con acceso a bases de datos

## CE6.c) Se ha configurado en el lenguaje de guiones la conexión para el acceso al sistema gestor de base de datos

### 1. Introducción a la configuración de conexiones

En el criterio anterior hemos comprobado que PHP puede comunicarse con MariaDB mediante extensiones como MySQLi y PDO.

Ahora vamos a aprender a configurar esa conexión correctamente para utilizarla desde una aplicación web.

Cuando desarrollamos una aplicación que necesita acceder a una base de datos, debemos proporcionar a PHP los datos necesarios para establecer la comunicación.

Entre estos datos encontramos:

- Dirección del servidor donde se encuentra MariaDB.
- Puerto de comunicación.
- Nombre de la base de datos.
- Usuario autorizado para conectarse.
- Contraseña del usuario.
- Juego de caracteres que se utilizará en la comunicación.

En nuestro entorno de trabajo utilizaremos MySQLi para configurar la conexión entre PHP y MariaDB.

El objetivo será disponer de un archivo PHP que centralice la configuración y permita que diferentes páginas de nuestra aplicación utilicen la misma conexión.

### 2. Preparar MariaDB para permitir la conexión

Antes de configurar PHP, necesitamos disponer de una base de datos y de un usuario que tenga permisos para acceder a ella.

En nuestro servidor Ubuntu, accede al cliente de MariaDB:

```bash
sudo mariadb
```

Vamos a preparar una base de datos de pruebas llamada `tecnomarket`:

```sql
CREATE DATABASE tecnomarket
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

A continuación, crearemos un usuario específico para la aplicación:

```sql
CREATE USER 'usuario_web'@'localhost'
IDENTIFIED BY 'ClaveSegura123!';
```

Concedemos a este usuario permisos sobre la base de datos:

```sql
GRANT ALL PRIVILEGES ON tecnomarket.*
TO 'usuario_web'@'localhost';
```

Podemos comprobar que el usuario existe mediante:

```sql
SELECT User, Host
FROM mysql.user
WHERE User = 'usuario_web';
```

Finalmente, salimos de MariaDB:

```sql
EXIT;
```

**Importante:** en una aplicación real debemos utilizar contraseñas robustas y conceder únicamente los permisos que necesita la aplicación. En este ejercicio se conceden permisos amplios sobre la base de datos de pruebas para facilitar las prácticas.

### 3. Parámetros de configuración de la conexión

Para establecer la conexión desde PHP necesitamos definir una serie de parámetros.

| Parámetro | Variable PHP | Valor de ejemplo |
|---|---|---|
| Servidor | `$servidor` | localhost |
| Usuario | `$usuario` | usuario_web |
| Contraseña | `$password` | ClaveSegura123! |
| Base de datos | `$baseDatos` | tecnomarket |
| Puerto | `$puerto` | 3306 |

El puerto `3306` es el puerto TCP utilizado habitualmente por MariaDB.

Como Apache, PHP y MariaDB están instalados en el mismo servidor Ubuntu, utilizaremos `localhost` como dirección del servidor.

Estos parámetros se utilizarán para crear el objeto de conexión mediante MySQLi.

La instrucción que permite establecer la conexión es:

```php
$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos,
    $puerto
);
```

El resultado se almacena en la variable `$conexion`, que utilizaremos posteriormente para ejecutar consultas SQL.

### 4. Crear un archivo de configuración para la conexión

No es recomendable repetir los datos de conexión en todas las páginas PHP de una aplicación.

Si modificamos la contraseña o el nombre de la base de datos, tendríamos que actualizar todos los archivos que establecen conexiones.

Para evitarlo, vamos a centralizar la configuración en un único archivo.

Crea un archivo llamado:

```text
conexion.php
```

Para mejorar la seguridad, lo almacenaremos fuera del directorio público de Apache.

Por ejemplo:

```text
/var/www/
│
├── html/
│   └── tienda_informatica/
│       ├── index.php
│       ├── catalogo.php
│       └── ...
│
└── privado_tecnomarket/
    └── conexion.php
```

Crea el directorio privado:

```bash
sudo mkdir /var/www/privado_tecnomarket
```

Crea el archivo:

```bash
sudo nano /var/www/privado_tecnomarket/conexion.php
```

Introduce el siguiente código:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "ClaveSegura123!";
$baseDatos = "tecnomarket";
$puerto = 3306;

$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos,
    $puerto
);

?>
```

Este archivo contiene los parámetros necesarios para establecer la conexión.

Todavía no hemos incorporado comprobaciones de errores ni configurado el juego de caracteres. Lo haremos en los siguientes apartados.

### 5. Configurar el juego de caracteres y comprobar la conexión

Una vez establecida la conexión, es conveniente configurar el juego de caracteres para que PHP y MariaDB intercambien correctamente textos con tildes, eñes y otros caracteres especiales.

Para ello, utilizaremos:

```php
$conexion->set_charset("utf8mb4");
```

El juego de caracteres `utf8mb4` permite almacenar y transmitir correctamente caracteres Unicode, incluidos muchos símbolos y emojis.

También debemos comprobar si la conexión se ha establecido correctamente.

Modifica `conexion.php` para dejarlo de la siguiente manera:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "ClaveSegura123!";
$baseDatos = "tecnomarket";
$puerto = 3306;

$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos,
    $puerto
);

if ($conexion->connect_error) {

    die("Error de conexión con MariaDB.");

}

$conexion->set_charset("utf8mb4");

?>
```

La propiedad `connect_error` permite comprobar si se ha producido un error durante la conexión.

Si existe un problema, `die()` detiene la ejecución del archivo y muestra un mensaje.

Si no se produce ningún error, PHP continúa ejecutando el código y deja disponible la conexión en `$conexion`.

### 6. Configurar el acceso seguro al archivo de conexión

El archivo `conexion.php` contiene información sensible, como el usuario y la contraseña de MariaDB.

Por este motivo, no debemos almacenarlo dentro del directorio público de Apache.

Además, debemos configurar correctamente sus permisos para que el servidor web pueda leerlo sin permitir el acceso innecesario a otros usuarios del sistema.

Primero, asignamos el archivo al usuario administrador y al grupo de Apache:

```bash
sudo chown root:www-data /var/www/privado_tecnomarket/conexion.php
```

Después, establecemos los permisos:

```bash
sudo chmod 640 /var/www/privado_tecnomarket/conexion.php
```

También configuramos los permisos del directorio:

```bash
sudo chown root:www-data /var/www/privado_tecnomarket
sudo chmod 750 /var/www/privado_tecnomarket
```

De esta forma:

- El usuario `root` puede leer y modificar el archivo.
- Los usuarios del grupo `www-data` pueden leerlo.
- Los demás usuarios no tienen acceso.

Apache ejecuta PHP normalmente con el usuario `www-data`, por lo que podrá leer el archivo cuando la aplicación lo incluya.

### 7. Utilizar la conexión desde diferentes páginas PHP

Una vez creado el archivo de configuración, podemos utilizarlo desde cualquier página de nuestra aplicación.

Para ello, utilizaremos `require_once`, que permite incorporar un archivo PHP y evita que se incluya más de una vez durante la misma ejecución.

Por ejemplo, crea un archivo llamado `prueba_conexion.php` dentro del directorio público de la aplicación:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

echo "<h1>Prueba de conexión</h1>";

echo "<p>Conexión establecida correctamente con MariaDB.</p>";

?>
```

Accede desde el navegador:

```text
http://localhost/tienda_informatica/prueba_conexion.php
```

Si no aparece ningún error, significa que PHP ha podido cargar el archivo de configuración y establecer la conexión.

También podemos utilizar el mismo archivo desde otra página:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

echo "<h1>Catálogo de TecnoMarket</h1>";

// Aquí podremos realizar consultas a MariaDB.

?>
```

De esta manera, todas las páginas utilizan una configuración centralizada.

**Ventaja:** si en el futuro cambia la contraseña, el servidor o el nombre de la base de datos, solamente tendremos que modificar `conexion.php`.

### 8. Gestionar errores y cerrar la conexión

En una aplicación web debemos contemplar la posibilidad de que la conexión no pueda establecerse.

Algunos problemas habituales son:

| Problema | Posible causa |
|---|---|
| Access denied | Usuario o contraseña incorrectos, o falta de permisos. |
| Unknown database | El nombre de la base de datos no existe. |
| Connection refused | MariaDB no está funcionando o no acepta la conexión. |
| Class mysqli not found | PHP no tiene disponible la extensión MySQLi. |
| Error de conexión | Los parámetros de conexión son incorrectos. |

Durante las prácticas podemos comprobar el error utilizando:

```php
if ($conexion->connect_error) {

    echo "No se ha podido establecer la conexión.";

}
```

En aplicaciones reales debemos evitar mostrar al usuario información técnica o credenciales. Los detalles de los errores deben registrarse en los registros del servidor para que el administrador pueda analizarlos.

Cuando terminamos de utilizar la conexión, podemos cerrarla mediante:

```php
$conexion->close();
```

Por ejemplo:

```php
<?php

require_once "/var/www/privado_tecnomarket/conexion.php";

// Operaciones con la base de datos.

$conexion->close();

?>
```

El cierre libera los recursos asociados a la conexión.

En aplicaciones sencillas podemos cerrar la conexión al finalizar el trabajo con la base de datos. No es necesario cerrar una conexión inmediatamente después de incluir el archivo de configuración si todavía vamos a utilizarla.

### 9. Buenas prácticas en la configuración de conexiones

Al desarrollar aplicaciones web que trabajan con bases de datos debemos seguir una serie de recomendaciones.

**1. Centralizar la configuración**

Los parámetros de conexión deben almacenarse en un archivo común para evitar duplicar información.

**2. Proteger las credenciales**

El usuario y la contraseña no deben estar disponibles directamente desde el navegador ni almacenarse en repositorios públicos.

**3. Utilizar usuarios específicos**

No debemos utilizar la cuenta `root` de MariaDB desde PHP. Es preferible crear una cuenta exclusiva para la aplicación.

**4. Aplicar el principio de mínimo privilegio**

Cada usuario debe disponer únicamente de los permisos necesarios para realizar sus operaciones.

**5. Configurar el juego de caracteres**

Es recomendable utilizar `utf8mb4` para evitar problemas con caracteres especiales.

**6. Gestionar los errores**

Debemos controlar los posibles fallos de conexión y evitar mostrar información sensible a los visitantes.

**7. Reutilizar la configuración**

Utilizar `require_once` permite que diferentes páginas compartan la misma configuración.

**8. Separar configuración y lógica de la aplicación**

El archivo de conexión debe encargarse de configurar y establecer la comunicación con MariaDB. Las páginas PHP utilizarán esa conexión para realizar sus operaciones.

Con estas prácticas conseguiremos que la conexión sea más fácil de mantener, reutilizar y proteger.

### 10. Ejercicios de repaso

Los siguientes ejercicios sirven para practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Configuración de una conexión**

En Ubuntu Server, realiza las siguientes operaciones:

1. Accede a MariaDB.
2. Crea una base de datos llamada `pruebas_ra6`.
3. Crea un usuario llamado `usuario_pruebas` con una contraseña propia.
4. Concede a ese usuario permisos sobre la base de datos.
5. Crea un archivo `conexion.php` fuera del directorio público de Apache.
6. Configura los parámetros necesarios para conectar PHP con la nueva base de datos.
7. Configura el juego de caracteres `utf8mb4`.

**Ejercicio 2. Reutilización de la conexión**

Crea dos archivos PHP dentro del directorio público:

- `pagina1.php`
- `pagina2.php`

Ambos deberán incorporar el archivo de configuración mediante `require_once`.

Comprueba que las dos páginas pueden utilizar la conexión configurada sin tener que repetir los parámetros de acceso.

**Ejercicio 3. Detección de errores de configuración**

Partiendo de la conexión anterior, realiza las siguientes modificaciones:

1. Cambia temporalmente el nombre de la base de datos por uno inexistente.
2. Introduce una contraseña incorrecta.
3. Modifica el nombre del usuario.
4. Detén el servicio MariaDB e intenta acceder a la aplicación.

En cada caso, identifica el problema y explica qué parámetro o componente deberías revisar para solucionarlo.

-->