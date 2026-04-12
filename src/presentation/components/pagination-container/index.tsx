import { CircularProgress, Container, FormControlLabel, IconButton, InputAdornment, MenuItem, Paper, Radio, RadioGroup, Stack, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow, TextField, Typography } from "@mui/material";
import { UseQueryResult } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import PaginationActions from "./actions";
import ClearIcon from "@mui/icons-material/Clear";

type Align = "inherit" | "left" | "center" | "right" | "justify";

interface Column<TData> {
    key: string;
    label: string;
    align?: Align;
    render?: (row: TData) => React.ReactNode;
    filterable?: boolean;
    type?: string;
}

interface PaginationContainerProps<TData> {
    queryResult: UseQueryResult<TData[], unknown>;
    columns: Column<TData>[];
    rowKey: keyof TData;
}


export function PaginationContainer<TData>({
    queryResult,
    columns,
    rowKey
}: PaginationContainerProps<TData>) {

    const { data, isLoading, isError } = queryResult;

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);
    
    const [filterKey, setFilterKey] = useState<string>("");
    const [filterValue, setFilterValue] = useState("");

    const selectedColumn = useMemo(() => {
        return columns.find(c => c.key === filterKey);
    }, [columns, filterKey]);

    /** Filter data */
    const filteredData = useMemo(() => {
        if (!data) return [];

        if (!filterKey || !filterValue.trim()) return data;

        const lower = filterValue.toLowerCase();

        return data.filter((row) => {
            const value = (row as Record<string, unknown>)[filterKey];

            if (value == null) return false;

            return String(value).toLowerCase().includes(lower);
        });
    }, [data, filterKey, filterValue]);

    /** Paginate AFTER filtering */
    const paginatedRows = useMemo(() => {
        const start = page * rowsPerPage;
        const end = start + rowsPerPage;

        return rowsPerPage > 0
            ? filteredData.slice(start, end)
            : filteredData;
    }, [filteredData, page, rowsPerPage]);

    const emptyRows =
        page > 0
            ? Math.max(0, (1 + page) * rowsPerPage - filteredData.length)
            : 0;

    return (
        <Container>
            {/* Filter input */}
            {columns.some(col => col.filterable) && (
                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                    <TextField
                        select
                        size="small"
                        label="Filter by"
                        value={filterKey}
                        onChange={(e) => {
                            setFilterKey(e.target.value);
                            setPage(0);
                        }}
                        sx={{ minWidth: 180 }}
                    >
                        {columns
                            .filter(col => col.filterable)
                            .map(col => (
                                <MenuItem key={col.key} value={col.key}>
                                    {col.label}
                                </MenuItem>
                            ))}
                    </TextField>
                    {/* BOOLEAN FILTER */}
                    {selectedColumn?.type === "boolean" ? (
                        <RadioGroup
                            row
                            value={filterValue}
                            onChange={(e) => {
                                setFilterValue(e.target.value);
                                setPage(0);
                            }}
                        >
                            <FormControlLabel value="true" control={<Radio />} label="True" />
                            <FormControlLabel value="false" control={<Radio />} label="False" />
                        </RadioGroup>
                    ) : (
                        /* TEXT FILTER */
                        <TextField
                            size="small"
                            label="Value"
                            value={filterValue}
                            onChange={(e) => {
                                setFilterValue(e.target.value);
                                setPage(0);
                            }}
                            disabled={!filterKey}
                            fullWidth
                            InputProps={{
                                endAdornment: filterValue ? (
                                    <InputAdornment position="end">
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setFilterValue("");
                                                setPage(0);
                                            }}
                                        >
                                            <ClearIcon />
                                        </IconButton>
                                    </InputAdornment>
                                ) : undefined,
                            }}
                        />
                    )}
                </Stack>
            )}

            {isLoading && <CircularProgress />}
            {isError && <Typography color="error">Failed to load data.</Typography>}

            {!filteredData || filteredData.length === 0 ? (
                <Typography>No data available.</Typography>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map(col => (
                                    <TableCell key={col.key} align={col.align ?? "left"}>
                                        {col.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {paginatedRows.map((row) => (
                                <TableRow key={String(row[rowKey])}>
                                    {columns.map((col) => (
                                        <TableCell
                                            key={String(col.key)}
                                            align={col.align ?? "left"}
                                        >
                                            {col.render
                                                ? col.render(row)
                                                : String(row[col.key as keyof TData])}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}

                            {emptyRows > 0 && (
                                <TableRow style={{ height: 53 * emptyRows }}>
                                    <TableCell colSpan={columns.length} />
                                </TableRow>
                            )}
                        </TableBody>

                        <TableFooter>
                            <TableRow>
                                <TablePagination
                                    rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                                    count={filteredData.length}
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