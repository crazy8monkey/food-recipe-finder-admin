import React, { useEffect } from 'react';
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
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
// import { SearchResultsService } from '../../services';
// import { appMessageState } from '../../state'
// import { searchListAtom, searchKeywordsListAtom } from '../../state'
// import { CustomTabPanel }  from '../../components';

const SearchList = () => {

    // const setAppMessage = useSetRecoilState(appMessageState);
    // const searchResultsAtom = useRecoilValueLoadable(searchListAtom);
    // const searchKeywordsAtom = useRecoilValueLoadable(searchKeywordsListAtom);
    const [tabIndex, setTabIndex] = React.useState(0);
    const [searchList, setSearchList] = React.useState([]);
    const [keywordList, setKeywordList] = React.useState([]);

    // useEffect(() => {
    //     if(searchResultsAtom.state === "hasValue") {
    //         setSearchList(searchResultsAtom.contents)
    //     }
    // }, [searchResultsAtom.state, searchResultsAtom.contents])


    // useEffect(() => {
    //     if(searchKeywordsAtom.state === "hasValue") {
    //         setKeywordList(searchKeywordsAtom.contents)
    //     }
    // }, [searchKeywordsAtom.state, searchKeywordsAtom.contents])
    
    // const removeResult = (id) => {
    //     SearchResultsService.Remove(id).then((results) => {
    //         const newSearchResults = [...searchList]
    //         const searchResultIndex = newSearchResults.findIndex((result) => result.id === id);
    //         newSearchResults.splice(searchResultIndex, 1);
    //         setSearchList(prevSearchResults => ([...newSearchResults]));
    //         setAppMessage((oldMessage) => "Search Result Removed");
    //     });
    // }

    // const handleTabChange = (event, newValue) => {
    //     setTabIndex(newValue);
    // };

    return (
        <Container>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                {/* <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Search Results"/>
                    <Tab label="Keywords"/>
                </Tabs> */}
            </Box>
            {/* <CustomTabPanel value={tabIndex} index={0}>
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
                            {searchList.map((row) => (
                                <TableRow key={row.id}>
                                <TableCell align="left">
                                    {row.text}
                                </TableCell>
                                <TableCell align="left">{row.result}</TableCell>
                                <TableCell align="right">
                                <IconButton edge="end" aria-label="delete" onClick={() => removeResult(row.id)}>
                                    <DeleteIcon />
                                </IconButton>
                                </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <table>
                    <tr>
                        <td>
                            <strong>Ingredient</strong>
                        </td>
                        <td>
                            <strong>Count</strong>
                        </td>
                    </tr>
                    {keywordList.map((keyword) => (
                        <tr>
                            <td>{keyword.ingredient}</td>
                            <td>{keyword.search_count}</td>
                        </tr>
                    ))}
                </table>
            </CustomTabPanel> */}
                
        </Container>    
    )
}

export default SearchList;