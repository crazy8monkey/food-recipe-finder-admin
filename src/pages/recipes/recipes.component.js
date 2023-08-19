
import React from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import DeleteIcon from '@mui/icons-material/Delete';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';

import './recipes.component.styles.scss';
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { appMessageState } from '../../state/app'
import { recipeListAtom } from '../../state/recipes'
import { RecipeService } from '../../services/index';


const Recipes = () => {
  const setAppMessage = useSetRecoilState(appMessageState);

  const [recipeList, setRecipeList] = useRecoilStateLoadable(recipeListAtom);
  
  const removeRecipe = id => {
    RecipeService.Remove(id).then((response) => {
      const newRecipeResults = [...recipeList.contents];
      const recipeIndex = newRecipeResults.findIndex((recipe) => recipe.recipe_id === id);
      newRecipeResults.splice(recipeIndex, 1);
      
      setRecipeList(() => [...newRecipeResults]);
      setAppMessage((oldMessage) => "Recipe Removed");
    });
  }

  if (recipeList.state === "hasError") {
    return <Container maxWidth="sm"> There is some problem! </Container>;
  }

  if (recipeList.state === "loading") {
    return <Container maxWidth="sm">Loading...</Container>;
  }

  if (recipeList.state === "hasValue") {
    return (
      <Container maxWidth="sm">
        <Box>
          <List>
            {recipeList.contents.map((recipe) => 
              <div key={recipe.recipe_id}>
                <ListItem     
                  secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(recipe.recipe_id)}>
                      <DeleteIcon />
                    </IconButton>
                  }
                >
                  <ListItemButton to={`/edit/${recipe.recipe_id}`}>
                    <ListItemText
                      primary={recipe.name}
                    />
                  </ListItemButton>
                </ListItem>
                <Divider />
              </div>
            )}
          </List>    
        </Box>
      </Container>
    );
  }
  
}


export default Recipes;