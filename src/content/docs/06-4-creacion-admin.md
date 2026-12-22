---
title: 🔀 UP6.4. Creación y administración de bases de datos y tablas con PHP - CE6.d)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| d) Se han creado bases de datos y tablas en el gestor utilizando el lenguaje de guiones. | Práctico | 15% |

### 1. Introducción

<!-- 


# RA6. Desarrollo de aplicaciones web con acceso a bases de datos

## CE6.d) Se han creado bases de datos y tablas en el gestor utilizando el lenguaje de guiones

### 1. Introducción a la creación de bases de datos desde PHP

En los criterios anteriores hemos aprendido a integrar PHP con MariaDB y a configurar la conexión entre ambos sistemas.

Ahora vamos a dar un paso más: utilizaremos PHP para **crear bases de datos y tablas directamente en MariaDB mediante instrucciones SQL**.

Aunque podemos crear bases de datos y tablas desde la consola de MariaDB, en este criterio aprenderemos a ejecutar esas instrucciones desde un archivo PHP.

Esto permite que una aplicación web pueda realizar tareas de configuración y preparación de su estructura de datos de forma automatizada.

Para trabajar utilizaremos el entorno instalado en la UP1:

- Ubuntu Server.
- Servidor web Apache.
- PHP.
- Sistema gestor de bases de datos MariaDB.

Utilizaremos MySQLi para ejecutar las instrucciones SQL desde PHP.

### 2. Crear una base de datos mediante SQL

Una base de datos es un conjunto organizado de información que se almacena en un sistema gestor de bases de datos.

En MariaDB podemos crear una base de datos utilizando la instrucción SQL `CREATE DATABASE`.

Su sintaxis básica es:

```sql
CREATE DATABASE nombre_base_datos;
```

Por ejemplo, para crear una base de datos llamada `tecnomarket`:

```sql
CREATE DATABASE tecnomarket;
```

También podemos indicar el juego de caracteres y la forma de comparar y ordenar los textos:

```sql
CREATE DATABASE tecnomarket
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

- `CHARACTER SET utf8mb4`: permite almacenar caracteres Unicode, como tildes, eñes y otros símbolos.
- `COLLATE utf8mb4_unicode_ci`: establece las reglas de comparación y ordenación de los textos.

Para evitar errores si la base de datos ya existe, podemos utilizar:

```sql
CREATE DATABASE IF NOT EXISTS tecnomarket;
```

La cláusula `IF NOT EXISTS` hace que MariaDB no intente crear de nuevo una base de datos que ya existe.

### 3. Crear tablas y definir sus campos

Una tabla permite almacenar información organizada en filas y columnas.

Para crear una tabla utilizamos la instrucción SQL `CREATE TABLE`.

Su sintaxis general es:

```sql
CREATE TABLE nombre_tabla (
    campo1 tipo_dato,
    campo2 tipo_dato,
    campo3 tipo_dato
);
```

Por ejemplo, podemos crear una tabla llamada `productos`:

```sql
CREATE TABLE productos (
    id INT,
    nombre VARCHAR(100),
    descripcion TEXT,
    precio DECIMAL(10,2),
    stock INT
);
```

En esta tabla almacenaremos información de los productos de una tienda informática.

Los tipos de datos indican qué clase de información puede guardar cada campo.

| Tipo de dato | Utilidad | Ejemplo |
|---|---|---|
| `INT` | Números enteros | 15 |
| `VARCHAR(n)` | Textos de longitud limitada | Teclado |
| `TEXT` | Textos largos | Descripción del producto |
| `DECIMAL(10,2)` | Números decimales exactos | 699.99 |
| `DATE` | Fechas | 2026-12-22 |
| `DATETIME` | Fecha y hora | 2026-12-22 10:30:00 |
| `BOOLEAN` | Valores verdadero o falso | 1 o 0 |

Es importante seleccionar correctamente los tipos de datos para evitar almacenar información de forma inadecuada.

### 4. Definir claves primarias y restricciones

Al crear una tabla debemos establecer cómo se identificarán sus registros y qué condiciones deben cumplir los datos.

Para ello utilizamos las restricciones.

**Clave primaria (`PRIMARY KEY`)**

Identifica de forma única cada registro de una tabla. No puede repetirse ni contener valores nulos.

Por ejemplo:

```sql
CREATE TABLE productos (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    precio DECIMAL(10,2)
);
```

**AUTO_INCREMENT**

Permite que MariaDB genere automáticamente un número para identificar cada registro.

```sql
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    precio DECIMAL(10,2)
);
```

Así no necesitamos indicar manualmente el identificador de cada producto.

**NOT NULL**

Obliga a que un campo tenga un valor:

```sql
nombre VARCHAR(100) NOT NULL
```

**UNIQUE**

Impide que se repitan los valores de un campo:

```sql
email VARCHAR(150) UNIQUE
```

**DEFAULT**

Establece un valor predeterminado cuando no se proporciona otro:

```sql
stock INT DEFAULT 0
```

Estas restricciones permiten definir las condiciones que deben cumplir los datos almacenados en las tablas.

### 5. Crear relaciones entre tablas mediante claves externas

En una base de datos relacional podemos conectar diferentes tablas mediante claves.

Una clave externa (`FOREIGN KEY`) permite relacionar un campo de una tabla con la clave primaria de otra.

Por ejemplo, podemos crear una tabla `categorias`:

```sql
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);
```

Después, podemos crear la tabla `productos` incluyendo una referencia a la categoría:

```sql
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    categoria_id INT,
    FOREIGN KEY (categoria_id)
        REFERENCES categorias(id)
);
```

En este ejemplo:

- Cada categoría tiene un identificador propio.
- Cada producto puede estar asociado a una categoría.
- El campo `categoria_id` de `productos` referencia al campo `id` de `categorias`.

La clave externa permite mantener la integridad referencial, evitando que se asignen a los productos categorías que no existen.

Para utilizar claves externas, las tablas deben utilizar un motor de almacenamiento que las admita, como InnoDB.

### 6. Crear bases de datos y tablas desde PHP

Hasta ahora hemos visto cómo crear bases de datos y tablas utilizando directamente instrucciones SQL.

Ahora ejecutaremos esas instrucciones desde PHP.

Para ello, utilizaremos el método `query()` de MySQLi.

Por ejemplo, crea un archivo llamado `crear_base_datos.php`:

```php
<?php

