import './styles.scss'
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
} from '@mui/material'
import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useGetRecipe } from '../../domain/use-case/use-get-recipe';
import RecipeIngredients from './ingredients';
import { useSaveRecipe } from '../../domain/use-case/use-save-recipe';
import { Ingredient, Recipe, SaveRecipe } from '../../domain/model/recipe';
import { SnackBarContext } from '../../context/snackbar';
import { useGetRecipeIngredients } from '../../domain/use-case/use-get-recipe-ingredients';
import { useGetRecipeCategories } from '../../domain/use-case/use-get-recipe-categories';
import { Category } from '../../domain/model/category';
import RecipeDetail from './detail';
import Categories from './categories';
import RelatedRecipes from './related-recipes';
import { useGetRecipeInstructions } from '../../domain/use-case/use-get-recipe-instructions';
import RecipeInstructions from './instructions';
import { useGetRelatedRecipes } from '../../domain/use-case/use-get-related-recipes';
import { getCategoryIds } from '../../domain/services/get-category-ids';
import { getRecipeIds } from '../../domain/services/get-recipe-ids';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutritionList } from '../../domain/use-case/use-get-ingredients';
import { Nutrition } from '../../domain/model/nutrition';

const ViewRecipe = () => {
  const location = useLocation();

  // Parse query parameters
  const queryParams = new URLSearchParams(location.search);
  const myParam = queryParams.get('show_case'); // Replace 'myParam' with your key

  const params = useParams();

  const { setMessage } = useContext(SnackBarContext);

  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  const ingredientAdapter = useMemo(() => {
    return new IngredientAdapter(new IngredientClient());
  }, [])
  
  const getRecipe = useGetRecipe(recipeAdapter, params.id);
  const getIngredients = useGetRecipeIngredients(recipeAdapter, params.id);
  const getCategories = useGetRecipeCategories(recipeAdapter, params.id);
  const getInstructions = useGetRecipeInstructions(recipeAdapter, params.id);
  const getRelatedRecipes = useGetRelatedRecipes(recipeAdapter, params.id);
  
  const nutritionList = useGetNutritionList(ingredientAdapter);
  
  const [recipe, setRecipe] = useState<Recipe>({
    name: "",
    url: "",
    visible: false, 
    show_case: myParam === 'true',
    recipe_image: "",
    description: "",
    attribution: "",
    exclusive: false
  });
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectableIngredients, setSelectableIngredients] = useState<Nutrition[]>([]);
  const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);
  const [associatedRecipes, setAssociatedRecipes] = useState<Recipe[]>([]);
  const [instructions, setInstructions] = useState<string[]>([])

  useEffect(() => {
    if(getRecipe.data) {
      setRecipe(getRecipe.data);
    } 
  }, [getRecipe.data])

  useEffect(() => {
    if(getCategories.data) {
      setRecipeCategories(getCategories.data)
    } 
  }, [getCategories.data])

  useEffect(() => {
    if(getRelatedRecipes.data) {
      setAssociatedRecipes(getRelatedRecipes.data)
    } 
  }, [getRelatedRecipes.data])

  useEffect(() => {
    if(getIngredients.data) {
      setIngredients(getIngredients.data)
    } 
  }, [getIngredients.data])

  useEffect(() => {
    if(getInstructions.data) {
      setInstructions(getInstructions.data)
    } 
  }, [getInstructions.data])

  useEffect(() => {
    if(nutritionList.data) {
      setSelectableIngredients(nutritionList.data);
    } 
  }, [nutritionList.data])

  const { mutateAsync: saveRecipeAsync } = useSaveRecipe(recipeAdapter)
  
  const submitRecipe = useCallback(async() => {

    try {
      const recipeData:SaveRecipe = {
        recipe,
        categorIds: getCategoryIds(recipeCategories),
        ingredients,
        instructions,
        relatedRecipes: getRecipeIds(associatedRecipes)
      };

      if(params.id) {
        recipeData.id = Number(params.id)
      }

      await saveRecipeAsync(recipeData);
    
      setMessage( params.id ? "Recipe Added" : "Recipe Updated");
    
    } catch (err: any) {
      setMessage(err.response?.data?.detail)
    }
    
    
  }, [params, recipe, recipeCategories,setMessage, saveRecipeAsync, associatedRecipes, instructions, ingredients])

  return(
    <Container>
      <Typography variant='h2'>{params.id ? "Edit" : "Add"} Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        
        <RecipeDetail 
          recipe={recipe}
          setRecipe={setRecipe} 
        />

        <Categories 
          recipeCategories={recipeCategories} 
          setRecipeCategories={setRecipeCategories} 
        />

        {!recipe.show_case && 
          <RelatedRecipes 
            recipeAdapter={recipeAdapter} 
            associatedRecipes={associatedRecipes} 
            setAssociatedRecipes={setAssociatedRecipes} 
          />
        }

        <RecipeIngredients 
          ingredients={ingredients}
          setIngredients={setIngredients}
          selectedNutritionList={selectableIngredients} 
        />

        {!recipe.show_case && 
          <RecipeInstructions 
            instructions={instructions} 
            setInstructions={setInstructions}
          />
        }
        
        <Button onClick={submitRecipe} variant="text">Save</Button>        
      </Box>
    </Container>
  )
} 

export default ViewRecipe;