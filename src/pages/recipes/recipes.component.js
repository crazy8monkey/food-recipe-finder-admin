
import React from 'react';

import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Link } from "react-router-dom";

import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import Box from '@mui/material/Box';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';

import './recipes.component.styles.scss';
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { appMessageState } from '../../state/app'
import { recipeListAtom } from '../../state/recipes'
import { RecipeService } from '../../services/index';

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}


const Recipes = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const setAppMessage = useSetRecoilState(appMessageState);

  const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
  
  const removeRecipe = id => {
    RecipeService.Remove(id).then((response) => {
      const newRecipeResults = [...recipeList.contents];
      const recipeIndex = newRecipeResults.findIndex((recipe) => recipe.recipe_id === id);
      newRecipeResults.splice(recipeIndex, 1);
      
      setRecipeList(() => [...newRecipeResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    });
  }

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - recipeList.contents.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (recipeList.state === "hasError") {
    return <Container maxWidth="sm"> There is some problem! </Container>;
  }

  if (recipeList.state === "loading") {
    return <Container maxWidth="sm">Loading...</Container>;
  }

  if (recipeList.state === "hasValue") {
    return (
      <Container>
        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="left">Recipe</TableCell>
                <TableCell align="left">Additions</TableCell>
                <TableCell align="left">Categories</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(rowsPerPage > 0
                ? recipeList.contents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                : recipeList.contents
              ).map((recipe) =>  
                <TableRow key={recipe.recipe_id} component={Link} to={`/edit/${recipe.recipe_id}`}>
                  <TableCell align="left">
                      {recipe.name}
                  </TableCell>
                  <TableCell align="left">
                    {recipe.additions.map((addition, index) => 
                      <div key={index}>{addition}</div>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {recipe.categories.map((category, index) => 
                      <div key={index}>{category}</div>
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(recipe.recipe_id)}>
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
                  ActionsComponent={TablePaginationActions}
                />
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>
      </Container>
    );
  }
  
}


export default Recipes;