$servidor = "localhost";
$usuario = "usuario_web";
$password = "ClaveSegura123!";

// Conectamos con MariaDB sin seleccionar una base de datos.
$conexion = new mysqli(
    $servidor,
    $usuario,
    $password
);

if ($conexion->connect_error) {
    die("Error de conexión con MariaDB.");
}

// Creamos la base de datos.
$sql = "CREATE DATABASE IF NOT EXISTS tecnomarket
        CHARACTER SET utf8mb4
        COLLATE utf8mb4_unicode_ci";

if ($conexion->query($sql) === TRUE) {
    echo "Base de datos creada correctamente.";
} else {
    echo "Error al crear la base de datos.";
}

$conexion->close();

?>
```

Observa que en este caso no indicamos el nombre de una base de datos al establecer la conexión.

Esto es necesario porque queremos crear una base de datos que todavía puede no existir.

El método `query()` ejecuta la instrucción SQL almacenada en `$sql`.

Si la operación se realiza correctamente, el método devuelve `TRUE`.

**Importante:** el usuario de MariaDB utilizado por PHP debe disponer de permisos para crear bases de datos. En un entorno real es preferible que estas tareas de instalación se realicen mediante una cuenta administrativa controlada y no desde una página pública.

### 7. Seleccionar una base de datos y crear tablas desde PHP

Una vez creada la base de datos, podemos conectarnos a ella y crear sus tablas.

Vamos a crear un archivo llamado `crear_tablas.php`:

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
    die("Error de conexión con MariaDB.");
}

$conexion->set_charset("utf8mb4");

// Creamos la tabla de categorías.
$sqlCategorias = "CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
) ENGINE=InnoDB";

// Creamos la tabla de productos.
$sqlProductos = "CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    categoria_id INT,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
) ENGINE=InnoDB";

if ($conexion->query($sqlCategorias) === TRUE) {
    echo "Tabla categorias creada correctamente.<br>";
} else {
    echo "Error al crear categorias.<br>";
}

if ($conexion->query($sqlProductos) === TRUE) {
    echo "Tabla productos creada correctamente.<br>";
} else {
    echo "Error al crear productos.<br>";
}

$conexion->close();

?>
```

En este ejemplo hemos creado dos tablas relacionadas.

Observa algunos detalles:

- Primero creamos `categorias`.
- Después creamos `productos`, que necesita que exista la tabla anterior.
- `AUTO_INCREMENT` genera los identificadores automáticamente.
- `PRIMARY KEY` establece la clave primaria.
- `FOREIGN KEY` establece la relación entre las tablas.
- `IF NOT EXISTS` evita intentar crear de nuevo una tabla existente.
- `ENGINE=InnoDB` permite utilizar claves externas.

