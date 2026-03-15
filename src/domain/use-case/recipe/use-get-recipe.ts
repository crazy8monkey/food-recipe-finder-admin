import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IRecipeRepository } from '../../repository/recipe-repository';
import { Recipe } from '../../model/recipe';

export const useGetRecipe = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe> => {
    return useQuery({
        queryKey:['recipe', id],
        queryFn:() => repository.getRecipe(id as string),
        enabled: !!id
    })
}









