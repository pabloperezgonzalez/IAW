---
title: 🔀 UP6.1. Sistemas gestores de bases de datos en entornos Web - CE6.a)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| a) Se han identificado los sistemas gestores de bases de datos más utilizados en entornos Web. | Teórico | 10% |

### 1. Introducción

<!-- 

# RA6. Sistemas gestores de bases de datos en entornos web

## Criterio de evaluación a) Se han identificado los sistemas gestores de bases de datos más utilizados en entornos Web

### 1. Introducción a las bases de datos en entornos web

La mayoría de las aplicaciones web necesitan almacenar información para poder consultarla, modificarla y eliminarla posteriormente.

Por ejemplo, una tienda informática puede necesitar almacenar:

- Los datos de sus clientes.
- El catálogo de productos.
- Las categorías de los productos.
- Los pedidos realizados.
- Las líneas que componen cada pedido.
- Los datos de los proveedores.

Esta información no suele almacenarse directamente en los archivos PHP, sino en una **base de datos**.

Una base de datos es un conjunto organizado de información que permite almacenar y recuperar datos de forma estructurada.

Para gestionar una base de datos se utiliza un **Sistema Gestor de Bases de Datos (SGBD)**.

Un SGBD es un programa que permite:

- Crear y eliminar bases de datos.
- Crear, modificar y eliminar tablas.
- Insertar, consultar, actualizar y borrar información.
- Controlar el acceso de los usuarios.
- Mantener la integridad de los datos.
- Realizar copias de seguridad y recuperar información.
- Gestionar el acceso simultáneo de diferentes usuarios.

En una aplicación web, PHP puede comunicarse con un SGBD para guardar y recuperar información.

La arquitectura básica sería:

```text
        USUARIO
           |
           | Solicitud HTTP
           v
      NAVEGADOR WEB
           |
           | Petición
           v
      SERVIDOR APACHE
           |
           | Ejecuta
           v
       APLICACIÓN PHP
           |
           | Consulta SQL
           v
     SISTEMA GESTOR
   DE BASES DE DATOS
        (MariaDB)
           |
           v
       BASE DE DATOS
```

En nuestro entorno de trabajo utilizaremos:

- **Ubuntu Server:** sistema operativo del servidor.
- **Apache:** servidor web que recibe las peticiones HTTP.
- **PHP:** lenguaje utilizado para desarrollar la aplicación web.
- **MariaDB:** sistema gestor de bases de datos que almacena la información.

Todos estos componentes ya se instalaron y configuraron en la UP1.

### 2. Características principales de un SGBD

Aunque existen diferentes sistemas gestores de bases de datos, la mayoría ofrecen funcionalidades similares.

Las características más importantes son:

**Almacenamiento estructurado**

Permiten organizar la información para facilitar su consulta y modificación. En los sistemas relacionales, los datos se distribuyen en tablas formadas por filas y columnas.

**Consultas de información**

Permiten recuperar los datos almacenados mediante lenguajes de consulta. En las bases de datos relacionales se utiliza principalmente SQL.

**Control de usuarios y permisos**

Permiten crear diferentes cuentas de usuario y establecer qué operaciones puede realizar cada una.

Por ejemplo, un usuario puede tener permiso para consultar información, mientras que otro puede insertar y modificar registros.

**Integridad de los datos**

Incorporan mecanismos para evitar información incorrecta o relaciones incoherentes.

Por ejemplo, un pedido debe estar asociado a un cliente que exista en la base de datos.

**Concurrencia**

Permiten que varios usuarios o aplicaciones accedan simultáneamente a la información.

**Seguridad y recuperación**

Ofrecen mecanismos de autenticación, control de acceso, copias de seguridad y recuperación ante fallos.

**Rendimiento**

Incorporan índices y mecanismos de optimización para acelerar las consultas y gestionar grandes cantidades de información.

### 3. Clasificación de los sistemas gestores de bases de datos

