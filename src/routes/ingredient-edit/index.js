import './styles.scss';
import React, { useState, useEffect } from 'react';
import { Link, useParams } from "react-router-dom";
import { useRecoilStateLoadable, useSetRecoilState } from 'recoil';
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
import { viewNutritionAtom } from '../../state/ingredients'
import { IngredientService } from '../../services';
import { appMessageState, ingredientProducListAtom } from '../../state'
import { CustomTabPanel, AddButton } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';

const IngredientEdit = () => {
    
    const params = useParams()
    const [ingredientInfo, setIngredientInfo] = useRecoilStateLoadable(viewNutritionAtom(params.id));
    const setAppMessage = useSetRecoilState(appMessageState);
    const [tabIndex, setTabIndex] = React.useState(0);
    const [products, setProducts] = useRecoilStateLoadable(ingredientProducListAtom(params.id));
    const [links, setLinks] = React.useState([])

    useEffect(() => {
        if(products.state === "hasValue") {
            setLinks(products.contents.data)   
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

        IngredientService.Update(params.id, updateIngredientInfo).then((response) => {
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

    const addProduct = () => {
        const currentLinks = [...links];
        currentLinks.push({
          link: '',
          image: ''
        }); 
        setLinks(() => [...currentLinks]);
    }

    const updateAmazonProduct = (evt, index) => {
        const { value, name } = evt.target;
        const currentLinks = [...links];
        const editCurrentLink = {...currentLinks[index]}
        editCurrentLink[name] = value;
        currentLinks.splice(index, 1, editCurrentLink);
        setLinks(() => [...currentLinks]);
    }

    const saveProducts = () => {
        const currentProducts = links.map((amazon) => {
            return {
                link: amazon.link,
                image: amazon.image
            }
        })
        
        IngredientService.SaveProducts(params.id, currentProducts).then((response) => {
            setAppMessage((oldMessage) => "Nutrition Products Updated");
        });
    }

    const removeProduct = (index) => {
        const currentLinks = [...links];
        currentLinks.splice(index, 1);
        setLinks(() => [...currentLinks]);
      }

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
                            <Tab label="Products"/>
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
                    </CustomTabPanel>
                    <CustomTabPanel value={tabIndex} index={1}>
                        {links.map((amazon, index) => 
                            <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                                <Box className="productLine">
                                    <Box className="input">
                                        <TextField 
                                            label="Amazon Link" 
                                            name="link"
                                            fullWidth
                                            value={amazon.link} 
                                            onChange={(evt) => updateAmazonProduct(evt, index)}
                                            variant="standard"
                                        />
                                    </Box>
                                    <Box className="input">
                                        <TextField 
                                            label="Image" 
                                            name="image"
                                            fullWidth
                                            value={amazon.image} 
                                            onChange={(evt) => updateAmazonProduct(evt, index)}
                                            variant="standard"
                                        />
                                    </Box>
                                    <Box>
                                        <DeleteIcon onClick={() => removeProduct(index)} />
                                    </Box>
                                </Box>
                                
                            </div>
                        )}
                        <AddButton onClick={() => addProduct()} text="ADD PROUCT" />
                        <Button onClick={saveProducts}>SAVE PRODUCTS</Button>          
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
                    <Button onClick={saveNutritionInfo}>SAVE INFO</Button>          
                </>
            }
        </Container>
    );
}

export default IngredientEdit;