---
title: 🚀 Proyecto RA6 - Integración de una tienda informática online con PHP y MariaDB
---

### 1. Descripción del proyecto

Durante el RA5 hemos desarrollado TecnoMarket, una aplicación web de una tienda informática utilizando PHP, HTML y CSS.

La aplicación dispone de diferentes funcionalidades:

- Página principal.
- Catálogo de productos.
- Fichas individuales de productos.
- Carrito de compra.
- Registro e inicio de sesión.
- Perfiles de usuario.
- Panel de administración.
- Gestión de sesiones y roles.

Hasta ahora, los productos se almacenaban en el archivo `includes/productos.php`, mediante un array de PHP, y parte de la información de los usuarios se almacenaba en archivos.

En este RA6 vamos a evolucionar TecnoMarket para que utilice **MariaDB como sistema gestor de bases de datos**.

El objetivo final será disponer de una aplicación web capaz de almacenar, consultar, modificar y proteger la información mediante una base de datos relacional.

Trabajaremos con el entorno instalado en la UP1:

- Ubuntu Server.
- Apache.
- PHP.
- MariaDB.

### 2. Situación inicial y estructura del proyecto

Partimos de la aplicación TecnoMarket creada en el RA5.

La estructura inicial del proyecto es similar a la siguiente:

```text
tienda_informatica/
│
├── index.php
├── catalogo.php
├── producto.php
├── carrito.php
├── login.php
├── logout.php
├── perfil.php
│
├── includes/
│   ├── cabecera.php
│   ├── menu.php
│   ├── pie.php
│   ├── funciones.php
│   └── productos.php
│
├── admin/
│   └── panel.php
│
├── css/
│   └── estilos.css
│
└── datos/
    └── usuarios.json
```

Durante el RA6 iremos modificando esta estructura.

Al finalizar el proyecto, la información de los productos, categorías y usuarios estará almacenada en MariaDB.

Los archivos PHP se encargarán de consultar y actualizar la información de la base de datos.

La estructura final incorporará, entre otros, estos elementos:

```text
tienda_informatica/
│
├── index.php
├── catalogo.php
├── producto.php
├── carrito.php
├── login.php
├── logout.php
├── perfil.php
│
├── includes/
│   ├── cabecera.php
│   ├── menu.php
│   ├── pie.php
│   ├── funciones.php
│   └── conexion.php
│
├── admin/
│   ├── panel.php
│   ├── crear_producto.php
│   ├── modificar_producto.php
│   └── eliminar_producto.php
│
├── css/
│   └── estilos.css
│
└── instalar/
    ├── crear_base_datos.php
    └── crear_tablas.php
```

El archivo de conexión y los archivos de instalación se situarán fuera del directorio público de Apache cuando corresponda. La estructura anterior representa los archivos funcionales del proyecto, no obliga a que todos estén dentro del directorio público.

---

### 3. CE6.a) Identificación del sistema gestor de bases de datos

**Criterio:** Se han identificado los sistemas gestores de bases de datos más utilizados en el ámbito de las aplicaciones web.

#### Tarea 1. Selección del sistema gestor de bases de datos para TecnoMarket

Antes de comenzar a modificar la aplicación, debemos decidir qué sistema gestor de bases de datos utilizaremos.

En nuestro caso trabajaremos con MariaDB, que ya está instalado en Ubuntu Server.

Realiza las siguientes tareas:

1. Identifica qué es un sistema gestor de bases de datos (SGBD).
2. Investiga las características principales de MariaDB.
3. Identifica otros SGBD utilizados en aplicaciones web, como MySQL, PostgreSQL, SQLite y MongoDB.
4. Explica brevemente las diferencias entre los sistemas relacionales y los no relacionales.
5. Justifica por qué MariaDB es una opción adecuada para almacenar la información de TecnoMarket.

**Resultado esperado:**

Debes tener identificada la tecnología que utilizará TecnoMarket para almacenar su información y justificar su elección.

---

### 4. CE6.b) Integración del SGBD con el lenguaje de guiones

**Criterio:** Se ha comprobado la integración del sistema gestor de bases de datos con el lenguaje de guiones de servidor.

#### Tarea 2. Comprobación de la integración entre PHP y MariaDB

Antes de comenzar a utilizar la base de datos, debemos comprobar que PHP dispone de los componentes necesarios para comunicarse con MariaDB.

Realiza las siguientes tareas:

1. Comprueba que MariaDB está instalado y funcionando en Ubuntu Server.
2. Comprueba que PHP está instalado y funcionando correctamente.
3. Consulta los módulos de PHP instalados mediante:

```bash
php -m
```

4. Comprueba que está disponible la extensión MySQLi:

```bash
php -m | grep mysqli
```

