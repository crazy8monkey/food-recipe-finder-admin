import React, { useCallback, useContext, useMemo } from 'react';
import {
    Container,
    IconButton,
    Box,
    Tabs,
    Tab
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import SearchResultAdapter from '../../domain/adapter/search-result-adapter';
import SearchResultClient from '../../api/search-result-client';
import { useGetSearchResults } from '../../domain/use-case/use-get-search-results';
import CustomTabPanel from '../components/tab-panel';
import { SearchResult } from '../../domain/model/search-result';
import { useRemoveSearchResult } from '../../domain/use-case/use-remove-search-result';
import { useGetKeyWords } from '../../domain/use-case/use-get-key-words';
import { KeyWord } from '../../domain/model/key-word';
import { SnackBarContext } from '../../context/snackbar';
import PaginationContainer from '../components/pagination-container';

const SearchList = () => {

    const searchResultAdapter = useMemo(() => {
        return new SearchResultAdapter(new SearchResultClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const searchResultList = useGetSearchResults(searchResultAdapter);
    const keyWordList = useGetKeyWords(searchResultAdapter);
    const { mutateAsync: removeSearchResult } = useRemoveSearchResult(searchResultAdapter)

    const [tabIndex, setTabIndex] = React.useState(0);

    const removeResult = useCallback(async(resultId: number) => {
        await removeSearchResult(resultId);
        setMessage("Search Result Removed");
    }, [removeSearchResult, setMessage])
    
    const handleTabChange = (event: unknown, newValue: number) => {
        setTabIndex(newValue);
    };

        const columns = [  
        { 
            key: "text", 
            label: "Text"
        },
        { 
            key: "result", 
            label: "Result",
        },
        { 
            key: "remove", 
            label: "",
            align: "right" as const,
            render: (row: SearchResult) => (
                <IconButton color="error" onClick={() => removeResult(row.id)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <>
            <Container>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                        <Tab label="Search Results"/>
                        <Tab label="Keywords"/>
                    </Tabs>
                </Box>
            </Container>
            <CustomTabPanel value={tabIndex} index={0}>
                <PaginationContainer queryResult={searchResultList} columns={columns} />
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <Container>
                    {keyWordList.isError && 
                        <div>There is some problem!</div>
                    }

                    {keyWordList.isLoading  &&
                        <div>Loading...</div>
                    }

                    {keyWordList.data && 
                        <table>
                            <tr>
                                <td>
                                    <strong>Ingredient</strong>
                                </td>
                                <td>
                                    <strong>Count</strong>
                                </td>
                                <td></td>
                            </tr>
                            {keyWordList.data.map((keyword: KeyWord) => (
                                <tr>
                                    <td>{keyword.ingredient}</td>
                                    <td>{keyword.search_count}</td>
                                    <td><button>delete</button></td>
                                </tr>
                            ))}
                        </table>
                    }
                </Container>
                                
            </CustomTabPanel>
        </>
        
    )
}

export default SearchList;