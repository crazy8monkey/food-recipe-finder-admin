import './styles.scss'
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  useSetRecoilState, 
  useRecoilValueLoadable 
} from 'recoil';
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Checkbox
} from '@mui/material'
import { RecipeService } from '../../services';
import { 
  appMessageState,
  viewRecipeAtom,
 } from '../../state'
import { CustomTabPanel }  from '../../components';
import RecipeIngredients from './ingredients'
import RecipeInstructions from './instructions'
import RecipeCategories from './categories'
import RecipeDescription from './description'

const RecipeEdit = () => {

  const params = useParams()
  const recipeAtom = useRecoilValueLoadable(viewRecipeAtom(params.id));
  const setAppMessage = useSetRecoilState(appMessageState);
  
  const [tabIndex, setTabIndex] = React.useState(0);
  const [recipe, setRecipe] = React.useState({
    name: '',
    url: '',
    visible: false,
    recipe_image: ''
  });

  useEffect(() => {
    if(recipeAtom.state === "hasValue") {
      setRecipe(recipeAtom.contents)
    }
  }, [recipeAtom.state, recipeAtom.contents])

  const submitRecipe = e => {
    const updateRecipe = {
      "name": recipe.name,
      "url": recipe.url,
      "visible": recipe.visible,
      "recipe_image": recipe.recipe_image ? recipe.recipe_image : '',
      "attribution": recipe.attribution ? recipe.attribution : '',
      "attribution_link": recipe.attribution_link ? recipe.attribution_link : ''
    }
    RecipeService.Update(params.id, updateRecipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Updated");
    });
  }

  const handleRecipeChange = (value, type) => {
    const currentRecipe = {...recipe};
    currentRecipe[type] = value;
    setRecipe(currentRecipe)
  }

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleVisibility = (event) => {
    const currentRecipe = {...recipe}
    currentRecipe.visible = event.target.checked
    setRecipe(currentRecipe);
  };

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
            <Tab label="Description" />
          </Tabs>
        </Box>

        <CustomTabPanel value={tabIndex} index={0}>
          <Box style={{margin: '15px 0px'}}>
            <TextField 
              label="Recipe Name" 
              name='name'
              fullWidth
              value={recipe.name}
              onChange={(evt) => handleRecipeChange(evt.target.value, 'name')}
              variant='outlined' />
          </Box>
          <Box style={{margin: '15px 0px'}}>
            <TextField 
              label="Website" 
              name='url'
              fullWidth
              value={recipe.url}
              onChange={(evt) => handleRecipeChange(evt.target.value, 'url')}
              variant='outlined' />
          </Box>
          <Box style={{margin: '15px 0px'}}>
            <TextField 
              label="Recipe Image URL" 
              name='recipe_image'
              fullWidth
              value={recipe.recipe_image}
              onChange={(evt) => handleRecipeChange(evt.target.value, 'recipe_image')}
              variant='outlined' />
          </Box>
          <Box style={{margin: '15px 0px'}}>
            <TextField 
              label="Recipe Image Attribution" 
              name='attribution'
              fullWidth
              value={recipe.attribution}
              onChange={(evt) => handleRecipeChange(evt.target.value, 'attribution')}
              variant='outlined' />
          </Box>
          <Box style={{margin: '15px 0px'}}>
            <TextField 
              label="Attribution Link" 
              name='attribution_link'
              fullWidth
              value={recipe.attribution_link}
              onChange={(evt) => handleRecipeChange(evt.target.value, 'attribution_link')}
              variant='outlined' />
          </Box>
          <Box style={{margin: '15px 0px'}}>
            <Checkbox
              checked={recipe.visible}
              onChange={handleVisibility}
            /> Show Recipe
          </Box>
          <Box>
            <Button onClick={submitRecipe} variant="text">Save</Button>
          </Box>
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={1}>
          <RecipeIngredients recipe_id={params.id} />
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={2}>
          <RecipeInstructions recipe_id={params.id} />
        </CustomTabPanel>       
        <CustomTabPanel value={tabIndex} index={3}>
          <RecipeCategories recipe_id={params.id} />
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={4}>
          <RecipeDescription recipe_id={params.id} />
        </CustomTabPanel>

        
      </Box>
    </Container>
  )
} 

export default RecipeEdit;