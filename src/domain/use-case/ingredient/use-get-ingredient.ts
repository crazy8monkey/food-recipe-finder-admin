import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useGetIngredient = (
    repository: IIngredientRepository,
    id?: string
): UseQueryResult<Ingredient> => {
    return useQuery({
        queryKey:['ingredient', id],
        queryFn:() => repository.getItem(id as string),
        enabled:!!id
    })
}