5. Crea un archivo llamado `prueba_mariadb.php` en el directorio de TecnoMarket.
6. Utiliza PHP para establecer una conexión de prueba con MariaDB.
7. Ejecuta una consulta sencilla que permita obtener la versión del gestor:

```sql
SELECT VERSION();
```

8. Muestra en el navegador un mensaje indicando si la conexión y la consulta se han realizado correctamente.

**Resultado esperado:**

TecnoMarket debe poder ejecutar código PHP que se comunique con MariaDB.

Todavía no vamos a modificar el catálogo ni a almacenar productos en la base de datos. Solamente estamos comprobando que ambos sistemas pueden trabajar conjuntamente.

---

### 5. CE6.c) Configuración de la conexión con la base de datos

**Criterio:** Se ha configurado en el lenguaje de guiones la conexión para el acceso al sistema gestor de base de datos.

#### Tarea 3. Crear un archivo de conexión reutilizable

Ahora que hemos comprobado que PHP puede comunicarse con MariaDB, vamos a preparar una conexión que pueda utilizarse desde las diferentes páginas de TecnoMarket.

Realiza las siguientes tareas:

1. Crea un directorio privado fuera del directorio público de Apache:

```bash
sudo mkdir -p /var/www/privado_tecnomarket
```

2. Dentro de ese directorio, crea el archivo `conexion.php`.
3. Define las variables necesarias para establecer la conexión:

   - Servidor.
   - Usuario.
   - Contraseña.
   - Nombre de la base de datos.

4. Utiliza el constructor de MySQLi para establecer la conexión.
5. Comprueba si se ha producido algún error.
6. Configura el juego de caracteres `utf8mb4`.
7. Desde un archivo PHP de TecnoMarket, utiliza `require_once` para incorporar el archivo de conexión.
8. Comprueba que la conexión se puede reutilizar desde diferentes páginas.

En esta tarea todavía no es necesario que la base de datos `tecnomarket` contenga las tablas definitivas. Puedes realizar la comprobación utilizando una base de datos de prueba o una base de datos que ya exista.

**Resultado esperado:**

TecnoMarket dispondrá de un único archivo de configuración para conectarse a MariaDB, que podrá reutilizarse desde las diferentes páginas de la aplicación.

---

### 6. CE6.d) Creación de bases de datos y tablas mediante PHP

**Criterio:** Se han creado bases de datos y tablas en el gestor utilizando el lenguaje de guiones.

#### Tarea 4. Crear la base de datos de TecnoMarket

Vamos a preparar la estructura de almacenamiento definitiva de la aplicación.

La base de datos se llamará `tecnomarket`.

Para ello:

1. Crea un archivo `crear_base_datos.php` en un directorio de instalación privado.
2. Utiliza PHP y MySQLi para conectarte a MariaDB sin seleccionar una base de datos.
3. Ejecuta la instrucción SQL necesaria para crear `tecnomarket`.
4. Configura la base de datos para utilizar `utf8mb4`.
5. Comprueba si la operación se ha realizado correctamente.

La creación debe realizarse mediante PHP, no desde una herramienta gráfica.

#### Tarea 5. Crear las tablas de TecnoMarket

Una vez creada la base de datos, vamos a generar las tablas necesarias.

Crea un archivo `crear_tablas.php` que se conecte a `tecnomarket` y cree las siguientes tablas:

**Tabla `usuarios`**

| Campo | Tipo | Restricciones |
|---|---|---|
| id | INT | Clave primaria y autoincremental |
| nombre | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | NOT NULL y UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| rol | VARCHAR(20) | NOT NULL |

**Tabla `categorias`**

| Campo | Tipo | Restricciones |
|---|---|---|
| id | INT | Clave primaria y autoincremental |
| nombre | VARCHAR(100) | NOT NULL |

**Tabla `productos`**

| Campo | Tipo | Restricciones |
|---|---|---|
| id | INT | Clave primaria y autoincremental |
| nombre | VARCHAR(100) | NOT NULL |
| descripcion | TEXT | — |
| precio | DECIMAL(10,2) | NOT NULL |
| stock | INT | DEFAULT 0 |
| categoria_id | INT | Clave externa a `categorias.id` |

Ten en cuenta que:

- Debes utilizar `CREATE TABLE`.
- Debes definir las claves primarias.
- Debes establecer la relación entre productos y categorías.
- Debes utilizar `IF NOT EXISTS`.
- Debes utilizar InnoDB para permitir las relaciones mediante claves externas.
- Debes crear primero `categorias` y después `productos`.

Finalmente, accede a MariaDB y comprueba que las tres tablas se han creado correctamente.

**Resultado esperado:**

TecnoMarket dispondrá de una base de datos relacional con las tablas necesarias para almacenar usuarios, categorías y productos.

---

### 7. CE6.e) Obtención y actualización de la información

**Criterio:** Se ha obtenido y actualizado la información almacenada en bases de datos.

