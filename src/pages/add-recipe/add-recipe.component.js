
import React, { useRef } from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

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
    <Container maxWidth="sm">
      <RecipeForm {...props} />
      <Button variant="text" onClick={submitRecipe}>Save</Button>
    </Container>
  )
}

export default AddRecipe;
