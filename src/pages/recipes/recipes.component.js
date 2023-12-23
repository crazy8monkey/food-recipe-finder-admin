
import React from 'react';

import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { Link } from "react-router-dom";

import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';

import './recipes.component.styles.scss';
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { appMessageState } from '../../state/app'
import { recipeListAtom } from '../../state/recipes'
import { pageListAtom } from '../../state/pages'

import { RecipeService } from '../../services/index';
import { PageService } from '../../services/index';


import PaginationActions from '../../components/pagination-actions/pagination-actions.component';

import CustomTabPanel from '../../components/tab-panel/tab-panel.component';


const Recipes = () => {

  const [tabIndex, setTabIndex] = React.useState(0);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const setAppMessage = useSetRecoilState(appMessageState);

  const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
  const [pageList, setPageList] = useRecoilStateLoadable(pageListAtom);
  

  
  const removeRecipe = id => {
    RecipeService.Remove(id).then((response) => {
      const newRecipeResults = [...recipeList.contents];
      const recipeIndex = newRecipeResults.findIndex((recipe) => recipe.recipe_id === id);
      newRecipeResults.splice(recipeIndex, 1);
      
      setRecipeList(() => [...newRecipeResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    });
  }

  const removePage = id => {
    PageService.Remove(id).then((response) => {
      const newPageResults = [...pageList.contents];
      const pageIndex = newPageResults.findIndex((page) => page.page_od === id);
      newPageResults.splice(pageIndex, 1);
      
      setPageList(() => [...newPageResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    })
  }

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - recipeList?.contents.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };


  return (
      <Container>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
            <Tab label="Recipes"/>
            <Tab label="Pages"/>
          </Tabs>
        </Box>

        <CustomTabPanel value={tabIndex} index={0}>
          {recipeList.state === "hasError" && 
            <div>There is some problem!</div>
          }

          {recipeList.state === "loading" &&
            <div>Loading...</div>
          }

          {recipeList.state === "hasValue" &&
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
                        <Link to={`/edit/${recipe.recipe_id}`}>
                          {recipe.name}  
                        </Link>
                          
                      </TableCell>
                      <TableCell align="left">
                        {recipe.categories.map((category, index) => 
                          <div key={index}>{category}</div>
                        )}
                      </TableCell>
                      <TableCell align="left">
                        {recipe.visible === 1 && 
                          <Checkbox disabled checked />
                        }
                        {recipe.visible === 0 && 
                          <Checkbox disabled />
                        }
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
                      ActionsComponent={PaginationActions}
                    />
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>
          }

          
        </CustomTabPanel>

        <CustomTabPanel value={tabIndex} index={1}>
          {pageList.state === "hasError" && 
            <div>There is some problem!</div>
          }

          {pageList.state === "loading" &&
            <div>Loading...</div>
          }

          {pageList.state === "hasValue" &&
            <TableContainer component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell align="left">Name</TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pageList.contents.map((page) => 
                    <TableRow key={page.page_id}>
                      <TableCell align="left">
                        <Link to={`/page/edit/${page.page_id}`}>
                          {page.page_name}  
                        </Link>
                      </TableCell>
                      <TableCell align="right">
                        <IconButton edge="end" aria-label="delete" onClick={() => removePage(page.page_id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
          </TableContainer>
          }
        </CustomTabPanel>
        
      </Container>
    );
}


export default Recipes;