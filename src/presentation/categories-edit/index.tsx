import { 
    useState, 
    useEffect, 
    useMemo,
    useCallback,
    useContext
} from 'react'
import { 
    Link, 
    useParams 
} from "react-router-dom";
import {
    Box,
    TextField,
    Button,
    Container,
    Card,
    CardContent,
    CardActions
} from '@mui/material'
import CategoryAdapter from '../../domain/adapter/category-adapter';
import CategoryClient from '../../api/category-client';
import { SnackBarContext } from '../../context/snackbar';
import { useGetCategory } from '../../domain/use-case/category/use-get-category';
import { useSaveCategory } from '../../domain/use-case/category/use-save-category';
import { useGetCategoryRecipes } from '../../domain/use-case/category/use-get-category-recipes';
import RecipeLine from './recipe-line';
import { Recipe } from '../../domain/model/recipe';
import { useGetCategories } from '../../domain/use-case/category/use-get-categories';
import { Category } from '../../domain/model/category';

const CategoriesEdit = () => {
    
    const params = useParams()

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])

    const currentCategory = useGetCategory(categoryAdapter, params.category_id);
    const currentRecipes = useGetCategoryRecipes(categoryAdapter, params.category_id);
    const categoryList = useGetCategories(categoryAdapter)
    const { mutateAsync: updateCategory} = useSaveCategory(categoryAdapter)
    const [selectableCatories, setSelectableCatories] = useState<Category[]>([])

    const [name, setName] = useState<string>('');

    useEffect(() => {
        if(currentCategory.data) {
            setName(currentCategory.data.name);
        }
    }, [currentCategory.data])


    useEffect(() => {
        if(categoryList.data && params.category_id) {
            const filteredCatories = categoryList.data.filter(category => category.category_id !== params.category_id);
            setSelectableCatories(filteredCatories);
        }
    }, [categoryList.data, params.category_id])
    
    const saveCategory = useCallback(async() => {
        if(params.category_id) {
            await updateCategory({
                id: params.category_id,
                category: {
                    name
                }
            });
            setMessage("Category Updated");
        }
        
    }, [params.category_id, name, updateCategory, setMessage]); 

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/categories'>Categories</Link> &gt; Categories
            </Box>
            <Box style={{margin: '15px 0px'}}>
                {currentCategory.isError && 
                    <div>There is some problem!</div>
                }

                {currentCategory.isLoading  &&
                    <div>Loading...</div>
                }

                {currentCategory.data &&
                    <Card variant="outlined">
                        <CardContent>
                            <TextField 
                                label="Category Name" 
                                name='category'
                                fullWidth
                                value={name}
                                onChange={(evt) => setName(evt.target.value)}
                                variant='outlined' />
                        </CardContent>
                        <CardActions>
                            <Button onClick={saveCategory} variant="text">Save</Button>
                        </CardActions>
                    </Card>
                }

                {currentRecipes.isError && 
                    <div>There is some problem!</div>
                }

                {currentRecipes.isLoading  &&
                    <div>Loading...</div>
                }

                {currentRecipes.data &&    
                    <Box style={{margin: '15px 0px'}}>
                        {currentRecipes.data.map((recipe:Recipe) => {
                            return (
                                <RecipeLine 
                                    recipe={recipe} 
                                    currentCategories={selectableCatories}  
                                />
                            )
                            
                        })}
                    </Box>
                }
            </Box>
        </Container>
    )
}

export default CategoriesEdit;