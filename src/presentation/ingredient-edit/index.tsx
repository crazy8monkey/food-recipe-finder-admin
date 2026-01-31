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
import { useSaveIngredient } from '../../domain/use-case/ingredient/use-save-ingredient';
import { SnackBarContext } from '../../context/snackbar';
import { useGetIngredient } from '../../domain/use-case/ingredient/use-get-ingredient';

const IngredientEdit = () => {
    
    const params = useParams()

    const { setMessage } = useContext(SnackBarContext);

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const ingredient = useGetIngredient(ingredientAdapter, params.id)
    const { mutateAsync: updateIngredientInfo } = useSaveIngredient(ingredientAdapter)

    const [name, setName] = useState<string>('');
    const [affilianLink, setAffilianLink] = useState<string>('');
    
    useEffect(() => {
        if(ingredient.data) {
            setName(ingredient.data.name);
            setAffilianLink(ingredient.data.affiliant_link)
            
        }
    }, [ingredient.data]);

 
    // const updateNutrition = useCallback((evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    //     const { value, name } = evt.target;
    //     const currentFacts = [...nutritionFacts];
    //     const nutritionIndex = currentFacts.findIndex(data => data.name === name);
    //     currentFacts[nutritionIndex].value = value.toString();
    //     setNutritionFacts(currentFacts);
    // }, [nutritionFacts, setNutritionFacts])

    const saveNutritionInfo = useCallback(async() => {
        if(params.id && name && affilianLink) {
            await updateIngredientInfo({
                id: Number(params.id),
                name,
                affiliant_link: affilianLink
            })
            setMessage("Ingredient Info Updated");
        }
    }, [params.id, name, affilianLink, updateIngredientInfo, setMessage]);


    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/ingredients'>Nutrition</Link> &gt; Viewing Nutrition
            </Box>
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
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Affiliant Link" 
                    name="name"
                    value={affilianLink}
                    onChange={(evt) => setAffilianLink(evt.target.value)}
                    fullWidth
                    variant='outlined' 
                />
            </Box>
            <Button onClick={saveNutritionInfo}>SAVE INFO</Button>
        </Container>
    );
}

export default IngredientEdit;