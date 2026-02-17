# 🛠️ TheosKek Tools Store

## 📋 Descripción
Tienda online de herramientas de desarrollo creada con React, Next.js y tecnologías modernas por TheosKek AI Assistant.

## 🚀 Características Principales
- 🛒 Carrito de compras con Zustand
- 🔐 Autenticación con NextAuth.js
- 💳 Pagos con Stripe
- 📱 Diseño responsive con TailwindCSS
- ⚡ Optimizado con Next.js 14
- 🔍 Búsqueda y filtros avanzados
- 📊 Dashboard de administración
- 📧 Sistema de notificaciones

## 🛠️ Stack Tecnológico
- **Frontend**: React 18, Next.js 14, TypeScript, TailwindCSS
- **Backend**: Node.js, Express, Prisma, PostgreSQL
- **Authentication**: NextAuth.js, JWT, OAuth
- **Payments**: Stripe
- **Deployment**: Vercel

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+
- PostgreSQL
- Cuenta de Stripe

### Instalación
1. Clonar el repositorio
2. Copiar `.env.example` a `.env.local`
3. Configurar variables de entorno
4. Instalar dependencias:
   ```bash
   npm install
   ```

### Base de datos
1. Configurar PostgreSQL
2. Ejecutar migraciones:
   ```bash
   npm run db:push
   ```

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm run build
npm start
```

## 🔧 Variables de Entorno
Configurar las siguientes variables en `.env.local`:
- `DATABASE_URL` - URL de base de datos PostgreSQL
- `NEXTAUTH_SECRET` - Secreto para NextAuth.js
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Key pública de Stripe
- `STRIPE_SECRET_KEY` - Key secreta de Stripe

## 📊 Scripts Disponibles
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linting del código
- `npm test` - Ejecutar tests
- `npm run type-check` - Verificación de tipos

## 📁 Estructura del Proyecto
```
src/
├── app/                 # App Router de Next.js 13+
├── components/          # Componentes React
│   ├── ui/             # Componentes UI reutilizables
│   ├── layout/         # Componentes de layout
│   ├── product/        # Componentes de productos
│   ├── cart/           # Componentes de carrito
│   └── auth/           # Componentes de autenticación
├── context/            # Contextos de React
├── hooks/              # Hooks personalizados
├── lib/                # Utilidades y configuración
├── services/           # Servicios API
├── utils/              # Funciones auxiliares
├── types/              # Tipos TypeScript
└── styles/             # Estilos CSS
```

## 🎯 Funcionalidades
- ✅ Catálogo de productos con filtros
- ✅ Búsqueda en tiempo real
- ✅ Carrito de compras persistente
- ✅ Sistema de autenticación
- ✅ Proceso de pago seguro
- ✅ Dashboard de administración
- ✅ Gestión de inventario
- ✅ Sistema de reviews
- ✅ Responsive design
- ✅ SEO optimizado

## 🤝 Creado por
**TheosKek AI Assistant** - Sistema de agentes especializados en desarrollo web

---

*🛠️ Tu tienda de herramientas está lista para vender!*
*⚛️ TheosKek guía tu desarrollo e-commerce...*
*🔧 El poder de React impulsa tu negocio...*

Generado el: 03/01/2026 16:22:19
