<div align="center">
  <img src="public/logo.png" alt="FinanTrack" width="320" />

  <p><strong>Gestión de finanzas personales — privada, offline y en soles.</strong></p>

  <p>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
    <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white" />
    <img alt="Capacitor" src="https://img.shields.io/badge/Capacitor-8-119EFF?logo=capacitor&logoColor=white" />
  </p>
</div>

---

## ¿Qué es FinanTrack?

**FinanTrack** es una aplicación de finanzas personales que te ayuda a controlar tus
**ingresos, gastos, ahorros y metas** financieras en un solo lugar. Funciona como
aplicación web y también empaquetada como **app Android (APK)**.

Es **100 % privada y offline**: no hay servidor ni cuenta en la nube. Todos tus datos
viven cifrados en tu propio dispositivo mediante **IndexedDB**.

## ✨ Características

- 📊 **Dashboard** con KPIs del mes, gráfico de evolución de 6 meses y actividad reciente.
- 💸 **Ingresos y gastos** agrupados por mes, con subtotal de cada mes.
- 🐷 **Ahorros** por tipo (mensual, emergencia, reserva) con gráfico de evolución.
- 🎯 **Metas financieras** que se financian **aportando desde tus ahorros**: el dinero
  disponible se descuenta al aportar y la meta se marca *Completada* automáticamente al 100 %.
- 📈 **Proyecciones** y **analítica** con insights automáticos.
- 📄 **Reportes** exportables a PDF.
- 🔐 **Autenticación local** (registro/login) con sesión en el dispositivo.
- 💱 Moneda en **Soles peruanos (S/)** en todos los módulos.
- 📱 **Responsive** y con **modo instalable** como app móvil.

## 🛠️ Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | **Next.js 16** (App Router, export estático) + **React 19** |
| Lenguaje | **TypeScript 5** |
| Estilos | **Tailwind CSS 4** |
| Base de datos local | **Dexie / IndexedDB** |
| Formularios y validación | **react-hook-form** + **Zod 4** |
| Gráficos | **Recharts** |
| Notificaciones | **Sonner** |
| PDF | **jsPDF** + **html2canvas** |
| App nativa | **Capacitor 8** (Android) |

## 🚀 Empezar (desarrollo)

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## 🏗️ Build web (export estático)

```bash
npm run build      # genera la carpeta out/ con HTML/CSS/JS estático
```

## 📱 Generar el APK de Android

Requisitos: **Android Studio** (incluye el SDK y un JDK 21).

```bash
# 1. Compilar la web y sincronizarla con el proyecto Android
npm run app:sync

# 2. Compilar el APK de debug (usa el JDK que trae Android Studio)
cd android
JAVA_HOME="/c/Program Files/Android/Android Studio/jbr" ./gradlew assembleDebug
```

El APK se genera en:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

> 💡 Alternativa: `npm run app:open` abre el proyecto en Android Studio para compilar
> y ejecutar con el botón ▶️ **Run**.

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── (auth)/            # Login y registro
│   └── (dashboard)/       # Dashboard, ingresos, gastos, ahorros,
│                          # metas, proyecciones, analítica, reportes, configuración
├── components/
│   ├── auth/              # Shell de las pantallas de acceso
│   ├── layout/            # Sidebar, TopBar, navegación móvil
│   └── ui/                # Botones, inputs, tarjetas, modal, etc.
├── db/                    # Definición de IndexedDB (Dexie)
├── features/              # Motores de analítica y proyecciones
├── hooks/                 # Hooks por dominio (useDashboard, useGoals, ...)
├── lib/ · utils/          # Formatters, fechas, agrupado por mes, validaciones
└── types/                 # Tipos de dominio
```

## 🔒 Privacidad

FinanTrack no envía tus datos a ningún servidor. Toda la información financiera se
almacena localmente en tu dispositivo. Esto implica que **los datos no se sincronizan
entre dispositivos**: cada teléfono o navegador tiene su propia base de datos.

---

<div align="center">
  <sub>Hecho con 💙 — tu dinero, tu control.</sub>
</div>
