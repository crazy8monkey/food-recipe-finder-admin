import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IAccountRepository } from '../repository/account-repository';

export const useGetAccountList = (
    repository: IAccountRepository
): UseQueryResult<any[]> => {
    return useQuery({
        queryKey:['account-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}

