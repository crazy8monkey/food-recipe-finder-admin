import React, { useCallback, useContext, useMemo, useState } from 'react';
import { Link } from "react-router-dom";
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
import CategoryClient from '../../api/category-client';
import CategoryAdapter from '../../domain/adapter/category-adapter';
import { useGetCategories } from '../../domain/use-case/use-get-categories';
import { Category } from '../../domain/model/category';
import PaginationActions from '../components/pagination-container/actions';
import { useRemoveCategory } from '../../domain/use-case/use-remove-category';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveCategory } from '../../domain/use-case/use-save-category';

const CategoriesList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])

    const [page, setPage] = useState<number>(0);
    const [newCategory, setNewCategory] = useState<string>("");
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);

    const categoryList = useGetCategories(categoryAdapter)
    const { mutateAsync: saveNewCategory} = useSaveCategory(categoryAdapter)
    const { mutateAsync: removeCategoryAsync } = useRemoveCategory(categoryAdapter)

    const emptyRows =
        page > 0 && categoryList.data ? Math.max(0, (1 + page) * rowsPerPage - categoryList.data.length) : 0;

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const saveCategory = useCallback(async() => {
        await saveNewCategory({ category: { name: newCategory, analyze_category: false} });
        setMessage("Category Added");
        setNewCategory('');
    }, [newCategory, setMessage, saveNewCategory])

    const removeCategory = useCallback(async(categoryId: number) => {
        await removeCategoryAsync(categoryId);
        setNewCategory('');
        setMessage("Category Removed");
    }, [removeCategoryAsync, setMessage, setNewCategory])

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

            {categoryList.isError && 
                <div>There is some problem!</div>
            }

            {categoryList.isLoading  &&
                <div>Loading...</div>
            }

            {categoryList.data &&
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
                            ? categoryList.data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : categoryList.data
                        ).map((category: Category) => 
                            <TableRow key={category.id}>
                                <TableCell align="left">
                                    <Link to={`/categories/${category.id}`}>
                                        {category.name}  
                                    </Link>
                                </TableCell>
                                <TableCell align="right">
                                    <IconButton edge="end" aria-label="delete" onClick={() => removeCategory(category.id as number)}>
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
                                count={categoryList.data.length}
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
        </Container>
    )
}

export default CategoriesList;