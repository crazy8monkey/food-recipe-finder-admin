import Container from '@mui/material/Container';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import SearchResultsService from '../../services/search-results.service';
import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';

import { appMessageState } from '../../state/app'
import { searchListAtom } from '../../state/searches'


const SearchResults = () => {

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

export default SearchResults;