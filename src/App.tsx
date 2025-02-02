import './App.css';
import { Route, Routes } from 'react-router-dom';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { Snackbar } from '@mui/material';
import { 
  SearchList,
  CategoriesList,
  CategoriesEdit,
  IngredientList,
  IngredientEdit,
  ContactList,
} from './routes'

//import { appMessageState } from './state'
import Login from './presentation/login';
import GuardedRoutes from './presentation/components/guarded-route';
import RecipesList from './presentation/recipes-list';
import Header from './presentation/components/header';
import Recipe from './presentation/recipe';

const drawerWidth = 240;

function App() {
  // const currentAppMessage = useRecoilValue(appMessageState);
  // const setAppMessage = useSetRecoilState(appMessageState)

  const closeSnackBar = () => {
    //setAppMessage((oldMessage) => "");
  }

  return (
    <>
      {localStorage.getItem("admin_token") !== null &&  
        <Header />
      }
       <Routes>
          <Route index element={<Login />} />
          <Route path="/recipes" element={<RecipesList />} />
          <Route path="/recipes/add" element={<Recipe />} />
          <Route path="/recipes/edit/:id" element={<Recipe />} />
          {/* <Route element={ <GuardedRoutes /> }>
            
            
            <Route path="/search-results" element={<SearchList />} />
            <Route path="/categories" element={<CategoriesList />} />
            <Route path="/contacts" element={<ContactList />} />
            <Route path="/categories/:category_id" element={<CategoriesEdit />} />
            <Route path="/ingredients" element={<IngredientList />} />
            <Route path="/ingredients/:id" element={<IngredientEdit />} />    
          </Route>         */}
        </Routes>
      {/* <Snackbar
        anchorOrigin= {{
          vertical: 'top',
            horizontal: 'center',
          }}
          open={currentAppMessage !== ""}
          onClose={closeSnackBar}
          message={currentAppMessage}
      /> */}
    </>    
  );
}

export default App;
