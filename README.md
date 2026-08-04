# Simulador ICFES 🎯

Simulador de pruebas ICFES construido con React 18, Vite y Firebase v10 (SDK modular).

## Requisitos previos

- Node.js 18 o superior
- Una cuenta de Firebase con un proyecto creado (Firestore habilitado)

## Instalación

1. Descomprime este ZIP en la ubicación que prefieras.
2. Abre una terminal dentro de la carpeta del proyecto.
3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Crea tu archivo de variables de entorno copiando la plantilla:

   ```bash
   cp .env.example .env
   ```

   En Windows (PowerShell):

   ```powershell
   Copy-Item .env.example .env
   ```

5. Abre `.env` y reemplaza cada valor con las credenciales reales de tu proyecto de Firebase (Configuración del proyecto → Tus apps → SDK de Firebase).

6. En la consola de Firebase, habilita **Firestore Database** (modo producción o prueba, según tu caso).

7. Ejecuta el proyecto en modo desarrollo:

   ```bash
   npm run dev
   ```

8. Abre el navegador en `http://localhost:5173`.

## Estructura del proyecto

```
simulador-icfes/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── firebase/
    │   └── config.js
    ├── services/
    │   └── icfesService.js
    └── components/
        ├── SelectorSimulacro.jsx
        ├── Pregunta.jsx
        └── SimuladorICFES.jsx
```

## Cómo funciona

1. `SelectorSimulacro` permite elegir el área (Matemáticas, Lectura Crítica, Ciencias Naturales, Sociales y Ciudadanas, Inglés) y el modo (práctica libre o cronometrado).
2. Al iniciar, `App.jsx` renderiza `SimuladorICFES` con esa selección.
3. `SimuladorICFES` trae las preguntas desde Firestore vía `icfesService.js` y controla el índice de la pregunta actual y el puntaje.
4. `Pregunta.jsx` muestra una pregunta con cronómetro de 120s por pregunta; si el tiempo se agota, avanza automáticamente.

## Estructura de datos en Firestore

Cada área es una colección (el nombre debe coincidir exactamente con el `id` usado en `SelectorSimulacro.jsx`, ej. `matematicas`). Cada documento dentro de la colección:

```json
{
  "texto": "¿Cuánto es 2+2?",
  "opciones": ["3", "4", "5", "6"],
  "respuestaCorrecta": "4"
}
```

## Próximos pasos sugeridos

- Guardar el historial de resultados por estudiante (requeriría reintroducir autenticación).
- Diferenciar el comportamiento del cronómetro entre modo "práctica libre" y "cronometrado" (ahora mismo ambos usan el mismo temporizador).
- Agregar retroalimentación por pregunta (mostrar si la respuesta fue correcta antes de avanzar).

Nunca subas tu archivo `.env` a un repositorio público — ya está incluido en `.gitignore`.
