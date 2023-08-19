
import React, { useImperativeHandle, useState, forwardRef } from 'react';

import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';

import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import { Typography } from '@mui/material';

const RecipeForm = forwardRef((props, ref) => {
  const [name, setName] = useState(props.name)
  const [reference, setReference] = useState(props.reference)
  const [image, setImage] = useState(props.image)
  const [ingredients, setIngredients] = useState(props.ingredients)
  const [instructions, setInstructions] = useState(props.instructions)

  const addIngredient = () => {
    const currentIngredients = [...ingredients];
    currentIngredients.push({
      measurement: '',
      name: ''
    });
    setIngredients(currentIngredients);
  }

  const handleIngredientChange = (evt, index) => {
    const currentIngredients = [...ingredients];
    const { value, name } = evt.target;
    currentIngredients[index][name] = value;
    setIngredients(currentIngredients);
  }

  const removeIngredient = (index) => {
    const currentIngredients = [...ingredients];
    currentIngredients.splice(index, 1);
    setIngredients(currentIngredients);
  }
  
  const addInstructions = () => {
    const currentInstructions = [...instructions]
    currentInstructions.push('');
    setInstructions(currentInstructions);
  }

  const handleInstructionChange = (evt, index) => {
    const currentInstructions = [...instructions]
    const { value } = evt.target;
    currentInstructions[index] = value;

    setInstructions(currentInstructions);
  }

  const removeStep = (index) => {
    const currentInstructions = [...instructions]
    currentInstructions.splice(index, 1);
    setInstructions(currentInstructions);
  }

  useImperativeHandle(ref, () => ({
    getRecipe: () => {
      return { 
        name,
        reference,
        image
      }
    },
    getIngredients: () => {
      return ingredients
    },
    getInstructions: () => {
      return instructions
    }
  }));

  return(
    <Grid container spacing={2}>
      <Grid item xs={4}>
        <Grid container style={{margin: '0px 0px 20px 0px', alignItems: 'center'}}>
            <Grid item xs={8}>
              <Typography variant="h4">
              Detail  
              </Typography>
            </Grid>
            <Grid item xs={4} style={{textAlign:'right'}}>
              <SaveIcon color="primary" onClick={props.recipeDetailOnClick} style={{margin:'0px 10px'}} />
            </Grid>
        </Grid>
        <Box>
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
      </Grid>
      <Grid item xs={4}>
        <Grid container style={{margin: '0px 0px 20px 0px', alignItems: 'center'}}>
            <Grid item xs={8}>
              <Typography variant="h4">
                Ingredients  
              </Typography>
            </Grid>
            <Grid item xs={4} style={{textAlign:'right'}}>
              {props.mode == "Edit" && 
                <>
                  <SaveIcon color="primary" onClick={props.ingredientsOnClick} style={{margin:'0px 10px'}} />
                  <AddIcon onClick={addIngredient} />
                </>
              }
            </Grid>
        </Grid>
        {props.mode == "Add" &&
          <div>This can be added when new recipe is saved</div>
        }
        {ingredients?.map((ingredient, index) => (
            <Grid container key={index} style={{margin:'15px 0px'}}>
              <Grid item xs={5}>
                <TextField 
                  label="Measurement" 
                  name="measurement"
                  fullWidth
                  value={ingredient.measurement}
                  onChange={(evt) => handleIngredientChange(evt, index)} 
                  variant="outlined" />
              </Grid>
              <Grid item xs={6}>
                <TextField 
                  label="Ingredient" 
                  name="name"
                  fullWidth
                  value={ingredient.name}
                  onChange={(evt) => handleIngredientChange(evt, index)} 
                  variant="outlined" />
              </Grid>
              <Grid item xs={1} style={{textAlign:'right'}}>
                <DeleteIcon onClick={() => removeIngredient(index)}/>
              </Grid>
            </Grid>
          ))}
      </Grid>
      <Grid item xs={4}>
        <Grid container style={{margin: '0px 0px 20px 0px', alignItems: 'center'}}>
            <Grid item xs={8}>
              <Typography variant="h4">
                Instructions
              </Typography>
            </Grid>
            <Grid item xs={4} style={{textAlign:'right'}}>
              {props.mode == "Edit" &&
                <>
                  <SaveIcon color="primary" onClick={props.instructionsOnClick} style={{margin:'0px 10px'}} />
                  <AddIcon onClick={addInstructions} />
                </>
              }
            </Grid>
          </Grid>
          {props.mode == "Add" &&
            <div>This can be added when new recipe is saved</div>
          }
          {instructions?.map((instructions, index) => (
            <Grid container key={index} style={{margin:'15px 0px'}}>
              <Grid item xs={11}>
                <TextField 
                  label={`Step ${index + 1}`}
                  name={index.toString()}
                  fullWidth
                  multiline
                  value={instructions.toString()}
                  onChange={(evt) => handleInstructionChange(evt, index)} 
                  variant="outlined" />
              </Grid>
                                
              <Grid item xs={1} style={{textAlign:'right'}}>
                <DeleteIcon onClick={() => removeStep(index)}/>
              </Grid>
            </Grid>
          ))}
      </Grid>
    </Grid>
  )
});

export default React.memo(RecipeForm);