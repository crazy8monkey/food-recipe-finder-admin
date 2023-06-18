
import React from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import DeleteIcon from '@mui/icons-material/Delete';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Snackbar from '@mui/material/Snackbar';
import Container from '@mui/material/Container';

import RecipeService from '../../services/recipe.service';

import './recipes.component.styles.scss';



class Recipes extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      recipes: [],
      snackBar: false
    }
    console.log(props);
  }

  componentDidMount() {
    RecipeService.List().then((recipes) => {
      this.setState({ recipes });
    });
  }

  removeRecipe = id => {
    const { recipes } = this.state;
    RecipeService.Remove(id).then((response) => {
      const recipeIndex = recipes.findIndex((recipe) => recipe.recipe_id === id);
      recipes.splice(recipeIndex, 1);
      this.setState({ recipes, snackBar: true });
    });
  }

  closeSnackBar = () => {
    this.setState({ snackBar: false });
  }

  render() {
    const { recipes, snackBar } = this.state;
    return (
      <Container maxWidth="sm">
        <Box>
          <List>
          {recipes.map((recipe) => 
            <div key={recipe.recipe_id}>
              <ListItem 
              
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => this.removeRecipe(recipe.recipe_id)}>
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
          <Snackbar
            anchorOrigin= {{
              vertical: 'top',
              horizontal: 'center',
            }}
            open={snackBar}
            onClose={this.closeSnackBar}
            message="Recipe Removed"
          />
        </Box>
      </Container>
      
    )
  }
}

export default Recipes;