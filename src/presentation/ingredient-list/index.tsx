import React, { useState, useMemo, useCallback, useContext } from 'react';
import { Link } from "react-router-dom";
import {
    Container,
    Typography,
    Box,
    TextField,
    IconButton,
    Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutritionList } from '../../domain/use-case/use-get-ingredients';
import { useRemoveNutrition } from '../../domain/use-case/use-remove-nutrition';
import { Nutrition } from '../../domain/model/nutrition';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveNutrition } from '../../domain/use-case/use-save-nutrition';
import PaginationContainer from '../components/pagination-container';

const IngredientList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const nutritionList = useGetNutritionList(ingredientAdapter);
    const { mutateAsync: removeIngredientAsync } = useRemoveNutrition(ingredientAdapter)
    const { mutateAsync: saveNutritionAsync} = useSaveNutrition(ingredientAdapter)

    const [newNutrition, setNewNutrition] = useState("");
   
    const saveIntrution = useCallback(async() => {
        await saveNutritionAsync({ 
            nutrition: {
                name: newNutrition, 
                nutrition: ''
            }
        });
        setMessage("Ingredient Added");
        setNewNutrition('');
    }, [newNutrition, saveNutritionAsync, setMessage, setNewNutrition]);

    const removeNutrition = useCallback(async(nutritionId: number) => {
        await removeIngredientAsync(nutritionId);
        setMessage("Ingredient Removed");
    }, [setMessage, removeIngredientAsync])

        const columns = [  
        { 
            key: "name", 
            label: "Ingredient",
            render: (row: Nutrition) => (
                <Link to={`/ingredients/${row.id}`}>
                    {row.name}  
                </Link>
            ),
        },
        { 
            key: "product_count", 
            label: "Product Count",
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: Nutrition) => (
                <IconButton color="error" onClick={() => removeNutrition(row.id as number)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <>
            <Container>
                <Box style={{margin: '0px 0px 15px 0px'}}>
                    <Typography variant='h2'>Nutrition</Typography>
                </Box>
                <Box style={{margin: "0px 0px 15px 0px"}}>
                    <TextField 
                        id="outlined-basic" 
                        label="Add Nutrition" 
                        variant="outlined" 
                        fullWidth
                        value={newNutrition}
                        onChange={(evt) => setNewNutrition(evt.target.value)}
                    />
                    <Button variant="text" onClick={() => saveIntrution()}>Save</Button>
                </Box>
            </Container>
            <PaginationContainer queryResult={nutritionList} columns={columns} />
        </>
    )
}

export default IngredientList;