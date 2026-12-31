import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IBrandRepository } from '../../repository/brand-repository';
import { Brand, SaveBrand } from '../../model/brand';

interface SaveBrandVariables {
    id?: string;
    data: SaveBrand;
}

export const useSaveBrand = (
    repository: IBrandRepository
): UseMutationResult<Brand, Error, SaveBrandVariables, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ id, data }: SaveBrandVariables): Promise<Brand> => {
            return id ? repository.updateItem(id, data) : repository.createItem(data);
        },
        onSuccess(saved) {
            queryClient.invalidateQueries({ queryKey: ['brand', saved.brand_id] });
            queryClient.invalidateQueries({ queryKey: ['brand-list'] });
        }
    });
}
