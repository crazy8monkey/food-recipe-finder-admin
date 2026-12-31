import './App.css';
import { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Snackbar } from '@mui/material';
import Login from './presentation/login';
import RecipesList from './presentation/recipes-list';
import Header from './presentation/components/header';
import ViewRecipe from './presentation/recipe';
import CategoriesList from './presentation/categories-list';
import CategoriesEdit from './presentation/categories-edit';
import IngredientList from './presentation/ingredient-list';
import IngredientEdit from './presentation/ingredient-edit';
import SearchList from './presentation/search-list';
import ContactList from './presentation/contact-list';

import GuardedRoute from './presentation/components/guarded-route';
import { SnackBarContext } from './context/snackbar';
import Settings from './presentation/settings';
import AccountsList from './presentation/accounts-list';
import BrandsList from './presentation/brands-list';
import ViewBrand from './presentation/brand';
import BlogList from './presentation/blog-list';
import BlogPost from './presentation/blog-post';

function App() {
  const [message, setMessage] = useState<string>("");
  
  const closeSnackBar = useCallback(() => {
    setMessage("");
  }, [setMessage])

  
  return (
    <SnackBarContext.Provider value= {{ message, setMessage }}>
      {localStorage.getItem("admin_token") !== null &&  
        <Header />
      }
      <Routes>
        <Route path= "/" element={<Login />} />
        <Route path="/accounts" element={
          <GuardedRoute>
            <AccountsList />
          </GuardedRoute>
        }/>
        <Route path="/recipes" element={
          <GuardedRoute>
            <RecipesList />
          </GuardedRoute>
        }/>
        <Route path="/recipes/add" element={
          <GuardedRoute>
            <ViewRecipe />
          </GuardedRoute>
        }/>
        <Route path="/recipes/edit/:id" element={
          <GuardedRoute>
            <ViewRecipe />
          </GuardedRoute>
        }/>
        <Route path="/categories" element={
          <GuardedRoute>
            <CategoriesList />  
          </GuardedRoute>
        }/>
        <Route path="/categories/:category_id" element={
          <GuardedRoute>
            <CategoriesEdit />
          </GuardedRoute>
        }/>
        <Route path="/ingredients" element={
          <GuardedRoute>
            <IngredientList />
          </GuardedRoute>
        }/>
        <Route path="/ingredients/:id" element={
          <GuardedRoute>
            <IngredientEdit />
          </GuardedRoute>
        }/>    
        <Route path="/brands" element={
          <GuardedRoute>
            <BrandsList />
          </GuardedRoute>
        }/>
        <Route path="/brands/add" element={
          <GuardedRoute>
            <ViewBrand />
          </GuardedRoute>
        }/>
        <Route path="/brands/:id" element={
          <GuardedRoute>
            <ViewBrand />
          </GuardedRoute>
        }/>
        <Route path="/search-results" element={
          <GuardedRoute>
            <SearchList />
          </GuardedRoute>
        }/>
        <Route path="/contacts" element={
          <GuardedRoute>
            <ContactList />
          </GuardedRoute>
        }/>
        <Route path="/settings" element={
          <GuardedRoute>
            <Settings />
          </GuardedRoute>
        }/>
        <Route path="/blog" element={
          <GuardedRoute>
            <BlogList />
          </GuardedRoute>
        }/>
        <Route path="/blog/add" element={
          <GuardedRoute>
            <BlogPost />
          </GuardedRoute>
        }/>
        <Route path="/blog/edit/:slug" element={
          <GuardedRoute>
            <BlogPost />
          </GuardedRoute>
        }/>
      </Routes>
      <Snackbar
        anchorOrigin= {{
          vertical: 'top',
            horizontal: 'center',
          }}
          open={message !== ""}
          onClose={closeSnackBar}
          message={message}
      />
    </SnackBarContext.Provider>    
  );
}

export default App;
