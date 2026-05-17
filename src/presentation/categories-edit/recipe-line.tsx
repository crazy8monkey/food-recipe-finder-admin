import { Autocomplete, Box, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";
import { Category } from "../../domain/model/category";
import './styles.scss';

interface RecipeLineProps {
    recipe: Recipe;
    currentCategories: Category[]
}


const RecipeLine = (props: RecipeLineProps) => {
    const { recipe, currentCategories } = props; 
    return (
        <Box className="recipeLine">
            <Box className="name">
                {recipe.name}
            </Box>
            <Box className="categoryDropDown">
                <Autocomplete
                    id="new-cateogry"
                    options={currentCategories}
                    getOptionLabel={(option) =>
                        typeof option === 'string' ? option : option.name
                    }
                    filterSelectedOptions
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
        </Box>
    )
}

export default RecipeLine;