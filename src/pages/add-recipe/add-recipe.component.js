
import React from 'react';

import RecipeService from '../../services/recipe.service';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

import RecipeForm from '../../components/recipe-form/recipe-form.component';
import { useNavigate } from 'react-router-dom';

function withNavigate(Component) {
  function ComponentWithRouter(props) {
    const navigate = useNavigate();
    return <Component {...{ navigate}} />
  }
  return ComponentWithRouter
}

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

  closeSnackBar = () => {
    this.setState({ snackBar: false });
  }

  submitRecipe = e => {
    const { navigate } = this.props;
    this.childRef.current.handleSubmit(e);
    RecipeService.Add(this.childRef.current.state).then((response) => {
      navigate(`/edit/${response.recipe}`);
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

const HOCAddRecipe = withNavigate(AddRecipe);

export default HOCAddRecipe;
