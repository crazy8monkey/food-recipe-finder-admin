
import React from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

import RecipeForm from '../../components/recipe-form/recipe-form.component';

class AddRecipe extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      reference: '',
      ingredients: [],
      instructions: []
    }
    this.childRef = React.createRef();
  }

  submitRecipe = e => {
    this.childRef.current.handleSubmit(e);
    RecipeService.Add(this.childRef.current.state).then((response) => {
      // deal with this later
    });
  }

  render() {    
    return(
      <Container maxWidth="sm">
        <RecipeForm {...this.state} ref={this.childRef} />
        <Button variant="text" onClick={this.submitRecipe}>Save</Button>
      </Container>
    )
  }
}

export default AddRecipe;