import './styles.scss';
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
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
    Box,
    Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
import { appMessageState } from '../../state'
import { pageListAtom } from '../../state/pages'
import { PageService } from '../../services';

const PagesList = () => {

  const currentPageListAtom = useRecoilValueLoadable(pageListAtom);
  const setAppMessage = useSetRecoilState(appMessageState);
  const [pageList, setPageList] = useState([]);
  

  useEffect(() => {
    if(currentPageListAtom.state === "hasValue") {
      setPageList(currentPageListAtom.contents)
    }
  }, [currentPageListAtom.state, currentPageListAtom.contents])

  const removePage = id => {
    PageService.Remove(id).then((response) => {
      const newPageResults = [...pageList.contents];
      const pageIndex = newPageResults.findIndex((page) => page.page_od === id);
      newPageResults.splice(pageIndex, 1);
      
      setPageList(() => [...newPageResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    })
  }

  return (
      <Container>
        <Box>
          <Button href="/pages/add" variant="text">ADD PAGE</Button>
        </Box>

        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="left">Name</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pageList.map((page) => 
                <TableRow key={page.id}>
                  <TableCell align="left">
                    <Link to={`/pages/edit/${page.id}`}>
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
      </Container>
    );
}


export default PagesList;