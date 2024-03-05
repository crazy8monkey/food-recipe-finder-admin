import React, { useState, useEffect } from 'react';
import { Link, useParams } from "react-router-dom";
import { useRecoilStateLoadable, useSetRecoilState, useRecoilState } from 'recoil';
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
import { MuiChipsInput } from 'mui-chips-input'
import { viewNutritionAtom } from '../../state/ingredients'
import { IngredientService } from '../../services';
import { appMessageState, ingredientProducListAtom } from '../../state'
import { CustomTabPanel } from '../../components';

const IngredientEdit = () => {
    
    const params = useParams()
    const [ingredientInfo, setIngredientInfo] = useRecoilStateLoadable(viewNutritionAtom(params.id));
    const setAppMessage = useSetRecoilState(appMessageState);
    const [tabIndex, setTabIndex] = React.useState(0);
    const [products, setProducts] = useRecoilStateLoadable(ingredientProducListAtom(params.id));
    const [links, setLinks] = React.useState([])

    useEffect(() => {
        if(products.state === "hasValue") {
            setLinks(products.contents.data.map((link) => link.link))   
        }
        
    }, [products.state])

    const handleLinkChange = (newChips) => {
        setLinks(newChips)
    }
    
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
        if(ingredientInfo.state === "hasValue") {
            if(ingredientInfo.contents.nutrition !== "") {
                const parsedNutritionInfo = JSON.parse(ingredientInfo.contents.nutrition)
                setNutritionFacts(parsedNutritionInfo);

                // const parsedNutritionInfo = JSON.parse(ingredientInfo.contents.nutrition)
                // const updateNutritionFacts = { ...nutritionFacts, ...parsedNutritionInfo };
                // setNutritionFacts(updateNutritionFacts);
            }
        }
        
    }, [ingredientInfo.state, ingredientInfo.contents.nutrition]);
 
    const updateNutrition = (evt) => {
        const { value, name } = evt.target;
        const currentFacts = [...nutritionFacts];
        const nutritionIndex = currentFacts.findIndex(data => data.name === name);
        currentFacts[nutritionIndex].value = value.toString();
        setNutritionFacts(currentFacts);
    }

    const saveNutritionInfo = () => {
        const updateIngredientInfo = {
            name: ingredientInfo.contents.name,
            nutrition: JSON.stringify(nutritionFacts),
            amazon_links: links
        }

        IngredientService.Update(params.nutrition_id, updateIngredientInfo).then((response) => {
            setAppMessage((oldMessage) => "Nutrition Info Updated");
        });
    }

    const handleIngredientChange = (value, type) => {
        const currentIngredient = {...ingredientInfo.contents};
        currentIngredient[type] = value;
        setIngredientInfo(currentIngredient)
      }

    const handleTabChange = (event, newValue) => {
        setTabIndex(newValue);
    };

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/ingredients'>Nutrition</Link> &gt; Viewing Nutrition
            </Box>
            
            {ingredientInfo.state === "hasError" && 
                <Box>There is some problem!</Box>
            }

            {ingredientInfo.state === "loading" && 
                <Box>Loading...</Box>
            }

            {ingredientInfo.state === "hasValue" && 
                <>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                            <Tab label="Detail"/>
                            <Tab label="Data"/>
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={tabIndex} index={0}>
                        <Box style={{margin: '15px 0px'}}>
                            <TextField 
                                label="Ingredient" 
                                name="ingredient"
                                value={ingredientInfo.contents.name}
                                onChange={(evt) => handleIngredientChange(evt.target.value, 'ingredient')}
                                fullWidth
                                variant='outlined' 
                            />
                        </Box>
                        <MuiChipsInput value={links} onChange={handleLinkChange} />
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
                    <Button onClick={saveNutritionInfo}>SAVE INFO</Button>          
                </>
            }
        </Container>
    );
}

export default IngredientEdit;