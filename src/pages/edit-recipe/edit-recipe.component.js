import React, { useRef } from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

import RecipeForm from '../../components/recipe-form/recipe-form.component';
import { useParams } from 'react-router-dom';
import { useRecoilValueLoadable } from 'recoil';
import { viewRecipeAtom } from '../../state/recipes'
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'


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
      <Container maxWidth="sm">
        <RecipeForm {...props} />
        <Button variant="text" onClick={submitRecipe}>Save</Button>
      </Container>
    )
  }
} 

export default EditRecipe;