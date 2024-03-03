import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';

import {
    Container,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton
} from '@mui/material'

import DeleteIcon from '@mui/icons-material/Delete';

import SearchResultsService from '../../services/search-results.service';


import { appMessageState } from '../../state/app'
import { searchListAtom } from '../../state/searches'


const SearchList = () => {

    const setAppMessage = useSetRecoilState(appMessageState);

    const [searchResults, setSearchList]  = useRecoilStateLoadable(searchListAtom);
    
    const removeResult = (id) => {
        SearchResultsService.Remove(id).then((results) => {
            const newSearchResults = [...searchResults.contents]
            const searchResultIndex = newSearchResults.findIndex((result) => result.id === id);
            newSearchResults.splice(searchResultIndex, 1);
            setSearchList(prevSearchResults => ([...newSearchResults]));
            setAppMessage((oldMessage) => "Search Result Removed");
        });
    }

    if (searchResults.state === "hasError") {
        return <Container maxWidth="sm"> There is some problem! </Container>;
    }

    if (searchResults.state === "hasError") {
        return <Container maxWidth="sm"> Some error occurred grabbing search results</Container>;
    }

    if (searchResults.state === "hasValue") {
        return (
            <Container maxWidth="sm">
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
                            {searchResults.contents.map((row) => (
                                <TableRow key={row.id}>
                                <TableCell align="left">
                                    {row.searched_text}
                                </TableCell>
                                <TableCell align="left">{row.results_length}</TableCell>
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
            </Container>    
        )
    }

}

export default SearchList;