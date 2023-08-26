import React, { useRef } from 'react';

import './edit-recipe.component.styles.scss'

import RecipeService from '../../services/recipe.service';
import IngredientsService from '../../services/ingredients.service';
import InstructionsService from '../../services/instructions.service';
import AdditionsService from '../../services/additions.service';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';

import { useParams } from 'react-router-dom';
import { useRecoilValueLoadable, useRecoilStateLoadable } from 'recoil';
import { viewRecipeAtom } from '../../state/recipes'
import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'
import { recipeListAtom } from '../../state/recipes'
import { ingredientListAtom } from '../../state/ingredients'
import { instructionsListAtom } from '../../state/instructions'
import { additionsListAtom } from '../../state/additions'

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

const EditRecipe = () => {

  const params = useParams()
  const childRef = useRef(null);
  const [recipe, setRecipe] = useRecoilStateLoadable(viewRecipeAtom(params.id));
  const [ingredients, setIngredients] = useRecoilStateLoadable(ingredientListAtom(params.id));
  const [instructions, setInstructions] = useRecoilStateLoadable(instructionsListAtom(params.id));
  const [additionalRecipes, setAdditionalRecipes] = useRecoilStateLoadable(additionsListAtom(params.id))

  const setAppMessage = useSetRecoilState(appMessageState);
  const recipeList = useRecoilValueLoadable(recipeListAtom);
  const [tabIndex, setTabIndex] = React.useState(0);

  const submitRecipe = e => {
    const recipe = childRef.current.getRecipe();
    RecipeService.Update(params.id, recipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Updated");
    });
  }

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  /* ingredient logic */

  const addIngredient = () => {
    const currentIngredients = [...ingredients.contents];
    currentIngredients.push({
      measurement: '',
      name: ''
    }); 
    setIngredients(() => [...currentIngredients]);
  }

  const handleIngredientChange = (evt, index) => {
    const { value, name } = evt.target;
    const currentIngredients = [...ingredients.contents];
    const ingredientIndex = {...currentIngredients[index]} 
    ingredientIndex[name] = value;
    currentIngredients.splice(index, 1, ingredientIndex);
    setIngredients(() => [...currentIngredients]);
  }

  const removeIngredient = (index) => {
    const currentIngredients = [...ingredients.contents];
    currentIngredients.splice(index, 1);
    setIngredients(() => [...currentIngredients]);
  }

  const saveIngredients = e => {
    const currentIngredients = [...ingredients.contents]
    IngredientsService.Update(params.id, {'ingredients': currentIngredients}).then((response) => {
      setAppMessage((oldMessage) => "Ingredients Updated");
    });
  }

  /* instructions */

  const addInstructions = () => {
    const currentInstructions = [...instructions.contents];
    currentInstructions.push('');
    setInstructions(currentInstructions);
  }

  const handleInstructionChange = (evt, index) => {
    const currentInstructions = [...instructions.contents];
    const { value } = evt.target;
    currentInstructions[index] = value;

    setInstructions(currentInstructions);
  }

  const removeInstruction = (index) => {
    const currentInstructions = [...instructions.contents];
    currentInstructions.splice(index, 1);
    setInstructions(currentInstructions);
  }

  const saveInstructions = e => {
    const currentInstructions = [...instructions.contents];
    InstructionsService.Update(params.id, {'instructions': currentInstructions}).then((response) => {
      setAppMessage((oldMessage) => "Instructions Updated");
    })
  }

  /* recipe additions */

  const addAddition = () => {
    const currentAdditions = [...additionalRecipes.contents];
    currentAdditions.push(0);
    setAdditionalRecipes(currentAdditions);
  }

  const changeAdditionRecipe = (evt, values, index) => {
    const currentAdditions = [...additionalRecipes.contents];
    currentAdditions[index] = values.recipe_id;
    setAdditionalRecipes(currentAdditions);
  }

  const removeAddition = (index) => {
    const currentAdditions = [...additionalRecipes.contents];
    currentAdditions.splice(index, 1);
    setAdditionalRecipes(currentAdditions);
  }

  const saveAdditionRecipes = () => {
    const currentAdditions = [...additionalRecipes.contents];
    AdditionsService.Update(params.id, {'additions': currentAdditions}).then((response) => {
      setAppMessage((oldMessage) => "Additions Updated");
    })
  }


  return(
    <Container>
      <Typography variant='h2'>Edit Recipe</Typography>
      <Box style={{padding:'20px 0px 0px 0px'}}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
            <Tab label="Detail"/>
            <Tab label="Ingredients"/>
            <Tab label="Instructions"/>
            <Tab label="Additions" />
          </Tabs>
        </Box>

        <CustomTabPanel value={tabIndex} index={0}>
          {recipe.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {recipe.state === "loading" && 
              <Box>Loading...</Box>
          }

          {recipe.state === "hasValue" && 
            <>
              <Box>
                <Button variant="text">Save</Button>
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Name" 
                  name='name'
                  fullWidth
                  value={recipe.contents.name}
                  onChange={(evt) => setRecipe(currentRecipe => ({ name: evt.target.value, currentRecipe }))}
                  variant='outlined' />
              </Box>
            
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Website" 
                  name='reference'
                  fullWidth
                  value={recipe.contents.reference}
                  onChange={(evt) => setRecipe(currentRecipe => ({ reference: evt.target.value, currentRecipe }))}
                  variant='outlined' />
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Image URL" 
                  name='image'
                  fullWidth
                  value={recipe.contents.image}
                  onChange={(evt) => setRecipe(currentRecipe => ({ image: evt.target.value, currentRecipe }))}
                  variant='outlined' />
              </Box>
            </>            
          }
        </CustomTabPanel>
        <CustomTabPanel value={tabIndex} index={1}>
          {ingredients.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {ingredients.state === "loading" && 
              <Box>Loading...</Box>
          }

          {ingredients.state === "hasValue" && 
            <>
              <Box>
                <Button variant="text" onClick={saveIngredients}>Save</Button>
              </Box>
              {ingredients.contents?.map((ingredient, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <Grid item xs={2}>
                    <TextField 
                      label="Measurement" 
                      name="measurement"
                      fullWidth
                      value={ingredient.measurement} 
                      onChange={(evt) => handleIngredientChange(evt, index)}
                      variant="outlined" />
                  </Grid>
                  <Grid item xs={9}>
                    <TextField 
                      label="Ingredient" 
                      name="name"
                      fullWidth
                      value={ingredient.name}
                      onChange={(evt) => handleIngredientChange(evt, index)}
                      variant="outlined" />
                  </Grid>
                  <Grid item xs={1} style={{textAlign:'right'}}>
                    <DeleteIcon onClick={() => removeIngredient(index)} />
                  </Grid>
                </Grid>
              ))}
            </>
          }
          <Box onClick={addIngredient} className="addItemBtn">ADD INGREDIENT</Box>
        </CustomTabPanel>
        

        <CustomTabPanel value={tabIndex} index={2}>
          {instructions.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {instructions.state === "loading" && 
              <Box>Loading...</Box>
          }

          {instructions.state === "hasValue" && 
            <>
              <Box>
                <Button variant="text" onClick={saveInstructions}>Save</Button>
              </Box>
              {instructions.contents?.map((instructions, index) => (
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
                    <DeleteIcon onClick={() => removeInstruction(index)} />
                  </Grid>
                </Grid>
              ))}
            </>
          }
          <Box onClick={addInstructions} className="addItemBtn">ADD INSTRUCTION</Box>
        </CustomTabPanel>
        
        <CustomTabPanel value={tabIndex} index={3}>
          {additionalRecipes.state === "hasError" && recipeList.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {additionalRecipes.state === "loading" && recipeList.state === "loading" && 
              <Box>Loading...</Box>
          }

          {additionalRecipes.state === "hasValue" && recipeList.state === "hasValue" && 
            <>
              <Box>
                <Button variant="text" onClick={saveAdditionRecipes}>Save</Button>
              </Box>
              {additionalRecipes.contents?.map((recipe_id, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <Grid item xs={11}>
                    <Autocomplete
                      value={recipeList?.contents.find((option) => option.recipe_id === recipe_id) || null}
                      id="combo-box-demo"
                      options={recipeList.contents}
                      onChange={(evt, values) => changeAdditionRecipe(evt, values, index)}
                      getOptionLabel={(option) => option.name || ""}
                      sx={{ width: '100%' }}
                      renderInput={(params) => <TextField fullWidth {...params} inputProps={{
                        ...params.inputProps
                      }} label="Recipe" />}
                    />
                  </Grid>
                                      
                  <Grid item xs={1} style={{textAlign:'right'}}>
                    <DeleteIcon onClick={() => removeAddition(index)}/>
                  </Grid>
                </Grid>
              ))}  
            </>
          }
          
          <Box onClick={addAddition} className="addItemBtn">ADD ADDITION</Box>
        </CustomTabPanel>
        
      </Box>
    </Container>
  )
} 

export default EditRecipe;