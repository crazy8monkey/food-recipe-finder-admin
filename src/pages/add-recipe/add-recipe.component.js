
import React, { useRef } from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import RecipeForm from '../../components/recipe-form/recipe-form.component';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'

const AddRecipe = () => {

  const setAppMessage = useSetRecoilState(appMessageState);
  const navigate = useNavigate();
  const childRef = useRef(null);

  const props = {
    name: '', 
    reference: '', 
    image: '',
    ingredients: [], 
    instructions: [], 
    ref: childRef
  }

  const submitRecipe = () => {
    const recipe = childRef.current.getRecipe();
    RecipeService.Add(recipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Added");
      navigate(`/edit/${response.recipe}`);
    });
  }

  return(
    <Container>
      <Typography variant='h2'>Add Recipe</Typography>
      <RecipeForm {...props} 
        recipeDetailOnClick={submitRecipe} 
        mode="Add" />
    </Container>
  )
}

export default AddRecipe;
