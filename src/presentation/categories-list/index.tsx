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
import { Category } from '../../domain/model/category';
import { useRemoveCategory } from '../../domain/use-case/category/use-remove-category';
import { SnackBarContext } from '../../context/snackbar';
import PaginationContainer from '../components/pagination-container';
import { useGetCategories } from '../../domain/use-case/category/use-get-categories';
import { useSaveCategory } from '../../domain/use-case/category/use-save-category';


const CategoriesList = () => {

    const { setMessage } = useContext(SnackBarContext);

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])

    const [newCategory, setNewCategory] = useState<string>("");

    const categoryList = useGetCategories(categoryAdapter)
    const { mutateAsync: saveNewCategory} = useSaveCategory(categoryAdapter)
    const { mutateAsync: removeCategoryAsync } = useRemoveCategory(categoryAdapter)


    const saveCategory = useCallback(async() => {
        await saveNewCategory({ category: { name: newCategory } });
        setMessage("Category Added");
        setNewCategory('');
    }, [newCategory, setMessage, saveNewCategory])

    const removeCategory = useCallback(async(categoryId: string) => {
        await removeCategoryAsync(categoryId);
        setNewCategory('');
        setMessage("Category Removed");
    }, [removeCategoryAsync, setMessage, setNewCategory])

    const columns = [  
        { 
            key: "category_name", 
            label: "Category",
            render: (row: Category) => (
                <Link to={`/categories/${row.category_id}`}>
                    {row.name}  
                </Link>
            ),
        },
        { 
            key: "recipe_count", 
            label: "Recipe Count"
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: Category) => (
                <IconButton color="error" onClick={() => removeCategory(row.category_id as string)}>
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
            <PaginationContainer 
                queryResult={categoryList} 
                columns={columns} 
                rowKey="category_id" 
            />
        </>   
    )
}

export default CategoriesList;