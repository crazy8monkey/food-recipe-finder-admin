import React, { useContext, useMemo, useState } from 'react';
import { Link } from "react-router-dom";
import {
    Container,
    Typography,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableFooter,
    TablePagination,
    IconButton,
    Paper
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import ContactAdapter from '../../domain/adapter/contact-adapter';
import ContactClient from '../../api/contact-client';
import { useGetContactList } from '../../domain/use-case/use-get-contact-list';
import { Contact } from '../../domain/model/contact';
import PaginationActions from '../components/pagination-actions';

const ContactList = () => {

    const contactAdapter = useMemo(() => {
        return new ContactAdapter(new ContactClient());
    }, [])

    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);

    const contactList = useGetContactList(contactAdapter)

    const emptyRows =
        page > 0 && contactList.data ? Math.max(0, (1 + page) * rowsPerPage - contactList.data.length) : 0;

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <Container>
            <Box style={{margin: '0px 0px 15px 0px'}}>
                <Typography variant='h2'>Contact Inquries</Typography>
            </Box>

            {contactList.isError && 
                <div>There is some problem!</div>
            }

            {contactList.isLoading  &&
                <div>Loading...</div>
            }

            {contactList.data &&
                <TableContainer component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="left">Name</TableCell>
                                <TableCell align="left">Date Submitted</TableCell>
                                <TableCell align="right"></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(rowsPerPage > 0
                                ? contactList.data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                : contactList.data
                            ).map((contact: Contact) => 
                                <TableRow key={contact.id}>
                                    <TableCell align="left">
                                        <Link to={`/contacts/${contact.id}`}>
                                            {contact.first_name} {contact.last_name}  
                                        </Link>
                                    </TableCell>
                                    <TableCell align="left">
                                        {contact.date_submission}
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton edge="end" aria-label="delete">
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            )}   
                            {emptyRows > 0 && (
                                <TableRow style={{ height: 53 * emptyRows }}>
                                    <TableCell colSpan={6} />
                                </TableRow>
                            )}
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TablePagination
                                    rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                                    colSpan={3}
                                    count={contactList.data.length}
                                    rowsPerPage={rowsPerPage}
                                    page={page}
                                    SelectProps={{
                                        inputProps: {
                                            'aria-label': 'rows per page',
                                        },
                                        native: true,
                                    }}
                                    onPageChange={handleChangePage}
                                    onRowsPerPageChange={handleChangeRowsPerPage}
                                    ActionsComponent={PaginationActions}
                                />
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableContainer>
            }
        </Container>
    )
}

export default ContactList;