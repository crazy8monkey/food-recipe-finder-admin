import { useState, useEffect } from 'react'
import { Link } from "react-router-dom";

import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';

import { useRecoilStateLoadable, useSetRecoilState } from 'recoil';
import { viewNutritionAtom } from '../../state/nutrition'
import { useParams } from 'react-router-dom';
import Button from '@mui/material/Button';

import NutritionService from '../../services/nutrition.service';
import { appMessageState } from '../../state/app'

const NutritionView = () => {
    
    const params = useParams()
    const [ingredientInfo, setIngredientInfo] = useRecoilStateLoadable(viewNutritionAtom(params.nutrition_id));
    const setAppMessage = useSetRecoilState(appMessageState);
    
    const [nutritionFacts, setNutritionFacts] = useState({
        "Calories": "0",
        "Total Fat": "0",
        "Saturated Fat": "0",
        "Trans Fat": "0",
        "Cholesterol": "0",
        "Sodium": "0",
        "Total Carbohydrate": "0",
        "Dietary Fiber": "0",
        "Sugars": "0",
        "Protien": "0"
    });



    useEffect(() => {
        if(ingredientInfo.state == "hasValue") {
            if(ingredientInfo.contents.nutrition != "") {
                const parsedNutritionInfo = JSON.parse(ingredientInfo.contents.nutrition)
                const updateNutritionFacts = { ...nutritionFacts, ...parsedNutritionInfo };
                setNutritionFacts(updateNutritionFacts);
            }
        }
        
    }, [ingredientInfo.state]);
 
    const updateNutrition = (evt, index) => {
        const { value, name } = evt.target;
        const updateNutritionFacts = {...nutritionFacts};
        updateNutritionFacts[name] = value.toString();
        setNutritionFacts(updateNutritionFacts)
    }

    const handleVisibility = (event) => {
        const currentNutritionInfo = {...ingredientInfo.contents}
        currentNutritionInfo.page_visible = event.target.checked ? 1 : 0
        setIngredientInfo(currentNutritionInfo);
    };

    const saveNutritionInfo = () => {
        const updateIngredientInfo = {
            ingredient: ingredientInfo.contents.ingredient,
            nutrition: JSON.stringify(nutritionFacts),
            page_visible: ingredientInfo.contents.page_visible
        }

        NutritionService.Update(params.nutrition_id, updateIngredientInfo).then((response) => {
            setAppMessage((oldMessage) => "Nutrition Info Updated");
        });
    }

    const updateIngredientName = (evt) => {
        const currentIngredient = {...ingredientInfo.contents}
        currentIngredient.ingredient = evt.target.value;
        setIngredientInfo(currentIngredient)
    }

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/settings/nutrition'>Nutrition</Link> &gt; Viewing Nutrition
            </Box>
            {ingredientInfo.state === "hasError" && 
                <Box>There is some problem!</Box>
            }

            {ingredientInfo.state === "loading" && 
                <Box>Loading...</Box>
            }

            {ingredientInfo.state === "hasValue" && 
                <>
                    <Box style={{margin: '0px 0px 15px 0px'}}>
                        <TextField 
                            label="Ingredient" 
                            name="ingredient"
                            value={ingredientInfo.contents.ingredient}
                            onChange={(evt) => updateIngredientName(evt)}
                            fullWidth
                            variant='outlined' />
                    </Box>
                    
                    {Object.keys(nutritionFacts).map((fact, index) =>                 
                        <div key={fact} style={{margin: '0px 0px 15px 0px'}}>
                            <TextField 
                                label={fact} 
                                name={fact}
                                fullWidth
                                value={nutritionFacts[fact]}
                                onChange={(evt) => updateNutrition(evt, index)}
                                variant='outlined' />
                        </div>
                    )}
                    <Box style={{margin: '15px 0px'}}>
                        <Checkbox
                            checked={ingredientInfo.contents.page_visible}
                            onChange={handleVisibility}
                        /> Show Page
                    </Box>
                    
                    <Button onClick={saveNutritionInfo}>SAVE</Button>
                </>
            }
        </Container>
    );
}

export default NutritionView;