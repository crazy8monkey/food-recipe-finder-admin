import './styles.scss';
import React, { useCallback, useMemo, useState } from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';

import {
  IconButton,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Box,
  Button,
  TableFooter,
  TablePagination
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
//import { appMessageState } from '../../state'
//import { recipeListAtom } from '../../state/recipes'
import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useRemoveRecipe } from '../../domain/use-case/use-remove-recipe';
import PaginationActions from '../components/pagination-actions';


const RecipesList = () => {

  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  const { mutateAsync: removeRecipeAsync} = useRemoveRecipe(recipeAdapter)

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  // const setAppMessage = useSetRecoilState(appMessageState);
  //const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
  

  const removeRecipe = useCallback((id: number) => {
    removeRecipeAsync(id).then((response) => {
      // const newRecipeResults = [...recipeList.contents];
      // const recipeIndex = newRecipeResults.findIndex((recipe) => recipe.recipe_id === id);
      // newRecipeResults.splice(recipeIndex, 1);
      
      // setRecipeList(() => [...newRecipeResults]);
      //setAppMessage((oldMessage) => "Recipe Removed");
    })
  }, [])

  // const emptyRows =
  //   page > 0 ? Math.max(0, (1 + page) * rowsPerPage - recipeList?.contents.length) : 0;

  const emptyRows = 0;

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement>, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLButtonElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
      <Container>
        <Box>
          <Button href="/recipes/add" variant="text">ADD RECIPE</Button>
        </Box>
{/* 
        {recipeList.state === "hasError" && 
          <div>There is some problem!</div>
        }

        {recipeList.state === "loading" &&
          <div>Loading...</div>
        } */}

        {/* {recipeList.state === "hasValue" &&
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
                    ? recipeList.contents?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    : recipeList?.contents
                  ).map((recipe) =>  
                    <TableRow key={recipe.recipe_id}>
                      <TableCell align="left">
                        <Link to={`/recipes/edit/${recipe.id}`}>
                          {recipe.name}  
                        </Link>
                          
                      </TableCell>
                      <TableCell align="left">
                        {recipe.categories.map((category, index) => 
                          <div key={index}>{category}</div>
                        )}
                      </TableCell>
                      <TableCell align="left">
                        {recipe.visible === true ? (
                          <Checkbox disabled checked />
                        ) : (
                          <Checkbox disabled />
                        )}
                      </TableCell>
                      <TableCell align="right">
                        <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(recipe.id)}>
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
                      count={recipeList.contents.length}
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
        }   */}
      </Container>
    );
}


export default RecipesList;