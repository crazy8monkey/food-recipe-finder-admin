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
import { SnackBarContext } from '../../context/snackbar';
import { useSaveIngredient } from '../../domain/use-case/ingredient/use-save-ingredient';
import PaginationContainer from '../components/pagination-container';
import { Ingredient } from '../../domain/model/ingredient';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { useRemoveIngredient } from '../../domain/use-case/ingredient/use-remove-ingredient';

const IngredientList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const nutritionList = useGetIngredients(ingredientAdapter);
    const { mutateAsync: removeIngredientAsync } = useRemoveIngredient(ingredientAdapter)
    const { mutateAsync: saveIngredientAsync} = useSaveIngredient(ingredientAdapter)

    const [newNutrition, setNewNutrition] = useState("");
   
    const saveIntrution = useCallback(async() => {
        await saveIngredientAsync({ 
            name: newNutrition, 
            affiliate_link: ''
        });
        setMessage("Ingredient Added");
        setNewNutrition('');
    }, [newNutrition, saveIngredientAsync, setMessage, setNewNutrition]);

    const removeNutrition = useCallback(async(nutritionId: string) => {
        await removeIngredientAsync(nutritionId);
        setMessage("Ingredient Removed");
    }, [setMessage, removeIngredientAsync])

    const columns = [  
        { 
            key: "name", 
            label: "Ingredient",
            render: (row: Ingredient) => (
                <Link to={`/ingredients/${row.ingredient_id}`}>
                    {row.name}  
                </Link>
            ),
            filterable: true
        },
         { 
            key: "affiliant_link", 
            label: "Affiliant Link",
            render: (row: Ingredient) => (
                <>
                    {row.affiliate_link !== "" && 
                        <Link to={row.affiliate_link} target='_blank'>
                            View Product  
                        </Link>
                    }
                </>
            ),
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: Ingredient) => (
                <IconButton color="error" onClick={() => removeNutrition(row.ingredient_id as string)}>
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
            <PaginationContainer 
                rowKey="ingredient_id" 
                queryResult={nutritionList} 
                columns={columns} 
            />
        </>
    )
}

export default IngredientList;
