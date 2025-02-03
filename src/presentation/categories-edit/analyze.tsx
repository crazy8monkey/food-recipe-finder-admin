import { 
    useState, 
} from 'react'
import {
    Grid,
    Box,
    TextField,
    Card,
    CardContent,
    CardActions,
    FormControl,
    InputLabel,
    Divider,
} from '@mui/material';
// import { 
//     appMessageState,
//     categoryIngredientsListAtom,
//     categoryTasteListAtom
// } from '../../state'
// import { CategoriesService } from '../../services';

//props
const AnalyzeCategory = () => {
    const [newTaste, setNewTaste] = useState("");

    // const setAppMessage = useSetRecoilState(appMessageState);
    // const ingredientsList = useRecoilValueLoadable(categoryIngredientsListAtom(props.category_id));
    // const tasteListAtom = useRecoilValueLoadable(categoryTasteListAtom(props.category_id));
    
    const [tasteList, setTasteList] = useState([]);
    const [selectableIngredients, setSelectableIngredients] = useState([]);

    // useEffect(() => {
    //     if(ingredientsList.state === "hasValue") {
    //         setSelectableIngredients(ingredientsList.contents);
    //     }
    // }, [ingredientsList.state, ingredientsList.contents]);


    // useEffect(() => {
    //     if(tasteListAtom.state === "hasValue") {
    //         setTasteList(tasteListAtom.contents);
    //     }
    // }, [tasteListAtom.state, tasteListAtom.contents]);

    // const saveNewTaste = e => {
    //     const newTastePersist = {
    //         name: newTaste,
    //         ingredients: []
    //     }
        
    //     CategoriesService.addTaste(props.category_id, newTastePersist).then((response) => {
    //         const currentTastes = [...tasteList]
    //         currentTastes.push({
    //             id: response.id, 
    //             name: newTaste, 
    //             ingredients:[]
    //         });
    //         setTasteList(currentTastes)
    //         setAppMessage((oldMessage) => "Taste Added");
    //         setNewTaste("");
    //     })
    // }

    
    // const updateTaste = (evt, taste_id) => {
    //     const currentTastes = [...tasteList]
    //     const tasteIndex = currentTastes.findIndex(taste => taste.id === taste_id)
    //     const currentTaste = {...currentTastes[tasteIndex]}
    //     currentTaste.name = evt.target.value;
        
    //     currentTastes.splice(tasteIndex, 1, currentTaste);
    //     setTasteList(currentTastes)
    // }

    // const saveIngredients = (taste_id) => {
    //     const currentTastes = [...tasteList]
    //     const tasteIndex = currentTastes.findIndex(taste => taste.id === taste_id)
    //     const currentTaste = {...currentTastes[tasteIndex]}

    //     const updateTaste = {
    //         "name": currentTaste.name,
    //         "ingredients": currentTaste.ingredients.map((ingredient) => ingredient.id)
    //     }

    //     CategoriesService.addTasteIngredients(props.category_id, taste_id, updateTaste).then((response) => {
    //         setAppMessage((oldMessage) => "Taste Updated");
    //     });
    // }

    // const removeTaste = (taste_id) => {
    //     CategoriesService.removeTaste(props.category_id, taste_id).then((response) => {
    //         const currentTastes = [...tasteList]
    //         const tasteIndex = currentTastes.findIndex(taste => taste.taste_id === taste_id)
    //         currentTastes.splice(tasteIndex, 1);
    //         setTasteList(currentTastes)
    //         setAppMessage((oldMessage) => "Taste Added");
    //     });
    // }

    // const changeIngredientTaste = (evt, values, index) => {
    //     const currentTastes = [...tasteList]
    //     const currentTaste = {...currentTastes[index]}

    //     const newIngredients = values.map((ingredient) => {
    //         return {
    //             taste_id: currentTaste.id,
    //             ingredient_id: ingredient.id
    //         }
    //     });

    //     currentTaste.ingredients = newIngredients
    //     currentTastes.splice(index, 1, currentTaste);
    //     setTasteList(currentTastes)
    // }
    
    return (
        <Grid container>
            <Grid xs={8}>
                <Box>
                    <TextField 
                        label="New Taste" 
                        name='name'
                        value={newTaste}
                        fullWidth
                        onChange={(evt) => setNewTaste(evt.target.value)}
                        variant='outlined' />
                    {/* <Button onClick={saveNewTaste} variant="text">Save</Button> */}
                </Box>
                <Box style={{margin: "10px 0px 20px 0px"}}>
                    <Divider />
                </Box>
                {tasteList.map((taste, tasteIndex) => 
                    <Card variant="outlined" style={{ margin: '0px 0px 10px 0px'}}>
                        <CardContent>
                            <Box style={{ margin: '0px 0px 10px 0px'}}>
                                <FormControl sx={{ width: '100%' }} variant="standard">
                                    <InputLabel htmlFor="standard-adornment-password">Taste</InputLabel>
                                    {/* <Input
                                        type='text'
                                        onChange={(evt) => updateTaste(evt, taste.id)}
                                        value={taste.name}
                                    /> */}
                                </FormControl>
                            </Box>
                            <Box style={{margin: "0px 0px 5px 20px"}}>
                                {/* <Autocomplete
                                    multiple
                                    id="tags-outlined"
                                    options={selectableIngredients}
                                    getOptionLabel={(ingredient) => ingredient.name}
                                    value={[...taste.ingredients]}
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
                                /> */}
                            </Box>
                        </CardContent>
                        <CardActions>
                            {/* <Button variant="text" onClick={(e) => saveIngredients(taste.id)}>Save</Button>
                            <Button variant="text" onClick={(e) => removeTaste(taste.id)} color="error">Remove</Button> */}
                        </CardActions>
                    </Card>   
                )}
            </Grid>
            <Grid xs={4}>
                <Box style={{margin: '0px 0px 0px 25px'}}>
                    {/* {selectableIngredients.map((ingredient, index) => 
                        <Box key={index}>{ingredient.name}</Box>
                    )} */}
                </Box>
            </Grid>
        </Grid>
    )
}

export default AnalyzeCategory;