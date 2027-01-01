import { Link } from "react-router-dom";

import {
  Container,
  Box,
  Button,
  IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import ImageIcon from '@mui/icons-material/Image';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { recipeRepository } from '../../repositories';
import { useGetRecipeList } from '../../domain/use-case/recipe/use-get-recipe-list';
import { useRunAction } from '../hooks/use-run-action';
import { useRemoveRecipe } from '../../domain/use-case/recipe/use-remove-recipe';
import { Recipe } from '../../domain/model/recipe';
import PaginationContainer from '../components/pagination-container';
import { Category } from '../../domain/model/category';

const RecipesList = () => {
  const runAction = useRunAction();
  const recipeList = useGetRecipeList(recipeRepository);
  const { mutateAsync: removeRecipeAsync } = useRemoveRecipe(recipeRepository);

  const removeRecipe = (recipeId: string) => runAction(
    () => removeRecipeAsync(recipeId),
    { success: "Recipe Removed", failure: "Unable to remove recipe" }
  );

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
      render: (row: Recipe) => row.image && <ImageIcon sx={{ color: '#0dc642' }} />,
    },

    { 
      key: "visible", 
      label: "Visibility",
      filterable: true,
      type: "boolean",
      render: (row: Recipe) => row.visible && <VisibilityIcon sx={{ color: '#11b0fb' }} />,
    },
    { 
      key: "remove", 
      label: "",
      render: (row: Recipe) => (
        <IconButton edge="end" aria-label="delete" onClick={() => removeRecipe(row.recipe_id)}>
          <DeleteIcon />
        </IconButton>
      )
    },
  ];

  return (
    <Container>
      <Box>
        <Button component={Link} to="/recipes/add" variant="text">ADD RECIPE</Button>
      </Box>
      <PaginationContainer 
        queryResult={recipeList} 
        columns={columns} 
        rowKey="recipe_id"
      />
    </Container>
  );
}

export default RecipesList;
