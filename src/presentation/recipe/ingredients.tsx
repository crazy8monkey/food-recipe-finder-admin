import React, { useCallback, ChangeEvent, useState, useMemo, useEffect } from 'react';
import './styles.scss'
import { Ingredient } from '../../domain/model/recipe';
import IngredientLine from './ingredient-line';
import { Nutrition } from '../../domain/model/nutrition';
import { Box, Button } from '@mui/material';
import IngredientGrid from './ingredient-grid';

interface RecipeIngredientsProperties {
    ingredients: Ingredient[],
    selectedNutritionList: Nutrition[];
    setIngredients:(list: Ingredient[]) => void;
}

const RecipeIngredients = (props:RecipeIngredientsProperties) => {
    
    const { ingredients, selectedNutritionList, setIngredients } = props;
    const [checked, setChecked] = useState<number[]>([]);

    const handleToggle = useCallback((nutrition_id: number) => {
        const selectedNutrition = selectedNutritionList.find(
            item => item.id === nutrition_id
        );

        if (!selectedNutrition) {
            console.warn(`Nutrition with id ${nutrition_id} not found.`);
            return;
        }

        // Make a copy of current array
        const newIngredients = [...ingredients];

        // Check if item already exists
        const existingIndex = newIngredients.findIndex(
            ing => ing.ingredient_id === nutrition_id
        );

        if (existingIndex != -1) {
            // REMOVE ingredient
            newIngredients.splice(existingIndex, 1);
        } else {
            // ADD ingredient
            newIngredients.push({
                measurement: "",
                name: selectedNutrition.name,
                notes: "",
                ingredient_id: nutrition_id
            });
        }

        // Now update state once
        setIngredients(newIngredients);
    }, [selectedNutritionList, ingredients]);

    const handleCheckedLeft = () => {
        const currentIngredients = [...ingredients];
        for(let id in checked) {
            const selectedNutrition = selectedNutritionList.find(item => item.id == Number(id))
            if(selectedNutrition) {
                currentIngredients.push({
                    measurement: '',
                    name: selectedNutrition.name,
                    notes: '',
                    ingredient_id: Number(id)
                }); 
            }            
        }
        setIngredients(currentIngredients);
    };

    const updateIngredient = useCallback((evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
        const { value, name } = evt.target;
        const currentIngredients = [...ingredients];
        const currentIngredient: Ingredient = {...currentIngredients[index]} 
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
        <>
            <h3 style={{ marginTop:'30px' }}>Ingredients</h3>
            <Box>
                <div className="recipeIngredientList">
                    <div style={{ width:'100%'}}>
                        {ingredients?.map((ingredient: Ingredient, index) => (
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
                        <div style={{ position: 'absolute', top: '0px', bottom: '0px', width: '100%'}}>
                        <IngredientGrid 
                            items={selectedNutritionList}
                            handleToggle={handleToggle} 
                            checkedItems={ingredients.map((i: Ingredient) => i.ingredient_id)} 
                        />
                        </div>
                        
                    </div>
                </div>
            </Box>
        </>
    )
}

export default RecipeIngredients;