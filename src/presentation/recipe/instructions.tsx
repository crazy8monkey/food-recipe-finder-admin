import React, { useState, useEffect, useCallback } from 'react';
// import { 
//     useRecoilValueLoadable,
//     useSetRecoilState    
// } from 'recoil';
import {
    Grid,
    TextField,
    InputAdornment,
    IconButton,
    Box,
    Button
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import AddButton from '../components/add-button';
// import { 
//     appMessageState,
//     recipeInstructionsListAtom
// } from '../../../state'


// import { AddButton }  from '../../../components';
// import { RecipeService } from '../../services';

interface InstructionsProperties {
    instructions: string[],
    setInstructions: (instructions: string[]) => void;
}

const RecipeInstructions = (props:InstructionsProperties) => {

    const { instructions, setInstructions } = props;

    // const instructionsListAtom = useRecoilValueLoadable(recipeInstructionsListAtom(recipe_id));
    // const [instructionsList, setInstructionsList] = useState([]);
    // const setAppMessage = useSetRecoilState(appMessageState);

    // useEffect(() => {
    //     if(instructionsListAtom.state === "hasValue") {
    //         setInstructionsList(instructionsListAtom.contents)
    //     }
    // }, [instructionsListAtom.state, instructionsListAtom.contents])


    // const updateInstructions = (evt, index) => {
    //     const currentInstructions = [...instructionsList];
    //     const { value } = evt.target;
    //     currentInstructions[index] = value;
    //     setInstructionsList(currentInstructions);
    // }

    // const removeInstruction = (index) => {
    //     const currentInstructions = [...instructionsList];
    //     currentInstructions.splice(index, 1);
    //     setInstructionsList(currentInstructions);
    // }

    const addInstructions = useCallback(() => {
        const currentInstructions = [...instructions];
        currentInstructions.push('');
        setInstructions(currentInstructions);
    }, []);
    
    // const saveInstructions = e => {
    //     const currentInstructions = [...instructionsList];
    //     RecipeService.UpdateInstructions(recipe_id, currentInstructions).then((response) => {
    //       setAppMessage((oldMessage) => "Instructions Updated");
    //     })
    // }
    
    return (
        <>
            {instructions.map((instructions: string, index: number) => (
                <Grid container key={index} style={{margin:'15px 0px'}}>
                    <TextField 
                        label={`Step ${index + 1}`}
                        name={index.toString()}
                        fullWidth
                        multiline
                        value={instructions.toString()}
                        //onChange={(evt) => updateInstructions(evt, index)} 
                        variant="outlined" 
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        //onClick={() => removeInstruction(index)}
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
        </>
    )
}
export default RecipeInstructions;


            {/* {instructionsList?.map((instructions, index) => (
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
             
            <Box>
                <Button variant="text" onClick={saveInstructions}>Save</Button>
            </Box> */}