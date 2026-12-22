import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const emojis = ['🌐','☁️','🔌','🧮','🚀','🔀','🏢','🧭','🗣️','🌐','🩺','☁️'];

const unitSlugs = [
  '01-instalacion-servidores-web',
  '02-instalacion-cms',
  '03-infraestructura-fisica',
  '04-ipv4-subnetting',
  '05-ipv6-transicion',
  '06-switching-stp',
  '07-vlans',
  '08-routing-acls',
  '09-routing-dinamico',
  '10-nat-internet',
  '11-diagnostico-monitorizacion',
  '12-cloud-virtualizacion-futuro',
];

const unitLabels = [
  'Instalación de servidores de aplicaciones web',
  'Instalación de gestores de contenidos',
  'Infraestructura física',
  'IPv4 y subnetting',
  'IPv6 y transición',
  'Switching y STP',
  'VLANs',
  'Routing y ACLs',
  'Routing dinámico',
  'NAT y acceso a Internet',
  'Diagnóstico y monitorización',
  'Cloud, virtualización y futuro',
];

const nn = (i) => String(i + 1).padStart(2, '0');

const boletinItems = (i) => [
  { link: `/boletines/boletin-u${nn(i)}-inicial-resuelto`, label: '✅ Inicial resuelto' },
  { link: `/boletines/boletin-u${nn(i)}-inicial`, label: '🟢 Inicial por resolver' },
  { link: `/boletines/boletin-u${nn(i)}-avanzado-resuelto`, label: '💪 Avanzado resuelto' },
  { link: `/boletines/boletin-u${nn(i)}-avanzado`, label: '⭐ Avanzado por resolver' },
];

