import { useCallback, useContext, useMemo } from "react";
import AccountAdapter from "../../domain/adapter/account-adapter";
import AccountClient from "../../api/account-client";
import { useGetAccountList } from "../../domain/use-case/use-get-account-list";
import { SnackBarContext } from "../../context/snackbar";
import { Account } from "../../domain/model/account";
import { Link } from "react-router-dom";
import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import PaginationContainer from "../components/pagination-container";


const AccountsList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new AccountAdapter(new AccountClient());
    }, [])

    const accountList = useGetAccountList(categoryAdapter);

    const handleRemove = useCallback((id: string) => {
        console.log("Removing user:", id);
        // Place your mutation or state update here
    }, []);

    const columns = [  
        { key: "first_name", label: "First Name" },
        { key: "last_name", label: "Last Name" },
        { key: "email", label: "Email" },
        {
            key: "id",
            label: "View",
            render: (row: Account) => (
                <Link to={`/accounts/${row.id}`}>
                    View
                </Link>
            ),
        },
        {
            key: "remove",
            label: "Remove",
            render: (row: Account) => (
                <IconButton color="error" onClick={() => handleRemove(row.id)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];
    
    return (
        <PaginationContainer queryResult={accountList} columns={columns} />
    )
}

export default AccountsList;