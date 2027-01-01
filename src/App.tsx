import './App.css';
import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CircularProgress, Snackbar } from '@mui/material';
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

// Loaded on demand: it brings in CKEditor, which is most of the bundle.
const BlogPost = lazy(() => import('./presentation/blog-post'));

function App() {
  const [message, setMessage] = useState<string>("");
  const snackBar = useMemo(() => ({ setMessage }), []);
  const closeSnackBar = useCallback(() => setMessage(""), []);

  return (
    <SnackBarContext.Provider value={snackBar}>
      <Header />
      <Suspense fallback={<CircularProgress />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<GuardedRoute />}>
            <Route path="/accounts" element={<AccountsList />} />
            <Route path="/recipes" element={<RecipesList />} />
            <Route path="/recipes/add" element={<ViewRecipe />} />
            <Route path="/recipes/edit/:id" element={<ViewRecipe />} />
            <Route path="/categories" element={<CategoriesList />} />
            <Route path="/categories/:category_id" element={<CategoriesEdit />} />
            <Route path="/ingredients" element={<IngredientList />} />
            <Route path="/ingredients/:id" element={<IngredientEdit />} />
            <Route path="/brands" element={<BrandsList />} />
            <Route path="/brands/add" element={<ViewBrand />} />
            <Route path="/brands/:id" element={<ViewBrand />} />
            <Route path="/search-results" element={<SearchList />} />
            <Route path="/contacts" element={<ContactList />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/add" element={<BlogPost />} />
            <Route path="/blog/edit/:slug" element={<BlogPost />} />
          </Route>
        </Routes>
      </Suspense>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={message !== ""}
        onClose={closeSnackBar}
        message={message}
      />
    </SnackBarContext.Provider>
  );
}

export default App;
