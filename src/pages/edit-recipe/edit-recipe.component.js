import React, { useRef } from 'react';

import RecipeService from '../../services/recipe.service';
import IngredientsService from '../../services/ingredients.service';
import InstructionsService from '../../services/instructions.service';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import RecipeForm from '../../components/recipe-form/recipe-form.component';
import { useParams } from 'react-router-dom';
import { useRecoilValueLoadable } from 'recoil';
import { viewRecipeAtom } from '../../state/recipes'
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'
import { Box } from '@mui/material';


const EditRecipe = () => {

  const params = useParams()
  const childRef = useRef(null);
  const viewRecipe = useRecoilValueLoadable(viewRecipeAtom(params.id));
  const setAppMessage = useSetRecoilState(appMessageState);

  const submitRecipe = e => {
    const recipe = childRef.current.getRecipe();
    RecipeService.Update(params.id, recipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Updated");
    });
  }

  const submitIngredients = e => {
    const ingredients = childRef.current.getIngredients();
    IngredientsService.Update(params.id, {'ingredients': ingredients}).then((response) => {
      setAppMessage((oldMessage) => "Ingredients Updated");
    });
  }

  const submitInstructions = e => {
    const instructions = childRef.current.getInstructions();
    InstructionsService.Update(params.id, {'instructions': instructions}).then((response) => {
      setAppMessage((oldMessage) => "Instructions Updated");
    })
  }

  if (viewRecipe.state === "hasError") {
    return <Container maxWidth="sm"> There is some problem! </Container>;
  }

  if (viewRecipe.state === "loading") {
    return <Container maxWidth="sm">Loading...</Container>;
  }

  if (viewRecipe.state === "hasValue") {
    const props = {
      name: viewRecipe.contents.name, 
      reference: viewRecipe.contents.reference, 
      image: viewRecipe.contents.image.url,
      ingredients: viewRecipe.contents.ingredients, 
      instructions: viewRecipe.contents.instructions, 
      ref: childRef
    }

    return(
      <Container>
        <Typography variant='h2'>Edit Recipe</Typography>
        <Box style={{padding:'20px 0px 0px 0px'}}>
          <RecipeForm {...props} 
            mode="Edit"
            ingredientsOnClick={submitIngredients} 
            instructionsOnClick={submitInstructions} 
            recipeDetailOnClick={submitRecipe} />
        </Box>
      </Container>
    )
  }
} 

export default EditRecipe;