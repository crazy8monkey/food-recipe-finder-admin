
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
import Categories from './pages/categories/categories.component';
import Nutrition from './pages/nutrition/nutrition.component'
import NutritionView from './pages/nutrition-view/nutrition-view.component'

import AddRecipePage from './pages/add-recipe-page/add-recipe-page.component';
import EditRecipePage from './pages/edit-recipe-page/edit-recipe-page.component';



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
          <Route path="/page/add" element={<AddRecipePage />} />
          <Route path="/page/edit/:id" element={<EditRecipePage />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/edit/:id" element={<EditRecipe />} />
          <Route path="/settings/category" element={<Categories />} />
          <Route path="/settings/category/:category_id" element={<SettingsCategories />} />
          <Route path="/settings/nutrition" element={<Nutrition />} />
          <Route path="/settings/nutrition/:nutrition_id" element={<NutritionView />} />          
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
