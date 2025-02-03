import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe, RecipeDetail, Ingredient } from "../model/recipe";
import { IRecipeRepository } from "../repository/recipe-repository";

export const useGetRecipeInfo = (
    repository: IRecipeRepository,
    id?: string
): RecipeDetail => {
    const detail = useGetRecipe(repository, id);
    const instructions = useGetRecipeIngredients(repository, id);

    const isError = detail.isError || instructions.isError;
    const isLoading = detail.isLoading || instructions.isLoading;
    const isFetched = detail.isFetched || instructions.isFetched;
    
    return {
        isError, 
        isLoading,
        isFetched,
        data: {
            recipe: detail.data,
            //ingredients: instructions.data
        }
    }
}

const useGetRecipe = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe> => {
    return useQuery({
        queryKey:['recipe', id],
        queryFn:() => repository.getRecipe(Number(id)),
        enabled: !!id
    })
}


const useGetRecipeIngredients = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Ingredient[]> => {
    return useQuery({
        queryKey:['recipe-ingredients', id],
        queryFn:() => repository.getIngredientsList(Number(id)),
        enabled: !!id
    })
}
