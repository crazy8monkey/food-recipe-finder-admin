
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
import Button from '@mui/material/Button';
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


const PagesList = () => {

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const setAppMessage = useSetRecoilState(appMessageState);

  const [pageList, setPageList] = useRecoilStateLoadable(pageListAtom);
  

  const removePage = id => {
    PageService.Remove(id).then((response) => {
      const newPageResults = [...pageList.contents];
      const pageIndex = newPageResults.findIndex((page) => page.page_od === id);
      newPageResults.splice(pageIndex, 1);
      
      setPageList(() => [...newPageResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    })
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  return (
      <Container>
        <Box>
          <Button href="/pages/add" variant="text">ADD PAGE</Button>
        </Box>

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
                    <TableRow key={page.id}>
                      <TableCell align="left">
                        <Link to={`/page/edit/${page.id}`}>
                          {page.name}  
                        </Link>
                      </TableCell>
                      <TableCell align="right">
                        <IconButton edge="end" aria-label="delete" onClick={() => removePage(page.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
          </TableContainer>
          }

      </Container>
    );
}


export default PagesList;