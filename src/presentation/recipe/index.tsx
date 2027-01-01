import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';
import { ingredientRepository, recipeRepository } from '../../repositories';
import { useGetRecipe } from '../../domain/use-case/recipe/use-get-recipe';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { useSaveRecipe } from '../../domain/use-case/recipe/use-save-recipe';
import { Recipe, RecipeIngredient } from '../../domain/model/recipe';
import { toggleIngredient } from '../../domain/services/toggle-ingredient';
import { useRunAction } from '../hooks/use-run-action';
import RecipeDetail from './detail';
import Categories from './categories';
import RecipeIngredients from './ingredients';

type RecipeForm = Omit<Recipe, 'recipe_id'>;

const emptyRecipe: RecipeForm = {
  name: "",
  url: "",
  visible: false,
  categories: [],
  ingredients: [],
  image: "",
  attribution: ""
};

const ViewRecipe = () => {
  const { id } = useParams();
  const runAction = useRunAction();

  const { data, refetch } = useGetRecipe(recipeRepository, id);
  const { data: selectableIngredients = [] } = useGetIngredients(ingredientRepository);
  const { mutateAsync: saveRecipeAsync, isPending } = useSaveRecipe(recipeRepository);

  const [recipe, setRecipe] = useState<RecipeForm>(emptyRecipe);

  useEffect(() => {
    if (data) setRecipe(data);
  }, [data]);

  const updateRecipe = (changes: Partial<RecipeForm>) => setRecipe((current) => ({ ...current, ...changes }));

  const handleToggle = useCallback(({ ingredient_id, name }: RecipeIngredient) => {
    setRecipe((current) => ({
      ...current,
      ingredients: toggleIngredient(current.ingredients, { ingredient_id, name })
    }));
  }, []);

  const saveRecipe = () => runAction(
    () => saveRecipeAsync({
      ...recipe,
      recipe_id: id,
      // The API only accepts text, though it returns null when there's no image
      image: recipe.image ?? "",
      ingredients: recipe.ingredients.map((ingredient) => ingredient.ingredient_id)
    }),
    { success: id ? "Recipe Updated" : "Recipe Added", failure: "Unable to save recipe" }
  );

  return (
    <Container>
      <Typography variant='h2'>{id ? "Edit" : "Add"} Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        <RecipeDetail recipe={recipe} updateRecipe={updateRecipe} />

        <Categories
          categories={recipe.categories}
          setCategories={(categories) => updateRecipe({ categories })}
        />

        <RecipeIngredients
          recipeId={id}
          ingredients={recipe.ingredients}
          selectableIngredients={selectableIngredients}
          onToggle={handleToggle}
          onImported={refetch}
        />

        <Button onClick={saveRecipe} disabled={isPending || (!!id && !data)} variant="text">Save</Button>
      </Box>
    </Container>
  )
}

export default ViewRecipe;
