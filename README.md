# Documentación del Proyecto: **FocusMe**

## 📌 1. Portada

**Proyecto:** FocusMe
**Tipo:** Aplicación de Productividad estilo Notion
**Escuela:** Escuela Preparatoria Regional de Tala
**Materia:** TAE (Taller de Programación)
**Tecnologías utilizadas:** JavaScript, React, Expo, Supabase
**Autor:** _Kaleb de Jesús Nuñez Ibarra - Hugo Cuevas Gallo_
**Fecha:** _21 de Noviembre del 2025_

---

## 📖 2. Introducción

FocusMe es una aplicación de productividad inspirada en Notion, diseñada para ayudar a los estudiantes y usuarios en general a organizar sus tareas, metas y proyectos de manera clara y eficiente. El proyecto fue desarrollado dentro del Taller de Programación, aplicando tecnologías modernas tanto del frontend como del backend.

La aplicación demuestra conceptos fundamentales de desarrollo web y móvil, como manejo de interfaces, autenticación de usuarios, manejo de base de datos en la nube y diseño centrado en la experiencia del usuario.

---

## 🎯 3. Objetivo del Proyecto

El objetivo principal es crear una aplicación funcional que permita:

- Registrar usuarios.
- Iniciar sesión con credenciales reales almacenadas en una base de datos.
- Gestionar notas, tareas o bloques de información.
- Mantener un diseño moderno, limpio y atractivo.

Además, se busca que el estudiante aplique los conocimientos adquiridos durante el taller y se familiarice con herramientas profesionales usadas en la industria.

---

## 🧩 4. Descripción General de la Aplicación

FocusMe funciona como un espacio personal donde cada usuario puede anotar ideas, tareas, recordatorios y proyectos. Está inspirada en la estructura modular de Notion, brindando flexibilidad y fluidez.

### Características principales:

- **Pantalla de inicio de sesión y registro** conectada a Supabase.
- **Autenticación** con verificación de usuario existente.
- **Interfaz moderna** construida con React + Expo.
- **Base de datos en la nube** con Supabase como backend.
- **Animaciones visuales** con Framer Motion.
- **Estructura extensible**, lo que permite agregar funciones futuras como recordatorios, temporizadores o calendario.

---

## 🛠 5. Tecnologías Utilizadas

### **Frontend / UI**

- **JavaScript** como lenguaje principal.
- **React** para la estructura de componentes.
- **Expo** para facilitar desarrollo multiplataforma.
- **React Native Web** para soportar web.
- **Framer Motion** para animaciones.
- **Ionicons** para iconografía.

### **Backend / Base de Datos**

- **Supabase**: plataforma de backend como servicio que incluye:

  - Autenticación
  - Base de datos Postgres
  - API generada automáticamente

---

## 🗄 6. Base de Datos

FocusMe utiliza una tabla principal llamada **users**, con el siguiente esquema:

| Campo      | Tipo                | Descripción                            |
| ---------- | ------------------- | -------------------------------------- |
| id         | int (autoincrement) | Identificador único                    |
| username   | text                | Nombre del usuario                     |
| password   | text                | Contraseña (actualmente sin encriptar) |
| created_at | timestamp           | Fecha de creación                      |

Se pueden agregar tablas adicionales en el futuro, como:

- notes
- tasks
- projects

---

## 📐 7. Arquitectura del Proyecto

```
FocusMe
│
├── /components
│   └── UI reutilizable
│
├── /screens
│   ├── LoginScreen.js
│   └── HomeScreen.js
│
├── /lib
│   └── supabase.js (cliente configurado)
│
├── App.js
└── package.json
```

La app está organizada en pantallas principales y librerías auxiliares, siguiendo buenas prácticas de React.

---

## 🖥 8. Funcionalidades Implementadas

### ✔️ Login / Register

- Verifica que el usuario exista en Supabase.
- Comprueba la contraseña.
- Permite crear nuevas cuentas.

### ✔️ Manejo de estado con React

- Captura de inputs.
- Mensajes de error.
- Transición entre login y registro.

### ✔️ Diseño moderno

- Fondos con glow.
- Tarjetas con efecto glass.
- Estilo minimalista.

---

## 🧪 9. Pruebas Realizadas

Las pruebas incluyeron:

- Registro de nuevos usuarios.
- Intentos con usuario duplicado.
- Inicio de sesión con contraseña incorrecta.
- Manejo de errores de red.
- Visualización en diferentes resoluciones.

---

## 📚 10. Conclusiones

FocusMe es un proyecto que demuestra el uso de herramientas modernas de desarrollo, combinando diseño atractivo, funcionalidad real y conexión a base de datos. La experiencia permitió aprender sobre:

- Autenticación con Supabase.
- Diseño de UI profesional.
- Manejo de estados y eventos en React.
- Arquitectura modular.

El proyecto tiene potencial para expandirse e incluir funciones avanzadas como temporizadores Pomodoro, sincronización en la nube, o un sistema de notas más completo.

---

## 🔗 11. Referencias

- Documentación oficial de Supabase
- Documentación de React
- Documentación de Expo
- Ejemplos de UI en Dribbble y Notion

---

**Fin del documento**
