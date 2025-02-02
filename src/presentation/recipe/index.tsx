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
// import { 
//   appMessageState,
//   viewRecipeAtom,
//   bloggerListAdam
//  } from '../../state'
// import RecipeIngredients from './ingredients'
// import RecipeInstructions from './instructions'
// import RecipeCategories from './categories'
// import RecipeDescription from './description'



const Recipe = () => {

  const params = useParams()
  const recipeAtom = useRecoilValueLoadable(viewRecipeAtom(params.id));
  const allBloggerListAtom = useRecoilValueLoadable(bloggerListAdam);
  const [bloggerList, setBloggerList] = React.useState([]);
  const setAppMessage = useSetRecoilState(appMessageState);
  
  const [tabIndex, setTabIndex] = React.useState(0);
  const [recipe, setRecipe] = React.useState({
    name: '',
    url: '',
    visible: false,
    recipe_image: '',
    blogger_id: 0
  });

//   useEffect(() => {
//     if(recipeAtom.state === "hasValue") {
//       setRecipe(recipeAtom.contents)
//     }
//   }, [recipeAtom.state, recipeAtom.contents])

//   useEffect(() => {
//     if(allBloggerListAtom.state === "hasValue") {
//         setBloggerList(allBloggerListAtom.contents)
//     }
//   }, [allBloggerListAtom.state, allBloggerListAtom.contents])

//   const submitRecipe = e => {
//     const updateRecipe = {
//       "name": recipe.name,
//       "url": recipe.url,
//       "visible": recipe.visible,
//       "recipe_image": recipe.recipe_image ? recipe.recipe_image : '',
//       "blogger_id": recipe.blogger_id,
//     }
//     RecipeService.Update(params.id, updateRecipe).then((response) => {
//       setAppMessage((oldMessage) => "Recipe Updated");
//     });
//   }

//   const handleRecipeChange = (value, type) => {
//     const currentRecipe = {...recipe};
//     currentRecipe[type] = value;
//     setRecipe(currentRecipe)
//   }

//   const handleTabChange = (event, newValue) => {
//     setTabIndex(newValue);
//   };

//   const handleVisibility = (event) => {
//     const currentRecipe = {...recipe}
//     currentRecipe.visible = event.target.checked
//     setRecipe(currentRecipe);
//   };

//   const handleChangeBlogger = (event) => {
//     const currentRecipe = {...recipe};
//     console.log("value => ", event.target.value);
//     if (event.target.value === 0) {
//       currentRecipe["blogger_id"] = null;
//     } else {
//       currentRecipe["blogger_id"] = event.target.value;
//     }
//     console.log("currentRecipe => ", currentRecipe)
//     setRecipe(currentRecipe)
//   }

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
            <select value={recipe.blogger_id} onChange={handleChangeBlogger}>
              <option value={0}>Select Blogger (Optional)</option>    
              {bloggerList.map((blogger, index) => (
                  <option 
                    key={blogger.id} 
                    value={blogger.id}>
                      {blogger.blogger}
                  </option>    
              ))}
            </select>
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