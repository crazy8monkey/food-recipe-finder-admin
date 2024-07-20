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
  SearchList,
  CategoriesList,
  CategoriesEdit,
  IngredientList,
  IngredientEdit,
  ContactList,
  BloggerList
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
            <Route path="/search-results" element={<SearchList />} />
            <Route path="/categories" element={<CategoriesList />} />
            <Route path="/contacts" element={<ContactList />} />
            <Route path="/bloggers" element={<BloggerList />} />
            <Route path="/categories/:category_id" element={<CategoriesEdit />} />
            <Route path="/ingredients" element={<IngredientList />} />
            <Route path="/ingredients/:id" element={<IngredientEdit />} />    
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
