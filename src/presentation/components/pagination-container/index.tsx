import { CircularProgress, Container, FormControlLabel, IconButton, InputAdornment, MenuItem, Paper, Radio, RadioGroup, Stack, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow, TextField, Typography } from "@mui/material";
import { UseQueryResult } from "@tanstack/react-query";
import { useMemo, useState } from "react";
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


function PaginationContainer<TData>({
    queryResult,
    columns,
    rowKey
}: PaginationContainerProps<TData>) {

    const { data, isLoading, isError } = queryResult;

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);
    
    const [filterKey, setFilterKey] = useState<string>("");
    const [filterValue, setFilterValue] = useState("");

    const filterableColumns = columns.filter((col) => col.filterable);
    const selectedColumn = columns.find((col) => col.key === filterKey);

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

    // Removing rows can leave the current page past the end. "All" is -1 rows per page.
    const lastPage = rowsPerPage > 0 ? Math.max(0, Math.ceil(filteredData.length / rowsPerPage) - 1) : 0;
    const currentPage = Math.min(page, lastPage);

    const start = currentPage * rowsPerPage;
    const visibleRows = rowsPerPage > 0
        ? filteredData.slice(start, start + rowsPerPage)
        : filteredData;

    // Keeps the height of the table steady on a shorter last page
    const emptyRows = currentPage > 0 ? rowsPerPage - visibleRows.length : 0;

    const changeFilterValue = (value: string) => {
        setFilterValue(value);
        setPage(0);
    };

    return (
        <Container>
            {/* Filter input */}
            {filterableColumns.length > 0 && (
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
                        {filterableColumns.map((col) => (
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
                            onChange={(e) => changeFilterValue(e.target.value)}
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
                            onChange={(e) => changeFilterValue(e.target.value)}
                            disabled={!filterKey}
                            fullWidth
                            slotProps={{
                                input: {
                                    endAdornment: filterValue ? (
                                        <InputAdornment position="end">
                                            <IconButton
                                                size="small"
                                                aria-label="Clear filter"
                                                onClick={() => changeFilterValue("")}
                                            >
                                                <ClearIcon />
                                            </IconButton>
                                        </InputAdornment>
                                    ) : undefined
                                }
                            }}
                        />
                    )}
                </Stack>
            )}

            {isLoading && <CircularProgress />}
            {isError && <Typography color="error">Failed to load data.</Typography>}

            {data && filteredData.length === 0 && <Typography>No data available.</Typography>}

            {filteredData.length > 0 && (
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
                            {visibleRows.map((row) => (
                                <TableRow key={String(row[rowKey])}>
                                    {columns.map((col) => (
                                        <TableCell
                                            key={col.key}
                                            align={col.align ?? "left"}
                                        >
                                            {col.render
                                                ? col.render(row)
                                                : String(row[col.key as keyof TData] ?? "")}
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
                                    page={currentPage}
                                    rowsPerPage={rowsPerPage}
                                    onPageChange={(_, newPage) => setPage(newPage)}
                                    onRowsPerPageChange={e => {
                                        setRowsPerPage(parseInt(e.target.value, 10));
                                        setPage(0);
                                    }}
                                    showFirstButton
                                    showLastButton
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
