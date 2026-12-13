# EF Diseño Web: Gestión Social y Desarrollo Territorial

Sitio informativo de una carrera nueva de la Facultad de Ciencias Sociales de la Universidad Continental.
Evaluación Final del curso **Diseño Web**, trabajo individual de **Juan Carlos Granda Ramos**.

Es un proyecto académico: la carrera, los cursos y las fechas son inventados y el sitio no es oficial.

- **Sitio publicado:** https://juancarlosgranda.github.io/ef-diseno-web/
- **Repositorio:** https://github.com/Juancarlosgranda/ef-diseno-web

## Cómo abrirlo

Haz doble clic en `index.html`. Bootstrap está incluido en el proyecto, así que funciona sin internet y sin servidor.

## Páginas

- `index.html`: portada con carrusel, lo que se aprende, datos de la carrera y llamado a la admisión.
- `programa.html`: cursos por año en un acordeón, perfil del egresado y campo laboral.
- `admision.html`: pasos para postular, fechas y formulario de solicitud con validación.

## Estructura

```
.
├── index.html
├── programa.html
├── admision.html
├── css/
│   ├── bootstrap.min.css
│   └── styles.css      → mis estilos (mobile first)
├── js/
│   ├── bootstrap.bundle.min.js
│   └── main.js         → texto del carrusel y validación del formulario
└── img/                → fotos del carrusel (.webp), ilustraciones SVG y favicon
```

## Créditos

- [Bootstrap 5.3.3](https://getbootstrap.com/) (licencia MIT).
- Colores tomados de la web de la [Universidad Continental](https://ucontinental.edu.pe/).
- Las ilustraciones SVG son originales, hechas para este trabajo.
- Fotos del carrusel, de [Unsplash](https://unsplash.com) (licencia de Unsplash), recortadas a 1280 × 800 en .webp:

| Archivo | Autor | Foto original |
| --- | --- | --- |
| `img/campo.webp` | Adrian Dascal | [Ver en Unsplash](https://unsplash.com/photos/woman-wearing-multicolored-traditional-dress-VI_Kv4JYrlo) |
| `img/taller.webp` | The Climate Reality Project | [Ver en Unsplash](https://unsplash.com/photos/selective-focus-photography-of-people-sitting-on-chairs-while-writing-on-notebooks-Hb6uWq0i4MI) |
| `img/datos-equipo.webp` | Vitaly Gariev | [Ver en Unsplash](https://unsplash.com/photos/four-people-collaborating-around-a-table-with-charts-M79HJGCKYk0) |
