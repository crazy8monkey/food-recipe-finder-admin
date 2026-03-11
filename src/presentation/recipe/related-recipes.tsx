import { Autocomplete, Box, TextField } from "@mui/material";
import { Recipe } from "../../domain/model/recipe";
import { IRecipeRepository } from "../../domain/repository/recipe-repository";
import { useGetRecipeList } from "../../domain/use-case/use-get-recipe-list";
import { useEffect, useState } from "react";
import { getRecipeIds } from "../../domain/services/get-recipe-ids";

interface RelatedRecipesProperties {
    recipeAdapter: IRecipeRepository;
    associatedRecipes: Recipe[], 
    setAssociatedRecipes: (recipes: Recipe[]) => void;  
}

const RelatedRecipes = (props: RelatedRecipesProperties) => {
    const { recipeAdapter, associatedRecipes, setAssociatedRecipes } = props;

    const recipeList = useGetRecipeList(recipeAdapter);

    return recipeList.isError ? (
        <div>There is some problem!</div>
    ) : recipeList.isLoading ? (
        <div>Loading...</div> 
    ) : recipeList.isFetched && recipeList.data ? (
        <Box style={{margin:'15px 0px'}}>
            <Autocomplete
                multiple
                id="tags-outlined"
                options={recipeList.data}
                value={[...associatedRecipes]}
                getOptionLabel={(option) => `${option.name}`}
                onChange={(evt, values) => {
                    setAssociatedRecipes(values);
                }}
                filterSelectedOptions
                renderInput={(params) => (
                    <TextField
                        {...params}
                        variant="standard"
                        label="Assocated Recipes"
                        placeholder="Recipe"
                    />
                )}
            />
        </Box>
    ) : <div>Loading...</div> 
}

export default RelatedRecipes;