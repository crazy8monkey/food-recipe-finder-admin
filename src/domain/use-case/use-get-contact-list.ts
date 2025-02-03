import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IContactRepository } from '../repository/contact-repository';
import { Contact } from '../model/contact';

export const useGetContactList = (
    repository: IContactRepository
): UseQueryResult<Contact[]> => {
    return useQuery({
        queryKey:['contact-list'],
        queryFn:() => repository.getSubmissions(),
        staleTime: 1000
    })
}

