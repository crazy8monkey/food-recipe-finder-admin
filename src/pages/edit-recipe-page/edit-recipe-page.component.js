
import { useParams } from 'react-router-dom';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';

import { useSetRecoilState, useRecoilValueLoadable, useRecoilStateLoadable } from 'recoil';
import { viewPageAtom } from '../../state/pages'
import { recipeListAtom } from '../../state/recipes';
import { appMessageState } from '../../state/app'
import { settingCategoriesListAtom } from '../../state/settings'


import PagesService from '../../services/pages.service';

const EditRecipePage = () => {

    const params = useParams()
    const [page, setPage] = useRecoilStateLoadable(viewPageAtom(params.id));
    const recipeList = useRecoilValueLoadable(recipeListAtom);
    const categoryList = useRecoilValueLoadable(settingCategoriesListAtom);

    const setAppMessage = useSetRecoilState(appMessageState);

    const submitPage = () => {
        const updatedPage = {
            name: page.contents.name,
            description: page.contents.description,
            page_visible: page.contents.page_visible,
            recipes: page.contents.recipes.map((recipe) => recipe.id),
            categories: page.contents.categories.map((category) => category.id)
        }

        PagesService.Update(params.id, updatedPage).then((response) => {
          setAppMessage((oldMessage) => "Recipe Page Updated");
        });
    }

    const changePages = (evt, values) => {
        const currentPage = {...page.contents}
        currentPage.recipes = values
        setPage(currentPage);
    }

    const changeCategory = (evt, values) => {
        const currentPage = {...page.contents}
        currentPage.categories = values
        setPage(currentPage);
    }

    const handleVisibility = (event) => {
        const currentRecipe = {...page.contents}
        currentRecipe.page_visible = event.target.checked ? 1 : 0
        setPage(currentRecipe);
    };


    return (
        <Container>
            <Typography variant='h2'>Edit Recipe Page</Typography>
            {page.state === "hasError" && 
                <Box>There is some problem!</Box>
            }

            {page.state === "loading" && 
                <Box>Loading...</Box>
            }

            {page.state === "hasValue" && 
                <>
                    <Box style={{margin: '15px 0px'}}>
                        <TextField 
                            label="Recipe Page Name" 
                            name='name'
                            fullWidth
                            value={page.contents.name}
                            onChange={(evt) => setPage(currentPage => ({ page_name: evt.target.value, currentPage }))}
                            variant='outlined' />
                    </Box>   
                    <Box style={{margin: '15px 0px'}}>
                        {recipeList.state === "hasError" && 
                            <Box>There is some problem!</Box>
                        }

                        {recipeList.state === "loading" && 
                            <Box>Loading...</Box>
                        }

                        {recipeList.state === "hasValue" && 
                            <Autocomplete
                                multiple
                                id="tags-outlined"
                                options={recipeList.contents}
                                defaultValue={[...page.contents.recipes]}
                                isOptionEqualToValue={(option, value) => option === value}
                                getOptionLabel={(recipe) => `${recipe.name} (${recipe.id})`}
                                onChange={(evt, values) => changePages(evt, values)}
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
                        }
                    </Box>
                    <Box style={{margin: '15px 0px'}}>
                        {categoryList.state === "hasError" && 
                            <Box>There is some problem!</Box>
                        }

                        {categoryList.state === "loading" && 
                            <Box>Loading...</Box>
                        }
                        {categoryList.state === "hasValue" && 
                            <Autocomplete
                                multiple
                                id="tags-outlined"
                                options={categoryList.contents}
                                defaultValue={[...page.contents.categories]}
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
                        }

                    </Box>
                    <Box style={{margin: '15px 0px'}}>
                        <Checkbox
                        checked={page.contents.page_visible}
                        onChange={handleVisibility}
                        /> Show Page
                    </Box>
                    <Box>
                        <Button variant="text" onClick={submitPage}>Save</Button>
                    </Box>

                </>
            }
        </Container>
    )
}

export default EditRecipePage;