import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../../repository/ingredient-repository';
import { Ingredient } from '../../model/ingredient';

export const useGetIngredient = (
    repository: IIngredientRepository,
    id?: string
): UseQueryResult<Ingredient | undefined> => {
    return useQuery({
        queryKey:['ingredient', id],
        queryFn:() => {
            if(id) {
                return repository.getItem(Number(id));
            }
        },
        enabled:!!id
    })
}

