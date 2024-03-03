import './header.component.styles.scss';

import React from 'react';
import { Link, useNavigate } from "react-router-dom";

import {
  AppBar,
  Box,
  Toolbar,
  Button,
  IconButton,
  Container,
  ClickAwayListener,
  Grow,
  Paper,
  Popper,
  MenuItem,
  MenuList 
} from '@mui/material'

import SettingsIcon from '@mui/icons-material/Settings';



const Header = () => {
  const navigate = useNavigate();

  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    navigate(`/`);
  }

  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current.focus();
    }

    prevOpen.current = open;
  }, [open]);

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
                  <IconButton ref={anchorRef} onClick={handleToggle}>
                    <SettingsIcon />
                  </IconButton>
                  <Popper
                    open={open}
                    anchorEl={anchorRef.current}
                    role={undefined}
                    placement="bottom-start"
                    transition
                    disablePortal
                  >
                    {({ TransitionProps, placement }) => (
                    <Grow
                      {...TransitionProps}
                      style={{
                        transformOrigin:
                          placement === 'bottom-start' ? 'left top' : 'left bottom',
                      }}
                    >
                      <Paper>
                        <ClickAwayListener onClickAway={handleClose}>
                          <MenuList autoFocusItem={open}>
                            <MenuItem onClick={() => navigate('/settings/nutrition')}>Nutrition</MenuItem>
                          </MenuList>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                  </Popper>
                  
                  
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







{/*  */}