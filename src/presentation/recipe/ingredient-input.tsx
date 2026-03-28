import { Button, TextareaAutosize } from "@mui/material"
import { useCallback, useMemo, useState } from "react";
import RecipeAdapter from "../../domain/adapter/recipe-adapter";
import RecipeClient from "../../api/recipe-client";
import { useImportIngredients } from "../../domain/use-case/recipe/use-import-ingredients";
import { UseQueryResult } from "@tanstack/react-query";
import { Recipe } from "../../domain/model/recipe";

interface IngredientProps {
    recipeId?: string;
    recipeUseQuery: UseQueryResult<Recipe>
}

export const IngredientInput = (props: IngredientProps) => {
    const { recipeId, recipeUseQuery } = props;

    const [ingredientString, setIngredientString] = useState<string>('');
    const [unmatchedIngredients, setUnmatchedIngredients] = useState<string[]>([]);

    const recipeAdapter = useMemo(() => {
        return new RecipeAdapter(new RecipeClient());
      }, [])

    const { mutateAsync: importIngredientsAsync} = useImportIngredients(recipeAdapter)

    const importIngredients = useCallback(async() => {
        if(recipeId) {
            const response = await importIngredientsAsync({id: recipeId, ingredients: ingredientString});
            setUnmatchedIngredients(response.unmatched_items);
            recipeUseQuery.refetch()
        }
    }, [recipeId, ingredientString, recipeUseQuery, importIngredientsAsync])

    return (
        <>
            <div>
                <TextareaAutosize
                    aria-label="minimum height"
                    minRows={5}
                    placeholder="Enter Ingredients Array"
                    onChange={(evt) => setIngredientString(evt.target.value)}
                    style={{ width: '100%' }}
                />
            </div>
            {unmatchedIngredients.length >0 && (
                <div>
                    Missing Ingredients
                    <div>{unmatchedIngredients.join(",")}</div>
                </div>
            )}
            
            
            <Button onClick={importIngredients} variant="text">Import</Button>
        </>
        
    )
}