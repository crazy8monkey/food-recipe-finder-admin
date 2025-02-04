import React, { useState, useEffect, useCallback, useMemo, SyntheticEvent, ChangeEvent } from 'react';
import './styles.scss'
import { 
    useSetRecoilState
} from 'recoil';
import {
    Box,
    Button,
    Autocomplete,
    TextField
} from '@mui/material'
// import { 
//     appMessageState,
//     recipeIngredientsAtom,
// } from '../../../state'
// import { recipeListAtom, associatedRecipesAtom } from '../../../state/recipes'
// import { RecipeService, saveAssociatedRecipes } from '../../services';
// import { AddButton }  from '../../../components';
import { Ingredient } from '../../domain/model/recipe';
import IngredientLine from './ingredient-line';
import AddButton from '../components/add-button';
import { Nutrition } from '../../domain/model/nutrition';

interface RecipeIngredientsProperties {
    ingredients: Ingredient[],
    setIngredients:(list: Ingredient[]) => void;
}

const RecipeIngredients = (props:RecipeIngredientsProperties) => {
    
    const { ingredients, setIngredients } = props;

    const addIngredient = useCallback(() => {
        const currentIngredients = [...ingredients];
        currentIngredients.push({
          measurement: '',
          name: '',
          notes: '',
          ingredient_id: 0
        }); 
        setIngredients(currentIngredients);
    }, [ingredients]);

    const updateIngredient = useCallback((evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
        const { value, name } = evt.target;
        const currentIngredients = [...ingredients];
        const currentIngredient: Ingredient = {...currentIngredients[index]} 
        if(name == "notes") {
            currentIngredient.notes = value;
        }
        if(name == "measurement") {
            currentIngredient.measurement = value;
        }
        
        currentIngredients.splice(index, 1, currentIngredient);
        setIngredients(currentIngredients);
    }, [ingredients])

    const deleteIngredient = useCallback((index: number) => {
        const currentIngredients = [...ingredients];
        currentIngredients.splice(index, 1);
        setIngredients(currentIngredients);
    }, [ingredients])

    const selectIngredient = useCallback((
        evt: SyntheticEvent<Element, Event>, 
        values: Nutrition | null, 
        index: number
    ) => {
        const currentIngredients = [...ingredients];
        const editingIngredient = {...currentIngredients[index]}
        if(values) {
            editingIngredient.ingredient_id = values.id as number;
            currentIngredients.splice(index, 1, editingIngredient);
            setIngredients(currentIngredients);
        }
    }, [ingredients])

    // const UpdateAssociatedRecipes = () => {
    //     const currentAssociatedRecipes = [...associatedRecipes];
    //     const recipeIds = currentAssociatedRecipes.map((recipe) => recipe.id)
    //     saveAssociatedRecipes(recipe_id, recipeIds).then((response) => {
    //       setAppMessage((oldMessage) => "Associated Recipes Saved");
    //     })
    //   }

    return (
        <>
            {ingredients?.map((ingredient: Ingredient, index) => (
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                    <IngredientLine 
                        ingredient={ingredient} 
                        index={index} 
                        selectIngredient={selectIngredient}
                        updateIngredient={updateIngredient}
                        deleteIngredient={deleteIngredient}
                    />
                </div>    
            ))}
            <AddButton onClick={() => addIngredient()} text="ADD INGREDIENT" />
            
        </>
    )
}

export default RecipeIngredients;