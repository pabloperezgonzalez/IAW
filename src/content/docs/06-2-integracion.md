---
title: 🔀 UP6.2. Integración de PHP con sistemas gestores de bases de datos - CE6.b)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| b) Se ha verificado la integración de los sistemas gestores de bases de datos con el lenguaje de guiones de servidor. | Práctico | 10% |

<!-- 

### 1. Introducción
En el criterio anterior hemos conocido diferentes sistemas gestores de bases de datos y hemos identificado MariaDB como el gestor que utilizaremos durante este módulo. Ahora vamos a estudiar cómo puede comunicarse una aplicación web desarrollada con PHP con una base de datos gestionada por MariaDB. En una aplicación web dinámica, PHP necesita acceder a la información almacenada en el SGBD para realizar operaciones como:
- Consultar los productos disponibles.
- Obtener los datos de un cliente.
- Registrar nuevos pedidos.
- Actualizar el stock de los productos.
- Eliminar información que ya no sea necesaria.

Para conseguirlo, PHP necesita utilizar mecanismos que permitan establecer una conexión con MariaDB y enviarle instrucciones SQL. La integración entre ambos componentes permite que una página web pueda trabajar con información almacenada de forma permanente, en lugar de depender únicamente de variables o archivos.

En nuestro entorno utilizaremos:
- **Ubuntu Server:** sistema operativo.
- **Apache:** servidor web.
- **PHP:** lenguaje de programación del servidor.
- **MariaDB:** sistema gestor de bases de datos.

### 2. ¿Cómo se comunican PHP y MariaDB?
PHP y MariaDB son programas independientes que se ejecutan en el servidor. Para que puedan comunicarse, PHP utiliza una extensión o biblioteca que proporciona las funciones necesarias para conectarse al SGBD. El proceso general es el siguiente:
1. El usuario solicita una página web desde su navegador.
2. Apache recibe la petición y ejecuta el archivo PHP.
3. PHP utiliza una extensión para establecer una conexión con MariaDB.
4. PHP envía una consulta SQL al gestor.
5. MariaDB procesa la consulta y devuelve el resultado.
6. PHP recibe los datos y los procesa.
7. Apache devuelve al navegador una página HTML con la información obtenida.

Por ejemplo, cuando un cliente accede al catálogo de TecnoMarket, PHP puede solicitar a MariaDB todos los productos registrados y generar una tarjeta HTML para cada uno. Es importante recordar que el navegador no se comunica directamente con MariaDB. Las consultas se realizan desde PHP en el servidor.

### 3. Extensiones de PHP para conectarse a MariaDB
PHP dispone de diferentes mecanismos para comunicarse con sistemas gestores de bases de datos. Los dos más utilizados para trabajar con MariaDB son **MySQLi** y **PDO**.

**MySQLi**
MySQLi significa *MySQL Improved*. Es una extensión de PHP que permite trabajar con bases de datos compatibles con el protocolo de MySQL, entre ellas MariaDB. Sus principales características son:
- Permite establecer conexiones con MariaDB.
- Permite ejecutar consultas SQL.
- Permite insertar, modificar, consultar y eliminar información.
- Admite consultas preparadas.
- Puede utilizarse mediante programación orientada a objetos o mediante funciones.

**PDO (PHP Data Objects)**
PDO es una interfaz de PHP que permite acceder a diferentes sistemas gestores de bases de datos mediante una interfaz común. Sus principales características son:
- Permite trabajar con diferentes SGBD.
- Facilita cambiar de gestor sin modificar completamente el código de acceso a datos.
- Admite consultas preparadas.
- Permite gestionar errores y excepciones.

**Comparación entre MySQLi y PDO**

| Característica | MySQLi | PDO |
|---|---|---|
| MariaDB | Sí | Sí |
| Otros SGBD | No mediante esta extensión | Sí, mediante controladores |
| Consultas SQL | Sí | Sí |
| Consultas preparadas | Sí | Sí |
| Programación orientada a objetos | Sí | Sí |
| Interfaz común para varios SGBD | No | Sí |

En este módulo utilizaremos principalmente **MySQLi** para realizar los primeros ejercicios de conexión entre PHP y MariaDB.

### 4. Comprobar que PHP dispone de las extensiones necesarias
Antes de conectar PHP con MariaDB, debemos comprobar que el servidor dispone de las extensiones necesarias. En nuestro entorno, PHP y MariaDB ya están instalados desde la UP1. Por tanto, no necesitamos instalar nuevamente estos componentes. Desde el terminal de Ubuntu Server, ejecuta:

```bash
php -m
```

Este comando muestra los módulos de PHP disponibles.

Busca en el resultado alguno de los siguientes módulos:

- `mysqli`
- `pdo_mysql`

