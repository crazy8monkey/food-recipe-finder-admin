import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition } from '../model/nutrition';

export const useGetNutritionList = (
    repository: IIngredientRepository
): UseQueryResult<Nutrition[]> => {
    return useQuery({
        queryKey:['nutrition-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}

