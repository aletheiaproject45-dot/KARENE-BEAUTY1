# Karene Beauty — Tu estilo en casa

App web progresiva (PWA) para la gestión completa de **Karene Beauty**, una casa de belleza a domicilio en Argentina.

## Módulos

| Módulo | Descripción |
|--------|-------------|
| **Clientas** | Base de clientes enriquecida con foto, perfil capilar, cumpleaños, aniversario, historial de visitas |
| **Fechas** | Centro de alertas de cumpleaños/aniversarios con compositor de ofertas y envío por WhatsApp |
| **Estilista IA** | Genera 3 peinados (Práctico, Business, Beauty) a partir de una foto + tipo de rostro |
| **Servicios** | Catálogo editable con precio propio vs. precio de mercado |
| **Consejos** | Artículos expandibles sobre cuidado capilar |
| **Contabilidad** | Dashboard con gráficos de ingresos vs egresos, balance mensual |
| **Transacciones** | CRUD de ingresos y egresos con filtros por fecha y categoría |
| **Insumos** | Inventario de stock con alertas de nivel mínimo y registro de compras |
| **Viáticos** | Registro de gastos de movilidad vinculables a clienta |

## Tecnología

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite + PWA
- **Backend**: Supabase (PostgreSQL + Edge Functions + Storage)
- **IA**: Seedream 5 (`doubao/seedream-5`) vía Edge Functions
- **Gráficos**: Recharts
- **Fechas**: date-fns

## Instalación

```bash
# 1. Clonar
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Supabase

# 3. Ejecutar migraciones en Supabase SQL Editor
# Copiar el contenido de supabase/migrations/20240825000001_init.sql

# 4. Crear bucket 'images' público en Supabase Storage
# Políticas: permitir lectura/escritura en ai-all/*

# 5. Desplegar Edge Functions
# supabase functions deploy ai-image-submit-karene
# supabase functions deploy ai-image-status-karene

# 6. Iniciar
npm run dev
```

## Build para producción

```bash
npm run build
```

Los archivos estáticos se generan en `dist/`. Se pueden desplegar en Vercel, Netlify, o GitHub Pages.

## Identidad visual

- **Colores**: Cobre `#C88F6A`, Negro `#1B1B1B`, Beige `#E7D6C4`, Crema `#FFF8F3`
- **Tipografía**: Playfair Display (títulos), Inter (cuerpo), Dancing Script (acentos)
- **Eslogan**: "Vos elegís el lugar, Karene lleva el estilo"

## Licencia

Uso personal exclusivo para Karene Beauty.
