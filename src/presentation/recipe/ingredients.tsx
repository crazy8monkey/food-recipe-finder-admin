import './styles.scss'
import { Box, Chip } from '@mui/material';
import IngredientGrid from './ingredient-grid';
import { RecipeIngredient } from '../../domain/model/recipe';
import { Ingredient } from '../../domain/model/ingredient';
import { IngredientInput } from './ingredient-input';

interface RecipeIngredientsProperties {
    recipeId?: string;
    ingredients: RecipeIngredient[];
    selectableIngredients: Ingredient[];
    onToggle: (ingredient: RecipeIngredient) => void;
    onImported: () => void;
}

const RecipeIngredients = (props: RecipeIngredientsProperties) => {
    const { recipeId, ingredients, selectableIngredients, onToggle, onImported } = props;

    return (
        <div className="ingredientListWrapper">
            <h3 style={{ marginTop:'30px' }}>Ingredients</h3>
            <IngredientInput recipeId={recipeId} onImported={onImported} />
            <div className="recipeIngredientList">
                <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1 }}>
                    {ingredients.map((ingredient) => (
                        <Chip
                            key={ingredient.ingredient_id}
                            label={ingredient.name}
                            onDelete={() => onToggle(ingredient)}
                        />
                    ))}
                </Box>
                <div className="selectIngredientList">
                    <IngredientGrid
                        items={selectableIngredients}
                        handleToggle={onToggle}
                        checkedItems={ingredients.map((ingredient) => ingredient.ingredient_id)}
                    />
                </div>
            </div>
        </div>
    )
}

export default RecipeIngredients;
