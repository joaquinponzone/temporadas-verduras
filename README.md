# De Temporada

Guía de frutas y verduras de temporada para el **hemisferio sur**. Explorá por estación, buscá lo que quieras y descubrí en qué momento está cada alimento en su punto.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

---

## Qué hace

- **Por estación**: Primavera, Verano, Otoño e Invierno (calendario sur).
- **Búsqueda** por nombre, categoría o descripción.
- **Filtros** por tipo: Verdura, Fruta, Hortaliza.
- **Orden** A–Z / Z–A o el que venga por defecto.
- **Detalle** de cada alimento: mejor momento, consejo de cocina y conservación, y en qué otras estaciones está.

Todo en español y pensado para Argentina / Río de la Plata.

---

## Cómo correrlo

```bash
# Dependencias
npm install

# Desarrollo
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

```bash
# Build
npm run build

# Producción
npm start
```

---

## Estructura del proyecto

```
temporadas-verduras/
├── src/
│   ├── app/              # App Router: layout, página principal, estilos globales
│   ├── components/        # UI: cards, filtros, búsqueda, modal, theme toggle
│   │   └── ui/            # Primitivas Shadcn/Radix
│   ├── lib/               # Datos estacionales y utilidades
│   └── hooks/             # Hooks (toast, etc.)
├── public/
├── package.json
├── tsconfig.json
└── next.config.mjs
```

- **Datos**: todo está en `src/lib/seasonal-data.ts` (alimentos, estaciones, categorías). Sin API ni base de datos.
- **Alias**: `@/` apunta a `src/` (ej. `@/components/...`, `@/lib/...`).

---

## Stack

| Área        | Tecnología                          |
|------------|--------------------------------------|
| Framework  | Next.js 16 (App Router)              |
| UI         | React 19, Tailwind CSS 4, Radix UI   |
| Idioma     | TypeScript 5.7                       |
| Iconos     | Lucide React                        |
| Tema       | next-themes (claro/oscuro)          |
| Analytics  | Vercel Analytics (opcional)          |

---

## Scripts

| Comando       | Descripción              |
|---------------|--------------------------|
| `npm run dev` | Servidor de desarrollo   |
| `npm run build` | Build de producción   |
| `npm start`   | Servidor de producción   |
| `npm run lint`| ESLint                   |

---

## Licencia

Proyecto de uso libre. Los datos de temporadas son orientativos (hemisferio sur).

Hecho con ♥ por [@joaquinponzone](https://github.com/joaquinponzone).
