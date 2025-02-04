import './App.css';
import { Route, Routes } from 'react-router-dom';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { Snackbar } from '@mui/material';

import Login from './presentation/login';
import GuardedRoutes from './presentation/components/guarded-route';
import RecipesList from './presentation/recipes-list';
import Header from './presentation/components/header';
import ViewRecipe from './presentation/recipe';
import CategoriesList from './presentation/categories-list';
import CategoriesEdit from './presentation/categories-edit';
import IngredientList from './presentation/ingredient-list';
import IngredientEdit from './presentation/ingredient-edit';
import SearchList from './presentation/search-list';
import ContactList from './presentation/contact-list';
import { appMessageState } from './state/app';
import { useCallback } from 'react';

function App() {
  const currentAppMessage = useRecoilValue(appMessageState);
  const setAppMessage = useSetRecoilState(appMessageState)

  const closeSnackBar = useCallback(() => {
    setAppMessage(() => "");
  }, [currentAppMessage])

  return (
    <>
      {localStorage.getItem("admin_token") !== null &&  
        <Header />
      }
       <Routes>
          <Route index element={<Login />} />
          <Route path="/recipes" element={<RecipesList />} />
          <Route path="/recipes/add" element={<ViewRecipe />} />
          <Route path="/recipes/edit/:id" element={<ViewRecipe />} />
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/categories/:category_id" element={<CategoriesEdit />} />
          <Route path="/ingredients" element={<IngredientList />} />
          <Route path="/ingredients/:id" element={<IngredientEdit />} />    
          <Route path="/search-results" element={<SearchList />} />
          <Route path="/contacts" element={<ContactList />} />
          {/* <Route element={ <GuardedRoutes /> }>
            
            
            
            
            
            
            
            
          </Route>         */}
        </Routes>
      <Snackbar
        anchorOrigin= {{
          vertical: 'top',
            horizontal: 'center',
          }}
          open={currentAppMessage !== ""}
          onClose={closeSnackBar}
          message={currentAppMessage}
      />
    </>    
  );
}

export default App;
