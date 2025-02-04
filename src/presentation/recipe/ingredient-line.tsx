import React, { useState, useEffect } from 'react';
import './styles.scss'
import {
    Autocomplete,
    Box,
    TextField,
  } from '@mui/material'
import { 
    useRecoilValueLoadable, 
} from 'recoil';
// import { 
//     ingredientListAtom,
// } from '../../../state'
import DeleteIcon from '@mui/icons-material/Delete';
import { Ingredient } from '../../domain/model/recipe';
//{ingredient, index, selectIngredient, updateIngredient, deleteIngredient }
interface IngredientLineProperties {
    index: number;
    ingredient: Ingredient;
    deleteIngredient: (id: number) => void;
}

const IngredientLine = (props: IngredientLineProperties) => {
    const { index, ingredient, deleteIngredient } = props;
    // const ingredientListAtomValue = useRecoilValueLoadable(ingredientListAtom);
    // const [ingredientList, setIngredientList] = useState([]);
    
    // useEffect(() => {
    //     if(ingredientListAtomValue.state === "hasValue") {
    //         setIngredientList(ingredientListAtomValue.contents)
    //     }
    // }, [ingredientListAtomValue.state, ingredientListAtomValue.contents])

    return (
        <Box className="ingredientLine">
            <Box>
                <TextField 
                    label="Measurement" 
                    name="measurement"
                    fullWidth
                    value={ingredient.measurement} 
                    //onChange={(evt) => updateIngredient(evt, index)}
                    variant="standard"
                />
            </Box>
            <Box sx={{ width: '200px', margin: '0px 10px'}}>
                {/* <Autocomplete
                    id="size-small-standard"
                    size="small"
                    options={ingredientList}
                    value={ingredientList.find((option) => option.id === ingredient.ingredient_id) || null}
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
                /> */}
            </Box>
            <Box sx={{ width: '300px'}}>
                <TextField 
                    label="Option" 
                    name="notes"
                    fullWidth
                    //value={ingredient.notes}
                    //onChange={(evt) => updateIngredient(evt, index)}
                    variant="standard" />
            </Box>
            <Box>
                <DeleteIcon onClick={() => deleteIngredient(index)} />
            </Box>
        </Box>
    )
}

export default IngredientLine;