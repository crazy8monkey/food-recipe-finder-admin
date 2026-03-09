import { useLocation, useParams } from 'react-router-dom';
import './styles.scss'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SnackBarContext } from '../../context/snackbar';
import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetRecipe } from '../../domain/use-case/recipe/use-get-recipe';
import { useGetRecipeIngredients } from '../../domain/use-case/recipe/use-get-recipe-ingredients';
import { useGetRecipeCategories } from '../../domain/use-case/recipe/use-get-recipe-categories';
import { useGetRelatedRecipes } from '../../domain/use-case/recipe/use-get-related-recipes';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { Recipe, RecipeIngredient, SaveRecipe } from '../../domain/model/recipe';
import { Ingredient } from '../../domain/model/ingredient';
import { Category } from '../../domain/model/category';
import { useSaveRecipe } from '../../domain/use-case/recipe/use-save-recipe';
import { getCategoryIds } from '../../domain/services/get-category-ids';
import { getRecipeIds } from '../../domain/services/get-recipe-ids';
import { Box, Button, Container, Typography } from '@mui/material';
import RecipeDetail from './detail';
import Categories from './categories';
import RelatedRecipes from './related-recipes';
import RecipeIngredients from './ingredients';
import RecipeInstructions from './instructions';
import { useGetRecipeInstructions } from '../../domain/use-case/recipe/use-get-recipe-instructions';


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
  
  const nutritionList = useGetIngredients(ingredientAdapter);
  
  const [recipe, setRecipe] = useState<Recipe>({
    name: "",
    url: "",
    visible: "0", 
    show_case: myParam === 'true' ? "1" : "0",
    recipe_image: "",
    attribution: "",
    exclusive: "0"
  });
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [selectableIngredients, setSelectableIngredients] = useState<Ingredient[]>([]);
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
    
      setMessage( params.id ? "Recipe Updated" : "Recipe Added");
    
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

        {recipe.show_case === "0" && 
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
          recipeId={params.id} ingredientsUseQuery={getIngredients}
        />

        {recipe.show_case === "0" && 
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