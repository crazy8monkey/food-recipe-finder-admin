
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

const RecipeAdd = () => {

  const setAppMessage = useSetRecoilState(appMessageState);
  const navigate = useNavigate();
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  

  const submitRecipe = () => {
    RecipeService.Add({name, url, visible: 0, page_id: 0}).then((response) => {
      setAppMessage((oldMessage) => "Recipe Added");
      navigate(`/edit/${response.id}`);
    });
  }

  return(
    <Container>
      <Typography variant='h2'>Add Recipe</Typography>
      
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
          name='url'
          fullWidth
          value={url}
          onChange={(evt) => setUrl(evt.target.value)}
          variant='outlined' />
      </Box>
      {/* <Box style={{margin: '15px 0px'}}>
        <TextField 
          label="Recipe Image URL" 
          name='image'
          fullWidth
          value={image}
          onChange={(evt) => setImage(evt.target.value)}
          variant='outlined' />
      </Box> */}
      <Box>
        <Button variant="text" onClick={submitRecipe}>Save</Button>
      </Box>
    </Container>
  )
}

export default RecipeAdd;
