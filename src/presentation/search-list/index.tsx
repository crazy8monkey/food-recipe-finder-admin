import {
    Container,
    IconButton
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { searchResultRepository } from '../../repositories';
import { useGetSearchResults } from '../../domain/use-case/search/use-get-search-results';
import { useRunAction } from '../hooks/use-run-action';
import PaginationContainer from '../components/pagination-container';
import { useRemoveSearchResult } from '../../domain/use-case/search/use-remove-search-result';
import { KeyWord } from '../../domain/model/key-word';

const SearchList = () => {
    const runAction = useRunAction();
    const searchResultList = useGetSearchResults(searchResultRepository);
    const { mutateAsync: removeSearchResult } = useRemoveSearchResult(searchResultRepository);

    const removeKeyWord = (searchId: string) => runAction(
        () => removeSearchResult(searchId),
        { success: "Keyword Removed", failure: "Unable to remove keyword" }
    );

    const columns = [
        { 
            key: "ingredient", label: "Ingredient"
        },
        { 
            key: "count", label: "Count",
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: KeyWord) => (
                <IconButton color="error" aria-label={`Delete ${row.ingredient}`} onClick={() => removeKeyWord(row.search_id)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <Container>
            <PaginationContainer 
                queryResult={searchResultList} 
                columns={columns} 
                rowKey="search_id" 
            />
        </Container>        
    )
}

export default SearchList;
