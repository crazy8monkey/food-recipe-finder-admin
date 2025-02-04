import React, { useState, useEffect, useCallback } from 'react';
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

interface RecipeIngredientsProperties {
    ingredients: Ingredient[],
    setIngredients:(list: Ingredient[]) => void;
}

const RecipeIngredients = (props:RecipeIngredientsProperties) => {
    const { ingredients, setIngredients } = props;
    

    // useEffect(() => {
    //     if(associatedRecipeListAtom.state === "hasValue") {
    //         setAssociatedRecipes(associatedRecipeListAtom.contents)
    //     }
    // }, [associatedRecipeListAtom.state, associatedRecipeListAtom.contents])

    const addIngredient = useCallback(() => {
        console.log("ingredients => ", ingredients);
        const currentIngredients = [...ingredients];
        currentIngredients.push({
          measurement: '',
          name: '',
          notes: '',
          ingredient_id: 0
        }); 
        setIngredients(currentIngredients);
    }, [ingredients]);

    // const saveIngredients = e => {
    //     const currentIngredients = [...ingredientsList]
    //     RecipeService.UpdateIngredients(recipe_id, currentIngredients).then((response) => {
    //       setAppMessage((oldMessage) => "Ingredients Updated");
    //     });
    // }

    // const updateIngredient = (evt, index) => {
    //     const { value, name } = evt.target;
    //     const currentIngredients = [...ingredientsList];
    //     const ingredientIndex = {...currentIngredients[index]} 
    //     ingredientIndex[name] = value;
    //     currentIngredients.splice(index, 1, ingredientIndex);
    //     setIngredientsList(() => [...currentIngredients]);
    // }

    const deleteIngredient = useCallback((index: number) => {
        // const currentIngredients = [...ingredientsList];
        // currentIngredients.splice(index, 1);
        // setIngredientsList(() => [...currentIngredients]);
    }, [])

    // const selectIngredient = (evt, values, index) => {
    //     const currentIngredients = [...ingredientsList];
    //     const editingIngredient = {...currentIngredients[index]}
    //     editingIngredient.ingredient_id = values.id;
    //     currentIngredients.splice(index, 1, editingIngredient);
    //     setIngredientsList(() => [...currentIngredients]);
    // }

    // const UpdateAssociatedRecipes = () => {
    //     const currentAssociatedRecipes = [...associatedRecipes];
    //     const recipeIds = currentAssociatedRecipes.map((recipe) => recipe.id)
    //     saveAssociatedRecipes(recipe_id, recipeIds).then((response) => {
    //       setAppMessage((oldMessage) => "Associated Recipes Saved");
    //     })
    //   }

    return (
        <>
            {/* <Box style={{margin:'15px 0px'}}>
                <Autocomplete
                    multiple
                    id="tags-outlined"
                    options={recipeList.contents}
                    value={[...associatedRecipes]}
                    getOptionLabel={(option) => `${option.name}`}
                    onChange={(evt, values) => setAssociatedRecipes(values)}
                    filterSelectedOptions
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label="Assocated Recipes"
                            placeholder="Recipe"
                        />
                    )}
                />
            </Box>
            <Box>
                <Button variant="text" onClick={UpdateAssociatedRecipes}>Save</Button>
            </Box> */}
            {ingredients?.map((ingredient: Ingredient, index) => (
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                    <IngredientLine 
                        ingredient={ingredient} 
                        index={index} 
                        // selectIngredient={selectIngredient}
                        // updateIngredient={updateIngredient}
                        deleteIngredient={deleteIngredient}
                    />
                </div>    
            ))}
            <AddButton onClick={() => addIngredient()} text="ADD INGREDIENT" />
            
        </>
    )
}

export default RecipeIngredients;