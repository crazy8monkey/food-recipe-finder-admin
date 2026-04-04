import { Box, Checkbox, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";

interface RecipeDetailProperties {
    recipe: Recipe;
    setRecipe: (recipe:Recipe) => void;
}

const RecipeDetail = (props: RecipeDetailProperties) => {
    const { recipe, setRecipe } = props;

    return (
        <>
            <Box style={{margin: '15px 0px'}}>
                <Checkbox
                    checked={recipe.visible}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe}
                        currentRecipe.visible = evt.target.checked ? true : false
                        console.log("currentRecipe.visible => ", currentRecipe.visible)
                        setRecipe(currentRecipe);
                    }}
                /> Visible                
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Recipe Name" 
                    name='name'
                    fullWidth
                    value={recipe.name}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe};
                        currentRecipe.name = evt.target.value;
                        setRecipe(currentRecipe)
                    }}
                    variant='outlined' 
                />
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Recipe Image URL" 
                    name='recipe_image'
                    fullWidth
                    value={recipe.image}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe};
                        currentRecipe.image = evt.target.value;
                        setRecipe(currentRecipe)
                    }}
                    variant='outlined' 
                />
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Recipe URL" 
                    name='url'
                    fullWidth
                    value={recipe.url}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe};
                        currentRecipe.url = evt.target.value;
                        setRecipe(currentRecipe)
                    }}
                    variant='outlined' 
                />
            </Box>
            <Box style={{margin: '15px 0px'}}>
                <TextField 
                    label="Attribution" 
                    name='attribution'
                    fullWidth
                    value={recipe.attribution}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe};
                        currentRecipe.attribution = evt.target.value;
                        setRecipe(currentRecipe)
                    }}
                    variant='outlined' 
                />
            </Box>
        </>
    )
}

export default RecipeDetail;