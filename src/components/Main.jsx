import IngredientsList from "./main/IngredientsList"
import ClaudeRecipe from "./main/ClaudeRecipe"
import React from 'react'
import { getRecipeFromDeepSeek } from "../services/ai"

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState(false)
    const [isLoading, setIsLoading] = React.useState(false)

    const ingredientsItems = ingredients.map(ingredient => (
        <li>{ingredient}</li>
    ))

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    async function getRecipe() {
        setIsLoading(true)
        setRecipe(false)

        try {
            const recipeMarkdown = await getRecipeFromDeepSeek(ingredients)
            setRecipe(recipeMarkdown)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main>
            <form action={addIngredient}>
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient" 
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 &&
            <IngredientsList 
                ingredients={ingredientsItems}
                getRecipe={getRecipe}
                isLoading={isLoading}
            />}

            {isLoading && (
                <section className="suggested-recipe-container loading" aria-live="polite" aria-busy="true">
                    <div className="circle" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </section>
            )}

            {recipe && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
}