También puedes comprobarlos individualmente:

```bash
php -m | grep mysqli
```

```bash
php -m | grep pdo_mysql
```

Si aparecen en el resultado, significa que están disponibles en la instalación de PHP utilizada por la terminal.

Si no aparecen, comprueba también la configuración de PHP utilizada por Apache:

```bash
ls /etc/php/
```

En Ubuntu, las extensiones suelen instalarse mediante el paquete `php-mysql`.

Si fuera necesario instalarlo:

```bash
sudo apt install php-mysql
```

Después, reinicia Apache para aplicar los cambios:

```bash
sudo systemctl restart apache2
```

Para comprobar la configuración de PHP utilizada por Apache, puedes crear temporalmente un archivo llamado `info.php` dentro del directorio web:

```php
<?php
    phpinfo();
?>
```

Accede desde el navegador:

```text
http://localhost/info.php
```

Busca las secciones correspondientes a MySQLi y PDO MySQL.

Si aparecen, significa que Apache dispone de las extensiones necesarias para comunicarse con MariaDB.

**Importante:** elimina `info.php` después de realizar la comprobación, ya que muestra información detallada sobre la configuración del servidor.

### 5. Datos necesarios para establecer una conexión

Para que PHP pueda conectarse a MariaDB necesita conocer determinados datos de conexión.

Los principales son:

| Dato | Descripción | Ejemplo |
|---|---|---|
| Servidor | Equipo donde se ejecuta MariaDB | localhost |
| Usuario | Cuenta utilizada para conectarse | usuario_web |
| Contraseña | Contraseña de la cuenta | ******** |
| Base de datos | Base de datos a la que se quiere acceder | tecnomarket |

También puede ser necesario indicar el puerto de comunicación.

Por defecto, MariaDB utiliza el puerto TCP `3306`.

En nuestro entorno, Apache, PHP y MariaDB están instalados en el mismo servidor Ubuntu, por lo que podemos utilizar `localhost` como dirección del servidor.

Para comprobar que MariaDB está funcionando:

```bash
sudo systemctl status mariadb
```

Y para acceder a su consola de administración:

```bash
sudo mariadb
```

Desde esta consola podremos consultar y administrar las cuentas de MariaDB.

**Nota:** para las pruebas de conexión utilizaremos una cuenta específica de MariaDB. No debemos utilizar el usuario administrador `root` desde una aplicación web.

### 6. Establecer una conexión mediante MySQLi

Vamos a crear un primer archivo PHP para comprobar que nuestra aplicación puede conectarse a MariaDB.

Crea un archivo llamado:

```text
conexion.php
```

Dentro del archivo introduce el siguiente código:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "clave_prueba";
$baseDatos = "tecnomarket";

$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos
);

if ($conexion->connect_error) {

    die("Error de conexión: " . $conexion->connect_error);

}

echo "Conexión realizada correctamente con MariaDB.";

?>
```

En este ejemplo utilizamos `new mysqli()` para crear un objeto de conexión.

Sus parámetros son:

1. Dirección del servidor.
2. Nombre de usuario.
3. Contraseña.
4. Nombre de la base de datos.

Si la conexión se establece correctamente, PHP muestra un mensaje indicando que la comunicación funciona.

Si se produce un error, se muestra un mensaje con información sobre el problema.

**Importante:** los valores utilizados son de ejemplo. Debes sustituirlos por los datos de una cuenta que exista en tu instalación de MariaDB.

### 7. Verificar la conexión realizando una consulta SQL

Establecer una conexión no significa que ya estemos utilizando la base de datos correctamente.

Para comprobar la integración entre PHP y MariaDB, debemos realizar una consulta SQL desde PHP.

Modifica `conexion.php` para incorporar una consulta que permita obtener la versión del gestor:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "clave_prueba";
$baseDatos = "tecnomarket";

$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos
);

if ($conexion->connect_error) {

    die("Error de conexión: " . $conexion->connect_error);

}

echo "<h2>Conexión correcta con MariaDB</h2>";

$resultado = $conexion->query("SELECT VERSION()");

$fila = $resultado->fetch_assoc();

echo "<p>Versión de MariaDB: " . $fila["VERSION()"] . "</p>";

$conexion->close();

?>
```

En este código aparecen dos instrucciones importantes:

- `query()`: envía una consulta SQL a MariaDB.
- `fetch_assoc()`: obtiene una fila del resultado en forma de array asociativo.

Finalmente, `close()` cierra la conexión con el gestor.

Si todo funciona correctamente, el navegador mostrará un mensaje indicando que la conexión se ha establecido y la versión de MariaDB instalada.

### 8. Gestionar errores y comprobar la integración

