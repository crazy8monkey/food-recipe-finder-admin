import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { IBrandRepository } from '../../repository/brand-repository';

export const useRemoveBrand = (
    repository: IBrandRepository
): UseMutationResult<void, Error, string, unknown> => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(id: string): Promise<void> => repository.remove(id),
        onSuccess(_, id) {
            queryClient.removeQueries({ queryKey: ['brand', id] });
            queryClient.invalidateQueries({ queryKey: ['brand-list'] });
        }
    });
}