Los SGBD pueden clasificarse atendiendo a diferentes criterios. Una de las clasificaciones más habituales distingue entre bases de datos relacionales y no relacionales.

#### 3.1. Sistemas gestores relacionales (SQL)

Los sistemas relacionales organizan la información en tablas relacionadas entre sí.

Cada tabla contiene registros (filas) y campos (columnas).

Por ejemplo, una tienda informática podría utilizar las siguientes tablas:

**Tabla `clientes`**

| id | nombre | correo |
|---|---|---|
| 1 | Ana | ana@ejemplo.com |
| 2 | Luis | luis@ejemplo.com |

**Tabla `productos`**

| id | nombre | precio |
|---|---|---|
| 1 | Teclado | 25.50 |
| 2 | Monitor | 149.99 |
| 3 | Ratón | 18.00 |

**Tabla `pedidos`**

| id | cliente_id | fecha |
|---|---|---|
| 1 | 1 | 2026-10-15 |
| 2 | 2 | 2026-10-16 |

El campo `cliente_id` permite relacionar cada pedido con el cliente que lo ha realizado.

Las bases de datos relacionales suelen utilizar SQL (*Structured Query Language*) para trabajar con la información.

Algunas de sus características son:

- Organización mediante tablas.
- Relaciones entre tablas mediante claves primarias y foráneas.
- Uso del lenguaje SQL.
- Control de integridad mediante restricciones.
- Soporte de transacciones.
- Adecuadas para información estructurada.

Son especialmente útiles cuando la información tiene relaciones bien definidas y es importante mantener su coherencia.

#### 3.2. Sistemas gestores no relacionales (NoSQL)

Las bases de datos NoSQL utilizan modelos de almacenamiento diferentes al modelo tradicional de tablas relacionadas.

Pueden organizar la información mediante documentos, pares clave-valor, columnas o grafos.

Algunas características habituales son:

- Estructuras de almacenamiento flexibles.
- Posibilidad de trabajar con datos semiestructurados o no estructurados.
- Escalabilidad horizontal en determinados sistemas.
- Modelos de consulta diferentes a SQL.
- Especial utilidad en aplicaciones con grandes volúmenes de datos o estructuras cambiantes.

No significa que todas las bases de datos NoSQL sean más rápidas o mejores que las relacionales. La elección depende de las necesidades de cada aplicación.

### 4. Sistemas gestores relacionales más utilizados

Estos son algunos de los SGBD relacionales más conocidos en el desarrollo de aplicaciones web.

#### 4.1. MariaDB

MariaDB es un sistema gestor de bases de datos relacional de código abierto, desarrollado como una alternativa compatible con MySQL.

Características principales:

- Código abierto.
- Utiliza SQL.
- Compatible con numerosas aplicaciones desarrolladas para MySQL.
- Ofrece transacciones y claves foráneas mediante el motor InnoDB.
- Permite gestionar usuarios y permisos.
- Se integra fácilmente con PHP.
- Está disponible en diferentes sistemas operativos.

Es el sistema gestor que utilizaremos durante este RA.

#### 4.2. MySQL

MySQL es uno de los sistemas gestores relacionales más conocidos en el desarrollo web.

Características principales:

- Amplia utilización en servidores web.
- Utiliza SQL.
- Dispone de versiones y ediciones con diferentes licencias.
- Se integra con PHP y otros lenguajes.
- Cuenta con una amplia comunidad y documentación.

MySQL y MariaDB comparten una importante compatibilidad, aunque han evolucionado de forma independiente y no son completamente idénticos en todas sus versiones y funcionalidades.

#### 4.3. PostgreSQL

PostgreSQL es un sistema gestor relacional de código abierto que destaca por sus funcionalidades avanzadas y su cumplimiento de estándares.

Características principales:

