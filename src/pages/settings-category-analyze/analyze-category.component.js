import { useState, useEffect } from 'react'
import Grid from '@mui/material/Unstable_Grid2';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import InputAdornment from '@mui/material/InputAdornment';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import Divider from '@mui/material/Divider';
import Autocomplete from '@mui/material/Autocomplete';


import { useSetRecoilState, useRecoilValueLoadable, useRecoilStateLoadable } from 'recoil';
import { categoryIngredientsListAtom, categoryTasteListAtom} from '../../state/settings'
import { appMessageState } from '../../state/app'

import CategoriesService from '../../services/categories.service';


const AnalyzeCategory = (props) => {
    const [newTaste, setNewTaste] = useState("");

    const setAppMessage = useSetRecoilState(appMessageState);
    const ingredientsList = useRecoilValueLoadable(categoryIngredientsListAtom(props.category_id));
    const [tasteList, setTasteList] = useRecoilStateLoadable(categoryTasteListAtom(props.category_id));
    const [selectableIngredients, setSelectableIngredients] = useState([]);


    useEffect(() => {
        if(ingredientsList.state == "hasValue") {
            setSelectableIngredients(ingredientsList.contents);
            //setUnSelectedIngredients(ingredientsList.contents)
        }
        
    }, [ingredientsList.state]);

    const updateTasteName = (evt) => {
        setNewTaste(evt.target.value);
    }

    const saveNewTaste = e => {
        const newTastePersist = {
            taste: newTaste
        }
        
        CategoriesService.addTaste(props.category_id, newTastePersist).then((response) => {
            const currentTastes = [...tasteList.contents]
            currentTastes.push({
                taste_id: response.taste_id, 
                taste: newTaste, 
                category_id: props.category_id,
                ingredients:[]
            });
            setTasteList(currentTastes)
            setAppMessage((oldMessage) => "Taste Added");
            setNewTaste("");
        })
    }

    const addIngredient = (taste_id) => {
        const currentTastes = [...tasteList.contents]
        const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
        const currentTaste = {...currentTastes[tasteIndex]}
        const currentIngredients = [...currentTaste.ingredients]

        currentIngredients.push({
            taste_id,
            ingredient: "",
            ingredient_id: 0
        });
        currentTaste.ingredients = currentIngredients
        currentTastes.splice(tasteIndex, 1, currentTaste);
        
        setTasteList(currentTastes)
    }

    const removeIngredient = (taste_id, index) => {
        const currentTastes = [...tasteList.contents]
        const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
        const currentTaste = {...currentTastes[tasteIndex]}
        const currentIngredients = [...currentTaste.ingredients]
        currentIngredients.splice(index, 1);

        currentTaste.ingredients = currentIngredients;
        currentTastes.splice(tasteIndex, 1, currentTaste);
        
        setTasteList(currentTastes)
    }

    const updateIngredient = (evt, taste_id, ingredientIndex) => {
        const currentTastes = [...tasteList.contents]
        const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
        const currentTaste = {...currentTastes[tasteIndex]}
        const currentIngredients = [...currentTaste.ingredients]
        const currentIngredient = {...currentIngredients[ingredientIndex]}
        currentIngredient.ingredient = evt.target.value

        currentIngredients.splice(ingredientIndex, 1, currentIngredient);
        currentTaste.ingredients = currentIngredients

        currentTastes.splice(tasteIndex, 1, currentTaste);
        setTasteList(currentTastes)
    }

    const updateTaste = (evt, taste_id) => {
        const currentTastes = [...tasteList.contents]
        const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
        const currentTaste = {...currentTastes[tasteIndex]}
        currentTaste.taste = evt.target.value;

        currentTastes.splice(tasteIndex, 1, currentTaste);
        setTasteList(currentTastes)

    }

    const saveIngredients = (taste_id) => {
        const currentTastes = [...tasteList.contents]
        const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
        const currentTaste = {...currentTastes[tasteIndex]}

        const updateTaste = {
            "taste": currentTaste.taste,
            "ingredients": currentTaste.ingredients
        }

        CategoriesService.addTasteIngredients(props.category_id, taste_id, updateTaste).then((response) => {
            setAppMessage((oldMessage) => "Taste Updated");
        });
    }

    const removeTaste = (taste_id) => {
        CategoriesService.removeTaste(props.category_id, taste_id).then((response) => {
            const currentTastes = [...tasteList.contents]
            const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
            currentTastes.splice(tasteIndex, 1);
            setTasteList(currentTastes)
            setAppMessage((oldMessage) => "Taste Added");
        });
    }

    const changeIngredientTaste = (evt, values, index) => {
        const currentTastes = [...tasteList.contents]
        const currentTaste = {...currentTastes[index]}
        
        const newIngredients = values.map((ingredient) => {
            return {
                taste_id: currentTaste.taste_id,
                ingredient_id: ingredient.ingredient_id
            }
        });


        currentTaste.ingredients = newIngredients
        currentTastes.splice(index, 1, currentTaste);
        setTasteList(currentTastes)

    }

    const getUnselectedIngredients = () => {
        let currentIngredients = [];
        
        // tasteList.forEach(taste => currentIngredients.push(...taste.ingredients));

        // console.log(currentIngredients);

        return selectableIngredients;   
    }

    
    return (
        <Grid container spacing={3}>
            <Grid xs={8}>
                <Box>
                    <TextField 
                        label="New Taste" 
                        name='name'
                        value={newTaste}
                        fullWidth
                        onChange={(evt) => updateTasteName(evt)}
                        variant='outlined' />
                    <Button onClick={saveNewTaste} variant="text">Save</Button>
                </Box>
                <Box style={{margin: "10px 0px 20px 0px"}}>
                    <Divider />
                </Box>
                
                {tasteList.state === "hasError" && 
                    <Box>There is some problem!</Box>
                }

                {tasteList.state === "loading" && 
                    <Box>Loading...</Box>
                }

                {tasteList.state === "hasValue" && 
                    <>
                        {tasteList.contents.map((taste, tasteIndex) => 
                            <Card key={taste.taste_id} variant="outlined" style={{ margin: '0px 0px 10px 0px'}}>
                                <CardContent>
                                    <Box style={{ margin: '0px 0px 10px 0px'}}>
                                        <FormControl sx={{ width: '100%' }} variant="standard">
                                            <InputLabel htmlFor="standard-adornment-password">Taste</InputLabel>
                                            <Input
                                                type='text'
                                                onChange={(evt) => updateTaste(evt, taste.taste_id)}
                                                value={taste.taste}
                                            />
                                        </FormControl>
                                    </Box>
                                    <Box style={{margin: "0px 0px 5px 20px"}}>
                                        <Autocomplete
                                            multiple
                                            id="tags-outlined"
                                            options={selectableIngredients}
                                            getOptionLabel={(option) => option.ingredient}
                                            defaultValue={taste.ingredients}
                                            isOptionEqualToValue={(option, value) => option === value}
                                            onChange={(evt, values) => changeIngredientTaste(evt, values, tasteIndex)}
                                            filterSelectedOptions
                                            renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                variant="standard"
                                                label="Ingredients"
                                                placeholder="Ingredient"
                                            />
                                            )}
                                        />
                                    </Box>
                                </CardContent>
                                <CardActions>
                                    <Button variant="text" onClick={(e) => saveIngredients(taste.taste_id)}>Save</Button>
                                    <Button variant="text" onClick={(e) => removeTaste(taste.taste_id)} color="error">Remove</Button>
                                </CardActions>
                            </Card>
                        )}
                    </>
                }
            </Grid>
            <Grid xs>
                <Box>
                    {getUnselectedIngredients().map((ingredient, index) => 
                        <Box key={index}>{ingredient.ingredient}</Box>
                    )}
                </Box>
            </Grid>
        </Grid>
    )
}

export default AnalyzeCategory;