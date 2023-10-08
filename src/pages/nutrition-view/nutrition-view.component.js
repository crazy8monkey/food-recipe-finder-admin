import React from 'react';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

import { useRecoilStateLoadable } from 'recoil';
import { viewNutritionAtom } from '../../state/nutrition'
import { useParams } from 'react-router-dom';

const NutritionView = () => {
    
    const params = useParams()
    const [ingredientInfo, setIngredientInfo] = useRecoilStateLoadable(viewNutritionAtom(params.nutrition_id));
    
    const [nutritionFacts, setNutritionFacts] = React.useState({
        "Calories": 0,
        "Protien": 0
    });
 
    const updateNutrition = (evt, index) => {
        const { value, name } = evt.target;
        const updateNutritionFacts = {...nutritionFacts};
        updateNutritionFacts[name] = value;
        setNutritionFacts(updateNutritionFacts)
    }

    return (
        <Container>
            {ingredientInfo.state === "hasError" && 
                <Box>There is some problem!</Box>
            }

            {ingredientInfo.state === "loading" && 
                <Box>Loading...</Box>
            }

            {ingredientInfo.state === "hasValue" && 
                <>
                    <TextField 
                        label="Ingredient" 
                        name="ingredient"
                        value={ingredientInfo.contents.ingredient}
                        fullWidth
                        variant='outlined' />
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
                </>
    


            }
            
        </Container>
    );
}

export default NutritionView;