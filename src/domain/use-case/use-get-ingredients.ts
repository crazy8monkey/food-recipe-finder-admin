import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';

export const useGetIngredients = (
    repository: IIngredientRepository
): UseQueryResult<any[]> => {
    return useQuery({
        queryKey:['ingredients-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}

