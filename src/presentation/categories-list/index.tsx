import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
import {
    Container,
    Typography,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableFooter,
    TablePagination,
    TextField,
    Button,
    IconButton,
    Paper
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
//import { CategoriesService } from '../../services';
// import { 
//     appMessageState, 
//     categoriesListAtom 
// } from '../../state'

const CategoriesList = () => {

    // const categoriesAtom = useRecoilValueLoadable(categoriesListAtom);
    const [categoriesList, setCategoriesList] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [newCategory, setNewCategory] = React.useState("");
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    //const setAppMessage = useSetRecoilState(appMessageState);

    // useEffect(() => {
    //     if(categoriesAtom.state === "hasValue") {
    //         setCategoriesList(categoriesAtom.contents)
    //     }
    // }, [categoriesAtom.state, categoriesAtom.contents])

    // const emptyRows =
    //     page > 0 ? Math.max(0, (1 + page) * rowsPerPage - categoriesList.length) : 0;

    // const handleChangePage = (event, newPage) => {
    //     setPage(newPage);
    // };

    // const handleChangeRowsPerPage = (event) => {
    //     setRowsPerPage(parseInt(event.target.value, 10));
    //     setPage(0);
    // };

    const saveCategory = () => {
        // const currentCategories = [...categoriesList];
        // const categoryPersist = { name: newCategory, analyze_category: 0 }
        // CategoriesService.Add(categoryPersist).then((response) => {
            
        //     currentCategories.push({
        //         id: response.id,
        //         name: newCategory,
        //         analyze_category: false
        //     });

        //     setNewCategory("");
        //     setCategoriesList(() => [...currentCategories]);
        //     setAppMessage((oldMessage) => "Category Added");
        // })
    }

    const removeCategory = (categoryId: number) => {
        // const currentCategories = [...categoriesList];
        // const categoryIndex = currentCategories.findIndex(category => category.category_id === categoryId);
        // if(typeof categoryId !== 'string') {
        //     CategoriesService.Remove(categoryId).then((response) => {
        //         currentCategories.splice(categoryIndex, 1);
        //         setCategoriesList(() => [...currentCategories]);
        //         setAppMessage((oldMessage) => "Category Removed");
        //     })
        // } else {
        //     currentCategories.splice(categoryIndex, 1);
        //     setCategoriesList(() => [...currentCategories]);
        // }
    }

    return (
        <Container>
            <Box style={{margin: '0px 0px 15px 0px'}}>
                <Typography variant='h2'>Categories</Typography>
            </Box>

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

            {/* <TableContainer component={Paper}>
                <Table aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="left">Category</TableCell>
                            <TableCell align="right"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(rowsPerPage > 0
                            ? categoriesList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : categoriesList
                        ).map((category) => 
                            <TableRow key={category.id}>
                                <TableCell align="left">
                                    <Link to={`/categories/${category.id}`}>
                                        {category.name}  
                                    </Link>
                                </TableCell>
                                <TableCell align="right">
                                    <IconButton edge="end" aria-label="delete" onClick={() => removeCategory(category.id)}>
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
                                count={categoriesList.length}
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
            </TableContainer> */}
        </Container>
    )
}

export default CategoriesList;