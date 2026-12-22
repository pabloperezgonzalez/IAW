---
title: 🔀 UP6.7. Verificación, pruebas y optimización del acceso a bases de datos - CE6.g)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| g) Se ha verificado el funcionamiento y el rendimiento del sistema. | Práctico | 10% |

### 1. Introducción

<!-- 


# RA6. Desarrollo de aplicaciones web con acceso a bases de datos

## CE6.g) Se ha verificado el funcionamiento y el rendimiento del sistema

### 1. Introducción a la verificación y el rendimiento

Una aplicación web que utiliza una base de datos no solo debe funcionar correctamente, sino que también debe ofrecer un rendimiento adecuado.

Cuando un usuario accede a una aplicación como TecnoMarket, se producen diferentes operaciones:

1. El navegador solicita una página web.
2. Apache recibe la petición HTTP.
3. PHP ejecuta el código correspondiente.
4. PHP realiza consultas a MariaDB si necesita acceder a información.
5. MariaDB procesa las consultas y devuelve los resultados.
6. PHP genera la respuesta y Apache la envía al navegador.

Todos estos componentes influyen en el funcionamiento y el rendimiento de la aplicación.

Por tanto, debemos comprobar que:

- Apache está activo y responde a las peticiones.
- PHP ejecuta correctamente los archivos.
- MariaDB está funcionando y permite realizar consultas.
- Las conexiones entre PHP y MariaDB se realizan correctamente.
- Las consultas SQL devuelven resultados adecuados.
- Los tiempos de respuesta son aceptables.
- El servidor dispone de recursos suficientes.

Trabajaremos con el entorno instalado en la UP1:

- Ubuntu Server.
- Apache como servidor web.
- PHP como lenguaje de programación del servidor.
- MariaDB como sistema gestor de bases de datos.

### 2. Comprobar el funcionamiento de los servicios

El primer paso consiste en verificar que los servicios necesarios para ejecutar la aplicación están funcionando correctamente.

En Ubuntu Server podemos consultar el estado de Apache mediante:

```bash
sudo systemctl status apache2
```

Si el servicio está funcionando correctamente, aparecerá como `active (running)`.

También podemos comprobar MariaDB:

```bash
sudo systemctl status mariadb
```

Para consultar el estado de PHP debemos tener en cuenta que PHP no funciona necesariamente como un servicio independiente. En este entorno, Apache puede ejecutar PHP mediante el módulo correspondiente o mediante PHP-FPM.

Podemos comprobar la versión instalada:

```bash
php -v
```

Para consultar los módulos de PHP disponibles:

```bash
php -m
```

También podemos comprobar la configuración de Apache:

```bash
sudo apache2ctl configtest
```

Si la configuración es correcta, obtendremos:

```text
Syntax OK
```

Para reiniciar un servicio cuando sea necesario:

```bash
sudo systemctl restart apache2
```

```bash
sudo systemctl restart mariadb
```

No debemos reiniciar servicios sin motivo. Antes de hacerlo conviene consultar los registros para identificar el problema.

### 3. Verificar la conectividad entre Apache, PHP y MariaDB

Aunque Apache y MariaDB estén activos, todavía debemos comprobar que PHP puede conectarse correctamente al gestor de bases de datos.

Podemos crear un archivo llamado `prueba_sistema.php` dentro del directorio público de nuestra aplicación:

```php
<?php

echo "<h1>Prueba del sistema</h1>";

// Comprobamos la ejecución de PHP.
echo "<p>PHP funciona correctamente.</p>";

// Comprobamos la conexión con MariaDB.
$conexion = new mysqli(
    "localhost",
    "usuario_web",
    "ClaveSegura123!",
    "tecnomarket"
);

if ($conexion->connect_error) {
    die("<p>Error de conexión con MariaDB.</p>");
}

echo "<p>Conexión con MariaDB correcta.</p>";

// Comprobamos que podemos ejecutar una consulta.
$resultado = $conexion->query("SELECT VERSION() AS version");

if ($resultado) {

    $fila = $resultado->fetch_assoc();

    echo "<p>Versión de MariaDB: ";
    echo htmlspecialchars($fila["version"]);
    echo "</p>";

}

$conexion->close();

?>
```

