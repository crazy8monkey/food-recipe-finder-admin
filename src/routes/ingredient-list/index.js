import React from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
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
import { 
    appMessageState,
    ingredientListAtom
 } from '../../state'
import { IngredientService } from '../../services';
import { PaginationActions } from '../../components';

const IngredientList = () => {

    const [nutritionList, setNutritionList] = useRecoilStateLoadable(ingredientListAtom);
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
            name: newNutrition, 
            nutrition: '',
            amazon_link: ''
        }
        IngredientService.Add(nutritionPersist).then((response) => {
            currentIngredients.push({
                id: response.id,
                ...nutritionPersist
            });

            setNewNutrition("");
            setNutritionList(() => [...currentIngredients]);
            setAppMessage((oldMessage) => "Ingredient Added");
        })
    }

    const removeNutrition = (nutrition_id) => {
        const currentIngredients = [...nutritionList.contents];
        IngredientService.Remove(nutrition_id).then((response) => {
            const ingredientIndex = currentIngredients.findIndex(nutrition => nutrition.id === nutrition_id);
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
                        <Table style={{ width: '100%' }} aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell align="left">Ingredient</TableCell>
                                    <TableCell>Product Count</TableCell>
                                    <TableCell align="right"></TableCell>
                                </TableRow>
                            </TableHead>
                        </Table>
                        <TableBody>
                        {(rowsPerPage > 0
                            ? nutritionList.contents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : nutritionList.contents
                        ).map((ingredient) => 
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
                                        <DeleteIcon onClick={() => removeNutrition(ingredient.id)} />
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

export default IngredientList;