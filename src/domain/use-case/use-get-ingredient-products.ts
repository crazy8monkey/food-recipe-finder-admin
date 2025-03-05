import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { IIngredientRepository } from "../repository/ingredient-repository"
import { Product } from "../model/product"

export const useGetIngredientProducts = (
    repository: IIngredientRepository,
    id: number
): UseQueryResult<Product[]> => {
    return useQuery({
        queryKey:['nutrition-products', id],
        queryFn:() => repository.getIngredienProducts(id),
        staleTime: 1000
    })
}