---
title: 🔀 UP6.1. Sistemas gestores de bases de datos en entornos Web - CE6.a)
---

### RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Criterio de evaluación | Tipo | Ponderación |
|:-----------|:-----:|:-----:|
| a) Se han identificado los sistemas gestores de bases de datos más utilizados en entornos Web. | Teórico | 10% |

### 1. Introducción
Una **base de datos** es un conjunto organizado de información que se almacena de forma estructurada para facilitar su consulta, modificación, eliminación y administración. En una aplicación web, las bases de datos permiten almacenar información que debe mantenerse disponible aunque el usuario cierre el navegador o el servidor se reinicie. 

Por ejemplo, una tienda informática como TecnoMarket necesita almacenar información sobre:
- **Productos:** nombre, descripción, precio, categoría y stock.
- **Usuarios:** nombre, correo electrónico y contraseña.
- **Pedidos:** fecha, importe y estado.
- **Clientes:** datos personales y direcciones.
- **Categorías:** clasificación de los productos.

Sin una base de datos, sería complicado gestionar toda esta información mediante archivos PHP o documentos de texto, especialmente cuando el número de usuarios y productos aumenta. Las bases de datos permiten centralizar la información y facilitan que diferentes páginas de una misma aplicación puedan consultar y utilizar los mismos datos.

### 2. ¿Qué es un sistema gestor de bases de datos (SGBD)?
Un **Sistema Gestor de Bases de Datos (SGBD)** es un programa que permite crear, administrar y utilizar bases de datos. El SGBD actúa como intermediario entre las aplicaciones y los datos almacenados. Entre sus principales funciones encontramos:
- Crear y eliminar bases de datos.
- Crear, modificar y eliminar tablas.
- Insertar, consultar, actualizar y borrar información.
- Controlar los usuarios y sus permisos.
- Garantizar la integridad de los datos.
- Gestionar el acceso simultáneo de diferentes usuarios.
- Realizar copias de seguridad y recuperar información.
- Controlar y optimizar las consultas.

Por ejemplo, cuando un cliente consulta un producto en TecnoMarket, PHP solicita al SGBD la información correspondiente. El gestor localiza los datos y devuelve el resultado a la aplicación. Es importante diferenciar ambos conceptos:

| Concepto | Función |
|---|---|
| Base de datos | Almacena la información. |
| SGBD | Gestiona y administra la base de datos. |
| Aplicación web | Utiliza los datos mediante peticiones al SGBD. |

### 3. Funcionamiento de una base de datos en una aplicación web
En una aplicación web dinámica, el servidor web, el lenguaje de programación y el SGBD trabajan conjuntamente. En nuestro entorno utilizaremos:
- **Ubuntu Server:** sistema operativo del servidor.
- **Apache:** servidor web que recibe las peticiones HTTP.
- **PHP:** lenguaje de programación que ejecuta la lógica de la aplicación.
- **MariaDB:** sistema gestor que almacena y administra los datos.

El funcionamiento general es el siguiente:
1. El usuario accede a una página web desde su navegador.
2. El navegador realiza una petición HTTP al servidor Apache.
3. Apache ejecuta el archivo PHP solicitado.
4. PHP realiza una consulta al SGBD cuando necesita información.
5. MariaDB procesa la consulta y devuelve los resultados.
6. PHP utiliza los datos recibidos para generar el contenido HTML.
7. Apache devuelve la respuesta al navegador.

Ejemplo: un cliente accede al catálogo de TecnoMarket. PHP solicita a MariaDB los productos disponibles y genera una página con sus nombres, precios y existencias. Por tanto, el usuario no necesita conocer cómo se almacenan internamente los datos.

### 4. Clasificación de los sistemas gestores de bases de datos
Existen diferentes tipos de SGBD según la forma en la que organizan y almacenan la información.

**SGBD relacionales (SQL)**: Organizan la información en tablas relacionadas entre sí mediante campos comunes. Sus principales características son:
- Los datos se organizan en filas y columnas.
- Las tablas pueden relacionarse mediante claves primarias y foráneas.
- Utilizan SQL para consultar y modificar información.
- Permiten establecer restricciones para mantener la integridad de los datos.

> Ejemplo: una tienda online puede utilizar tablas de clientes, productos, pedidos y detalles de pedidos.

