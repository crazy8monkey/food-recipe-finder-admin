import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import { Link } from "react-router-dom";

import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';


import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { nutritionListAtom } from '../../state/nutrition';
import { appMessageState } from '../../state/app'

import NutritionService from '../../services/nutrition.service';
import PaginationActions from '../../components/pagination-actions/pagination-actions.component';

const Nutrition = () => {

    const [nutritionList, setNutritionList] = useRecoilStateLoadable(nutritionListAtom);
    const [newNutrition, setNewNutrition] = React.useState("");
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const setAppMessage = useSetRecoilState(appMessageState);

    const emptyRows =
        page > 0 ? Math.max(0, (1 + page) * rowsPerPage - nutritionList.contents.length) : 0;

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };


    const saveIntrution = () => {
        const currentIngredients = [...nutritionList.contents];
        const nutritionPersist = { 
            ingredient: newNutrition, 
            nutrition: '' 
        }
        NutritionService.Add(nutritionPersist).then((response) => {
            
            currentIngredients.push({
                ingredient_id: response.ingredient_id,
                ...nutritionPersist
            });

            setNewNutrition("");
            setNutritionList(() => [...currentIngredients]);
            setAppMessage((oldMessage) => "Ingredient Added");
        })
    }


    const removeNutrition = (nutrition_id) => {
        const currentIngredients = [...nutritionList.contents];
        NutritionService.Remove(nutrition_id).then((response) => {
            const ingredientIndex = currentIngredients.findIndex(nutrition => nutrition.nutrition_id == nutrition_id);
            currentIngredients.splice(ingredientIndex, 1);
            setNutritionList(() => [...currentIngredients]);
            setAppMessage((oldMessage) => "Ingredient Removed");
        })
      }


    return (
        <Container>
            <Box style={{margin: '0px 0px 15px 0px'}}>
                <Typography variant='h2'>Nutrition</Typography>
            </Box>

            {nutritionList.state === "hasError" && 
                <Box>There is some problem!</Box>
            }

            {nutritionList.state === "loading" && 
                <Box>Loading...</Box>
            }

            {nutritionList.state === "hasValue" && 
                <>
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
                    <TableContainer component={Paper}>
                        <Table aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell align="left">Ingredient</TableCell>
                                    <TableCell align="right"></TableCell>
                                </TableRow>
                            </TableHead>
                        </Table>
                        <TableBody>
                                {(rowsPerPage > 0
                                    ? nutritionList.contents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    : nutritionList.contents
                                ).map((ingredient) => 
                                    <TableRow key={ingredient.ingredient_id}>
                                        <TableCell align="left">
                                            <Link to={`/settings/ingredient/${ingredient.ingredient_id}`}>
                                                {ingredient.ingredient}  
                                            </Link>
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton edge="end" aria-label="delete">
                                                <DeleteIcon onClick={() => removeNutrition(ingredient.ingredient_id)} />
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
                                    count={nutritionList.contents.length}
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
                    </TableContainer>

                </>
            }

        </Container>
    )
}

export default Nutrition;