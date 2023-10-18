import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Redirect } from 'react-router'

import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import LoginService from '../../services/login.service';

import './login.component.styles.scss';


const Login = () => {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (evt)=> {
        evt.preventDefault();

        console.log(email, password)
        LoginService.Login({ email, password }).then((response) => {
            localStorage.setItem("admin_token", response.token);
            navigate(`/recipes`)
        });
    }
    
    // {localStorage.getItem("admin_token") !== null &&  
    //     return <Redirect to="/recipes" />
    // }

    return (
        <Container maxWidth="sm">
            <Box style={{margin: '15px 0px'}}>
                <Typography variant='h2'>Login</Typography>
            </Box>
            
            <form onSubmit={handleSubmit}>
                <div className="inputSection">
                    <TextField 
                        label="Email" 
                        name="email"
                        fullWidth  
                        value={email}
                        onChange={(evt) => setEmail(evt.target.value) } 
                        variant="outlined" />
                </div>
                <div className="inputSection">
                    <TextField 
                        label="Password" 
                        name="password"
                        fullWidth  
                        type="password"
                        value={password}
                        onChange={(evt) => setPassword(evt.target.value)} 
                        variant="outlined" />
                </div>                
                <Button type="submit" variant="text">LOGIN</Button>
            </form>        
        </Container>
    )
}

export default Login;