Durante la comunicación entre PHP y MariaDB pueden aparecer diferentes errores.

Es importante saber identificarlos para localizar el origen del problema.

Algunos de los errores más habituales son:

| Error | Posible causa |
|---|---|
| Connection refused | MariaDB no está funcionando o no acepta la conexión. |
| Access denied | El usuario o la contraseña son incorrectos, o no tiene permisos suficientes. |
| Unknown database | La base de datos indicada no existe. |
| Class mysqli not found | La extensión MySQLi no está disponible en PHP. |
| Call to a member function on bool | Una operación anterior ha devuelto `false` y se ha intentado utilizar como si fuera un resultado válido. |

Para facilitar la detección de problemas, podemos comprobar si una consulta se ha ejecutado correctamente:

```php
$resultado = $conexion->query("SELECT VERSION()");

if ($resultado) {

    echo "La consulta se ha ejecutado correctamente.";

} else {

    echo "Se ha producido un error en la consulta.";

}
```

Durante las pruebas podemos mostrar mensajes para localizar los errores. Sin embargo, en una aplicación real no debemos mostrar al usuario contraseñas, información interna del servidor ni detalles técnicos de la conexión.

También es importante cerrar las conexiones cuando ya no sean necesarias.

**Comprobaciones para verificar la integración:**

- PHP reconoce la extensión MySQLi.
- MariaDB está funcionando.
- PHP puede establecer una conexión.
- Las credenciales son correctas.
- La base de datos existe.
- PHP puede enviar consultas SQL.
- MariaDB devuelve resultados que PHP puede procesar.

### 9. Alternativa de conexión mediante PDO y conclusión

Aunque durante las prácticas utilizaremos principalmente MySQLi, es importante conocer que también podemos conectar PHP con MariaDB mediante PDO.

El siguiente ejemplo realiza una conexión equivalente:

```php
<?php

$servidor = "localhost";
$baseDatos = "tecnomarket";
$usuario = "usuario_web";
$password = "clave_prueba";

try {

    $conexion = new PDO(
        "mysql:host=$servidor;dbname=$baseDatos;charset=utf8mb4",
        $usuario,
        $password
    );

    $conexion->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

    echo "Conexión correcta mediante PDO.";

} catch (PDOException $error) {

    echo "Error al conectar con la base de datos.";

}

?>
```

En este caso:

- `new PDO()` establece la conexión.
- `setAttribute()` configura el comportamiento de la conexión.
- `PDO::ATTR_ERRMODE` indica cómo se gestionan los errores.
- `PDO::ERRMODE_EXCEPTION` permite que los errores generen excepciones.
- `catch` permite capturar esas excepciones.

Tanto MySQLi como PDO permiten integrar PHP con MariaDB. La elección depende de las necesidades de la aplicación y de las preferencias del desarrollador.

**Conclusión**

La integración entre PHP y MariaDB permite desarrollar aplicaciones web dinámicas que consultan y gestionan información almacenada en una base de datos.

Para conseguirlo, PHP utiliza extensiones como MySQLi y PDO, que proporcionan los mecanismos necesarios para establecer conexiones, enviar consultas SQL y procesar los resultados.

En los siguientes criterios del RA6 profundizaremos en la configuración de las conexiones, la creación de bases de datos y la gestión de su información.

### 10. Ejercicios de repaso

Los siguientes ejercicios sirven para practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Identificar los elementos de la integración**

Responde a las siguientes preguntas:

1. ¿Qué función desempeña PHP en la comunicación con MariaDB?
2. ¿Qué es MySQLi?
3. ¿Qué diferencia existe entre MySQLi y PDO?
4. ¿Qué información necesita PHP para establecer una conexión?
5. ¿Por qué el navegador no se comunica directamente con MariaDB?

**Ejercicio 2. Comprobar la integración en Ubuntu Server**

En el servidor Ubuntu de las prácticas:

1. Comprueba que MariaDB está funcionando.
2. Comprueba que PHP dispone de la extensión MySQLi.
3. Comprueba que Apache dispone de la extensión MySQLi.
4. Crea un archivo PHP que intente establecer una conexión con MariaDB.
5. Muestra un mensaje cuando la conexión sea correcta.
6. Ejecuta una consulta para obtener la versión de MariaDB.
7. Cierra la conexión.

**Ejercicio 3. Detectar errores de conexión**

Partiendo del archivo `conexion.php`, realiza las siguientes pruebas modificando temporalmente los datos de conexión:

1. Introduce una contraseña incorrecta.
2. Introduce un nombre de usuario inexistente.
3. Indica una base de datos que no exista.
4. Detén temporalmente el servicio MariaDB e intenta establecer la conexión.

Para cada prueba, identifica el error producido y explica cuál podría ser su causa.

-->