import './styles.scss';
import { Fragment, useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import { clearTokens, getAccessToken } from '../../../api/auth-tokens';

const links: MenuItem[] = [
  { url: '/recipes', name: 'Recipes' },
  { url: '/categories', name: 'Categories' },
  { url: '/search-results', name: 'Search Results' },
  { url: '/ingredients', name: 'Ingredients' },
  { url: '/brands', name: 'Brands' },
  { url: '/contacts', name: 'Contacts' },
  { url: '/blog', name: 'Blog' }
];

const Header = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  // Logging in and out both navigate, so this checks the token again at the right time.
  useLocation();
  if (getAccessToken() === null) return null;

  const logout = () => {
    clearTokens();
    navigate('/');
  }

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="buttonWrapper">
      <Box sx={{ flexGrow: 1 }}>
        <AppBar>
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  onClick={() => setDrawerOpen(true)}
                  edge="start"
                >
                  <MenuIcon />
                </IconButton>
              </Box>
              <Box sx={{ flexGrow: 0 }}>
                <IconButton component={Link} to="/settings" aria-label="settings" size="large" color="inherit">
                  <SettingsIcon />
                </IconButton>
                <Button color="inherit" onClick={logout}>LOGOUT</Button>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
      <Drawer open={drawerOpen} onClose={closeDrawer}>
        {links.map(({ url, name }) => (
          <Fragment key={url}>
            <ListItem disablePadding component="div">
              <ListItemButton component={Link} to={url} onClick={closeDrawer}>
                <ListItemText primary={name} />
              </ListItemButton>
            </ListItem>
            <Divider />
          </Fragment>
        ))}
      </Drawer>
    </div>
  );
}

export default Header;
