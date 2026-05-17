import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";
import { Category, SwitchCategory } from "../../domain/model/category";
import './styles.scss';
import { useCallback, useState } from "react";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { Link } from "react-router-dom";

interface RecipeLineProps {
    recipe: Recipe;
    currentCategories: Category[];
    current_category?: string;
    switchRecipe: UseMutateAsyncFunction<Category | null, Error, SwitchCategory, unknown>
}


const RecipeLine = (props: RecipeLineProps) => {
    const { recipe, currentCategories, current_category, switchRecipe } = props; 

    const [newCategory, setNewCategory] = useState<string>('');

    const saveCategory = useCallback(async() => {
        if(current_category) {
            const selectedCategory = currentCategories.find(category => category.name === newCategory);
            await switchRecipe({
                recipe_id: recipe.recipe_id as string,
                category_id: selectedCategory?.category_id as string
            })
        }
            
    }, [newCategory, currentCategories, recipe.recipe_id, current_category, switchRecipe]);

    return (
        <Box className="recipeLine">
            <Box className="name">
                {recipe.name} <Link to={recipe.url} style={{color: 'black'}} target="_blank">{recipe.url}</Link> 
            </Box>
            <Box className="categoryDropDown">
                <Autocomplete
                    id="new-cateogry"
                    options={currentCategories}
                    getOptionLabel={(option) =>
                        typeof option === 'string' ? option : option.name
                    }
                    filterSelectedOptions
                    onInputChange={(event, newInputValue) => {
                        setNewCategory(newInputValue)
                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label="Change Category"
                            placeholder="Categories"
                        />
                    )}
                />
            </Box>
            <Box>
                <Button onClick={saveCategory} variant="text">Switch</Button>
            </Box>
        </Box>
    )
}

export default RecipeLine;