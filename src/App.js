
import './App.css';
import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import Header from './components/header/header.component';
import GuardedRoutes  from './components/guarded-route/guarded-route.component';

import Recipes from './pages/recipes/recipes.component';
import EditRecipe from './pages/edit-recipe/edit-recipe.component';
import AddRecipe from './pages/add-recipe/add-recipe.component';
import SettingsCategories from './pages/settings-category/settings-category.component';


import Login from './pages/login/login.component'
import SearchResults from './pages/search-results/search-results.component';
import Settings from './pages/settings/settings.component';
import Snackbar from '@mui/material/Snackbar';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { appMessageState } from './state/app'


function App() {
  const currentAppMessage = useRecoilValue(appMessageState);
  const setAppMessage = useSetRecoilState(appMessageState)

  const closeSnackBar = () => {
    setAppMessage((oldMessage) => "");
  }

  return (
    <>
      {localStorage.getItem("admin_token") !== null &&  
        <Header />
      }
      <Routes>
        <Route index element={<Login />} />
        <Route element={ <GuardedRoutes /> }>
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/add" element={<AddRecipe />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/edit/:id" element={<EditRecipe />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/settings/:category_id/category" element={<SettingsCategories />} />
        </Route>        
      </Routes>
      <Snackbar
        anchorOrigin= {{
          vertical: 'top',
            horizontal: 'center',
          }}
          open={currentAppMessage != ""}
          onClose={closeSnackBar}
          message={currentAppMessage}
      />
    </>    
  );
}

export default App;
