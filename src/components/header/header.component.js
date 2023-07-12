
import React from 'react';
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';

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
        <>
          <Link to="recipes">
            <Button variant="text">RECIPES</Button>
          </Link>
          <Link to="add">
            <Button variant="text">ADD RECIPE</Button>
          </Link>
          <Link to="search-results">
            <Button variant="text">SEARCH RESULTS</Button>
          </Link>
          <Button variant="text" onClick={logout}>LOGOUT</Button>
        </>              
      }
    </div>
  );
}

export default Header;