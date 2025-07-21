import { CircularProgress, Container, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow, Typography } from "@mui/material";
import { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import PaginationActions from "./actions";

interface Column<TData> {
    key: string;
    label: string;
    render?: (row: TData) => React.ReactNode;
}

interface PaginationContainerProps<TData extends { id: string | number }> {
    queryResult: UseQueryResult<TData[], unknown>;
    columns: Column<TData>[];
}


export function PaginationContainer<TData extends { id: string | number }>({
    queryResult,
    columns,
}: PaginationContainerProps<TData>) {
    
    const { data, isLoading, isError } = queryResult;
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(0);

  if (isLoading) return <CircularProgress />;
  if (isError) return <Typography color="error">Failed to load data.</Typography>;
  if (!data || data.length === 0) return <Typography>No data available.</Typography>;

  const paginatedRows = rowsPerPage > 0
    ? data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    : data;

  return (
    <Container>
        <TableContainer component={Paper}>
        <Table>
            <TableHead>
          <TableRow>
            {columns.map(col => (
              <TableCell key={col.key}>{col.label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedRows.map((row) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell key={String(col.key)}>
                  {col.render
                    ? col.render(row)
                    : String(row[col.key as keyof TData])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              count={data.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={(_, newPage) => setPage(newPage)}
              onRowsPerPageChange={e => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              ActionsComponent={PaginationActions}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
    </Container>
    
  );
}

export default PaginationContainer;