import React, { useCallback, useMemo } from 'react';
import { useSetRecoilState } from 'recoil';
import {
    Container,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Box,
    Tabs,
    Tab
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { appMessageState } from '../../state/app';
import SearchResultAdapter from '../../domain/adapter/search-result-adapter';
import SearchResultClient from '../../api/search-result-client';
import { useGetSearchResults } from '../../domain/use-case/use-get-search-results';
import CustomTabPanel from '../components/tab-panel';
import { SearchResult } from '../../domain/model/search-result';
import { useRemoveSearchResult } from '../../domain/use-case/use-remove-search-result';
import { useGetKeyWords } from '../../domain/use-case/use-get-key-words';
import { KeyWord } from '../../domain/model/key-word';

const SearchList = () => {

    const searchResultAdapter = useMemo(() => {
        return new SearchResultAdapter(new SearchResultClient());
    }, [])

    const setAppMessage = useSetRecoilState(appMessageState);
    const searchResultList = useGetSearchResults(searchResultAdapter);
    const keyWordList = useGetKeyWords(searchResultAdapter);
    const { mutateAsync: removeSearchResult } = useRemoveSearchResult(searchResultAdapter)

    const [tabIndex, setTabIndex] = React.useState(0);

    const removeResult = useCallback(async(resultId: number) => {
        await removeSearchResult(resultId);
        setAppMessage(() => "Search Result Removed");
    }, [removeSearchResult, setAppMessage])
    
    const handleTabChange = (event: unknown, newValue: number) => {
        setTabIndex(newValue);
    };

    return (
        <Container>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Search Results"/>
                    <Tab label="Keywords"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                {searchResultList.isError && 
                    <div>There is some problem!</div>
                }

                {searchResultList.isLoading  &&
                    <div>Loading...</div>
                }

                {searchResultList.data &&
                    <TableContainer component={Paper}>
                        <Table aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell align="left">Text</TableCell>
                                    <TableCell align="left">Result</TableCell>
                                    <TableCell align="right"></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {searchResultList.data.map((searchResult: SearchResult) => (
                                    <TableRow key={searchResult.id}>
                                        <TableCell align="left">
                                            {searchResult.text}
                                        </TableCell>
                                        <TableCell align="left">{searchResult.result}</TableCell>
                                        <TableCell align="right">
                                            <IconButton edge="end" aria-label="delete" onClick={() => removeResult(searchResult.id)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                }
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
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
                        </tr>
                        {keyWordList.data.map((keyword: KeyWord) => (
                            <tr>
                                <td>{keyword.ingredient}</td>
                                <td>{keyword.search_count}</td>
                            </tr>
                        ))}
                    </table>
                }                
            </CustomTabPanel>
        </Container>    
    )
}

export default SearchList;