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
import { Ingredient, Recipe, RecipeDetail } from '../../domain/model/recipe';
import RecipeIngredients from './ingredients';
import RecipeInstructions from './instructions';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutritionList } from '../../domain/use-case/use-get-ingredients';
// import { 
//   appMessageState,
//   viewRecipeAtom,
//   bloggerListAdam
//  } from '../../state'
// import RecipeIngredients from './ingredients'
// import RecipeInstructions from './instructions'
// import RecipeCategories from './categories'
// import RecipeDescription from './description'



const ViewRecipe = () => {

  const params = useParams()
  //const recipeAtom = useRecoilValueLoadable(viewRecipeAtom(params.id));
  //const setAppMessage = useSetRecoilState(appMessageState);

  // const associatedRecipeListAtom = useRecoilValueLoadable(associatedRecipesAtom(recipe_id));
  // const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
  // const [associatedRecipes, setAssociatedRecipes] = useState([])
  
    const recipeAdapter = useMemo(() => {
      return new RecipeAdapter(new RecipeClient());
    }, [])

    const singleRecipe = useGetRecipeInfo(recipeAdapter, params.id)

    const [tabIndex, setTabIndex] = useState<number>(0);
    const [name, setName] = useState<string>('');
    

    // useEffect(() => {
    //   if(singleRecipe) {
    //     if(singleRecipe.recipe) {
    //       const recipe: Recipe = singleRecipe.data.recipe;
    //       setName(recipe.name);
    //     }
        
    //     // setRecipe(recipeAtom.contents)
    //   }
    // }, [singleRecipe.data])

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

//     RecipeService.UpdateInstructions(recipe_id, currentInstructions).then((response) => {
    //       setAppMessage((oldMessage) => "Instructions Updated");
    //     })

    // const saveIngredients = e => {
    //     const currentIngredients = [...ingredientsList]
    //     RecipeService.UpdateIngredients(recipe_id, currentIngredients).then((response) => {
    //       setAppMessage((oldMessage) => "Ingredients Updated");
    //     });
    // }

  return(
    <Container>
      <Typography variant='h2'>Edit Recipe</Typography>
        <Box style={{padding:'20px 0px 0px 0px'}}>
          {singleRecipe.isError && 
            <div>There is some problem!</div>
          }

          {singleRecipe.isLoading  &&
            <div>Loading...</div>
          }
          
          {singleRecipe.isFetched &&
            <>
              {singleRecipe.recipe && 
                <>
                    <Box style={{margin: '15px 0px'}}>
                      <TextField 
                        label="Recipe Name" 
                        name='name'
                        fullWidth
                        value={singleRecipe.recipe.name}
                        onChange={(evt) => {
                          if(singleRecipe.recipe) {
                            const currentRecipe = {...singleRecipe.recipe};
                            currentRecipe.name = evt.target.value;
                            singleRecipe.setRecipe(currentRecipe)
                          }
                        }}
                        variant='outlined' />
                    </Box>
                  <Box style={{margin: '15px 0px'}}>
                      <TextField 
                        label="Recipe Image URL" 
                        name='recipe_image'
                        fullWidth
                        value={singleRecipe.recipe.recipe_image}
                        //onChange={(evt) => singleRecipe.recipe.setImageUrl(evt.target.value)}
                        variant='outlined' />
                  </Box>
                </>
              }

              {/* <Box style={{margin:'15px 0px'}}>
                <Autocomplete
                    multiple
                    id="tags-outlined"
                    options={recipeList.contents}
                    value={[...associatedRecipes]}
                    getOptionLabel={(option) => `${option.name}`}
                    onChange={(evt, values) => setAssociatedRecipes(values)}
                    filterSelectedOptions
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label="Assocated Recipes"
                            placeholder="Recipe"
                        />
                    )}
                />
            </Box>
            <Box>
                <Button variant="text" onClick={UpdateAssociatedRecipes}>Save</Button>
            </Box> */}

              {singleRecipe.ingredients && 
                  <>
                    <div>Ingredients</div>
                    <RecipeIngredients 
                      ingredients={singleRecipe.ingredients} 
                      setIngredients={singleRecipe.setIngredients}  
                    />
                  </>
              }
              {singleRecipe.instructions && 
                <>
                  <div>Instructions</div>
                  <RecipeInstructions 
                    instructions={singleRecipe.instructions} 
                    setInstructions={singleRecipe.setInstructions}
                  />
                </>
              }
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

export default ViewRecipe;