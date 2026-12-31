import React, { useCallback } from 'react';
import './styles.scss'
import { Box, Chip } from '@mui/material';
import IngredientGrid from './ingredient-grid';
import { Recipe, RecipeIngredient } from '../../domain/model/recipe';
import { Ingredient } from '../../domain/model/ingredient';
import { IngredientInput } from './ingredient-input';
import { UseQueryResult } from '@tanstack/react-query';

interface RecipeIngredientsProperties {
    ingredients: RecipeIngredient[],
    setIngredients: React.Dispatch<React.SetStateAction<RecipeIngredient[]>>;
    recipeId?: string;
    selectedNutritionList: Ingredient[];
    recipeUseQuery: UseQueryResult<Recipe>
}

const RecipeIngredients = (props:RecipeIngredientsProperties) => {
    
    const { recipeId, ingredients, selectedNutritionList, recipeUseQuery, setIngredients } = props;
    
    
    const handleToggle = useCallback((ingredient: Ingredient) => {
        const ingredient_id = ingredient.ingredient_id;
        if (!ingredient_id) return;

        setIngredients(current =>
            current.some(item => item.ingredient_id === ingredient_id)
                ? current.filter(item => item.ingredient_id !== ingredient_id)
                : [...current, { name: ingredient.name, ingredient_id }]
        );
    }, [setIngredients]);

    const deleteIngredient = useCallback((index: number) => {
        const currentIngredients = [...ingredients];
        currentIngredients.splice(index, 1);
        setIngredients(currentIngredients);
    }, [ingredients, setIngredients])

    return (
        <div className="ingredientListWrapper">
            <h3 style={{ marginTop:'30px' }}>Ingredients</h3>
            <Box>
                <IngredientInput 
                    recipeId={recipeId}
                    recipeUseQuery={recipeUseQuery}
                />
                <div className="recipeIngredientList">
                    
                    <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1 }}>
                        {ingredients.map((ingredient: RecipeIngredient, index) => (
                            <Chip
                                key={ingredient.ingredient_id ?? index}
                                label={ingredient.name}
                                onDelete={() => deleteIngredient(index)}
                            />
                        ))}
                    </Box>
                    <div className="selectIngredientList">
                        <IngredientGrid 
                            items={selectedNutritionList}
                            handleToggle={handleToggle}
                            checkedItems={ingredients.map((i: RecipeIngredient) => i.ingredient_id)} 
                        />
                    </div>
                </div>
            </Box>
        </div>
    )
}

export default RecipeIngredients;