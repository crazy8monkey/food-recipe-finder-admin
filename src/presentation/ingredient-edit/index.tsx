import './styles.scss';
import React, { useState, useEffect, useMemo, useCallback, useContext } from 'react';
import { Link, useParams } from "react-router-dom";
import {
    Container,
    TextField,
    Box,
    Tabs,
    Tab,
    Button,
    FormControl,
    InputLabel,
    OutlinedInput,
    InputAdornment
} from '@mui/material'
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetNutrition } from '../../domain/use-case/use-get-ingredient';
import CustomTabPanel from '../components/tab-panel';
import { useSaveNutrition } from '../../domain/use-case/use-save-nutrition';
import { SnackBarContext } from '../../context/snackbar';
import Products from './products';
import { Nutrition } from '../../domain/model/nutrition';

const IngredientEdit = () => {
    
    const params = useParams()

    const { setMessage } = useContext(SnackBarContext);

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])
    const [nutrition, setNutrition] = useState<Nutrition>();

    const ingredient = useGetNutrition(ingredientAdapter, params.id)
    const { mutateAsync: updateIngredientInfo } = useSaveNutrition(ingredientAdapter)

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
            setNutrition(ingredient.data);
            if(ingredient.data.nutrition) {
                const parsedNutritionInfo = JSON.parse(ingredient.data.nutrition)
                setNutritionFacts(parsedNutritionInfo);
            }
        }
    }, [ingredient.data]);

 
    const updateNutrition = useCallback((evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value, name } = evt.target;
        const currentFacts = [...nutritionFacts];
        const nutritionIndex = currentFacts.findIndex(data => data.name === name);
        currentFacts[nutritionIndex].value = value.toString();
        setNutritionFacts(currentFacts);
    }, [nutritionFacts, setNutritionFacts])

    const saveNutritionInfo = useCallback(async() => {
        if(params.id && nutrition) {
            await updateIngredientInfo({
                id: Number(params.id),
                nutrition: {
                    name,
                    nutrition: nutrition.nutrition
                }
            })
            setMessage("Nutrition Info Updated");
        }
    }, [params.id, name, nutrition, updateIngredientInfo, setMessage]);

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
                    <Tab label="Data"/>
                    <Tab label="Products"/>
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
            <CustomTabPanel value={tabIndex} index={1}>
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
            <CustomTabPanel value={tabIndex} index={2}>
                <Products ingredient_id={Number(params.id)} />
            </CustomTabPanel>    
            <Button onClick={saveNutritionInfo}>SAVE INFO</Button>
        </Container>
    );
}

export default IngredientEdit;