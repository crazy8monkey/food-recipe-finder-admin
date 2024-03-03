import './App.css';

import { Route, Routes } from 'react-router-dom';

import { useRecoilValue, useSetRecoilState } from 'recoil';

import {Snackbar } from '@mui/material';

import Header from './components/header/header.component';
import GuardedRoutes  from './components/guarded-route/guarded-route.component';

import { 
  Login,
  RecipesList,
  RecipeAdd,
  RecipeEdit,
  PagesList,
  PagesAdd,
  PagesEdit,
  SearchList,
  CategoriesList,
  CategoriesEdit,
  IngredientList
} from './routes'



import NutritionView from './routes/nutrition-view/nutrition-view.component'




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
          <Route path="/recipes" element={<RecipesList />} />
          <Route path="/recipes/add" element={<RecipeAdd />} />
          <Route path="/recipes/edit/:id" element={<RecipeEdit />} />
          <Route path="/pages" element={<PagesList />} />
          <Route path="/pages/add" element={<PagesAdd />} />
          <Route path="/pages/edit/:id" element={<PagesEdit />} />
          <Route path="/search-results" element={<SearchList />} />
          
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/categories/:category_id" element={<CategoriesEdit />} />
          <Route path="/ingredients" element={<IngredientList />} />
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
