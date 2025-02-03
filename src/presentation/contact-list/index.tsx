import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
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
    TextField,
    Button,
    IconButton,
    Paper
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
//import { CategoriesService } from '../../services';
// import { 
//     appMessageState, 
//     categoriesListAtom ,
//     contactListAtom
// } from '../../state'
//import { PaginationActions } from '../../components';

const ContactList = () => {

    //const submissionsAtom = useRecoilValueLoadable(contactListAtom);
    const [submissionContactList, setSubmissionContactList] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    // const setAppMessage = useSetRecoilState(appMessageState);

    // useEffect(() => {
    //     if(submissionsAtom.state === "hasValue") {
    //         setSubmissionContactList(submissionsAtom.contents)
    //     }
    // }, [submissionsAtom.state, submissionsAtom.contents])

    // const emptyRows =
    //     page > 0 ? Math.max(0, (1 + page) * rowsPerPage - submissionContactList.length) : 0;

    // const handleChangePage = (event, newPage) => {
    //     setPage(newPage);
    // };

    // const handleChangeRowsPerPage = (event) => {
    //     setRowsPerPage(parseInt(event.target.value, 10));
    //     setPage(0);
    // };

    // const saveCategory = () => {
    //     const currentCategories = [...categoriesList];
    //     const categoryPersist = { name: newCategory, analyze_category: 0 }
    //     CategoriesService.Add(categoryPersist).then((response) => {
            
    //         currentCategories.push({
    //             id: response.id,
    //             name: newCategory,
    //             analyze_category: false
    //         });

    //         setNewCategory("");
    //         setCategoriesList(() => [...currentCategories]);
    //         setAppMessage((oldMessage) => "Category Added");
    //     })
    // }

    // const removeCategory = (categoryId) => {
    //     const currentCategories = [...categoriesList];
    //     const categoryIndex = currentCategories.findIndex(category => category.category_id === categoryId);
    //     if(typeof categoryId !== 'string') {
    //         CategoriesService.Remove(categoryId).then((response) => {
    //             currentCategories.splice(categoryIndex, 1);
    //             setCategoriesList(() => [...currentCategories]);
    //             setAppMessage((oldMessage) => "Category Removed");
    //         })
    //     } else {
    //         currentCategories.splice(categoryIndex, 1);
    //         setCategoriesList(() => [...currentCategories]);
    //     }
    // }

    return (
        <Container>
            <Box style={{margin: '0px 0px 15px 0px'}}>
                <Typography variant='h2'>Contact Inquries</Typography>
            </Box>


            <TableContainer component={Paper}>
                <Table aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="left">Name</TableCell>
                            <TableCell align="left">Date Submitted</TableCell>
                            <TableCell align="right"></TableCell>
                        </TableRow>
                    </TableHead>
                    {/* <TableBody>
                        {(rowsPerPage > 0
                            ? submissionContactList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : submissionContactList
                        ).map((contact) => 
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
                                count={submissionContactList.length}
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
                    </TableFooter> */}
                </Table>
            </TableContainer>
        </Container>
    )
}

export default ContactList;