Accedemos desde un navegador a la dirección correspondiente:

```text
http://IP_DEL_SERVIDOR/prueba_sistema.php
```

Si todo funciona correctamente, aparecerán los mensajes indicando que PHP se ejecuta y que la conexión con MariaDB se ha establecido.

Esta prueba permite comprobar tres aspectos:

- Apache puede servir archivos PHP.
- PHP se ejecuta correctamente.
- PHP puede conectarse a MariaDB y realizar consultas.

**Importante:** este archivo es únicamente una herramienta de comprobación. Una vez finalizadas las pruebas, debemos eliminarlo o restringir su acceso, ya que no conviene dejar páginas de diagnóstico disponibles públicamente.

### 4. Consultar los registros de Apache, PHP y MariaDB

Cuando una aplicación falla o funciona lentamente, los registros del sistema permiten identificar posibles problemas.

Los registros (*logs*) almacenan información sobre los acontecimientos que se producen en los servicios.

**Registros de Apache**

En Ubuntu Server podemos consultar los errores de Apache:

```bash
sudo tail -f /var/log/apache2/error.log
```

Este archivo permite detectar errores como:

- Problemas al ejecutar archivos PHP.
- Errores de permisos.
- Archivos que no se encuentran.
- Problemas de configuración.

También podemos consultar las peticiones recibidas por Apache:

```bash
sudo tail -f /var/log/apache2/access.log
```

Este registro muestra información sobre las peticiones HTTP realizadas por los clientes.

**Registros de MariaDB**

Podemos consultar los mensajes del servicio mediante:

```bash
sudo journalctl -u mariadb
```

Para consultar los últimos mensajes:

```bash
sudo journalctl -u mariadb -n 50
```

También podemos consultar los registros de Apache y MariaDB utilizando `journalctl` cuando corresponda.

**Registros de PHP**

Los errores de PHP pueden aparecer en el registro de errores de Apache o en el archivo configurado mediante `error_log`, dependiendo de cómo esté instalado y configurado PHP.

Los registros son especialmente útiles para detectar errores que no aparecen directamente en el navegador.

### 5. Medir el tiempo de respuesta de una aplicación web

El tiempo de respuesta es el tiempo que transcurre desde que un cliente realiza una petición hasta que recibe la respuesta del servidor.

Es uno de los indicadores más importantes para evaluar el rendimiento de una aplicación web.

Podemos realizar una primera comprobación desde Ubuntu Server utilizando `curl`:

```bash
curl -o /dev/null -s -w "Tiempo total: %{time_total} segundos\n" http://localhost/
```

Este comando realiza una petición HTTP y muestra el tiempo total empleado.

También podemos consultar otros datos:

```bash
curl -o /dev/null -s -w "Tiempo de conexión: %{time_connect} segundos\nTiempo hasta el primer byte: %{time_starttransfer} segundos\nTiempo total: %{time_total} segundos\n" http://localhost/
```

Los valores más importantes son:

| Indicador | Significado |
|---|---|
| `time_connect` | Tiempo necesario para establecer la conexión TCP. |
| `time_starttransfer` | Tiempo hasta recibir el primer byte de respuesta. |
| `time_total` | Tiempo total de la petición. |

Podemos utilizar estas mediciones para comparar diferentes páginas de TecnoMarket.

Por ejemplo:

- La página principal.
- El catálogo de productos.
- La ficha de un producto.
- Una página que realiza varias consultas a MariaDB.

Es recomendable realizar varias mediciones y comparar los resultados, ya que una única prueba puede verse afectada por factores puntuales como la carga del servidor o la red.

### 6. Comprobar el rendimiento de Ubuntu Server

El rendimiento de una aplicación web también depende de los recursos disponibles en el servidor.

Los principales recursos que debemos supervisar son:

- CPU: capacidad de procesamiento.
- Memoria RAM: memoria utilizada por los procesos.
- Disco: espacio disponible y actividad de lectura y escritura.
- Red: tráfico de datos recibido y enviado.

**Consultar el uso de CPU y memoria**

Podemos utilizar:

```bash
top
```

Este comando muestra los procesos activos y el consumo de recursos.

También podemos utilizar:

```bash
free -h
```

Permite consultar la memoria RAM y el espacio de intercambio (*swap*) utilizado.