El orden de creación es importante cuando existen relaciones entre tablas.

### 8. Comprobar la creación de bases de datos y tablas

Después de ejecutar los archivos PHP, debemos comprobar que las operaciones se han realizado correctamente.

Podemos hacerlo desde la consola de MariaDB.

Accede al gestor:

```bash
sudo mariadb
```

Para consultar las bases de datos disponibles:

```sql
SHOW DATABASES;
```

Seleccionamos nuestra base de datos:

```sql
USE tecnomarket;
```

Para mostrar las tablas existentes:

```sql
SHOW TABLES;
```

Podemos consultar la estructura de una tabla mediante:

```sql
DESCRIBE productos;
```

También podemos consultar la instrucción utilizada para crear una tabla:

```sql
SHOW CREATE TABLE productos;
```

Estas instrucciones permiten verificar:

- Que la base de datos existe.
- Que las tablas se han creado.
- Que los campos tienen los tipos de datos adecuados.
- Que se han definido correctamente las claves primarias y externas.

También podemos realizar estas comprobaciones desde herramientas gráficas de administración, aunque en este criterio nos centraremos en la creación mediante PHP y SQL.

### 9. Buenas prácticas y precauciones

Cuando creamos bases de datos y tablas desde PHP debemos tener en cuenta varias recomendaciones.

**1. Utilizar nombres descriptivos**

Los nombres de las bases de datos, tablas y campos deben permitir identificar fácilmente la información que almacenan.

Por ejemplo, `productos` es más claro que `tabla1`.

**2. Definir correctamente los tipos de datos**

Debemos elegir el tipo de dato adecuado para cada campo. Para los precios es preferible utilizar `DECIMAL` en lugar de tipos de coma flotante.

**3. Definir claves primarias**

Todas las tablas deberían disponer de un campo que permita identificar de forma única cada registro.

**4. Utilizar restricciones**

Las restricciones `NOT NULL`, `UNIQUE`, `DEFAULT` y `FOREIGN KEY` permiten controlar la validez y coherencia de los datos.

**5. Respetar el orden de creación**

Cuando existen relaciones entre tablas, primero debemos crear las tablas referenciadas y después las que contienen las claves externas.

**6. Controlar los errores**

Debemos comprobar el resultado de las operaciones y evitar mostrar información técnica sensible a los visitantes.

**7. Proteger las operaciones de creación**

La creación de bases de datos y tablas no debería estar disponible para cualquier visitante. Normalmente se realiza durante la instalación o mediante herramientas administrativas protegidas.

**8. Evitar ejecuciones accidentales**

Los archivos de creación no deben ejecutarse repetidamente sin control. Aunque `IF NOT EXISTS` evita algunos errores, no sustituye a un procedimiento de instalación bien diseñado.

### 10. Ejercicios de repaso

Los siguientes ejercicios sirven para practicar los contenidos del criterio. No es necesario entregarlos en Aules.

**Ejercicio 1. Crear una base de datos desde PHP**

Crea un archivo `crear_base_datos.php` que realice las siguientes operaciones:

1. Establezca una conexión con MariaDB sin seleccionar ninguna base de datos.
2. Cree una base de datos llamada `instituto`.
3. Configure el juego de caracteres `utf8mb4`.
4. Compruebe si la operación se ha realizado correctamente.
5. Cierre la conexión.

**Ejercicio 2. Crear tablas relacionadas**

Crea un archivo `crear_tablas.php` que se conecte a la base de datos `instituto` y cree las siguientes tablas:

- `departamentos`: identificador y nombre del departamento.
- `profesores`: identificador, nombre, correo electrónico y departamento al que pertenece.

Requisitos:

1. Los identificadores serán claves primarias autoincrementales.
2. El nombre del departamento será obligatorio.
3. El correo electrónico no podrá repetirse.
4. La tabla `profesores` tendrá una clave externa que haga referencia a `departamentos`.
5. Utiliza `IF NOT EXISTS` para evitar errores si las tablas ya existen.

**Ejercicio 3. Crear la estructura inicial de TecnoMarket**

Crea un archivo PHP que se conecte a la base de datos `tecnomarket` y prepare estas tablas:

- `categorias`: identificador y nombre.
- `productos`: identificador, nombre, descripción, precio, stock e identificador de categoría.

Define las claves primarias, los tipos de datos y la clave externa correspondiente.

Finalmente, accede a MariaDB y comprueba que las tablas se han creado correctamente utilizando `SHOW TABLES`, `DESCRIBE` y `SHOW CREATE TABLE`.

-->