# Chef Claude

<p align="center">
  <strong>A warm, ingredient-first recipe generator powered by React, Vite, and Hugging Face.</strong>
</p>

<p align="center">
  Turn a few ingredients into a markdown recipe suggestion with a clean UI, a soft loading state, and a simple flow that feels more like cooking than configuration.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000000" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" />
  <img src="https://img.shields.io/badge/Markdown-Ready-000000?style=for-the-badge" alt="Markdown" />
  <img src="https://img.shields.io/badge/Hugging%20Face-Inference-FFD21E?style=for-the-badge" alt="Hugging Face Inference" />
</p>

<p align="center">
  <img src="./public/preview_1.png" alt="Chef Claude preview" width="100%" />
</p>

## What It Does

Chef Claude helps you turn what is already in your kitchen into a usable recipe idea.

- Add ingredients one at a time
- Build a live list of ingredients on hand
- Generate a recipe after you have a few items together
- Render the model response as markdown for a nicer reading experience
- Show a subtle loading state while the recipe is being generated

## Visual Preview

<table>
  <tr>
    <td><img src="./public/preview_1.png" alt="Chef Claude preview 1" width="100%" /></td>
    <td><img src="./public/preview_2.png" alt="Chef Claude preview 2" width="100%" /></td>
    <td><img src="./public/preview_3.png" alt="Chef Claude preview 3" width="100%" /></td>
  </tr>
</table>

## Stack

- React 19
- Vite
- `@huggingface/inference`
- `react-markdown`
- CSS

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Hugging Face token

Create a `.env` file in the project root:

```bash
VITE_HF_ACCESS_TOKEN=your_hugging_face_token_here
```

### 3. Start the app

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint across the project

## How It Works

1. You enter ingredients in the form.
2. The app stores them in a running list.
3. Once there are enough ingredients, you can request a recipe.
4. `src/services/ai.js` sends the ingredient list to Hugging Face Inference using DeepSeek.
5. The response comes back in markdown and is rendered with `react-markdown`.

## Project Map

```text
public/
  favicon.svg
  preview_1.png
  preview_2.png
  preview_3.png
src/
  assets/
  components/
    Header.jsx
    Main.jsx
    main/
      ClaudeRecipe.jsx
      IngredientsList.jsx
  services/
    ai.js
  App.jsx
  App.css
  main.jsx
```

## Environment Notes

- The app expects `VITE_HF_ACCESS_TOKEN` to be present at runtime.
- The recipe prompt and model selection live in [`src/services/ai.js`](/home/parson/Projects/ChefClaude/src/services/ai.js).
- If you want to swap models or tune the prompt, that file is the place to start.

## License

No license has been added yet. If you plan to publish or share the project, add one that matches your intent.
