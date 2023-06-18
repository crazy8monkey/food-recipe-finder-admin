
import React from 'react';
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';

import './header.component.styles.scss';

class Header extends React.Component {
  
  render() {
    return(
        <div className="buttonWrapper">
            <Link to="">
              <Button variant="text">RECIPES</Button>
            </Link>
            <Link to="add">
              <Button variant="text">ADD RECIPE</Button>
            </Link>
        </div>
    )
  }
}

export default Header;