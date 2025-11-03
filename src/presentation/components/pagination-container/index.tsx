import { CircularProgress, Container, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow, Typography } from "@mui/material";
import { UseQueryResult } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import PaginationActions from "./actions";

type Align = "inherit" | "left" | "center" | "right" | "justify";

interface Column<TData> {
    key: string;
    label: string;
    align?: Align;
    render?: (row: TData) => React.ReactNode;
}

interface PaginationContainerProps<TData extends { id?: string | number }> {
    queryResult: UseQueryResult<TData[], unknown>;
    columns: Column<TData>[];
}


export function PaginationContainer<TData extends { id?: string | number }>({
    queryResult,
    columns,
}: PaginationContainerProps<TData>) {
    
    const { data, isLoading, isError } = queryResult;
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);

    const paginatedRows = useMemo(() => {
        if(data) {
            const start = page * rowsPerPage;
            const end = start + rowsPerPage;
            return rowsPerPage > 0 ? data.slice(start, end) : data;
        } else {
            return []
        }
        
    }, [data, page, rowsPerPage]);

    const emptyRows =
        page > 0 && data ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

    return (
        <Container>
            {isLoading &&  <CircularProgress /> }
            {isError &&  <Typography color="error">Failed to load data.</Typography> }
            {!data || data.length === 0 ? (
                <Typography>No data available.</Typography>
            ): (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map(col => (
                                    <TableCell key={col.key} align={col.align ?? "left"}>{col.label}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedRows.map((row) => (
                                <TableRow key={row.id}>
                                    {columns.map((col) => (
                                        <TableCell key={String(col.key)} align={col.align ?? "left"}>
                                            {col.render
                                            ? col.render(row)
                                            : String(row[col.key as keyof TData])}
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
                                    count={data.length}
                                    page={page}
                                    rowsPerPage={rowsPerPage}
                                    onPageChange={(_, newPage) => setPage(newPage)}
                                    onRowsPerPageChange={e => {
                                        setRowsPerPage(parseInt(e.target.value, 10));
                                        setPage(0);
                                    }}
                                    ActionsComponent={PaginationActions}
                                />
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableContainer>
            )}

    
        </Container>
    );
}

export default PaginationContainer;