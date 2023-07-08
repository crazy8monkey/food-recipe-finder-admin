import React from 'react';
import { useNavigate } from 'react-router-dom';

import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import LoginService from '../../services/login.service';

import './login.component.styles.scss';

function withNavigate(Component) {
    function ComponentWithRouter(props) {
      const navigate = useNavigate();
      return <Component {...{ navigate}} />
    }
    return ComponentWithRouter
  }

class Login extends React.Component {

    constructor() {
        super();
        this.state = {
          email: '',
          password: ''
        }
    }

    handleChange = event => {
        const { value, name } = event.target;
        this.setState({ [name]: value });
    };

    handleSubmit = (evt)=> {
        const { navigate } = this.props;
        evt.preventDefault();
        LoginService.Login(this.state).then((response) => {
            localStorage.setItem("admin_token", response.token);
            setTimeout(() => navigate(`/recipes`), 500);
        });
    }

    render() {    
        const { email, password } = this.state

        return(
            <Container maxWidth="sm">
                <form onSubmit={this.handleSubmit}>
                    <div className="inputSection">
                        <TextField 
                            label="Email" 
                            name="email"
                            fullWidth  
                            value={email}
                            onChange={this.handleChange} 
                            variant="outlined" />
                    </div>
                    <div className="inputSection">
                        <TextField 
                            label="Password" 
                            name="password"
                            fullWidth  
                            type="password"
                            value={password}
                            onChange={this.handleChange} 
                            variant="outlined" />
                    </div>                
                    <Button type="submit" variant="text">LOGIN</Button>
                </form>
                
            </Container>
        )
    }
}

const HOCLogin = withNavigate(Login);

export default HOCLogin;