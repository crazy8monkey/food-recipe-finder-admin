import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
import {
    Container,
    Typography,
    Box,
    TextField,
    Autocomplete,
    Button,
    Checkbox
} from '@mui/material'
import { viewPageAtom } from '../../state/pages'
import { recipeListAtom } from '../../state/recipes';
import { 
    appMessageState,
    categoriesListAtom
 } from '../../state'
import { PageService } from '../../services';

const PagesEdit = () => {

    const params = useParams()
    const pageAtom = useRecoilValueLoadable(viewPageAtom(params.id));
    const allRecipeListAtom = useRecoilValueLoadable(recipeListAtom);
    const allCategoryListAtom = useRecoilValueLoadable(categoriesListAtom);

    const setAppMessage = useSetRecoilState(appMessageState);

    const [page, setPage] = useState({
        name: '',
        recipes: [],
        categories: [],
        page_visible: false
    });

    const [recipeList, setRecipeList] = useState([])
    const [categoryList, setCategoryList] = useState([])

    const submitPage = () => {
        const updatedPage = {
            name: page.name,
            description: page.description,
            page_visible: page.page_visible,
            recipes: page.recipes.map((recipe) => recipe.id),
            categories: page.categories.map((category) => category.id)
        }

        PageService.Update(params.id, updatedPage).then((response) => {
          setAppMessage((oldMessage) => "Recipe Page Updated");
        });
    }

    const changeRecipes = (evt, values) => {
        const currentPage = {...page}
        currentPage.recipes = values
        setPage(currentPage);
    }

    const changeCategory = (evt, values) => {
        const currentPage = {...page}
        currentPage.categories = values
        setPage(currentPage);
    }

    const handleVisibility = (event) => {
        const currentRecipe = {...page}
        currentRecipe.page_visible = event.target.checked ? 1 : 0
        setPage(currentRecipe);
    };

    useEffect(() => {
        if(pageAtom.state === "hasValue") {
            setPage({
                name: pageAtom.contents.name,
                recipes: pageAtom.contents.recipes,
                categories: pageAtom.contents.categories,
                page_visible: pageAtom.contents.page_visible
            })
        }
    }, [pageAtom.state, pageAtom.contents])

    useEffect(() => {
        if(allRecipeListAtom.state === "hasValue") {
            setRecipeList(allRecipeListAtom.contents)
        }
    }, [allRecipeListAtom.state, allRecipeListAtom.contents])

    useEffect(() => {
        if(allCategoryListAtom.state === "hasValue") {
            setCategoryList(allCategoryListAtom.contents)
        }
    }, [allCategoryListAtom.state, allCategoryListAtom.contents])


    return (
        <Container>
            <Typography variant='h2'>Edit Recipe Page</Typography>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Recipe Page Name" 
                    name='name'
                    fullWidth
                    value={page.name}
                    onChange={(evt) => setPage(currentPage => ({ name: evt.target.value, currentPage }))}
                    variant='outlined' />
            </Box>   
            
            <Box style={{margin: '15px 0px'}}>
                <Autocomplete
                    multiple
                    id="tags-outlined"
                    options={recipeList}
                    value={[...page.recipes]}
                    isOptionEqualToValue={(option, value) => option === value}
                    getOptionLabel={(recipe) => `${recipe.name} (${recipe.id})`}
                    onChange={(evt, values) => changeRecipes(evt, values)}
                    filterSelectedOptions
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label="Recipes"
                            placeholder="Recipes"
                        />
                    )}
                />
            </Box>

            <Box style={{margin: '15px 0px'}}>
                <Autocomplete
                    multiple
                    id="tags-outlined"
                    options={categoryList}
                    value={[...page.categories]}
                    isOptionEqualToValue={(option, value) => option === value}
                    getOptionLabel={(category) => `${category.name}`}
                    onChange={(evt, values) => changeCategory(evt, values)}
                    filterSelectedOptions
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label="Categories"
                            placeholder="Categories"
                        />
                    )}
                />
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <Checkbox
                    checked={page.page_visible}
                    onChange={handleVisibility}
                /> Show Page
            </Box>
            <Box>
                <Button variant="text" onClick={submitPage}>Save</Button>
            </Box>
        </Container>
    )
}

export default PagesEdit;