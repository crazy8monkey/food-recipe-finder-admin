import React from 'react';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Paper from '@mui/material/Paper';
import { Link } from "react-router-dom";

import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { settingCategoriesListAtom } from '../../state/settings';
import { appMessageState } from '../../state/app'

import CategoriesService from '../../services/categories.service';
import CustomTabPanel from '../../components/tab-panel/tab-panel.component';
import PaginationActions from '../../components/pagination-actions/pagination-actions.component';

const Settings = () => {

    const [tabIndex, setTabIndex] = React.useState(0);
    const [categories, setCategories] = useRecoilStateLoadable(settingCategoriesListAtom);
    const [page, setPage] = React.useState(0);
    const [newCategory, setNewCategory] = React.useState("");
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    const setAppMessage = useSetRecoilState(appMessageState);

    const emptyRows =
        page > 0 ? Math.max(0, (1 + page) * rowsPerPage - categories.contents.length) : 0;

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
    
    const saveCategory = () => {
        const currentCategories = [...categories.contents];
        const categoryPersist = { "category": newCategory, analyze_category: 0 }
        CategoriesService.Add(categoryPersist).then((response) => {
            
            currentCategories.push({
                category_id: response.category_id,
                category: newCategory,
                analyze_category: 0
            });

            setNewCategory("");
            setCategories(() => [...currentCategories]);
            setAppMessage((oldMessage) => "Category Added");
        })
        
        
    }

    const removeCategory = (categoryId) => {
        const currentCategories = [...categories.contents];
        const categoryIndex = currentCategories.findIndex(category => category.category_id === categoryId);
        if(typeof categoryId !== 'string') {
            CategoriesService.Remove(categoryId).then((response) => {
                currentCategories.splice(categoryIndex, 1);
                setCategories(() => [...currentCategories]);
                
                setAppMessage((oldMessage) => "Category Removed");
            })
        } else {
            
            currentCategories.splice(categoryIndex, 1);
            setCategories(() => [...currentCategories]);
        }
        
    }

    return (
        <Container>
            <Typography variant='h2'>Settings</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Categories"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                {categories.state === "hasError" && 
                    <Box>There is some problem!</Box>
                }

                {categories.state === "loading" && 
                    <Box>Loading...</Box>
                }

                {categories.state === "hasValue" && 
                    <>
                        <Box style={{margin: "0px 0px 15px 0px"}}>
                            <TextField 
                                id="outlined-basic" 
                                label="New Category" 
                                variant="outlined" 
                                fullWidth
                                value={newCategory}
                                onChange={(evt) => setNewCategory(evt.target.value)}
                            />
                            <Button variant="text" onClick={() => saveCategory()}>Save</Button>
                        </Box>
                        
                    
                        <TableContainer component={Paper}>
                            <Table aria-label="simple table">
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="left">Category</TableCell>
                                        <TableCell align="right"></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                {(rowsPerPage > 0
                                    ? categories.contents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    : categories.contents
                                ).map((category) => 
                                    <TableRow key={category.category_id}>
                                        <TableCell align="left">
                                            <Link to={`/settings/${category.category_id}/category`}>
                                                {category.category}  
                                            </Link>
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton edge="end" aria-label="delete" onClick={() => removeCategory(category.category_id)}>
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
                                        count={categories.contents.length}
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
                    </>
                }
            </CustomTabPanel>
        </Container>
    )
}

export default Settings;