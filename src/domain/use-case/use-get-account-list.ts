import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Account } from '../model/account';
import { IAccountRepository } from '../repository/account-repository';

export const useGetAccountList = (
    repository: IAccountRepository
): UseQueryResult<Account[]> => {
    return useQuery({
        queryKey:['account-list'],
        queryFn:() => repository.getList(),
        staleTime: 1000
    })
}
