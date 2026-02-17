import { Button, TextareaAutosize } from "@mui/material"
import { useCallback, useMemo, useState } from "react";
import RecipeAdapter from "../../domain/adapter/recipe-adapter";
import RecipeClient from "../../api/recipe-client";
import { useImportIngredients } from "../../domain/use-case/recipe/use-import-ingredients";

interface IngredientProps {
    recipeId?: string;
}

export const IngredientInput = (props: IngredientProps) => {
    const { recipeId } = props;

    const [ingredientString, setIngredientString] = useState<string>('');

    const recipeAdapter = useMemo(() => {
        return new RecipeAdapter(new RecipeClient());
      }, [])

    const { mutateAsync: importIngredientsAsync} = useImportIngredients(recipeAdapter)

    const importIngredients = useCallback(async() => {
        if(recipeId) {
            await importIngredientsAsync({id: Number(recipeId), ingredients: ingredientString});
        }
        
    }, [recipeId, ingredientString, importIngredientsAsync])

    return (
        <>
            <TextareaAutosize
                aria-label="minimum height"
                minRows={5}
                placeholder="Enter Ingredients Array"
                onChange={(evt) => setIngredientString(evt.target.value)}
                style={{ width: '100%' }}
            />
            <Button onClick={importIngredients} variant="text">Import</Button>
        </>
        
    )
}