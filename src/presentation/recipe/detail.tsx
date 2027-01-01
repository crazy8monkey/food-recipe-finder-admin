import { Box, Checkbox, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";

type RecipeDetails = Pick<Recipe, 'name' | 'image' | 'url' | 'attribution' | 'visible'>;

interface RecipeDetailProperties {
    recipe: RecipeDetails;
    updateRecipe: (changes: Partial<RecipeDetails>) => void;
}

const textFields = [
    { key: 'name', label: 'Recipe Name' },
    { key: 'image', label: 'Recipe Image URL' },
    { key: 'url', label: 'Recipe URL' },
    { key: 'attribution', label: 'Attribution' }
] as const;

const RecipeDetail = ({ recipe, updateRecipe }: RecipeDetailProperties) => {
    return (
        <>
            <Box style={{margin: '15px 0px'}}>
                <Checkbox
                    checked={recipe.visible}
                    onChange={(evt) => updateRecipe({ visible: evt.target.checked })}
                /> Visible
            </Box>
            {textFields.map(({ key, label }) => (
                <Box key={key} style={{margin: '15px 0px'}}>
                    <TextField
                        label={label}
                        name={key}
                        fullWidth
                        value={recipe[key] ?? ''}
                        onChange={(evt) => updateRecipe({ [key]: evt.target.value })}
                        variant='outlined'
                    />
                </Box>
            ))}
        </>
    )
}

export default RecipeDetail;
