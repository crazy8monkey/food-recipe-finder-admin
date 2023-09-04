
import React from 'react';
import { Link } from "react-router-dom";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import SettingsIcon from '@mui/icons-material/Settings';

import './header.component.styles.scss';

import { useNavigate } from 'react-router-dom';


const Header = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('admin_token');
    navigate(`/`);
  }

  return (
    <div className="buttonWrapper">
      {localStorage.getItem("admin_token") != null &&
        <Box sx={{ flexGrow: 1 }}>
          <AppBar>
            <Container maxWidth="xl">
              <Toolbar disableGutters>
                <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                  <Link to="recipes" style={{color: 'white'}}>
                    <Button color="inherit">RECIPES</Button>  
                  </Link>
                  <Link to="add" style={{color: 'white'}}>
                    <Button variant="inherit">ADD RECIPE</Button>
                  </Link>
                  <Link to="search-results" style={{color: 'white'}}>
                    <Button variant="inherit">SEARCH RESULTS</Button>
                  </Link>
                </Box>
                <Box sx={{ flexGrow: 0 }}>
                  <IconButton onClick={() => navigate(`/settings`)}>
                      <SettingsIcon />
                  </IconButton>
                  <Button color="inherit" onClick={logout}>LOGOUT</Button>
                </Box>
                
              </Toolbar>
            </Container>
            
          </AppBar>
      </Box>           
      }
    </div>
  );
}

export default Header;



{/* <>
          
          <Link to="search-results">
            
          </Link>
          
        </>     */}