- Código abierto.
- Soporte avanzado de SQL.
- Integridad referencial.
- Transacciones.
- Tipos de datos avanzados.
- Funciones y procedimientos.
- Extensibilidad.

Se utiliza en aplicaciones web que necesitan funcionalidades avanzadas y una gestión robusta de la información.

#### 4.4. Microsoft SQL Server

Microsoft SQL Server es un sistema gestor relacional desarrollado por Microsoft.

Características principales:

- Integración con tecnologías del entorno Microsoft.
- Herramientas de administración.
- Gestión de usuarios y permisos.
- Soporte de transacciones.
- Herramientas de análisis y generación de informes.
- Diferentes ediciones y modelos de licencia.

Se utiliza tanto en aplicaciones empresariales como en soluciones web.

#### 4.5. Oracle Database

Oracle Database es un sistema gestor relacional desarrollado por Oracle.

Características principales:

- Orientado a entornos empresariales.
- Amplias capacidades de administración.
- Gestión avanzada de usuarios y permisos.
- Soporte de grandes volúmenes de información.
- Herramientas de alta disponibilidad.
- Funcionalidades avanzadas de seguridad y rendimiento.

Se utiliza especialmente en organizaciones que necesitan gestionar sistemas de información complejos.

#### 4.6. SQLite

SQLite es un sistema gestor relacional que almacena la base de datos directamente en un archivo.

Características principales:

- No necesita un servidor independiente.
- Ocupa pocos recursos.
- Es sencillo de configurar.
- Utiliza SQL.
- Resulta adecuado para aplicaciones pequeñas y dispositivos móviles.
- Permite trabajar con bases de datos locales.

A diferencia de MariaDB o PostgreSQL, SQLite no utiliza una arquitectura cliente-servidor tradicional.

### 5. Sistemas gestores no relacionales más utilizados

Además de los sistemas relacionales, existen gestores NoSQL que se utilizan en diferentes tipos de aplicaciones web.

#### 5.1. MongoDB

MongoDB es un sistema gestor NoSQL orientado a documentos.

Almacena la información en documentos con una estructura similar a JSON, utilizando internamente BSON.

Ejemplo de documento:

```json
{
  "nombre": "Ana",
  "correo": "ana@ejemplo.com",
  "preferencias": {
    "idioma": "es",
    "notificaciones": true
  }
}
```

Características principales:

- Almacenamiento mediante documentos.
- Estructura flexible.
- Consultas sobre documentos.
- Posibilidad de distribuir los datos entre diferentes servidores.
- Utilizado en aplicaciones con datos semiestructurados.

#### 5.2. Redis

Redis es un sistema de almacenamiento NoSQL basado principalmente en pares clave-valor.

Ejemplo:

```text
producto:1 -> Teclado
producto:2 -> Monitor
producto:3 -> Ratón
```

Características principales:

- Acceso muy rápido a los datos.
- Almacenamiento principalmente en memoria.
- Diferentes estructuras de datos.
- Utilizado para caché.
- Puede utilizarse para gestionar sesiones y colas de tareas.

#### 5.3. Apache Cassandra

Cassandra es un sistema gestor NoSQL orientado a columnas.

Características principales:

- Diseñado para distribuir información entre diferentes servidores.
- Alta disponibilidad.
- Escalabilidad horizontal.
- Adecuado para grandes volúmenes de información.
- Utilizado en aplicaciones distribuidas.

#### 5.4. Neo4j

Neo4j es un sistema gestor NoSQL orientado a grafos.

Organiza la información mediante nodos, relaciones y propiedades.

Características principales:

- Representación de relaciones complejas.
- Consultas sobre conexiones entre datos.
- Utilizado en redes sociales.
- Sistemas de recomendación.
- Detección de relaciones y patrones.

### 6. Comparación de los principales SGBD

La elección de un sistema gestor depende de las características de la aplicación y de los requisitos técnicos.

