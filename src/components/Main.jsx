import IngredientsList from "./main/IngredientsList"
import ClaudeRecipe from "./main/ClaudeRecipe"

import React from 'react'

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])

    const ingredientsItems = ingredients.map(ingredient => (
        <li>{ingredient}</li>
    ))

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    const [isShown, setIsShown] = React.useState(false)

    function showRecipe() {
        setIsShown(true)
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
                toggleShow={showRecipe}
            />}

            {isShown && <ClaudeRecipe />}
        </main>
    )
}