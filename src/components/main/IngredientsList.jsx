export default function IngredientsList(props) {
    
    return (
        <>
            <section className="ingredient-list">
                <h2>Ingredients on hand: </h2>
                <ul aria-live="polite">
                    {props.ingredients}
                </ul>
            </section>
            
            {props.ingredients.length > 3 &&
            <section className="get-recipe-container">
                <article>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </article>
                <button onClick={props.getRecipe} disabled={props.isLoading}>
                    {props.isLoading ? "Loading..." : "Get a recipe"}
                </button>
            </section>}
        </>
    )
}