| SGBD | Tipo | Modelo de almacenamiento | Uso habitual |
|---|---|---|---|
| MariaDB | Relacional | Tablas | Aplicaciones web |
| MySQL | Relacional | Tablas | Sitios y aplicaciones web |
| PostgreSQL | Relacional | Tablas | Aplicaciones complejas |
| SQL Server | Relacional | Tablas | Aplicaciones empresariales |
| Oracle Database | Relacional | Tablas | Grandes sistemas empresariales |
| SQLite | Relacional | Archivo local | Aplicaciones pequeñas |
| MongoDB | NoSQL | Documentos | Aplicaciones con datos flexibles |
| Redis | NoSQL | Clave-valor | Caché y sesiones |
| Cassandra | NoSQL | Columnas | Sistemas distribuidos |
| Neo4j | NoSQL | Grafos | Relaciones complejas |

Para seleccionar un SGBD debemos tener en cuenta:

- **Tipo de información:** si los datos están estructurados o tienen una estructura flexible.
- **Relaciones:** si existen muchas relaciones entre los datos.
- **Volumen:** cantidad de información que se necesita almacenar.
- **Rendimiento:** velocidad necesaria para realizar consultas.
- **Escalabilidad:** posibilidad de aumentar la capacidad del sistema.
- **Seguridad:** mecanismos de autenticación y autorización.
- **Compatibilidad:** integración con el lenguaje y las tecnologías utilizadas.
- **Coste:** licencia, mantenimiento e infraestructura.
- **Administración:** conocimientos y recursos necesarios para mantenerlo.

No existe un SGBD que sea siempre la mejor opción. La elección debe responder a las necesidades concretas del proyecto.

### 7. MariaDB en nuestro entorno Ubuntu Server

Durante la UP1 instalamos Ubuntu Server, Apache, PHP y MariaDB. En este RA utilizaremos esa misma máquina para trabajar con bases de datos desde aplicaciones PHP.

Antes de continuar, podemos comprobar que MariaDB está instalado y funcionando.

**1. Comprobar la versión de MariaDB**

```bash
mariadb --version
```

Este comando muestra la versión del cliente de MariaDB instalado.

**2. Comprobar el estado del servicio**

```bash
sudo systemctl status mariadb
```

Si el servicio está funcionando, aparecerá el estado `active (running)`.

También podemos comprobar Apache:

```bash
sudo systemctl status apache2
```

**3. Acceder a MariaDB**

En Ubuntu Server podemos acceder mediante:

```bash
sudo mariadb
```

Si el acceso se realiza correctamente, aparecerá el indicador de MariaDB:

```text
MariaDB [(none)]>
```

**4. Consultar las bases de datos existentes**

Desde el indicador de MariaDB ejecutamos:

```sql
SHOW DATABASES;
```

Este comando muestra las bases de datos disponibles para el usuario con el que hemos iniciado sesión.

**5. Crear una base de datos para nuestro proyecto**

Durante los siguientes criterios desarrollaremos progresivamente una aplicación web para gestionar una tienda informática.

Creamos su base de datos:

