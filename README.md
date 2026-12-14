# Perrodex

Misión M6 · Boss Final: Next.js — Web Development I.

Catálogo de razas de perro hecho con Next.js 16 (App Router), JavaScript y Tailwind CSS v4. Cada raza de la Dog API tiene una ficha numerada con fotos al azar y sus subrazas, y en cada ficha se pueden apuntar avistamientos: los perros de esa raza que te cruzas por la calle.

## Cómo probarlo

Instala las dependencias con npm install y ejecuta npm run dev. No hace falta ninguna clave, porque la Dog API es pública.

Abre http://localhost:3000 y pulsa Ver el catálogo. En /razas cada tarjeta lleva su número de ficha. Entra en una raza, por ejemplo /razas/beagle, y apunta un avistamiento con el nombre del perro y dónde lo viste. Si lo envías vacío, los errores salen junto a cada campo. Al guardar aparece un aviso que se va solo y el contador sube. Una raza que no existe, como /razas/gatito, da la página 404.

npm run lint revisa el código, npm run format ordena las clases con prettier-plugin-tailwindcss y npm run build genera la versión de producción.

## Estructura

- app: solo las rutas. Cada page.js, layout.js, loading.js, error.js y not-found.js exporta su componente de components, porque Next.js necesita esos archivos ahí. También está la API en app/api/avistamientos/route.js.
- components: los componentes en .jsx. RootLayout, Cabecera y Pie forman el marco; Home es la portada; RazasLayout, ListadoRazas, TarjetaRaza y CargandoCatalogo forman el catálogo; FichaRaza, GaleriaFotos, Avistamientos y FormAvistamiento forman la ficha; NoEncontrado y PantallaError son las páginas de 404 y de error.
- lib: datos y lógica sin interfaz. dogApi.js pide las razas y las fotos, razas.js calcula el número de ficha y busca razas, schemas.js tiene los esquemas de Zod, avistamientos.js guarda los avistamientos en memoria y clienteAvistamientos.js los envía desde el navegador.

Los avistamientos se guardan en la memoria del servidor, así que se borran al reiniciarlo. En Vercel cada instancia tiene su propia memoria, así que allí pueden desaparecer entre visitas: es una limitación aceptada porque el proyecto no lleva base de datos.

## Uso de IA

Utilicé Claude Code con dos papeles separados, como pide el enunciado. Una IA Constructora escribió el código y los commits, y una IA Correctora revisó cada fase sin ver las explicaciones de la primera, solo la rúbrica, la teoría y el código. En cada fase anoté qué se criticó, qué se cambió y qué se rechazó.

Prompt utilizado: «Rehaz la app entera, sin nada de tema 7, crea los commits desde 0 y todo, toma como ejemplo esta página web, pero no le metas tanto Tailwind». La página de ejemplo era mi proyecto de la misión 5, Modo Siesta, del que copia el estilo del código y del README. Los tests del tema 7 los dejé fuera a propósito: renuncio a ese bonus.

En cada fase la Constructora comprobó que npm run lint y npm run build pasaban y probó las rutas con curl: las fichas que existen dan 200, y /razas/gatito y /razas/Beagle dan 404. A la API se le mandó un avistamiento válido (201), datos cortos, JSON roto y un cuerpo null (400), una raza inexistente (404) y un GET (405). El formulario se probó en Chrome sin interfaz: enviarlo vacío, corregir un campo, guardar y esperar a que el aviso desaparezca. También se revisó la web a 360 y 1280 píxeles.

La Correctora encontró errores que no había visto. La ficha esperaba a las fotos y, si fallaban, caía la página entera, así que ahora las fotos cargan aparte dentro de un Suspense. La pantalla de error culpaba siempre a la Dog API aunque el fallo fuera otro. Y tras un error del servidor el foco no iba al primer campo con error, como sí pasaba con la validación del navegador.

## Autopsia

1. Grupo de rutas para el loading: el archivo loading.js está en app/razas/(listado) y no en app/razas. Si envolviera también la ficha, Next.js empezaría a responder con un 200 antes de saber si la raza existe, y /razas/gatito daría «no existe» con un 200. Descarté ponerlo en app/razas, que era lo más directo, porque perdía el 404 real.

2. Guardar con fetch y router.refresh(): el formulario envía el avistamiento al Route Handler y después pide a Next.js que vuelva a pintar la ficha en el servidor, que ya lee la lista actualizada. Descarté una Server Action porque la rúbrica pide un Route Handler consumido desde la app, y TanStack Query porque añadía una librería entera para una sola petición.

## Créditos

Razas e imágenes de la Dog API (dog.ceo), con fotos del Stanford Dogs Dataset.
