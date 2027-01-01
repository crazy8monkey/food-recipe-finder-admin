import './styles.scss';
import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  Container,
  IconButton,
  Drawer,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';

import SettingsIcon from '@mui/icons-material/Settings';
import { MenuItem } from '../../../domain/model/menu-item';
import { clearTokens } from '../../../api/auth-tokens';

const drawerMenu = () => {
  const links:MenuItem[] = [
    {
      url: '/recipes',
      name: 'Recipes'
    },
    {
      url: '/categories',
      name: 'Categories'
    },
    {
      url: '/search-results',
      name: 'Search Results'
    },
    {
      url: '/ingredients',
      name: 'Ingredients'
    },
    {
      url: '/brands',
      name: 'Brands'
    },
    {
      url: '/contacts',
      name: 'Contacts'
    },
    {
      url: '/blog',
      name: 'Blog'
    }
  ]

  
  
  return (
    <>
      {links.map((link: MenuItem) =>
        <>
          <ListItem disablePadding>
            <ListItemButton href={link.url}>
              <ListItemText primary={link.name} />
            </ListItemButton>
          </ListItem>
          <Divider />
        </> 
      )}
    </>
  )
}


const Header = () => {

  const navigate = useNavigate();
  const [drawerState, setDrawerState] = useState<boolean>(false);

  const logout = () => {
    clearTokens();
    navigate(`/`);
  }

  const toggleDrawer = (newOpen: boolean) => () => {
    setDrawerState(newOpen);
  };

  return (
    <div className="buttonWrapper">
      {localStorage.getItem("admin_token") != null &&
        <>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar>
              <Container maxWidth="xl">
                <Toolbar disableGutters>
                  <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    onClick={toggleDrawer(true)}
                    edge="start"
                  >
                    <MenuIcon />
                  </IconButton>
                  </Box>
                  <Box sx={{ flexGrow: 0 }}>
                    <Link to="settings" style={{color: 'white'}}>
                      <IconButton href="settings"  size="large" color="inherit">
                        <SettingsIcon />
                      </IconButton>
                    </Link>
                    <Button color="inherit" onClick={logout}>LOGOUT</Button>
                  </Box>
                </Toolbar>
              </Container>
            </AppBar>
          </Box>    
          <Drawer open={drawerState} onClose={toggleDrawer(false)}>
            {drawerMenu()}
          </Drawer>
        </>
         
      }
    </div>
  );
}
export default Header;