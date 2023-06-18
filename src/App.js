import './App.css';
import { Route, Routes } from 'react-router-dom';

import Header from './components/header/header.component';
import Recipes from './pages/recipes/recipes.component';
import EditRecipe from './pages/edit-recipe/edit-recipe.component';
import AddRecipe from './pages/add-recipe/add-recipe.component';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route index element={<Recipes />} />
        <Route path="/add" element={<AddRecipe />} />
        <Route path="/edit/:id" element={<EditRecipe />} />
      </Routes>
    </>    
  );
}

export default App;
