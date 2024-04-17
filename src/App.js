import './App.css';
import { Route, Routes } from 'react-router-dom';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { Snackbar } from '@mui/material';
import { Header, GuardedRoutes } from './components';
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
  IngredientList,
  IngredientEdit,
  Settings,
  ContactList
} from './routes'

import { appMessageState } from './state'

const drawerWidth = 240;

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
            <Route path="/contacts" element={<ContactList />} />
            <Route path="/categories/:category_id" element={<CategoriesEdit />} />
            <Route path="/ingredients" element={<IngredientList />} />
            <Route path="/ingredients/:id" element={<IngredientEdit />} />    
            <Route path="/settings" element={<Settings />} />
          </Route>        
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