#### Tarea 6. Incorporar los productos de TecnoMarket a MariaDB

Hasta ahora, los productos estaban almacenados en el archivo `includes/productos.php`, mediante un array de PHP.

Vamos a trasladar esa información a la tabla `productos`.

Utiliza los seis productos que ya teníamos en el proyecto:

| Producto | Precio | Stock |
|---|---:|---:|
| Ordenador portátil HP | 699,99 € | 10 |
| Ordenador de sobremesa | 849,99 € | 5 |
| Teclado mecánico RGB | 59,99 € | 12 |
| Ratón inalámbrico Logitech | 24,99 € | 20 |
| Monitor Samsung 27" | 179,99 € | 8 |
| Disco SSD Kingston 1 TB | 89,99 € | 15 |

Realiza las siguientes tareas:

1. Introduce en `categorias` las categorías necesarias para clasificar los productos.
2. Introduce los seis productos en la tabla `productos`.
3. Asigna a cada producto su categoría correspondiente.
4. Comprueba desde MariaDB que todos los registros se han almacenado correctamente.

#### Tarea 7. Mostrar el catálogo desde MariaDB

Vamos a modificar `catalogo.php` para que deje de utilizar el array de `includes/productos.php`.

Realiza las siguientes tareas:

1. Incorpora el archivo de conexión mediante `require_once`.
2. Ejecuta una consulta SQL para recuperar los productos almacenados en MariaDB.
3. Recupera los resultados utilizando `fetch_assoc()`.
4. Utiliza la estructura de control `while` para recorrer los productos.
5. Muestra el nombre, la descripción, el precio y el stock de cada producto.
6. Mantén el diseño visual que ya tenía el catálogo en el RA5.

El catálogo debe obtener los datos directamente de MariaDB.

#### Tarea 8. Consultar la información de un producto

Modifica `producto.php` para que obtenga la información del producto seleccionado desde MariaDB.

Realiza las siguientes tareas:

1. Recupera el identificador del producto solicitado.
2. Utiliza una consulta preparada para buscar el producto por su identificador.
3. Recupera sus datos desde MariaDB.
4. Muestra su nombre, descripción, precio y stock.
5. Comprueba qué sucede cuando se solicita un identificador que no corresponde a ningún producto.

#### Tarea 9. Gestionar los productos desde el panel de administración

Vamos a ampliar `admin/panel.php` para que permita gestionar la información almacenada en MariaDB.

Crea los siguientes archivos:

**`admin/crear_producto.php`**

Debe permitir insertar un nuevo producto indicando:

- Nombre.
- Descripción.
- Precio.
- Stock.
- Categoría.

**`admin/modificar_producto.php`**

Debe permitir modificar los datos de un producto existente, identificado mediante su `id`.

**`admin/eliminar_producto.php`**

Debe permitir eliminar un producto seleccionado mediante su identificador.

Utiliza consultas preparadas de MySQLi para insertar, modificar y eliminar información.

Mantén el diseño y la organización de TecnoMarket desarrollados en el RA5.

**Resultado esperado:**

El catálogo y las fichas de productos deben consultar la información desde MariaDB. Además, el panel de administración debe permitir insertar, modificar y eliminar productos.

---

### 8. CE6.f) Seguridad en el acceso de los usuarios

**Criterio:** Se han aplicado criterios de seguridad en el acceso de los usuarios.

#### Tarea 10. Crear usuarios y asignar privilegios en MariaDB

Hasta ahora hemos utilizado una cuenta para realizar las pruebas de conexión. Vamos a configurar una cuenta específica para TecnoMarket.

Accede a MariaDB y realiza las siguientes operaciones:

1. Crea un usuario llamado `tecnomarket_web` que solamente pueda conectarse desde `localhost`.
2. Asígnale una contraseña segura.
3. Concédele únicamente los permisos necesarios para que la aplicación pueda consultar, insertar, modificar y eliminar registros de `tecnomarket`.
4. Comprueba los privilegios asignados mediante `SHOW GRANTS`.
5. Modifica el archivo de conexión para utilizar este nuevo usuario.
6. Comprueba que TecnoMarket sigue funcionando correctamente.

No utilices el usuario `root` de MariaDB desde la aplicación web.

#### Tarea 11. Proteger las credenciales de conexión

Revisa el archivo `conexion.php` y comprueba que:

1. Está situado fuera del directorio público de Apache.
2. Contiene las credenciales de acceso a MariaDB.
3. Tiene permisos adecuados para que Apache pueda leerlo.
4. No puede consultarse directamente desde un navegador.
5. No se encuentra publicado en un repositorio público con sus contraseñas reales.

#### Tarea 12. Proteger las operaciones de administración

En el RA5 ya hemos creado un sistema de autenticación y roles para TecnoMarket.

