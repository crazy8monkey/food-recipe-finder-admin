import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IBrandRepository } from '../../repository/brand-repository';
import { BrandDetail } from '../../model/brand';

export const useGetBrand = (
    repository: IBrandRepository,
    id?: string
): UseQueryResult<BrandDetail> => {
    return useQuery({
        queryKey:['brand', id],
        queryFn:() => repository.getItem(id as string),
        enabled:!!id
    })
}
