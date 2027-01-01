import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { ImportResult } from '../../model/import';
import { IImportRepository } from '../../repository/import-repository';

export const useImportRecipes = (
    repository: IImportRepository
): UseMutationResult<ImportResult, Error, File> => {
    return useMutation({
        mutationFn: (file: File) => {
            const formData = new FormData();
            formData.append('file', file);
            return repository.saveRecipes(formData);
        }
    });
}
