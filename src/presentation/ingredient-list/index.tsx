import React, { useState, useMemo, useCallback } from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState } from 'recoil';
import {
    Container,
    Typography,
    Box,
    TextField,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableFooter,
    TablePagination,
    IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetIngredients } from '../../domain/use-case/use-get-ingredients';
import { appMessageState } from '../../state/app';
import { useRemoveIngedient } from '../../domain/use-case/use-remove-ingredient';
import PaginationActions from '../components/pagination-actions';
import { Ingredient } from '../../domain/model/ingredient';

const IngredientList = () => {

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const nutritionList = useGetIngredients(ingredientAdapter)
    const { mutateAsync: removeIngredientAsync } = useRemoveIngedient(ingredientAdapter)

    const [newNutrition, setNewNutrition] = useState("");
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);
    const setAppMessage = useSetRecoilState(appMessageState);


    const emptyRows =
        page > 0 && nutritionList.data ? Math.max(0, (1 + page) * rowsPerPage - nutritionList.data.length) : 0;

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // const saveIntrution = () => {
    //     const currentIngredients = [...nutritionList];
    //     const nutritionPersist = { 
    //         name: newNutrition, 
    //         nutrition: ''
    //     }
    //     IngredientService.Add(nutritionPersist).then((response) => {
    //         currentIngredients.push({
    //             id: response.id,
    //             ...nutritionPersist
    //         });

    //         setNewNutrition("");
    //         setNutritionList(() => [...currentIngredients]);
    //         setAppMessage((oldMessage) => "Ingredient Added");
    //     })
    // }

    const removeNutrition = useCallback(async(nutritionId: number) => {
        await removeIngredientAsync(nutritionId);
        setAppMessage(() => "Ingredient Removed");
    }, [ingredientAdapter])

    return (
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
             {/* <Button variant="text" onClick={() => saveIntrution()}>Save</Button> */}
            </Box>

            {nutritionList.isError && 
                <div>There is some problem!</div>
            }

            {nutritionList.isLoading  &&
                <div>Loading...</div>
            }

            {nutritionList.data &&
                <TableContainer component={Paper}>
                    <Table style={{ width: '100%' }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="left">Ingredient</TableCell>
                                <TableCell>Product Count</TableCell>
                                <TableCell align="right"></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(rowsPerPage > 0
                                ? nutritionList.data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                : nutritionList.data
                            ).map((ingredient: Ingredient) => 
                                <TableRow key={ingredient.id}>
                                    <TableCell align="left">
                                        <Link to={`/ingredients/${ingredient.id}`}>
                                            {ingredient.name}  
                                        </Link>
                                    </TableCell>
                                    <TableCell align="left">
                                        {ingredient.product_count}
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton edge="end" aria-label="delete">
                                            <DeleteIcon onClick={() => removeNutrition(ingredient.id as number)} />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            )}   
                            {emptyRows > 0 && (
                                <TableRow style={{ height: 53 * emptyRows }}>
                                    <TableCell colSpan={6} />
                                </TableRow>
                            )}
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TablePagination
                                    rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                                    colSpan={3}
                                    count={nutritionList.data.length}
                                    rowsPerPage={rowsPerPage}
                                    page={page}
                                    SelectProps={{
                                        inputProps: {
                                            'aria-label': 'rows per page',
                                        },
                                        native: true,
                                    }}
                                    onPageChange={handleChangePage}
                                    onRowsPerPageChange={handleChangeRowsPerPage}
                                    ActionsComponent={PaginationActions}
                                />
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableContainer>
            }

            
        </Container>
    )
}

export default IngredientList;