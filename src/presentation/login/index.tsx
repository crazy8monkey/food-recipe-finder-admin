import './styles.scss';
import React, { useState } from 'react';
import {
    Container,
    TextField,
    Button,
    Typography,
    Box
} from '@mui/material'
import { loginRepository } from '../../repositories';
import { useRunAction } from '../hooks/use-run-action';
import { useLogin } from '../../domain/use-case/use-login';

const Login = () => {
    const runAction = useRunAction();
    const { mutateAsync: loginUser } = useLogin(loginRepository);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault();
        return runAction(() => loginUser({ email, password }), { failure: "Unable to log in" });
    };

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
