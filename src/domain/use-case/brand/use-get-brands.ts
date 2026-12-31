import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IBrandRepository } from '../../repository/brand-repository';
import { Brand } from '../../model/brand';

export const useGetBrands = (
    repository: IBrandRepository
): UseQueryResult<Brand[]> => {
    return useQuery({
        queryKey:['brand-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}
