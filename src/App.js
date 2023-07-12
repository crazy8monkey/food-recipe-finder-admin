
import './App.css';
import { Route, Routes } from 'react-router-dom';

import Header from './components/header/header.component';
import GuardedRoutes  from './components/guarded-route/guarded-route.component';

import Recipes from './pages/recipes/recipes.component';
import EditRecipe from './pages/edit-recipe/edit-recipe.component';
import AddRecipe from './pages/add-recipe/add-recipe.component';
import Login from './pages/login/login.component'
import SearchResults from './pages/search-results/search-results.component'



function App() {
  return (
    <>
      {localStorage.getItem("admin_token") != null && 
        <Header />
      }
      <Routes>
        <Route index element={<Login />} />
        <Route element={ <GuardedRoutes /> }>
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/add" element={<AddRecipe />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/edit/:id" element={<EditRecipe />} />
        </Route>        
      </Routes>
    </>    
  );
}

export default App;
