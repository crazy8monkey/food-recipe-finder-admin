import './styles.scss';
import React, { useCallback, useContext, useMemo, useState } from 'react';

import {
  Container,
  Box,
  Button,
  Tabs,
  Tab
} from '@mui/material'
import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useGetRecipeList } from '../../domain/use-case/recipe/use-get-recipe-list';
import { SnackBarContext } from '../../context/snackbar';
import CustomTabPanel from '../components/tab-panel';
import { getRecipes } from '../../domain/services/get-recipes';
import RecipeListContainer from './recipe-list-container';
import { useRemoveRecipe } from '../../domain/use-case/recipe/use-remove-recipe';
import { Recipe } from '../../domain/model/recipe';


const RecipesList = () => {

  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  const [tabIndex, setTabIndex] = useState<number>(0);

  const { setMessage } = useContext(SnackBarContext);

  const recipeList = useGetRecipeList(recipeAdapter);
  const { mutateAsync: removeRecipeAsync } = useRemoveRecipe(recipeAdapter);
  
  const removeRecipe = useCallback(async(recipeId: string) => {
    await removeRecipeAsync(recipeId);     
    setMessage("Recipe Removed");
  }, [setMessage, removeRecipeAsync])


  const handleTabChange = useCallback((event: unknown, newValue: number) => {
    setTabIndex(newValue);
  }, [setTabIndex]);

  // const mainRecipes = useMemo(() => {
  //   if (recipeList.data) {
  //     return getRecipes(recipeList.data, false);
  //   }
  //   return [];
  // }, [recipeList.data]);

  // const showCaseRecipes = useMemo(() => {
  //   if (recipeList.data) {
  //     return getRecipes(recipeList.data, true);
  //   }
  //   return [];
  // }, [recipeList.data]);

  // Split recipes into two lists
  const mainRecipes: Recipe[] = getRecipes(false, recipeList.data);
  const showCaseRecipes: Recipe[] = getRecipes(true, recipeList.data);

  return (
    <Container>
      <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
        <Tab label="Your Recipes"/>
        <Tab label="Show Case Recipes"/>
      </Tabs>
      {recipeList.isError && 
        <div>There is some problem!</div>
      }

      {recipeList.isLoading  &&
          <div>Loading...</div>
      }

      {recipeList.data  &&
        <>
          <CustomTabPanel value={tabIndex} index={0}>
            <Box>
              <Button href="/recipes/add?show_case=false" variant="text">ADD RECIPE</Button>
            </Box>
            <RecipeListContainer 
              currentRecipes={mainRecipes} 
              removeRecipe={removeRecipe} 
            />
          </CustomTabPanel>
          <CustomTabPanel value={tabIndex} index={1}>
            <Box>
              <Button href="/recipes/add?show_case=true" variant="text">ADD RECIPE</Button>
            </Box>
            <RecipeListContainer 
              currentRecipes={showCaseRecipes} 
              removeRecipe={removeRecipe} 
            />
          </CustomTabPanel>
        </>      
      }
    </Container>
  );
}


export default RecipesList;