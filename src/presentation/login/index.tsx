import './styles.scss';
import React, { useCallback, useMemo, useState } from 'react';
import {
    Container,
    TextField,
    Button,
    Typography,
    Box
} from '@mui/material'
import LoginClient from '../../api/login-client';
import LoginAdapter from '../../domain/adapter/login-adapter';
import { useLogin } from '../../domain/use-case/use-login';

const Login = () => {

    const loginAdapter = useMemo(() => {
        return new LoginAdapter(new LoginClient());
    }, [])

    const { mutateAsync: loginUser } = useLogin(loginAdapter)
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleSubmit = useCallback(async(evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault();
        await loginUser({ email, password })
    }, [email, password, loginUser])
    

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