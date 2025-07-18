import { Container, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow } from "@mui/material";
import { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import PaginationActions from "../pagination-actions";

interface PaginationContainerProperties<TData> {
  headers: string[];
  columns: (keyof TData)[];
  queryResult: UseQueryResult<TData[], Error>; 
}


const PaginationContainer = <TData,>({
  headers,
  columns,
  queryResult
}: PaginationContainerProperties<TData>) => {
    
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);

    console.log("queryResult => ", queryResult.data);

    const emptyRows =
        page > 0 && queryResult.data ? Math.max(0, (1 + page) * rowsPerPage - queryResult.data.length) : 0;

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <Container>
            {queryResult.isError && 
                <div>There is some problem!</div>
            }

            {queryResult.isLoading  &&
                <div>Loading...</div>
            }

            {queryResult.data &&
                <TableContainer component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                {headers.map((header: string) =>
                                    <TableCell align="left">{header}</TableCell>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(rowsPerPage > 0
                                ? queryResult.data.slice(
                                    page * rowsPerPage,
                                    page * rowsPerPage + rowsPerPage
                                ): queryResult.data
                            ).map((data: TData, index: number) => (
                                <TableRow key={index}>
                                    {columns.map((colKey, colIndex) => (
                                        <TableCell key={colIndex} align="left">
                                            {String(data[colKey])}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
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
                                count={queryResult.data.length}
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

export default PaginationContainer;