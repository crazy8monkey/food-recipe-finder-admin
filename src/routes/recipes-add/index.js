import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
import {
    Container,
    Typography,
    Button,
    Box,
    TextField
} from '@mui/material';
import { RecipeService } from '../../services';
import { appMessageState, bloggerListAdam } from '../../state'

const RecipeAdd = () => {

  const setAppMessage = useSetRecoilState(appMessageState);
  const allBloggerListAtom = useRecoilValueLoadable(bloggerListAdam);
  const [bloggerList, setBloggerList] = React.useState([]);

  const navigate = useNavigate();
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')

  useEffect(() => {
    if(allBloggerListAtom.state === "hasValue") {
        setBloggerList(allBloggerListAtom.contents)
    }
  }, [allBloggerListAtom.state, allBloggerListAtom.contents])
  

  const submitRecipe = () => {
    RecipeService.Add({
      name, 
      url, 
      visible: 0, 
      page_id: 0, 
      recipe_image: '', 
      attribution: '',
      attribution_link: ''
    }).then((response) => {
      setAppMessage((oldMessage) => "Recipe Added");
      navigate(`/recipes/edit/${response.id}`);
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