```sql
CREATE DATABASE tienda_informatica
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Seleccionamos la base de datos:

```sql
USE tienda_informatica;
```

Comprobamos que está creada:

```sql
SHOW DATABASES;
```

A partir de este momento utilizaremos `tienda_informatica` como base de datos de trabajo para los siguientes criterios del RA6.

Para salir de MariaDB:

```sql
EXIT;
```

### 8. Acceso y administración básica de MariaDB

Un SGBD no solamente permite almacenar información. También debe controlar quién puede acceder a ella y qué operaciones puede realizar cada usuario.

En MariaDB podemos crear cuentas específicas para cada aplicación.

**1. Crear un usuario para la aplicación web**

Accedemos a MariaDB:

```bash
sudo mariadb
```

Creamos un usuario llamado `webapp`:

```sql
CREATE USER 'webapp'@'localhost'
IDENTIFIED BY 'ClaveSegura_2026';
```

Este usuario podrá conectarse desde el propio servidor.

**2. Asignar permisos sobre la base de datos**

```sql
GRANT SELECT, INSERT, UPDATE, DELETE
ON tienda_informatica.*
TO 'webapp'@'localhost';
```

Los permisos concedidos permiten:

| Permiso | Operación |
|---|---|
| SELECT | Consultar información |
| INSERT | Insertar registros |
| UPDATE | Modificar registros |
| DELETE | Eliminar registros |

No concedemos permisos administrativos innecesarios a la aplicación.

**3. Comprobar los permisos**

```sql
SHOW GRANTS FOR 'webapp'@'localhost';
```

**4. Salir de MariaDB y comprobar el acceso**

```sql
EXIT;
```

Ahora podemos intentar acceder con el usuario creado:

```bash
mariadb -u webapp -p tienda_informatica
```

El sistema solicitará la contraseña.

Si el acceso funciona, podremos consultar la base de datos seleccionada:

```sql
SELECT DATABASE();
```

El resultado debe indicar:

```text
tienda_informatica
```

Este procedimiento permite comprobar que MariaDB está preparado para trabajar con una aplicación web.

En los siguientes criterios utilizaremos PHP para establecer la conexión, crear tablas y realizar operaciones sobre la información almacenada.

### 9. Integración de los SGBD en las aplicaciones web

En una aplicación web, el SGBD trabaja junto al servidor web y al lenguaje de programación del servidor.

En nuestro caso, la comunicación se realizará mediante PHP y MariaDB.

El funcionamiento general será el siguiente:

1. El usuario accede a una página desde su navegador.
2. Apache recibe la petición HTTP.
3. Apache ejecuta el código PHP correspondiente.
4. PHP se conecta a MariaDB.
5. La aplicación realiza una consulta SQL.
6. MariaDB devuelve los resultados.
7. PHP procesa los datos y genera una respuesta HTML.
8. Apache envía la respuesta al navegador.

Por ejemplo, si un cliente quiere consultar el catálogo de productos, PHP tendrá que recuperar los registros correspondientes desde MariaDB.

La comunicación entre PHP y MariaDB se puede realizar mediante diferentes mecanismos. En este módulo utilizaremos principalmente **PDO (PHP Data Objects)**, una extensión de PHP que permite trabajar con bases de datos mediante una interfaz común.

En los siguientes criterios del RA6 desarrollaremos progresivamente esta integración:

| Criterio | Trabajo que realizaremos |
|---|---|
| a) | Identificar los principales sistemas gestores de bases de datos. |
| b) | Comprobar la integración del SGBD con PHP. |
| c) | Configurar la conexión entre PHP y MariaDB. |
| d) | Crear bases de datos y tablas desde PHP. |
| e) | Consultar y modificar la información almacenada. |
| f) | Aplicar medidas de seguridad en el acceso a la base de datos. |
| g) | Comprobar el funcionamiento y rendimiento de la aplicación. |

La aplicación `tienda_informatica` será el proyecto de referencia que iremos ampliando durante el RA6.

### 10. Actividades propuestas

Las siguientes actividades sirven para practicar los contenidos del criterio. Se realizarán durante las sesiones de clase y **no será necesario entregarlas en Aules**.

#### Actividad 1. Identificación y comparación de SGBD

Busca información sobre los siguientes sistemas gestores:

- MariaDB.
- MySQL.
- PostgreSQL.
- Microsoft SQL Server.
- MongoDB.
- Redis.

Elabora una tabla en tu cuaderno indicando para cada uno:

1. Si es relacional o NoSQL.
2. Qué tipo de información almacena.
3. Si utiliza SQL.
4. Una característica destacada.
5. Un posible uso en una aplicación web.

Finalmente, responde:

- ¿Qué diferencias principales existen entre MariaDB y MongoDB?
- ¿Por qué SQLite no necesita un servidor independiente?
- ¿En qué situaciones podría resultar interesante utilizar Redis?
- ¿Qué ventajas puede ofrecer un SGBD relacional en una aplicación que gestiona clientes, productos y pedidos?

#### Actividad 2. Preparación de MariaDB en Ubuntu Server

Utilizando la máquina virtual de Ubuntu Server configurada en la UP1, realiza las siguientes operaciones:

1. Comprueba la versión de MariaDB instalada.
2. Comprueba que el servicio está funcionando.
3. Accede al gestor de bases de datos.
4. Consulta las bases de datos existentes.
5. Crea una base de datos llamada `tienda_informatica`.
6. Crea un usuario llamado `webapp`.
7. Asigna al usuario los permisos de consulta, inserción, modificación y eliminación sobre `tienda_informatica`.
8. Comprueba los permisos concedidos.
9. Accede a la base de datos utilizando el usuario `webapp`.

Al finalizar, comprueba que puedes acceder a `tienda_informatica` sin utilizar el usuario administrador.

#### Actividad 3. Proyecto: diseño de la base de datos de una tienda informática

Durante los diferentes criterios del RA6 desarrollaremos progresivamente una aplicación web para gestionar una tienda informática.

En esta primera actividad todavía no programaremos la aplicación. Nos centraremos en identificar qué información debe almacenarse y cómo organizarla.

La tienda necesita gestionar:

- Clientes que realizan compras.
- Productos disponibles en el catálogo.
- Categorías a las que pertenecen los productos.
- Proveedores que suministran los productos.
- Pedidos realizados por los clientes.
- Productos incluidos en cada pedido.

Realiza en tu cuaderno las siguientes tareas:

**1. Identificación de entidades**

Identifica las tablas que consideras necesarias para almacenar toda la información anterior.

Como mínimo, deberán aparecer:

- `clientes`
- `productos`
- `categorias`
- `proveedores`
- `pedidos`
- `detalle_pedido`

**2. Identificación de campos**

Propón los campos que debería contener cada tabla.

Por ejemplo, la tabla `productos` podría incluir:

| Campo | Descripción |
|---|---|
| id | Identificador del producto |
| nombre | Nombre del producto |
| descripcion | Descripción del producto |
| precio | Precio de venta |
| stock | Unidades disponibles |
| categoria_id | Categoría a la que pertenece |
| proveedor_id | Proveedor que lo suministra |

**3. Identificación de relaciones**

Indica qué relaciones existen entre las tablas.

Por ejemplo:

- Un cliente puede realizar varios pedidos.
- Un pedido pertenece a un único cliente.
- Un pedido puede contener varios productos.
- Un producto puede aparecer en diferentes pedidos.
- Una categoría puede contener diferentes productos.
- Un proveedor puede suministrar diferentes productos.

**4. Elección del SGBD**

Justifica por qué utilizarías MariaDB para gestionar la información de esta tienda informática en lugar de un sistema NoSQL como MongoDB.

**5. Evolución del proyecto durante el RA6**

El diseño realizado será el punto de partida de los siguientes criterios:

| Criterio | Evolución del proyecto |
|---|---|
| a) | Identificar y seleccionar MariaDB como SGBD. |
| b) | Comprobar que PHP puede comunicarse con MariaDB. |
| c) | Configurar desde PHP la conexión con `tienda_informatica`. |
| d) | Crear las tablas y relaciones de la base de datos. |
| e) | Desarrollar operaciones para registrar clientes, productos y pedidos, y consultar y modificar sus datos. |
| f) | Proteger el acceso a la base de datos y a la información de los clientes. |
| g) | Realizar pruebas de funcionamiento y analizar el rendimiento de las consultas. |

Al finalizar el RA6 tendremos el diseño y la funcionalidad básica de una aplicación web de gestión de una tienda informática, desarrollada con PHP y MariaDB.

-->