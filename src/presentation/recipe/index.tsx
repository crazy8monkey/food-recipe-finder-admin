import './styles.scss'
import React, { useEffect, useMemo, useState } from 'react';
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

import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useGetRecipeInfo } from '../../domain/use-case/use-get-recipe';
import { RecipeDetail } from '../../domain/model/recipe';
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
  //const recipeAtom = useRecoilValueLoadable(viewRecipeAtom(params.id));
  //const setAppMessage = useSetRecoilState(appMessageState);
  
    const recipeAdapter = useMemo(() => {
        return new RecipeAdapter(new RecipeClient());
    }, [])

    const singleRecipe: RecipeDetail = useGetRecipeInfo(recipeAdapter, params.id)

    const [tabIndex, setTabIndex] = useState<number>(0);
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
        {singleRecipe.isFetched && singleRecipe.data &&
            <>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                label="Recipe Name" 
                name='name'
                fullWidth
                //value={singleRecipe.data.name}
                //onChange={(evt) => handleRecipeChange(evt.target.value, 'name')}
                variant='outlined' />
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                label="Recipe Image URL" 
                name='recipe_image'
                fullWidth
                value={recipe.recipe_image}
                //onChange={(evt) => handleRecipeChange(evt.target.value, 'recipe_image')}
                variant='outlined' />
            </Box>
            </>
        }

        {/* <CustomTabPanel value={tabIndex} index={0}>
          
          

          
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
        </CustomTabPanel> */}

        
      </Box>
    </Container>
  )
} 

export default Recipe;