import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Nutrition } from '../model/nutrition';

export const useGetNutrition = (
    repository: IIngredientRepository,
    id?: string
): UseQueryResult<Nutrition | undefined> => {
    return useQuery({
        queryKey:['nutrition', id],
        queryFn:() => {
            if(id) {
                return repository.getItem(Number(id));
            }
        },
        enabled:!!id
    })
}

