import { useState } from 'react';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import PagesService from '../../services/pages.service';

import { useSetRecoilState } from 'recoil';
import { appMessageState } from '../../state/app'
import { useNavigate } from 'react-router-dom';

const AddRecipePage = () => {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const setAppMessage = useSetRecoilState(appMessageState);
    const navigate = useNavigate();

    const submitPage = () => {
        const newPage = {
            page_name: name,
            description,
            page_visible: 0,
            recipes: [],
            categories: []
        }
        PagesService.Add(newPage).then((response) => {
          setAppMessage((oldMessage) => "Recipe Page Added");
          navigate(`/page/edit/${response.page_id}`);
        });
      }


    return (
        <Container>
            <Typography variant='h2'>Add Recipe Page</Typography>
            <Box>
                <Button variant="text" onClick={submitPage}>Save</Button>
            </Box>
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
        </Container>
    )
}

export default AddRecipePage;