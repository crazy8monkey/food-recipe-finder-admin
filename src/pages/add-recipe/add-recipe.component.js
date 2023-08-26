
import React from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { useState } from 'react';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { useNavigate } from 'react-router-dom';
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'

const AddRecipe = () => {

  const setAppMessage = useSetRecoilState(appMessageState);
  const navigate = useNavigate();
  const [name, setName] = useState('')
  const [reference, setReference] = useState('')
  const [image, setImage] = useState('')
  

  const submitRecipe = () => {
    RecipeService.Add({name, reference, image}).then((response) => {
      setAppMessage((oldMessage) => "Recipe Added");
      navigate(`/edit/${response.recipe}`);
    });
  }

  return(
    <Container>
      <Typography variant='h2'>Add Recipe</Typography>
      <Box>
        <Button variant="text" onClick={submitRecipe}>Save</Button>
      </Box>
      <Box style={{margin: '15px 0px'}}>
        <TextField 
          label="Recipe Name" 
          name='name'
          fullWidth
          value={name}
          onChange={(evt) => setName(evt.target.value)}
          variant='outlined' />
      </Box>      
      <Box style={{margin: '15px 0px'}}>
        <TextField 
          label="Website" 
          name='reference'
          fullWidth
          value={reference}
          onChange={(evt) => setReference(evt.target.value)}
          variant='outlined' />
      </Box>
      <Box style={{margin: '15px 0px'}}>
        <TextField 
          label="Recipe Image URL" 
          name='image'
          fullWidth
          value={image}
          onChange={(evt) => setImage(evt.target.value)}
          variant='outlined' />
      </Box>
    </Container>
  )
}

export default AddRecipe;
