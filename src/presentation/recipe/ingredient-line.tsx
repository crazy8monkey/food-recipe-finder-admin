import React from 'react';
import './styles.scss'
import {
    Box,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { RecipeIngredient } from '../../domain/model/recipe';

interface IngredientLineProperties {
    index: number;
    ingredient: RecipeIngredient;
    deleteIngredient: (id: number) => void;
}

const IngredientLine = (props: IngredientLineProperties) => {
    const { index, ingredient, deleteIngredient } = props;
    
    return (
        <Box className="ingredientLine">
            <Box sx={{ width: '200px', margin: '0px 10px'}}>
                {ingredient.name}                
            </Box>
            <Box>
                <DeleteIcon onClick={() => deleteIngredient(index)} />
            </Box>
        </Box>
    )
}

export default IngredientLine;