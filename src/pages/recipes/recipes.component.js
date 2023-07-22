
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import DeleteIcon from '@mui/icons-material/Delete';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';

import RecipeService from '../../services/recipe.service';

import './recipes.component.styles.scss';
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const setAppMessage = useSetRecoilState(appMessageState);

  useEffect(() => {
    RecipeService.List().then((recipes) => {
      setRecipes(recipes);
    });
  }, []);

  const removeRecipe = id => {
    RecipeService.Remove(id).then((response) => {
      const newRecipeResults = recipes
      const recipeIndex = newRecipeResults.findIndex((recipe) => recipe.recipe_id === id);
      newRecipeResults.splice(recipeIndex, 1);
      setRecipes(prevRecipeResults => ([...newRecipeResults]));
      setAppMessage((oldMessage) => "Recipe Removed");
    });
  }

  return (
    <Container maxWidth="sm">
      <Box>
        <List>
          {recipes.map((recipe) => 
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


export default Recipes;