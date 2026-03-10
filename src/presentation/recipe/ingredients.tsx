import React, { useCallback, ChangeEvent } from 'react';
import './styles.scss'
import IngredientLine from './ingredient-line';
import { Box } from '@mui/material';
import IngredientGrid from './ingredient-grid';
import { RecipeIngredient } from '../../domain/model/recipe';
import { Ingredient } from '../../domain/model/ingredient';
import { IngredientInput } from './ingredient-input';
import { UseQueryResult } from '@tanstack/react-query';

interface RecipeIngredientsProperties {
    recipeId?: string;
    ingredients: RecipeIngredient[],
    selectedNutritionList: Ingredient[];
    setIngredients:(list: RecipeIngredient[]) => void;
    ingredientsUseQuery:UseQueryResult<RecipeIngredient[]>;
}

const RecipeIngredients = (props:RecipeIngredientsProperties) => {
    
    const { recipeId, ingredients, selectedNutritionList, setIngredients, ingredientsUseQuery } = props;
    
    const handleToggle = useCallback((ingredient_id: string) => {
        const selectedNutrition = selectedNutritionList.find(
            item => item.ingredient_id === ingredient_id
        );

        if (!selectedNutrition) {
            console.warn(`Nutrition with id ${ingredient_id} not found.`);
            return;
        }

        const newIngredients = [...ingredients];
        const existingIndex = newIngredients.findIndex(
            ing => ing.ingredient_id === ingredient_id
        );

        if (existingIndex !== -1) {
            newIngredients.splice(existingIndex, 1);
        } else {
            newIngredients.push({
                measurement: "",
                name: selectedNutrition.name,
                notes: "",
                ingredient_id
            });
        }

        console.log("newIngredients => ", newIngredients);

        setIngredients(newIngredients);
    }, [selectedNutritionList, ingredients, setIngredients]);

    const updateIngredient = useCallback((evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
        const { value, name } = evt.target;
        const currentIngredients = [...ingredients];
        const currentIngredient: RecipeIngredient = {...currentIngredients[index]} 
        if(name === "notes") {
            currentIngredient.notes = value;
        }
        if(name === "measurement") {
            currentIngredient.measurement = value;
        }
        
        currentIngredients.splice(index, 1, currentIngredient);
        setIngredients(currentIngredients);
    }, [ingredients, setIngredients])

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
                    ingredientsUseQuery={ingredientsUseQuery}
                />
                <div className="recipeIngredientList">
                    
                    <div style={{ width:'100%'}}>
                        {ingredients?.map((ingredient: RecipeIngredient, index) => (
                            <div style={{ margin: '0px 0px 11px 0px' }} key={index}>
                                <IngredientLine 
                                    ingredient={ingredient} 
                                    index={index} 
                                    updateIngredient={updateIngredient}
                                    deleteIngredient={deleteIngredient}
                                />
                            </div>    
                        ))}
                    </div>
                    <div className="selectIngredientList">
                        <div style={{ position: 'absolute', top: '50px', bottom: '0px', width: '100%'}}>
                            <IngredientGrid 
                                items={selectedNutritionList}
                                handleToggle={handleToggle}
                                checkedItems={ingredients.map((i: RecipeIngredient) => i.ingredient_id)} 
                            />
                        </div>
                    </div>
                </div>
            </Box>
        </div>
    )
}

export default RecipeIngredients;