# Background Changer

A simple **background changing** application powered by *react library bundled by vite*.

### Learning Outcomes

- Setup a basic React App Base via Vite.
- Setup TailwindCss in the vite-react app.
- The wiring of files/modules/components to render onto the screen. `ReactDOM.createRoot().render()`.
- React Functional Components and JSX basics.
- State and Event Handlers in React.

### Setup (React and Tailwind)

1. Create a React App Base via Vite by running the following command in terminal

    `npm create vite@latest`
  
    Then provide the *project name*, select `React` as ***framework*** and `Javascript` as ***variant***.

2. To setup TailwindCss run the following command in terminal
    `npm install tailwindcss @tailwindcss/vite`

    Then in the *vite.config.js* file import `tailwindcss` and add it into the **plugins array**.

    ```javascript
    import { defineConfig } from 'vite'
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
      plugins: [
        tailwindcss(),
      ],
    })
    ```
    Then in your main css file add the following line at the top
    `@import "tailwindcss";`