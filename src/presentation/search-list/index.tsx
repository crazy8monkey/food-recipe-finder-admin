import React, { useCallback, useContext, useMemo } from 'react';
import {
    Container,
    IconButton
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import SearchResultAdapter from '../../domain/adapter/search-result-adapter';
import SearchResultClient from '../../api/search-result-client';
import { useGetSearchResults } from '../../domain/use-case/search/use-get-search-results';
import { SnackBarContext } from '../../context/snackbar';
import PaginationContainer from '../components/pagination-container';
import { useRemoveSearchResult } from '../../domain/use-case/search/use-remove-search-result';
import { KeyWord } from '../../domain/model/key-word';

const SearchList = () => {

    const searchResultAdapter = useMemo(() => {
        return new SearchResultAdapter(new SearchResultClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const searchResultList = useGetSearchResults(searchResultAdapter);
    const { mutateAsync: removeSearchResult } = useRemoveSearchResult(searchResultAdapter)

    
    const removeKeyWord = useCallback(async(keyword_id: string) => {
        await removeSearchResult(keyword_id);
        setMessage("Keyword Removed");
    }, [setMessage, removeSearchResult])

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
                <IconButton color="error" onClick={() => removeKeyWord(row.search_id)}>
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