export default defineConfig({
  site: 'https://pabloperezgonzalez.github.io/IAW',
  base: '/IAW',
  integrations: [
    starlight({
      title: 'IAW',
      description: 'Implantación de Aplicaciones Web — 7 Unidades de Programación — Pablo Pérez González',
      customCss: [
        './src/styles/custom.css',
        '@fontsource/geist-sans',
      ],
      locales: {
        root: { label: 'Castellano', lang: 'es' },
      },
      defaultLocale: 'root',
      tableOfContents: true,
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#16a34a' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/IAW/favicon.svg' } },
      ],
      sidebar: [
        {
          slug: 'index',
          label: 'Inicio',
        },
        {
          label: '📚 Unidades de Programación',
          /*
          items: unitSlugs.map((slug, i) => ({
            slug,
            label: `${emojis[i]} UP${i+1}. ${unitLabels[i]}`,
          })),*/
          items: [
            {
              label: '🌐 UP1. Instalación de servidores de aplicaciones web',
              collapsed: true,
              items: [
                { slug: '01-instalacion-servidores-web', label: 'Introducción' },
                { slug: '01-1-software', label: 'UP1.1. Software necesario para un entorno Web - CE1.a)' },
                { slug: '01-2-tecnologias', label: 'UP1.2. Tecnologías empleadas en aplicaciones Web - CE1.b)' },
                { slug: '01-3-servidores-bbdd', label: 'UP1.3. Procesamiento en cliente y servidor - CE1.d)' },
                { slug: '01-4-documentacion', label: 'UP1.4. Documentación del entorno Web - CE1.i)' },
                { slug: '01-5-procesamiento', label: 'UP1.5. Instalación y configuración de servidores Web y BBDD - CE1.c)' },
                { slug: '01-6-componentes-modulos', label: 'UP1.6. Procesamiento de código en el servidor - CE1.e)' },
                { slug: '01-7-acceso-bbdd', label: 'UP1.7. Acceso de las aplicaciones Web a bases de datos - CE1.f)' },
                { slug: '01-8-seguridad', label: 'UP1.8. Seguridad en los accesos al servidor - CE1.g)' },
                { slug: '01-9-plataformas', label: 'UP1.9. Plataformas integradas para desarrollo y pruebas - CE1.h)' },
              ],
            },
            {
              label: '☁️ UP2. Instalación de gestores de contenidos',
              collapsed: true,
              items: [
                { slug: '02-instalacion-cms', label: 'Introducción' },
                { slug: '02-1-uso-cms', label: 'UP2.1. Uso y utilidad de los gestores de contenidos - CE2.a)' },
                { slug: '02-2-clasificacion-cms', label: 'UP2.2. Clasificación de los gestores de contenidos - CE2.b)' },
                { slug: '02-3-caracteristicas-cms', label: 'UP2.3. Características de los gestores de contenidos - CE2.d)' },
                { slug: '02-4-instalacion-cms', label: 'UP2.4. Instalación de gestores de contenidos - CE2.c)' },
                { slug: '02-5-personalizacion-cms', label: 'UP2.5. Personalización y configuración de los gestores de contenidos - CE2.e)' },
                { slug: '02-6-seguridad-cms', label: 'UP2.6. Seguridad de los gestores de contenidos - CE2.f)' },
                { slug: '02-7-pruebas-cms', label: 'UP2.7. Pruebas de funcionamiento de los gestores de contenidos - CE2.g)' },
                { slug: '02-8-publicacion-cms', label: 'UP2.8. Publicación de los gestores de contenidos - CE2.h)' },
              ],
            },
            {
              label: '🔌 UP3. Administración de gestores de contenidos',
              collapsed: true,
              items: [
                { slug: '03-admin-cms', label: 'Introducción' },
                { slug: '03-1-gestion-plantillas', label: 'UP3.1. Gestión de plantillas en CMS - CE3.f)' },
                { slug: '03-2-config-modulos', label: 'UP3.2. Configuración de módulos en CMS - CE3.a)' },
                { slug: '03-3-integracion-modulos', label: 'UP3.3. Integración de módulos en CMS - CE3.c)' },
                { slug: '03-4-usuarios-cms', label: 'UP3.4. Creación y gestión de usuarios en CMS - CE3.b)' },
                { slug: '03-5-formatos-cms', label: 'UP3.5. Importación y exportación de contenidos en CMS - CE3.e)' },
                { slug: '03-6-sindicacion-cms', label: 'UP3.6. Funcionalidades de sindicación en CMS - CE3.g)' },
                { slug: '03-7-backups-cms', label: 'UP3.7. Copias de seguridad en CMS - CE3.d)' },
                { slug: '03-8-actualizaciones-cms', label: 'UP3.8. Actualizaciones en CMS - CE3.h)' },
                { slug: '03-9-informes-cms', label: 'UP3.9. Informes de acceso en CMS - CE3.i)' },
              ],
            },
            {
              label: '🧮 UP4. Adaptación de gestores de contenidos',
              collapsed: true,
              items: [
                { slug: '04-adaptacion-cms', label: 'Introducción' },
              ],
            },
            {
              label: '🚀 UP5. Programación de documentos Web utilizando lenguajes de «script» de servidor',
              collapsed: true,
              items: [
                { slug: '05-programacion', label: 'Introducción' },
                { slug: '05-1-introduccion', label: 'UP5.1. Introducción a los lenguajes de guiones de servidor - CE5.a)' },
                { slug: '05-2-integracion', label: 'UP5.2. Integración de PHP con HTML y generación dinámica de documentos Web - CE5.b)' },
                { slug: '05-3-sintaxis', label: 'UP5.3. Sintaxis básica de PHP y gestión de datos - CE5.c)' },
                { slug: '05-4-control', label: 'UP5.4. Estructuras de control en PHP - CE5.d)' },
                { slug: '05-5-funciones', label: 'UP5.5. Funciones y organización del código PHP - CE5.e)' },
                { slug: '05-6-formularios', label: 'UP5.6. Formularios HTML y procesamiento de datos con PHP - CE5.f)' },
                { slug: '05-7-persistencia', label: 'UP5.7. Persistencia de información mediante sesiones y cookies - CE5.g)' },
                { slug: '05-8-autenticacion', label: 'UP5.8. Autenticación y control de acceso de usuarios - CE5.h)' },
                { slug: '05-9-seguridad', label: 'UP5.9. Aislamiento y seguridad del entorno de cada usuario - CE5.i)' },
                { slug: '05-10-proyecto', label: 'Proyecto RA5: Desarrollo de una tienda informática online con PHP' },
              ],
            },
            {
              label: '🔀 UP6. Acceso a bases de datos desde lenguajes de «script» de servidor',
              collapsed: true,
              items: [
                { slug: '06-acceso-bd', label: 'Introducción' },
                { slug: '06-1-sgbd', label: 'UP6.1. Sistemas gestores de bases de datos en entornos Web - CE6.a)' },
                { slug: '06-2-integracion', label: 'UP6.2. Integración de PHP con sistemas gestores de bases de datos - CE6.b)' },
                { slug: '06-3-conexion', label: 'UP6.3. Conexión a bases de datos desde PHP mediante PDO - CE6.c)' },
                { slug: '06-4-creacion-admin', label: 'UP6.4. Creación y administración de bases de datos y tablas con PHP - CE6.d)' },
                { slug: '06-5-seguridad', label: 'UP6.5. Seguridad en el acceso a bases de datos desde PHP - CE6.f)' },
                { slug: '06-6-crud', label: 'UP6.6. Consulta, inserción, modificación y eliminación de datos con PHP - CE6.e)' },
                { slug: '06-7-pruebas', label: 'UP6.7. Verificación, pruebas y optimización del acceso a bases de datos - CE6.g)' },
                { slug: '06-8-proyecto', label: 'Proyecto RA6: Integración de una tienda informática online con PHP y MariaDB' },
              ],
            },
            {
              label: '🧭 UP7. Implantación de aplicaciones de ofimática Web',
              collapsed: true,
              items: [
                { slug: '07-ofimatica-web', label: 'Introducción' },
              ],
            },
        ],
        },
      ],
    }),
  ],
});