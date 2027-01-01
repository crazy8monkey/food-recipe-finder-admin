import { useState, useEffect } from 'react'
import { Link, useParams } from "react-router-dom";
import {
    Box,
    TextField,
    Button,
    Container,
    Tab,
    Tabs
} from '@mui/material'
import { categoryRepository } from '../../repositories';
import { useGetCategory } from '../../domain/use-case/category/use-get-category';
import { useSaveCategory } from '../../domain/use-case/category/use-save-category';
import { useGetCategoryRecipes } from '../../domain/use-case/category/use-get-category-recipes';
import { useGetCategories } from '../../domain/use-case/category/use-get-categories';
import { useSwitchRecipeCategory } from '../../domain/use-case/category/use-switch-recipe-category';
import CustomTabPanel from '../components/tab-panel';
import { useRunAction } from '../hooks/use-run-action';
import RecipeLine from './recipe-line';

const CategoriesEdit = () => {
    const categoryId = useParams().category_id as string;
    const runAction = useRunAction();

    const currentCategory = useGetCategory(categoryRepository, categoryId);
    const currentRecipes = useGetCategoryRecipes(categoryRepository, categoryId);
    const { data: categories = [] } = useGetCategories(categoryRepository);
    const { mutateAsync: saveCategoryAsync } = useSaveCategory(categoryRepository);
    const { mutateAsync: switchRecipeAsync } = useSwitchRecipeCategory(categoryRepository, categoryId);

    const [tabIndex, setTabIndex] = useState(0);
    const [name, setName] = useState<string>('');

    const otherCategories = categories.filter((category) => category.category_id !== categoryId);

    useEffect(() => {
        if (currentCategory.data) setName(currentCategory.data.name);
    }, [currentCategory.data]);

    const saveCategory = () => runAction(
        () => saveCategoryAsync({ id: categoryId, category: { name } }),
        { success: "Category Updated", failure: "Unable to update category" }
    );

    const switchRecipe = (recipe_id: string, category_id: string) => runAction(
        () => switchRecipeAsync({ recipe_id, category_id }),
        { failure: "Unable to switch category" }
    );

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/categories'>Categories</Link> &gt; Categories
            </Box>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={(_, index: number) => setTabIndex(index)} aria-label="Category sections">
                    <Tab label="Category"/>
                    <Tab label="Recipes"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    {currentCategory.isError && 
                        <div>There is some problem!</div>
                    }

                    {currentCategory.isLoading  &&
                        <div>Loading...</div>
                    }

                    {currentCategory.data &&
                        <>
                            <TextField 
                                label="Category Name" 
                                name='category'
                                fullWidth
                                value={name}
                                onChange={(evt) => setName(evt.target.value)}
                                variant='outlined' />
                            <Button onClick={saveCategory} variant="text">Save</Button>
                        </>                    
                    }
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <Box style={{margin: '15px 0px'}}>                
                    {currentRecipes.isError && 
                        <div>There is some problem!</div>
                    }

                    {currentRecipes.isLoading  &&
                        <div>Loading...</div>
                    }

                    {currentRecipes.data &&    
                        <Box style={{margin: '15px 0px'}}>
                            {currentRecipes.data.map((recipe) => (
                                <RecipeLine
                                    key={recipe.recipe_id}
                                    recipe={recipe}
                                    categories={otherCategories}
                                    onSwitch={switchRecipe}
                                />
                            ))}
                        </Box>
                    }
                </Box>
            </CustomTabPanel>
        </Container>
    )
}

export default CategoriesEdit;
