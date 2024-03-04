import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState } from 'recoil';
import {
    Container,
    Typography,
    TextField,
    Box,
    Button
} from '@mui/material'
import { PageService } from '../../services';
import { appMessageState } from '../../state'

const PagesAdd = () => {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const setAppMessage = useSetRecoilState(appMessageState);
    const navigate = useNavigate();

    const submitPage = () => {
        const newPage = {
            name,
            description,
            page_visible: 0,
            recipes: [],
            categories: []
        }
        PageService.Add(newPage).then((response) => {
          setAppMessage((oldMessage) => "Recipe Page Added");
          navigate(`/pages/edit/${response.id}`);
        });
      }


    return (
        <Container>
            <Typography variant='h2'>Add Recipe Page</Typography>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Recipe Page Name" 
                    name='name'
                    fullWidth
                    value={name}
                    onChange={(evt) => setName(evt.target.value)}
                    variant='outlined' />
            </Box>      
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Description" 
                    name='description'
                    multiline
                    fullWidth
                    value={description}
                    onChange={(evt) => setDescription(evt.target.value)}
                    variant='outlined' />
            </Box>
            <Box>
                <Button variant="text" onClick={submitPage}>Save</Button>
            </Box>
        </Container>
    )
}

export default PagesAdd;