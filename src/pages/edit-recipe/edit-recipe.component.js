import React from 'react';

import './edit-recipe.component.styles.scss'

import RecipeService from '../../services/recipe.service';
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
import Checkbox from '@mui/material/Checkbox';

import { useParams } from 'react-router-dom';
import { useSetRecoilState, useRecoilValueLoadable, useRecoilStateLoadable } from 'recoil';
import { viewRecipeAtom, ingredientListAtom, categoriesListAtom, instructionsListAtom } from '../../state/recipes'
import { appMessageState } from '../../state/app'
import { settingCategoriesListAtom } from '../../state/settings'


import { nutritionListAtom } from '../../state/nutrition';

import CustomTabPanel from '../../components/tab-panel/tab-panel.component';

import AddButton from '../../components/add-button/add-button.component';
import { update } from 'lodash';



const EditRecipe = () => {

  const params = useParams()
  const [recipe, setRecipe] = useRecoilStateLoadable(viewRecipeAtom(params.id));
  const [ingredients, setIngredients] = useRecoilStateLoadable(ingredientListAtom(params.id));
  const [instructions, setInstructions] = useRecoilStateLoadable(instructionsListAtom(params.id));
  const [recipeCategories, setRecipeCategories] = useRecoilStateLoadable(categoriesListAtom(params.id))
  const nutritionList = useRecoilValueLoadable(nutritionListAtom);

  

  const setAppMessage = useSetRecoilState(appMessageState);
  const categoryList = useRecoilValueLoadable(settingCategoriesListAtom);

  const [tabIndex, setTabIndex] = React.useState(0);

  const submitRecipe = e => {
    const updateRecipe = {
      "name": recipe.contents.name,
      "reference": recipe.contents.reference,
      "visible": recipe.contents.visible
    }
    RecipeService.Update(params.id, updateRecipe).then((response) => {
      setAppMessage((oldMessage) => "Recipe Updated");
    });
  }

  const handleRecipeChange = (value, type) => {
    const currentRecipe = {...recipe.contents};
    currentRecipe[type] = value;
    setRecipe(currentRecipe)
  }

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleVisibility = (event) => {
    const currentRecipe = {...recipe.contents}
    currentRecipe.visible = event.target.checked ? 1 : 0
    setRecipe(currentRecipe);
  };

  /* ingredient logic */

  const addIngredient = () => {
    const currentIngredients = [...ingredients.contents];
    currentIngredients.push({
      measurement: '',
      name: '',
      extra: '',
      ingredient_id: 0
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

  const changeIngredient = (evt, values, index) => {
    const currentIngredients = [...ingredients.contents];
    const editingIngredient = {...currentIngredients[index]}
    if(values != null) {
      editingIngredient.ingredient_id = values.ingredient_id;
      currentIngredients.splice(index, 1, editingIngredient);
      setIngredients(() => [...currentIngredients]);
    }
    
  }

  const removeIngredient = (index) => {
    const currentIngredients = [...ingredients.contents];
    currentIngredients.splice(index, 1);
    setIngredients(() => [...currentIngredients]);
  }

  const saveIngredients = e => {
    const currentIngredients = [...ingredients.contents]
    RecipeService.UpdateIngredients(params.id, {'ingredients': currentIngredients}).then((response) => {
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
    RecipeService.UpdateInstructions(params.id, {'instructions': currentInstructions}).then((response) => {
      setAppMessage((oldMessage) => "Instructions Updated");
    })
  }

  /* category */
  const changeCategory = (evt, values, index) => {
    const currentCategories = [...recipeCategories.contents];
    currentCategories[index] = values.category_id;
    setRecipeCategories(currentCategories);
  }

  const addCategory = () => {
    const currentCategories = [...recipeCategories.contents];
    currentCategories.push(0);
    setRecipeCategories(currentCategories);
  }

  const removeCategory = (index) => {
    const currentCategories = [...recipeCategories.contents];
    currentCategories.splice(index, 1);
    setRecipeCategories(currentCategories);
  }

  const saveCategories = () => {
    const currentCategories = [...recipeCategories.contents];
    RecipeService.UpdateCategories(params.id, {'categories': currentCategories}).then((response) => {
      setAppMessage((oldMessage) => "Categories Updated");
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
            <Tab label="Categories" />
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
                <Button onClick={submitRecipe} variant="text">Save</Button>
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Name" 
                  name='name'
                  fullWidth
                  value={recipe.contents.name}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'name')}
                  variant='outlined' />
              </Box>
            
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Website" 
                  name='reference'
                  fullWidth
                  value={recipe.contents.reference}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'reference')}
                  variant='outlined' />
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <TextField 
                  label="Recipe Image URL" 
                  name='image'
                  fullWidth
                  value={recipe.contents.image}
                  onChange={(evt) => handleRecipeChange(evt.target.value, 'image')}
                  variant='outlined' />
              </Box>
              <Box style={{margin: '15px 0px'}}>
                <Checkbox
                  checked={recipe.contents.visible}
                  onChange={handleVisibility}
                /> Show Recipe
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

          {ingredients.state === "hasValue" && nutritionList.state === "hasValue" &&
            <>
              <Box>
                <Button variant="text" onClick={saveIngredients}>Save</Button>
              </Box>
              {ingredients.contents?.map((ingredient, index) => (
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                  <Box className="ingredientLine">
                    <Box>
                      <TextField 
                        label="Measurement" 
                        name="measurement"
                        fullWidth
                        value={ingredient.measurement} 
                        onChange={(evt) => handleIngredientChange(evt, index)}
                        variant="standard"
                      />
                    </Box>
                    <Box sx={{ width: '200px', margin: '0px 10px'}}>
                      <Autocomplete
                          id="size-small-standard"
                          size="small"
                          options={nutritionList.contents}
                          value={nutritionList?.contents.find((option) => option.ingredient_id === ingredient.ingredient_id) || null}
                          getOptionLabel={(option) => option.ingredient}  
                          onChange={(evt, values) => changeIngredient(evt, values, index)}    
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              variant="standard"
                              label="Ingredient"
                              placeholder="Ingredient"
                            />
                          )}
                        />
                      </Box>
                      <Box sx={{ width: '300px'}}>
                        <TextField 
                          label="Option" 
                          name="extra"
                          fullWidth
                          value={ingredient.extra}
                          onChange={(evt) => handleIngredientChange(evt, index)}
                          variant="standard" />
                      </Box>
                      <Box>
                        <DeleteIcon onClick={() => removeIngredient(index)} />
                      </Box>

                      
                  </Box>
                </div>
                
                
                
              ))}
            </>
          }
          <AddButton onClick={() => addIngredient()} text="ADD INGREDIENT" />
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
          {recipeCategories.state === "hasError" && categoryList.state === "hasError" && 
            <Box>There is some problem!</Box>
          }

          {recipeCategories.state === "loading" && categoryList.state === "loading" && 
              <Box>Loading...</Box>
          }

          {recipeCategories.state === "hasValue" && categoryList.state === "hasValue" && 
            <>
              <Box>
                <Button variant="text" onClick={saveCategories}>Save</Button>
              </Box>
              {recipeCategories.contents?.map((category_id, index) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                  <Grid item xs={11}>
                    <Autocomplete
                      value={categoryList?.contents.find((option) => option.category_id === category_id) || null}
                      id="combo-box-demo"
                      options={categoryList.contents}
                      onChange={(evt, values) => changeCategory(evt, values, index)}
                      getOptionLabel={(option) => option.category || ""}
                      sx={{ width: '100%' }}
                      renderInput={(params) => <TextField fullWidth {...params} inputProps={{
                        ...params.inputProps
                      }} label="Category" />}
                    />
                  </Grid>
                                      
                  <Grid item xs={1} style={{textAlign:'right'}}>
                    <DeleteIcon onClick={() => removeCategory(index)}/>
                  </Grid>
                </Grid>
              ))}  
            </>
          }
          <AddButton onClick={() => addCategory()} text="ADD CATEGORY" />
        </CustomTabPanel>
        
      </Box>
    </Container>
  )
} 

export default EditRecipe;