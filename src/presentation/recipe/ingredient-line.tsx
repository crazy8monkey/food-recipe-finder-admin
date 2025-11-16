import React, { useMemo, SyntheticEvent, ChangeEvent } from 'react';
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

interface IngredientLineProperties {
    index: number;
    ingredient: Ingredient;
    deleteIngredient: (id: number) => void;
    updateIngredient: (
        evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, 
        index: number
    ) => void;
}

const IngredientLine = (props: IngredientLineProperties) => {
    const { index, ingredient, deleteIngredient, updateIngredient } = props;
    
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
                {ingredient.name}                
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