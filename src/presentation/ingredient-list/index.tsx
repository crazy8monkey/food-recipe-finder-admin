import { useState } from 'react';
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
import { ingredientRepository } from '../../repositories';
import { useRunAction } from '../hooks/use-run-action';
import { useSaveIngredient } from '../../domain/use-case/ingredient/use-save-ingredient';
import PaginationContainer from '../components/pagination-container';
import { Ingredient } from '../../domain/model/ingredient';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { useRemoveIngredient } from '../../domain/use-case/ingredient/use-remove-ingredient';

const IngredientList = () => {
    const runAction = useRunAction();
    const [newIngredient, setNewIngredient] = useState("");

    const ingredientList = useGetIngredients(ingredientRepository);
    const { mutateAsync: removeIngredientAsync } = useRemoveIngredient(ingredientRepository);
    const { mutateAsync: saveIngredientAsync } = useSaveIngredient(ingredientRepository);

    const saveIngredient = () => runAction(async () => {
        await saveIngredientAsync({ name: newIngredient, affiliate_link: '' });
        setNewIngredient('');
    }, { success: "Ingredient Added", failure: "Unable to add ingredient" });

    const removeIngredient = (ingredientId: string) => runAction(
        () => removeIngredientAsync(ingredientId),
        { success: "Ingredient Removed", failure: "Unable to remove ingredient" }
    );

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
            key: "affiliate_link", 
            label: "Affiliate Link",
            render: (row: Ingredient) => row.affiliate_link && (
                <Link to={row.affiliate_link} target='_blank'>View Product</Link>
            ),
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: Ingredient) => (
                <IconButton color="error" aria-label={`Delete ${row.name}`} onClick={() => removeIngredient(row.ingredient_id)}>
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
                        label="Add Nutrition" 
                        variant="outlined" 
                        fullWidth
                        value={newIngredient}
                        onChange={(evt) => setNewIngredient(evt.target.value)}
                    />
                    <Button variant="text" onClick={saveIngredient}>Save</Button>
                </Box>
            </Container>
            <PaginationContainer 
                rowKey="ingredient_id" 
                queryResult={ingredientList} 
                columns={columns} 
            />
        </>
    )
}

export default IngredientList;
