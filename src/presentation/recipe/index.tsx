import './styles.scss'
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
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
import Description from './description';
import { useGetRecipeDescription } from '../../domain/use-case/use-get-recipe-description';
import RelatedRecipes from './related-recipes';
import { useGetRecipeInstructions } from '../../domain/use-case/use-get-recipe-instructions';
import RecipeInstructions from './instructions';
import { useGetRelatedRecipes } from '../../domain/use-case/use-get-related-recipes';
import { getCategoryIds } from '../../domain/services/get-category-ids';
import { getRecipeIds } from '../../domain/services/get-recipe-ids';

const ViewRecipe = () => {

  const params = useParams();

  const { setMessage } = useContext(SnackBarContext);

  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  
  const getRecipe = useGetRecipe(recipeAdapter, params.id);
  const getIngredients = useGetRecipeIngredients(recipeAdapter, params.id);
  const getCategories = useGetRecipeCategories(recipeAdapter, params.id);
  const getDescription = useGetRecipeDescription(recipeAdapter, params.id);
  const getInstructions = useGetRecipeInstructions(recipeAdapter, params.id);
  const getRelatedRecipes = useGetRelatedRecipes(recipeAdapter, params.id);
  
  const [recipe, setRecipe] = useState<Recipe>({
    name: "",
    url: "",
    visible: false, 
    page_id: 0,
    recipe_image: "",
    blogger_id: 0
  });
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);
  const [description, setDescription] = useState<string>('');
  const [associatedRecipes, setAssociatedRecipes] = useState<Recipe[]>([]);
  const [instructions, setInstructions] = useState<string[]>([])

  useEffect(() => {
    if(getRecipe.data) {
      setRecipe(getRecipe.data)
    } 
  }, [getRecipe.data])

  useEffect(() => {
    if(getCategories.data) {
      setRecipeCategories(getCategories.data)
    } 
  }, [getCategories.data])

  useEffect(() => {
    if(getDescription.data) {
      setDescription(getDescription.data)
    } 
  }, [getDescription.data])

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

  const { mutateAsync: saveRecipeAsync } = useSaveRecipe(recipeAdapter)
  
  const submitRecipe = useCallback(async() => {
    
    const recipeData:SaveRecipe = {
      recipe:recipe as Recipe,
      categorIds: getCategoryIds(recipeCategories),
      description,
      ingredients,
      instructions,
      relatedRecipes: getRecipeIds(associatedRecipes)
    };

    if(params.id) {
      recipeData.id = Number(params.id)
    }

    await saveRecipeAsync(recipeData);
    
    setMessage("Recipe Updated");
  }, [params, recipe, recipeCategories, setMessage, saveRecipeAsync, associatedRecipes, description, instructions, ingredients])

  return(
    <Container>
      <Typography variant='h2'>{params.id ? "Edit" : "Add"} Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        {getRecipe.isError ? (
          <div>There is some problem!</div>
        ) : getRecipe.isLoading ? (
          <div>Loading...</div>
        ) :  getRecipe.isFetched && getRecipe.data && (
          <RecipeDetail 
            recipe={recipe} 
            setRecipe={setRecipe} 
          />
        )}

        <Description 
          description={description} 
          setDescription={setDescription} 
        />

        {getCategories.isError ? (
          <div>There is some problem!</div>
        ) : getCategories.isLoading ? (
          <div>Loading...</div>
        ) : getCategories.isFetched && getCategories.data && (
          <Categories 
            recipeCategories={recipeCategories} 
            setRecipeCategories={setRecipeCategories} 
          />
        )}

        {getRelatedRecipes.isError ? (
          <div>There is some problem!</div>
        ) : getRelatedRecipes.isLoading ? (
          <div>Loading...</div>
        ) : getRelatedRecipes.isFetched && getRelatedRecipes.data && (
          <RelatedRecipes 
            recipeAdapter={recipeAdapter} 
            associatedRecipes={associatedRecipes} 
            setAssociatedRecipes={setAssociatedRecipes} 
          />
        )}

        {getIngredients.isError ? (
          <div>There is some problem!</div>
        ) : getIngredients.isLoading ? (
          <div>Loading...</div>
        ): getIngredients.isFetched && getIngredients.data && (
          <RecipeIngredients 
            ingredients={ingredients} 
            setIngredients={setIngredients}  
          />
        )}

        {getInstructions.isError ? (
          <div>There is some problem!</div>
        ) : getInstructions.isLoading ? (
          <div>Loading...</div>
        ): getInstructions.isFetched && getInstructions.data && (
          <>
            <div>Instructions</div>
            <RecipeInstructions 
              instructions={instructions} 
              setInstructions={setInstructions}
            />
          </>
        )}
        <Button onClick={submitRecipe} variant="text">Save</Button>        
      </Box>
    </Container>
  )
} 

export default ViewRecipe;