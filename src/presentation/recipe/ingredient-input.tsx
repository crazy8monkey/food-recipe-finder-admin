import { Button, TextareaAutosize } from "@mui/material"
import { useState } from "react";
import { recipeRepository } from "../../repositories";
import { useImportIngredients } from "../../domain/use-case/recipe/use-import-ingredients";
import { useRunAction } from "../hooks/use-run-action";

interface IngredientProps {
    recipeId?: string;
    onImported: () => void;
}

export const IngredientInput = ({ recipeId, onImported }: IngredientProps) => {
    const runAction = useRunAction();
    const [ingredientString, setIngredientString] = useState<string>('');
    const { mutateAsync: importIngredientsAsync, data } = useImportIngredients(recipeRepository);

    const unmatchedIngredients = data?.unmatched_items ?? [];

    const importIngredients = async () => {
        const imported = await runAction(
            () => importIngredientsAsync({ id: recipeId as string, ingredients: ingredientString }),
            { failure: "Unable to import ingredients" }
        );
        if (imported) onImported();
    };

    return (
        <>
            <TextareaAutosize
                aria-label="Ingredients to import"
                minRows={5}
                placeholder="Enter Ingredients Array"
                onChange={(evt) => setIngredientString(evt.target.value)}
                style={{ width: '100%' }}
            />
            {unmatchedIngredients.length > 0 && (
                <div>
                    Missing Ingredients
                    <div>{unmatchedIngredients.join(",")}</div>
                </div>
            )}
            {/* A recipe has to be saved before ingredients can be imported into it */}
            <Button onClick={importIngredients} disabled={!recipeId} variant="text">Import</Button>
        </>
    )
}
