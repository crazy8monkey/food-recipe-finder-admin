

const RecipeInstructions = ({ recipe_id }) => {
    const instructionsListAtomValue = useRecoilValueLoadable(recipeInstructionsListAtom(recipe_id));
    
}
export default RecipeInstructions;