**SGBD no relacionales (NoSQL)**: Almacenan información mediante estructuras diferentes a las tablas relacionales tradicionales. Pueden utilizar documentos, pares clave-valor, grafos o estructuras orientadas a columnas. Sus principales características son:
- Permiten almacenar datos con estructuras flexibles.
- Pueden facilitar la distribución de grandes cantidades de información.
- Se adaptan a determinados escenarios con datos poco estructurados o cambiantes.
- No todos utilizan SQL como lenguaje principal de consulta.

> Ejemplo: una aplicación que almacena documentos JSON con información de usuarios puede utilizar una base de datos documental.

### 5. Principales SGBD relacionales utilizados en entornos web
Los gestores relacionales son muy habituales en el desarrollo de aplicaciones web. Entre los más conocidos encontramos:

**MariaDB**
<AsyncImage query="MariaDB database dolphin logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es un SGBD relacional de código abierto.
- Es compatible con gran parte de las aplicaciones y herramientas de MySQL.
- Utiliza SQL para gestionar la información.
- Ofrece motores de almacenamiento como InnoDB.
- Es habitual en servidores Linux y aplicaciones web.

Es el gestor que utilizaremos en este módulo.

**MySQL**
<AsyncImage query="MySQL database logo dolphin" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es uno de los gestores relacionales más conocidos en entornos web.
- Utiliza SQL.
- Se utiliza habitualmente con PHP.
- Dispone de versiones y servicios comerciales y comunitarios.
- Es frecuente encontrarlo en aplicaciones web y plataformas de gestión de contenidos.

**PostgreSQL**
<AsyncImage query="PostgreSQL elephant logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es un SGBD relacional de código abierto.
- Destaca por sus capacidades avanzadas y su cumplimiento de estándares SQL.
- Permite trabajar con datos complejos y diferentes tipos de información.
- Incorpora mecanismos avanzados de integridad y concurrencia.
- Se utiliza en aplicaciones web empresariales y sistemas que requieren operaciones complejas.

**Microsoft SQL Server**
<AsyncImage query="Microsoft SQL Server logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es un SGBD relacional desarrollado por Microsoft.
- Utiliza Transact-SQL (T-SQL).
- Dispone de herramientas de administración y análisis.
- Se integra especialmente bien con tecnologías del ecosistema Microsoft.
- Se utiliza en aplicaciones empresariales y plataformas web.

**Oracle Database**
<AsyncImage query="Oracle Database red logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es un SGBD relacional desarrollado por Oracle.
- Está orientado especialmente a entornos empresariales.
- Ofrece mecanismos avanzados de seguridad, disponibilidad y rendimiento.
- Utiliza SQL y PL/SQL.
- Se utiliza en organizaciones que gestionan grandes volúmenes de información y procesos críticos.

### 6. Principales SGBD no relacionales utilizados en entornos web
Además de los gestores relacionales, existen sistemas NoSQL que permiten trabajar con diferentes modelos de datos.

**MongoDB**
<AsyncImage query="MongoDB green leaf logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es una base de datos documental.
- Almacena información en documentos BSON, una representación binaria de JSON.
- Permite trabajar con documentos que no tienen necesariamente la misma estructura.
- Se utiliza en aplicaciones web que necesitan flexibilidad en el almacenamiento de datos.

Ejemplo de documento:

```json
{
    "nombre": "Ordenador portátil HP",
    "precio": 699.99,
    "stock": 10,
    "categoria": "Ordenadores"
}
```

**Redis**
<AsyncImage query="Redis database red logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es un almacén de datos en memoria.
- Trabaja principalmente con estructuras clave-valor.
- Destaca por su rapidez de acceso.
- Se utiliza habitualmente para caché, sesiones y otros datos que necesitan consultas rápidas.

**Apache Cassandra**
<AsyncImage query="Apache Cassandra database logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es una base de datos NoSQL distribuida.
- Está orientada a gestionar grandes cantidades de información.
- Permite distribuir los datos entre diferentes nodos.
- Está diseñada para ofrecer alta disponibilidad y escalabilidad.

**Neo4j**
<AsyncImage query="Neo4j graph database logo" aspectRatio="16:9" fit="contain" maxHeight={100}/>
- Es una base de datos orientada a grafos.
- Almacena información mediante nodos y relaciones.
- Resulta adecuada para representar conexiones entre elementos.
- Se utiliza, por ejemplo, en redes sociales, sistemas de recomendaciones y análisis de relaciones.