**Consultar el espacio del disco**

```bash
df -h
```

Muestra el espacio utilizado y disponible en los sistemas de archivos.

**Consultar el tamaño de un directorio**

```bash
du -sh /var/www/html
```

Permite conocer el espacio ocupado por el directorio indicado.

**Consultar procesos concretos**

```bash
ps aux | grep apache2
```

```bash
ps aux | grep mariadb
```

Estos comandos permiten localizar los procesos relacionados con Apache y MariaDB.

Si el servidor utiliza demasiada CPU o memoria, puede que las peticiones tarden más en responder o que algunos servicios dejen de funcionar correctamente.

### 7. Analizar y optimizar las consultas SQL

Las consultas SQL influyen directamente en el rendimiento de una aplicación web.

Una consulta mal diseñada puede tardar demasiado tiempo, especialmente cuando una tabla contiene miles o millones de registros.

Por ejemplo, en TecnoMarket podemos consultar todos los productos:

```sql
SELECT * FROM productos;
```

Sin embargo, si únicamente necesitamos mostrar el nombre y el precio, es mejor seleccionar esos campos:

```sql
SELECT nombre, precio
FROM productos;
```

De esta forma evitamos recuperar información que no necesitamos.

**Utilizar índices**

Un índice permite localizar registros de una tabla de forma más eficiente, especialmente cuando se realizan búsquedas frecuentes sobre determinados campos.

Por ejemplo:

```sql
CREATE INDEX idx_nombre
ON productos(nombre);
```

Este índice puede ayudar a mejorar consultas que buscan productos por su nombre:

```sql
SELECT *
FROM productos
WHERE nombre = 'Monitor Samsung';
```

Los índices también tienen inconvenientes:

- Ocupan espacio en disco.
- Pueden aumentar el tiempo necesario para insertar registros.
- Pueden ralentizar determinadas operaciones de actualización y eliminación.

Por tanto, debemos crear índices en campos que realmente se utilicen para buscar, ordenar o relacionar información.

**Analizar una consulta con EXPLAIN**

MariaDB permite estudiar cómo se ejecutará una consulta mediante `EXPLAIN`.

```sql
EXPLAIN
SELECT *
FROM productos
WHERE nombre = 'Monitor Samsung';
```

Esta instrucción muestra información sobre cómo MariaDB tiene previsto acceder a los datos.

Entre otros aspectos, permite observar:

- La tabla que se consulta.
- El tipo de acceso utilizado.
- Los índices que se podrían utilizar.
- Una estimación del número de registros examinados.

Si una consulta examina demasiados registros, puede ser necesario revisar su estructura o crear un índice adecuado.

### 8. Detectar consultas lentas y supervisar MariaDB

MariaDB dispone de herramientas que permiten identificar consultas que tardan demasiado tiempo.

Una de ellas es el **registro de consultas lentas** (*slow query log*).

Este registro permite almacenar las consultas que superan un tiempo determinado de ejecución.

Podemos consultar algunas variables de configuración desde MariaDB:

```sql
SHOW VARIABLES LIKE 'slow_query_log';
```

Para consultar el tiempo mínimo que se considera una consulta lenta:

```sql
SHOW VARIABLES LIKE 'long_query_time';
```

También podemos consultar el número de consultas lentas registradas:

```sql
SHOW GLOBAL STATUS LIKE 'Slow_queries';
```

En una instalación que permita modificar estas variables dinámicamente, podemos activar temporalmente el registro de consultas lentas:

```sql
SET GLOBAL slow_query_log = 'ON';
```

Y establecer, por ejemplo, un segundo como límite:

```sql
SET GLOBAL long_query_time = 1;
```

La configuración y la ubicación del archivo de registro dependen de la instalación de MariaDB.

**Consultar el estado general de MariaDB**

Podemos utilizar:

```sql
SHOW GLOBAL STATUS;
```

Esta instrucción muestra numerosos indicadores del funcionamiento del gestor.

También podemos consultar el número de conexiones:

```sql
SHOW GLOBAL STATUS LIKE 'Threads_connected';
```

Y el número máximo de conexiones simultáneas configurado:

```sql
SHOW VARIABLES LIKE 'max_connections';
```

