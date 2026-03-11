import React, { useCallback } from 'react';
import {
    Grid,
    TextField,
    InputAdornment,
    IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import AddButton from '../components/add-button';
import { Recipe } from '../../domain/model/recipe';

interface InstructionsProperties {
    instructions: string[],
    setInstructions: (instructions: string[]) => void;
}

const RecipeInstructions = (props:InstructionsProperties) => {

    const { instructions, setInstructions } = props;

    const updateInstructions = useCallback((evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
        const currentInstructions = [...instructions];
        const { value } = evt.target;
        currentInstructions[index] = value;
        setInstructions(currentInstructions);
    }, [instructions, setInstructions])

    const removeInstruction = useCallback((index: number) => {
        const currentInstructions = [...instructions];
        currentInstructions.splice(index, 1);
        setInstructions(currentInstructions);
    }, [instructions, setInstructions])

    const addInstructions = useCallback(() => {
        const currentInstructions = [...instructions];
        currentInstructions.push('');
        setInstructions(currentInstructions);
    }, [instructions, setInstructions]);
        
    return (
        <>
            <h3 style={{ marginTop:'30px' }}>Instructions</h3>
            <div style={{ marginLeft: '430px'}}>
                {instructions.map((instructions: string, index: number) => (
                    <Grid container key={index} style={{margin:'15px 0px'}}>
                        <TextField 
                            label={`Step ${index + 1}`}
                            name={index.toString()}
                            fullWidth
                            multiline
                            value={instructions.toString()}
                            onChange={(evt) => updateInstructions(evt, index)} 
                            variant="outlined" 
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={() => removeInstruction(index)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                ))}
                <AddButton onClick={() => addInstructions()} text="ADD INSTRUCTION" /> 
            </div>
            
        </>
    )
}
export default RecipeInstructions;