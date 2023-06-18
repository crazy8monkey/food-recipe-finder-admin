import React from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';


import RecipeForm from '../../components/recipe-form/recipe-form.component';
import { useParams } from 'react-router-dom';


function withRouter(Component) {
  function ComponentWithRouter(props) {
    let params = useParams()
    return <Component {...props} params={params} />
  }
  return ComponentWithRouter
}

class EditRecipe extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      reference: '',
      ingredients: [],
      instructions: [],
      categories: []
    }
    this.childRef = React.createRef();
  }
  
  componentDidMount() {
    RecipeService.Get(this.props.params.id).then((recipe) => {
      this.setState({
        name : recipe.name,
        reference: recipe.reference,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        categories: recipe.categories
      });
    });
    
  }

  submitRecipe = e => {
    this.childRef.current.handleSubmit(e);
    const { name, reference, ingredients, instructions, categories } = this.childRef.current.state;
    const updatedRecipe = { name, reference, ingredients, instructions, categories };
    RecipeService.Update(this.props.params.id, updatedRecipe).then((response) => {
      //deal with this later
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

const HOCEditRecipe = withRouter(EditRecipe);

export default HOCEditRecipe;