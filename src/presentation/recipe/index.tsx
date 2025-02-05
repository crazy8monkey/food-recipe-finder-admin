import './styles.scss'
import React, { useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { 
  useSetRecoilState, 
} from 'recoil';
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Checkbox,
  Autocomplete
} from '@mui/material'

import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useGetRecipeInfo } from '../../domain/use-case/use-get-recipe';
import RecipeIngredients from './ingredients';
import RecipeInstructions from './instructions';
import { useGetRecipeList } from '../../domain/use-case/use-get-recipe-list';
import CategoryAdapter from '../../domain/adapter/category-adapter';
import CategoryClient from '../../api/category-client';
import { useGetCategories } from '../../domain/use-case/use-get-categories';
import { useSaveRecipe } from '../../domain/use-case/use-save-recipe';
import { appMessageState } from '../../state/app';
import { Recipe, SaveRecipe } from '../../domain/model/recipe';
import { Category } from '../../domain/model/category';

const ViewRecipe = () => {

  const params = useParams()
  const setAppMessage = useSetRecoilState(appMessageState);

  
  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  const categoryAdapter = useMemo(() => {
    return new CategoryAdapter(new CategoryClient());
  }, [])

  const singleRecipe = useGetRecipeInfo(recipeAdapter, params.id)
  const recipeList = useGetRecipeList(recipeAdapter);
  const categoryList = useGetCategories(categoryAdapter)

  const { mutateAsync: saveRecipeAsync } = useSaveRecipe(recipeAdapter)
  
  const submitRecipe = useCallback(async() => {
    
    const recipeData:SaveRecipe = {
      recipe:singleRecipe.recipe as Recipe,
      categorIds: singleRecipe.recipeCategories.map((category: Category) => category.id as number),
      description: singleRecipe.description,
      ingredients: singleRecipe.ingredients,
      instructions: singleRecipe.instructions,
      relatedRecipes: singleRecipe.associatedRecipes.map((recipe: Recipe) => recipe.id as number)
    };

    if(params.id) {
      recipeData.id = Number(params.id)
    }

    await saveRecipeAsync(recipeData);
    
    setAppMessage("Recipe Updated");
  }, [singleRecipe, params])

  console.log("singleRecipe => ", singleRecipe);
  console.log("params => ", params);

  return(
    <Container>
      <Typography variant='h2'>{params.id ? "Edit" : "Add"} Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        {singleRecipe.isError && 
            <div>There is some problem!</div>
        }

        {singleRecipe.isLoading  &&
            <div>Loading...</div>
        }
          
        {singleRecipe.isFetched &&
          <>
            <Box style={{margin: '15px 0px'}}>
              <TextField 
                label="Recipe Name" 
                    name='name'
                    fullWidth
                    value={singleRecipe.recipe ? singleRecipe.recipe.name : ""}
                    onChange={(evt) => {
                      if(singleRecipe.recipe) {
                        const currentRecipe = {...singleRecipe.recipe};
                        currentRecipe.name = evt.target.value;
                        singleRecipe.setRecipe(currentRecipe)
                      }
                    }}
                    variant='outlined' 
                  />
            </Box>
            {singleRecipe.recipe && 
              <>
                
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                      label="Recipe Image URL" 
                      name='recipe_image'
                      fullWidth
                      value={singleRecipe.recipe.recipe_image}
                      //onChange={(evt) => singleRecipe.recipe.setImageUrl(evt.target.value)}
                      variant='outlined' 
                    />
                </Box>
                <Box style={{margin: '15px 0px'}}>
                  <Checkbox
                    checked={singleRecipe.recipe.visible}
                    onChange={(evt) => {
                      if(singleRecipe.recipe) {
                        const currentRecipe = {...singleRecipe.recipe}
                        currentRecipe.visible = evt.target.checked ? true : false
                        singleRecipe.setRecipe(currentRecipe);
                      }
                    }}
                  /> Show Recipe
                </Box>
              </>
            }

            {singleRecipe.recipeCategories && categoryList.data && 
              <Box style={{margin:'15px 0px'}}>
                <Autocomplete
                  multiple
                  id="tags-outlined"
                  options={categoryList.data}
                  value={[...singleRecipe.recipeCategories]}
                  getOptionLabel={(option) => `${option.name}`}
                  onChange={(evt, values) => singleRecipe.setRecipeCategories(values)}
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
            }

            {singleRecipe.description &&
              <textarea
                style={{width: '100%'}}
                rows={4}
                placeholder="Add a comment"
                value={singleRecipe.description}
                onChange={(e) => singleRecipe.setDescription(e.target.value)} 
              />
            }

            {singleRecipe.associatedRecipes && recipeList.data &&
              <Box style={{margin:'15px 0px'}}>
                <Autocomplete
                  multiple
                  id="tags-outlined"
                  options={recipeList.data}
                  value={[...singleRecipe.associatedRecipes]}
                  getOptionLabel={(option) => `${option.name}`}
                  onChange={(evt, values) => singleRecipe.setAssociatedRecipes(values)}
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
            }
              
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
        <Button onClick={submitRecipe} variant="text">Save</Button>        
      </Box>
    </Container>
  )
} 

export default ViewRecipe;