Ahora debemos comprobar que ese sistema también protege las operaciones que modifican la base de datos.

Realiza las siguientes tareas:

1. Comprueba que únicamente los usuarios autenticados pueden acceder a `admin/panel.php`.
2. Comprueba que únicamente los administradores pueden crear productos.
3. Comprueba que únicamente los administradores pueden modificar productos.
4. Comprueba que únicamente los administradores pueden eliminar productos.
5. Verifica que un cliente no puede acceder a estas páginas escribiendo directamente su dirección en el navegador.
6. Comprueba que las consultas que reciben datos externos utilizan parámetros preparados.
7. Verifica que las contraseñas de los usuarios se almacenan mediante `password_hash()` y se comprueban mediante `password_verify()`.

**Resultado esperado:**

La aplicación debe controlar tanto el acceso a MariaDB como los permisos de los usuarios dentro de TecnoMarket. Un cliente no debe poder realizar operaciones reservadas a los administradores.

---

### 9. CE6.g) Verificación del funcionamiento y rendimiento

**Criterio:** Se ha verificado el funcionamiento y el rendimiento del sistema.

#### Tarea 13. Comprobar el funcionamiento de TecnoMarket

Una vez integrada la base de datos, debemos comprobar que todas las funcionalidades siguen funcionando correctamente.

Realiza las siguientes comprobaciones:

1. Comprueba que Apache y MariaDB están activos.
2. Accede a la página principal de TecnoMarket.
3. Comprueba que el catálogo muestra los productos almacenados en MariaDB.
4. Accede a diferentes fichas de productos.
5. Comprueba que los precios y las existencias coinciden con los almacenados en la base de datos.
6. Inicia sesión con un usuario registrado.
7. Comprueba que los clientes pueden acceder a sus funcionalidades.
8. Comprueba que los administradores pueden acceder al panel de administración.
9. Crea un producto nuevo y verifica que aparece en el catálogo.
10. Modifica su precio y stock y comprueba que los cambios se reflejan.
11. Elimina el producto y verifica que deja de aparecer.

#### Tarea 14. Analizar el rendimiento de TecnoMarket

Vamos a realizar algunas pruebas para comprobar cómo responde la aplicación.

Desde Ubuntu Server:

1. Utiliza `curl` para medir el tiempo de respuesta de la página principal.
2. Mide el tiempo de respuesta del catálogo.
3. Compara los tiempos obtenidos.
4. Utiliza `top` para observar el consumo de CPU y memoria.
5. Utiliza `free -h` para consultar la memoria disponible.
6. Ejecuta una consulta de productos utilizando `EXPLAIN`.
7. Analiza si la consulta utiliza algún índice.
8. Realiza una prueba de carga sobre la página principal utilizando ApacheBench:

```bash
ab -n 100 -c 10 http://localhost/
```

9. Observa el número de peticiones completadas, el tiempo total y las peticiones por segundo.

#### Tarea 15. Proponer mejoras

Después de realizar las pruebas anteriores, identifica posibles mejoras para TecnoMarket.

Por ejemplo:

- Crear índices en campos utilizados frecuentemente en búsquedas.
- Evitar consultas que recuperen información innecesaria.
- Optimizar las consultas SQL.
- Comprobar que Apache y MariaDB disponen de recursos suficientes.
- Reducir el número de consultas repetidas.
- Revisar los registros de errores.

Realiza alguna mejora y repite las pruebas correspondientes para comprobar si el rendimiento ha mejorado.

**Resultado esperado:**

TecnoMarket debe funcionar correctamente utilizando MariaDB y ofrecer tiempos de respuesta adecuados. Debemos ser capaces de detectar posibles errores y proponer mejoras justificadas.

---

### 10. Resultado final del proyecto

Al finalizar el RA6, TecnoMarket habrá evolucionado desde una aplicación que almacenaba parte de su información en archivos y variables PHP hasta una aplicación web conectada a una base de datos relacional.

La aplicación deberá disponer de las siguientes características:

- MariaDB instalado y funcionando en Ubuntu Server.
- Conexión entre PHP y MariaDB correctamente configurada.
- Base de datos `tecnomarket`.
- Tablas `usuarios`, `categorias` y `productos`.
- Catálogo de productos conectado a MariaDB.
- Fichas individuales que recuperan información de la base de datos.
- Panel de administración capaz de insertar, modificar y eliminar productos.
- Usuarios de MariaDB con privilegios limitados.
- Credenciales de conexión protegidas.
- Acceso a las operaciones administrativas restringido por roles.
- Consultas preparadas para trabajar con datos externos.
- Comprobaciones de funcionamiento y rendimiento realizadas.

La finalidad es que el alumnado comprenda cómo una aplicación web desarrollada en PHP puede utilizar MariaDB para almacenar y gestionar información de forma segura y eficiente.