import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { AlgoliaResponse } from '../../model/algolia';
import { IImportRepository } from '../../repository/import-repository';

export const useImportRecipes = (
    repository: IImportRepository
): UseMutationResult<AlgoliaResponse, void, File, unknown> => {
    return useMutation({
        
        mutationFn: async (data: File): Promise<any> => {
            const formData = new FormData();
            formData.append('file', data);
            return repository.saveRecipes(formData);
        }   
    });
}

