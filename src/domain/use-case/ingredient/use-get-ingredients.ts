import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useGetIngredients = (
    repository: IIngredientRepository
): UseQueryResult<Ingredient[]> => {
    return useQuery({
        queryKey:['ingredient-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}

