import './styles.scss';
import React, { useState, useEffect } from 'react';
import { Link, useParams } from "react-router-dom";
import { useRecoilValueLoadable, useSetRecoilState } from 'recoil';
import {
    Container,
    TextField,
    Box,
    Tabs,
    Tab,
    FormControl,
    OutlinedInput,
    InputLabel,
    InputAdornment,
    Button
} from '@mui/material'
// import { viewNutritionAtom } from '../../state/ingredients'
// import { IngredientService } from '../../services';
// import { appMessageState } from '../../state'
// import { CustomTabPanel } from '../../components';
// import Products from './products'

const IngredientEdit = () => {
    
    const params = useParams()
    // const ingredientInfoAtom = useRecoilValueLoadable(viewNutritionAtom(params.id));
    // const setAppMessage = useSetRecoilState(appMessageState);
    const [tabIndex, setTabIndex] = useState(0);
    const [ingredient, setIngredient] = useState({name: ''});
    
    // useEffect(() => {
    //     if(ingredientInfoAtom.state === "hasValue") {
    //         setIngredient({ name: ingredientInfoAtom.contents.name })
    //         if(ingredientInfoAtom.contents.nutrition !== "") {
    //             const parsedNutritionInfo = JSON.parse(ingredientInfoAtom.contents.nutrition)
    //             setNutritionFacts(parsedNutritionInfo);
    //         }
    //     }
    // }, [ingredientInfoAtom.state, ingredientInfoAtom.contents]);

    const [nutritionFacts, setNutritionFacts] = useState([
        { name:"Calories", value:"0", type:""},
        { name:"Total Fat", value:"0", type:"g" },
        { name:"Saturated Fat", value: "0", type: "g"},
        { name:"Trans Fat", value: "0", type:"g"},
        { name:"Cholesterol", value:"0", type: "g"},
        { name:"Sodium", value:"0", type: "mg"},
        { name:"Total Carbohydrate", value: "0", type: "g"},
        { name:"Dietary Fiber", value:"0", type: "g"},
        { name:"Sugars", value:"0", type:"g"},
        { name:"Protien", value:"0", type:"g"}
    ]);


 
    // const updateNutrition = (evt) => {
    //     const { value, name } = evt.target;
    //     const currentFacts = [...nutritionFacts];
    //     const nutritionIndex = currentFacts.findIndex(data => data.name === name);
    //     currentFacts[nutritionIndex].value = value.toString();
    //     setNutritionFacts(currentFacts);
    // }

    // const saveNutritionInfo = () => {
    //     const updateIngredientInfo = {
    //         name: ingredient.name,
    //         nutrition: JSON.stringify(nutritionFacts)
    //     }

    //     IngredientService.Update(params.id, updateIngredientInfo).then((response) => {
    //         setAppMessage((oldMessage) => "Nutrition Info Updated");
    //     });
    // }

    // const handleIngredientChange = (value, type) => {
    //     const currentIngredient = {...ingredient};
    //     currentIngredient[type] = value;
    //     setIngredient(currentIngredient)
    // }

    // const handleTabChange = (event, newValue) => {
    //     setTabIndex(newValue);
    // };

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/ingredients'>Nutrition</Link> &gt; Viewing Nutrition
            </Box>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                {/* <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Detail"/>
                    <Tab label="Products"/>
                    <Tab label="Data"/>
                </Tabs> */}
            </Box>
            {/* <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                        label="Ingredient" 
                        name="name"
                        value={ingredient.name}
                        onChange={(evt) => handleIngredientChange(evt.target.value, 'name')}
                        fullWidth
                        variant='outlined' 
                    />
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <Products ingredient_id={params.id} />          
            </CustomTabPanel>      
            <CustomTabPanel value={tabIndex} index={2}>
                {nutritionFacts.map((data, index) =>                 
                    <div key={index} style={{margin: '0px 0px 10px 0px'}}>
                        <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-password">{data.name}</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-weight"
                                label={data.name} 
                                endAdornment={<InputAdornment position="end">{data.type}</InputAdornment>}
                                value={data.value}
                                name={data.name}
                                onChange={(evt) => updateNutrition(evt)}
                            />
                        </FormControl>
                    </div>
                )}
            </CustomTabPanel>     
            <Button onClick={saveNutritionInfo}>SAVE INFO</Button>          */}
        </Container>
    );
}

export default IngredientEdit;