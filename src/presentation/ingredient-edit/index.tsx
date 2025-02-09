import './styles.scss';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useParams } from "react-router-dom";
import { useSetRecoilState } from 'recoil';
import {
    Container,
    TextField,
    Box,
    Tabs,
    Tab,
    Button
} from '@mui/material'
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutrition } from '../../domain/use-case/use-get-ingredient';
import CustomTabPanel from '../components/tab-panel';
import { useSaveNutrition } from '../../domain/use-case/use-save-nutrition';
import { appMessageState } from '../../state/app';

const IngredientEdit = () => {
    
    const params = useParams()

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const ingredient = useGetNutrition(ingredientAdapter, params.id)
    const { mutateAsync: updateIngredientInfo } = useSaveNutrition(ingredientAdapter)

    const setAppMessage = useSetRecoilState(appMessageState);
    const [tabIndex, setTabIndex] = useState(0);
    const [name, setName] = useState<string>('');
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
    
    useEffect(() => {
        if(ingredient.data) {
            setName(ingredient.data.name);
            if(ingredient.data.nutrition) {
                const parsedNutritionInfo = JSON.parse(ingredient.data.nutrition)
                setNutritionFacts(parsedNutritionInfo);
            }
        }
    }, [ingredient.data]);

 
    // const updateNutrition = (evt) => {
    //     const { value, name } = evt.target;
    //     const currentFacts = [...nutritionFacts];
    //     const nutritionIndex = currentFacts.findIndex(data => data.name === name);
    //     currentFacts[nutritionIndex].value = value.toString();
    //     setNutritionFacts(currentFacts);
    // }

    const saveNutritionInfo = useCallback(async() => {
        if(params.id && ingredient.data && ingredient.data.nutrition) {
            await updateIngredientInfo({
                id: Number(params.id),
                nutrition: {
                    name,
                    nutrition: ingredient.data.nutrition
                }
            })
            setAppMessage(() => "Nutrition Info Updated");
        }
    }, [params.id, name, ingredient.data, setAppMessage]);

    // const handleIngredientChange = (value, type) => {
    //     const currentIngredient = {...ingredient};
    //     currentIngredient[type] = value;
    //     setIngredient(currentIngredient)
    // }

    const handleTabChange = (event: unknown, newValue: number) => {
        setTabIndex(newValue);
    };

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/ingredients'>Nutrition</Link> &gt; Viewing Nutrition
            </Box>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Detail"/>
                    <Tab label="Products"/>
                    <Tab label="Data"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                        label="Ingredient" 
                        name="name"
                        value={name}
                        onChange={(evt) => setName(evt.target.value)}
                        fullWidth
                        variant='outlined' 
                    />
                </Box>
            </CustomTabPanel>
            <Button onClick={saveNutritionInfo}>SAVE INFO</Button>
            {/* 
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
                      */}
        </Container>
    );
}

export default IngredientEdit;