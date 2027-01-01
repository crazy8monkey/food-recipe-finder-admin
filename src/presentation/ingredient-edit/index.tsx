import { useState, useEffect } from 'react';
import { Link, useParams } from "react-router-dom";
import {
    Container,
    TextField,
    Box,
    Button,
} from '@mui/material'
import { ingredientRepository } from '../../repositories';
import { useSaveIngredient } from '../../domain/use-case/ingredient/use-save-ingredient';
import { useRunAction } from '../hooks/use-run-action';
import { useGetIngredient } from '../../domain/use-case/ingredient/use-get-ingredient';

const IngredientEdit = () => {
    const { id } = useParams();
    const runAction = useRunAction();

    const { data } = useGetIngredient(ingredientRepository, id);
    const { mutateAsync: saveIngredientAsync } = useSaveIngredient(ingredientRepository);

    const [name, setName] = useState<string>('');
    const [affiliateLink, setAffiliateLink] = useState<string>('');

    useEffect(() => {
        if (data) {
            setName(data.name);
            setAffiliateLink(data.affiliate_link ?? '');
        }
    }, [data]);

    const saveIngredient = () => runAction(
        () => saveIngredientAsync({ ingredient_id: id, name, affiliate_link: affiliateLink }),
        { success: "Ingredient Info Updated", failure: "Unable to update ingredient" }
    );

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
                    label="Affiliate Link" 
                    name="affiliate_link"
                    value={affiliateLink}
                    onChange={(evt) => setAffiliateLink(evt.target.value)}
                    fullWidth
                    variant='outlined' 
                />
            </Box>
            <Button onClick={saveIngredient} disabled={!data}>SAVE INFO</Button>
        </Container>
    );
}

export default IngredientEdit;
