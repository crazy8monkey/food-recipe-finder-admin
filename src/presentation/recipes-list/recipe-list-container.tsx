import { useState } from "react";
import { Recipe } from "../../domain/model/recipe";
import { Checkbox, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow } from "@mui/material";
import { Link } from "react-router-dom";
import DeleteIcon from '@mui/icons-material/Delete';
import PaginationActions from "../components/pagination-container/actions";
import { Category } from "../../domain/model/category";

interface MainRecipesProps {
    currentRecipes: Recipe[],
    removeRecipe: (recipe_id: string) => void;
}

const RecipeListContainer = (props: MainRecipesProps) => {
    const { currentRecipes, removeRecipe } = props;
    const [recipes] = useState<Recipe[]>(currentRecipes);

    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);

    const emptyRows =
    page > 0 && recipes ? Math.max(0, (1 + page) * rowsPerPage - recipes.length) : 0;

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
      };

    return (
        <TableContainer component={Paper}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="left">Recipe</TableCell>
                        <TableCell align="left">Categories</TableCell>
                        <TableCell align="left">Visibility</TableCell>
                        <TableCell align="right"></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {(rowsPerPage > 0
                        ? recipes?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        : recipes
                    ).map((recipe: Recipe) =>  
                        <TableRow key={recipe.recipe_id}>
                            <TableCell align="left">
                                <Link to={`/recipes/edit/${recipe.recipe_id}`}>
                                    {recipe.name}  
                                </Link>                          
                            </TableCell>
                            <TableCell align="left">
                                {recipe.categories && 
                                <>
                                    {recipe.categories.map((category:Category) => 
                                        <div key={category.category_id}>{category.name}</div>
                                    )}
                                </>
                                }
                            </TableCell>
                            <TableCell align="left">
                                {recipe.visible === "1" ? (
                                    <Checkbox disabled checked />
                                ) : (
                                    <Checkbox disabled />
                                )}
                            </TableCell>
                            <TableCell align="right">
                                <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(recipe.recipe_id as string)}>
                                <DeleteIcon />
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
                            count={recipes.length}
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
    )
}

export default RecipeListContainer;