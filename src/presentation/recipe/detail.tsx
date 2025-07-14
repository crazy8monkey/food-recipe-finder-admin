import { Box, Checkbox, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";
import { useState } from "react";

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
                        setRecipe(currentRecipe);
                    }}
                /> Visible
                {!recipe.show_case && 
                    <>
                        <Checkbox
                            checked={recipe.exclusive}
                            onChange={(evt) => {
                                const currentRecipe = {...recipe}
                                currentRecipe.exclusive = evt.target.checked ? true : false;
                                setRecipe(currentRecipe);
                            }}
                        /> Exclusive
                    </>
                }
                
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
                    value={recipe.recipe_image}
                    onChange={(evt) => {
                        const currentRecipe = {...recipe};
                        currentRecipe.recipe_image = evt.target.value;
                        setRecipe(currentRecipe)
                    }}
                    variant='outlined' 
                />
            </Box>
            {recipe.show_case && 
                <>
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
            }
            
            <div>Description</div>
            <textarea
                style={{width: '100%'}}
                rows={4}
                placeholder="Add a Description"
                value={recipe.description}
                onChange={(evt) => {
                    const currentRecipe = {...recipe};
                    currentRecipe.description = evt.target.value;
                    setRecipe(currentRecipe)
                }}
            >
                <pre>{recipe.description}</pre>
            </textarea>
        </>
    )
}

export default RecipeDetail;