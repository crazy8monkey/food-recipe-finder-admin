import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";
import { Category } from "../../domain/model/category";
import './styles.scss';
import { useState } from "react";
import { Link } from "react-router-dom";

interface RecipeLineProps {
    recipe: Recipe;
    categories: Category[];
    onSwitch: (recipeId: string, categoryId: string) => void;
}

const RecipeLine = ({ recipe, categories, onSwitch }: RecipeLineProps) => {
    const [newCategory, setNewCategory] = useState<Category | null>(null);

    return (
        <Box className="recipeLine">
            <Box className="name">
                {recipe.name} <Link to={recipe.url} style={{color: 'black'}} target="_blank">{recipe.url}</Link>
            </Box>
            <Box className="categoryDropDown">
                <Autocomplete
                    options={categories}
                    getOptionLabel={(category) => category.name}
                    getOptionKey={(category) => category.category_id}
                    isOptionEqualToValue={(option, value) => option.category_id === value.category_id}
                    value={newCategory}
                    onChange={(_, category) => setNewCategory(category)}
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
                <Button
                    onClick={() => newCategory && onSwitch(recipe.recipe_id, newCategory.category_id)}
                    disabled={!newCategory}
                    variant="text"
                >
                    Switch
                </Button>
            </Box>
        </Box>
    )
}

export default RecipeLine;
