import IngredientsList from "./main/IngredientsList"
import ClaudeRecipe from "./main/ClaudeRecipe"

export default function Main() {
    const ingredients = ["Chicken breasts", "Most of the main spices", "Olive oil", "Heavy cream", "Chicken broth", "Parmesan cheese", "Spinach"]

    const ingredientsItems = ingredients.map(ingredient => (
        <li>{ingredient}</li>
    ))


    return (
        <main>
            <form action="">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient" 
                />
                <button>Add ingredient</button>
            </form>

            <IngredientsList 
                ingredients={ingredientsItems}
            />

            <ClaudeRecipe />
        </main>
    )
}