Estos datos ayudan a detectar situaciones en las que MariaDB recibe demasiadas conexiones o necesita ajustes de configuración.

### 9. Pruebas de carga, disponibilidad y mejora del rendimiento

Una aplicación puede funcionar correctamente cuando accede un único usuario, pero presentar problemas cuando muchos usuarios acceden simultáneamente.

Por eso es importante realizar pruebas de carga.

Una prueba de carga consiste en generar peticiones de forma controlada para comprobar cómo responde el servidor ante diferentes niveles de actividad.

En Ubuntu Server podemos utilizar herramientas como ApacheBench (`ab`).

Si no está instalada, podemos instalarla mediante:

```bash
sudo apt install apache2-utils
```

Por ejemplo, para realizar 100 peticiones con 10 solicitudes simultáneas:

```bash
ab -n 100 -c 10 http://localhost/
```

Los parámetros son:

- `-n 100`: número total de peticiones.
- `-c 10`: número de peticiones simultáneas.

Entre los resultados podemos encontrar:

- Peticiones completadas.
- Peticiones fallidas.
- Tiempo total de la prueba.
- Peticiones por segundo.
- Tiempo medio por petición.

No debemos realizar pruebas de carga contra servidores ajenos o sistemas de producción sin autorización.

**Comprobar la disponibilidad**

La disponibilidad indica si un servicio está operativo y puede atender peticiones.

Podemos comprobar si Apache responde mediante:

```bash
curl -I http://localhost/
```

El servidor devolverá una respuesta HTTP. Por ejemplo, el código `200` indica que la petición se ha atendido correctamente.

Otros códigos pueden indicar problemas:

| Código | Significado |
|---|---|
| `200` | Petición correcta. |
| `301` | Redirección permanente. |
| `403` | Acceso prohibido. |
| `404` | Recurso no encontrado. |
| `500` | Error interno del servidor. |
| `503` | Servicio no disponible. |

**Medidas para mejorar el rendimiento**

Si detectamos problemas, podemos aplicar diferentes mejoras:

- Optimizar las consultas SQL.
- Crear índices adecuados.
- Evitar recuperar información innecesaria.
- Reducir el tamaño de las imágenes.
- Evitar ejecutar consultas repetidas sin necesidad.
- Configurar correctamente Apache y PHP.
- Comprobar que el servidor dispone de suficiente memoria y CPU.
- Mantener actualizados los servicios.

Después de aplicar una mejora debemos repetir las pruebas para comprobar si realmente ha producido resultados positivos.

### 10. Ejercicios de repaso

Los siguientes ejercicios permiten practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Comprobar el funcionamiento del sistema**

Desde Ubuntu Server, realiza las siguientes comprobaciones:

1. Consulta el estado de Apache y MariaDB mediante `systemctl`.
2. Comprueba la versión de PHP.
3. Comprueba que Apache ejecuta archivos PHP.
4. Crea un archivo PHP que se conecte a MariaDB y ejecute `SELECT VERSION()`.
5. Consulta los registros de errores de Apache.
6. Comprueba que la página principal de TecnoMarket responde correctamente utilizando `curl`.

**Ejercicio 2. Analizar y mejorar consultas SQL**

Utilizando la base de datos `tecnomarket`:

1. Ejecuta una consulta que muestre todos los productos.
2. Ejecuta otra que muestre únicamente el nombre y el precio.
3. Analiza una consulta que busque productos por nombre utilizando `EXPLAIN`.
4. Crea un índice sobre el campo `nombre`.
5. Vuelve a ejecutar `EXPLAIN` y compara los resultados.
6. Explica por qué los índices pueden mejorar las consultas, pero también tener inconvenientes.

**Ejercicio 3. Evaluar el rendimiento de TecnoMarket**

Desde Ubuntu Server:

1. Utiliza `curl` para medir el tiempo de respuesta de la página principal y del catálogo.
2. Consulta el consumo de CPU y memoria mediante `top` y `free -h`.
3. Realiza una prueba de carga con ApacheBench utilizando 100 peticiones y 10 solicitudes simultáneas.
4. Identifica los principales indicadores obtenidos.
5. Propón dos mejoras que podrían aumentar el rendimiento de la aplicación y explica cómo comprobarías si han funcionado.

-->