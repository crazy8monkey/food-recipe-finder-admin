import React, { useState, useEffect } from 'react';
import '../../recipes-edit/styles.scss'
import { 
    useSetRecoilState,
    useRecoilValueLoadable,
    useRecoilStateLoadable
} from 'recoil';
import {
    Box,
    Button,
    Autocomplete,
    TextField
} from '@mui/material'
import { 
    appMessageState,
    recipeIngredientsAtom,
} from '../../../state'
import { recipeListAtom, associatedRecipesAtom } from '../../../state/recipes'
import { RecipeService, saveAssociatedRecipes } from '../../../services';
import { AddButton }  from '../../../components';
import IngredientLine from './line'

const RecipeIngredients = ({ recipe_id }) => {

    const ingredientsAtom = useRecoilValueLoadable(recipeIngredientsAtom(recipe_id));
    const associatedRecipeListAtom = useRecoilValueLoadable(associatedRecipesAtom(recipe_id));
    const [ingredientsList, setIngredientsList] = useState([]);
    const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
    const [associatedRecipes, setAssociatedRecipes] = useState([])
    

    const setAppMessage = useSetRecoilState(appMessageState);

    useEffect(() => {
        if(ingredientsAtom.state === "hasValue") {
            setIngredientsList(ingredientsAtom.contents)
        }
    }, [ingredientsAtom.state, ingredientsAtom.contents])

    useEffect(() => {
        if(associatedRecipeListAtom.state === "hasValue") {
            setAssociatedRecipes(associatedRecipeListAtom.contents)
        }
    }, [associatedRecipeListAtom.state, associatedRecipeListAtom.contents])

    const addIngredient = () => {
        const currentIngredients = [...ingredientsList];
        currentIngredients.push({
          measurement: '',
          name: '',
          notes: '',
          ingredient_id: 0
        }); 
        setIngredientsList(() => [...currentIngredients]);
      }

    const saveIngredients = e => {
        const currentIngredients = [...ingredientsList]
        RecipeService.UpdateIngredients(recipe_id, currentIngredients).then((response) => {
          setAppMessage((oldMessage) => "Ingredients Updated");
        });
    }

    const updateIngredient = (evt, index) => {
        const { value, name } = evt.target;
        const currentIngredients = [...ingredientsList];
        const ingredientIndex = {...currentIngredients[index]} 
        ingredientIndex[name] = value;
        currentIngredients.splice(index, 1, ingredientIndex);
        setIngredientsList(() => [...currentIngredients]);
    }

    const deleteIngredient = (index) => {
        const currentIngredients = [...ingredientsList];
        currentIngredients.splice(index, 1);
        setIngredientsList(() => [...currentIngredients]);
    }

    const selectIngredient = (evt, values, index) => {
        const currentIngredients = [...ingredientsList];
        const editingIngredient = {...currentIngredients[index]}
        editingIngredient.ingredient_id = values.id;
        currentIngredients.splice(index, 1, editingIngredient);
        setIngredientsList(() => [...currentIngredients]);
    }

    const UpdateAssociatedRecipes = () => {
        const currentAssociatedRecipes = [...associatedRecipes];
        const recipeIds = currentAssociatedRecipes.map((recipe) => recipe.id)
        saveAssociatedRecipes(recipe_id, recipeIds).then((response) => {
          setAppMessage((oldMessage) => "Associated Recipes Saved");
        })
      }

    return (
        <>
            <Box style={{margin:'15px 0px'}}>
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
            </Box>
            {ingredientsList?.map((ingredient, index) => (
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
            <Box>
                <Button variant="text" onClick={saveIngredients}>Save</Button>
            </Box>
        </>
    )
}

export default RecipeIngredients;