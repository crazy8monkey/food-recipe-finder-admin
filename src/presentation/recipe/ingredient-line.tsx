import React, { useState, useEffect, useMemo, SyntheticEvent, ChangeEvent } from 'react';
import './styles.scss'
import {
    Autocomplete,
    Box,
    TextField,
  } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { Ingredient } from '../../domain/model/recipe';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutritionList } from '../../domain/use-case/use-get-ingredients';
import { Nutrition } from '../../domain/model/nutrition';
//{ingredient, index, , updateIngredient, deleteIngredient }
interface IngredientLineProperties {
    index: number;
    ingredient: Ingredient;
    deleteIngredient: (id: number) => void;
    updateIngredient: (
        evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, 
        index: number
    ) => void;
    selectIngredient:(
        evt: SyntheticEvent<Element, Event>, 
        values: Nutrition | null, 
        index: number
    ) => void;
}

const IngredientLine = (props: IngredientLineProperties) => {
    const { index, ingredient, deleteIngredient, updateIngredient, selectIngredient } = props;

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])
    
    const nutritionList = useGetNutritionList(ingredientAdapter);

    
    return (
        <Box className="ingredientLine">
            <Box>
                <TextField 
                    label="Measurement" 
                    name="measurement"
                    fullWidth
                    value={ingredient.measurement} 
                    onChange={(evt) => updateIngredient(evt, index)}
                    variant="standard"
                />
            </Box>
            <Box sx={{ width: '200px', margin: '0px 10px'}}>
            {nutritionList.isError && 
                <div>There is some problem!</div>
            }

            {nutritionList.isLoading  &&
                <div>Loading...</div>
            }

            {nutritionList.data &&
                <Autocomplete
                id="size-small-standard"
                size="small"
                options={nutritionList.data}
                value={nutritionList.data.find((option) => option.id === ingredient.ingredient_id) || null}
                getOptionLabel={(option) => option.name}  
                onChange={(evt, values) => selectIngredient(evt, values, index)}    
                renderInput={(params) => (
                    <TextField
                        {...params}
                        variant="standard"
                        label="Ingredient"
                        placeholder="Ingredient"
                    />
                )}
            />
            }
                
                
            </Box>
            <Box sx={{ width: '300px'}}>
                <TextField 
                    label="Option" 
                    name="notes"
                    fullWidth
                    value={ingredient.notes}
                    onChange={(evt) => updateIngredient(evt, index)}
                    variant="standard" />
            </Box>
            <Box>
                <DeleteIcon onClick={() => deleteIngredient(index)} />
            </Box>
        </Box>
    )
}

export default IngredientLine;