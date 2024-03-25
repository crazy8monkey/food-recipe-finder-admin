import './styles.scss'
import React from 'react';
import { useParams } from 'react-router-dom';
import { 
  useSetRecoilState, 
  useRecoilValueLoadable, 
  useRecoilStateLoadable 
} from 'recoil';
import {
  Container,
  Typography,
  Autocomplete,
  IconButton,
  InputAdornment,
  Tabs,
  Tab,
  Box,
  TextField,
  Grid,
  Button,
  Checkbox
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { RecipeService } from '../../services';
import { 
  appMessageState,
  ingredientListAtom,
  viewRecipeAtom,
  recipeCategoriesListAtom,
  recipeIngredientListAtom,
  recipeInstructionsListAtom,
  categoriesListAtom
 } from '../../state'
import { AddButton, CustomTabPanel }  from '../../components';
import RecipeIngredients from './ingredients'

const RecipeEdit = () => {

  const params = useParams()
  const [recipe, setRecipe] = useRecoilStateLoadable(viewRecipeAtom(params.id));
  const [ingredients, setIngredients] = useRecoilStateLoadable(recipeIngredientListAtom(params.id));
  const [instructions, setInstructions] = useRecoilStateLoadable(recipeInstructionsListAtom(params.id));
  const [recipeCategories, setRecipeCategories] = useRecoilStateLoadable(recipeCategoriesListAtom(params.id))
  const ingredientList = useRecoilValueLoadable(ingredientListAtom);

  const setAppMessage = useSetRecoilState(appMessageState);
  const categoryList = useRecoilValueLoadable(categoriesListAtom);

  const [tabIndex, setTabIndex] = React.useState(0);

  const submitRecipe = e => {
    const updateRecipe = {
      "name": recipe.contents.name,
      "url": recipe.contents.url,
      "visible": recipe.contents.visible
    }
    RecipeService.Update(params.id, updateRecipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Updated");
    });
  }

  const handleRecipeChange = (value, type) => {
    const currentRecipe = {...recipe.contents};
    currentRecipe[type] = value;
    setRecipe(currentRecipe)
  }

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleVisibility = (event) => {
    const currentRecipe = {...recipe.contents}
    currentRecipe.visible = event.target.checked ? 1 : 0
    setRecipe(currentRecipe);
  };

  /* ingredient logic */





  /* instructions */

  const addInstructions = () => {
    const currentInstructions = [...instructions.contents];
    currentInstructions.push('');
    setInstructions(currentInstructions);
  }

  const handleInstructionChange = (evt, index) => {
    const currentInstructions = [...instructions.contents];
    const { value } = evt.target;
    currentInstructions[index] = value;

    setInstructions(currentInstructions);
  }

  const removeInstruction = (index) => {
    const currentInstructions = [...instructions.contents];
    currentInstructions.splice(index, 1);
    setInstructions(currentInstructions);
  }

  const saveInstructions = e => {
    const currentInstructions = [...instructions.contents];
    RecipeService.UpdateInstructions(params.id, currentInstructions).then((response) => {
      setAppMessage((oldMessage) => "Instructions Updated");
    })
  }


  const changeCategories = (evt, values) => {
    setRecipeCategories(values)
}


  const saveCategories = () => {
    const currentCategories = [...recipeCategories.contents];
    const categoryIds = currentCategories.map((category) => category.id)
    RecipeService.UpdateCategories(params.id, categoryIds).then((response) => {
      setAppMessage((oldMessage) => "Categories Updated");
    })
  }


  return(
    <Container>
      <Typography variant='h2'>Edit Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
            <Tab label="Detail"/>
            <Tab label="Ingredients"/>
            <Tab label="Instructions"/>
            <Tab label="Categories" />
          </Tabs>
        </Box>

        <CustomTabPanel value={tabIndex} index={0}>
          {recipe.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {recipe.state === "loading" && 
              <Box>Loading...</Box>
          }

          {recipe.state === "hasValue" && 
            <>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Name" 
                  name='name'
                  fullWidth
                  value={recipe.contents.name}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'name')}
                  variant='outlined' />
              </Box>
            
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Website" 
                  name='url'
                  fullWidth
                  value={recipe.contents.url}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'url')}
                  variant='outlined' />
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Image URL" 
                  name='image'
                  fullWidth
                  value={recipe.contents.image}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'image')}
                  variant='outlined' />
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <Checkbox
                  checked={recipe.contents.visible}
                  onChange={handleVisibility}
                /> Show Recipe
              </Box>
              <Box>
                <Button onClick={submitRecipe} variant="text">Save</Button>
              </Box>              
            </>            
          }
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={1}>
          <RecipeIngredients recipe_id={params.id} />
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={2}>
          {instructions.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {instructions.state === "loading" && 
              <Box>Loading...</Box>
          }

          {instructions.state === "hasValue" && 
            <>
              {instructions.contents?.map((instructions, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <TextField 
                      label={`Step ${index + 1}`}
                      name={index.toString()}
                      fullWidth
                      multiline
                      value={instructions.toString()}
                      onChange={(evt) => handleInstructionChange(evt, index)} 
                      variant="outlined" 
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => removeInstruction(index)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </InputAdornment>
                        ),
                      }}
                    />
                </Grid>
              ))}
            </>
          }
          <Box onClick={addInstructions} className="addItemBtn">ADD INSTRUCTION</Box>
          <Box>
            <Button variant="text" onClick={saveInstructions}>Save</Button>
          </Box>
        </CustomTabPanel>       
        <CustomTabPanel value={tabIndex} index={3}>
          {recipeCategories.state === "hasError" && categoryList.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {recipeCategories.state === "loading" && categoryList.state === "loading" && 
              <Box>Loading...</Box>
          }

          {recipeCategories.state === "hasValue" && categoryList.state === "hasValue" && 
            <>
              <Box style={{margin:'15px 0px'}}>
                <Autocomplete
                  multiple
                  id="tags-outlined"
                  options={categoryList.contents}
                  defaultValue={[...recipeCategories.contents]}
                  getOptionLabel={(option) => `${option.name}`}
                  onChange={(evt, values) => changeCategories(evt, values)}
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
              <Box>
                <Button variant="text" onClick={saveCategories}>Save</Button>
              </Box>
            </>
          }
        </CustomTabPanel>
        
      </Box>
    </Container>
  )
} 

export default RecipeEdit;