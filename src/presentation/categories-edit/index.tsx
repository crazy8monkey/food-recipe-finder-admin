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

const CategoriesEdit = () => {
    
    const params = useParams()

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])

    const currentCategory = useGetCategory(categoryAdapter, params.category_id);
    const { mutateAsync: updateCategory} = useSaveCategory(categoryAdapter)

    const [name, setName] = useState<string>('');

    useEffect(() => {
        if(currentCategory.data) {
            setName(currentCategory.data.name);
        }
    }, [currentCategory.data])
    
    const saveCategory = useCallback(async() => {
        if(params.category_id) {
            await updateCategory({
                id: params.category_id,
                category: {
                    name,
                    analyze_category: false,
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
                            {/* 
                            <Box>
                                Analyze Recipes from this Category?
                                <Radio
                                    checked={category.analyze_category === true}
                                    onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                    value={true}
                                /> Yes
                                <Radio
                                    checked={category.analyze_category === false}
                                    onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                    value={false}
                                /> No
                            </Box> */}
                        </CardContent>
                        <CardActions>
                            <Button onClick={saveCategory} variant="text">Save</Button>
                        </CardActions>
                    </Card>
                }

                {/* {category.analyze_category === true &&
                    <Box style={{margin: '15px 0px 0px 0px'}}>
                        <AnalyzeCategory category_id={category.id} />
                    </Box>  
                }  */}
            </Box>
        </Container>
    )
}

export default CategoriesEdit;