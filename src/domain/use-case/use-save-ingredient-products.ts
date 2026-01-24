import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { IIngredientRepository } from '../repository/ingredient-repository';
import { Product, SaveProducts } from '../model/product';

export const useSaveIngredientProducts = (
    repository: IIngredientRepository
): UseMutationResult<Product[] | null, Error, SaveProducts, unknown> => {
    return useMutation({
        mutationFn:(data: SaveProducts): Promise<Product[] | null> => {
            return repository.saveProducts(data.ingredient_id, data.products)
        }
    });
}

