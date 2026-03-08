import React, { useCallback, useContext, useMemo, useState } from 'react';
import { Link } from "react-router-dom";
import {
    Container,
    Typography,
    Box,
    TextField,
    Button,
    IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import CategoryClient from '../../api/category-client';
import CategoryAdapter from '../../domain/adapter/category-adapter';
import { useGetCategories } from '../../domain/use-case/use-get-categories';
import { Category } from '../../domain/model/category';
import { useRemoveCategory } from '../../domain/use-case/use-remove-category';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveCategory } from '../../domain/use-case/use-save-category';
import PaginationContainer from '../components/pagination-container';


const CategoriesList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])

    const [newCategory, setNewCategory] = useState<string>("");

    const categoryList = useGetCategories(categoryAdapter)
    const { mutateAsync: saveNewCategory} = useSaveCategory(categoryAdapter)
    const { mutateAsync: removeCategoryAsync } = useRemoveCategory(categoryAdapter)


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

    const columns = [  
        { 
            key: "category_name", 
            label: "Category",
            render: (row: Category) => (
                <Link to={`/categories/${row.id}`}>
                    {row.name}  
                </Link>
            ),
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: Category) => (
                <IconButton color="error" onClick={() => removeCategory(row.id as number)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <>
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
            </Container>
            {/* <PaginationContainer queryResult={categoryList} columns={columns} /> */}
        </>   
    )
}

export default CategoriesList;