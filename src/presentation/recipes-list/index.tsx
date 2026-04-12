import './styles.scss';
import React, { useCallback, useContext, useMemo } from 'react';
import { Link } from "react-router-dom";

import {
  Container,
  Box,
  Button,
  IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import RecipeAdapter from '../../domain/adapter/recipe-adapter';
import RecipeClient from '../../api/recipe-client';
import { useGetRecipeList } from '../../domain/use-case/recipe/use-get-recipe-list';
import { SnackBarContext } from '../../context/snackbar';
import { useRemoveRecipe } from '../../domain/use-case/recipe/use-remove-recipe';
import { Recipe } from '../../domain/model/recipe';
import PaginationContainer from '../components/pagination-container';
import { Category } from '../../domain/model/category';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage, faEye } from '@fortawesome/free-solid-svg-icons';



const RecipesList = () => {

  const recipeAdapter = useMemo(() => {
    return new RecipeAdapter(new RecipeClient());
  }, [])

  const { setMessage } = useContext(SnackBarContext);

  const recipeList = useGetRecipeList(recipeAdapter);
  const { mutateAsync: removeRecipeAsync } = useRemoveRecipe(recipeAdapter);
  
  const removeRecipe = useCallback(async(recipeId: string) => {
    await removeRecipeAsync(recipeId);     
    setMessage("Recipe Removed");
  }, [setMessage, removeRecipeAsync])

  const columns = [  
    { 
      key: "name", 
      label: "Recipe",
      filterable: true,
      render: (row: Recipe) => (
        <Link to={`/recipes/edit/${row.recipe_id}`}>
          {row.name}
        </Link>
      ),
    },
    { 
      key: "attribution", 
      label: "Blogger",
      filterable: true,
    },
    { 
      key: "categories", 
      label: "Categories",
      render: (row: Recipe) => row.categories.map((category:Category) => 
        <div key={category.category_id}>{category.name}</div>
      ),
    },
    { 
      key: "image", 
      label: "Image",
      filterable: true,
      render: (row: Recipe) => row.image !== "" && (
        <div style={{fontSize:'20px', color: '#0dc642'}}>
            <FontAwesomeIcon icon={faImage} />
        </div>
        
      ),
    },

    { 
      key: "visible", 
      label: "Visibility",
      filterable: true,
      type: "boolean",
      render: (row: Recipe) => row.visible && (
        <div style={{fontSize:'20px', color: '#11b0fb'}}>
          <FontAwesomeIcon icon={faEye} />
        </div>
      ),
    },
    { 
      key: "remove", 
      label: "",
      render: (row: Recipe) => (
        <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(row.recipe_id as string)}>
          <DeleteIcon />
        </IconButton>
      )
    },
  ];

  return (
    <Container>
      <>
        <Box>
          <Button href="/recipes/add" variant="text">ADD RECIPE</Button>
        </Box>
        <PaginationContainer 
          queryResult={recipeList} 
          columns={columns} 
          rowKey="recipe_id"
        />
      </>
    </Container>    
  );

}


export default RecipesList;