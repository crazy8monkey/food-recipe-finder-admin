
import React from 'react';
import { Link } from "react-router-dom";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import SettingsIcon from '@mui/icons-material/Settings';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';

import './header.component.styles.scss';

import { useNavigate } from 'react-router-dom';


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
                  <Link to="add" style={{color: 'white'}}>
                    <Button variant="inherit">ADD RECIPE</Button>
                  </Link>
                  <Link to="page/add" style={{color: 'white'}}>
                    <Button variant="inherit">ADD RECIPE PAGE</Button>
                  </Link>
                  <Link to="search-results" style={{color: 'white'}}>
                    <Button variant="inherit">SEARCH RESULTS</Button>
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
                            <MenuItem onClick={() => navigate('/settings/category')}>Categories</MenuItem>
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