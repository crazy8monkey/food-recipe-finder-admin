import './styles.scss';
import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  Container,
  IconButton
} from '@mui/material'
import SettingsIcon from '@mui/icons-material/Settings';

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
                  <Link to="pages" style={{color: 'white'}}>
                    <Button variant="inherit">PAGES</Button>
                  </Link>
                  <Link to="categories" style={{color: 'white'}}>
                    <Button variant="inherit">CATEGORIES</Button>
                  </Link>
                  <Link to="search-results" style={{color: 'white'}}>
                    <Button variant="inherit">SEARCH RESULTS</Button>
                  </Link>
                  <Link to="ingredients" style={{color: 'white'}}>
                    <Button variant="inherit">INGREDIENTS</Button>
                  </Link>
                </Box>
                <Box sx={{ flexGrow: 0 }}>
                  {/* <Link to="settings" style={{color: 'white'}}>
                    <IconButton to="settings" size="large" color="inherit">
                      <SettingsIcon />
                    </IconButton>
                  </Link> */}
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