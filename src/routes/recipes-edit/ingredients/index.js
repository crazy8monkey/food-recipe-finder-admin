import React, { useState, useEffect } from 'react';
import '../../recipes-edit/styles.scss'
import { 
    useSetRecoilState,
    useRecoilValueLoadable
} from 'recoil';
import {
    Box,
    Button
} from '@mui/material'
import { 
    appMessageState,
    recipeIngredientListAtom,
} from '../../../state'
import { RecipeService } from '../../../services';
import { AddButton }  from '../../../components';
import IngredientLine from './line'

const RecipeIngredients = ({ recipe_id }) => {

    const ingredientsAtom = useRecoilValueLoadable(recipeIngredientListAtom(recipe_id));
    const [ingredientsList, setIngredientsList] = useState([]);

    const setAppMessage = useSetRecoilState(appMessageState);

    useEffect(() => {
        if(ingredientsAtom.state === "hasValue") {
            setIngredientsList(ingredientsAtom.contents)
        }
    }, [ingredientsAtom.state, ingredientsAtom.contents])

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

    return (
        <>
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