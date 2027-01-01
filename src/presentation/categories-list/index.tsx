import { useState } from 'react';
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
import { categoryRepository } from '../../repositories';
import { Category } from '../../domain/model/category';
import { useRemoveCategory } from '../../domain/use-case/category/use-remove-category';
import { useRunAction } from '../hooks/use-run-action';
import PaginationContainer from '../components/pagination-container';
import { useGetCategories } from '../../domain/use-case/category/use-get-categories';
import { useSaveCategory } from '../../domain/use-case/category/use-save-category';

const CategoriesList = () => {
    const runAction = useRunAction();
    const [newCategory, setNewCategory] = useState<string>("");

    const categoryList = useGetCategories(categoryRepository);
    const { mutateAsync: saveCategoryAsync } = useSaveCategory(categoryRepository);
    const { mutateAsync: removeCategoryAsync } = useRemoveCategory(categoryRepository);

    const saveCategory = () => runAction(async () => {
        await saveCategoryAsync({ category: { name: newCategory } });
        setNewCategory('');
    }, { success: "Category Added", failure: "Unable to add category" });

    const removeCategory = (categoryId: string) => runAction(
        () => removeCategoryAsync(categoryId),
        { success: "Category Removed", failure: "Unable to remove category" }
    );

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
                <IconButton color="error" aria-label={`Delete ${row.name}`} onClick={() => removeCategory(row.category_id)}>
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
                        label="New Category" 
                        variant="outlined" 
                        fullWidth
                        value={newCategory}
                        onChange={(evt) => setNewCategory(evt.target.value)}
                    />
                    <Button variant="text" onClick={saveCategory}>Save</Button>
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
