# Encuesta de la clase

Laboratorio 1 de Programación Integrativa de Componentes Web. Interfaz de la Encuesta con tres pantallas apiladas: registro, preguntas y administración. Todavía no tiene estado: los formularios se ven pero no guardan nada.

## Cómo ejecutar

Requisitos: Node 22 y Git.

```bash
git clone https://github.com/rashellpinos/encuesta.git
cd encuesta
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (normalmente http://localhost:5173/).

## Estructura

- `src/data/questions.js`: las 3 preguntas de prueba.
- `src/components/`: un componente por archivo.
  - `Header` y `Footer`: título de la app y pie.
  - `Panel`: sección con título que recibe su contenido por `children`.
  - `RegisterForm`: nombre, correo y carrera.
  - `QuestionCard`: pregunta con su progreso; recibe sus opciones por `children`.
  - `ChoiceOption`: una opción de respuesta (radio).
  - `TextAnswer`: respuesta de texto.
  - `AdminQuestionForm`: formulario para agregar una pregunta.
- `src/App.jsx`: compone las tres pantallas, cada una dentro de un `Panel`.

Los datos llegan a los componentes por props: ninguno lee `questions` desde dentro.

## Declaración de uso de IA

Usé Claude (Anthropic) para las siguientes actividades:

- Los comandos de Git y GitHub para el repositorio.
- Una revisión del proyecto contra la rúbrica, que detectó la falta de la etiqueta `header`.
- La redacción de este README.
- Los estilos CSS de `src/index.css` con colores de la ESPE.