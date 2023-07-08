
import React from 'react';


import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { Typography } from '@mui/material';

class RecipeForm extends React.Component {
  
    constructor(props) {
        super(props);
        this.state = {
            name: props.name,
            reference: props.reference,
            ingredients: props.ingredients,
            instructions: props.instructions,
        }
        this.myRef = React.createRef();
    }


    componentDidMount() {
      
    }
   

    componentWillReceiveProps(props) {
      this.setState({ 
        name: props.name,
        reference: props.reference,
        ingredients: props.ingredients,
        instructions: props.instructions
      })
    }

    handleChange = event => {
        const { value, name } = event.target;
        this.setState({ [name]: value });
    };
    
    handleIngredientChange = (evt, index) => {
        const { value, name } = evt.target;
        const { ingredients } = this.state;
        ingredients[index][name] = value;
        this.setState({ ingredients });
    }

    handleInstructionChange = (evt, index) => {
      const { value, name } = evt.target;
      const { instructions } = this.state;
      instructions[name] = value;
      this.setState({ instructions });
  }

    addIngredient = () => {
        const { ingredients } = this.state;
        ingredients.push({
          measurement: '',
          name: ''
        });
        this.setState({ ingredients });
    }

    removeIngredient = (index) => {
      const { ingredients } = this.state;
      ingredients.splice(index, 1);
      this.setState({ ingredients });
    }

    addInstructions = () => {
      const { instructions } = this.state;
      instructions.push('');
      this.setState({ instructions });
    }

    removeStep = (index) => {
      const { instructions } = this.state;
      instructions.splice(index, 1);
      this.setState({ instructions });
    }

    handleSubmit = (event)=> {
        event.preventDefault();
    }

    render() {
        const { name, reference, ingredients, instructions } = this.state;

        return(
          <form ref={this.myRef}>
            <Grid>
              <TextField 
                label="Recipe Name" 
                name='name'
                fullWidth
                value={name}
                onChange={this.handleChange} 
                variant='outlined' />
            </Grid>

            <Grid style={{margin: '15px 0px'}}>
              <TextField 
                label="Website" 
                name='reference'
                fullWidth
                value={reference}
                onChange={this.handleChange} 
                variant='outlined' />
            </Grid>
            
            <Paper style={{padding:'10px 20px', margin:'15px 0px'}}>
              <Grid container style={{margin: '10px 0px 20px 0px', alignItems: 'center'}}>
                <Grid item xs={10}>
                  <Typography variant="h4">
                    Ingredients  
                  </Typography>
                </Grid>
                <Grid item xs={2} style={{textAlign:'right'}}>
                  <AddIcon onClick={this.addIngredient} />
                </Grid>
              </Grid>
              {ingredients?.map((ingredient, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <Grid item xs={5}>
                    <TextField 
                      label="Measurement" 
                      name="measurement"
                      fullWidth
                      value={ingredient.measurement}
                      onChange={(evt) => this.handleIngredientChange(evt, index)} 
                      variant="outlined" />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField 
                      label="Ingredient" 
                      name="name"
                      fullWidth
                      value={ingredient.name}
                      onChange={(evt) => this.handleIngredientChange(evt, index)} 
                      variant="outlined" />
                  </Grid>
                  <Grid item xs={1} style={{textAlign:'right'}}>
                    <DeleteIcon onClick={() => this.removeIngredient(index)}/>
                  </Grid>
                </Grid>
              ))}
            </Paper>
            
            <Paper style={{padding:'10px 20px', margin:'15px 0px'}}>
              <Grid container style={{margin: '10px 0px 20px 0px', alignItems: 'center'}}>
                <Grid item xs={10}>
                  <Typography variant="h4">
                    Instructions
                  </Typography>
                </Grid>
                <Grid item xs={2} style={{textAlign:'right'}}>
                  <AddIcon onClick={this.addInstructions} />
                </Grid>
              </Grid>
              {instructions?.map((instructions, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <Grid item xs={11}>
                    <TextField 
                      label={`Step ${index + 1}`}
                      name={index.toString()}
                      fullWidth
                      multiline
                      value={instructions.toString()}
                      onChange={(evt) => this.handleInstructionChange(evt, index)} 
                      variant="outlined" />
                  </Grid>
                  
                  <Grid item xs={1} style={{textAlign:'right'}}>
                    <DeleteIcon onClick={() => this.removeStep(index)}/>
                  </Grid>
                </Grid>
              ))}  
            </Paper>
          </form>
        )
    }
}

export default RecipeForm;