### 7. Comparativa de los principales sistemas gestores
A continuación, se resumen algunas características de los SGBD más utilizados:

| SGBD | Tipo | Modelo de almacenamiento | Uso habitual |
|---|---|---|---|
| MariaDB | Relacional | Tablas | Aplicaciones web |
| MySQL | Relacional | Tablas | Tiendas online y CMS |
| PostgreSQL | Relacional | Tablas | Aplicaciones empresariales |
| SQL Server | Relacional | Tablas | Entornos empresariales Microsoft |
| Oracle Database | Relacional | Tablas | Sistemas empresariales críticos |
| MongoDB | NoSQL | Documentos | Aplicaciones con datos flexibles |
| Redis | NoSQL | Clave-valor | Caché y sesiones |
| Cassandra | NoSQL | Columnas distribuidas | Grandes volúmenes de datos |
| Neo4j | NoSQL | Grafos | Relaciones y recomendaciones |

No existe un gestor que sea el mejor para todas las aplicaciones. La elección depende de las necesidades del proyecto. Por ejemplo:
- Una tienda online con clientes, productos y pedidos puede utilizar MariaDB o PostgreSQL.
- Una aplicación que almacena documentos con estructuras variables puede utilizar MongoDB.
- Una plataforma que necesita acelerar consultas frecuentes puede utilizar Redis.
- Una aplicación que analiza relaciones entre usuarios puede utilizar Neo4j.

### 8. Criterios para seleccionar un SGBD en un entorno web
Antes de elegir un gestor de bases de datos debemos analizar las características de la aplicación y las necesidades de la organización. Los principales criterios son:

**1. Modelo de datos**
Debemos determinar si la información está estructurada y relacionada mediante tablas o si resulta más conveniente utilizar documentos, grafos u otros modelos.

**2. Rendimiento**
Es necesario valorar la velocidad de lectura y escritura, la cantidad de consultas simultáneas y el volumen de información que se gestionará.

**3. Escalabilidad**
El gestor debe permitir adaptarse al crecimiento de la aplicación y al aumento de usuarios y datos.

**4. Seguridad**
Debe ofrecer mecanismos de autenticación, permisos, control de acceso y protección de la información.

**5. Disponibilidad y recuperación**
Es importante que permita realizar copias de seguridad y recuperar la información ante fallos.

**6. Compatibilidad**
Debemos comprobar que el gestor puede integrarse con el lenguaje de programación, el servidor web y las herramientas utilizadas.

**7. Coste y licencia**
Hay que valorar si el gestor es de código abierto, si dispone de versiones comerciales y qué costes de mantenimiento puede generar.

**8. Administración**
También debemos considerar la facilidad de instalación, configuración, supervisión y mantenimiento.

### 9. MariaDB en nuestro entorno de trabajo
Durante este RA utilizaremos MariaDB como sistema gestor de bases de datos para desarrollar aplicaciones web con PHP. Nuestro entorno de trabajo ya está instalado desde la UP1:
- Ubuntu Server.
- Apache Server.
- PHP.
- MariaDB.

No será necesario instalar nuevamente estos componentes.

**Comprobar el funcionamiento de MariaDB**
Desde el terminal de Ubuntu Server, comprueba el estado del servicio:

```bash
sudo systemctl status mariadb
```

Si el servicio está detenido, puedes iniciarlo mediante:

```bash
sudo systemctl start mariadb
```

Para acceder al cliente de MariaDB:

```bash
sudo mariadb
```

Una vez dentro del cliente, puedes consultar la versión instalada:

```sql
SELECT VERSION();
```

Para visualizar las bases de datos existentes:

```sql
SHOW DATABASES;
```

Para salir del cliente:

```sql
EXIT;
```

**¿Por qué utilizaremos MariaDB?**
MariaDB es una buena opción para nuestro entorno de aprendizaje porque:
- Es de código abierto.
- Funciona en Ubuntu Server.
- Utiliza SQL.
- Se integra con PHP.
- Permite gestionar información estructurada mediante tablas relacionadas.
- Es adecuado para desarrollar aplicaciones web como TecnoMarket.

A lo largo del RA6 utilizaremos MariaDB para almacenar la información de productos, clientes y pedidos de nuestra tienda informática.